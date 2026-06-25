---
title: Animated Hero Techniques (AI-assisted build)
tags: [animation, hero, three-js, claude-code, workflow, advanced]
source: "Ruben Stom — Build an Animated Website Hero with AI (Claude Code)"
---

# Animated Hero Techniques

A proven workflow for building a premium animated hero (an invisible 3D sphere with orbiting
portfolio cards) with an AI coding agent — directly applicable to our builds.

## The signature effect
- An **invisible 3D sphere**; images/cards orbit a centered logo.
- **Depth by size + opacity**: larger/opaque = closer; smaller/faded = behind the logo.
- **Drag** the sphere → spins with **momentum**, then eases to slow idle rotation (~50s/loop).
- **Hover**: the card comes forward, freezes, gains opacity; on leave it returns to orbit.
- **Click**: transitions into a full project page.

## Technique notes
- **Fibonacci spiral distribution** places points evenly on a sphere.
- **Billboarding** keeps cards always facing the viewer.
- Entrance: **staggered fade-in + bloom outward** from center; gentle **unsynced bobbing**.

## Prompting / build structure (works with Claude Code)
1. Prompt **top-to-bottom**: navigation → background → sphere → image placement → centered logo →
   animations. Build the structure before the motion.
2. Stabilize the hero first; handle the **click→project transition as a separate second pass**.
3. Give **pixel-precise feedback** ("move 12px right", "nav hairline divider") — not "move up a bit".
4. Common fixes: images overlapping nav; logo must sit *inside* the sphere, not behind all images.

## Transition choreography (click → project)
Clicked image stays fixed → others + logo fade out → clicked image moves/resizes to one side →
project text fades in element-by-element. (A staged [[motion-mechanics]] sequence.)

## Mobile adaptation
Logo left + hamburger right; full-screen stacked menu; orbit becomes **more vertical**; allow
controlled overflow so images stay large; project page goes vertical (image top, text below).

## Cinematic room hero (toggle + spotlight) — second proven build
A different premium pattern (Claude + Higgsfield): a **looping room video** hero with a dark/lit
state **toggle** and a **cursor spotlight** that reveals the lit room in "lights off" mode.
- **Build on one consistent base image**, editing it step-by-step (add lamp, dim to "lights off"),
  rather than generating unrelated variations — keeps spatial continuity. Caveat: each AI edit
  re-renders the whole image and can slowly degrade fine details, so minimize round-trips.
- **Cursor spotlight**: heavily **feathered** edges (painterly, not a hard circle); **slow-dim**
  when the cursor leaves the window — an unprompted polish detail worth keeping (matches our Lithos
  idle-drift). See [[motion-mechanics]] "cursor spotlight reveal".
- **Luxury loading transition**: black screen showing only the wordmark + toggle, then fade in the
  rest **without the logo shifting** — gives the video time to load and feels custom/premium.
- **Figma sketch as a reference upload** makes Claude match the intended layout far better than
  text alone. Then replace static images with autoplay/muted/looping video once layout is stable.

## Connects to
[[motion-mechanics]] · [[focal-points-and-hierarchy]] · [[seedance-pipeline]] ·
[[design-directions-catalog]] (D13 hero)
