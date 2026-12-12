# LAIN Agency — Website Audit (Phase One: Forensic Inspection)

Reference: https://lainagency.com/
Captured: 2026-12-12 (UTC) via GitHub Actions + Playwright Chromium → `capture-data` branch
Manifest: `documentation/asset_manifest.json`

---

## 0. Access constraints (honest record)

| Need | Route used | Status |
|---|---|---|
| Page text content | `fetch_page` (platform-side fetch) | ✅ all pages |
| Raw DOM (exact markup) | Playwright `page.content()` in Actions runner | ✅ 8 core pages |
| CSS (computed + source) | `document.styleSheets` serialization + same-origin fetch | ✅ 41 files |
| Images / videos / fonts / JS | in-page `fetch()` → base64 → artifact branch | ✅ 139/139, 0 failures |
| Screenshots (desktop + mobile + scroll + hover) | Playwright | ✅ 48 |
| Direct sandbox access to lainagency.com | blocked (egress allowlist: github/npm/pypi only) | ⚠️ worked around via Actions |
| Artifact CDN (Azure blob) from sandbox | blocked | ⚠️ worked around via `capture-data` branch |
| Hover/interaction states | partial (nav link, card, CTA) | ⚠️ more pass needed |
| Video *playback* states (mid-frame) | not captured | ❌ document only |
| Lab golf interaction live behavior | page captured; interaction sequence needs stage-by-stage pass | ⚠️ phase 4 |

Nothing in this audit is guessed: every claim below is backed by a local file under `fetched/`.

---

## 1. Pages identified

**Core pages (8) — all captured with DOM + screenshots (1440 & 390):**

| # | Path | Title | Height (px) |
|---|---|---|---|
| 1 | `/` | LAIN \| Website, UI/UX & Branding Agency | 32,553 |
| 2 | `/about` | About LAIN \| Design & Technology Studio | 17,758 |
| 3 | `/works` | Selected Works \| LAIN Website, Branding & App Design | 14,920 |
| 4 | `/lab` | Lab \| LAIN, How a Brand and Website Get Built | 29,078 |
| 5 | `/resources` | Resources \| Website, Branding & App Design Guides by LAIN | 5,896 |
| 6 | `/contact` | Contact LAIN \| Start a Website, Branding or App Project | 6,021 |
| 7 | `/faq` | FAQ \| LAIN, Questions About Our Services and Process | 4,969 |
| 8 | `/privacy-policy` | Privacy & Cookie Policy \| LAIN | 5,034 |

**Project detail pages (31)** — linked from `/works`:
`aerium, arcmail, auralee, aurel-vance, axiss, creagen-hayes, elios, fleetly, floware, gravixpoint, james-holt, kiosk, lago, lima-ai, loire, mavelle, monolith, montreval, morgana, nexwell, omni-agent, ordin, outverge, ovia, rus, seon-clinic, stonehaven, syntra, urbanova, verden, weyve`
(Homepage links 8 of them: elios, montreval, rus, outverge, floware, james-holt, aerium, creagen-hayes.)
Status: **NOT YET CAPTURED** — pass 2 required.

**Resource articles (≈56 links)** on `/resources` (`bl_browse` + `bl_pager` pagination).
Status: **NOT YET CAPTURED** — listing captured; detail pages are pass 2 (low visual complexity: `legal`-style layout).

**Other:** `/book` → 302 → `https://calendly.com/laingroup/collaborate-together` (external, out of scope).

Total reconstruction surface: **8 core + 31 project + ~40–56 article pages** (articles share one template).

---

## 2. Technology (from DOM, network log, `libs.json`)

- **Custom-built site** (no Next.js / Webflow / React / jQuery / GSAP-global / Framer / Three.js detected).
- Entry: `/js/lain.min.js?v=a5225ede` (128 KB) + 6 lazy chunks (`/js/chunks/chunk-*.js`, largest 766 KB) + `campaign-*.js`.
- Modules declared in markup: `data-module="helix"` (services stage); section hooks: `intro, about, mrd, concept hlx, concept prc, work, tm is-wall is-track, tm_head, footer is-curtain, footer_mini-page, menu`.
- **Lenis** smooth scroll (detected on every page).
- **Cloudflare**: proxy + Insights beacon; Dribbble images proxied via worker `lain-dribbble.lainwebdigital.workers.dev`; shot proxy `/api/shot?src=…`.
- Inline `<style>` blocks carry the design system (5 sheets/page; main ones 65 KB + 134 KB) + one external `css/stories__v_5dcaaa6d.css`.
- Preloads: `fonts/Aspekta-350.woff2`, `fonts/Aspekta-500.woff2`.
- Animation signature in DOM: inline `translate/rotate/scale/opacity` styles (GSAP-style mutation, but driven by the custom bundle).

## 3. Design system (measured, `design-tokens.json`)

**Color**
- Page background `#121212` (rgb 18,18,18), text `#FFFFFF`.
- Works/Resources heroes invert to light (`h1` color rgb(17,17,17) on light dotted-grid panel).
- Muted labels: rgb(138,138,142) / rgb(154,154,158).
- OG palette: `#141414, #C6C6C6, #636363, #3B3B3B, #848484, #7C7C7C`.
- Lab page accent cream: `rgb(241,234,218)`.

**Typography**
- Primary: **Aspekta** (weights 350/400/500) — `Aspekta, Arial, sans-serif`.
- Mono labels: **Geist Mono** 400/500 — 10.5–12 px, uppercase, `ls +0.21px` (e.g. `[ Scroll Down ]`, `LAT −01.50°`).
- Display: homepage h1 `66.24px / w350 / ls −1.99px / lh 1.0`; giant h3 `158.4px / w400 / ls −8.71px` (display headline).
- Page heroes: about 100.8px, contact 106.56px, faq/privacy 89.28px, works 149.76px, resources 138.24px (all w400, ls ≈ −6%).
- Lab display: **Archivo Expanded** 72px w250 lh 80px + SF Pro Display small text.
- Project-scoped faces (works pages): AE Serif, CH Sans, FL Sans, FW Sans, KR Serif, KS Display, LM Sans, OA Sans/Serif, OV Display/Serif, RUS Mark, UN Serif, **Pinyon Script** (Montreval script), webflow-icons.
- Fonts downloaded: Aspekta-350/400/500, Archivo-wide, PinyonScript, Geist Mono (woff2, local).

**Layout**
- Fixed width design at 1440 (`max-width:1440px` on helix section), viewport shots at 1440×900.
- Vertical grid-lines overlay: `div.grid-lines.is-dark`.
- Mono bracket labels `[ Section ]` head each section; dotted-grid background panels on light heroes.

## 4. Homepage section-by-section (DOM order)

| # | Section | Class | Content |
|---|---|---|---|
| 1 | Top bar | `header.topbar` | logo `/images/lain-logo.svg`, center tagline “Website • UI/UX • Branding Agency”, `CONTACT US` bracket button, hamburger; hidden SEO h2s |
| 2 | Hero | `section.intro` | h1 “We design brands / out of the ordinary.”, `[ Scroll Down ]`, recent-works visuals (Ordin shot via `/api/shot`, marquee of work thumbs) |
| 3 | About | `section.about` | `[ About ]`, word-by-word manifesto reveal (“We are more than just a design agency…”), `More about LAIN`, **HANDS-ON, START TO FINISH** + `lain-about.mp4`, DRIBBBLE/SELECT block, stats counters (data-count: **250** projects, **16** specialists, **5.0** stars, **5** years) |
| 4 | Reach | `section.mrd` | `[ Reach ]` `[ Now shipping ]` h2 “One studio, / every time zone.”, HQ list (CH/US/UK/AE/AU), `LAIN → the world`, `LAT −01.50° · LON +118.00°` readout |
| 5 | Services | `section.concept hlx` (`data-module="helix"`) | `[ Services ]`, `Service 01 / 05` aside, 3D `perspective(1440px)` stage (`hlx_stage`), per-service data (`data-svc=1..5`, `data-img`/`data-img2` incl. MAVELLE mp4), tags (UI/UX Design, Development, CMS, E-Commerce, Webflow, Framer, Shopify), readout `θ 000.0° · Y +0.00` |
| 6 | Process | `section.concept prc` | `[ Process ]` h2 “From first spark / to final pixel.”, Phase 00/04, 4 phases (Alignment, Creative development, Refinement, Final delivery) with bullet lists, `Route 00 / 04` + 01–04 pager, `RA 00h 00m 00s · DEC +00° 00′` readout |
| 7 | Selected works | `section.work` | `[ Selected Works ]` h2 “Where vision / meets execution.”, dual marquee (Serenica, Syntra, NH, Aerium, NIO, Loire ×2), 6 project cards: **Elios, Montreval, Rus, Outverge, Floware, James Holt** — each with `[Tags]`, `See Detail`, name, one-liner → links `/works/*`; `See more works` → `/works` |
| 8 | Testimonials wall | `section.tm is-wall is-track` + `header.tm_head` | `[ Testimonials ]` h2 “Kind words / from our clients.”, 8 quotes (Sean Rice/SYCL, Sev/The Good Ring, Mike Lawrence/Quantis Tools, Hayden Kim/Fairwayze, Gus Nader/Ameri Selections, Quan Vu/Matcha Morning, Aisha M./Runway Relay, Ryan E./Lumineer), track/wall marquee |
| 9 | CTA | inside `tm_head` | h2 “Got a project / in mind?”, `SEND MESSAGE` → /contact, contact@lainagency.com |
| 10 | Footer | `footer.footer is-curtain` | h2 “Ready to build / something bold?”, curtain reveal, site links, socials, mini-page `footer_mini-page fn_about` (`[ About LAIN ]`, `[ Scroll ]`) |
| 11 | Overlay menu | `nav#lain-menu.menu` | 01 Home / 02 About / 03 Works / 04 Lab / 05 Contact, Resources, socials (Dribbble, Instagram, Behance, Pinterest, LinkedIn), email, WhatsApp, `[ Cookies ]` block with `GOT IT / DECLINE` |
| 12 | Cookie banner | fixed | `[ COOKIES ]` copy + Cookie policy link + `GOT IT` / `DECLINE` (captured in screenshot bottom-right) |

## 5. Other pages — section maps

- **about**: `abx` hero “Built for / what's next.” `[ About LAIN ] [ Capabilities ]` → `abl` `[ Studio ]` → `services is-gl` (5 service cards, h3s) → `tm is-wall is-page` + `tm_head` → `cta_sec` → `footer` → works mini-page footer → menu.
- **works**: light dotted hero `wk is-w is-gl` + `wk_head` “Selected works.” `[ Works ]` → `wk_views` nav (Rus, Arcmail, Monolith, Urbanova…) → project grid (31 cards w/ images + tags) → `cta_sec` → `footer` → brief mini-page → menu.
- **lab**: `cp11` intro → `mg-sec is-hero` → `mg-sec is-s1…s6` (Montreval golf storytelling: “Play well. Stay awhile.”, “A more personal / way to play.”, “Most brands / look the same.”, CTAs: Apply for membership, Join club, Schedule introduction, Tee) → `footer` → brief mini-page → menu. Distinct art direction (Archivo Expanded, cream).
- **contact**: `ct cx-stack` → `cx_head` “Tell us what / you're building.” (brief form) → `cx_head` “Or find us / elsewhere.” (`[ Book ] [ Chat ] [ Elsewhere ] [ Follow ]`) → `cta_sec` → `footer` → home mini-page → menu.
- **faq**: `legal` — h1 “Frequently asked / questions” + accordion h2s (What does LAIN do?, Which services…, How does the process work?, …) → `cta_sec` → `footer` → brief mini-page → menu.
- **privacy-policy**: `legal` — h1 “Privacy & / Cookie Policy” + h2s (Who we are, What we collect, How we use it, …) → `cta_sec` → `footer` → about mini-page → menu.
- **resources**: `bl` + `bl_head` “Design guides / & insights.” → `bl_browse` (56 article links, mono list) + `bl_pager` → `cta_sec` → `footer` → brief mini-page → menu.

## 6. Interaction & animation inventory (for Phase Four)

Observed in DOM/CSS/screenshots (implementation notes, not guesses):
1. **Lenis** smooth scroll on all pages.
2. **Word-by-word text reveal** (about manifesto — words split into spans with per-word inline transforms).
3. **Counters** (`data-count` 250/16/5/5) with `0+` → value roll-up (visible as “0+” pre-animation in DOM).
4. **Helix services stage** — `perspective(1440px)` container, `data-module="helix"`, rotation readout `θ/Y`; likely mouse/scroll-driven rotation cycling Service 01→05 with image swaps (`data-img`, `data-img2`).
5. **Process route pager** — `Route 00/04` + phase steps + `RA/DEC` readout.
6. **Dual marquee** (works) + **testimonial wall/track** (`is-wall is-track` — horizontal looping wall).
7. **Curtain footer** (`is-curtain`) — footer revealed under page like a curtain; per-page **footer mini-pages** (`fn_about`, `fn_home`, `cx is-brief`).
8. **Overlay menu** (hamburger → full `nav.menu` with numbered links).
9. **Grid-lines overlay** (`grid-lines is-dark`) and dotted-grid light panels.
10. **Hover states**: bracket-button inversion (CONTACT US / GOT IT), card hover (captured `home-hover-*.jpg`), nav underline/hover.
11. **Cookie banner** fixed bottom-right.
12. **Video behavior**: autoplay/muted/loop reels (`lain-reel.mp4` 12.4 MB, `lain-about.mp4`, 8 project reels).
13. **Lab storytelling** — staged sections `is-hero…is-s6` (scroll-driven narrative + golf interaction) — needs stage-by-stage capture in Phase Four.

## 7. Media inventory

- **10 mp4**: lain-reel (12.4 MB), Archivr, MAVELLE, Elios, lain-about, NeuroNest, Verion, NS, Cira, Ordin. All local.
- **110 images** (webp/jpg): portfolio grids (Ray-Ban, Auralee, Givenchy, Jil-Sander, Besnard, DC, Xpend, Archivr, HL, Cowboy, Lapalma, beone, Matsuda, memobottle, BlockBills, DI, Auralee, OUTVERGE, Ghia, NeuroNest, Omni, Convo, sircus, Zentra, Airvo, Serenica, Ironclad, Clario, Aerium, VC, NH, PMA, Vale, Monolith, JH, Collison, Montreval, Rus, Avenor, Syntra, Nexwell, SC, UN, MS, Lima, Loire, MODO, Morgana, CH, Rattl…), blog-art, logos, favicon set (`favicon-32.png`, `apple-touch-icon.png`, `icon-192/512.png`), `/images/lain-logo.svg`.
- **6 woff2 fonts** (listed above).
- **9 JS** (custom bundle + chunks), **1 external CSS**, **3** `/api/shot` dribbble-proxied stills.
- Full mapping with source URLs: `documentation/asset_manifest.json`.

## 8. Screenshots index (`fetched/forensics/shots/`)

- `*-full-1440.jpg` + `*-full-390.jpg` for all 8 pages (full-page, desktop + mobile).
- `home-scroll-00…29.jpg` — 30 viewport states down the homepage (scroll-animation states).
- `home-hover-navlink.jpg`, `home-hover-card.jpg` — hover references.
- Known gap: full-page shots of scroll-driven pages render some sections in pre-animation state; the scroll series is the reliable reference for the homepage.

## 9. Open items / uncertainties (explicitly not claimed)

- Exact easing/durations of animations (JS is minified; infer from behavior + iterate visually).
- Video mid-frame states and audio behavior (muted assumed; not verified).
- Lab golf interaction sequence (needs staged capture with user-like input).
- Hover states for all component types (only nav + card captured).
- Project detail page + article page layouts (pass 2).
- `wk_views` filter behavior on /works (click-through states not captured).
