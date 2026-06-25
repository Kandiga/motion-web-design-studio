---
title: Motion Mechanics (reusable recipes)
tags: [motion, animation, mechanics, interactions, reduced-motion]
source: "studio pattern library + video research"
---

# Motion Mechanics

Reusable, framework-agnostic motion recipes. **All respect `prefers-reduced-motion`** and degrade
on coarse pointers. Pair with a [[design-directions-catalog|direction]] and the principles.

## Pointer & hover
1. **Pointer trail** — 10–18 lerped dots in refs, rAF, fade/scale by index; off on reduced-motion + coarse pointer.
2. **Pointer tilt** — map pointer offset → `rotateX/Y` (±6–10°) on a `preserve-3d` wrapper; lerp back on leave.
3. **Card hover lift + shine sweep** — `translateY(-6px)` + inner `scale(1.04)` + diagonal highlight sweep.
4. **Border spotlight** — pointer → CSS vars `--mx/--my`; radial-gradient lights a 1px border.
5. **Cursor spotlight reveal** — canvas radial mask + `globalCompositeOperation='source-in'` to reveal a second image under the cursor.

## Scroll & reveal
6. **Bento/Fade-up reveal** — `useInView(once)` → `opacity:0, y:28, scale:.96` → settle, staggered.
7. **Scroll parallax** — `useScroll`+`useTransform`; background slow/up, foreground more/down → depth.
8. **Ghost wordmark parallax** — oversized low-opacity wordmark translates slower than content.
9. **Ken Burns** — slow `scale 1→1.08` + pan on a panoramic strip.
10. **Sticky stack** — `position:sticky` cards overlap/scale by scroll progress.
11. **Sticky preview swap** — sticky preview crossfades as the hovered/focused row changes (hover + keyboard).
12. **Scroll marquee** — two rows translate opposite directions at different speeds; no horizontal overflow.

## Type & SVG
13. **WordsPullUp / BlurRise** — per-word/line stagger entrances; serif-italic accent inside a sans line.
14. **SVG line-draw** — animate `stroke-dashoffset` (connectors, charts, check/shield icons, jazz line art).
15. **Marquee** — duplicate track, translate `-50%` linear loop; pause on hover.

## Stateful & ambient
16. **Stacked card carousel** — active centered, neighbors `scale .9` + blur; autoplay + keyboard.
17. **Accordion height** — animate measured height / grid-rows `0fr→1fr`; no layout shift; `aria-expanded`.
18. **Orbit** — chips on a ring via `rotate(θ) translate(r) rotate(-θ)`; slow spin, counter-rotate to keep upright. ([[animated-hero-techniques]])
19. **Command-palette typing loop** — cycle queries, type/erase on a timer; blinking caret.
20. **In-view count-up** — gate `AnimatedNumber` with `useInView(once)`; tabular-nums; reduced-motion → final value.
21. **Demo state machine** — Play advances an ordered state list; append log rows, fill progress, recolor status chip.
22. **Mask wipe** — image reveal via animated `clip-path`/mask (testimonial swaps, "look-again" reveals).

## 3D hero (Three.js)
- **Fibonacci sphere distribution** + **billboarding** + **drag momentum** + **hover freeze** +
  staggered **bloom-outward** entrance. Full workflow: [[animated-hero-techniques]].

## Grain / texture overlay
- Low-opacity noise PNG/SVG with `mix-blend-mode: overlay/soft-light` to add [[texture-and-materiality|material]] feel.

## Discipline
- Easing default `cubic-bezier(.22,1,.36,1)`, entrances ~0.6–1s. Mutate refs, not React state, in rAF loops.
- DPR-cap canvas at 2. Always wrap heavy motion in `@media (prefers-reduced-motion: reduce){ … }`.

## Connects to
[[design-directions-catalog]] · [[animated-hero-techniques]] · [[seedance-pipeline]]
