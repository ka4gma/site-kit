#!/usr/bin/env node
// Site Kit · linter de tokens + contraste.
// Uso: node scripts/lint-tokens.mjs [pasta-do-projeto] [--theme caminho/tema.css]
// 1) Procura valores soltos (hex, rgb/hsl, px, font-family) fora de tokens/ e themes/.
// 2) Resolve os tokens (+ tema) e checa contraste WCAG AA dos pares de texto.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const KIT = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const themeIdx = args.indexOf("--theme");
const theme = themeIdx >= 0 ? args[themeIdx + 1] : null;
const asJson = args.includes("--json");
const counts = { hex: 0, rgb: 0, px: 0, fonte: 0 };
const ruleKey = { "cor hex solta": "hex", "cor rgb/hsl solta": "rgb", "px solto": "px", "font-family solta": "fonte" };
const log = (...a) => { if (!asJson) console.log(...a); };
const root = args.find((a, i) => !a.startsWith("--") && (themeIdx < 0 || i !== themeIdx + 1)) || process.cwd();

const SKIP_DIRS = new Set(["node_modules", "dist", "build", ".git", ".next", "tokens", "themes"]);
const EXT = /\.(css|scss|jsx|tsx|js|ts)$/;
const ALLOWED_PX = new Set(["0px", "1px", "2px"]); // bordas e outline finos
const rules = [
  { name: "cor hex solta", re: /#[0-9a-fA-F]{3,8}\b/g },
  { name: "cor rgb/hsl solta", re: /\b(?:rgba?|hsla?)\(\s*\d/g },
  { name: "px solto", re: /(?<![\w-])\d+(?:\.\d+)?px\b/g, allow: (m) => ALLOWED_PX.has(m) },
  { name: "font-family solta", re: /font-family:(?!\s*(?:var\(|inherit))[^;}"']+/g },
];

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    const s = statSync(p);
    if (s.isDirectory()) { if (!SKIP_DIRS.has(f)) walk(p, out); }
    else if (EXT.test(f) && !f.includes("lint-tokens")) out.push(p);
  }
  return out;
}

let issues = 0;
for (const file of walk(root)) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    if (/lint-ignore/.test(line) || /@media/.test(line)) return; // media queries não aceitam var()
    const code = line.replace(/\/\/.*$|\/\*.*?\*\//g, "").replace(/https?:\/\/\S+/g, "");
    for (const r of rules) {
      for (const m of code.matchAll(r.re)) {
        if (r.allow?.(m[0])) continue;
        // dentro de var(--x, fallback) ou em definição de custom property ainda conta
        issues++;
        counts[ruleKey[r.name]]++;
        log(`✗ ${relative(process.cwd(), file)}:${i + 1}  ${r.name}: ${m[0].trim()}`);
      }
    }
  });
}

// ---------- contraste ----------
function parseVars(css) {
  const v = {};
  for (const m of css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) v[m[1]] = m[2].trim();
  return v;
}
const vars = parseVars(readFileSync(join(KIT, "tokens/tokens.css"), "utf8"));
if (theme && existsSync(theme)) Object.assign(vars, parseVars(readFileSync(theme, "utf8")));
const resolve = (val, d = 0) => {
  const m = /^var\((--[\w-]+)\)$/.exec(val);
  return m && d < 10 ? resolve(vars[m[1]] ?? "", d + 1) : val;
};
const lum = (hex) => {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = [
  ["--color-text", "--color-bg", 4.5],
  ["--color-text-muted", "--color-bg", 4.5],
  ["--color-text-subtle", "--color-bg", 3],
  ["--color-text-on-primary", "--color-primary", 4.5],
  ["--color-text-on-primary", "--color-primary-hover", 4.5],
  ["--color-primary", "--color-bg", 4.5],
  ["--color-primary", "--color-surface", 4.5],
  ["--color-danger", "--color-bg", 4.5],
];
log(`\nContraste (WCAG AA)${theme ? ` com tema ${theme}` : ""}:`);
for (const [fg, bg, min] of pairs) {
  const a = resolve(vars[fg] ?? ""), b = resolve(vars[bg] ?? "");
  if (!/^#[0-9a-f]{3,6}$/i.test(a) || !/^#[0-9a-f]{3,6}$/i.test(b)) continue;
  const r = ratio(a, b);
  const ok = r >= min;
  if (!ok) issues++;
  log(`${ok ? "✓" : "✗"} ${fg} sobre ${bg}: ${r.toFixed(2)} (mín ${min})`);
}

if (asJson) console.log(JSON.stringify({ data: new Date().toISOString().slice(0, 10), ...counts }));
else console.log(issues ? `\n${issues} problema(s).` : "\nTudo certo: nenhum valor solto e contraste ok.");
process.exit(issues ? 1 : 0);
