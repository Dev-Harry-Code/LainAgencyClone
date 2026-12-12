#!/usr/bin/env python3
"""Screenshot a site at desktop + mobile and dump design tokens / resources."""
import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

url = sys.argv[1]
out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)

TOKEN_JS = """
() => {
  const fams = new Set(), colors = new Set(), bgs = new Set(), types = new Set();
  for (const el of document.querySelectorAll('*')) {
    const s = getComputedStyle(el);
    const own = Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent.trim());
    if (own) {
      fams.add(s.fontFamily);
      types.add(`${s.fontSize} | w${s.fontWeight} | ls ${s.letterSpacing} | lh ${s.lineHeight}`);
    }
    if (s.color) colors.add(s.color);
    if (s.backgroundColor && s.backgroundColor !== 'rgba(0, 0, 0, 0)') bgs.add(s.backgroundColor);
    if (s.borderRadius && s.borderRadius !== '0px') bgs.add('radius:' + s.borderRadius);
  }
  return {
    title: document.title,
    families: [...fams],
    colors: [...colors],
    backgrounds: [...bgs],
    typography: [...types],
    resources: performance.getEntriesByType('resource').map(r => r.name),
    height: document.body.scrollHeight,
  };
}
"""

with sync_playwright() as p:
    browser = p.chromium.launch()

    # Desktop
    ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
    page = ctx.new_page()
    page.goto(url, wait_until="load", timeout=90000)
    page.wait_for_timeout(5000)
    try:
        page.wait_for_load_state("networkidle", timeout=15000)
    except Exception:
        pass

    tokens = page.evaluate(TOKEN_JS)
    (out / "design-tokens.json").write_text(json.dumps(tokens, indent=2))
    print(f"height={tokens['height']} resources={len(tokens['resources'])}")

    page.screenshot(path=str(out / "desktop-full.png"), full_page=True)
    print("saved desktop-full.png")

    height = tokens["height"]
    step = 900
    idx = 0
    y = 0
    while y < height and idx < 45:
        page.evaluate(f"window.scrollTo(0, {y})")
        page.wait_for_timeout(1400)
        page.screenshot(path=str(out / f"desktop-{idx:02d}.png"))
        idx += 1
        y += step
    print(f"saved {idx} desktop viewport shots")

    # Mobile
    ctx2 = browser.new_context(
        viewport={"width": 390, "height": 844},
        device_scale_factor=2,
        is_mobile=True,
        has_touch=True,
    )
    page2 = ctx2.new_page()
    page2.goto(url, wait_until="load", timeout=90000)
    page2.wait_for_timeout(5000)
    page2.screenshot(path=str(out / "mobile-full.png"), full_page=True)
    print("saved mobile-full.png")

    browser.close()
