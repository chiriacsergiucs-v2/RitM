// Shared by the trainer views composed in src/app (SCR-042, SCR-044, SCR-045; WP-059, WP-036, WP-055..WP-057): the
// slot of their `data/` implementations and coaching feature switches, and the text helpers they share. `AppData`
// (services.tsx, a shared file) has no strength, coaching or trainer-read entry yet; until it does, tests replace this
// slot with in-memory fakes (as `strengthSlot`).
import { coachingData, type CoachingData } from '../domains/coaching/index.ts';
import type { Connection } from '../domains/consent/index.ts';
import { foodTrainerReads, type FoodTrainerReads } from '../domains/food/index.ts';
import { strengthTrainerReads, type PerformedSet, type StrengthTrainerReads } from '../domains/strength/index.ts';
import { formatCivilDate, formatDecimal, LOCALE, t } from '../platform/i18n/index.ts';
import type { CivilDate, IanaZone } from '../shared/time.ts';
import { isIanaZone } from '../shared/time.ts';

/** Which coaching parts are on; each is also bound to its feature constant (RV2-016, UIAC-SCR042-06). */
export type CoachingSwitches = { notes: boolean; comments: boolean; prep: boolean };

export const coachingSlot: {
  strength: StrengthTrainerReads;
  food: FoodTrainerReads;
  coaching: CoachingData;
  /** Tests switch a part off to prove the view without it (F-090 without coaching). */
  switches: CoachingSwitches;
} = {
  strength: strengthTrainerReads,
  food: foodTrainerReads,
  coaching: coachingData,
  switches: { notes: true, comments: true, prep: true },
};

export const coachingSwitches = (): CoachingSwitches => ({
  notes: __FEATURE_F_022__ && coachingSlot.switches.notes,
  comments: __FEATURE_F_069__ && coachingSlot.switches.comments,
  prep: __FEATURE_F_068__ && coachingSlot.switches.prep,
});

export function deviceZone(): IanaZone {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return (isIanaZone(zone) ? zone : 'UTC') as IanaZone;
}

/** The trainer's private label for the client (D-318), else her name, else her account email. */
export const clientLabel = (c: Connection): string => c.clientLabel ?? c.clientName ?? c.clientEmail;

/** "7 dec." without the year when the date is in the current year (as SCR-020). */
export function dayText(date: CivilDate, today: CivilDate): string {
  if (date.slice(0, 4) !== today.slice(0, 4)) return formatCivilDate(date, 'short');
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  return new Intl.DateTimeFormat(LOCALE, { timeZone: 'UTC', day: 'numeric', month: 'short' }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

/** "30 kg × 8": the stored value and unit, never converted (BR-015). */
export const setText = (s: Pick<PerformedSet, 'loadValue' | 'loadUnit' | 'reps'>): string =>
  t('set.summary', { load: formatDecimal(s.loadValue), unit: s.loadUnit, reps: String(s.reps) });
