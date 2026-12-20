# Genesis — Project Status & Final Handover

**Current Phase:** **Phase 9 — Final Visual QA & Handover (COMPLETE)**  
**Project Root:** `C:\Users\itinn\Desktop\genesis`  
**Git Remote & Branch:** `https://github.com/genesis-cml/genesis-1.0-web.git` (`2d-animated`)  
**Hackathon Name:** **Genesis**  
**Experience:** Full-Screen Walkable 2-Floor 3D Japanese Anime Castle (`BigJapaneseCastle3D`) + Authentic Japanese Editorial Typography (`Kaisei Tokumin`, `Shippori Mincho`, `Zen Kaku Gothic New`) + Accessible 2D Fallback  
**Stack:** Vite `6.4.6` + React `19` + TypeScript `5.7` + Three.js (lazy WebGL 3D) + Motion for React (`motion/react`) + GSAP ScrollTrigger + Vitest

---

## 1. Key Implemented Features
- **Full-Scale Walkable 3D Japanese Castle (`BigJapaneseCastle3D.tsx` + `castleArtFactory.ts`):**
  - **Real Walkable Physics:** Momentum-based `WASD` / `Arrow` movement (`Shift` to sprint), `Space` jump & gravity, subtle footstep headbob, smooth staircase elevation (`y = 0` → `y = 7.5m`), raised tatami daises, and solid AABB collisions around pillars, stone lanterns, tables, and shrines (plus Touch D-Pad + `JMP` on mobile).
  - **Interactive Doors, Signboards & Wall Posters:** Physical sliding shoji doors (*Otemon* Gate with curved upturned pagoda eaves & golden finials, West Wing, East Wing) that retract flush behind plaster walls and auto-dismiss the entrance overlay on entry, plus wooden *Kanban* door signboards, split *Noren* doorway curtains, and readable *Washi* wall posters inside every room.
  - **Stylized 3D Anime Avatar & POV Camera (`1st` ↔ `3rd` via HUD button or `V`):** Articulated 3D anime explorer rig (`animeAvatar.ts`) with procedural walk, sprint, leap, and *seiza* tea-sitting animations plus over-the-shoulder wall-clamped 3rd-person follow camera.
  - **Two Cozy Team Discussion & Tea Lounges (*Chashitsu*):** Raised tatami corners with gold *Byōbu* mountain folding screens, *Chabudai* tables, ceramic tea sets, strategy scroll maps, and 4 *Zabuton* cushions—click to physically sit down at the table.
  - **9 Castle Chambers & Landmarks:** Courtyard Gate → Grand Tatami Hall (*Katana-kake*, *Andon* lamps) → West Wing (4 clickable Domain shrines + posters) → East Wing (₹60,000 Gilded Treasury Altar + prize banner) → 18-step Grand Staircase → Upper Chamber of Scrolls (3 Codex posters) → Great Bronze Temple Bell (clickable, swings & rings synthesized cast-bronze *Bonshō* temple bell audio with mallet thud and inharmonic bronze partials for Countdown `COMING SOON`) → Vermilion Council Desk (Alliance & Sponsor Enquiry) → Lantern Archive (FAQ) → Dawn Keep Sky-Bridge & Sunrise Torii Portal (`Registration COMING SOON`).
- **Focused Un-Cluttered Inspection Drawer (`RoomInspectorSheet.tsx`) & 2D Accessible Fallback:**
  - Zero permanent boxes blocking the castle; clicking any 3D object, `Inspect`, or `All Facts` opens a clean Japanese *Washi/Sumi* folio (closing with `Esc` or `Close`).
  - Under `Reduced Motion` or when WebGL is unavailable, falls back seamlessly to the painted 2D WebP chapters with zero lost facts or forms.

---

## 2. Verification Evidence (Run After Final Code Edit)
- **Automated Tests (`npm test`):** **7 test files passed, 19 tests passed** (`sponsorForm.test.tsx`, `motionSystem.test.tsx`, `eventContent.test.tsx`, `accessibility.test.tsx`, `citadel3d.test.tsx`, `walkableCastle.test.tsx`, `avatarAndPov.test.tsx`).
- **TypeScript & Production Bundle (`npm run build`):** Exited `0` cleanly (`tsc -b && vite build`).
- **Live Browser QA (`http://localhost:4173/`):** Verified on Desktop (`1440×900`) and Mobile (`390×844`) with **0 console errors**, **0 failed requests**, auto-dismissal on both *Enter the Castle* and 3D *Otemon* Shoji Gate click, unobstructed crimson-carpet Grand Hall vista, `1st POV` ↔ `3rd POV` animated explorer camera, Team Tea Lounge sit/stand flow, *Ring Bell* action, full 9-pill desktop wayfinder, and non-overlapping `390×844` mobile header + Touch D-Pad. See [`docs/visual-qa.md`](./docs/visual-qa.md).

---

## 3. Known Limitations, Missing Organiser Info & Backend Status
- **Character Scope:** The 2D arrival gate & reduced-motion chapters use 5 curated transparent 2D cel cutouts (`idle`, `draw`, `slash`, `speak`, `welcome`) for Sena Mizuki, while 3rd-person 3D exploration uses a stylized low-poly articulated avatar rig (`src/controllers/animeAvatar.ts`).
- **Missing Organiser Content (in [`src/data/eventData.ts`](./src/data/eventData.ts)):** Official dates/venue, domains (`HACKATHON_DOMAINS`), rules (`CODEX_RULES`), final choice for second ₹5,000 award (*Best UI/UX* OR *Best Open Innovation*), confirmed sponsors (`SPONSOR_PLACEHOLDERS`), contact email (`[ORGANISER EMAIL TO CONFIRM]`), and final registration portal URL (`COMING SOON`). Future-scope portals (team dashboard, round timer, problem release, PPT submission, organiser/jury portals, QR check-in) are omitted from V1.
- **Sponsor Enquiry Backend:** `VITE_SPONSOR_ENDPOINT` is unset; valid submissions honestly display **`Not Sent — No Live Backend Connected Yet`** with a **Copy Enquiry Summary** fallback rather than faking delivery.

---

## 4. Run & Build Commands

```powershell
cd C:\Users\itinn\Desktop\genesis
npm install
npm run dev       # Local dev server
npm test          # Run all 19 Vitest tests
npm run build     # Type-check + production bundle in dist/
npm run preview   # Serve production dist/ build locally
```
