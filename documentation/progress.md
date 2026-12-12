# Progress tracker — LAIN clone

Updated: 2026-12-12 (build phase)

## Stack (confirmed)

Next.js 16 (App Router) + TypeScript + plain CSS (original class names, no Tailwind) + Lenis-ready structure. Custom animation layer in `components/anim/`. Dev server: `npm run dev` (port 3000).

## Milestones

| # | Milestone | Status | Notes |
|---|---|---|---|
| M1 | Repository + fetch pipeline | DONE | PRs #1–#4 to main; `.fetchjob/` + `fetch.yml` (revert at project end) |
| M2 | Phase One inspection & audit | DONE | `website_audit.md`, `asset_manifest.json` |
| M3 | Design system documentation | DONE | `design_system.md` (this folder) |
| M4 | Homepage reconstruction | DONE (v1) | All 9 sections on dev; visual QA pending (M10) |
| M5 | About + Works reconstruction | DONE (v1) | About: 660vh hero, studio, services index, wall tm. Works: 31 cards, filters, search, 360° ring |
| M6 | Lab reconstruction | DONE (v1) | cp11 story engine:22 beats, wireframe scenes, mark-construction chapter (light flip, board, pins) |
| M7 | Remaining pages | DONE (v1) | contact, resources (50 articles), faq (11), privacy (8 clauses) + CTA/footer shells |
| M8 | Animations and interactions | PARTIAL | FillText/line reveals, counters, sticky chapters, horizontal track, hover states done. WebGL/GL scenes approximated (documented in `interaction_audit.md`) |
| M9 | Responsive optimization | PARTIAL | Base + media-query fallbacks written; mobile visual QA pending (ref shots: `fetched/forensics/shots/*-390.jpg`) |
| M10 | Final visual QA | NOT STARTED | Compare against `fetched/forensics/shots/home-scroll-*.jpg` etc. |
| — | Asset completeness re-capture | DONE | Run `48924512715` succeeded; tarball extracted; +235 files synced to `public/`; **0 missing asset refs across all 8 pages** (verified by HEAD-check audit) |
| — | Stretch:31 project pages | NOT STARTED | After core delivery |
| — | Stretch: ~56 articles | NOT STARTED | After core delivery |

## Page status

| Page | Dev route | Render | Notes |
|---|---|---|---|
| Home | `/` | ✅ 200 | hero/about/reach/helix/process/works/tm+cta/footer |
| About | `/about` | ✅ 200 | |
| Works | `/works` | ✅ 200 | all31 `*-p-800` present |
| Lab | `/lab` | ✅ 200 | montreval-case images synced |
| Contact | `/contact` | ✅ 200 | form is client-side demo (no backend — documented) |
| Resources | `/resources` | ✅ 200 |50 cards all in DOM (paged via `hidden`), filters/search/pager; all blog-art present |
| FAQ | `/faq` | ✅ 200 |11 items |
| Privacy | `/privacy-policy` | ✅ 200 |8 clauses incl. full Cookies section |

## Pending fixes / known gaps

1. ~~Asset re-capture~~ DONE — run `48924512715`,0 missing refs (audit script re-run).
2. Visual discrepancy audit (Instruction 4): automated asset + text parity DONE; pixel-level comparison vs reference shots pending (M10).
3. Menu `is-current` dot: wired via `usePathname` (done); visual check pending.
4. Footer curtain/mini-page flyover simplified to static preview panel (documented).
5. Hero WebGL texture grid, helix GL, globe = canvas/CSS approximations (documented).
6. `image-search/` + `.fetchjob/` cleanup + workflow revert at project end.

## Infrastructure notes

- Reference material: `fetched/` (git-ignored) + remote `capture-data` branch.
- Re-capture: `gh workflow run fetch.yml` → `curl codeload.github.com/.../capture-data` → extract over `fetched/`.
- `node_modules/` untracked as of `7acef26` (repo history still carries it — filter at project end if size matters).
