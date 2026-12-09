// Journey-level find-it tests (docs/flow-05/ui-tests.md §3 › Journey-level find-it tests; T-194, QG-17; WP-072): each
// journey starts from the bare app at 390 and 1280 px and moves only by what a person finds, by role and visible
// Romanian text: no route is opened in the middle of a journey. Built here: UIJ-01, UIJ-02, UIJ-03, UIJ-05, UIJ-09,
// UIJ-11, UIJ-12. UIJ-04, UIJ-06, UIJ-07, UIJ-08 and UIJ-10 are covered per screen and not yet as journeys (G-084).
import { screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { href } from '../../../src/app/router.tsx';
import type { SaveFile } from '../../../src/domains/strength/index.ts';
import { t } from '../../../src/platform/i18n/index.ts';
import { clientRoute, LABEL, renderTrainer, resetCoaching, trainerWorld } from '../coaching/coaching-render.tsx';
import { signIn } from '../consent/helpers.ts';
import { ALEX, fakeConsent, invitation, TOKEN } from '../fakes/consent.ts';
import { fakeFood } from '../fakes/food.ts';
import { fakeStrength } from '../fakes/strength.ts';
import { CLIENT, expectHeadingOutline, renderApp, WIDTHS } from '../setup.tsx';
import { renderStrength, resetStrength } from '../strength/strength-render.tsx';

const appPath = (): string => `${window.location.pathname}${window.location.search}`;

afterEach(async () => {
  await resetStrength();
  await resetCoaching();
});

describe.each(WIDTHS)('journeys at %i px', (width) => {
  test('UIJ-01 T-194 AC-F001-01 first launch: sign in, then the empty journal offers food and a workout', async () => {
    const { user } = renderApp({ route: '/', width });
    expect(await screen.findByRole('heading', { level: 1, name: t('auth.title') })).toBeTruthy();
    await signIn(user);
    expect(await screen.findByRole('heading', { level: 1, name: t('journal.title') })).toBeTruthy();
    expect(screen.getByRole('button', { name: t('journal.addFood') })).toBeTruthy();
    expect(screen.getByRole('button', { name: t('journal.startWorkout') })).toBeTruthy();
    expect(screen.getByRole('navigation')).toBeTruthy();
    expectHeadingOutline();
  });

  test('UIJ-02 T-194 AC-F020-01 invited first launch: the link, sign-in, tick workouts, accept, the journal', async () => {
    const consent = fakeConsent({ invitations: [invitation()] });
    const { user } = renderApp({ route: `/invitatie#${TOKEN}`, width, account: null, data: { consent } });
    await waitFor(() => expect(appPath()).toBe(`/autentificare?next=${encodeURIComponent('/invitatie')}`));
    expect(window.location.href).not.toContain(TOKEN);
    await signIn(user);
    expect(await screen.findByRole('heading', { level: 1, name: t('inv.title', { trainer: ALEX.name }) })).toBeTruthy();
    await user.click(screen.getByRole('checkbox', { name: t('inv.shareWorkouts') }));
    await user.click(screen.getByRole('button', { name: t('inv.accept') }));
    expect(await screen.findByRole('heading', { level: 1, name: t('journal.title') })).toBeTruthy();
    expect(consent.connections[0]?.grants.workouts.state).toBe('shared');
    expect(consent.connections[0]?.grants.nutrition.state).toBe('not_shared');
  });

  test('UIJ-11 T-194 AC-F020-01 invited by code: "Am un cod de invitație", sign in, type the code, accept', async () => {
    const consent = fakeConsent({ invitations: [invitation()] });
    const { user } = renderApp({ route: '/', width, account: null, data: { consent } });
    await user.click(await screen.findByRole('link', { name: t('conn.haveCode') }));
    await signIn(user);
    expect(await screen.findByRole('heading', { level: 1, name: t('code.title') })).toBeTruthy();
    await user.type(screen.getByLabelText(t('code.label')), 'K7Q4M-ZX2PA');
    await user.click(screen.getByRole('button', { name: t('action.continue') }));
    expect(await screen.findByRole('heading', { level: 1, name: t('inv.title', { trainer: ALEX.name }) })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: t('inv.accept') }));
    expect(await screen.findByRole('heading', { level: 1, name: t('journal.title') })).toBeTruthy();
    expect(consent.connections).toHaveLength(1);
  });

  test('UIJ-03 T-194 AC-F014-01 AC-F017-03 first food value: 60 kcal per 100 g × 150 g shows "90 kcal" and the day total', async () => {
    const food = fakeFood();
    const { user } = renderApp({ route: '/', width, account: CLIENT, data: { food } });
    await user.click(await screen.findByRole('button', { name: t('journal.addFood') }));
    await user.click(await screen.findByRole('link', { name: t('food.add.label') }));
    await user.type(await screen.findByRole('textbox', { name: t('food.form.value') }), '60');
    await user.click(screen.getByRole('radio', { name: t('food.unit.kcal') }));
    await user.click(screen.getByRole('radio', { name: t('food.basis.per100g') }));
    await user.type(screen.getByRole('textbox', { name: t('food.form.portion') }), '150');
    expect(screen.getByRole('status', { name: t('food.form.preview') }).textContent).toBe('90 kcal');
    await user.click(screen.getByRole('button', { name: t('food.form.save') }));
    expect(await screen.findByText(t('food.day.total', { kcal: '90', entries: '1 intrare' }))).toBeTruthy();
    expectHeadingOutline();
  });

  test('UIJ-05 T-194 AC-F018-01 AC-F018-02 daily workout: prefilled "din 7 dec.", reps changed, saved, finished', async () => {
    const strength = fakeStrength();
    const row = strength.seedExercise('Ramat cu haltera');
    strength.seedSession({ date: '2026-12-07', sets: [{ exercise: row, load: '30', unit: 'kg', reps: 8 }] });
    const { user } = renderStrength({ route: '/', width, strength });
    await user.click(await screen.findByRole('link', { name: t('nav.workouts') }));
    await user.click(await screen.findByRole('button', { name: t('journal.startWorkout') }));
    await user.click(await screen.findByRole('button', { name: t('active.addExercise') }));
    const picker = await screen.findByRole('dialog', { name: t('picker.title') });
    await user.type(within(picker).getByRole('textbox', { name: t('picker.search') }), 'Ramat');
    await user.click(within(picker).getByRole('button', { name: 'Ramat cu haltera' }));
    const load = await screen.findByRole('textbox', { name: t('set.load') });
    await waitFor(() => expect((load as HTMLInputElement).value).toBe('30'));
    expect(screen.getByText(t('active.prefillFrom', { date: '7 dec.' }))).toBeTruthy();
    const reps = screen.getByRole('textbox', { name: t('set.reps') });
    await user.clear(reps);
    await user.type(reps, '10');
    await user.click(screen.getByRole('button', { name: t('active.saveSet') }));
    expect(await screen.findByText('30 kg × 10')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: t('active.finish') }));
    expect(
      await screen.findByRole('heading', { level: 1, name: t('session.title', { date: '8 dec. 2026' }) }),
    ).toBeTruthy();
    expect(screen.getByText('30 kg × 10')).toBeTruthy();
  });

  test('UIJ-09 T-194 AC-F060-01 export: Cont → export → the scope text → "Descarcă fișierul"', async () => {
    const strength = fakeStrength();
    const row = strength.seedExercise('Ramat cu bara');
    strength.seedSession({ date: '2026-12-07', sets: [{ exercise: row, load: '30', unit: 'kg', reps: 8 }] });
    const files: Parameters<SaveFile>[0][] = [];
    const { user } = renderStrength({ route: '/', width, strength, save: (file) => files.push(file) });
    await user.click(await screen.findByRole('link', { name: t('nav.account') }));
    await user.click(await screen.findByRole('link', { name: t('account.export') }));
    expect(await screen.findByText(t('export.scope'))).toBeTruthy();
    await user.click(screen.getByRole('button', { name: t('export.download') }));
    await waitFor(() => expect(files).toHaveLength(1));
    expect(files[0]?.text).toContain('Ramat cu bara');
  });

  test('UIJ-12 T-194 F-090 trainer read path: client row → sessions → "Data trecută" → the food day with no total', async () => {
    const world = trainerWorld();
    const { user } = renderTrainer(world, { route: '/', width });
    await user.click(await screen.findByRole('link', { name: t('nav.connections') }));
    await user.click(await screen.findByRole('link', { name: new RegExp(LABEL) }));
    await waitFor(() => expect(appPath()).toBe(href(clientRoute(world))));
    await user.click(await screen.findByRole('link', { name: /8 dec\./ }));
    expect(await screen.findByText(`${t('trainer.previousSession', { date: '7 dec.' })} 30 kg × 8`)).toBeTruthy();
    // SCR-044 has no Back control; the person returns through the navigation and the client row.
    await user.click(screen.getByRole('link', { name: t('nav.connections') }));
    await user.click(await screen.findByRole('link', { name: new RegExp(LABEL) }));
    await user.click(await screen.findByRole('link', { name: t('client.foodToday') }));
    expect(await screen.findByRole('heading', { level: 1, name: t('tfood.title', { label: LABEL }) })).toBeTruthy();
    expect(await screen.findByText('Gustare')).toBeTruthy();
    expect(document.body.textContent ?? '').not.toMatch(/Energie înregistrată|Total|total/);
  });
});
