#!/usr/bin/env node
// Wiki engine — CLI search. This is the entry point the SKILL calls to query the
// knowledge base before producing work:  node engine/search.mjs "<query>"
// Loads dist/search-index.json (runs the build first if missing).

import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const INDEX = join(ROOT, "docs", "search-index.json");

function buildIfNeeded() {
  if (!existsSync(INDEX)) {
    execFileSync(process.execPath, [join(ROOT, "engine", "build.mjs")], { stdio: "inherit" });
  }
}

function score(p, terms) {
  let s = 0;
  const t = p.title.toLowerCase();
  const tg = (p.tags || []).join(" ").toLowerCase();
  for (const w of terms) {
    if (!w) continue;
    if (t.includes(w)) s += 8;
    if (tg.includes(w)) s += 4;
    s += Math.min((p.text.split(w).length - 1), 5);
  }
  return s;
}

async function main() {
  const query = process.argv.slice(2).join(" ").trim();
  if (!query) {
    console.error('usage: node engine/search.mjs "<query>"');
    process.exit(2);
  }
  buildIfNeeded();
  const idx = JSON.parse(await readFile(INDEX, "utf8"));
  const terms = query.toLowerCase().split(/\s+/);
  const hits = idx
    .map((p) => ({ p, s: score(p, terms) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 6);

  if (!hits.length) {
    console.log(`No wiki matches for "${query}".`);
    return;
  }
  console.log(`Top wiki matches for "${query}":\n`);
  for (const { p, s } of hits) {
    console.log(`• ${p.title}  [${p.section}]  (score ${s})`);
    console.log(`  wiki/${p.section === "Home" ? "" : sectionDir(p.section) + "/"}${p.slug}.md`);
    console.log(`  ${p.excerpt.slice(0, 160)}…\n`);
  }
}

function sectionDir(label) {
  const map = {
    Principles: "principles",
    Directions: "directions",
    Motion: "motion",
    Production: "production",
    Inspirations: "inspirations",
  };
  return map[label] || label.toLowerCase();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
