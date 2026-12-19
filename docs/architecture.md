# Genesis — Technical Architecture & Motion Ownership (Phase 3)

---

## 1. Stack & Dependency Plan

| Package | Role | Notes |
|---|---|---|
| `react` + `react-dom` | Core UI runtime (React 19 / 18 compatible) | Standard Vite React-TS runtime |
| `three` + `@types/three` | Real-time 3D WebGL Infinite Loom-Citadel & per-section cinema camera | Lazy-loaded chunk with 2D WebP fallback |
| `motion` (`motion/react`) | Primary UI & character state animations | `AnimatePresence`, springs, `layoutId`, SVG `pathLength` |
| `gsap` | Selective ScrollTrigger parallax & kintsugi seam draw-ins | Scoped via `gsap.context()`, non-Motion DOM refs only |
| `lucide-react` | Accessible crisp vector icons for UI controls | Tree-shaken ES imports |
| `vite` + `@vitejs/plugin-react` + `typescript` | Build, dev server, strict TypeScript checking | Node `v24.14.0` + `npm 11.9.0` |
| `vitest` + `@testing-library/react` + `@testing-library/jest-dom` + `jsdom` | Unit & integration tests (data invariants, form boundary, accessibility) | Runs fast headless checks in CI/CLI |

---

## 2. Directory & Module Map

```text
src/
├── data/
│   ├── eventData.ts          # Official Genesis facts, ₹60,000 prizes, placeholders ([ORGANISER TO CONFIRM]), FAQs
│   └── chapters.ts           # 9-chapter narrative script, dialogue beats, Sena poses, scene backdrops
├── controllers/
│   ├── MotionPreferencesContext.tsx  # Reduced motion (OS + toggle) & explicit Sound toggle state
│   ├── useSoundFx.ts         # Optional procedural Web Audio SFX (muted unless user enables)
│   └── useActiveChapter.ts   # IntersectionObserver + URL hash sync + keyboard/nav jump helper
├── components/
│   ├── layout/
│   │   ├── AtlasHeader.tsx   # Sticky accessible top bar (GENESIS brand, Chapter Menu, Motion/Sound toggles)
│   │   ├── ChapterRail.tsx   # Desktop side compass rail + mobile quick-chapter bar (Prev/Next/Skip)
│   │   └── DevMotionDebug.tsx # DEV-only floating inspector (`import.meta.env.DEV`)
│   ├── stage/
│   │   ├── SenaCharacter.tsx # Multi-state character controller (idle/draw/speak/slash/welcome) + breathing
│   │   ├── SlashVfxOverlay.tsx # Choreographed SVG Prism-Edge energy arcs & impact flash
│   │   ├── EmberCanvas.tsx   # Offscreen-paused particle canvas (throttled on mobile, 0 on reduced motion)
│   │   ├── SceneTransitionCurtain.tsx # Optional brief chapter transition emblem wipe
│   │   └── StoryDialogueBox.tsx # Concise dialogue bar + replay/action triggers (never blocks info)
│   ├── chapters/
│   │   ├── PrologueSection.tsx     # Ch 1: Awakening + GENESIS hero + interactive Prism-Edge slice
│   │   ├── CallingSection.tsx      # Ch 2: The Calling (why explore Genesis)
│   │   ├── DomainsSection.tsx      # Ch 3: Worlds of Innovation (editable placeholder domains)
│   │   ├── PrizesSection.tsx       # Ch 4: Treasure Vault (exact ₹60,000 breakdown)
│   │   ├── CodexSection.tsx        # Ch 5: Codex (rules & judging placeholders)
│   │   ├── CountdownSection.tsx    # Ch 6: Halted Chronometer (COMING SOON)
│   │   ├── AllianceSection.tsx     # Ch 7: Sponsors + Sponsor Enquiry Form
│   │   ├── ArchiveSection.tsx      # Ch 8: Interactive FAQ accordion
│   │   └── FinaleSection.tsx       # Ch 9: Gate of Genesis (Registration COMING SOON + Replay)
│   └── forms/
│       └── SponsorEnquiryForm.tsx  # 6-field form, validation, pending/confirmed/unconfigured boundary
├── services/
│   └── sponsorApi.ts         # Typed API client checking VITE_SPONSOR_ENDPOINT; never fakes success
├── styles/
│   ├── tokens.css            # Palette, typography, z-index, spacing, motion token variables
│   └── global.css            # Reset, chamfered .loom-panel surfaces, focus rings, responsive rules
├── App.tsx
└── main.tsx
```

---

## 3. Motion Ownership Map (Zero Conflict Guarantee)

| Layer | Owner | Animated Properties | Target Elements |
|---|---|---|---|
| Character Pose Swaps & UI Modals | `motion/react` | `opacity`, `transform` (`x`, `y`, `scale`, `rotate`) | `<SenaCharacter />` inner pose `motion.div`, dialogue cards, drawers |
| *Prism-Edge* Action Beat | `motion/react` | `pathLength`, `opacity`, `scale` | `<SlashVfxOverlay />` SVG strokes & flash ring |
| Background Depth & Kintsugi Seams | `GSAP + ScrollTrigger` | `yPercent` (on outer wrapper), `strokeDashoffset` | Dedicated `.scene-backdrop-gsap` & `.kintsugi-seam-path` nodes ONLY |
| Ambient Embers & Slash Sparks | `<canvas>` (`requestAnimationFrame`) | 2D particle coordinates | `<EmberCanvas />` (paused via `IntersectionObserver`, disabled on `reducedMotion`) |
| Micro-highlights & Hover Glows | `CSS` transitions | `border-color`, `background-color`, `color` | `.loom-panel`, buttons, links |

**Hard Invariant:** No DOM element ever receives both `motion.*` animation props and a GSAP tween on the same CSS property.

---

## 4. Navigation & Responsive Strategy
- **Native Scroll First:** All 9 chapters render in semantic order inside `<main>` with native browser scrolling (`scroll-behavior: smooth` disabled when reduced motion is preferred).
- **Independent Reachability:** Every chapter has an `#id` anchor (`#prologue`, `#calling`, `#domains`, `#prizes`, `#codex`, `#countdown`, `#alliance`, `#archive`, `#finale`), reachable via:
  1. Atlas Top Nav / Mobile Drawer
  2. Side Chapter Compass Rail (desktop) / Bottom Compact Stepper (mobile)
  3. Direct Previous / Next / Skip-to-Facts controls
- **Responsive Breakpoints:**
  - **Desktop (`>= 1024px`):** Asymmetric split stage (content left, Sena Mizuki & astrolabe stage right), side compass rail visible.
  - **Tablet (`768px–1023px`):** Compact side-by-side or stacked focal header, reduced particle count.
  - **Mobile (`< 768px`):** Sena re-staged cleanly in an upper/integrated focal frame above readable cards, compact bottom chapter bar, reduced particles (`<= 10`), zero horizontal overflow.
