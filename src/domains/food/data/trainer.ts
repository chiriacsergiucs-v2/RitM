// food read of the trainer view (C-FO-08 getClientFoodDay; WP-036). An invoker function: the row policy of
// food_entries decides each row through private.can_read(nutrition, journal_date) (ADR-009, BR-023), so a day the
// trainer may not read answers empty, like a day with no entry (D-424). Entries only: no total, count or average is
// read or computed for a trainer (BR-025, AC-F090-07).
import { callFunction } from '../../../platform/backend/index.ts';
import type { AccountId } from '../../../shared/ids.ts';
import { err, ok, type Result } from '../../../shared/result.ts';
import type { CivilDate } from '../../../shared/time.ts';
import type { FoodEntry } from '../model/types.ts';
import { toEntry, type EntryRow, type ReadError } from './index.ts';

export interface FoodTrainerReads {
  /** C-FO-08: the client's live entries of one journal date the caller may read now, oldest first. */
  getClientFoodDay(input: { clientId: AccountId; date: CivilDate }): Promise<Result<FoodEntry[], ReadError>>;
}

export const foodTrainerReads: FoodTrainerReads = {
  async getClientFoodDay({ clientId, date }) {
    const outcome = await callFunction('food_get_client_day', { p_client_id: clientId, p_date: date });
    if (outcome.kind === 'answer') return ok((outcome.body as EntryRow[]).map(toEntry));
    if (outcome.kind === 'offline' || outcome.kind === 'unconfirmed') return err({ kind: outcome.kind });
    return err({ kind: 'unauthenticated' });
  },
};
