// Device store (C-PL-03, C-PL-04; ADR-010, D-419, D-427, D-429): IndexedDB database `ritm`, version 1, with the
// account-keyed stores `workoutDrafts` and `pendingCommands`. A write resolves only after its transaction has
// completed with strict durability, so "Salvat pe acest dispozitiv" is shown only for a record that is on the device
// (T-082). A record that cannot be read is returned as `unreadable` with its raw value and never deleted (ADR-010,
// FB ADR-012 "never delete rows the app cannot read"). Persistent storage is requested on the first write (D-429).
import { err, ok, type Result } from '../../shared/result.ts';
import type { AccountId, OperationId } from '../../shared/ids.ts';
import type { Instant } from '../../shared/time.ts';

export const DB_NAME = 'ritm';
/** Version 1 (WP-025). A new version adds an upgrade step and the T-202 upgrade test (D-715). */
export const DB_VERSION = 1;
export const STORES = { drafts: 'workoutDrafts', pending: 'pendingCommands' } as const;

export type StorageUnavailable = { kind: 'storage_unavailable' };
export type Unreadable = { kind: 'unreadable'; raw: unknown };
export type DeviceStoreError = StorageUnavailable;
export type DraftStoreError = Unreadable | StorageUnavailable;

/** C-PL-04 record (contracts.md §1). */
export type PendingCommand = {
  accountId: AccountId;
  operationId: OperationId;
  name: string;
  input: unknown;
  createdAt: Instant;
};

/** The minimum a stored draft carries: its owning account (the key). The content belongs to `strength`. */
export type StoredDraft = { accountId: AccountId };

const unavailable: StorageUnavailable = { kind: 'storage_unavailable' };
let connection: Promise<IDBDatabase | null> | null = null;
let persistRequested = false;

/** The upgrade steps, one per version; version 1 creates both stores. */
function upgrade(db: IDBDatabase, oldVersion: number): void {
  if (oldVersion < 1) {
    db.createObjectStore(STORES.drafts, { keyPath: 'accountId' });
    const pending = db.createObjectStore(STORES.pending, { keyPath: 'operationId' });
    pending.createIndex('accountId', 'accountId', { unique: false });
  }
}

function open(): Promise<IDBDatabase | null> {
  if (connection) return connection;
  const opening = new Promise<IDBDatabase | null>((resolve) => {
    const factory = globalThis.indexedDB;
    if (!factory) {
      resolve(null);
      return;
    }
    let request: IDBOpenDBRequest;
    try {
      request = factory.open(DB_NAME, DB_VERSION);
    } catch {
      resolve(null);
      return;
    }
    request.onupgradeneeded = (event) => upgrade(request.result, event.oldVersion);
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        connection = null;
      };
      resolve(db);
    };
    request.onerror = () => resolve(null);
    request.onblocked = () => resolve(null);
  }).then((db) => {
    if (!db) connection = null;
    return db;
  });
  connection = opening;
  return opening;
}

/** Closes the connection; the next call opens a new one (a relaunch in tests, a version change in production). */
export async function closeDeviceStore(): Promise<void> {
  const db = await connection;
  db?.close();
  connection = null;
}

function requestPersistence(): void {
  if (persistRequested) return;
  persistRequested = true;
  // D-429: the request costs nothing; whether a browser honours it is not verified (TH-021).
  void globalThis.navigator?.storage?.persist?.().catch(() => false);
}

/** Runs one read-write transaction and resolves after it completed with strict durability. */
async function write(store: string, change: (s: IDBObjectStore) => void): Promise<Result<void, StorageUnavailable>> {
  const db = await open();
  if (!db) return err(unavailable);
  requestPersistence();
  return new Promise((resolve) => {
    let tx: IDBTransaction;
    try {
      tx = db.transaction(store, 'readwrite', { durability: 'strict' });
      change(tx.objectStore(store));
    } catch {
      resolve(err(unavailable));
      return;
    }
    tx.oncomplete = () => resolve(ok(undefined));
    tx.onerror = () => resolve(err(unavailable));
    tx.onabort = () => resolve(err(unavailable));
  });
}

async function read<T>(store: string, get: (s: IDBObjectStore) => IDBRequest): Promise<Result<T, StorageUnavailable>> {
  const db = await open();
  if (!db) return err(unavailable);
  return new Promise((resolve) => {
    try {
      const request = get(db.transaction(store, 'readonly').objectStore(store));
      request.onsuccess = () => resolve(ok(request.result as T));
      request.onerror = () => resolve(err(unavailable));
    } catch {
      resolve(err(unavailable));
    }
  });
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

/** C-PL-03: one draft per account; `put` is a full replace of the account's record. */
export const draftStore = {
  /**
   * The account's draft, `null` when there is none. `parse` is the owner's reader (strength); a record it cannot read
   * comes back as `unreadable` with the raw value, and stays on the device.
   */
  async get<D extends StoredDraft>(
    accountId: AccountId,
    parse: (raw: Record<string, unknown>) => D | null = (raw) => raw as D,
  ): Promise<Result<D | null, DraftStoreError>> {
    const found = await read<unknown>(STORES.drafts, (s) => s.get(accountId));
    if (!found.ok) return found;
    const raw = found.value;
    if (raw === undefined) return ok(null);
    if (!isRecord(raw) || raw.accountId !== accountId) return err({ kind: 'unreadable', raw });
    const draft = parse(raw);
    return draft ? ok(draft) : err({ kind: 'unreadable', raw });
  },
  /** Resolves after the record is durably on the device (T-082). */
  async put<D extends StoredDraft>(draft: D): Promise<Result<D, StorageUnavailable>> {
    const written = await write(STORES.drafts, (s) => s.put(draft));
    return written.ok ? ok(draft) : written;
  },
  /** Explicit discard or a server-confirmed finish only (ADR-010). */
  async remove(accountId: AccountId): Promise<Result<null, StorageUnavailable>> {
    const written = await write(STORES.drafts, (s) => s.delete(accountId));
    return written.ok ? ok(null) : written;
  },
};

const isPending = (value: unknown): value is PendingCommand =>
  isRecord(value) &&
  typeof value.accountId === 'string' &&
  typeof value.operationId === 'string' &&
  typeof value.name === 'string';

/** C-PL-04: commands waiting for a definitive answer, keyed by operation id, listed per account. */
export const pendingCommands = {
  async put(command: PendingCommand): Promise<Result<PendingCommand, StorageUnavailable>> {
    const written = await write(STORES.pending, (s) => s.put(command));
    return written.ok ? ok(command) : written;
  },
  async remove(operationId: OperationId): Promise<Result<null, StorageUnavailable>> {
    const written = await write(STORES.pending, (s) => s.delete(operationId));
    return written.ok ? ok(null) : written;
  },
  /** Oldest first; a record that cannot be read is skipped here and kept on the device. */
  async list(accountId: AccountId): Promise<Result<PendingCommand[], StorageUnavailable>> {
    const found = await read<unknown[]>(STORES.pending, (s) => s.index('accountId').getAll(accountId));
    if (!found.ok) return found;
    return ok(found.value.filter(isPending).sort((a, b) => a.createdAt.localeCompare(b.createdAt)));
  },
};
