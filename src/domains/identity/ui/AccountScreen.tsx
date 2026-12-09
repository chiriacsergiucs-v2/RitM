// SCR-002 Account (screens.md; F-001): who is signed in, the import and export entries of the enabled features, and
// sign-out. The email line comes from getMyProfile (C-ID-05) and falls back to the session's address. Sign-out is the
// shell's: it ends the session on this device and drops the account and every screen holding server data (no journal
// data stays in memory, ADR-011); the device draft is kept (F-001 E2).
import { useEffect, useState, type ReactElement } from 'react';
import { t, type MessageKey } from '../../../platform/i18n/index.ts';
import { Button } from '../../../ui-kit/index.ts';
import type { IdentityData } from '../data/index.ts';
import { AccountPanel } from './AccountPanel.tsx';

export interface AccountScreenProps {
  identity: IdentityData;
  /** The session's address, shown until the profile answers. */
  sessionEmail: string;
  links: ReadonlyArray<{ to: string; labelKey: MessageKey }>;
  /** Ends the session (C-ID-04) and leaves the screen; owned by the shell, which holds the session state. */
  onSignOut(): Promise<void>;
}

export function AccountScreen({ identity, sessionEmail, links, onSignOut }: AccountScreenProps): ReactElement {
  const [email, setEmail] = useState<string | null>(sessionEmail || null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    document.title = `${t('account.title')} · ${t('shell.wordmark')}`;
  }, []);

  useEffect(() => {
    let live = true;
    void identity.getMyProfile().then((profile) => {
      if (!live) return;
      if (profile.ok) {
        setEmail(profile.value.email);
        setFailed(false);
      } else if (profile.error.kind !== 'offline') {
        setFailed(!sessionEmail);
      }
    });
    return () => {
      live = false;
    };
  }, [identity, sessionEmail, attempt]);

  return (
    <div className="screen account">
      <h1 tabIndex={-1} className="screen__title">
        {t('account.title')}
      </h1>
      {failed ? (
        <div className="account__error">
          <p role="alert">{t('error.generic')}</p>
          <Button variant="secondary" onPress={() => setAttempt((n) => n + 1)}>
            {t('action.retry')}
          </Button>
        </div>
      ) : null}
      <AccountPanel email={email} links={links} onSignOut={() => void onSignOut()} />
    </div>
  );
}
