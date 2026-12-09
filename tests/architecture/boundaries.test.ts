// T-174 (EN-1..EN-3, EN-6, EN-7) and T-175 (EN-4): the domain matrix, public-index-only imports, the pure model, the
// acyclic graph and docs = code, checked on the source text (ADR-022, QG-03). Each rule is first proven on a
// synthetic violation, so a broken check cannot pass silently; then the real tree must have no violation.
import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { DOMAIN_MATRIX } from '../../eslint.config.js';
import { checkBoundaries, checkCycles, checkDocs, docsMatrix, MATRIX } from './rules.ts';
import { readTree, specifiers, type SourceTree } from './source.ts';

const tree = readTree('src');
const domainsDoc = readFileSync('docs/flow-04/domains.md', 'utf8');
const rules = (violations: Array<{ rule: string }>) => violations.map((v) => v.rule);

// Synthetic trees: a minimal valid layout plus one violation each.
const base: SourceTree = {
  'src/shared/result.ts': 'export type R = 1;',
  'src/shared/time.ts': "import type { R } from './result.ts';",
  'src/platform/i18n/index.ts': "import '../../shared/result.ts';",
  'src/ui-kit/Button.tsx': "import { useId } from 'react';\nimport { t } from '../platform/i18n/index.ts';",
  'src/domains/strength/index.ts': "export * from './model/sets.ts';",
  'src/domains/strength/model/sets.ts': "import type { R } from '../../../shared/result.ts';",
  'src/domains/coaching/index.ts': "export * from './ui/Panel.tsx';",
  'src/domains/coaching/ui/Panel.tsx': "import { useId } from 'react';\nimport { x } from '../../strength/index.ts';",
  'src/app/App.tsx': "import '../domains/coaching/index.ts';",
  'src/main.tsx': "import './app/App.tsx';",
};
const plus = (files: SourceTree): SourceTree => ({ ...base, ...files });

describe('T-174 domain boundaries on the source', () => {
  test('T-174 the synthetic valid tree passes every rule', () => {
    expect(checkBoundaries(base)).toEqual([]);
    expect(checkCycles(base)).toEqual([]);
  });

  test('T-174 EN-1/EN-2 a domain outside its V1 edges fails (strength → food)', () => {
    const bad = plus({
      'src/domains/food/index.ts': '',
      'src/domains/strength/ui/S.tsx': "import '../../food/index.ts';",
    });
    expect(rules(checkBoundaries(bad))).toContain('EN-1/EN-2');
  });

  test('T-174 EN-2 dynamic and re-export specifiers are read too', () => {
    const bad = plus({
      'src/domains/food/index.ts': '',
      'src/domains/strength/ui/A.tsx': "const m = () => import('../../food/index.ts');",
      'src/domains/strength/ui/B.ts': "export { x } from '../../food/index.ts';",
    });
    expect(rules(checkBoundaries(bad)).filter((r) => r === 'EN-1/EN-2')).toHaveLength(2);
  });

  test('T-174 EN-3 a deep import into another domain fails', () => {
    const bad = plus({ 'src/domains/coaching/ui/Deep.tsx': "import '../../strength/model/sets.ts';" });
    expect(rules(checkBoundaries(bad))).toContain('EN-3');
    const fromApp = plus({ 'src/app/Deep.tsx': "import '../domains/strength/model/sets.ts';" });
    expect(rules(checkBoundaries(fromApp))).toContain('EN-3');
  });

  test('T-174 layers: platform, shared and the UI kit never import a domain or the app', () => {
    for (const bad of [
      plus({ 'src/platform/i18n/x.ts': "import '../../domains/strength/index.ts';" }),
      plus({ 'src/shared/x.ts': "import '../platform/i18n/index.ts';" }),
      plus({ 'src/ui-kit/x.tsx': "import '../domains/strength/index.ts';" }),
      plus({ 'src/domains/strength/ui/x.tsx': "import '../../../app/App.tsx';" }),
    ]) {
      expect(rules(checkBoundaries(bad))).toContain('layer');
    }
  });

  test('T-174 QG-03/QG-23 no utils folder and no unknown domain folder', () => {
    expect(rules(checkBoundaries(plus({ 'src/shared/utils/x.ts': '' })))).toContain('QG-03');
    expect(rules(checkBoundaries(plus({ 'src/domains/commerce/index.ts': '' })))).toContain('QG-23');
  });

  test('T-174 EN-6 a file cycle and a matrix cycle are found', () => {
    const bad = plus({ 'src/shared/a.ts': "import './b.ts';", 'src/shared/b.ts': "import './a.ts';" });
    expect(rules(checkCycles(bad))).toContain('EN-6');
    expect(rules(checkCycles(base, { ...MATRIX, strength: ['coaching'] }))).toContain('EN-6');
  });

  test('T-174 EN-7 a matrix that differs from domains.md, or an edge that is no domain edge, fails', () => {
    expect(rules(checkDocs(domainsDoc, { ...MATRIX, transfer: [] }))).toContain('EN-7');
    expect(rules(checkDocs(domainsDoc, { ...MATRIX, identity: ['food'] }))).toContain('EN-7');
  });

  test('T-174 EN-7 domains.md V1 edges equal the code matrix and each is a domain edge', () => {
    const { v1, domainEdges } = docsMatrix(domainsDoc);
    expect(Object.keys(domainEdges)).toHaveLength(9);
    const sorted = (m: Record<string, readonly string[]>) =>
      Object.fromEntries(Object.entries(m).map(([k, v]) => [k, [...v].sort()]));
    expect(sorted(v1)).toEqual(sorted(MATRIX));
    expect(checkDocs(domainsDoc)).toEqual([]);
  });

  test('T-174 EN-1 the ESLint domain matrix equals the code matrix', () => {
    expect(DOMAIN_MATRIX).toEqual(MATRIX);
  });

  test('T-174 a side-effect import is a statement; the word "import" inside a string is not one', () => {
    expect(specifiers("import './a.css';\nimport '../b.ts'")).toEqual([
      { specifier: './a.css', typeOnly: false },
      { specifier: '../b.ts', typeOnly: false },
    ]);
    expect(specifiers("const k = { 'account.import': 'Importă' };\nconst h = href('/cont/import');")).toEqual([]);
  });

  test('T-174 the real tree has no boundary violation and no import cycle', () => {
    expect(checkBoundaries(tree)).toEqual([]);
    expect(checkCycles(tree)).toEqual([]);
  });
});

describe('T-175 pure model (EN-4)', () => {
  test('T-175 model files fail on React, the UI kit, the backend SDK, device storage or a non-kernel file', () => {
    const cases: SourceTree[] = [
      { 'src/domains/strength/model/a.ts': "import { useState } from 'react';" },
      { 'src/domains/strength/model/a.ts': "import '../../../ui-kit/Button.tsx';" },
      { 'src/domains/strength/model/a.ts': "import { createClient } from '@supabase/supabase-js';" },
      { 'src/domains/strength/model/a.ts': "import Dexie from 'dexie';" },
      { 'src/domains/strength/model/a.ts': "import '../../../platform/i18n/index.ts';" },
      { 'src/domains/coaching/model/a.ts': "import { x } from '../../strength/index.ts';" },
    ];
    for (const files of cases) expect(rules(checkBoundaries(plus(files))), Object.values(files)[0]).toContain('EN-4');
  });

  test('T-175 model files may import kernel files and other domains’ index types', () => {
    const ok = plus({
      'src/domains/coaching/model/a.ts':
        "import type { x } from '../../strength/index.ts';\nimport { ok } from '../../../shared/result.ts';",
    });
    expect(checkBoundaries(ok)).toEqual([]);
  });

  test('T-175 the real tree: every model file is pure', () => {
    expect(checkBoundaries(tree).filter((v) => v.rule === 'EN-4')).toEqual([]);
  });
});
