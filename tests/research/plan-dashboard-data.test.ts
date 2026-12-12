// The plan dashboard's data exporter (docs/research/dashboard/build-data.mjs) reproduces the counts and invariants of
// docs/research/chain-of-thought-guide.md section 4 and 8, and fails loudly on a malformed table.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { beforeAll, describe, expect, test } from 'vitest';

type Plan = {
  meta: { counts: Record<string, number> };
  raw: { id: string; tags: string; line: number | null }[];
  catalogue: { id: string; rawIds: string[] }[];
  entries: { id: string; milestone: string | null; tasks: string[]; hard: string[]; scopeClass: string }[];
  milestones: { id: string; entryIds: string[] }[];
  tasks: { id: string; entry: string | null; story: string; fields: Record<string, string> }[];
  apps: { short: string; identity: { app: string } | null; pricing: { tier: string }[] }[];
  sheet: { entries: { decision: string }[]; tasks: { decision: string }[] };
};

let plan: Plan;
beforeAll(() => {
  const out = mkdtempSync(join(tmpdir(), 'ritm-plan-data-'));
  execFileSync('node', ['docs/research/dashboard/build-data.mjs', out], { encoding: 'utf8' });
  plan = JSON.parse(readFileSync(join(out, 'plan.json'), 'utf8')) as Plan;
});

describe('plan dashboard data (docs/research/dashboard/build-data.mjs)', () => {
  test('P: the counts of the chain-of-thought guide section 4', () => {
    expect(plan.meta.counts).toMatchObject({
      apps: 7,
      raw: 318,
      catalogue: 96,
      entries: 143,
      hardEdges: 175,
      softRelations: 359,
      ed: 15,
      pa: 22,
      milestones: 10,
      tasks: 461,
      risks: 20,
      questions: 65,
      sheetRows: 604,
      orderRows: 88,
    });
  });

  test('P: every raw row sits in exactly one catalogue feature and cites a line', () => {
    const owners = new Map<string, number>();
    for (const c of plan.catalogue) for (const r of c.rawIds) owners.set(r, (owners.get(r) ?? 0) + 1);
    expect(plan.raw.filter((r) => owners.get(r.id) !== 1).map((r) => r.id)).toEqual([]);
    expect(plan.raw.filter((r) => r.line === null)).toEqual([]);
  });

  test('P: every entry is in one milestone, every task serves an entry with a user story', () => {
    const ms = new Map(plan.milestones.flatMap((m) => m.entryIds.map((e) => [e, m.id])));
    expect(plan.entries.filter((e) => e.milestone !== ms.get(e.id)).map((e) => e.id)).toEqual([]);
    expect(plan.entries.filter((e) => e.tasks.length === 0).map((e) => e.id)).toEqual([]);
    expect(plan.tasks.filter((t) => !t.entry || !/^As an? (client|trainer|visitor), I want/.test(t.story))).toEqual([]);
    expect(plan.tasks.filter((t) => Object.keys(t.fields).length !== 8).map((t) => t.id)).toEqual([]);
  });

  test('P: no hard edge points to a later milestone', () => {
    const order = new Map(plan.milestones.map((m, i) => [m.id, i]));
    const late = plan.entries.flatMap((e) =>
      e.hard
        .filter(
          (h) =>
            (order.get(plan.entries.find((x) => x.id === h)?.milestone ?? '') ?? -1) >
            (order.get(e.milestone ?? '') ?? -1),
        )
        .map((h) => `${e.id}<-${h}`),
    );
    expect(late).toEqual([]);
  });

  test('P: escaped pipes inside a cell are kept as text, never cut (review finding)', () => {
    expect(plan.raw.filter((r) => r.tags.endsWith('\\'))).toEqual([]);
    expect(plan.raw.some((r) => r.tags.includes('|'))).toBe(true);
  });

  test('P: apps join their identity and pricing rows by name, the sheet decision cells are empty', () => {
    expect(plan.apps.filter((a) => !a.identity?.app.toLowerCase().startsWith(a.short.toLowerCase()))).toEqual([]);
    expect(
      plan.apps.filter((a) => a.pricing.some((p) => !p.tier.toLowerCase().startsWith(a.short.toLowerCase()))),
    ).toEqual([]);
    expect([...plan.sheet.entries, ...plan.sheet.tasks].filter((r) => r.decision !== '')).toEqual([]);
  });
});
