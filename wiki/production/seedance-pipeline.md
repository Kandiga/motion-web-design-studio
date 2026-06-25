---
title: Seedance 2.0 Video Pipeline
tags: [production, seedance, higgsfield, video, backgrounds]
source: "studio Higgsfield/Seedance practice"
---

# Seedance 2.0 Video Pipeline

How to produce cinematic **video backgrounds** for premium sites. Default model `seedance_2_0`,
`mode:fast`, `720p`.

## Policy & credit discipline
- Default `seedance_2_0` · `mode:fast` · `720p` (switch to `mode:std` only for a flagship clip).
- Aspect: 16:9 landing bg · 9:16 reel/mobile hero · 1:1 / 4:5 social.
- **Two routes:** the MCP `generate_video` tool, and the Higgsfield CLI. **Both bill credits** per
  recorded reality; the "Enhanced Seedance 2.0 Fast (UNLIMITED)" tier is **web-only** and not
  exposed to automation.
- **Always `get_cost` preflight + explicit per-clip approval** before generating. Reference cost:
  ~28 credits @ 8s/720p/fast/16:9 (≈less at 6s).
- Zero-credit route: generate on the Higgsfield website (unlimited) and hand the MP4 to integrate.

## Prompt formula (image-to-video)
Describe **motion + light + atmosphere/particles + grade**, keep it **subtle**, end with intent to
**preserve composition**. For nature/forest scenes add "very minimal motion, trees almost still,
only light and particles move."
> "Subtle cinematic loop from this still: [particles] gently drift, [key light] softly flickers,
> faint haze, the tiniest natural movement, very slow camera push-in. Calm, premium, seamless loop,
> photorealistic — preserve the original composition, palette and lighting."

## Motion-language → clip (from [[genre-defining-visual-language]])
- Surreal/Hipgnosis: "impossible object, dreamlike concept, slow camera push."
- Editorial/print ([[identity-systems]]): "printed posters, paper sheets, typography fragments,
  calm gallery camera, soft museum light, tactile paper, white-space composition."
- Material ([[texture-and-materiality]]): "close-up paper texture, ink bleed, soft fibers, seamless."

## Seamless loop & model right-sizing (from [[animated-hero-techniques]])
- **Perfect loop trick**: use the **same reference image as both start frame and end frame** so the
  clip ends exactly where it begins — no visible cut.
- **Right-size the model**: when motion is truly minimal (static camera, only a fireplace/flame or
  particles moving), a lighter/cheaper model (e.g. Higgsfield Cinema Studio 2.5) can beat an
  "overpowered" one — more control, lower cost. Keep `seedance_2_0` as the default; downgrade only
  for ultra-minimal motion, and never silently swap models without noting it.

## In-app integration
`<video autoplay muted loop playsinline poster="<dark-still>">` + gradient scrim for text contrast +
solid fallback background. **Headlines stay live HTML** — never bake text into the clip. Swap to a
poster `<img>` under reduced-motion.

## Connects to
[[image-prompt-formulas]] · [[design-directions-catalog]] · [[motion-mechanics]]
