// Proves the jsdom project (S2) runs and the entry mounts into #root (WP-011 placeholder; WP-022 replaces the shell).
import { act } from 'react';
import { expect, test } from 'vitest';

test('the entry mounts an empty main landmark into #root', async () => {
  const root = document.createElement('div');
  root.id = 'root';
  document.body.append(root);
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

  await act(async () => {
    await import('../../src/main.tsx');
  });

  expect(root.children).toHaveLength(1);
  expect(root.firstElementChild?.tagName).toBe('MAIN');
});
