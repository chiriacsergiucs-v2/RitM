// SCR-020 Workouts — the import offer (UIAC-SCR020-03; screens.md SCR-020; F-023) at 390 and 1280 px with the
// in-memory strength and transfer fakes: shown with one confirmed session, opens SCR-050, and after "Nu acum" it is
// not shown again on this device. Kept beside the transfer tests so the strength suite stays its track's own.
import { cleanup, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { t } from '../../../src/platform/i18n/index.ts';
import { fakeStrength } from '../fakes/strength.ts';
import { fakeTransfer } from '../fakes/transfer.ts';
import { WIDTHS } from '../setup.tsx';
import { renderStrength, resetStrength } from '../strength/strength-render.tsx';
import { resetTransfer } from './transfer-render.tsx';
import { transferSlot } from '../../../src/app/screens-transfer.tsx';

afterEach(async () => {
  vi.restoreAllMocks();
  await resetStrength();
  await resetTransfer();
});

const withSession = () => {
  const strength = fakeStrength();
  const squat = strength.seedExercise('Genuflexiuni');
  strength.seedSession({ date: '2026-12-07', sets: [{ exercise: squat, load: '60', unit: 'kg', reps: 5 }] });
  return strength;
};

describe.each(WIDTHS)('SCR-020 import offer at %i px', (width) => {
  test('UIAC-SCR020-03 the offer is found with one confirmed session and opens the import wizard', async () => {
    transferSlot.data = fakeTransfer();
    const { user } = renderStrength({ route: '/antrenamente', width, strength: withSession() });
    const offer = await screen.findByRole('link', { name: t('workouts.importOffer') });
    await user.click(offer);
    expect(await screen.findByRole('heading', { level: 1, name: t('import.title') })).toBeTruthy();
    expect(screen.getByText(t('import.step', { n: '1' }))).toBeTruthy();
  });

  test('UIAC-SCR020-03 after "Nu acum" the offer is not shown again on this device', async () => {
    const strength = withSession();
    const { user } = renderStrength({ route: '/antrenamente', width, strength });
    await screen.findByRole('link', { name: t('workouts.importOffer') });
    await user.click(screen.getByRole('button', { name: t('workouts.importDismiss') }));
    expect(screen.queryByRole('link', { name: t('workouts.importOffer') })).toBeNull();
    expect(document.activeElement?.textContent).toBe(t('workouts.history'));
    // A relaunch on the same device: the harness would clear storage for a fresh device, so keep it this once.
    cleanup();
    vi.spyOn(Storage.prototype, 'clear').mockImplementation(() => undefined);
    renderStrength({ route: '/antrenamente', width, strength });
    expect(await screen.findByRole('heading', { level: 2, name: t('workouts.history') })).toBeTruthy();
    expect(await screen.findByText(/Genuflexiuni/)).toBeTruthy();
    expect(screen.queryByRole('link', { name: t('workouts.importOffer') })).toBeNull();
  });

  test('no offer when there is no confirmed session yet', async () => {
    renderStrength({ route: '/antrenamente', width, strength: fakeStrength() });
    expect(await screen.findByText(t('workouts.empty'))).toBeTruthy();
    expect(screen.queryByRole('link', { name: t('workouts.importOffer') })).toBeNull();
  });
});
