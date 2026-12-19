---
name: visual-qa-performance
description: Use when reviewing screenshots, browser output, responsive layouts, motion quality, accessibility, performance, forms and functional correctness of the anime website.
---

# Visual QA, accessibility and performance

## Never approve from source code alone
Run the real app and inspect the rendered browser output. Capture screenshots at representative desktop, tablet and mobile sizes when browser tooling is available.

## Visual review
Check:
- Character consistency and scale.
- Scene composition and focal point.
- Typography hierarchy and readability.
- Contrast and visual rhythm.
- Chapter transitions.
- Repeated layouts and visual monotony.
- Asset quality and cropping.
- Empty, loading and error states.
- Mobile scene composition.
- No accidental clipping or overflow.

Record issues in `docs/visual-qa.md` with severity, screenshot/context, cause and fix.

## Interaction review
Test:
- Chapter navigation and browser history.
- Skip/back/replay.
- Character interaction.
- Sword/effect triggers.
- Domain exploration.
- Prize information.
- Guidelines.
- Timeline state.
- Sponsor modal and validation.
- FAQ.
- Registration coming-soon state.
- Keyboard-only navigation.
- Touch interactions.

## Accessibility
- Semantic landmarks and heading order.
- Keyboard access and visible focus.
- Labels and error announcements.
- Sufficient contrast.
- Reduced-motion mode.
- No essential information conveyed by colour or animation alone.
- Dialog focus management and escape-to-close.
- Meaningful alt text.

## Performance
- Check console and network failures.
- Inspect bundle/dependency growth.
- Avoid needless re-renders and high-frequency React state.
- Reduce particle counts on mobile.
- Lazy-load heavy images and 3D.
- Avoid long blocking intros.
- Ensure the site remains useful with motion disabled.

## Evidence-based reporting
Only report checks actually run. Distinguish:
- Passed.
- Failed.
- Not tested.
- Blocked by missing asset/service.

Fix high-severity issues before declaring a phase complete.
