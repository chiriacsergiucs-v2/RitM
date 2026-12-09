// SCR-053 Import 4/5 — preview (screens.md; ui-tests.md §3) at 390 and 1280 px with the in-memory transfer fake:
// original cells next to the interpretation (UIAC-SCR053-01, TV-024), an unknown unit needs confirmation
// (UIAC-SCR053-02), a manual set on the same date and exercise is a possible duplicate (UIAC-SCR053-03, T-222 UI
// half), and no cancel or Back while sending or unconfirmed, with one retry on the same operation id (UIAC-SCR053-04,
// RV3-006, T-118 client half).
import { screen, within } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { t } from '../../../src/platform/i18n/index.ts';
import type { CivilDate } from '../../../src/shared/time.ts';
import { fakeTransfer } from '../fakes/transfer.ts';
import { expectHeadingOutline, WIDTHS } from '../setup.tsx';
import { importLabel, renderTransfer, resetTransfer, setOnline, toPreview } from './transfer-render.tsx';

afterEach(async () => {
  setOnline(true);
  await resetTransfer();
});

const rowOf = (cell: string): HTMLElement => {
  const found = screen.getAllByText(cell)[0]?.closest('tr');
  if (!found) throw new Error(`no preview row holds ${cell}`);
  return found;
};

describe.each(WIDTHS)('SCR-053 at %i px', (width) => {
  test('UIAC-SCR053-01 TV-024 day-first shows the original "03/04/2026" and "3 apr. 2026"', async () => {
    const transfer = fakeTransfer();
    transfer.seedExercise('Genuflexiuni');
    const { user } = renderTransfer({ width, transfer });
    await toPreview(user, '03/04/2026;Genuflexiuni;60;kg;5\n', {
      Genuflexiuni: t('import.exSuggested', { name: 'Genuflexiuni' }),
    });
    expectHeadingOutline();
    const row = rowOf('03/04/2026');
    expect(within(row).getByText('3 apr. 2026')).toBeTruthy();
    expect(within(row).getByText(t('import.status.ready'))).toBeTruthy();
    expect(screen.getByText(t('import.counts', { ready: '1', confirm: '0', dup: '0', possible: '0' }))).toBeTruthy();
    expect(screen.getByRole('button', { name: importLabel(1) })).toBeTruthy();
  });

  test('UIAC-SCR053-02 unit "kgs?" from a column needs confirmation and keeps the original cell', async () => {
    const transfer = fakeTransfer();
    transfer.seedExercise('Genuflexiuni');
    const { user } = renderTransfer({ width, transfer });
    await toPreview(user, '03/04/2026;Genuflexiuni;60;kgs?;5\n04/04/2026;Genuflexiuni;62,5;kg;5\n', {
      Genuflexiuni: t('import.exSuggested', { name: 'Genuflexiuni' }),
    });
    const row = rowOf('kgs?');
    expect(within(row).getByText(t('import.status.confirm'))).toBeTruthy();
    expect(screen.getByRole('button', { name: importLabel(1) })).toBeTruthy();
    // The person confirms the row with a unit; it becomes ready and counts.
    await user.click(within(row).getByRole('button', { name: t('import.confirmRow') }));
    const dialog = await screen.findByRole('dialog', { name: t('import.row', { n: '1' }) });
    expect(within(dialog).getByText('kgs?')).toBeTruthy();
    await user.click(within(dialog).getByRole('radio', { name: 'kg' }));
    await user.click(within(dialog).getByRole('button', { name: t('import.confirmRow') }));
    expect(await screen.findByRole('button', { name: importLabel(2) })).toBeTruthy();
  });

  test('UIAC-SCR053-03 T-222 a manual set on the date is "Posibil duplicat" and counts only after "Importă oricum"', async () => {
    const transfer = fakeTransfer();
    const squat = transfer.seedExercise('Genuflexiuni');
    transfer.loggedOn.push({ date: '2026-04-03' as CivilDate, exerciseId: squat.id });
    const { user } = renderTransfer({ width, transfer });
    await toPreview(user, '03/04/2026;Genuflexiuni;60;kg;5\n04/04/2026;Genuflexiuni;62,5;kg;5\n', {
      Genuflexiuni: t('import.exSuggested', { name: 'Genuflexiuni' }),
    });
    const row = rowOf('03/04/2026');
    expect(within(row).getByText(t('import.status.possible'))).toBeTruthy();
    expect(screen.getByRole('button', { name: importLabel(1) })).toBeTruthy();
    await user.click(within(row).getByRole('button', { name: t('import.importAnyway') }));
    expect(await screen.findByRole('button', { name: importLabel(2) })).toBeTruthy();
    await user.click(await screen.findByRole('button', { name: importLabel(2) }));
    expect(await screen.findByRole('heading', { level: 2, name: t('import.doneTitle') })).toBeTruthy();
    const sets = transfer.importCalls[0]?.payload.sessions.flatMap((s) => s.sets) ?? [];
    expect(sets).toHaveLength(2);
    expect(sets.every((s) => s.excludedFromComparison)).toBe(true);
  });

  test('UIAC-SCR053-04 T-118 while sending and after a timeout there is no cancel or Back; the retry reuses the id', async () => {
    const transfer = fakeTransfer();
    transfer.seedExercise('Genuflexiuni');
    const { user } = renderTransfer({ width, transfer });
    await toPreview(user, '03/04/2026;Genuflexiuni;60;kg;5\n', {
      Genuflexiuni: t('import.exSuggested', { name: 'Genuflexiuni' }),
    });
    let release: () => void = () => undefined;
    transfer.importGate = new Promise<void>((resolve) => {
      release = resolve;
    });
    transfer.importFault = 'lose_answer';
    await user.click(await screen.findByRole('button', { name: importLabel(1) }));
    expect(await screen.findByText(t('import.importing'))).toBeTruthy();
    expect(screen.queryByRole('button', { name: t('import.cancel') })).toBeNull();
    expect(screen.queryByRole('link', { name: t('action.back') })).toBeNull();
    expect(screen.queryByRole('button', { name: t('action.back') })).toBeNull();
    release();
    expect(await screen.findByText(t('import.unconfirmed'))).toBeTruthy();
    expect(screen.queryByRole('button', { name: t('import.cancel') })).toBeNull();
    expect(screen.queryByRole('link', { name: t('action.back') })).toBeNull();
    const actions = screen
      .getAllByRole('button')
      .filter((b) => b.closest('dialog') === null && b.closest('table') === null);
    expect(actions.map((b) => b.textContent)).toEqual([t('action.retry')]);
    await user.click(screen.getByRole('button', { name: t('action.retry') }));
    expect(await screen.findByRole('heading', { level: 2, name: t('import.doneTitle') })).toBeTruthy();
    expect(transfer.importCalls).toHaveLength(2);
    expect(transfer.importCalls[1]?.operationId).toBe(transfer.importCalls[0]?.operationId);
    expect(transfer.importCalls[1]?.payload).toEqual(transfer.importCalls[0]?.payload);
    expect(transfer.storedSets).toBe(1);
  });

  test('offline: the preview says it needs a connection and "Importă" stays blocked', async () => {
    const transfer = fakeTransfer();
    transfer.seedExercise('Genuflexiuni');
    const { user } = renderTransfer({ width, transfer });
    setOnline(false);
    window.dispatchEvent(new Event('offline'));
    await toPreview(user, '03/04/2026;Genuflexiuni;60;kg;5\n', {
      Genuflexiuni: t('import.exSuggested', { name: 'Genuflexiuni' }),
    });
    expect(screen.getAllByText(t('import.needsOnline')).length).toBeGreaterThan(0);
    expect(transfer.importCalls).toHaveLength(0);
  });
});
