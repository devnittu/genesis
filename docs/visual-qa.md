# Genesis — Visual QA, Accessibility & Performance Log

This log records all visual inspections, resolved defects, accessibility checks, and interactive 3D Castle verification across Phases 4 through 9 (including the Walkable Japanese Castle, Physics, Signboards, Wall Posters & Team Discussion Lounge upgrades).

---

## 1. Defects Found & Resolved

| ID | Context | Cause | Fix Applied | Verification |
|---|---|---|---|---|
| QA-01 | Asset Cutouts (`sena-slash.webp`) | Enclosed white pockets trapped between hair locks and collar exceeded the initial head cutoff mask. | Narrowed sclera protection to `6%–15%` vertical head band & `< 65px` area in Python cutout script. | Inspected dark composite check; zero trapped white artifacts. |
| QA-02 | Mobile Layout (`390×844`) | Unconstrained CSS Grid `1fr` tracks pushed content wider than `375.2px` inner width. | Enforced `minmax(0, 1fr)`, `min-width: 0`, and responsive `repeat(auto-fit, minmax(min(120px, 100%), 1fr))`. | Verified zero horizontal overflow at `390×844`. |
| QA-03 | Laptop Header (`1280×800`) & Mobile Header (`390×844`) | Text labels inside top controls clipped trailing buttons on narrower widths. | Collapsed secondary button labels below `720px` with full `aria-label` descriptions. | Verified all header controls fit inside `1264.8px` (`1280`) and `375.2px` (`390`). |
| QA-04 | Vitest JSDOM Parallel Runs | Lazy-loading `three` inside JSDOM triggered 5s worker timeouts. | Added synchronous `supportsWebGL()` pre-check in `App.tsx`, singleton pose preload, and `maxWorkers: 2`. | All 6 test files (17 tests) pass reliably. |
| QA-05 | Dawn Keep Portal (`z = -98`) | Low-opacity circle & bridge-top point light made portal look dim and cast a specular highlight on the bridge. | Added `SkyDome` sunset gradient, additive sun-halo portal texture, physical cedar lantern posts, higher wood roughness (`0.78`), and repositioned light onto the Torii gate. | Verified rich Dawn Keep vista in `1440×900` capture. |
| QA-06 | Grand Hall Center Obstruction (`(0, 0, 0)`) | Skipped iterations in the Infinite Castle `InstancedMesh` loop left default identity matrices anchored at `(0, 0, 0)` across the central carpet. | Replaced `continue` skips with explicit outer-chasm offsets (`±42+` lateral clearance around the main castle core) so every instance is positioned cleanly outside the interior. | Verified completely unobstructed red-carpet Grand Hall vista to stairs & bell loft. |
| QA-07 | Responsive POV Header (`390×844`) & Desktop Wayfinder (`1440×900`) | Long keyboard hint pushed trailing room pills right on `1440px`, and `All Facts` width crowded the `GENESIS` crest at `390px`. | Shortened desktop walk hint, made room strip flexible (`flex: 1 1 auto`), scaled brand lettering cleanly with `clamp()`, and collapsed `All ` prefix on `< 720px`. | Verified `23.70px` mobile crest clearance and all 9 room pills visible on desktop. |

---

## 2. Final Production QA Summary (`http://localhost:4173/`)

| Check | Result | Evidence |
|---|---|---|
| Production Build (`tsc -b && vite build`) | **Passed** | Zero TypeScript errors; `BigJapaneseCastle3D` (`38.82 kB`, `15.00 kB` gzip) and `vendor-three` (`538.48 kB`, `134.25 kB` gzip). |
| Automated Test Suite (`npm test`) | **Passed (19/19)** | 7 suites: `sponsorForm`, `motionSystem`, `eventContent`, `accessibility`, `citadel3d`, `walkableCastle`, `avatarAndPov`. |
| Courtyard Gate & Auto-Enter (`1440×900`) | **Passed** | 0 console errors, 0 failed requests (`50/50`); verified Courtyard *Otemon* Gate curved eaves, and clicking either `Enter the Castle` or the 3D Shoji Gate automatically dismisses the arrival overlay cleanly. |
| 3rd-Person POV, Speed & Castle Interior (`1440×900`) | **Passed** | Verified fast `WASD` + `Shift` sprint, `Space` jump, `1st POV` ↔ `3rd POV` (`V`) toggle showing the articulated 3D anime avatar, unobstructed central Grand Hall vista, Team Tea Lounge sit/stand (`W` stand), *Bonshō* temple bell ring (`Ring Bell`), and all 9 bottom wayfinder pills visible cleanly. |
| Mobile Walkable View (`390×844`) | **Passed** | 0 console errors, 0 failed requests; Touch D-Pad + `JMP`, POV toggle (`3rd`), and `GENESIS` crest (`23.70px` gap) fit inside `390px` with zero clipping. |
| Sponsor Enquiry Boundary | **Verified (Honest Boundary)** | Client validation, mocked `200 OK` / `500` unit tests, and live browser `Not Sent — No Live Backend Connected Yet` notice verified (`VITE_SPONSOR_ENDPOINT` unset). |
