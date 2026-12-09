#!/usr/bin/env node
// Checks the FLOW stage artifacts: required files, required headings, APF integrity, no placeholders,
// unique stable IDs per register. Exit 0 = pass.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

const errors = [];
const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : (errors.push(`missing file: ${p}`), ''));

const APF_SHA = '757b8dd93a90e0e51200bece136d66b96ef0b1348a0cda67b23daed8efb10897';
const apf = existsSync('docs/apf/Ritm-V1-APF.md') ? readFileSync('docs/apf/Ritm-V1-APF.md') : null;
if (!apf) errors.push('missing file: docs/apf/Ritm-V1-APF.md');
else if (createHash('sha256').update(apf).digest('hex') !== APF_SHA) errors.push('APF changed: sha256 mismatch');

const required = {
  'docs/apf/review.md': ['## Findings', '## Decisions'],
  'docs/flow-01/source-manifest.md': ['## Access limitations'],
  'docs/flow-01/gap-register.md': ['## Knowledge audit status'],
  'docs/flow-01/traceability-seed.md': [],
  'docs/flow-01/engineering-reference.md': [],
  'docs/flow-01/delivery-trace.md': [],
  'docs/flow-01/stage-report.md': ['## Inputs inspected', '## Gate A', '## Prerequisites for later stages'],
  // Every completed stage keeps its report (FLOW 09 RV5: deleting a report passed every check).
  ...Object.fromEntries(['02', '03', '04', '05', '06', '07', '08', '09', '10'].map((n) => [`docs/flow-${n}/stage-report.md`, ['## Inputs inspected', '## Validation evidence', '## Readiness']])),

};
const GATES = { 'docs/flow-04/stage-report.md': '## Gate B', 'docs/flow-05/stage-report.md': '## Gate C', 'docs/flow-07/stage-report.md': '## Gate D', 'docs/flow-10/stage-report.md': '## Gate E' };
for (const [f, g] of Object.entries(GATES)) required[f] = [...required[f], g];
for (const [file, heads] of Object.entries(required)) {
  const text = read(file);
  for (const h of heads) if (text && !text.includes(h)) errors.push(`${file}: missing heading "${h}"`);
  if (/\b(TODO|TBD|FIXME)\b(?![,)])|lorem ipsum/.test(text)) errors.push(`${file}: placeholder text`);
}

// Stable IDs are defined once (first column of a table row).
for (const [file, prefix] of [
  ['docs/apf/review.md', 'APF-R'],
  ['docs/apf/review.md', 'D-'],
  ['docs/flow-01/gap-register.md', 'GAP-'],
  ['docs/flow-01/source-manifest.md', 'SRC-'],
]) {
  const ids = [...read(file).matchAll(new RegExp(`^\\|\\s*(${prefix}\\d+)\\s*\\|`, 'gm'))].map((m) => m[1]);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (ids.length === 0) errors.push(`${file}: no ${prefix} ids`);
  if (dup.length) errors.push(`${file}: duplicate ids ${[...new Set(dup)].join(', ')}`);
}

// Every GAP cited anywhere exists in the register.
const gaps = new Set([...read('docs/flow-01/gap-register.md').matchAll(/^\|\s*(GAP-\d+)/gm)].map((m) => m[1]));
for (const file of Object.keys(required)) {
  for (const m of read(file).matchAll(/GAP-\d+/g)) if (!gaps.has(m[0])) errors.push(`${file}: unknown ${m[0]}`);
}

if (errors.length) {
  console.error(errors.map((e) => `FAIL ${e}`).join('\n'));
  process.exit(1);
}
console.log('docs check: all pass');
