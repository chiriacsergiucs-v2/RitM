// Device store (WP-025; C-PL-03, C-PL-04; ADR-010, D-419, D-427, D-429) with a fake IndexedDB (M-idb, S2).
// T-082 (BR-021): a draft write resolves only once it is durably on the device, so "Salvat pe acest dispozitiv" never
// precedes the write. T-202 (D-715): passes vacuously with its recorded reason while version 1 is the only version.
// An unreadable record is returned with its raw value and kept.
import { IDBDatabase as FakeIDBDatabase, IDBFactory } from 'fake-indexeddb';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { closeDeviceStore, DB_NAME, DB_VERSION, draftStore, STORES } from '../../../src/platform/device-store/index.ts';
import type { AccountId, OperationId } from '../../../src/shared/ids.ts';
import type { Instant } from '../../../src/shared/time.ts';

const A = 'aaaaaaaa-0000-4000-8000-000000000001' as AccountId;
const B = 'bbbbbbbb-0000-4000-8000-000000000002' as AccountId;
type Draft = { accountId: AccountId; sets: { load: string; unit: 'kg'; reps: number }[] };

/** Reads a record through a separate connection, as a relaunched app would. */
async function readRaw(store: string, key: string): Promise<unknown> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  const value = await new Promise<unknown>((resolve) => {
    const request = db.transaction(store, 'readonly').objectStore(store).get(key);
    request.onsuccess = () => resolve(request.result);
  });
  db.close();
  return value;
}

beforeEach(() => {
  Object.defineProperty(globalThis, 'indexedDB', { configurable: true, value: new IDBFactory() });
});
afterEach(async () => {
  await closeDeviceStore();
  vi.restoreAllMocks();
});

describe('T-082 durable draft writes', () => {
  test('T-082 put resolves only after its transaction completed with strict durability; a relaunch reads it', async () => {
    const order: string[] = [];
    const original = FakeIDBDatabase.prototype.transaction;
    const transaction = vi.spyOn(FakeIDBDatabase.prototype, 'transaction').mockImplementation(function (
      this: IDBDatabase,
      ...args: Parameters<IDBDatabase['transaction']>
    ) {
      const tx = original.apply(this, args);
      if (args[1] === 'readwrite') tx.addEventListener('complete', () => order.push('complete'));
      return tx;
    });
    const draft: Draft = { accountId: A, sets: [{ load: '30', unit: 'kg', reps: 8 }] };
    const written = draftStore.put(draft).then((r) => {
      order.push('resolved');
      return r;
    });
    expect(order).toEqual([]);
    expect(await written).toEqual({ ok: true, value: draft });
    expect(order).toEqual(['complete', 'resolved']);
    const readWrite = transaction.mock.calls.find((call) => call[1] === 'readwrite');
    expect(readWrite?.[2]).toEqual({ durability: 'strict' });
    await closeDeviceStore();
    expect(await readRaw(STORES.drafts, A)).toEqual(draft);
    expect(await draftStore.get<Draft>(A)).toEqual({ ok: true, value: draft });
  });

  test('T-082 each saved set is a full replace of the account record, in order, with its unit (BR-021)', async () => {
    await draftStore.put<Draft>({ accountId: A, sets: [{ load: '30', unit: 'kg', reps: 8 }] });
    await draftStore.put<Draft>({
      accountId: A,
      sets: [
        { load: '30', unit: 'kg', reps: 8 },
        { load: '30', unit: 'kg', reps: 10 },
      ],
    });
    await closeDeviceStore();
    const read = await draftStore.get<Draft>(A);
    expect(read.ok && read.value?.sets.map((s) => `${s.load} ${s.unit} × ${s.reps}`)).toEqual([
      '30 kg × 8',
      '30 kg × 10',
    ]);
  });

  test('T-082 without device storage the write answers storage_unavailable, so nothing claims "saved"', async () => {
    Object.defineProperty(globalThis, 'indexedDB', { configurable: true, value: undefined });
    await closeDeviceStore();
    expect(await draftStore.put<Draft>({ accountId: A, sets: [] })).toEqual({
      ok: false,
      error: { kind: 'storage_unavailable' },
    });
  });

  test('T-082 persistent storage is requested on the first write only (D-429)', async () => {
    const persist = vi.fn(async () => true);
    Object.defineProperty(navigator, 'storage', { configurable: true, value: { persist } });
    vi.resetModules();
    const fresh = await import('../../../src/platform/device-store/index.ts');
    await fresh.draftStore.put<Draft>({ accountId: A, sets: [] });
    await fresh.pendingCommands.put({
      accountId: A,
      operationId: 'cccccccc-0000-4000-8000-000000000003' as OperationId,
      name: 'identity_update_display_name',
      input: {},
      createdAt: '2026-12-08T10:00:00.000Z' as Instant,
    });
    await fresh.closeDeviceStore();
    expect(persist).toHaveBeenCalledTimes(1);
  });
});

describe('C-PL-03 account scoping and unreadable records', () => {
  test('C-PL-03 a draft of another account is not returned (F-019 E2)', async () => {
    await draftStore.put<Draft>({ accountId: A, sets: [] });
    expect(await draftStore.get<Draft>(B)).toEqual({ ok: true, value: null });
  });

  test('C-PL-03 an unreadable record comes back with its raw value and stays on the device', async () => {
    await draftStore.put({ accountId: A, sets: 'not a list' } as unknown as Draft);
    const parse = (raw: Record<string, unknown>) => (Array.isArray(raw.sets) ? (raw as Draft) : null);
    const read = await draftStore.get<Draft>(A, parse);
    expect(read).toEqual({ ok: false, error: { kind: 'unreadable', raw: { accountId: A, sets: 'not a list' } } });
    await closeDeviceStore();
    expect(await readRaw(STORES.drafts, A)).toEqual({ accountId: A, sets: 'not a list' });
  });

  test('C-PL-03 remove deletes only the account record (explicit discard)', async () => {
    await draftStore.put<Draft>({ accountId: A, sets: [] });
    await draftStore.put<Draft>({ accountId: B, sets: [] });
    expect(await draftStore.remove(A)).toEqual({ ok: true, value: null });
    expect(await draftStore.get<Draft>(A)).toEqual({ ok: true, value: null });
    expect((await draftStore.get<Draft>(B)).ok).toBe(true);
  });
});

describe('T-202 device-storage schema upgrade', () => {
  test('T-202 passes vacuously: version 1 is the first device-store version, so no earlier draft exists to upgrade (D-715, RV4-022)', async () => {
    // Recorded reason (D-715): the test is wired now and becomes a real upgrade test with the first version 2. When
    // DB_VERSION changes, this assertion fails until the test writes a version-1 draft and reads it after the upgrade.
    expect(DB_VERSION).toBe(1);
    await draftStore.put<Draft>({ accountId: A, sets: [] });
    const db = await new Promise<IDBDatabase>((resolve) => {
      const request = indexedDB.open(DB_NAME);
      request.onsuccess = () => resolve(request.result);
    });
    expect(db.version).toBe(1);
    expect([...db.objectStoreNames].sort()).toEqual([STORES.pending, STORES.drafts].sort());
    db.close();
  });
});
