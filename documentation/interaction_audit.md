# Interaction audit — reference vs clone

Reference interactions inventoried in `website_audit.md` §6 (from DOM/CSS/JS inspection of the capture). This file records what the clone implements, how, and what is honestly approximated.

## Legend

- ✅ implemented (behavior present in clone)
- 🟡 approximated (different technique, same visible intent — documented)
- ⬜ not implemented (listed with reason)

## Inventory

| # | Reference interaction | Clone | Notes |
|---|---|---|---|
| 1 | Lenis smooth scroll (all pages) | 🟡 | Native scroll + rAF-driven progress hooks; Lenis not installed (no npm registry need — could add later) |
| 2 | Intro:900vh pinned hero, video bg, title parallax/fade, recent-works thumb | ✅ | `components/home/Intro.tsx` — `<video>` bg + scroll-linked title transform/opacity |
| 3 | Intro: WebGL texture grid (48 media sources) | 🟡 | Video background instead of GL texture mosaic; same visual role |
| 4 | About: word-fill reveal on scroll | ✅ | `.fill-word` stagger via `useInView` |
| 5 | About: stats count-up (`data-count`250/16/5/5) | ✅ | `Counter` component, cubic ease-out |
| 6 | About: media rail sticky video | ✅ | `lain-about.mp4` autoplay muted loop in sticky rail |
| 7 | Reach: rotating wireframe globe + city labels cycling `is-current` | 🟡 | Canvas2D lat/long projection (not Three.js); labels position via same projection, `is-current` cycles every ~2.3s |
| 8 | Helix:5-service cylinder carousel driven by scroll (500vh) | ✅ | CSS3D `rotateY` stage,10 cards, active title swap, θ readout |
| 9 | Process: pinned starfield + route draw + phase nodes + timeline bars + RA/DEC readout | ✅ | Canvas seeded starfield + SVG route (`pathLength=1` draw), nodes activate per quarter, bars fill, readout computed from progress |
| 10 | Works: pinned horizontal track (intro →2 marquee columns →6 project cards) | ✅ | Spacer-height + `translate3d` from scroll progress; ruler marker tracks progress |
| 11 | Works: pixel-canvas image transitions (`.pixel_cv`) | ⬜ | Canvas pixelation effect omitted; plain images with hover zoom |
| 12 | Project card hover: "See Detail" pill + difference-blend tags | ✅ | `.project_view` translate/opacity on hover; tags `mix-blend-mode: difference` |
| 13 | Testimonials: horizontal quote track with scroll parallax | 🟡 | Track renders; scroll-driven X parallax not yet wired (row static) |
| 14 | Testimonials card hover: dark fill rise + corner frame | ✅ | `.tmw_fill` scaleY + `.tmw_frame` opacity on hover |
| 15 | CTA card parallax inside175vh `cta_sec` | 🟡 | Sticky positioning, no JS parallax on frame |
| 16 | Footer curtain (content scrolls off revealing footer) + next-page mini flyover | 🟡 | Footer renders normally; lab uses `margin-top:-100dvh` overlap; mini page = static preview panel (label + title + strip image) |
| 17 | Menu: full-screen overlay, per-letter roll, `menu_dot` for current route, studio clock | ✅ | `usePathname` → `aria-current` + `is-current` dot; StudioTime `Intl` ticking Asia/Jakarta |
| 18 | Cookie consent dialog (Got it / Decline, localStorage) | ✅ | `CookieBanner.tsx` |
| 19 | Works index: category filters, search, Grid/360° toggle | ✅ | Filters+search client-side with empty state; **360° = simplified draggable card ring** (reference renders a WebGL sphere) 🟡 |
| 20 | Works index: card hover frame/preview | ✅ | frame corners + "See Detail" + zoom |
| 21 | About services index: sticky odometer side (01/05, number, title swap) | ✅ | Scroll progress → active service; odometer digits swap (no wheel3D roll) 🟡 |
| 22 | Lab:22-beat sticky story with line reveals, count, theme flip | ✅ | `LabStory.tsx` — beat/scene mapping, `st_line` rise, curtain fade |
| 23 | Lab: Montreval mark construction (guides draw, outline draw, fill, construction pins) | ✅ | SVG `stroke-dashoffset` driven by chapter progress; pins pop in sequence, green when done |
| 24 | Lab: wireframe annotation boxes revealing design stages | ✅ | Extracted box geometry from reference DOM, scaled sheet, crossfade per scene |
| 25 | Lab: GL scenes (gl-canvas backgrounds, cxb_box grab) | 🟡 | CSS gradients/animation instead of WebGL |
| 26 | Contact: form focus rules, chip selects, file drop list, trap field | ✅ | Focus scaleX rules, multi/single-select chips, file list with remove; submit = client-side validation + status note (no backend) |
| 27 | Contact: channels letter-roll rows with white hover sweep | ✅ | Per-char rise on in-view; row hover expands `.cxc_hl` white bar |
| 28 | Resources: filters, search, pagination (10/page) | ✅ | |
| 29 | Legal pages: rule-draw per item on scroll (`--legal-rule`) | 🟡 | Rules render statically at full width (scaleX1); scroll-draw not wired |
| 30 | Sound toggle (topbar `sound-svg`) | ⬜ | Visual button only — no audio engine on reference either for muted autoplay reel (documented) |

## Known behavioral gaps to close (priority)

1. Testimonials row scroll parallax (#13)
2. Legal rule draw on scroll (#29)
3. Works ruler label click → scroll to card (labels render; click not wired)
4. Lenis smooth scroll (#1) — optional install
5. Visual QA pass may surface sizing/position deltas — tracked in `progress.md` M10
