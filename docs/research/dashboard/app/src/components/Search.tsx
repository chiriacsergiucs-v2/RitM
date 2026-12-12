// Global search over every id and name; Enter opens the first hit, Escape closes.
import { useId, useState, type ReactElement } from 'react';
import { useApp, useT } from '../ctx.tsx';
import { to } from '../router.ts';

const KIND_PATH = { entry: '', task: '', catalogue: '', milestone: '', adr: '', question: '', risk: '', early: '', raw: '' } as const;

export function Search(): ReactElement {
  const { data } = useApp();
  const t = useT();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const listId = useId();
  const needle = q.trim().toLowerCase();
  const hits = needle ? data.search.filter((h) => h.text.includes(needle)).slice(0, 30) : [];
  const go = (id: string) => {
    window.location.hash = to(`/${id}`);
    setQ('');
    setOpen(false);
  };
  return (
    <div className="search">
      <input
        type="search"
        name="search"
        role="combobox"
        aria-expanded={open && needle !== ''}
        aria-haspopup="listbox"
        aria-controls={open && needle ? listId : undefined}
        aria-autocomplete="list"
        value={q}
        placeholder={t('searchPlaceholder')}
        aria-label={t('searchLabel')}
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && hits[0]) go(hits[0].id);
          if (e.key === 'Escape') setOpen(false);
        }}
      />
      {open && needle ? (
        <ul id={listId} role="listbox" aria-label={t('searchLabel')}>
          {hits.length ? (
            hits.map((h) => (
              <li key={h.id} role="option" aria-selected={false}>
                <a href={to(`/${h.id}${KIND_PATH[h.kind]}`)} onMouseDown={(e) => e.preventDefault()} onClick={() => go(h.id)}>
                  <b translate="no">{h.id}</b>
                  <span>{h.label.length > 110 ? `${h.label.slice(0, 109)}…` : h.label}</span>
                </a>
              </li>
            ))
          ) : (
            <li className="muted" role="option" aria-selected={false} aria-disabled="true" style={{ padding: '10px 12px' }}>
              {t('noMatch')}
            </li>
          )}
        </ul>
      ) : null}
    </div>
  );
}
