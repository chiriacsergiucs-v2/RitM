// QG-01, D-608: the `verify` aggregate fails when any stage fails, and accepts a skip only for docs-only changes.
import { describe, expect, test } from 'vitest';
import { evaluate } from '../../scripts/ci/verify-needs.mjs';

type Needs = Record<string, { result: string; outputs?: Record<string, string> }>;
const all = (result: string, docsOnly = 'false'): Needs => ({
  changes: { result: 'success', outputs: { docs_only: docsOnly } },
  static: { result },
  unit: { result },
  ui: { result },
  sql: { result },
  build: { result },
  e2e: { result },
});

describe('verify aggregate', () => {
  test('P: every stage green passes', () => {
    expect(evaluate(all('success')).failed).toEqual([]);
  });

  test.each(['static', 'unit', 'ui', 'sql', 'build', 'e2e'])('N: a failure in %s fails verify', (job) => {
    const needs = all('success');
    needs[job] = { result: 'failure' };
    expect(evaluate(needs).failed).toEqual([job]);
  });

  test('N: a cancelled stage fails verify', () => {
    const needs = all('success');
    needs.unit = { result: 'cancelled' };
    expect(evaluate(needs).failed).toEqual(['unit']);
  });

  test('P: docs-only change may skip ui, sql, build and e2e', () => {
    const needs = all('success', 'true');
    for (const job of ['ui', 'sql', 'build', 'e2e']) needs[job] = { result: 'skipped' };
    expect(evaluate(needs).failed).toEqual([]);
  });

  test('N: a skip without the docs-only verdict fails', () => {
    const needs = all('success');
    needs.build = { result: 'skipped' };
    expect(evaluate(needs).failed).toEqual(['build']);
  });

  test('N: S0 and S1 never skip, even for docs-only changes', () => {
    const needs = all('success', 'true');
    needs.static = { result: 'skipped' };
    needs.unit = { result: 'skipped' };
    expect(evaluate(needs).failed).toEqual(['static', 'unit']);
  });

  test('N: a missing stage fails closed', () => {
    const needs = all('success');
    delete needs.e2e;
    expect(evaluate(needs).failed).toEqual(['e2e']);
  });
});
