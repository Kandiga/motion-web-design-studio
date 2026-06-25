---
name: motion-web-design-studio
description: >-
  Mega-skill for directing and producing premium animated websites and graphic design. Use for
  landing pages, parallax/CTA sections, animated heroes, flyers, cinematic video-background demos,
  and any high-end web/graphic design task. Wraps a searchable knowledge wiki (design principles,
  a 28-direction catalog, 22 motion mechanics, and a Higgsfield/Seedance production pipeline) so a
  single request flows from idea → direction → layout → motion → AI media → built, verified page.
---

# Motion Web Design Studio — Mega-Skill

A director-and-producer skill for **premium animated websites and graphic design**. It is backed by
a **wiki engine** (`engine/`) over a curated knowledge base (`wiki/`) distilled from professional
design sources and proven AI-build workflows.

## The harmony loop (always follow)
1. **Understand** the request → its message, context, purpose (`wiki/principles/message-context-purpose.md`).
2. **Pick a direction** (or blend) from `wiki/directions/design-directions-catalog.md` (D1–D28).
3. **Govern the look** with the principles: grids, focal point, white space, repetition, visual
   movement, texture/materiality, identity systems (`wiki/principles/*`).
4. **Choose motion** from `wiki/motion/motion-mechanics.md` (reduced-motion-safe).
5. **Produce media** via `wiki/production/seedance-pipeline.md` + `image-prompt-formulas.md`
   (default `seedance_2_0` `mode:fast` `720p`; always `get_cost` preflight + approval).
6. **Build** live-text, responsive, RTL-aware; **verify in a real browser** (0 console errors,
   reduced-motion, mobile) before claiming done.

## Query the knowledge (this is the wiki engine link)
Before designing, search the wiki for the relevant pages:
```bash
node engine/search.mjs "<what you're building, e.g. animated hero cursor spotlight>"
```
It returns the top matching wiki pages + file paths. Open them, then design from them. Rebuild the
browsable site / search index anytime with `npm run build` (output in `docs/`, GitHub-Pages ready),
browse with `npm run serve`.

## Core doctrine (summary — the wiki has the detail)
- **Design systems, not isolated logos** — one visual grammar across type, surfaces, motion, media.
- **One focal point + active white space** lead the eye to a single CTA.
- **One big idea per section** — let the image carry the concept ("look again" reveals).
- **Material luxury** — real texture (micro/macro, overlay, ink-bleed) beats generic gradients.
- **Motion with purpose** — parallax/reveal/spotlight that guides attention, never noise; always
  `prefers-reduced-motion` safe.
- **Live text always** — never bake important copy into images or video.
- **Right-size AI media** — seamless loops (same start/end frame), minimal motion, preflight cost.

## Flyers & posters
Same system, single frame (`wiki/principles/flyer-and-poster-design.md`):
- **Text-heavy / Hebrew / RTL flyer → deterministic HTML/SVG/CSS** (live, perfect text); generate
  only the supporting hero/texture via AI.
- **Concept poster → single GPT Image 2 image** (`gpt_image_2`) with a big-idea metaphor + a
  genre-defining style; keep on-image text short and English (image models mangle Hebrew). Preflight
  `get_cost`, then generate.
- Always: one big idea, one focal point, active white space, a grid, repetition, material texture.

## Output discipline
Brief → build under a dedicated app dir → save media under `assets/<slug>/` → `REPORT.md` with
prompts, media URLs, verification → real-browser QA. Keep Natanel's premium, cinematic, sellable
style; avoid generic SaaS slop.

## Extending the knowledge
New inspiration (videos, sites, references) → analyze → add/extend a `wiki/*.md` page (frontmatter
`title`, `tags`, `source`; cross-link with `[[slug]]`) → `npm run build`. The wiki grows; the skill
stays the stable entry point. See `wiki/inspirations/video-research.md` for the research log.
