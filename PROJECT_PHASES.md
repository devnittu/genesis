# Implementation plan and phase gates

The project must be developed in order. Each phase ends with a review and explicit approval checkpoint.

## Phase 0 — Repository reconnaissance
Deliver:
- Current stack and architecture summary.
- Routes/components/API/assets inventory.
- Existing build/test commands.
- Git status and risk notes.
- Requirements matrix: confirmed, unknown, future scope.

Exit gate: user approves the audit and any proposed architecture changes.

## Phase 1 — Creative direction and story bible
Deliver:
- Three distinct creative directions.
- Selected direction with rationale.
- Story bible.
- Chapter map and scene transitions.
- Visual reference board or written reference specification.
- Official facts versus fictional narrative clearly separated.

Exit gate: user approves the story and visual direction.

## Phase 2 — Character bible and asset pipeline
Deliver:
- Original protagonist character bible.
- Character turnaround/expression/pose requirements.
- Asset inventory and generation plan.
- Chosen animation technique with honest limitations.
- Supporting character decision.

Exit gate: user approves the protagonist design and asset plan.

## Phase 3 — Design system and technical architecture
Deliver:
- Palette, typography, spacing, surfaces and effects.
- Scene/component map.
- Motion ownership map (Motion vs GSAP vs CSS vs Rive/Live2D/3D).
- Navigation and responsive strategy.
- Dependency plan.

Exit gate: user approves the system before broad implementation.

## Phase 4 — Prologue vertical slice
Build only:
- Opening environment.
- Main character appearance.
- Intro dialogue.
- One polished sword/action moment.
- Event title and accessible entry/navigation.

Verify in browser and on mobile before continuing.

Exit gate: user approves the hero experience.

## Phase 5 — Reusable motion system
Build:
- Motion tokens and variants.
- Character state controller.
- Scene transition system.
- Particle/slash effects.
- Reduced-motion handling.
- Animation debug controls (development only).

Exit gate: test one complete interaction loop and approve.

## Phase 6 — Remaining story chapters
Implement domains, prizes, guidelines, timeline, sponsors and FAQ using approved story bible and actual event data.

Exit gate: content and navigation review.

## Phase 7 — Forms and backend boundaries
Inspect backend. Integrate sponsor enquiry only where a real endpoint exists. Test validation and server-confirmed states.

Exit gate: verify no false success states.

## Phase 8 — Responsive/accessibility/performance
Test desktop, tablet, mobile, keyboard, reduced motion, console, network and performance.

Exit gate: high-severity defects resolved.

## Phase 9 — Final visual QA and handover
Deliver:
- Final screenshots.
- Test report.
- Known limitations.
- Missing organiser content.
- Backend integration status.
- Run/build instructions.
- Summary of changed files.

Do not mark the project complete if critical functionality or visual defects remain.
