// T-197 (QG-16; ui-tests.md §5 T-01): every contrast pair of design-system.md §1 is recomputed from the token source
// (src/ui-kit/tokens.css) with the WCAG 2.x relative-luminance formula and must meet its minimum, in light and dark.
// The documented hex values must equal the token source, so the table and the code cannot drift.
import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';

type Theme = 'light' | 'dark';

export function tokenValues(css: string): Record<Theme, Record<string, string>> {
  const darkStart = css.indexOf('@media (prefers-color-scheme: dark)');
  const read = (block: string) =>
    Object.fromEntries(
      [...block.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)].map((m) => [m[1], (m[2] ?? '').toUpperCase()]),
    );
  const light = read(css.slice(0, darkStart));
  return { light, dark: { ...light, ...read(css.slice(darkStart, css.indexOf('@media', darkStart + 10))) } };
}

const channel = (v: number) => {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex: string) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
};
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

/** Doc names are camelCase (`onPrimarySoft`); tokens are kebab-case (`--on-primary-soft`). */
const tokenName = (doc: string) => doc.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase();

type Row = {
  theme: Theme;
  fg: string;
  fgHex: string;
  bg: string;
  bgHex: string;
  use: string;
  ratio: number;
  min: number;
};

export function contrastRows(doc: string): Row[] {
  const section = doc.slice(doc.indexOf('### Contrast ratios'), doc.indexOf('## 2. Typography'));
  return [
    ...section.matchAll(
      /^\| (light|dark) \| `(\w+)` (#[0-9A-Fa-f]{6}) \| `(\w+)` (#[0-9A-Fa-f]{6}) \| ([^|]+) \| ([\d.]+):1 \| ([\d.]+):1 \|/gm,
    ),
  ].map((m) => ({
    theme: m[1] as Theme,
    fg: tokenName(m[2] ?? ''),
    fgHex: (m[3] ?? '').toUpperCase(),
    bg: tokenName(m[4] ?? ''),
    bgHex: (m[5] ?? '').toUpperCase(),
    use: (m[6] ?? '').trim(),
    ratio: Number(m[7]),
    min: Number(m[8]),
  }));
}

const tokens = tokenValues(readFileSync('src/ui-kit/tokens.css', 'utf8'));
const rows = contrastRows(readFileSync('docs/flow-05/design-system.md', 'utf8'));

describe('T-197 token contrast, light and dark', () => {
  test('T-197 the design-system table has its 54 rows, 27 per theme', () => {
    expect(rows).toHaveLength(54);
    expect(rows.filter((r) => r.theme === 'light')).toHaveLength(27);
  });

  test.each(rows.map((r) => [`${r.theme} ${r.fg} on ${r.bg} (${r.use})`, r] as const))('T-197 %s', (_name, row) => {
    expect(tokens[row.theme][row.fg], `--${row.fg} (${row.theme}) in tokens.css`).toBe(row.fgHex);
    expect(tokens[row.theme][row.bg], `--${row.bg} (${row.theme}) in tokens.css`).toBe(row.bgHex);
    const ratio = contrast(row.fgHex, row.bgHex);
    expect(ratio).toBeGreaterThanOrEqual(row.min);
    expect(ratio.toFixed(2)).toBe(row.ratio.toFixed(2));
  });

  test('T-197 text pairs need 4.5:1 and non-text pairs 3:1 (WCAG 1.4.3, 1.4.11)', () => {
    for (const row of rows) {
      const nonText = /non-text|disabled/.test(row.use);
      expect(row.min, row.use).toBe(nonText ? 3 : 4.5);
    }
  });

  test('T-197 negative self-test: a failing pair is detected', () => {
    expect(contrast('#777777', '#FFFFFF')).toBeLessThan(4.5);
    expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
  });
});
