// SCR-010 Journal today (RT-05; WP-045, F-017, F-018, F-019): composition only (UI-D02, ADR-011). The food section is
// food's day summary, the workout section strength's start card; each loads and fails on its own. The connection
// banner is a slot that consent fills after an acceptance (CMP-169, WP-058, RV4-018); with F-020 off it stays empty.
// A launch at `/` with a draft opens SCR-021 before this screen (RootRedirect, UI-D23).
import { useEffect, useId, useMemo, type ReactElement, type ReactNode } from 'react';
import { FoodDaySummary } from '../../domains/food/index.ts';
import { WorkoutStartCard } from '../../domains/strength/index.ts';
import { LOCALE, t } from '../../platform/i18n/index.ts';
import { civilDateAt, type CivilDate } from '../../shared/time.ts';
import { useFoodContext } from '../screens-food.tsx';
import { deviceZone, useStrengthContext } from '../screens-strength.tsx';
import { useServices } from '../services.tsx';
import './journal.css';

/** "marți, 8 dec.": today's date under the title, not part of the h1 (RV3-022). */
function dayLine(date: CivilDate): string {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  return new Intl.DateTimeFormat(LOCALE, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'short' }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

function FoodSection(): ReactElement | null {
  const ctx = useFoodContext();
  if (!ctx) return null;
  return <FoodDaySummary {...ctx} addItems={__FEATURE_F_033__ ? ['label', 'energyOnly'] : ['label']} />;
}

function WorkoutSection(): ReactElement | null {
  const ctx = useStrengthContext();
  return ctx ? <WorkoutStartCard ctx={ctx} /> : null;
}

function Section({ heading, children }: { heading: string; children: ReactNode }): ReactElement {
  const id = useId();
  return (
    <section className="journal__section" aria-labelledby={id}>
      <h2 id={id}>{heading}</h2>
      {children}
    </section>
  );
}

export function JournalToday({ banner = null }: { banner?: ReactNode }): ReactElement {
  const { now, data } = useServices();
  const today = useMemo(() => civilDateAt(now(), data.zone ?? deviceZone()), [now, data]);
  useEffect(() => {
    document.title = `${t('journal.title')} · ${t('shell.wordmark')}`;
  }, []);
  return (
    <div className="screen journal">
      <h1 tabIndex={-1} className="screen__title">
        {t('journal.title')}
      </h1>
      <p>{dayLine(today)}</p>
      {banner}
      <div className="journal__panes">
        {__FEATURE_F_017__ ? (
          <Section heading={t('journal.food.heading')}>
            <FoodSection />
          </Section>
        ) : null}
        {__FEATURE_F_018__ ? (
          <Section heading={t('journal.workout.heading')}>
            <WorkoutSection />
          </Section>
        ) : null}
      </div>
    </div>
  );
}
