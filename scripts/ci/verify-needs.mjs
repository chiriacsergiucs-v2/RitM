#!/usr/bin/env node
// The `verify` aggregate (WP-012; QG-01, D-608): the only required check. Reads `toJSON(needs)` from $NEEDS.
// Every stage must succeed. S2 ui, S3 sql, S4 build and S5 e2e may be skipped only when the tested docs-only matcher
// (T-218) said `true`; S0 and S1 never skip. A missing stage fails, so removing a job cannot pass silently.
import { pathToFileURL } from 'node:url';

export const STAGES = { changes: 'S0', static: 'S0', unit: 'S1', ui: 'S2', sql: 'S3', build: 'S4', e2e: 'S5' };
export const SKIPPABLE_WHEN_DOCS_ONLY = new Set(['ui', 'sql', 'build', 'e2e']);

export function evaluate(needs) {
  const docsOnly = needs.changes?.outputs?.docs_only === 'true';
  const lines = [];
  const failed = [];
  for (const [job, stage] of Object.entries(STAGES)) {
    const result = needs[job]?.result ?? 'missing';
    const ok = result === 'success' || (result === 'skipped' && docsOnly && SKIPPABLE_WHEN_DOCS_ONLY.has(job));
    lines.push(`${ok ? 'ok  ' : 'FAIL'} ${stage} ${job}: ${result}`);
    if (!ok) failed.push(job);
  }
  return { docsOnly, failed, lines };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  let needs;
  try {
    needs = JSON.parse(process.env.NEEDS ?? '');
  } catch {
    console.error('verify: NEEDS is not JSON; failing closed');
    process.exit(1);
  }
  const { docsOnly, failed, lines } = evaluate(needs);
  console.log(`docs-only change: ${docsOnly}`);
  console.log(lines.join('\n'));
  if (failed.length) {
    console.error(`verify: FAIL (${failed.join(', ')})`);
    process.exit(1);
  }
  console.log('verify: every stage passed');
}
