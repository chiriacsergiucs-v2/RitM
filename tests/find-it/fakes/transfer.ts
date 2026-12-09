// In-memory transfer `data/` fake (ui-tests.md §2 rule 1) with the same answers as the SQL functions
// transfer_import_candidates and transfer_import_batch: an operation id answers once and replays its first answer
// (BR-019), already imported fingerprints come back as duplicates, and a fault can drop the next answer.
import type { ImportBatchPayload, ImportSummary, TransferData } from '../../../src/domains/transfer/index.ts';
import type { Exercise } from '../../../src/domains/strength/index.ts';
import type { OperationId, Uuid } from '../../../src/shared/ids.ts';
import { err, ok } from '../../../src/shared/result.ts';
import type { CivilDate } from '../../../src/shared/time.ts';

export type ImportFault = 'offline' | 'unconfirmed' | 'lose_answer' | 'invalid' | null;

export type FakeTransfer = TransferData & {
  exercises: Exercise[];
  importedFingerprints: Set<string>;
  loggedOn: { date: CivilDate; exerciseId: Uuid }[];
  /** The next import call fails this way (`lose_answer`: the server commits, the answer is lost). */
  importFault: ImportFault;
  importCalls: { operationId: OperationId; payload: ImportBatchPayload }[];
  /** When set, the next import call waits for it before answering (the "sending" state). */
  importGate: Promise<void> | null;
  /** The candidate read answers before another import lands (it sees nothing); the server re-check still runs. */
  staleCandidates: boolean;
  /** Sets stored by committed batches (one per operation id). */
  storedSets: number;
  seedExercise(name: string): Exercise;
};

let counter = 0;
const id = (): Uuid => `eeeeeeee-0000-4000-8000-${String(++counter).padStart(12, '0')}` as Uuid;

export function fakeTransfer(): FakeTransfer {
  const answers = new Map<OperationId, ImportSummary>();
  const fake: FakeTransfer = {
    exercises: [],
    importedFingerprints: new Set(),
    loggedOn: [],
    importFault: null,
    importCalls: [],
    importGate: null,
    staleCandidates: false,
    storedSets: 0,
    seedExercise(name) {
      const exercise = { id: id(), name, revision: 1 };
      fake.exercises.push(exercise);
      return exercise;
    },
    listExercises: async () => ok([...fake.exercises]),
    async getImportCandidates({ fingerprints, dates }) {
      if (fake.staleCandidates) return ok({ importedFingerprints: [], loggedOn: [] });
      return ok({
        importedFingerprints: fingerprints.filter((f) => fake.importedFingerprints.has(f)),
        loggedOn: fake.loggedOn.filter((l) => dates.includes(l.date)),
      });
    },
    async importWorkouts(payload, { operationId }) {
      fake.importCalls.push({ operationId, payload });
      const gate = fake.importGate;
      fake.importGate = null;
      if (gate) await gate;
      const fault = fake.importFault;
      fake.importFault = null;
      if (fault === 'offline') return err({ kind: 'offline' });
      if (fault === 'unconfirmed') return err({ kind: 'unconfirmed' });
      if (fault === 'invalid') return err({ kind: 'invalid', field: 'rows', code: 'nothing_to_import' });
      const replay = answers.get(operationId);
      if (replay) return ok(replay);
      // The server re-check: a row already imported is a duplicate, its set is not stored (T-116).
      const duplicates = new Set(
        payload.rows.filter((r) => r.outcome === 'imported' && fake.importedFingerprints.has(r.fingerprint)),
      );
      const duplicateRows = new Set([...duplicates].map((r) => r.rowNumber));
      let imported = 0;
      const sessionIds: Uuid[] = [];
      for (const session of payload.sessions) {
        const kept = session.sets.filter((s) => !duplicateRows.has(s.rowNumber));
        if (kept.length > 0) sessionIds.push(session.id);
        imported += kept.length;
      }
      for (const row of payload.rows)
        if (row.outcome === 'imported' && !duplicateRows.has(row.rowNumber))
          fake.importedFingerprints.add(row.fingerprint);
      fake.storedSets += imported;
      const count = (outcome: string) => payload.rows.filter((r) => r.outcome === outcome).length;
      const summary: ImportSummary = {
        batchId: id(),
        rowCount: payload.rows.length,
        importedCount: imported,
        duplicateCount: count('duplicate') + duplicates.size,
        possibleDuplicateSkippedCount: count('possible_duplicate_skipped'),
        unresolvedCount: count('unresolved_exercise'),
        needsConfirmationCount: count('needs_confirmation'),
        sessionIds,
        unresolvedLabels: [
          ...new Set(payload.rows.flatMap((r) => (r.unresolvedLabel === undefined ? [] : [r.unresolvedLabel]))),
        ],
      };
      answers.set(operationId, summary);
      if (fault === 'lose_answer') return err({ kind: 'unconfirmed' });
      return ok(summary);
    },
  };
  return fake;
}
