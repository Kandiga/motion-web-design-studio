#!/usr/bin/env node
// Wiki engine — build step.
// Scans wiki/**/*.md → renders a browsable static site into dist/, plus a
// search-index.json and a [[wikilink]] backlink graph. Dependency-free.

import { readdir, readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, relative, basename } from "node:path";
import { fileURLToPath } from "node:url";
import {
  parseFrontmatter,
  extractWikilinks,
  toPlainText,
  renderHtml,
} from "./lib/markdown.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const WIKI = join(ROOT, "wiki");
// Output to docs/ so GitHub Pages can serve the wiki from main:/docs.
const DIST = join(ROOT, "docs");

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith(".md")) out.push(p);
  }
  return out;
}

const SECTION_LABEL = {
  ".": "Home",
  principles: "Principles",
  directions: "Directions",
  motion: "Motion",
  production: "Production",
  inspirations: "Inspirations",
};

function layout({ title, sectionsNav, contentHtml, backlinks, slug }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>${title} · Motion Web Design Studio</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28'%3E%3Crect width='28' height='28' rx='7' fill='%230c0f12'/%3E%3Cpath d='M14 5a9 9 0 1 0 0 18z' fill='%23e0ad66'/%3E%3Ccircle cx='14' cy='14' r='9' fill='none' stroke='%23e0ad66' stroke-width='1.4'/%3E%3C/svg%3E"/>
<link rel="stylesheet" href="style.css"/>
</head>
<body>
<a class="skip" href="#main">skip</a>
<div class="layout">
<aside class="sidebar">
  <a class="brand" href="index.html">◑ Motion Web Design Studio</a>
  <input id="q" class="search" type="search" placeholder="Search the wiki…" autocomplete="off"/>
  <div id="results" class="results" hidden></div>
  <a class="tagslink" href="tags.html">▤ Browse by tag</a>
  <nav class="nav">${sectionsNav}</nav>
</aside>
<main id="main" class="content" data-slug="${slug}">
  ${contentHtml}
  ${backlinks}
</main>
</div>
<script src="search-index.js"></script>
<script src="app.js"></script>
</body>
</html>`;
}

async function main() {
  if (existsSync(DIST)) await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });

  const files = await walk(WIKI);
  const pages = [];
  for (const file of files) {
    const raw = await readFile(file, "utf8");
    const { meta, body } = parseFrontmatter(raw);
    const slug = basename(file, ".md");
    const rel = relative(WIKI, file);
    const section = dirname(rel) === "." ? "." : dirname(rel).split("/")[0];
    pages.push({
      slug,
      title: meta.title || slug,
      tags: meta.tags || [],
      source: meta.source || "",
      section,
      links: extractWikilinks(body),
      text: toPlainText(body),
      body,
    });
  }

  const bySlug = new Map(pages.map((p) => [p.slug, p]));
  const resolve = (s) => (bySlug.has(s) ? `${s}.html` : null);

  // backlink graph
  const backlinks = new Map(pages.map((p) => [p.slug, new Set()]));
  for (const p of pages)
    for (const l of p.links)
      if (backlinks.has(l) && l !== p.slug) backlinks.get(l).add(p.slug);

  // sidebar nav grouped by section
  const order = ["Home", "Principles", "Directions", "Motion", "Production", "Inspirations"];
  const groups = {};
  for (const p of pages) {
    const label = SECTION_LABEL[p.section] || p.section;
    (groups[label] ||= []).push(p);
  }
  const sectionsNav = order
    .filter((g) => groups[g])
    .map((g) => {
      const items = groups[g]
        .sort((a, b) => a.title.localeCompare(b.title))
        .map((p) => `<a href="${p.slug}.html">${p.title}</a>`)
        .join("");
      return `<div class="nav-group"><span class="nav-label">${g}</span>${items}</div>`;
    })
    .join("");

  // render pages
  for (const p of pages) {
    const contentHtml = renderHtml(p.body, resolve);
    const bl = [...backlinks.get(p.slug)]
      .map((s) => bySlug.get(s))
      .filter(Boolean)
      .sort((a, b) => a.title.localeCompare(b.title));
    const backlinksHtml = bl.length
      ? `<section class="backlinks"><h3>Linked from</h3>${bl
          .map((b) => `<a href="${b.slug}.html">${b.title}</a>`)
          .join("")}</section>`
      : "";
    const outName = p.slug === "index" ? "index.html" : `${p.slug}.html`;
    await writeFile(
      join(DIST, outName),
      layout({ title: p.title, sectionsNav, contentHtml, backlinks: backlinksHtml, slug: p.slug })
    );
  }

  // tags index page — group pages by tag (engine feature: browse by tag)
  const tagMap = new Map();
  for (const p of pages)
    for (const t of p.tags) {
      if (!tagMap.has(t)) tagMap.set(t, []);
      tagMap.get(t).push(p);
    }
  const sortedTags = [...tagMap.keys()].sort();
  const tagsBody =
    `<h1>Browse by tag</h1><p>${sortedTags.length} tags across ${pages.length} pages.</p>` +
    `<div class="tagcloud">${sortedTags
      .map((t) => `<a href="#tag-${t}">${t} <span>${tagMap.get(t).length}</span></a>`)
      .join("")}</div>` +
    sortedTags
      .map((t) => {
        const links = tagMap
          .get(t)
          .sort((a, b) => a.title.localeCompare(b.title))
          .map((p) => `<li><a href="${p.slug}.html">${p.title}</a> <em>${p.section}</em></li>`)
          .join("");
        return `<h2 id="tag-${t}">${t}</h2><ul class="taglist">${links}</ul>`;
      })
      .join("");
  await writeFile(
    join(DIST, "tags.html"),
    layout({ title: "Tags", sectionsNav, contentHtml: tagsBody, backlinks: "", slug: "tags" })
  );

  // search index (also as a .js global so file:// works without fetch/CORS)
  const index = pages.map((p) => ({
    slug: p.slug,
    title: p.title,
    tags: p.tags,
    section: SECTION_LABEL[p.section] || p.section,
    excerpt: p.text.slice(0, 220),
    text: p.text.toLowerCase(),
  }));
  await writeFile(join(DIST, "search-index.json"), JSON.stringify(index, null, 0));
  await writeFile(join(DIST, "search-index.js"), `window.__WIKI__=${JSON.stringify(index)};`);
  await writeFile(join(DIST, "style.css"), STYLE);
  await writeFile(join(DIST, "app.js"), APP);

  console.log(`[wiki] built ${pages.length} pages → ${relative(ROOT, DIST)}/`);
  // light integrity report: missing wikilink targets
  const missing = new Set();
  for (const p of pages) for (const l of p.links) if (!bySlug.has(l)) missing.add(l);
  if (missing.size) console.log(`[wiki] note: ${missing.size} unresolved wikilink target(s): ${[...missing].join(", ")}`);
}

const STYLE = `:root{--bg:#0c0f12;--panel:#12161b;--ink:#e9e6df;--mut:#9aa3ad;--gold:#e0ad66;--line:rgba(255,255,255,.08)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.65 -apple-system,Segoe UI,Inter,system-ui,sans-serif}
a{color:inherit}.skip{position:absolute;left:-999px}.layout{display:grid;grid-template-columns:300px 1fr;min-height:100vh}
.sidebar{position:sticky;top:0;align-self:start;height:100vh;overflow:auto;padding:22px 18px;border-inline-end:1px solid var(--line);background:var(--panel)}
.brand{display:block;font-weight:700;letter-spacing:-.02em;margin-bottom:16px;text-decoration:none;color:var(--gold)}
.search{width:100%;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:#0a0d10;color:var(--ink);margin-bottom:8px}
.results{margin-bottom:10px}.results a{display:block;padding:8px 10px;border-radius:8px;text-decoration:none;border:1px solid var(--line);margin-bottom:6px;background:#0a0d10}
.results a small{display:block;color:var(--mut);font-size:12px}.results .hit{color:var(--gold)}
.nav-group{margin:14px 0}.nav-label{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:var(--mut);margin-bottom:6px}
.nav-group a{display:block;padding:5px 8px;border-radius:7px;text-decoration:none;color:var(--ink);opacity:.85}.nav-group a:hover{background:#0a0d10;opacity:1}
.content{max-width:820px;padding:46px 40px 90px;margin:0 auto;width:100%}
h1,h2,h3,h4{line-height:1.2;letter-spacing:-.02em}h1{font-size:34px;margin:.1em 0 .5em}h2{font-size:23px;margin:1.6em 0 .5em;border-top:1px solid var(--line);padding-top:1em}h3{font-size:17px;color:var(--gold)}
a.wikilink{color:var(--gold);text-decoration:none;border-bottom:1px solid rgba(224,173,102,.35)}a.wikilink:hover{border-color:var(--gold)}
a.wikilink--missing{color:#c98;border-style:dotted}
code{background:#0a0d10;padding:.12em .4em;border-radius:5px;font-size:.9em}pre{background:#0a0d10;border:1px solid var(--line);border-radius:10px;padding:14px;overflow:auto}
pre code{background:none;padding:0}blockquote{border-inline-start:3px solid var(--gold);margin:1em 0;padding:.4em 1em;color:var(--mut);background:#0a0d10;border-radius:0 10px 10px 0}
table{border-collapse:collapse;width:100%;margin:1em 0;font-size:14px}th,td{border:1px solid var(--line);padding:8px 10px;text-align:start}th{background:#0a0d10}
hr{border:none;border-top:1px solid var(--line);margin:1.6em 0}.backlinks{margin-top:3em;border-top:1px solid var(--line);padding-top:1.2em}
.backlinks h3{margin:0 0 .6em}.backlinks a{display:inline-block;margin:0 8px 8px 0;padding:5px 10px;border:1px solid var(--line);border-radius:999px;text-decoration:none;font-size:13px}
.tagslink{display:block;margin:2px 0 6px;padding:5px 8px;border-radius:7px;text-decoration:none;color:var(--gold);font-size:13px;border:1px solid var(--line)}.tagslink:hover{background:#0a0d10}
.tagcloud{display:flex;flex-wrap:wrap;gap:8px;margin:1em 0 2em}.tagcloud a{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border:1px solid var(--line);border-radius:999px;text-decoration:none;font-size:13px}.tagcloud a span{color:var(--mut);font-size:11px}.tagcloud a:hover{border-color:var(--gold)}
ul.taglist{list-style:none;padding:0;margin:0 0 1em}ul.taglist li{padding:5px 0;border-bottom:1px solid var(--line)}ul.taglist em{color:var(--mut);font-style:normal;font-size:12px;margin-inline-start:8px}
@media(max-width:760px){.layout{grid-template-columns:1fr}.sidebar{position:static;height:auto}.content{padding:28px 20px 70px}}`;

// Search UI builds results with safe DOM methods (textContent), never innerHTML,
// so authored content can never be interpreted as markup.
const APP = `(function(){var idx=window.__WIKI__||[];var q=document.getElementById('q'),r=document.getElementById('results');
if(!q)return;
function score(p,terms){var s=0,t=(p.title||'').toLowerCase(),tg=(p.tags||[]).join(' ').toLowerCase();
terms.forEach(function(w){if(!w)return;if(t.indexOf(w)>=0)s+=8;if(tg.indexOf(w)>=0)s+=4;var m=p.text.split(w).length-1;s+=Math.min(m,5);});return s;}
function clear(el){while(el.firstChild)el.removeChild(el.firstChild);}
function row(href,title,sub){var a=document.createElement('a');if(href)a.setAttribute('href',href);
var sp=document.createElement('span');sp.className='hit';sp.textContent=title;a.appendChild(sp);
if(sub!=null){var sm=document.createElement('small');sm.textContent=sub;a.appendChild(sm);}return a;}
function run(){var v=q.value.trim().toLowerCase();clear(r);if(!v){r.hidden=true;return;}var terms=v.split(/\\s+/);
var hits=idx.map(function(p){return{p:p,s:score(p,terms)};}).filter(function(x){return x.s>0;}).sort(function(a,b){return b.s-a.s;}).slice(0,8);
r.hidden=false;
if(!hits.length){r.appendChild(row(null,'No matches',null));return;}
hits.forEach(function(h){r.appendChild(row(h.p.slug+'.html',h.p.title,h.p.section+' · '+h.p.excerpt.slice(0,90)+'…'));});}
q.addEventListener('input',run);})();`;

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
