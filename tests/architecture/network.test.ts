// T-176 (EN-5; TH-025, TH-001): fetch, XMLHttpRequest, WebSocket, sendBeacon, EventSource and the backend SDK appear
// only under src/platform/backend, the one network door. Proven first on synthetic violations.
import { describe, expect, test } from 'vitest';
import { checkNetwork } from './rules.ts';
import { readTree } from './source.ts';

describe('T-176 one network door', () => {
  test('T-176 each network API and the SDK outside src/platform/backend is found', () => {
    const tree = {
      'src/app/a.ts': "await fetch('/x');",
      'src/app/b.ts': 'new XMLHttpRequest();',
      'src/app/c.ts': "new WebSocket('wss://x');",
      'src/app/d.ts': "navigator.sendBeacon('/x');",
      'src/app/e.ts': "new EventSource('/x');",
      'src/domains/food/data/f.ts': "import { createClient } from '@supabase/supabase-js';",
    };
    expect(checkNetwork(tree).map((v) => v.detail.split(':')[0])).toEqual([
      'src/app/a.ts',
      'src/app/b.ts',
      'src/app/c.ts',
      'src/app/d.ts',
      'src/app/e.ts',
      "src/domains/food/data/f.ts imports '@supabase/supabase-js'",
    ]);
  });

  test('T-176 the same code inside src/platform/backend passes; comments do not count', () => {
    const tree = {
      'src/platform/backend/client.ts': "import { createClient } from '@supabase/supabase-js';\nawait fetch('/x');",
      'src/app/a.ts': '// fetch is never called here\n/* new WebSocket() */',
    };
    expect(checkNetwork(tree)).toEqual([]);
  });

  test('T-176 the real tree uses no network API outside the door', () => {
    expect(checkNetwork(readTree('src'))).toEqual([]);
  });
});
