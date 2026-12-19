# Genesis — Character & Scene Asset Pipeline (Phase 2)

This document tracks the exact asset inventory, generation pipeline, file paths, and animation capabilities/limitations for **Genesis**.

---

## 1. Chosen Animation Technique & Honest Limitations

- **Method:** **Multi-State Transparent 2D Character Art + Layered SVG/CSS/Motion Compositing**.
  - **Character Layer:** Pre-rendered high-resolution transparent PNG character states (`idle`, `speaking`, `thinking`, `draw`, `slash`, `welcome`) anchored to one canonical turnaround reference sheet.
  - **Procedural Motion Layer (`motion/react`):** Smooth breathing/floating transforms (`translateY`, subtle `rotate`), dynamic state cross-fades + spring entry offsets, reactive pointer parallax (`useMotionValue`), and character action recoil.
  - **VFX & World Layer (SVG + Canvas):** Rotating geometric astrolabe rings, animated SVG *Prism-Edge* slash arcs (`pathLength` draw-in + glow flash), and throttled golden/cyan ember particles.
- **Honest Limitations (Documented Explicitly):**
  - Sena Mizuki is **not** a skeletal Live2D Cubism rig, Rive state machine, or rigged 3D GLTF/GLB character.
  - Transitions between emotional/action states smoothly cross-fade and spring-shift between dedicated artwork poses rather than smoothly deforming limbs or syncing lip flaps to audio.
  - All motion effects degrade gracefully to clean static framing when `prefers-reduced-motion` is enabled or when the user toggles Motion Off.

---

## 2. Asset Inventory & Production Plan

### A. Character Assets (`public/assets/character/`)
| Asset ID | Filename | Dimensions / Size | Purpose | Status |
|---|---|---|---|---|
| `CHAR-REF` | `docs/references/sena-canonical-sheet.jpg` | Reference sheet (not bundled) | Canonical front & 3/4 draw-stance anchor | **Verified** |
| `CHAR-IDLE` | `public/assets/character/sena-idle.webp` | `348x1080` (`79 KB`) | Transparent cutout — calm upright idle pose | **Verified** |
| `CHAR-DRAW` | `public/assets/character/sena-draw.webp` | `713x1080` (`101 KB`) | Transparent cutout — *Prism-Edge* draw-ready stance | **Verified** |
| `CHAR-SPEAK` | `public/assets/character/sena-speak.webp` | `503x1080` (`82 KB`) | Transparent cutout — warm gesturing/explaining pose | **Verified** |
| `CHAR-SLASH` | `public/assets/character/sena-slash.webp` | `1178x1080` (`141 KB`) | Transparent cutout — dynamic *Prism-Edge* diagonal blade sweep pose | **Verified** |
| `CHAR-WELCOME` | `public/assets/character/sena-welcome.webp` | `790x1080` (`97 KB`) | Transparent cutout — poised welcoming horizon pose | **Verified** |

*(Note: `thinking` narrative beats reuse `sena-idle.webp` or `sena-speak.webp` with subtle astrolabe HUD emphasis rather than fabricating inconsistent art.)*

### B. Environment / Scene Backdrop Assets (`public/assets/scenes/`)
| Asset ID | Filename | Dimensions / Size | Purpose | Status |
|---|---|---|---|---|
| `BG-PROLOGUE` | `public/assets/scenes/observatory-rim.webp` | `1600x900` (`128 KB`) | Wide 16:9 anime skyscape: *The First Loom* floating obsidian stone observatory over mirror ink sea | **Verified** |
| `BG-VAULT` | `public/assets/scenes/gilded-chamber.webp` | `1600x900` (`180 KB`) | Wide 16:9 anime sanctuary interior: indigo monoliths laced with gold seams & brass astrolabes | **Verified** |
| `BG-GATE` | `public/assets/scenes/horizon-gate.webp` | `1600x900` (`153 KB`) | Wide 16:9 panoramic dawn sky-bridge overlooking glowing clouds & open celestial gate | **Verified** |

---

## 3. Cutout & Optimization Pipeline
1. Generate canonical anchor sheet via `image-generator` and visually inspect via `read_file` to verify design fidelity.
2. Generate each runtime character pose using the canonical reference image as visual anchor on a solid flat pure-white studio backdrop (`#FFFFFF`) with dark ink outlines.
3. Run a deterministic Python (`PIL` + `numpy`) edge-aware flood-fill background extraction script from outer borders + soft anti-aliased alpha fringe cleanup, resizing runtime assets cleanly (e.g., max height `1100px` for character cutouts, `1600px` wide WebP/PNG optimized for backdrops) so student laptops & mobile load quickly.
4. Visually inspect every extracted cutout PNG via `read_file` to verify zero white halos, clipped fingers/hair, or outfit drift before integrating into Phase 4.
