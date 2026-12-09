// T-198 (QG-16; ui-tests.md §5 T-02): no hard-coded colour outside the token block. Every stylesheet under src/ reads
// colours through var(--token); only src/ui-kit/tokens.css holds colour values; no TS/TSX file carries a colour
// literal (inline styles included). The light and dark render of each route is checked by the find-it tests.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';

const TOKENS = 'src/ui-kit/tokens.css';
const COLOUR =
  /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(|(?<![\w-])(?:white|black|red|green|blue|gray|grey|silver|orange|yellow|purple|pink|navy|teal)(?![\w-])/;

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });

/** Lines that carry a raw colour; CSS comments are ignored. */
export function rawColours(source: string, kind: 'css' | 'ts'): string[] {
  const text = kind === 'css' ? source.replace(/\/\*[\s\S]*?\*\//g, '') : source;
  return text
    .split('\n')
    .filter((line) =>
      kind === 'css'
        ? COLOUR.test(line.replace(/var\([^)]*\)/g, ''))
        : /#[0-9a-fA-F]{6}\b|\brgba?\(|\bhsla?\(/.test(line),
    );
}

describe('T-198 no raw colour outside tokens', () => {
  test('T-198 stylesheets outside tokens.css use tokens only', () => {
    const offenders = files('src')
      .filter((f) => f.endsWith('.css') && f.split('\\').join('/') !== TOKENS)
      .flatMap((f) => rawColours(readFileSync(f, 'utf8'), 'css').map((line) => `${f}: ${line.trim()}`));
    expect(offenders).toEqual([]);
  });

  test('T-198 TypeScript and TSX carry no colour literal', () => {
    const offenders = files('src')
      .filter((f) => /\.(ts|tsx)$/.test(f))
      .flatMap((f) => rawColours(readFileSync(f, 'utf8'), 'ts').map((line) => `${f}: ${line.trim()}`));
    expect(offenders).toEqual([]);
  });

  test('T-198 the token block defines every colour token in both themes', () => {
    const css = readFileSync(TOKENS, 'utf8');
    const dark = css.slice(css.indexOf('@media (prefers-color-scheme: dark)'));
    for (const token of [
      'bg',
      'surface',
      'ink',
      'primary',
      'focus',
      'error',
      'warn',
      'ok',
      'info',
      'disabled-ink',
      'backdrop',
    ]) {
      expect(css).toMatch(new RegExp(`--${token}:`));
      expect(dark).toMatch(new RegExp(`--${token}:`));
    }
  });

  test('T-198 negative self-test: a raw colour is detected', () => {
    expect(rawColours('.a { color: #fff; }', 'css')).toHaveLength(1);
    expect(rawColours('.a { background: rgb(0 0 0); }', 'css')).toHaveLength(1);
    expect(rawColours('.a { color: white; }', 'css')).toHaveLength(1);
    expect(rawColours('.a { color: var(--ink); border-color: transparent; }', 'css')).toEqual([]);
    expect(rawColours("<p style={{ color: '#1D5C47' }} />", 'ts')).toHaveLength(1);
  });
});
