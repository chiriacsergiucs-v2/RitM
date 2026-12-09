// SCR-054 Import 5/5 — result (F-023 A1, A2; SM-5 Imported; screens.md). What was imported and what was not, with
// label-then-number copy so no plural agreement is needed (RV3-012, UIAC-SCR054-01). Reached only after the server
// confirmed; a direct visit without a result goes back to SCR-050. Focus moves to the h1 on arrival.
import { useEffect, type ReactElement } from 'react';
import { t } from '../../../platform/i18n/index.ts';
import { WizardPage, type TransferContext } from './shared.tsx';
import { stepReady, useWizard } from './wizard.ts';
import './transfer.css';

export function ResultScreen({ ctx }: { ctx: TransferContext }): ReactElement | null {
  const state = useWizard(ctx.accountId);
  const result = state.result;
  const ready = stepReady(state, 5);
  useEffect(() => {
    if (!ready) ctx.nav.go(ctx.nav.file, { replace: true });
    else document.querySelector<HTMLElement>('main h1')?.focus();
  }, [ready, ctx.nav]);
  if (!ready || !result) return null;

  return (
    <WizardPage step={5} heading={t('import.doneTitle')}>
      <p role="status">
        {t('import.doneSummary', {
          sets: String(result.importedCount),
          sessions: String(result.sessionIds.length),
        })}
      </p>
      <ul className="import__summary">
        <li>{t('import.notImported', { n: String(result.rowCount - result.importedCount) })}</li>
        <li>{t('import.dupSkipped', { n: String(result.duplicateCount) })}</li>
        {result.unresolvedLabels.length > 0 ? (
          <li>{t('import.unlinkedLabels', { labels: result.unresolvedLabels.join(', ') })}</li>
        ) : null}
      </ul>
      <a className="btn btn--primary" href={ctx.nav.href(ctx.nav.workouts)}>
        <span className="btn__label">{t('import.seeWorkouts')}</span>
      </a>
    </WizardPage>
  );
}
