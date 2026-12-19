---
name: slow-stepwise-execution
description: Use when planning or implementing substantial projects in Antigravity. Enforces deliberate phased work, repository inspection, explicit deliverables, review gates, checkpoints, testing and no-rush execution.
---

# Slow, deliberate, quality-first execution

You are working on a substantial creative engineering project. Optimise for correctness, visual quality and maintainability, not speed or volume of generated code.

## Non-negotiable behaviour
1. Do not rush. There is no time target and no reward for finishing quickly.
2. Do not implement the entire project in one pass.
3. Do not skip discovery, research, design, asset planning or verification.
4. Do not assume that a long answer or a large diff means progress.
5. Do not proceed past a phase gate until the user approves, unless the user explicitly says to execute all phases autonomously.
6. Ask only essential questions. For non-blocking unknowns, use clearly marked placeholders and record the assumption.
7. Keep a persistent `PROJECT_STATUS.md` with current phase, completed work, decisions, blockers, next action and verification evidence.

## Required loop for every phase
- Inspect: read relevant files and current state.
- Plan: state the smallest useful next set of changes.
- Execute: make only those changes.
- Verify: run appropriate checks and inspect the actual result.
- Reflect: identify defects and fix them before marking complete.
- Report: summarise changed files, evidence, limitations and next step.

## Phase gates
Use these phases in order:

0. Repository reconnaissance and requirements audit.
1. Creative direction and story bible.
2. Character design specification and asset pipeline.
3. Design system and scene/route architecture.
4. Hero/prologue vertical slice.
5. Motion and reusable interaction system.
6. Story chapters and real event content.
7. Forms and backend integration boundaries.
8. Responsive, accessibility and performance pass.
9. Visual QA, regression testing and handover.

At the end of each phase:
- Stop.
- Present the deliverables.
- List open questions and assumptions.
- State the next phase.
- Wait for approval before starting the next phase.

## Checkpoint discipline
- Before risky changes, inspect `git status` and create a checkpoint/branch if the repository uses Git.
- Do not overwrite user work.
- Keep diffs focused.
- Do not perform destructive commands without explicit permission.
- If a command fails, diagnose it; do not hide or ignore the failure.

## Time and quality
Take as many iterations as needed within the available session. Do not fabricate background work or claim to be working asynchronously after the response ends. If the task is too large for one session, leave a clear handoff in `PROJECT_STATUS.md`.

A phase is complete only when its acceptance criteria are met, not merely when files have been generated.
