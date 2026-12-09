// SCR-020 Workouts (F-018, F-019; screens.md): start or continue the one workout draft, the unconfirmed-draft card, and
// the history of confirmed sessions, newest first. A second start while a draft exists opens SCR-029 (D-315).
import { useEffect, useState, type ReactElement } from 'react';
import { t } from '../../../platform/i18n/index.ts';
import { civilDateAt } from '../../../shared/time.ts';
import { Button, EmptyState, ListRow, LoadingState, StatusTag } from '../../../ui-kit/index.ts';
import type { WorkoutDraft, WorkoutSession } from '../model/index.ts';
import { ResumeOrDiscardDialog } from './dialogs.tsx';
import { Problem, setsText, shortDate, type StrengthContext } from './shared.tsx';
import './strength.css';

const PAGE = 20;

export function WorkoutsScreen({ ctx }: { ctx: StrengthContext }): ReactElement {
  const { data, accountId, nav, now, zone, online } = ctx;
  const [draft, setDraft] = useState<WorkoutDraft | null | 'loading' | 'unreadable'>('loading');
  const [sessions, setSessions] = useState<WorkoutSession[] | 'loading' | 'failed'>('loading');
  const [shown, setShown] = useState(PAGE);
  const [conflict, setConflict] = useState<WorkoutDraft | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const today = civilDateAt(now(), zone);

  useEffect(() => {
    let live = true;
    const loadSessions = () =>
      data.listSessions(null, null).then((r) => live && setSessions(r.ok ? r.value : 'failed'));
    void data.loadDraft(accountId).then(async (r) => {
      if (!live) return;
      const found = r.ok ? r.value : null;
      setDraft(r.ok ? found : 'unreadable');
      // UIAC-SCR020-02 (D-426, BR-019): an unconfirmed finish is retried once at launch with its stored operation id.
      if (found && found.status === 'unconfirmed' && online) {
        const outcome = await data.finishDraft(found, { now: now(), online });
        if (!live) return;
        if (outcome.kind === 'finished' || outcome.kind === 'already_confirmed') {
          setDraft(null);
          await loadSessions();
        }
      }
    });
    void loadSessions();
    return () => {
      live = false;
    };
    // Runs once per screen: a launch retry, not a retry on every connectivity change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, accountId]);

  const start = async () => {
    const started = await data.startDraft({ accountId, now: now(), zone });
    if (started.ok) return nav.go(nav.active);
    if (started.error.kind === 'session_active') return setConflict(started.error.draft);
    setMessage(started.error.kind === 'unreadable' ? t('workouts.draftUnreadable') : t('active.storageUnavailable'));
  };

  const discardOther = async () => {
    if (!conflict) return;
    const done = await data.discardDraft(conflict);
    setConflict(null);
    if (!done.ok) return setMessage(t('active.unconfirmedNoDiscard'));
    setDraft(null);
  };

  const live = typeof draft === 'object' ? draft : null;
  return (
    <section className="strength">
      <h1 tabIndex={-1} className="screen__title">
        {t('workouts.title')}
      </h1>
      {draft === 'loading' ? <LoadingState rows={1} /> : null}
      {draft === 'unreadable' ? <p role="alert">{t('workouts.draftUnreadable')}</p> : null}
      {live && live.status === 'unconfirmed' ? (
        <div className="strength__card">
          <StatusTag tone="warn" text={t('workouts.unconfirmedCard')} />
          <p>{t('workouts.unconfirmedStartBlocked')}</p>
          <a className="btn btn--primary" href={nav.href(nav.active)}>
            <span className="btn__label">{t('journal.resumeWorkout')}</span>
          </a>
        </div>
      ) : live ? (
        <a className="btn btn--primary" href={nav.href(nav.active)}>
          <span className="btn__label">{t('journal.resumeWorkout')}</span>
        </a>
      ) : draft === null ? (
        <Button variant="primary" onPress={() => void start()}>
          {t('journal.startWorkout')}
        </Button>
      ) : null}
      <Problem text={message} />
      <nav className="strength__links">
        {nav.calendar ? (
          <a className="link" href={nav.href(nav.calendar())}>
            {t('workouts.calendar')}
          </a>
        ) : null}
        {nav.exportPath ? (
          <a className="link" href={nav.href(nav.exportPath)}>
            {t('workouts.export')}
          </a>
        ) : null}
      </nav>
      <h2>{t('workouts.history')}</h2>
      {sessions === 'loading' ? <LoadingState rows={3} /> : null}
      {sessions === 'failed' ? <p role="alert">{t('error.generic')}</p> : null}
      {Array.isArray(sessions) && sessions.length === 0 ? <EmptyState text={t('workouts.empty')} /> : null}
      {Array.isArray(sessions) && sessions.length > 0 ? (
        <ul className="strength__list">
          {sessions.slice(0, shown).map((s) => (
            <li key={s.id}>
              <ListRow
                to={nav.href(nav.session(s.id))}
                title={shortDate(s.sessionDate, today)}
                meta={[[...new Set(s.sets.map((x) => x.exerciseName))].join(', '), setsText(s.sets.length)].join(' · ')}
              />
            </li>
          ))}
        </ul>
      ) : null}
      {Array.isArray(sessions) && sessions.length > shown ? (
        <Button variant="secondary" onPress={() => setShown((n) => n + PAGE)}>
          {t('workouts.loadMore')}
        </Button>
      ) : null}
      <ResumeOrDiscardDialog
        open={conflict !== null}
        unconfirmed={conflict?.status === 'unconfirmed'}
        onContinue={() => nav.go(nav.active)}
        onDiscard={() => void discardOther()}
        onClose={() => setConflict(null)}
      />
    </section>
  );
}
