# Always-on project rules — immersive anime hackathon

## Product identity
- Build an interactive, story-driven anime universe, not a conventional hackathon landing page decorated with anime images.
- The visitor is the explorer/protagonist; the original anime guide character is a recurring presence; the hackathon information is embedded naturally in the world.
- Preserve a coherent art direction, character identity, world geography, terminology and narrative continuity across all chapters.

## Truth and content
- Never invent the official event name, date, venue, domains, rules, sponsors, jury, contact details or registration status.
- Use clearly marked editable placeholders for unknown event information.
- Prize pool: ₹60,000 total — ₹25,000, ₹15,000, ₹10,000, ₹5,000 and ₹5,000.
- Special awards: Best Social Impact (₹5,000) and a configurable second special award (₹5,000; Best UI/UX OR Best Open Innovation is not final until confirmed).
- Timeline and registration display COMING SOON until organisers provide confirmed information.
- Never claim a form was delivered unless the backend confirms it.

## IP and assets
- Create original characters, costumes, weapons, insignia, locations and effects.
- Do not copy named anime characters, signature costumes, exact attack designs, logos, screenshots, music or footage.
- Do not use a single static character image and claim it is fully rigged or animated.
- Be honest about whether an asset is a sprite sheet, layered 2D artwork, Rive/Live2D rig or 3D rigged model.

## Engineering
- Inspect the existing repository before changing architecture or dependencies.
- Preserve working features and existing backend integration.
- Prefer Motion for React (`motion/react`) for React UI motion.
- Use GSAP only for selected complex timelines/ScrollTrigger sequences. Never let Motion and GSAP control the same property on the same element at the same time.
- Use Three.js/R3F only where it adds meaningful value; provide fallbacks.
- Every visible control must work or be clearly marked disabled/coming soon.
- Support keyboard use, visible focus, semantic HTML and `prefers-reduced-motion`.
- Do not hide essential event information behind animation or dialogue.
- Keep native scrolling; do not hijack scroll.
- Optimise for ordinary student laptops and mobile devices.

## Work discipline
- Work in small, reviewable phases.
- Do not skip phase gates or silently proceed beyond an approval checkpoint.
- Do not start broad implementation before repository reconnaissance, requirements audit, story bible, design system and asset plan are reviewed.
- After each phase, report files changed, decisions made, checks performed, unresolved questions and the exact next phase.
- Never claim a test, browser inspection, screenshot review or build passed unless it was actually run and observed.
