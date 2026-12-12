#!/usr/bin/env python3
"""Fetch a site's raw HTML + same-origin assets into an output directory."""
import json
import mimetypes
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
)
MAX_FILES = 600
MAX_TOTAL_BYTES = 420 * 1024 * 1024

ATTR_RE = re.compile(
    r"""(?:src|href|poster|data-src|data-poster)\s*=\s*["']([^"']+)["']""", re.I
)
SRCSET_RE = re.compile(r"""srcset\s*=\s*["']([^"']+)["']""", re.I)
URL_RE = re.compile(r"""url\(\s*["']?([^"')]+)["']?\s*\)""", re.I)
ABS_RE = re.compile(r"""https?://[^\s"'\\)<>]+""", re.I)
NEXTIMG_RE = re.compile(r"""(/_next/image\?url=)([^&"'\\]+)""")
NEXTSTATIC_RE = re.compile(r"""(/_next/static/[^\s"'\\)<>]+)""")
INLINE_CSS_RE = re.compile(r"""<style[^>]*>(.*?)</style>""", re.I | re.S)
STYLE_ATTR_RE = re.compile(r"""style\s*=\s*["']([^"']+)["']""", re.I)


def fetch(url: str, timeout: int = 45):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": UA,
            "Accept": "*/*",
            "Accept-Language": "en-US,en;q=0.9",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read(), resp.headers.get("Content-Type", "") or "", resp.geturl()


def ext_for(url: str, content_type: str) -> str:
    path = urllib.parse.urlparse(url).path
    suffix = Path(path).suffix.lower()
    if suffix and len(suffix) <= 8:
        return suffix
    base = (content_type or "").split(";")[0].strip()
    guess = mimetypes.guess_extension(base) or ""
    return guess or ".bin"


def save_asset(root: Path, url: str, data: bytes, content_type: str, manifest: list):
    path = urllib.parse.urlparse(url).path or "/"
    if path.endswith("/"):
        path += "index"
    local = root / "site" / path.lstrip("/")
    if not local.suffix:
        local = local.with_suffix(ext_for(url, content_type))
    # de-dupe collisions
    stem, suffix, i = local.stem, local.suffix, 1
    while local.exists():
        local = local.with_name(f"{stem}~{i}{suffix}")
        i += 1
    local.parent.mkdir(parents=True, exist_ok=True)
    local.write_bytes(data)
    manifest.append(
        {
            "url": url,
            "local": str(local.relative_to(root)),
            "bytes": len(data),
            "content_type": content_type,
        }
    )
    return local


def same_origin(url: str, base_netloc: str) -> bool:
    p = urllib.parse.urlparse(url)
    if p.scheme in ("mailto", "tel", "javascript", "data"):
        return False
    netloc = p.netloc.lower()
    if not netloc:
        return True  # relative
    return netloc == base_netloc or netloc.endswith("." + base_netloc)


def extract_candidates(text: str, base_url: str, base_netloc: str) -> set:
    out = set()
    raw = set()
    for m in ATTR_RE.finditer(text):
        raw.add(m.group(1))
    for m in SRCSET_RE.finditer(text):
        for part in m.group(1).split(","):
            u = part.strip().split(" ")[0]
            if u:
                raw.add(u)
    for m in URL_RE.finditer(text):
        raw.add(m.group(1))
    for m in STYLE_ATTR_RE.finditer(text):
        for u in URL_RE.finditer(m.group(1)):
            raw.add(u.group(1))
    for m in NEXTIMG_RE.finditer(text):
        raw.add(urllib.parse.unquote(m.group(2)))
    for m in NEXTSTATIC_RE.finditer(text):
        raw.add(m.group(1))
    for m in ABS_RE.finditer(text):
        raw.add(m.group(0).rstrip(".,);"))

    for u in raw:
        u = u.strip()
        if not u or u.startswith(("#", "data:", "blob:", "mailto:", "tel:", "javascript:")):
            continue
        absu = urllib.parse.urljoin(base_url, u)
        if same_origin(absu, base_netloc):
            out.add(absu.split("#")[0])
    return out


def main():
    start_url = sys.argv[1]
    root = Path(sys.argv[2])
    root.mkdir(parents=True, exist_ok=True)
    base_netloc = urllib.parse.urlparse(start_url).netloc.lower()

    html, ctype, final_url = fetch(start_url)
    (root / "index.html").write_bytes(html)
    print(f"[html] {start_url} -> index.html ({len(html)} bytes)")

    manifest = []
    seen = set()
    queue = sorted(extract_candidates(html.decode("utf-8", "replace"), final_url, base_netloc))
    total = 0
    pages = 0

    while queue and len(manifest) < MAX_FILES and total < MAX_TOTAL_BYTES:
        url = queue.pop(0)
        if url in seen:
            continue
        seen.add(url)
        try:
            data, ctype, _ = fetch(url)
        except Exception as e:  # noqa: BLE001
            print(f"[err] {url}: {e}")
            continue
        total += len(data)
        local = save_asset(root, url, data, ctype, manifest)
        kind = "asset"
        low = url.lower()
        if low.endswith(".css") or "text/css" in ctype:
            kind = "css"
        elif low.endswith(".js") or "javascript" in ctype:
            kind = "js"
        elif ".html" in ctype or low.rstrip("/").endswith((".html", ".com", ".agency")) or url.rstrip("/").endswith(base_netloc):
            kind = "page"
            pages += 1
        print(f"[{kind}] {len(data):>8}  {url}")
        if kind in ("css", "js") or ".html" in ctype:
            text = data.decode("utf-8", "replace")
            new = extract_candidates(text, url, base_netloc)
            for n in sorted(new):
                if n not in seen:
                    queue.append(n)
        time.sleep(0.05)

    (root / "manifest.json").write_text(json.dumps(manifest, indent=2))
    print(f"done: {len(manifest)} files, {total/1024/1024:.1f} MB, queue left: {len(queue)}")


if __name__ == "__main__":
    main()
