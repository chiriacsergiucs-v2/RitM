// transfer data (C-TR-04 getImportCandidates, C-TR-06 importWorkouts; F-023). The candidate read is a read-only SQL
// function under row-level security (the caller's own rows; it stores nothing). The import is one command through
// `runCommand` (C-PL-01): the operation id and its payload are recorded on the device before sending, so a retry after
// a lost answer, a reload or a new sign-in resends the same id and the server imports once (BR-019, D-427). The
// exercise list is strength's own read (transfer → strength is a V1 edge). The find-it harness passes an in-memory
// `TransferData`.
import { callFunction } from '../../../platform/backend/index.ts';
import { runCommand, type CommandError, type CommandName } from '../../../platform/commands/index.ts';
import type { Transport, Unauthenticated } from '../../../shared/errors.ts';
import type { AccountId, OperationId } from '../../../shared/ids.ts';
import { err, ok, type Result } from '../../../shared/result.ts';
import { backendServer, type Exercise } from '../../strength/index.ts';
import type { ImportBatchPayload, ImportCandidates, ImportSummary, TransferError } from '../model/index.ts';

export type ReadError = Unauthenticated | Transport;

export interface TransferData {
  /** C-ST-01 with an empty text: every own exercise (SCR-052). */
  listExercises(): Promise<Result<Exercise[], ReadError>>;
  /** C-TR-04: already imported fingerprints and manual sets on the given dates; stores nothing. */
  getImportCandidates(input: { fingerprints: string[]; dates: string[] }): Promise<Result<ImportCandidates, ReadError>>;
  /** C-TR-06: one server operation; a retry passes the same operation id and the same payload. */
  importWorkouts(
    batch: ImportBatchPayload,
    opts: { operationId: OperationId; accountId: AccountId },
  ): Promise<Result<ImportSummary, CommandError<TransferError>>>;
}

const IMPORT: CommandName = 'transfer_import_batch';

export const transferData: TransferData = {
  listExercises: () => backendServer.listExercises(),
  async getImportCandidates({ fingerprints, dates }) {
    const outcome = await callFunction('transfer_import_candidates', { p_fingerprints: fingerprints, p_dates: dates });
    if (outcome.kind === 'answer') return ok(outcome.body as ImportCandidates);
    if (outcome.kind === 'offline' || outcome.kind === 'unconfirmed') return err({ kind: outcome.kind });
    return err({ kind: 'unauthenticated' });
  },
  importWorkouts: (batch, opts) => runCommand<ImportSummary, TransferError>(IMPORT, { p_batch: batch }, opts),
};
