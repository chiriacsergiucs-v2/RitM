// Roadmap: the milestone timeline, dependency layers, early decisions and every task; the milestone page; an early
// decision page.
import { useState, type ReactElement } from 'react';
import { useApp, useLocale, useT } from '../ctx.tsx';
import { needsFirst, type Entry, type Milestone, type Task } from '../data.ts';
import { replaceParams, to } from '../router.ts';
import {
  Bar,
  Chip,
  Crumbs,
  Empty,
  Field,
  IdLinks,
  Kicker,
  Kpi,
  Linked,
  Panel,
  Para,
  Table,
  formatNumber,
  useSort,
} from '../components/ui.tsx';
import { ProposalCard } from './Proposals.tsx';

function msDecisions(m: Milestone): string[] {
  return [...new Set([...needsFirst(m.summary[6] ?? ''), ...needsFirst(m.summary[7] ?? '')])];
}

export function Timeline({ current }: { current?: string }): ReactElement {
  const { data } = useApp();
  const t = useT();
  const locale = useLocale();
  const n = (x: number) => formatNumber(locale, x);
  const max = Math.max(...data.plan.milestones.map((m) => m.effort));
  return (
    <ul className="timeline">
      {data.plan.milestones.map((m, i) => {
        const selected = m.entryIds.filter((id) => data.entry.get(id)?.scopeClass === 'selected').length;
        const decisions = msDecisions(m).length;
        return (
          <li key={m.id}>
            <a className="ms" href={to(`/${m.id}`)} aria-current={current === m.id ? 'true' : undefined}>
              <b>{t('stage', { n: i + 1 })}</b>
              <span className="n">{m.name}</span>
              <Bar value={m.effort} max={max} label={`${t('effort')} ${n(m.effort)}`} />
              <span className="s">
                {m.entryIds.length} {t('proposals')} · {data.tasksOf.get(m.id)?.length ?? 0} {t('tasks')}
              </span>
              {selected ? (
                <Chip tone="ok">
                  {selected} {t('scopeSelected')}
                </Chip>
              ) : decisions ? (
                <Chip tone="warn">
                  {decisions} {t('navDecisions').toLowerCase()}
                </Chip>
              ) : (
                <Chip tone="dim">0 {t('scopeSelected')}</Chip>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Roadmap({ params }: { params: URLSearchParams }): ReactElement {
  const { data } = useApp();
  const t = useT();
  const locale = useLocale();
  const n = (x: number) => formatNumber(locale, x);
  const tab = params.get('tab') ?? 'milestones';
  const hl = params.get('pm') ?? '';
  const q = params.get('q') ?? '';
  const tpm = params.get('tpm') ?? '';
  const set = (patch: Record<string, string>) => replaceParams({ tab, pm: hl, q, tpm, ...patch });
  const [limit, setLimit] = useState(50);
  const [sort, onSort] = useSort('id');
  const layers = new Map<number, Entry[]>();
  for (const e of data.plan.entries) {
    const l = e.layer ?? 0;
    layers.set(l, [...(layers.get(l) ?? []), e]);
  }
  const tasks = data.plan.tasks.filter(
    (x) =>
      (!tpm || x.milestone === tpm) &&
      (!q || `${x.id} ${x.title} ${x.story} ${x.entry}`.toLowerCase().includes(q.toLowerCase())),
  );
  const taskCols = [
    {
      key: 'id',
      label: 'Id',
      sort: (r: Task) => r.id,
      render: (r: Task) => (
        <a className="id" href={to(`/${r.id}`)}>
          {r.id}
        </a>
      ),
    },
    {
      key: 'story',
      label: t('story'),
      render: (r: Task) => (
        <a href={to(`/${r.id}`)} style={{ color: 'var(--text)' }}>
          {r.story || r.title}
        </a>
      ),
    },
    {
      key: 'entry',
      label: t('gProposal'),
      sort: (r: Task) => r.entry ?? '',
      render: (r: Task) =>
        r.entry ? (
          <a className="id" href={to(`/${r.entry}`)}>
            {r.entry}
          </a>
        ) : null,
    },
    {
      key: 'ms',
      label: t('milestone'),
      sort: (r: Task) => r.milestone ?? '',
      render: (r: Task) => <span translate="no">{r.milestone}</span>,
    },
    { key: 'effort', label: t('effort'), num: true, sort: (r: Task) => r.effort ?? 0, render: (r: Task) => r.effort },
    {
      key: 'waits',
      label: t('waitsFor'),
      sort: (r: Task) => r.depsPa.length + r.depsPt.length,
      render: (r: Task) => <IdLinks ids={[...r.depsPa, ...r.depsPt]} />,
    },
  ];
  return (
    <div className="story">
      <Crumbs items={[[t('navHome'), '#/'], [t('navRoadmap')]]} />
      <h1>{t('roadTitle', { n: data.plan.milestones.length })}</h1>
      <p className="lead">{t('roadLead')}</p>
      <nav className="actions" aria-label={t('navRoadmap')}>
        {(
          [
            ['milestones', t('tabMilestones')],
            ['layers', t('layers')],
            ['tasks', t('allTasks')],
          ] as const
        ).map(([id, label]) => (
          <a
            key={id}
            aria-current={tab === id ? 'page' : undefined}
            className={tab === id ? 'btn pri' : 'btn'}
            href={to('/drum', { tab: id, pm: hl, q, tpm })}
          >
            {label}
          </a>
        ))}
      </nav>
      {tab === 'milestones' ? (
        <div className="story">
          <Timeline />
          <Panel title={t('earlyTitle')}>
            {data.plan.earlyDecisions.map((d) => (
              <div
                key={d.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '64px 1fr auto',
                  gap: 10,
                  alignItems: 'baseline',
                  fontSize: 13,
                }}
              >
                <a className="id" href={to(`/${d.id}`)}>
                  {d.id}
                </a>
                <a href={to(`/${d.id}`)} style={{ color: 'var(--text-2)' }}>
                  {d.title}
                </a>
                <span className="muted">
                  {d.entries.length} {t('proposals')}
                </span>
              </div>
            ))}
          </Panel>
        </div>
      ) : null}
      {tab === 'layers' ? (
        <Panel title={t('layers')}>
          <p className="muted">{t('layersNote', { hard: n(data.plan.meta.counts.hardEdges ?? 0) })}</p>
          <div className="filters">
            <label>
              {t('highlight')}
              <select value={hl} onChange={(e) => set({ pm: e.target.value })}>
                <option value="">{t('all')}</option>
                {data.plan.milestones.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.id} {m.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {[...layers.keys()]
            .sort((a, b) => a - b)
            .map((l) => (
              <div key={l} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center' }}>
                <span className="kicker" style={{ minWidth: 90 }}>
                  {t('layer').split(' ')[0]} {l} · {layers.get(l)?.length}
                </span>
                {layers.get(l)?.map((e) => (
                  <a
                    key={e.id}
                    className={hl && e.milestone === hl ? 'chip acc' : hl ? 'chip dim' : 'chip'}
                    href={to(`/${e.id}`)}
                    title={`${e.name} · ${e.milestone} · ${t('effort')} ${e.effort}`}
                  >
                    {e.id.slice(3)}
                  </a>
                ))}
              </div>
            ))}
        </Panel>
      ) : null}
      {tab === 'tasks' ? (
        <Panel title={`${t('allTasks')} (${n(tasks.length)})`}>
          <div className="filters">
            <label>
              {t('milestone')}
              <select value={tpm} onChange={(e) => set({ tpm: e.target.value })}>
                <option value="">{t('all')}</option>
                {data.plan.milestones.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.id} {m.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t('search')}
              <input
                type="search"
                name="q"
                placeholder={t('search')}
                value={q}
                autoComplete="off"
                onChange={(e) => set({ q: e.target.value })}
              />
            </label>
          </div>
          <Table
            cols={taskCols}
            rows={tasks}
            sort={sort}
            onSort={onSort}
            rowKey={(r) => r.id}
            limit={limit}
            onMore={() => setLimit(10000)}
            moreLabel={t('showAll', { n: tasks.length })}
          />
        </Panel>
      ) : null}
    </div>
  );
}

function Lines({ text, known }: { text: string; known: (id: string) => boolean }): ReactElement {
  // Bullets wrapped at 120 columns in the source: an item starts at '- ' and continues on the lines after it.
  const items: string[] = [];
  let lead = '';
  for (const raw of text.split('\n')) {
    const l = raw.trim();
    if (!l) continue;
    if (l.startsWith('- ')) items.push(l.slice(2));
    else if (items.length) items[items.length - 1] += ` ${l}`;
    else lead += ` ${l}`;
  }
  return (
    <div className="story" style={{ gap: 8 }}>
      {lead.trim() ? <Para text={lead.trim()} known={known} /> : null}
      {items.length ? (
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.6, color: 'var(--text-2)' }}>
          {items.map((l, i) => (
            <li key={i}>
              <Linked text={l} known={known} />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function MilestoneDetail({ id }: { id: string }): ReactElement {
  const { data } = useApp();
  const t = useT();
  const locale = useLocale();
  const [limit, setLimit] = useState(12);
  const n = (x: number) => formatNumber(locale, x);
  const m = data.milestone.get(id);
  if (!m) return <Empty>{t('notFound')}</Empty>;
  const known = (x: string) => data.byId.has(x);
  const i = data.plan.milestones.indexOf(m);
  const entries = m.entryIds.map((x) => data.entry.get(x)).filter((x): x is Entry => Boolean(x));
  const tasks = data.tasksOf.get(id) ?? [];
  const decisions = msDecisions(m);
  const taskCols = [
    {
      key: 'id',
      label: 'Id',
      render: (r: Task) => (
        <a className="id" href={to(`/${r.id}`)}>
          {r.id}
        </a>
      ),
    },
    {
      key: 'story',
      label: t('story'),
      render: (r: Task) => (
        <a href={to(`/${r.id}`)} style={{ color: 'var(--text)' }}>
          {r.story || r.title}
        </a>
      ),
    },
    {
      key: 'entry',
      label: t('gProposal'),
      render: (r: Task) =>
        r.entry ? (
          <a className="id" href={to(`/${r.entry}`)}>
            {r.entry}
          </a>
        ) : null,
    },
    { key: 'effort', label: t('effort'), num: true, render: (r: Task) => r.effort },
    { key: 'waits', label: t('waitsFor'), render: (r: Task) => <IdLinks ids={[...r.depsPa, ...r.depsPt]} /> },
  ];
  const sec = (k: string) => m.sections[k]?.replace(/^[^:\n]*:\s*/, '') ?? '';
  return (
    <div className="story">
      <Crumbs items={[[t('navHome'), '#/'], [t('navRoadmap'), '#/drum'], [id]]} />
      <Kicker>
        {t('stage', { n: i + 1 })} · <span translate="no">{id}</span>
      </Kicker>
      <h1>{m.name}</h1>
      <Para text={m.sections.intro?.replace(/\n/g, ' ') ?? ''} known={known} />
      <Timeline current={id} />
      <section className="kpis">
        <Kpi value={entries.length} label={t('entries')} href="#proposals" />
        <Kpi
          value={tasks.length}
          label={t('tasks')}
          sub={`${t('effort')} ${n(tasks.reduce((s, x) => s + (x.effort ?? 0), 0))}`}
          href="#tasks"
          tone="plain"
        />
        <Kpi value={n(m.effort)} label={t('effortBand')} sub={t('effortScale')} tone="plain" />
        <Kpi value={decisions.length} label={t('decideBefore')} href="#decide" tone="warn" />
        <Kpi value={m.summary[5] ?? '–'} label={t('layers')} tone="plain" />
      </section>
      <section className="grid2">
        <Panel title={t('whatYouGet')}>
          <Lines text={sec('Exit criteria')} known={known} />
        </Panel>
        <Panel title={t('decideBefore')} id="decide">
          <IdLinks ids={decisions} tone="warn" />
          <Field label={t('prerequisites')}>
            <Lines text={sec('Prerequisites')} known={known} />
          </Field>
          <Field label={t('fScope')}>
            <Linked text={m.summary[8] ?? ''} known={known} />
          </Field>
        </Panel>
      </section>
      <Panel title={t('allProposals')} id="proposals">
        <div className="cards">
          {entries.slice(0, limit).map((e) => (
            <ProposalCard key={e.id} e={e} />
          ))}
        </div>
        {entries.length > limit ? (
          <div className="pager">
            <button type="button" className="btn" onClick={() => setLimit(1000)}>
              {t('showAll', { n: entries.length })}
            </button>
          </div>
        ) : null}
      </Panel>
      <Panel title={t('tasksOfMs', { n: tasks.length })} id="tasks">
        <Table
          cols={taskCols}
          rows={tasks}
          rowKey={(r) => r.id}
          limit={limit * 2}
          onMore={() => setLimit(1000)}
          moreLabel={t('showAll', { n: tasks.length })}
        />
      </Panel>
      <details className="sec panel">
        <summary>{t('technical')}</summary>
        <Field label={t('riskOf')}>
          <Lines text={sec('Risk')} known={known} />
        </Field>
        <Field label={t('stopConditions')}>
          <Lines text={sec('Stop conditions')} known={known} />
        </Field>
        <Field label={t('tests')}>
          <Lines text={sec('Tests')} known={known} />
        </Field>
        <Field label={t('gates')}>
          <Lines text={sec('Quality gates')} known={known} />
        </Field>
      </details>
    </div>
  );
}

export function EarlyDecisionDetail({ id }: { id: string }): ReactElement {
  const { data } = useApp();
  const t = useT();
  const d = data.plan.earlyDecisions.find((x) => x.id === id);
  if (!d) return <Empty>{t('notFound')}</Empty>;
  const known = (x: string) => data.byId.has(x);
  return (
    <div className="story">
      <Crumbs items={[[t('navHome'), '#/'], [t('navRoadmap'), '#/drum'], [id]]} />
      <Kicker>
        <span translate="no">{id}</span> · {t('earlyDecisions')}
      </Kicker>
      <h1>{d.title}</h1>
      <Panel>
        <Lines text={d.text} known={known} />
      </Panel>
      <Panel title={t('entries')}>
        <IdLinks ids={d.entries} />
      </Panel>
    </div>
  );
}
