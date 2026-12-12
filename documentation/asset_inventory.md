# Asset inventory — clone (`public/`)

Source of truth for what is local vs pending. Master manifest with source URLs: `asset_manifest.json` (390 files /72MB from capture). Capture re-run `48924512715` (DOM-URL harvest) closes the "pending" list below.

## Fonts (`public/fonts/`)

| File | Family | Used by |
|---|---|---|
| `Aspekta-350.woff2`, `Aspekta-400.woff2`, `Aspekta-500.woff2` | Aspekta | display/body (350=hero,400=body,500=labels) |
| `geist-mono-or3nQ6H-1_WfwkMZI_qYFrcdmg.woff2` | Geist Mono | mono/labels/HUD |
| `Archivo-wide-*.woff2` | Archivo Wide | (spare / project pages) |
| `PinyonScript-*.woff2` | Pinyon Script | (spare / project pages) |

## Images (`public/images/`)

| Group | Count | Status |
|---|---|---|
| Home works cards (`26624315_Serenica`, `26336713_OUTVERGE`, `27017549_Aerium`, `26806967_NIO`, `27119196_NH`, `27462147_Syntra`, `27673404_Loire`, `27213762_Floware`, `27288946_JH`, `27373288_Montreval`, `27412132_Rus`, `25384719_Ray-Ban`, `27275535_Monolith`, `27569879_UN`, `25690037_Archivr`, `26421725_NeuroNest`, `26427853_Omni`, `27766428_CH`, …) | ~40 | ✅ |
| Project thumbs `works/*-p-800.webp` (8 of31: arcmail, creagen-hayes, james-holt, monolith, outverge, rus, verden +1080 variants) |8/31 | ⏳ pending re-capture |
| `montreval-case/*` (hero-photo, hero-title, hero-nav, home-2…7, cc-*, dr,5i) |0/12 | ⏳ pending re-capture |
| `blog-art/*` article heroes |12/~50 | ⏳ partial — pending re-capture |
| `ph-08-strip.webp` (footer collage), `lain-logo.svg`, favicons (`favicon.ico`, `apple-touch-icon.png`, `icon-192/512.png`) | ✅ | |
| API shots (`shot-ordin.webp`, `shot-still-1.webp`, `shot-still-2.webp` — magic bytes = WebP, renamed from `.bin`) | ✅ | |
| Image-search scratch (`image-search/`) | — | git-ignored, not part of clone |

## Video (`public/media/`)

| File | Use | Status |
|---|---|---|
| `lain-reel.mp4` | hero bg | ✅ |
| `lain-about.mp4` | about media rail | ✅ |
| `27602125_Elios.mp4`, `27621487_NS.mp4`, `27594360_Cira.mp4`, `26288457_NeuroNest.mp4`, `27782711_Verion.mp4`, `27610251_MAVELLE.mp4`, `27776031_Ordin.mp4`, `25639187_Archivr.mp4` | works columns/cards | ✅ |
| `ovia-home.mp4`, `kiosk-home.mp4`, `27691125_LAGO.mp4`, `mavelle-slide-01.mp4` | works index cards16/20/25/27 | ⏳ pending re-capture |

## Favicons / manifest

`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest` — ✅ in `public/` (site.webmanifest at root of public).

## Capture gaps & how they close

The original capture never requested lazy assets (`data-src`/`data-lazy` never entered viewport). Two script patches (PRs #3, #4) fixed this:

1. force `loading=eager` + scroll every page before asset collection;
2. harvest all DOM-referenced asset URLs directly into the download list.

Run `48924512715` (in progress at time of writing) → download `capture-data` tarball via `codeload.github.com` → extract over `fetched/` → copy new files into `public/` (works `*-p-800`, `montreval-case/`, `blog-art/`, missing mp4s).

## Not cloned (honest gaps)

- WebGL/GL-rendered textures (hero mosaic, helix textures, sphere cards) — replaced with DOM/video equivalents per `interaction_audit.md`.
- Per-project fonts for31 case-study pages — stretch scope.
- Article body pages (~56) — stretch scope (listing page only).
- Third-party: Calendly (`/book` links out), WhatsApp, social profiles — external links kept as-is.
