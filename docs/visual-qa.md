# Genesis — Visual QA, Accessibility & Performance Log

This log records browser-verified inspections, resolved visual/layout defects, accessibility checks, and performance notes across Phases 4, 8, and 9.

---

## 1. Defects Found & Resolved

| ID | Phase Found | Viewport / Context | Cause | Fix Applied | Verification |
|---|---|---|---|---|---|
| QA-01 | Phase 2 | Asset Cutouts (`sena-slash.webp`) | Enclosed white background triangles trapped between Sena's hair locks and cyan collar were skipped by a wide `28%` head-protection band. | Narrowed eye-sclera protection band to `6%–15%` vertical head span and `< 65px` area in Python cutout script. | Re-inspected `cutout_verification_dark.png`; zero trapped white patches or eaten eye highlights. |
| QA-02 | Phase 4 | Desktop `1440×900` post-strike `<h1>` | Dynamic inline `background` update on React re-render dropped `-webkit-background-clip: text` in Chromium, painting a blurred gradient rectangle over `GENESIS`. | Moved gradient text styling into CSS classes `.genesis-crest-title` and `.genesis-crest-title--unveiled` in `src/styles/global.css`. | Verified crisp gradient `GENESIS` text pre- and post-strike in desktop and mobile screenshots. |
| QA-03 | Phase 4 | Mobile `390×844` `#prologue` | CSS grid `1fr` tracks + `minmax(150px, 1fr)` stats strip forced `.prologue-copy` to `474px` wide inside a `375.2px` inner width, clipping right-edge badges, text, and Sena's arm. | Replaced grid tracks with `minmax(0, 1fr)`, added `min-width: 0`, changed `SenaCharacter` image to `width: 100%; height: 100%; object-fit: contain`, and set `.prologue-stats-strip` to `minmax(min(125px, 100%), 1fr)`. | Verified `width <= 375.2px` across all Prologue elements on `390×844`. |
| QA-04 | Phase 8 | Desktop `1440×900` header & pose transition | Header pills (`Reg: COMING SOON`, `Motion: On`) wrapped onto two lines; `AnimatePresence mode="wait"` caused brief opacity dip when swapping poses. | Added `white-space: nowrap; flex-shrink: 0;` to header pills/buttons; preloaded all 5 Sena pose WebPs once on mount and removed `mode="wait"` gap. | Verified single-line header pills and seamless pose crossfade in Phase 9 capture. |
| QA-05 | Phase 8 | Laptop `1280×800` header | Showing `Reg: COMING SOON` + all 9 nav links + 3 toggles clipped `SFX: Off` past `1264.8px` right edge. | Made `.atlas-reg-pill` visible at `>= 1380px` (while keeping Registration COMING SOON visible in Prologue & Finale) and compacted desktop nav padding at `>= 1180px`. | Verified at `1280×800`: `SFX: Off` right edge `1208.4px <= 1264.8px`. |
| QA-06 | Phase 8 | Vitest JSDOM parallel load | Loading `three` via `React.lazy` across parallel JSDOM workers exceeded 5s default test timeout on `<App />` renders. | Added synchronous `supportsWebGL()` guard in `src/App.tsx` (skipping `three` fetch entirely when WebGL is absent), singleton `posesPreloaded` guard, and `maxWorkers: 2` / `testTimeout: 15000` in `vitest.config.ts`. | All 5 test files (13 tests) pass cleanly. |

---

## 2. Final Phase 9 Verification Summary (`http://localhost:4173/`, Production Build)

| Check | Result | Scope & Evidence |
|---|---|---|
| Production Build (`tsc -b && vite build`) | **Passed** | Zero TypeScript errors; async `InfiniteCitadel3D` (`11.50 kB`) and `vendor-three` (`535.98 kB`, `133.47 kB` gzip) code-split cleanly. |
| Automated Test Suite (`npm test` / Vitest) | **Passed (13/13)** | 5 suites: `sponsorForm`, `motionSystem`, `eventContent`, `accessibility`, `citadel3d`. |
| Laptop `1280×800` Browser QA | **Passed** | 0 console errors, 0 failed requests, WebGL 3D Citadel active, all header controls fit (`1208.4 <= 1264.8`). |
| Desktop `1440×900` Browser QA | **Passed** | 0 console errors, 0 failed requests (`50/50` `200 OK`), 3D `CAM.01`–`CAM.09` shots verified, Strike sequence verified, 3D/2D toggle verified, Sponsor form validation + honest unconfigured boundary verified, FAQ accordion & disabled Registration button verified. |
| Tablet `768×1024` Browser QA | **Passed** | 0 horizontal overflow (`752.8 <= 768`), Atlas chapter drawer opens & closes via `Escape`. |
| Mobile `390×844` Browser QA | **Passed** | 0 horizontal overflow (`375.2 <= 390`), 3D Infinite Citadel renders behind readable frosted cards, mobile `Back / Skip / Next` bottom stepper verified without covering footer. |
| Real Server Delivery of Sponsor Form | **Not Configured (By Design)** | No live backend server exists (`VITE_SPONSOR_ENDPOINT` unset); verified `200 OK` / `500` handling via mocked fetch unit tests and honest `Not Sent — No Live Backend Connected Yet` state in live browser. |
