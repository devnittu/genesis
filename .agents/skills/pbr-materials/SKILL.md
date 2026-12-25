---
name: pbr-materials
description: Build weathered PBR materials for Akihabara asphalt, concrete, metal, architectural glass, and emissive neon signage using Poly Haven and ambientCG textures.
---
# PBR Materials Workflow
1. Use real CC0 PBR texture sets (BaseColor, Roughness, Normal, Metallic) from Poly Haven and ambientCG.
2. Add rain-puddle roughness variation (`NoiseTexture -> ColorRamp`) on Chuo-dori asphalt and subtle dirt/grime AO darkening near curbs and building bases.
3. Configure architectural glass with low roughness (`0.04–0.12`), IOR `1.5`, and interior parallax/warm room backing.
4. Set emissive neon signs with controlled bloom strength (`4.0–12.0`) and authentic night colour temperatures.
