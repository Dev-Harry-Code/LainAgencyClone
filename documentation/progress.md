# Progress tracker — LAIN reconstruction

Statuses: NOT STARTED · IN PROGRESS · COMPLETED · BLOCKED

## Milestones (per master prompt)

| M | Milestone | Status | Notes |
|---|---|---|---|
| M1 | Complete website inspection | IN PROGRESS | 8/8 core pages captured (DOM + shots + tokens). Project pages (31) + articles (~56) pending pass 2. |
| M2 | Asset inventory and verification | IN PROGRESS | Manifest written (`asset_manifest.json`); 139/139 downloaded OK. Verification audit (dimensions/formats) pending per Instruction 2. |
| M3 | Design system documentation | IN PROGRESS | Tokens measured (`design-tokens.json`), summarized in `website_audit.md` §3. Dedicated `design_system.md` pending. |
| M4 | Homepage reconstruction | NOT STARTED | Awaiting user go-ahead (Instruction 3). |
| M5 | About + Works reconstruction | NOT STARTED | |
| M6 | Lab reconstruction | NOT STARTED | Needs Phase Four interaction capture first. |
| M7 | Remaining pages | NOT STARTED | contact, faq, privacy, resources (+31 project pages, ~56 articles — scope confirm with user). |
| M8 | Animations and interactions | NOT STARTED | Inventory done (`website_audit.md` §6). |
| M9 | Responsive optimization | NOT STARTED | Mobile full-page refs captured for all 8 pages. |
| M10 | Final visual QA | NOT STARTED | Compare harness: reference shots in `fetched/forensics/shots/`. |

## Page status

| Page | Inspection | Assets | Dev | Animation | Responsive | Testing |
|---|---|---|---|---|---|---|
| Home | COMPLETED | COMPLETED | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED |
| About | COMPLETED | COMPLETED | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED |
| Works | COMPLETED | COMPLETED | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED |
| Lab | COMPLETED (structure) | COMPLETED | NOT STARTED | BLOCKED (interaction capture needed) | NOT STARTED | NOT STARTED |
| Resources | COMPLETED (listing) | COMPLETED | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED |
| Contact | COMPLETED | COMPLETED | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED |
| FAQ | COMPLETED | COMPLETED | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED |
| Privacy | COMPLETED | COMPLETED | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED |
| Project pages (31) | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED |
| Articles (~56) | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED | NOT STARTED |

## Infrastructure notes

- Reference material lives in `fetched/` (git-ignored, ~72 MB) + remote safety copy branch `capture-data` (delete at project end).
- Capture pipeline: `.github/workflows/fetch.yml` + `.fetchjob/scripts/` (merged to main via PRs #1, #2 — revert both at project end to leave main clean).
- Re-capture: `gh workflow run fetch.yml` (updates `capture-data`), then pull tarball via `codeload.github.com`.
- Stack decision (proposed, pending user confirmation): Next.js (App Router) + TypeScript + Tailwind + Lenis; custom animation layer mirroring original module structure (intro/about/helix/prc/work/tm/curtain). No GSAP dependency unless needed.
