// SCR-002 Account (screens.md; ui-tests.md §3): UIAC-SCR002-01 at 390 and 1280 px; the screen part of T-184 (sign-out
// drops the account and every screen that held server data) and of T-002 (a relaunch restores the device's session
// without a new sign-in), with the in-memory identity `data/` fake. UIAC-SCR002-02 (draft warning) needs the strength
// draft (WP-043) and is listed in docs/gaps.md.
import { screen, waitFor } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import { href } from '../../../src/app/router.tsx';
import { t } from '../../../src/platform/i18n/index.ts';
import type { Instant } from '../../../src/shared/time.ts';
import { fakeIdentity } from '../fakes/identity.ts';
import { CLIENT, expectHeadingOutline, renderApp, WIDTHS } from '../setup.tsx';

const appPath = () => `${window.location.pathname}${window.location.search}`;
const stored = { accountId: CLIENT.id, email: CLIENT.email, expiresAt: '2027-01-07T10:00:00.000Z' as Instant };

describe.each(WIDTHS)('SCR-002 at %i px', (width) => {
  test('UIAC-SCR002-01 a signed-in account finds "Cont: {email}", the import link and the export link', async () => {
    renderApp({ route: '/cont', width, account: CLIENT, data: { identity: fakeIdentity({ stored }) } });
    expect(screen.getByRole('heading', { level: 1, name: t('account.title') })).toBeTruthy();
    expect(await screen.findByText(t('account.signedInAs', { email: CLIENT.email }))).toBeTruthy();
    const links = screen.getByRole('navigation', { name: t('account.title') });
    expect(links).toBeTruthy();
    expect(screen.getByRole('link', { name: t('account.import') }).getAttribute('href')).toBe(href('/cont/import'));
    expect(screen.getByRole('link', { name: t('account.export') }).getAttribute('href')).toBe(href('/cont/export'));
    expect(screen.getByRole('button', { name: t('account.signOut') })).toBeTruthy();
    expectHeadingOutline();
  });

  test('T-184 sign-out ends the session, opens SCR-001 and leaves no account data on screen', async () => {
    const identity = fakeIdentity({ stored });
    const { user } = renderApp({ route: '/cont', width, account: CLIENT, data: { identity } });
    await screen.findByText(t('account.signedInAs', { email: CLIENT.email }));
    await user.click(screen.getByRole('button', { name: t('account.signOut') }));
    expect(await screen.findByRole('heading', { level: 1, name: t('auth.title') })).toBeTruthy();
    expect(identity.calls).toContain('signOut');
    expect(identity.session).toBeNull();
    expect(screen.queryByText(CLIENT.email, { exact: false })).toBeNull();
    expect(screen.queryByRole('navigation')).toBeNull();
    expect(screen.queryByRole('link', { name: t('nav.account') })).toBeNull();
    expect(screen.queryByText(t('auth.expired'))).toBeNull();
    expect(appPath()).toBe('/autentificare');
  });

  test('T-184 sign-out works offline: the device session ends and SCR-001 opens', async () => {
    const online = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    const identity = fakeIdentity({ stored });
    const { user } = renderApp({ route: '/cont', width, account: CLIENT, data: { identity } });
    await user.click(screen.getByRole('button', { name: t('account.signOut') }));
    expect(await screen.findByRole('heading', { level: 1, name: t('auth.title') })).toBeTruthy();
    expect(identity.session).toBeNull();
    online.mockRestore();
  });

  test('T-002 a relaunch restores the device session: /cont opens with no sign-in, and pending commands are resent (D-427)', async () => {
    const identity = fakeIdentity({ stored });
    const resendPending = vi.fn(async () => undefined);
    renderApp({ route: '/cont', width, account: 'restore', data: { identity, resendPending } });
    expect(await screen.findByRole('heading', { level: 1, name: t('account.title') })).toBeTruthy();
    expect(identity.calls[0]).toBe('restoreSession');
    expect(screen.queryByRole('heading', { name: t('auth.title') })).toBeNull();
    expect(resendPending).toHaveBeenCalledWith(CLIENT.id);
  });

  test('T-002 with no session on the device, a relaunch on /cont opens sign-in with next=/cont', async () => {
    renderApp({ route: '/cont', width, account: 'restore', data: { identity: fakeIdentity() } });
    expect(await screen.findByRole('heading', { level: 1, name: t('auth.title') })).toBeTruthy();
    await waitFor(() => expect(appPath()).toBe(`/autentificare?next=${encodeURIComponent('/cont')}`));
  });
});
