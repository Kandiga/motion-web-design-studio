---
title: Texture & Materiality
tags: [texture, materiality, print, photoshop, css, advanced]
source: "Doron Studio — Why Most Designers Get Texture Wrong"
---

# Texture & Materiality

Premium often comes from **material realism**, not effects. Texture must be intentional,
repeatable, and physical-feeling — not random PNG stacking.

## Two components of texture
- **Micro detail** — paper fibers, grain, speckles, fine surface noise.
- **Macro detail** — larger tonal/lighting variation, stains, broad shifts.
Generic "grain" feels digital because it lacks physical behavior (only micro, no macro logic).

## The print-realism workflow (Photoshop)
1. Use **one or two neutral, near-50% gray** textures. With **Overlay / Hard Light** they add
   detail without shifting the base artwork.
2. **Levels** — move the midtone slider toward center so the texture sits at ~50% gray (prevents
   bright/dark blotches when blending). Black/white handles push texture into shadows or highlights.
3. **Frequency separation** — isolate high-frequency *micro* texture from low-frequency *macro*
   tone; keep fine surface detail, drop distracting broad blotches (high-pass logic).
4. **Seamless patterns** > static PNGs — they tile perfectly, scale instantly: "100 textures in one."
5. **Ink-bleed** smart filters to break perfect pixel edges: low Gaussian Blur → Crystallize (~3)
   → Motion Blur (low, ~45°) → Splatter → Unsharp Mask to recover crispness.

## Translating to the web
- Paper/fiber texture as a **subtle overlay layer** (`mix-blend-mode: overlay`, low-opacity grain
  PNG/SVG noise) over premium backgrounds — see [[motion-mechanics]] grain notes.
- For AI media: prompt "close-up paper texture, ink bleed, seamless, soft fibers, tactile" — see
  [[image-prompt-formulas]].

## Connects to
[[identity-systems]] · [[image-prompt-formulas]] · [[seedance-pipeline]]
