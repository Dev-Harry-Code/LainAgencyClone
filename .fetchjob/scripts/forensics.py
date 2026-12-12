#!/usr/bin/env python3
"""Forensic capture of a site: raw DOM, network log, screenshots, design tokens, assets.

Usage: python forensics.py <out_dir> [pages_file]
pages_file: newline list of paths (default: core page set)
"""
import base64
import json
import re
import sys
import time
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

BASE = "https://lainagency.com"
DEFAULT_PAGES = [
    "/",
    "/about",
    "/works",
    "/lab",
    "/resources",
    "/contact",
    "/faq",
    "/privacy-policy",
]
MAX_ASSET_BYTES = 12 * 1024 * 1024  # skip downloading files larger than this
BATCH = 20

out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
for sub in ("html", "shots", "assets", "css"):
    (out / sub).mkdir(exist_ok=True)

pages_file = Path(sys.argv[2]) if len(sys.argv) > 2 else None
if pages_file and pages_file.exists():
    PAGES = [l.strip() for l in pages_file.read_text().splitlines() if l.strip()]
else:
    PAGES = DEFAULT_PAGES


def slug(path: str) -> str:
    if path in ("/", ""):
        return "home"
    return path.strip("/").replace("/", "__")


def safe_path(url: str) -> Path:
    p = urlparse(url)
    rel = (p.path or "/").lstrip("/")
    if rel.endswith("/"):
        rel += "index"
    if p.query:
        q = re.sub(r"[^a-zA-Z0-9._-]", "_", p.query)[:80]
        stem = Path(rel)
        rel = str(stem.with_name(f"{stem.stem}__{q}{stem.suffix}")) if stem.suffix else f"{rel}__{q}"
    if not rel:
        rel = "root"
    return out / "assets" / rel


network_all = {}


dom_urls = {}
tokens_out = {}
libs_out = {}
fonts_out = {}

DL_JS = """
async (urls) => {
  const results = [];
  for (const u of urls) {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 30000);
      const r = await fetch(u, {signal: ctrl.signal});
      clearTimeout(t);
      if (!r.ok) { results.push({url: u, error: 'HTTP ' + r.status}); continue; }
      const cl = parseInt(r.headers.get('content-length') || '0', 10);
      if (cl > %d) { results.push({url: u, error: 'too-large ' + cl}); continue; }
      const buf = await r.arrayBuffer();
      if (buf.byteLength > %d) { results.push({url: u, error: 'too-large ' + buf.byteLength}); continue; }
      const bytes = new Uint8Array(buf);
      let bin = '';
      const chunk = 0x8000;
      for (let i = 0; i < bytes.length; i += chunk)
        bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
      results.push({url: u, data: btoa(bin), type: r.headers.get('content-type') || '', size: buf.byteLength});
    } catch (e) {
      results.push({url: u, error: String(e)});
    }
  }
  return results;
}
""" % (MAX_ASSET_BYTES, MAX_ASSET_BYTES)

TOKEN_JS = """
() => {
  const vars = {};
  const walk = (rules) => {
    for (const r of rules) {
      if (r.cssRules) { walk(r.cssRules); continue; }
      if (!r.style) continue;
      for (const p of r.style) {
        if (p.startsWith('--')) vars[p] = r.style.getPropertyValue(p).trim();
      }
    }
  };
  for (const s of document.styleSheets) {
    try { walk(s.cssRules); } catch (e) {}
  }
  const sample = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const c = getComputedStyle(el);
    return {font: c.fontFamily, size: c.fontSize, weight: c.fontWeight,
            lh: c.lineHeight, ls: c.letterSpacing, color: c.color,
            transform: c.textTransform};
  };
  return {
    title: document.title,
    lang: document.documentElement.lang,
    vars: vars,
    body: {bg: getComputedStyle(document.body).backgroundColor,
           color: getComputedStyle(document.body).color,
           font: getComputedStyle(document.body).fontFamily},
    samples: {h1: sample('h1'), h2: sample('h2'), h3: sample('h3'),
              p: sample('p'), a: sample('a'), button: sample('button'),
              small: sample('small, .text-xs, [class*=mono]')},
    height: document.body.scrollHeight,
  };
}
"""

FONTS_JS = """
() => ({
  faces: [...document.fonts].map(f => ({family: f.family, weight: f.weight,
        style: f.style, status: f.status, display: f.display})),
  ready: document.fonts.status,
})
"""

LIBS_JS = """
() => ({
  gsap: typeof window.gsap !== 'undefined',
  scrollTrigger: !!(window.gsap && window.gsap.ScrollTrigger),
  lenis: typeof window.Lenis !== 'undefined' || typeof window.lenis !== 'undefined',
  framer: typeof window.FramerMotion !== 'undefined' || !!document.querySelector('[data-framer-name], #__framer'),
  three: typeof window.THREE !== 'undefined',
  locomotive: typeof window.LocomotiveScroll !== 'undefined',
  jquery: typeof window.jQuery !== 'undefined',
  next: typeof window.next !== 'undefined' || !!document.getElementById('__next') || !!window.__next_f,
  webflow: typeof window.Webflow !== 'undefined',
  jqueryLike: !!(window.$ && window.jQuery),
})
"""

SHEETS_JS = """
() => {
  const out = [];
  for (const s of document.styleSheets) {
    let rules = null, error = null;
    try { rules = [...s.cssRules].map(r => r.cssText).join('\\n'); }
    catch (e) { error = String(e); }
    out.push({href: s.href || 'inline', rules: rules, error: error});
  }
  return out;
}
"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1440, "height": 900},
                              device_scale_factor=1,
                              user_agent=("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                                          "AppleWebKit/537.36 (KHTML, like Gecko) "
                                          "Chrome/126.0.0.0 Safari/537.36"))
    page = ctx.new_page()
    responses = []

    def on_resp(r):
        try:
            responses.append({
                "url": r.url,
                "status": r.status,
                "type": r.request.resource_type,
                "ctype": (r.headers or {}).get("content-type", ""),
            })
        except Exception:
            pass

    page.on("response", on_resp)

    for path in PAGES:
        url = BASE + path
        name = slug(path)
        responses.clear()
        print(f"== {path}", flush=True)
        try:
            page.goto(url, wait_until="domcontentloaded", timeout=60000)
        except Exception as e:
            print(f"  goto failed: {e}", flush=True)
            network_all[name] = {"error": str(e), "responses": []}
            continue
        page.wait_for_timeout(5000)

        # raw DOM
        try:
            html = page.content()
            (out / "html" / f"{name}.html").write_text(html, encoding="utf-8")
            print(f"  html {len(html)} bytes", flush=True)
        except Exception as e:
            print(f"  html failed: {e}", flush=True)

        # design tokens (every page; homepage richest)
        try:
            tokens_out[name] = page.evaluate(TOKEN_JS)
            print(f"  tokens h={tokens_out[name]['height']}", flush=True)
        except Exception as e:
            print(f"  tokens failed: {e}", flush=True)

        # fonts + libs
        try:
            fonts_out[name] = page.evaluate(FONTS_JS)
            libs_out[name] = page.evaluate(LIBS_JS)
        except Exception as e:
            print(f"  fonts/libs failed: {e}", flush=True)

        # stylesheets (same-origin rules readable)
        try:
            sheets = page.evaluate(SHEETS_JS)
            for i, s in enumerate(sheets):
                if s["rules"]:
                    fn = re.sub(r"[^a-zA-Z0-9._-]", "_", (s["href"] or "inline")[-90:])
                    (out / "css" / f"{name}__{i:02d}__{fn}.css").write_text(s["rules"], encoding="utf-8")
        except Exception as e:
            print(f"  sheets failed: {e}", flush=True)

        # force lazy assets to load (every page) so the network log captures them
        try:
            page.evaluate("""() => {
                document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; });
                document.querySelectorAll('video[preload="none"]').forEach(v => { v.preload = 'auto'; try { v.load(); } catch (e) {} });
                document.querySelectorAll('source[loading="lazy"]').forEach(s => { s.loading = 'eager'; });
            }""")
            lh = page.evaluate("Math.max(document.body.scrollHeight || 0, document.documentElement.scrollHeight || 0)")
            ly = 0
            while ly < lh and ly < 60000:
                page.evaluate("y => window.scrollTo(0, y)", ly)
                page.wait_for_timeout(200)
                ly += 600
            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_timeout(2500)
            print(f"  lazy scroll done h={lh}", flush=True)
        except Exception as e:
            print(f"  lazy scroll failed: {e}", flush=True)

        # collect same-origin asset urls referenced in DOM (data-src/data-lazy/src)
        try:
            dom_urls[name] = page.evaluate("""() => {
                const out = new Set();
                document.querySelectorAll('img,video,source').forEach(el => {
                    ['src','data-src','data-lazy','data-original','poster'].forEach(a => {
                        const v = el.getAttribute(a);
                        if (v && (v.startsWith('/') || v.startsWith(location.origin))) out.add(v);
                    });
                });
                return Array.from(out);
            }""")
            print(f"  dom urls {len(dom_urls[name])}", flush=True)
        except Exception as e:
            print(f"  dom urls failed: {e}", flush=True)

        # screenshots
        try:
            page.screenshot(path=str(out / "shots" / f"{name}-full-1440.jpg"),
                            full_page=True, type="jpeg", quality=80)
            print("  full-1440 ok", flush=True)
        except Exception as e:
            print(f"  full-1440 failed: {e}", flush=True)

        # scroll series (homepage only)
        if path == "/":
            try:
                h = page.evaluate("document.body.scrollHeight")
                y, i = 0, 0
                while y < h and i < 30:
                    page.mouse.wheel(0, 900)
                    page.wait_for_timeout(1100)
                    page.screenshot(path=str(out / "shots" / f"home-scroll-{i:02d}.jpg"),
                                    type="jpeg", quality=80)
                    i += 1
                    y += 900
                print(f"  scroll shots {i}", flush=True)
                page.evaluate("window.scrollTo(0,0)")
                page.wait_for_timeout(1200)
            except Exception as e:
                print(f"  scroll failed: {e}", flush=True)

            # hover states
            for label, sel in [("navlink", "header nav a, header a"),
                               ("cta", "main a[href*=contact], main button"),
                               ("card", "main img")]:
                try:
                    el = page.locator(sel).first
                    el.hover(timeout=4000)
                    page.wait_for_timeout(700)
                    page.screenshot(path=str(out / "shots" / f"home-hover-{label}.jpg"),
                                    type="jpeg", quality=80)
                except Exception as e:
                    print(f"  hover {label} failed: {e}", flush=True)

        network_all[name] = {"responses": list(responses)}
        print(f"  responses {len(responses)}", flush=True)

    # mobile full-page for each page
    ctx2 = browser.new_context(viewport={"width": 390, "height": 844},
                               device_scale_factor=1, is_mobile=True, has_touch=True)
    pg2 = ctx2.new_page()
    for path in PAGES:
        name = slug(path)
        try:
            pg2.goto(BASE + path, wait_until="domcontentloaded", timeout=60000)
            pg2.wait_for_timeout(4000)
            pg2.screenshot(path=str(out / "shots" / f"{name}-full-390.jpg"),
                           full_page=True, type="jpeg", quality=80)
            print(f"mobile {name} ok", flush=True)
        except Exception as e:
            print(f"mobile {name} failed: {e}", flush=True)

    # collect unique same-origin asset urls from all network logs
    seen = set()
    todo = []
    skip_ext = (".mp4", ".webm", ".mov")
    for name, data in network_all.items():
        for r in data.get("responses", []):
            u = r["url"]
            if not u.startswith(BASE):
                continue
            if u in seen:
                continue
            seen.add(u)
            path = urlparse(u).path.lower()
            if r["type"] in ("image", "font", "stylesheet", "script", "media") or \
               path.endswith((".css", ".js", ".woff", ".woff2", ".ttf", ".otf",
                              ".svg", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif",
                              ".mp4", ".webm")) or "/api/shot" in u or "/images/" in u:
                todo.append(u)

    for name, urls in dom_urls.items():
        for u in urls:
            full = u if u.startswith("http") else BASE + u
            if full.startswith(BASE) and full not in seen:
                seen.add(full)
                todo.append(full)

    print(f"downloading {len(todo)} same-origin assets", flush=True)
    # download from the homepage context (same origin)
    page.goto(BASE + "/", wait_until="domcontentloaded", timeout=60000)
    page.wait_for_timeout(3000)
    dl_log = []
    for i in range(0, len(todo), BATCH):
        batch = todo[i:i + BATCH]
        try:
            results = page.evaluate(DL_JS, batch)
        except Exception as e:
            results = [{"url": u, "error": str(e)} for u in batch]
        for res in results:
            if "data" in res:
                dest = safe_path(res["url"])
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_bytes(base64.b64decode(res["data"]))
                dl_log.append({"url": res["url"], "local": str(dest.relative_to(out)),
                               "size": res["size"], "type": res["type"], "ok": True})
            else:
                dl_log.append({"url": res["url"], "ok": False, "error": res.get("error", "")})
        done = min(i + BATCH, len(todo))
        print(f"  assets {done}/{len(todo)}", flush=True)

    (out / "network.json").write_text(json.dumps(network_all, indent=1), encoding="utf-8")
    (out / "design-tokens.json").write_text(json.dumps(tokens_out, indent=1), encoding="utf-8")
    (out / "fonts.json").write_text(json.dumps(fonts_out, indent=1), encoding="utf-8")
    (out / "libs.json").write_text(json.dumps(libs_out, indent=1), encoding="utf-8")
    (out / "asset-download-log.json").write_text(json.dumps(dl_log, indent=1), encoding="utf-8")
    ok = sum(1 for d in dl_log if d.get("ok"))
    print(f"DONE assets ok={ok}/{len(dl_log)}", flush=True)
    browser.close()
