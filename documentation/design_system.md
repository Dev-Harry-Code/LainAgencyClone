# Design system — LAIN (measured from reference)

All values measured from captured CSS (`fetched/forensics/css/`, inline `<style>` blocks) and `design-tokens.json`. Units as authored (vw for display type, px for chrome).

## Color

| Token | Value | Use |
|---|---|---|
| `--bg` | `#121212` | dark page base (body, tm, legal) |
| hero bg | `#050505` | intro stage |
| panel dark | `#181818` (`rgb(18,18,18)`) | abx, services, cx, cp11, cta_sec |
| cta bg | `#0d0d0d` | cta card section |
| `--paper-white` | `#f1f1f3` | paper sections (about, mrd, works, resources, cards) |
| `--paper-tint` | `#e3e3e6` | paper rules, chips, media placeholders |
| board ivory | `#efefea` | mg-board, wireframe sheets |
| text primary | `#ffffff` / `#111111` | dark / paper |
| `--muted` | `rgb(138,138,142)` `#8a8a8e` | labels, secondary |
| `--muted-2` | `rgb(154,154,158)` `#9a9a9e` | tertiary, footer legal |
| body muted | `rgb(85,85,90)` `#55555a` | paragraphs on paper |
| dark rules | `#2a2a2e`, `rgb(42,42,46)`, `rgb(58,58,62)` | hairlines, inputs |
| paper rules | `#d0d0d4`, `rgb(208,208,212)`, `#cfcfd3` | hairlines on paper |
| accent (lab) | `#adf353` (pins done), `#ff5fa2` (pins live) | Montreval construction |
| tags | bg `rgb(31,31,31)` text `rgb(207,207,207)`; paper variant bg `#e3e3e6` text `#55555a` | chips |

## Typography

| Role | Family | Size / leading / tracking |
|---|---|---|
| Display XL (wk_title) | Aspekta | `10.4vw /0.9 / −0.065em` |
| Display L (abx_title) | Aspekta | `7vw /0.94 / −0.06em` |
| Page title (cx/legal) | Aspekta | `6.2–7.4vw /0.92–0.95 / −0.06em` |
| Section H2 (mrd/prc/work) | Aspekta | `3.24–4.3vw /1.05–1.16 / −0.03…−0.045em` |
| Beat H2 (lab st_h) | Aspekta | `4.4–5.1vw /0.96 / −0.062em` |
| Card name (wk_name) | Aspekta | `2.1vw /1.1 / −0.035em` |
| Legal question | Aspekta | `1.9vw /1.1 / −0.03em` |
| Body (hero_tagline, cta) | Aspekta | `17px /1.65 /0.02em` |
| Label mono | Geist Mono | `12px /1.35 /0.08em` uppercase `[ Label ]` |
| Data mono | Geist Mono | `clamp(10.5px,0.68vw,12px) /1.6 /0.02em` uppercase |
| Nav menu | Geist Mono + Aspekta | `12px` index + `3.6vw` item |

Fonts shipped: `Aspekta-350/400/500`, `Geist Mono`, `Archivo-wide`, `PinyonScript` (`public/fonts/`). Per-project case-study fonts (AE Serif, OA Sans/Serif, FL Sans, Instrument Serif, …) belong to stretch project pages.

## Spacing & grid

- Page gutter: `2.5vw` (mobile `16px`).
- 10-column grid: `grid-template-columns: repeat(10,1fr)` + `.grid-lines` overlay (vertical hairlines; `is-dark` variant on dark bg).
- Section rhythm: paper sections `padding: 14–16vh 0`; dark chapters use sticky100vh stages inside tall wrappers (intro900vh, abx660vh, prc520vh, hlx-wrap500vh, cp11≈3000vh, cta_sec175vh).
- Card gaps: works track `12vw`; wk grid `5vw 2.5vw`; tmw columns `2.5vw`.

## Components

- **Bracket button** `.bracket-btn`: mono uppercase text +8 corner brackets (8×1px gradients); hover slides brackets; `is-dark` inverts for paper.
- **Plus marks** `.plus`: `+` glyphs at rule corners (about rules, footer).
- **Tags** `.tag`: mono chip (see colors); `.tag.is-light` = bare uppercase text over media (mix-blend in `project_tags`).
- **Fill reveal** `.fill-word`: word-stagger rise (45ms steps) on in-view; `.line-mask > .line`: line rise `translateY(115%→0)`, `cubic-bezier(0.16,1,0.3,1)` ~0.9s.
- **Counter** `.stat_num`: eased count-up on in-view (cubic out ~1.4s).
- **Readouts**: mono coordinate/HUD strings (ELEV/BEARING, RA/DEC, LAT/LON, θ/Y) — tabular numerals.
- **Wipe**:10-column `scaleY(0→1)` sweep (0.9s,50ms stagger, `cubic-bezier(0.7,0,0.2,1)`) between section themes.
- **Frame corners** `.concept_frame`: inset bracket corners on cards (opacity on hover).

## Motion

- Easing families: reveal `cubic-bezier(0.16,1,0.3,1)`; hover `cubic-bezier(0.25,1,0.5,1)`; wipe `cubic-bezier(0.7,0,0.2,1)`; rules `cubic-bezier(0.19,1,0.22,1)`.
- Durations: line reveal0.7–0.95s; hover0.35–0.6s; wipes0.9s; counters1.4s.
- Scroll patterns: pinned horizontal tracks (works), sticky story chapters (lab), sticky scene stages (intro/about/helix/prc), curtain footer overlap (`margin-top:-100dvh` on lab).
- Theme flips: dark → ivory (`cp11.is-light` swaps `st_fade` gradient + text colors over0.35s).

## Breakpoints

- ≤991px: sticky stages `100svh`, grids collapse (about/works/stack variants: `.work.is-stack`, `.wk` mobile rules), footer reflows to2-col info.
- ≤767px: display sizes switch to `5–7.4vw`/`16px` gutters (media queries in `globals.css`/`sections.css`).
- Hover-only affordances disabled under `(hover:none)` (reference does the same).
