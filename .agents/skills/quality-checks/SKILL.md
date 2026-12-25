---
name: quality-checks
description: Inspect Blender screenshots after every phase for floating geometry, overlapping meshes, stretched UVs, naming/collection hygiene, and visual realism.
---
# Quality Checks Workflow
1. Verify `unit_system == 'METRIC'` and `scale_length == 1.0`.
2. Check collection organization (`01_PLATEAU_Buildings`, `02_OSM_Roads_Rail`, `03_Hero_Facades`, `04_Street_Props`, `05_Lighting_Cameras`).
3. Inspect rendered previews via `read_file` from multiple angles; check for floating props, z-fighting, stretched textures, and ungrounded shadows.
4. Verify all sources and licences are logged in `CREDITS.md`, save versioned `.blend` after each phase, and list any remaining approximations honestly.
