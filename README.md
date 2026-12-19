# Anime World — Antigravity Skill Pack

A project-level skill pack for building a fully immersive, story-driven anime hackathon website.

## What's included

- `.agents/skills/anime-worldbuilding/SKILL.md` — coherent anime universe, story bible and chapter structure.
- `.agents/skills/anime-character-art-direction/SKILL.md` — original character design, consistency and animation asset pipeline.
- `.agents/skills/cinematic-motion-design/SKILL.md` — Motion for React, GSAP choreography and interaction standards.
- `.agents/skills/immersive-frontend-engineering/SKILL.md` — React architecture, scene composition and implementation practices.
- `.agents/skills/visual-qa-performance/SKILL.md` — screenshot-based review, accessibility and performance gates.
- `.agents/skills/slow-stepwise-execution/SKILL.md` — deliberate phased workflow, checkpoints and approval gates.
- `.agents/rules/anime-world-project.md` — always-on project constraints.
- `ANTIGRAVITY_MASTER_PROMPT.md` — initial instruction to give Antigravity.
- `PROJECT_PHASES.md` — implementation sequence and acceptance criteria.

## Install

Copy the `.agents` folder into the root of your existing project.

Expected structure:

```text
your-project/
├── .agents/
│   ├── rules/
│   │   └── anime-world-project.md
│   └── skills/
│       ├── anime-worldbuilding/
│       │   └── SKILL.md
│       ├── anime-character-art-direction/
│       │   └── SKILL.md
│       ├── cinematic-motion-design/
│       │   └── SKILL.md
│       ├── immersive-frontend-engineering/
│       │   └── SKILL.md
│       ├── visual-qa-performance/
│       │   └── SKILL.md
│       └── slow-stepwise-execution/
│           └── SKILL.md
├── src/
└── ...
```

Antigravity's current documentation uses `.agents/skills/<skill-name>/SKILL.md` for workspace skills. Skills are loaded progressively based on their descriptions. The `.agents/rules` file provides always-on project guidance.

## Recommended first message

Open your project in Antigravity and paste the contents of `ANTIGRAVITY_MASTER_PROMPT.md`.

Important: the workflow intentionally pauses after each major phase. Approve the next phase only after reviewing the deliverables. This is deliberate; it prevents the agent from rushing into a large implementation before the art direction and story are approved.

## Notes

- The pack does not contain copyrighted anime art, characters, music or footage.
- The event's official name, dates, domains, rules, sponsors and contact details must come from the organisers.
- The hackathon prize pool is set to ₹60,000 using the breakdown supplied in the project brief.
- Future registration, team dashboard, organiser, jury and QR check-in features are documented as future scope, not represented as working V1 features.
