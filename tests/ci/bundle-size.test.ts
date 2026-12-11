// T-201 (QG-18, G-015): the S4 bundle size report and its comparison with the previous `main` build. Report only: no
// size budget exists (D-604), so the comparison never fails; these tests prove the keys, the differences and the text.
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { buildReport, compareReports, formatComparison, measure, sizeKey } from '../../scripts/ci/bundle-size.mjs';

const report = (entries: [string, number, number][]) =>
  buildReport(entries.map(([file, bytes, gzip]) => ({ file, bytes, gzip })));

describe('bundle size report (T-201)', () => {
  test('P: the content hash is dropped from the key, so a chunk keeps its name across builds', () => {
    expect(sizeKey('index-C0HgP8Gn.js')).toBe('index.js');
    expect(sizeKey('index-CRtwxScg.css')).toBe('index.css');
    expect(sizeKey('trainer-shared-Ab_9-xYz.js')).toBe('trainer-shared.js');
    expect(sizeKey('favicon.svg')).toBe('favicon.svg');
  });

  test('P: a report holds every file and the totals; a repeated name is kept apart', () => {
    const r = report([
      ['index-AAAAAAAA.js', 100, 40],
      ['index-BBBBBBBB.js', 50, 20],
      ['index-CCCCCCCC.css', 10, 5],
    ]);
    expect(Object.keys(r.chunks).sort()).toEqual(['index.css', 'index.js', 'index.js#2']);
    expect(r.total).toEqual({ bytes: 160, gzip: 65 });
  });

  test('P: measure reads raw and gzip sizes from a folder', () => {
    const dir = mkdtempSync(join(tmpdir(), 'ritm-bundle-'));
    writeFileSync(join(dir, 'index-AAAAAAAA.js'), 'x'.repeat(1000));
    const r = measure(dir);
    expect(r.chunks['index.js']?.bytes).toBe(1000);
    expect(r.chunks['index.js']?.gzip).toBeGreaterThan(0);
    expect(r.chunks['index.js']?.gzip).toBeLessThan(1000);
  });

  test('P: the comparison gives each chunk its previous size, its size and the difference', () => {
    const before = report([
      ['index-AAAAAAAA.js', 1000, 400],
      ['old-AAAAAAAA.js', 50, 30],
    ]);
    const now = report([
      ['index-BBBBBBBB.js', 1100, 420],
      ['new-BBBBBBBB.js', 70, 35],
    ]);
    const c = compareReports(now, before);
    expect(c.rows.map((r) => [r.key, r.previous, r.current, r.delta])).toEqual([
      ['index.js', 1000, 1100, 100],
      ['new.js', null, 70, null],
      ['old.js', 50, null, null],
    ]);
    expect([c.total.previous, c.total.current, c.total.delta]).toEqual([1050, 1170, 120]);
    expect(c.total.gzip.delta).toBe(25);
    const md = formatComparison(c, true);
    expect(md).toContain('| `index.js` | 1000 | 1100 | +100 (+10.0 %) | 400 | 420 | +20 (+5.0 %) |');
    expect(md).toContain('| `old.js` | 50 | — | — | 30 | — | — |');
    expect(md).toContain('No size budget is set');
  });

  test('P: a smaller chunk shows a negative change', () => {
    const c = compareReports(report([['index-BBBBBBBB.js', 980, 390]]), report([['index-AAAAAAAA.js', 1000, 400]]));
    expect(formatComparison(c, true)).toContain(
      '| `index.js` | 1000 | 980 | -20 (-2.0 %) | 400 | 390 | -10 (-2.5 %) |',
    );
  });

  test('N: with no previous report the sizes are listed without a difference, and nothing fails', () => {
    const now = report([['index-BBBBBBBB.js', 1100, 420]]);
    const md = formatComparison(compareReports(now, null), false);
    expect(md).toContain('No size report of a previous `main` build was found');
    expect(md).toContain('| `index.js` | — | 1100 | — | — | 420 | — |');
  });
});
