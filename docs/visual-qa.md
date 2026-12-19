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

---

## 2. Final Production QA Summary (`http://localhost:4173/`)

| Check | Result | Evidence |
|---|---|---|
| Production Build (`tsc -b && vite build`) | **Passed** | Zero TypeScript errors; async `BigJapaneseCastle3D` (`34.02 kB`, `13.29 kB` gzip) and `vendor-three` (`538.48 kB`, `134.25 kB` gzip). |
| Automated Test Suite (`npm test`) | **Passed (17/17)** | 6 suites: `sponsorForm`, `motionSystem`, `eventContent`, `accessibility`, `citadel3d`, `walkableCastle` (including AABB collision, gate lock, staircase climb, and tea dais physics). |
| Courtyard Gate & Signboards (`1440×900`) | **Passed** | 0 console errors, 0 failed requests (`50/50`); verified `GENESIS CASTLE` wooden *Kanban* signboard, cherry blossom trees, *Tsukubai* stone water basin, and physical *Otemon* shoji doors. |
| Walkable Physics, Interior Props & Lounge (`1440×900`) | **Passed** | Verified `WASD` movement, `Space` jump, mouse-drag 360° look, `西翼 HALL OF DOMAINS` / `二階 UPPER GALLERY STAIRS` signboards, split *Noren* curtains, South-West **Team Discussion Tea Lounge** (*Chabudai*, *Zabuton* cushions, tea set, gold *Byōbu* screen), `₹60,000` Treasury wall poster, and 3 hanging Codex scroll posters. |
| Mobile Walkable View (`390×844`) | **Passed** | 0 console errors, 0 failed requests; Touch D-Pad + `JMP` button and horizontal Wayfinder bar fit cleanly; `All Facts` drawer opens/closes cleanly. |
| Sponsor Enquiry Boundary | **Verified (Honest Boundary)** | Client validation, mocked `200 OK` / `500` unit tests, and live browser `Not Sent — No Live Backend Connected Yet` notice verified (`VITE_SPONSOR_ENDPOINT` unset). |
