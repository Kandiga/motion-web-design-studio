---
title: Image Prompt Formulas (per design style)
tags: [production, image, gpt-image-2, higgsfield, prompts]
source: "studio practice + video research"
---

# Image Prompt Formulas

For hero/background images (default **GPT Image 2**). **No text in the image** — copy stays live
HTML; leave clean negative space for the headline (right side for RTL). Default 16:9.

## Universal scaffold
> `[shot type] of [subject/scene], [light], [atmosphere/particles], [palette], [lens/grade], premium
> [domain] grade, [depth/composition], clean negative space on the [side] for text overlay. No text,
> no logos, no watermark, [aspect].`

## Negative prompt
`text, hebrew text, captions, logos, watermark, ui mockup, distorted hands, extra fingers, deformed
face, cluttered, cheap stock photo look, oversaturated, low resolution`

## Style presets (from [[genre-defining-visual-language]] & [[identity-systems]])
- **Blue Note editorial** — "bold sans typographic composition, monochrome subject photography,
  limited color blocks, high-contrast, premium print layout."
- **Abstract/Columbia** — "geometric non-literal forms, mid-century palette, calm balance."
- **Hipgnosis surreal** — "dreamlike impossible-object scene, photoreal concept art, cinematic
  light, slow-camera-ready depth."
- **Saville minimalist** — "strict modernist grid, conceptual restraint, premium negative space."
- **Tokyo editorial / material** — "close-up printed typography, modular letterforms on a grid,
  tactile paper texture, soft museum lighting, white-space composition." ([[texture-and-materiality]])
- **Fukuda big-idea** — "single central visual metaphor, minimal palette, huge negative space,
  optical-illusion concept." ([[optical-illusion-and-big-idea]])

## Pairing
Generate the still, then animate via [[seedance-pipeline]] (image-to-video). Keep the subject/light
side and leave the opposite side clean for overlay copy ([[white-space]], [[focal-points-and-hierarchy]]).

## Connects to
[[seedance-pipeline]] · [[texture-and-materiality]] · [[genre-defining-visual-language]]
