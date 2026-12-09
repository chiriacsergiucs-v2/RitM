import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolveScope, explain } from '../src/scope/resolver.mjs';

const f = (id, deps = [], classification = 'v1-prereq') => ({ id, name: id, classification, dependsOn: deps });

test('closure includes transitive dependencies with reasons', () => {
  const r = resolveScope([f('A', ['B']), f('B', ['C']), f('C', [], 'foundational'), f('D')], ['A']);
  assert.deepEqual(r.closure, ['A', 'B', 'C']);
  assert.deepEqual(r.added, ['B', 'C']);
  assert.deepEqual(explain(r, 'C'), ['A', 'B', 'C']);
  assert.deepEqual(r.order, ['C', 'B', 'A']);
  assert.equal(r.releasable, true);
});

test('shared dependency records every requirer and is ordered once', () => {
  const r = resolveScope([f('A', ['C']), f('B', ['C']), f('C')], ['A', 'B']);
  assert.deepEqual(r.why.C.requiredBy.sort(), ['A', 'B']);
  assert.deepEqual(r.order, ['C', 'A', 'B']);
});

test('cycles are detected and block the order', () => {
  const r = resolveScope([f('A', ['B']), f('B', ['A'])], ['A']);
  assert.equal(r.cycles.length, 1);
  assert.deepEqual(r.order, []);
  assert.equal(r.releasable, false);
});

test('ineligible features pulled into the closure are reported, not hidden', () => {
  const r = resolveScope([f('A', ['B']), { ...f('B', [], 'blocked'), classificationReason: 'catalog provider open' }], ['A']);
  assert.deepEqual(r.issues, [{ id: 'B', classification: 'blocked', reason: 'catalog provider open' }]);
  assert.equal(r.releasable, false);
});

test('unknown ids are reported and empty selection is empty', () => {
  const r = resolveScope([f('A')], ['Z']);
  assert.deepEqual(r.unknown, ['Z']);
  assert.deepEqual(r.closure, []);
  assert.equal(resolveScope([f('A')], []).closure.length, 0);
});

test('deterministic: same input, same output regardless of selection order', () => {
  const fs = [f('A', ['C', 'B']), f('B'), f('C'), f('D', ['B'])];
  assert.deepEqual(resolveScope(fs, ['D', 'A']), resolveScope(fs, ['A', 'D', 'A']));
});

test('real register: every eligible feature resolves to an eligible, acyclic closure', () => {
  const features = JSON.parse(readFileSync(new URL('../docs/flow-02/features.json', import.meta.url)));
  const eligible = features.filter((x) => ['foundational', 'v1-standalone', 'v1-prereq'].includes(x.classification));
  for (const x of eligible) {
    const r = resolveScope(features, [x.id]);
    assert.deepEqual(r.cycles, [], `${x.id} has a cycle`);
    assert.deepEqual(r.issues, [], `${x.id} pulls in an ineligible dependency: ${JSON.stringify(r.issues)}`);
  }
  const all = resolveScope(features, eligible.map((x) => x.id));
  assert.equal(all.releasable, true);
  assert.deepEqual([...all.order].sort(), all.closure);
});

test('real register: every V1 feature closure includes accounts and server-side authorization [B:36]', () => {
  const features = JSON.parse(readFileSync(new URL('../docs/flow-02/features.json', import.meta.url)));
  for (const x of features.filter((f) => ['v1-standalone', 'v1-prereq'].includes(f.classification))) {
    const { closure } = resolveScope(features, [x.id]);
    assert.ok(closure.includes('F-001') && closure.includes('F-003'), `${x.id} closure misses F-001 or F-003`);
  }
});
