# Genesis — Requirements Matrix (Phase 0)

Last updated: 2026-12-19  
Hackathon Name: **Genesis**

This matrix strictly separates verified facts from unconfirmed organiser details, working assumptions, and out-of-scope future features in accordance with `.agents/rules/anime-world-project.md` and `PROJECT_PHASES.md`.

---

## 1. Confirmed Facts (Do Not Alter Without Organiser Update)

| ID | Category | Confirmed Specification | Source |
|---|---|---|---|
| C-01 | Event Name | **Genesis** | User confirmation (`hacathon name is genesis`) |
| C-02 | Total Prize Pool | **₹60,000** | Project brief (`ANTIGRAVITY_MASTER_PROMPT.md` / rules) |
| C-03 | Prize Breakdown — 1st | **₹25,000** | Project brief |
| C-04 | Prize Breakdown — 2nd | **₹15,000** | Project brief |
| C-05 | Prize Breakdown — 3rd | **₹10,000** | Project brief |
| C-06 | Special Award 1 | **Best Social Impact — ₹5,000** | Project brief |
| C-07 | Special Award 2 | **₹5,000** (title not final: *Best UI/UX* OR *Best Open Innovation*) | Project brief |
| C-08 | Timeline Status | **COMING SOON** | Project brief |
| C-09 | Registration Status | **COMING SOON** | Project brief |
| C-10 | Core Narrative Chapters | 9-beat continuous visitor journey: (1) Prologue / Awakening, (2) The Calling, (3) Worlds of Innovation (domains), (4) Treasure Vault (prizes), (5) Codex (guidelines), (6) Countdown (COMING SOON), (7) Alliance (sponsors & enquiry), (8) Archive (FAQ), (9) Finale (registration COMING SOON) | `ANTIGRAVITY_MASTER_PROMPT.md` / `anime-worldbuilding` |
| C-11 | Protagonist & IP Rule | Original recurring anime guide/protagonist, original world, weapons, costumes, symbols, and VFX; zero copyrighted anime IP, logos, music, or footage | `.agents/rules/anime-world-project.md` |
| C-12 | Target Frontend Stack | **Vite + React + TypeScript** SPA with clean backend integration boundary | User selection (Phase 0 setup) |
| C-13 | Motion Stack Policy | `motion/react` primary React UI animation; GSAP/ScrollTrigger only for selected complex timelines (never controlling same CSS property on same element); Three.js/R3F only if meaningful with fallbacks; Rive/Live2D only if real compatible assets exist | `cinematic-motion-design` / rules |
| C-14 | UX & Accessibility | Native scroll preserved (no hijacking), skip/back/replay controls, conventional accessible nav fallback, keyboard navigation, visible focus, semantic HTML, `prefers-reduced-motion`, optional sound with explicit user control | `anime-worldbuilding` / `visual-qa-performance` / rules |
| C-15 | Sponsor Enquiry Fields | Organisation/company, Contact name, Email, Phone, Sponsorship interest, Message; server-confirmed success only | `immersive-frontend-engineering` / rules |

---

## 2. Unknowns (`[ORGANISER TO CONFIRM]` — Must Use Explicit Placeholders)

| ID | Category | Missing / Unconfirmed Information | Impact |
|---|---|---|---|
| U-01 | Event Branding | Exact wordmark casing/stylization (`GENESIS` vs `Genesis`), subtitle/tagline, edition/year, official logo (if any) | Phase 1–3 visual identity |
| U-02 | Schedule & Dates | Official event dates, hours/duration (e.g., 24h / 36h), key round milestones (timeline currently **COMING SOON**) | Phase 6 Countdown chapter (remains COMING SOON) |
| U-03 | Venue & Format | Mode (offline / online / hybrid), city, campus/host institution/organisation name | Phase 1/6 event info & FAQ |
| U-04 | Domains / Tracks | Official hackathon problem domains / innovation tracks | Phase 6 Worlds of Innovation chapter |
| U-05 | Special Award 2 Title | Final choice between **Best UI/UX** and **Best Open Innovation** (or alternate ₹5,000 award name) | Phase 6 Treasure Vault chapter (configurable placeholder) |
| U-06 | Rules & Guidelines | Eligibility, team size min/max, judging rubric, submission rules, code of conduct | Phase 6 Codex chapter |
| U-07 | Sponsors & Partners | Confirmed sponsor names, tiers, logos, partnership perks/brochure link | Phase 6 Alliance chapter |
| U-08 | Jury & Mentors | Whether jury/mentors appear on V1 site and their names/bios | Phase 6 optional / placeholder |
| U-09 | Official Contacts & FAQ | Official support email, phone, social/community links, official FAQs | Phase 6/7 Archive & Footer |
| U-10 | Sponsor Enquiry Backend | Real API endpoint URL, request/response schema, auth/CAPTCHA policy (if any) | Phase 7 Sponsor Enquiry integration |
| U-11 | Registration Destination | Whether Finale links to an external platform later (e.g. Devfolio/Unstop) or remains pure COMING SOON in V1 | Phase 6/7 Finale CTA |

---

## 3. Working Assumptions (Recorded Until Confirmed or Overridden)

| ID | Assumption | Rationale |
|---|---|---|
| A-01 | Event content uses clearly marked `[ORGANISER TO CONFIRM]` placeholders stored in typed data files (`src/data/...`), separate from fictional narrative copy | Allows full story & UI build without fabricating official facts or refactoring later |
| A-02 | Sponsor Enquiry in V1 implements full client-side validation + a typed adapter boundary (`VITE_SPONSOR_ENDPOINT` / configurable client) and surfaces an honest "backend not configured / direct contact placeholder" state rather than faking delivery | Complies with "Never claim a form was delivered unless the backend confirms it" |
| A-03 | Project uses `npm` (`11.9.0`) on Node `v24.14.0` for dependency management and scripts | `npm` is installed; `pnpm` and `bun` are not installed on this machine |
| A-04 | Character artwork and environmental scenes do not exist yet; Phase 2 will plan original asset generation (e.g., canonical character sheet + consistent state cutouts / layered 2D elements) with honest labeling of animation method | No Rive/Live2D/3D rigged files exist; avoids overclaiming animation capabilities |
| A-05 | Audio starts muted or strictly opt-in behind an explicit user toggle | Respects browser autoplay policies and user comfort |

---

## 4. Future Scope (Strictly Out of V1 — Do Not Implement or Imply Working)

| Feature | Handling in V1 |
|---|---|
| Participant Registration Flow | Display **COMING SOON** in Finale and hero/nav indicators; no fake registration form |
| Team Dashboard | Documented as future scope only; no routes or mock authenticated views |
| Live Round Timer | Documented as future scope only; Countdown shows **COMING SOON** |
| Problem Statement Release Portal | Documented as future scope only |
| PPT / Project Submission | Documented as future scope only |
| Organiser Portal | Documented as future scope only |
| Jury Portal | Documented as future scope only |
| QR-Based Event Check-In | Documented as future scope only |

---

## 5. Missing Assets & Components Inventory (Greenfield Baseline)

| Asset / Layer | Current State | Needed By |
|---|---|---|
| App Scaffold (`package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/`) | Missing (by Phase 0 rule: no code/deps installed yet) | Phase 3 / Phase 4 |
| Design System & Story Docs (`docs/story-bible.md`, `docs/character-bible.md`, `docs/character-assets.md`, `docs/design-system.md`) | Missing | Phases 1–3 |
| Original Protagonist Artwork (turnaround/canonical sheet, expressions, action/sword states) | Missing | Phase 2 / Phase 4 |
| Chapter Environments / Backgrounds & Motif SVGs | Missing | Phase 2 / Phase 4 / Phase 6 |
| Event Data Modules (domains, ₹60k prizes, codex, timeline, sponsors, FAQ) | Missing | Phase 6 |
| Reusable Motion & Character State Controllers | Missing | Phase 5 (minimal prologue slice in Phase 4) |
| Optional SFX / Ambient Audio | Missing (optional; procedural Web Audio or licensed CC0 assets if included) | Phase 5 / Phase 6 |
| Automated Tests & Visual QA Log (`docs/visual-qa.md`) | Missing | Phases 4, 8, 9 |
