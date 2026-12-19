---
name: cinematic-motion-design
description: Use when implementing Motion for React (Framer Motion), GSAP timelines, scroll-linked animation, anime sword effects, page transitions, character state changes, particles, SVG animation and cinematic interaction design.
---

# Cinematic motion design

## Primary motion stack
- Use Motion for React from `motion/react` as the default React UI animation system.
- Use GSAP/ScrollTrigger for selected complex, coordinated cinematic timelines.
- Use CSS/SVG for lightweight decorative effects.
- Use Rive/Live2D/3D only when actual compatible assets exist.

Check installed versions and official documentation before using APIs. Do not assume old Framer Motion examples match the installed Motion version.

## Motion architecture
Create a small reusable system:
- Motion tokens for duration, easing and spring.
- Shared variants for entrances and exits.
- Scene transition controller.
- Character state controller.
- Slash effect controller.
- Reduced-motion strategy.
- Optional debug controls in development only.

Prefer:
- `AnimatePresence` for mount/unmount transitions.
- Variants and stagger for coordinated sequences.
- `whileHover` / `whileTap` for feedback.
- `useScroll` / `useTransform` for scroll-linked motion.
- `useSpring` for natural smoothing.
- `useMotionValue` for pointer and high-frequency values.
- SVG path drawing for energy trails.
- `layoutId` for shared-element transitions when appropriate.

## Anime scene choreography
For a major action beat, choreograph:
1. Anticipation.
2. Character/weapon movement.
3. Trail or energy effect.
4. Impact.
5. Particles and environmental response.
6. Recovery to idle.

Keep the action brief and readable. Do not make the visitor wait to access content.

## Scroll storytelling
- Use native scroll.
- Use scroll-linked transforms sparingly.
- Do not pin every section.
- Avoid scroll hijacking and forced cinematic delays.
- Ensure mobile has a simpler version.
- Do not tie essential text visibility to a fragile animation sequence.

## Ownership rules
- Do not let GSAP and Motion animate the same CSS property on the same element.
- Scope GSAP selectors to component refs and clean up with the supported React integration.
- Avoid global selectors and leaked timelines.
- Avoid unbounded requestAnimationFrame loops.
- Pause or simplify nonessential effects when offscreen.

## Accessibility and comfort
- Respect `prefers-reduced-motion`.
- Avoid rapid flashing and excessive screen shake.
- Never make motion the only way to communicate meaning.
- Provide pause/skip for long intro sequences.
- Maintain focus and interaction during transitions.

## Performance
- Prefer transform and opacity.
- Avoid animating expensive blur/filter/shadow properties continuously.
- Reduce particle count on mobile.
- Use MotionValues for pointer movement rather than React state on every pointer event.
- Lazy-load heavy 3D scenes.
- Profile before adding more effects.
