---
name: anime-character-art-direction
description: Use when designing the original anime protagonist, supporting characters, visual references, character sheets, consistent poses, layered artwork, sprite sheets, Live2D/Rive/3D rigging and character animation assets.
---

# Original anime character art direction

## Goal
Create a distinctive original protagonist who acts as the visual anchor of the entire website.

## Character bible
Before asset production, create `docs/character-bible.md` with:
- Name (provisional until approved).
- Personality and narrative role.
- Silhouette and body proportions.
- Face, eyes, hairstyle and distinguishing features.
- Clothing, accessories and colour palette.
- Weapon design and safe fictional visual language.
- Front, side and back design notes.
- Expression sheet.
- Pose sheet.
- Lighting and rendering rules.
- Do-not-change identity constraints.

## Consistency rules
- The same character must look recognisably identical across every scene.
- Maintain hairstyle, face shape, eye design, outfit, accessories, weapon proportions and palette.
- Do not generate unrelated character variants and pretend they are the same person.
- Keep a canonical reference image and use it as a reference for subsequent artwork when the image tool supports it.
- Record asset filenames and intended states in `docs/character-assets.md`.

## Required states
Plan assets for:
- Idle / breathing.
- Blink and look direction (only if supported by the asset method).
- Curious / speaking.
- Thinking.
- Sword draw.
- Attack anticipation.
- Slash / impact.
- Recovery.
- Victory / welcome.

## Choose an honest animation method
Evaluate the available source assets before choosing:
- Layered 2D artwork with independently animated layers.
- Sprite sheet with consistent frame dimensions.
- Rive state machine.
- Live2D Cubism model.
- Rigged 3D GLB/GLTF model.

A static PNG with a floating transform is not a fully animated character. Label it as subtle idle motion, not rigged animation.

Do not attempt to invent missing frames by stretching or warping a single image in a way that visibly damages anatomy.

## Asset production
- Prefer transparent backgrounds for character cutouts.
- Define exact aspect ratio, canvas size and safe margins.
- Keep subject fully inside each sprite cell.
- Keep animation frame dimensions consistent.
- Use separate files for large background scenes and foreground characters.
- Optimise exported images and provide fallbacks.

## Intellectual property
Create original anime-inspired designs only. Do not copy named characters, exact costumes, signature weapons, logos, screenshots, scenes or music from existing franchises.
