---
title: Flyer & Poster Design
tags: [flyer, poster, print, image-2, composition, production]
source: "synthesis of all studio learnings"
---

# Flyer & Poster Design

How the studio's whole design system collapses onto a **single frame** — a flyer or poster. Two
production modes, one philosophy: *one big idea, one focal point, disciplined hierarchy, material
feel, a genre-defining system — and live, perfect text.*

## Two production modes
- **Deterministic flyer (HTML/SVG/CSS)** — for **text-heavy** flyers (Hebrew/RTL, prices, dates,
  bullet offers). Typeset text in code so it is razor-sharp, editable, and never garbled. Generate
  only the *supporting* hero/texture/asset via AI. **This is the default for real client flyers.**
- **Generated poster (single image, GPT Image 2)** — for a **concept poster** where the whole frame
  is one art-directed image. Best when text is minimal/English; image models still mangle Hebrew, so
  keep on-image text short or overlay live text afterward.

## Composition rules (apply every time)
1. **One big idea** ([[optical-illusion-and-big-idea]]) — a single visual metaphor carries the
   message. For an AI course: a mind/spark/neural-bloom, a key, a doorway, a brain-to-circuit.
2. **Dominant focal point** ([[focal-points-and-hierarchy]]) — one hero element reads first; title,
   subtitle, details, CTA descend in clear hierarchy.
3. **Active white space** ([[white-space]]) — let the frame breathe; space leads the eye top → CTA.
4. **A grid** ([[layout-and-grids]]) — even a poster sits on a column/modular grid; align everything;
   break it once, on purpose, for tension ([[visual-movement-and-structural-net]]).
5. **Repetition** ([[repetition-and-rhythm]]) — one accent color + one shape language unify the frame.
6. **Material feel** ([[texture-and-materiality]]) — paper/grain/ink-bleed overlay or rich gradient;
   avoid flat generic AI gradients.
7. **A genre-defining system** ([[genre-defining-visual-language]] / [[identity-systems]]) — choose a
   visual language (Swiss-minimal, Blue-Note editorial, surreal-cinematic, Tokyo-material) and commit
   the type + palette + motif to it.

## Deterministic flyer build (HTML/SVG/CSS)
- A4 / poster aspect via a fixed-ratio container (`aspect-ratio` or fixed px at print DPI).
- Type: a strong display face for the title + clean sans for body; tabular nums for prices/dates.
- Layered depth: background (texture/gradient/AI hero) → scrim → content → accent shapes.
- Live text for **everything important** (title, price, date, phone, CTA). RTL: `dir="rtl"`.
- Export a clean PNG; QA for no clipped/hidden text, contrast, and alignment.

## GPT Image 2 poster prompt formula
> `[medium: premium poster / editorial key art] of [one big-idea metaphor for the subject],
> [genre-defining style — e.g. Swiss minimalist / surreal cinematic / Bauhaus / risograph],
> [palette], [composition: dominant focal point + generous negative space + strong grid],
> [material: paper texture / ink / grain], dramatic lighting, high-contrast, art-directed,
> [short on-image text in English only, in quotes] — clean, premium, no clutter, [aspect].`

Negative prompt: `messy text, gibberish letters, distorted hands, watermark, low-res, cheap clipart,
busy background, oversaturated`.

## Decision rule
Hebrew + lots of copy → **deterministic HTML flyer**. One striking English concept image →
**GPT Image 2 poster**. When in doubt, deterministic for accuracy, generated for impact.

## Connects to
[[optical-illusion-and-big-idea]] · [[focal-points-and-hierarchy]] · [[texture-and-materiality]] ·
[[image-prompt-formulas]] · [[genre-defining-visual-language]]
