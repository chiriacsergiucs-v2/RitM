// Renders the bare app with the in-memory strength fake in the strength data slot (AppData has no strength entry yet:
// FLOW 12 report). The zone is fixed to Europe/Bucharest (D-334 vectors).
import { cleanup } from '@testing-library/react';
import { strengthSlot } from '../../../src/app/screens-strength.tsx';
import { strengthData, type SaveFile } from '../../../src/domains/strength/index.ts';
import type { IanaZone } from '../../../src/shared/time.ts';
import type { FakeStrength } from '../fakes/strength.ts';
import { CLIENT, renderApp, type RenderAppOptions } from '../setup.tsx';

export function renderStrength(options: RenderAppOptions & { strength: FakeStrength; save?: SaveFile }) {
  strengthSlot.data = options.strength;
  strengthSlot.zone = 'Europe/Bucharest' as IanaZone;
  strengthSlot.save = options.save ?? null;
  return renderApp({ account: CLIENT, ...options });
}

/** Unmounts, lets a closing dialog's history step land (it would otherwise move the next test's route), then resets. */
export async function resetStrength(): Promise<void> {
  cleanup();
  await new Promise((resolve) => setTimeout(resolve, 30));
  strengthSlot.data = strengthData;
  strengthSlot.zone = null;
  strengthSlot.save = null;
}

export function setOnline(online: boolean): void {
  Object.defineProperty(window.navigator, 'onLine', { configurable: true, get: () => online });
}

export const appPath = (): string => `${window.location.pathname}${window.location.search}`;
