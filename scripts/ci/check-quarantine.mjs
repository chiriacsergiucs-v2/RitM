#!/usr/bin/env node
// Quarantine list check (WP-012; QG-20, QG-13). tests/quarantine.json is an array of entries
// { "test": "<file> > <name>", "testId": "T-###", "issue": "<issue URL or #number>", "owner": "<name>",
//   "reason": "<cause hypothesis>" }. Every field is required; the T-### must exist in docs/flow-06/test-matrix.md;
// authorization tests named in QG-13 are never quarantined. A quarantined test still runs and reports.
// A negative self-test runs first. Exit 0 = pass.
import { readFileSync } from 'node:fs';

const FIELDS = ['test', 'testId', 'issue', 'owner', 'reason'];

export function checkQuarantine(list, { knownIds, authorizationIds }) {
  if (!Array.isArray(list)) return ['tests/quarantine.json must be a JSON array'];
  const errors = [];
  list.forEach((e, i) => {
    const at = `entry ${i}${e && e.test ? ` (${e.test})` : ''}`;
    if (!e || typeof e !== 'object') return errors.push(`${at}: not an object`);
    for (const f of FIELDS) if (typeof e[f] !== 'string' || !e[f].trim()) errors.push(`${at}: missing ${f}`);
    if (typeof e.testId === 'string' && e.testId) {
      if (!/^T-\d{3}$/.test(e.testId)) errors.push(`${at}: testId is not a T-### id`);
      else if (!knownIds.has(e.testId)) errors.push(`${at}: ${e.testId} is not in the test matrix`);
      if (authorizationIds.has(e.testId)) errors.push(`${at}: ${e.testId} is an authorization test (QG-13)`);
    }
    if (typeof e.issue === 'string' && e.issue && !/^(#\d+|https:\/\/github\.com\/\S+\/issues\/\d+)$/.test(e.issue))
      errors.push(`${at}: issue must be #<number> or a GitHub issue URL`);
  });
  return errors;
}

function selfTest(ctx) {
  const good = { test: 'tests/a.test.ts > b', testId: 'T-001', issue: '#12', owner: 'platform', reason: 'timer race' };
  const cases = [
    ['an entry without an issue', [{ ...good, issue: '' }]],
    ['an entry without a reason', [{ ...good, reason: undefined }]],
    ['an unknown test id', [{ ...good, testId: 'T-999' }]],
    ['an authorization test', [{ ...good, testId: 'T-010' }]],
    ['a non-array file', {}],
  ];
  const failures = cases
    .filter(([, list]) => checkQuarantine(list, ctx).length === 0)
    .map(([label]) => `self-test: ${label} was not rejected`);
  const goodErrors = checkQuarantine([good], ctx);
  if (goodErrors.length) failures.push(`self-test: a valid entry was rejected: ${goodErrors.join('; ')}`);
  return failures;
}

const matrix = readFileSync('docs/flow-06/test-matrix.md', 'utf8');
const knownIds = new Set([...matrix.matchAll(/^\|\s*(T-\d{3})\s*\|/gm)].map((m) => m[1]));
const qg13 = readFileSync('docs/flow-06/quality-gates.md', 'utf8')
  .split('\n')
  .find((l) => l.startsWith('| QG-13 |'));
const authorizationIds = new Set(qg13 ? (qg13.split('|')[2]?.match(/T-\d{3}/g) ?? []) : []);
const errors = [];
if (authorizationIds.size === 0) errors.push('could not read the QG-13 authorization test ids from quality-gates.md');
const ctx = { knownIds, authorizationIds };
errors.push(...selfTest(ctx));
const list = JSON.parse(readFileSync('tests/quarantine.json', 'utf8'));
errors.push(...checkQuarantine(list, ctx));
if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`FAIL quarantine: ${errors.length} problem(s)`);
  process.exit(1);
}
console.log(
  `quarantine: self-test pass; ${list.length} quarantined test(s); authorization tests protected: ${[...authorizationIds].join(', ')}`,
);
