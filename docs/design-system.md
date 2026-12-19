# Genesis — Design System Specification (Phase 3)

Visual language for **Genesis: The First Loom** (*Kintsugi Horizon* direction).

---

## 1. Color Palette & Semantic Tokens

| Token | Hex / Value | Role | Contrast Notes |
|---|---|---|---|
| `--bg-void` | `#070A14` | Primary canvas / obsidian ink sea base | Base dark layer |
| `--bg-indigo` | `#0D1326` | Secondary sanctuary slate | Elevated backdrop |
| `--surface-glass` | `rgba(12, 17, 34, 0.84)` | Story panels, event cards, dialogue slabs | High readability over art |
| `--surface-elevated` | `rgba(20, 27, 52, 0.92)` | Modals, drawers, interactive inputs | Crisp hierarchy |
| `--text-primary` | `#F5F2EA` | Warm parchment-ivory headings & body | > 14:1 on `--surface-glass` |
| `--text-secondary` | `#B8C2DC` | Muted narrative descriptions & metadata | > 7.5:1 on `--surface-glass` |
| `--text-muted` | `#7E8BA8` | Coordinates, secondary labels | >= 4.5:1 for labels |
| `--accent-gold` | `#F5B85A` | *Kintsugi* seams, prize highlights, primary CTAs | High contrast dark text `#070A14` on gold fill |
| `--accent-gold-soft` | `rgba(245, 184, 90, 0.22)` | Panel borders, subtle glow fills | Hairline framing |
| `--accent-cyan` | `#38E2D4` | *Prism-Edge* resonance trails, active focus, active chapter markers | High-luminance cool highlight |
| `--accent-vermilion` | `#FF5D6C` | Official *Hanko* seal stamps, form validation errors | Accessible alert contrast |
| `--accent-emerald` | `#3FD89A` | Verified/confirmed server status | Used strictly on real server confirmations |

---

## 2. Typography Scale

Loaded via Google Fonts in `index.html` with resilient system fallback stacks:
- **`--font-crest`:** `'Cinzel', Georgia, serif` — monumental title **GENESIS** and chapter numeral seals.
- **`--font-display`:** `'Space Grotesk', system-ui, sans-serif` — section titles, prize tiers, interactive controls.
- **`--font-body`:** `'Plus Jakarta Sans', system-ui, sans-serif` — dialogue, rules, FAQs, form labels (min `16px` readable body, `1.65` line-height).
- **`--font-mono`:** `'JetBrains Mono', monospace` — chapter indices (`CH.01 // AWAKENING`), ₹ amounts, `[ORGANISER TO CONFIRM]` & `COMING SOON` tags.

Scale uses responsive `clamp()` sizing (e.g., Hero `GENESIS` `clamp(3rem, 7.5vw, 6.25rem)`).

---

## 3. Spacing, Layout & Surface Motifs
- **Container Max Width:** `1240px` (`--container-max`), horizontal page padding `clamp(1rem, 4vw, 3rem)`.
- **Panel Geometry (`.loom-panel`):** Clean chamfered corners (`clip-path` or subtle corner registration L-brackets), `1px solid rgba(245, 184, 90, 0.26)`, soft backdrop blur (`backdrop-filter: blur(12px)` only on static UI containers—never animated continuously!).
- **Official Seal Badges (`.hanko-seal`):**
  - **CONFIRMED:** Gold/ivory pill or stamp for **Genesis**, **₹60,000** prize breakdown.
  - **COMING SOON:** Crisp cyan/amber bordered badge for Timeline & Registration.
  - **ORGANISER TO CONFIRM:** Distinct dashed amber-slate pill so unconfirmed facts are immediately transparent and editable.

---

## 4. Accessibility & Reduced-Motion Defaults
- **Focus Ring:** `2px solid #38E2D4` with `3px` offset via `:focus-visible`.
- **Keyboard Skip Link:** `"Skip to event facts & navigation"` first focusable element in DOM.
- **Motion Modes:** Respects `window.matchMedia('(prefers-reduced-motion: reduce)')` automatically AND provides an explicit user header toggle (`Motion: On / Reduced`) persisted in `localStorage`.
- **Sound Mode:** Audio synthesis (subtle Web Audio chimes/whoosh) starts **Muted (`false`)** by default and activates only upon explicit user toggle.
