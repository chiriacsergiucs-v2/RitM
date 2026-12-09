#!/usr/bin/env node
// Cross-reference check over docs/: every cited stable ID resolves to a definition.
// A definition is an ID at the start of a table row (`| ID |`), of a list item (`- ID:`), or in a heading.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) =>
  readdirSync(d).flatMap((n) => {
    const p = join(d, n);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') || p.endsWith('.json') ? [p] : [];
  });
// Review passes propose new IDs by design (FLOW 09); the integrated documents are checked instead.
const files = walk('docs').filter((f) => !f.startsWith('docs/baseline/') && !f.startsWith('docs/apf/Ritm-V1-APF') && !f.startsWith('docs/flow-09/review-pass-'));
const text = Object.fromEntries(files.map((f) => [f, readFileSync(f, 'utf8')]));

// Families checked: prefix → regex. Families with no definitions yet are skipped (stage not produced).
const FAMILIES = {
  AC: /AC-F\d{3}-\d{2}/g,
  BR: /BR-\d{3}/g,
  TV: /TV-\d{3}/g,
  OPEN: /OPEN-\d{3}/g,
  SCR: /SCR-\d{3}/g,
  UIAC: /UIAC-SCR\d{3}-\d{2}/g,
  CMP: /CMP-\d{3}/g,
  T: /\bT-\d{3}\b/g,
  TH: /TH-\d{3}/g,
  QG: /QG-\d{2}/g,
  RISK: /RISK-\d{3}/g,
  WP: /WP-\d{3}/g,
};
const defined = {};
const defRe = (re) => new RegExp(`(?:^\\|\\s*\\**|^\\s*[-*]\\s+\\**|\\*\\*(?=[A-Z]+-[A-Z0-9-]+ [A-Z][a-zA-Z]+\\*\\*)|^(?=[A-Z]+-[A-Z0-9-]+ is not assigned)|^#+\\s+.*?)(${re.source})`, 'gm');
for (const [fam, re] of Object.entries(FAMILIES)) {
  defined[fam] = new Set();
  for (const t of Object.values(text)) for (const m of t.matchAll(defRe(re))) defined[fam].add(m[1]);
}
// Features are defined in features.json.
const fj = 'docs/flow-02/features.json';
defined.F = new Set(existsSync(fj) ? JSON.parse(readFileSync(fj, 'utf8')).map((f) => f.id) : []);
FAMILIES.F = /\bF-\d{3}\b/g;

const errors = [];
for (const [fam, re] of Object.entries(FAMILIES)) {
  if (defined[fam].size === 0) continue;
  for (const [file, t] of Object.entries(text)) {
    const missing = new Set([...t.matchAll(re)].map((m) => m[0]).filter((id) => !defined[fam].has(id)));
    if (missing.size) errors.push(`${file}: undefined ${fam} ${[...missing].slice(0, 8).join(', ')}${missing.size > 8 ? ` (+${missing.size - 8})` : ''}`);
  }
}
const summary = Object.entries(defined).map(([k, v]) => `${k}=${v.size}`).join(' ');
if (errors.length) {
  console.error(errors.map((e) => `FAIL ${e}`).join('\n'));
  console.error(`defined: ${summary}`);
  process.exit(1);
}
console.log(`refs: all resolve (${summary})`);
