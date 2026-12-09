// Note, comment and cue text rules (BR-028, BR-030, BR-031): non-empty after trimming; the server checks the same and
// stores the trimmed text. The upper bound waits for OPEN-401, so none is invented here.
import type { Connection } from '../../consent/index.ts';

/** The text to send, or null while it is empty after trimming (the action stays aria-disabled, T-107). */
export function sendableText(raw: string): string | null {
  const trimmed = raw.trim();
  return trimmed === '' ? null : trimmed;
}

/**
 * The audience of a client's comment (D-327, AC-F069-05): the names of the trainers the client shares workouts with
 * now, from the server-confirmed connections (C-CO-07); empty means "only you".
 */
export function commentAudience(connections: ReadonlyArray<Connection>): string[] {
  return connections
    .filter((c) => c.myPosition === 'client' && c.grants.workouts.state === 'shared')
    .map((c) => c.trainerName ?? c.trainerEmail);
}
