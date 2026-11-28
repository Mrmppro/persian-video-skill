#!/usr/bin/env node
// Checks a HyperFrames project's HTML for the Persian mistakes that render wrong.
// Usage: node check-persian.mjs <project folder>
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const root = process.argv[2] || ".";
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".") || name === "out") continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if ([".html", ".htm"].includes(extname(name))) files.push(p);
  }
})(root);

const PERSIAN = /[\u0600-\u06FF]/;
const DIACRITIC = /[\u064B-\u065F\u0670\u0654]/g;
const ARABIC_YK = /[\u064A\u0643]/g; // Arabic yeh and kaf
let problems = 0;
const families = new Set(), faces = new Set();
const say = (f, msg) => { problems++; console.log(`✗ ${f}: ${msg}`); };

for (const f of files) {
  const html = readFileSync(f, "utf8");
  const text = html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<title[\s\S]*?<\/title>/g, "").replace(/<!--[\s\S]*?-->/g, "");
  if (!PERSIAN.test(text)) continue;

  const d = text.match(DIACRITIC);
  if (d) say(f, `${d.length} diacritic mark(s) on screen (remove: they belong only in the voice script)`);

  const ak = text.match(ARABIC_YK);
  if (ak) say(f, `${ak.length} Arabic ي/ك (use Persian ی U+06CC and ک U+06A9)`);

  if (!/dir\s*=\s*["']rtl["']|direction\s*:\s*rtl/.test(html)) say(f, `Persian text but no dir="rtl" or direction: rtl`);

  for (const m of html.matchAll(/font-family\s*:\s*([^;}]+)/g)) {
    const fam = m[1].split(",")[0].trim().replace(/['"]/g, "");
    if (/@font-face\s*{[^}]*$/.test(html.slice(0, m.index))) faces.add(fam); else families.add(fam);
  }

  for (const m of html.matchAll(/letter-spacing\s*:\s*(-?[\d.]+)(em|px|rem)?/g)) {
    if (parseFloat(m[1]) !== 0) say(f, `letter-spacing ${m[0].split(":")[1].trim()} (Persian letters must stay joined: use 0)`);
  }
}

for (const fam of families) {
  if (!fam || ["inherit", "initial", "serif", "sans-serif", "monospace", "system-ui"].includes(fam) || fam.startsWith("var(")) continue;
  if (!faces.has(fam)) say(root, `font "${fam}" is used but no @font-face loads it (the renderer may not find it and will use another font)`);
}
if (!files.length) console.log("no HTML files found");
else if (!problems) console.log(`✓ ${files.length} file(s): Persian text looks right`);
process.exit(problems ? 1 : 0);
