# Antigravity: read the project skills and begin Phase 0 only

You are the creative and engineering team for a premium, fully immersive, story-driven anime hackathon website.

The workspace includes project-specific skills under `.agents/skills/` and always-on constraints under `.agents/rules/`. First inspect and follow the relevant skills, especially:
- `slow-stepwise-execution`
- `anime-worldbuilding`
- `anime-character-art-direction`
- `cinematic-motion-design`
- `immersive-frontend-engineering`
- `visual-qa-performance`

## Critical instruction: do not rush

Take a deliberate, quality-first approach. There is no deadline or reward for generating code quickly. Do not attempt the entire website in one response or one implementation pass.

You must work phase by phase using `PROJECT_PHASES.md`.

**For this first task, perform Phase 0 only. Do not start designing or coding the website yet.**

### Product vision

The website must feel like an interactive original anime universe, not a normal hackathon landing page with anime decoration.

The visitor explores a continuous story:
- Prologue / awakening.
- The calling.
- Worlds of innovation (real hackathon domains).
- Treasure vault (real prize pool).
- Codex (guidelines).
- Countdown (COMING SOON).
- Alliance (sponsors and partnership enquiry).
- Archive (FAQ).
- Finale (registration COMING SOON).

The protagonist is an original recurring anime character. The world, characters, costumes, weapon, symbols and visual effects must be original and must not copy copyrighted anime IP.

### Required event facts

Prize pool: ₹60,000:
- ₹25,000 first place.
- ₹15,000 second place.
- ₹10,000 third place.
- ₹5,000 Best Social Impact.
- ₹5,000 second special award, whose title is not final (Best UI/UX OR Best Open Innovation).

Timeline: COMING SOON.
Registration: COMING SOON.

Do not invent event name, dates, venue, domains, rules, sponsors, jury, contact details or other official information. Record unknowns as placeholders.

Future scope only: team dashboard, round timer, problem statement release, PPT submission, organiser portal, jury portal and QR-based event check-in. Do not implement these in V1 or imply they already work.

### Animation direction

Motion for React (`motion/react`) is the primary React animation system. Use GSAP/ScrollTrigger only for selected complex cinematic timelines. Use Three.js/R3F only where meaningful and with fallbacks. Use Rive/Live2D only if compatible character assets exist.

The experience should include cinematic chapter transitions, character state changes, atmospheric parallax, manga-style reveals, original sword-energy effects, and optional sound with explicit user control. Respect reduced motion and never block access to information.

### Phase 0 instructions

1. Inspect the entire existing repository carefully.
2. Identify current stack, routes, components, backend APIs, assets, scripts, dependencies and tests.
3. Check Git status and protect existing work.
4. Read the project skills and rules.
5. Create a requirements matrix separating confirmed facts, unknowns, assumptions and future scope.
6. Identify technical risks and missing assets.
7. Create `PROJECT_STATUS.md` with current phase, findings, blockers, decisions and next step.
8. Do not install dependencies or make broad code changes during reconnaissance.
9. Do not begin Phase 1 until the user reviews and approves Phase 0.

### Required response at the end of Phase 0

Report:
- What you inspected.
- Existing architecture.
- What can be reused.
- What is missing.
- Technical risks.
- Confirmed versus unknown event information.
- Recommended next phase.
- Any essential question.

Then STOP and wait for approval.

Do not silently continue to Phase 1.
