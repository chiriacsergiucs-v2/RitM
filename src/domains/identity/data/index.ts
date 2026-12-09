// identity data (C-ID-01..C-ID-06). The auth calls go through the backend door (ADR-007, EN-5); the profile is read
// under row-level security (own row only, BR-047) and renamed by one command (C-PL-01). Screens receive this
// interface; the find-it harness passes an in-memory implementation of the same interface (ui-tests.md §2).
import {
  currentSession,
  endSession,
  onSessionChange,
  query,
  requestEmailCode,
  storedSession,
  verifyEmailCode,
  type AuthRefusal,
  type BackendSession,
} from '../../../platform/backend/index.ts';
import { runCommand, type CommandError } from '../../../platform/commands/index.ts';
import { err, ok, type Result } from '../../../shared/result.ts';
import type { Invalid, Transport, Unauthenticated } from '../../../shared/errors.ts';
import type { AccountId, OperationId } from '../../../shared/ids.ts';
import type { Instant } from '../../../shared/time.ts';
import type { Profile, Session, SignInError } from '../model/types.ts';

export interface IdentityData {
  /** C-ID-01. `returnTo` stays in the app's URL (`next`); it is not sent, since the code is typed in the app. */
  requestSignInCode(input: { email: string; returnTo?: string }): Promise<Result<void, SignInError>>;
  /** C-ID-02. The first sign-in creates the account (trigger on the auth user, data-model.md §4.1). */
  verifySignInCode(input: { email: string; code: string }): Promise<Result<Session, SignInError>>;
  /** C-ID-03. The device's session, refreshed silently; offline, the stored session keeps the account (ADR-010). */
  restoreSession(): Promise<Result<Session | null, Transport>>;
  /** C-ID-04. Ends the session on this device; the account's draft stays on the device (F-001 E2). */
  signOut(): Promise<void>;
  /** C-ID-05. */
  getMyProfile(): Promise<Result<Profile, Unauthenticated | Transport>>;
  /** C-ID-06. */
  updateDisplayName(
    input: { displayName: string | null },
    opts: { operationId: OperationId; accountId: AccountId },
  ): Promise<Result<Profile, CommandError<Invalid<'displayName'>>>>;
  /** Calls `notify(null)` when the session ends without a sign-out from this app (expiry, revocation). */
  watchSession(notify: (session: Session | null) => void): () => void;
}

const toSession = (s: BackendSession): Session => ({ accountId: s.accountId, email: s.email, expiresAt: s.expiresAt });

function signInError(e: AuthRefusal | Transport): SignInError {
  return e.kind === 'refused' ? { kind: 'code_invalid_or_expired' } : e;
}

type ProfileRow = { id: string; email: string; display_name: string | null; created_at: string };

export const identityData: IdentityData = {
  async requestSignInCode({ email }) {
    const sent = await requestEmailCode(email);
    return sent.ok ? sent : err(signInError(sent.error));
  },
  async verifySignInCode({ email, code }) {
    const verified = await verifyEmailCode(email, code);
    return verified.ok ? ok(toSession(verified.value)) : err(signInError(verified.error));
  },
  async restoreSession() {
    const restored = await currentSession();
    if (restored.ok) return ok(restored.value ? toSession(restored.value) : null);
    const stored = storedSession();
    return stored ? ok(toSession(stored)) : restored;
  },
  signOut: endSession,
  async getMyProfile() {
    const rows = await query<ProfileRow>('identity_profiles', 'id, email, display_name, created_at');
    if (!rows.ok) {
      const e = rows.error;
      return err(e.kind === 'sql_error' ? { kind: 'unauthenticated' } : e);
    }
    const row = rows.value[0];
    if (!row) return err({ kind: 'unauthenticated' });
    return ok({
      id: row.id as AccountId,
      email: row.email,
      displayName: row.display_name,
      createdAt: row.created_at as Instant,
    });
  },
  updateDisplayName({ displayName }, opts) {
    return runCommand<Profile, Invalid<'displayName'>>(
      'identity_update_display_name',
      { p_display_name: displayName },
      opts,
    );
  },
  watchSession(notify) {
    return onSessionChange((session) => notify(session ? toSession(session) : null));
  },
};
