// Concurrent finishes of one workout on the local stack (WP-041; test-matrix.md S3; G-034). pgTAP runs on one
// connection, so strength_finish.sql proves the sequential retry and `already_confirmed` only; here the calls are sent
// at the same time as separate HTTP requests, which the REST server runs on separate database connections.
// T-023 (AC-F004-02, BR-019, TH-013): overlapping calls with the same operation id create one session.
// D-426: overlapping calls with two operation ids for one session id still create one session, and a retry of the
// losing operation answers `already_confirmed`, so the device can clear its draft.
// Runs only with `pnpm test:integration` after `supabase start` (CI S3). Synthetic accounts only (FX-01, FX-04).
import { randomUUID } from 'node:crypto';
import { beforeAll, describe, expect, test } from 'vitest';
import { call, exercise, newAccount, rows, sessionPayload, stackConfigured, type Account } from './stack.ts';

const PARALLEL = 4;
let client: Account;
let exerciseId = '';

beforeAll(async () => {
  expect(stackConfigured(), 'VITE_BACKEND_URL and VITE_BACKEND_PUBLISHABLE_KEY from supabase status').toBe(true);
  client = await newAccount('t023');
  exerciseId = await exercise(client, 'Ramat cu haltera');
});

describe('two connections finish one workout at the same time', () => {
  test('T-023 overlapping finishes with the same operation id create one session and answer alike', async () => {
    const operationId = randomUUID();
    const session = sessionPayload(exerciseId, '2026-12-08', 3);
    const answers = await Promise.all(
      Array.from({ length: PARALLEL }, () =>
        call(client, 'strength_finish_session', { p_operation_id: operationId, p_session: session }),
      ),
    );
    const first = answers[0];
    expect(first).toMatchObject({ ok: true, value: { sessionId: session.id, revision: 1, setCount: 3 } });
    for (const answer of answers) expect(answer).toEqual(first);

    expect(await rows(client, 'strength_sessions', 'id', { id: session.id })).toHaveLength(1);
    expect(await rows(client, 'strength_sets', 'id', { session_id: session.id })).toHaveLength(3);
    expect(await rows(client, 'strength_sessions', 'id', { session_date: '2026-12-08' })).toHaveLength(1);
  });

  test('D-426 overlapping finishes of one session under two operation ids create one session', async () => {
    const session = sessionPayload(exerciseId, '2026-12-09', 2);
    const operations = [randomUUID(), randomUUID()];
    const settled = await Promise.all(
      operations.map(async (operationId) => {
        const { data, error } = await client.db.rpc('strength_finish_session', {
          p_operation_id: operationId,
          p_session: session,
        });
        return error ? { raised: error.code } : (data as { ok: boolean; error?: { kind: string } });
      }),
    );
    // Exactly one operation creates the session. The other either saw it (`already_confirmed`) or, when it overlapped,
    // was stopped by the session's primary key (23505), which rolled back its receipt and stored nothing.
    expect(settled.filter((a) => 'ok' in a && a.ok)).toHaveLength(1);
    for (const answer of settled) {
      if ('ok' in answer && answer.ok) continue;
      const raised = 'raised' in answer && answer.raised === '23505';
      const seen = 'ok' in answer && answer.error?.kind === 'already_confirmed';
      expect(raised || seen, `losing answer ${JSON.stringify(answer)}`).toBe(true);
    }
    expect(await rows(client, 'strength_sessions', 'id', { id: session.id })).toHaveLength(1);
    expect(await rows(client, 'strength_sets', 'id', { session_id: session.id })).toHaveLength(2);

    // The device retries the losing operation with its stored id (BR-019): the answer is `already_confirmed` with
    // the session id, and still no second session exists.
    const loser = operations[settled.findIndex((a) => !('ok' in a && a.ok))];
    const retry = await call(client, 'strength_finish_session', { p_operation_id: loser, p_session: session });
    expect(retry).toEqual({ ok: false, error: { kind: 'already_confirmed', sessionId: session.id, revision: 1 } });
    expect(await rows(client, 'strength_sessions', 'id', { session_date: '2026-12-09' })).toHaveLength(1);
  });
});
