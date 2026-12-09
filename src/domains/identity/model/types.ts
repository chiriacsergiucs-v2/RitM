// identity types (contracts.md §2.1, F-001). `Session.email` is the address the auth API returns with the session; the
// shell and SCR-002 show it before the profile loads (WP-026 deviation, reported).
import type { Transport } from '../../../shared/errors.ts';
import type { AccountId } from '../../../shared/ids.ts';
import type { Instant } from '../../../shared/time.ts';

export type Profile = { id: AccountId; email: string; displayName: string | null; createdAt: Instant };
/** A wrong code, an expired code and an unknown address are one answer (F-001 E1, TH-003). */
export type SignInError = { kind: 'code_invalid_or_expired' } | { kind: 'rate_limited' } | Transport;
export type Session = { accountId: AccountId; email: string; expiresAt: Instant };
