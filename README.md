# Motion Web Design Studio

**A mega-skill + wiki engine for directing and producing premium animated websites and graphic
design.** It pairs a curated knowledge base — distilled from professional design sources and proven
AI-build workflows — with a dependency-free wiki engine (search, link graph, browsable static site),
so a single request can flow from **idea → design direction → layout → motion → AI media → built,
verified page**.

> Built as an agent skill (see [`SKILL.md`](./SKILL.md)). Drop the folder into a Claude/agent
> `skills/` directory and the agent gains the whole studio: principles, a 28-direction catalog,
> 22 motion mechanics, and a Higgsfield/Seedance production pipeline — queryable from the wiki.

## What's inside

```
SKILL.md                 # the mega-skill entry point (the "director")
wiki/                    # the knowledge base (markdown, cross-linked with [[wikilinks]])
  index.md               # wiki home / table of contents
  principles/            # layout, focal points, white space, repetition, message/context/purpose,
                         #   visual movement & structural net, texture & materiality,
                         #   optical illusion & big idea, identity systems,
                         #   genre-defining visual language, animated hero techniques
  directions/            # the 28-entry design-direction catalog (D1–D28) + request→direction selector
  motion/                # 22 reusable, reduced-motion-safe motion mechanics
  production/            # Seedance 2.0 video pipeline + per-style image prompt formulas
  inspirations/          # research log of the analyzed source videos
engine/                  # the wiki engine (Node, zero dependencies)
  build.mjs              # wiki/**/*.md → static site + search index + backlink graph (→ docs/)
  search.mjs             # CLI search the skill calls before producing work
  lib/markdown.mjs       # frontmatter + wikilink + compact Markdown→HTML renderer
docs/                    # generated browsable wiki site (open index.html)
```

## Use the wiki engine

Requires Node ≥ 18. No `npm install` needed (zero dependencies).

```bash
# Build the browsable site + search index into docs/
npm run build

# Search the knowledge base from the CLI (this is what the skill calls)
node engine/search.mjs "animated hero cursor spotlight"

# Browse the wiki in a browser
npm run serve         # → http://localhost:4321
```

The static site (`docs/`) has full-text search, a grouped sidebar, rendered `[[wikilinks]]`, and
**backlinks** ("Linked from") on every page — a real, self-contained wiki.

## The harmony loop (how the skill thinks)

1. Understand the request (message · context · purpose).
2. Pick a **direction** (or blend) from the D1–D28 catalog.
3. Govern the look with the **principles** (grids, focal point, white space, texture, identity…).
4. Choose **motion** from the mechanics catalog (always `prefers-reduced-motion` safe).
5. Produce **media** via the Seedance/image pipeline (preflight cost, seamless loops, live text).
6. **Build** responsive + RTL-aware, then **verify in a real browser** before claiming done.

## Knowledge sources

The wiki distills public design education and case studies (typography, layout, texture, optical
illusion, identity systems, album-cover design) plus two proven AI-assisted animated-hero build
workflows. Each page records its `source:` in frontmatter; the full list is in
[`wiki/inspirations/video-research.md`](./wiki/inspirations/video-research.md). This is a pattern
and principle bank — not a copy of any source's proprietary content.

## License

MIT — see [`LICENSE`](./LICENSE).
