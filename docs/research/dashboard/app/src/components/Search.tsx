// Global search over every id and name: a combobox with arrow keys, Enter opens the active hit, Escape closes.
import { useId, useState, type ReactElement } from 'react';
import { useApp, useT } from '../ctx.tsx';
import { to } from '../router.ts';

export function Search(): ReactElement {
  const { data } = useApp();
  const t = useT();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();
  const needle = q.trim().toLowerCase();
  const hits = needle ? data.search.filter((h) => h.text.includes(needle)).slice(0, 30) : [];
  const expanded = open && needle !== '';
  const go = (id: string) => {
    window.location.hash = to(`/${id}`);
    setQ('');
    setOpen(false);
  };
  const optionId = (i: number) => `${listId}-${i}`;
  return (
    <div className="search">
      <input
        type="search"
        name="search"
        role="combobox"
        aria-expanded={expanded}
        aria-haspopup="listbox"
        aria-controls={expanded ? listId : undefined}
        aria-activedescendant={expanded && hits[active] ? optionId(active) : undefined}
        aria-autocomplete="list"
        value={q}
        placeholder={t('searchPlaceholder')}
        aria-label={t('searchLabel')}
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => {
          setQ(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && hits.length) {
            e.preventDefault();
            setActive((i) => (i + 1) % hits.length);
            setOpen(true);
          } else if (e.key === 'ArrowUp' && hits.length) {
            e.preventDefault();
            setActive((i) => (i - 1 + hits.length) % hits.length);
          } else if (e.key === 'Enter' && hits[active]) {
            e.preventDefault();
            go(hits[active].id);
          } else if (e.key === 'Escape') setOpen(false);
        }}
      />
      {expanded ? (
        <ul id={listId} role="listbox" aria-label={t('searchLabel')}>
          {hits.length ? (
            hits.map((h, i) => (
              <li
                key={h.id}
                id={optionId(i)}
                role="option"
                aria-selected={i === active}
                className={i === active ? 'active' : undefined}
              >
                <a
                  href={to(`/${h.id}`)}
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => go(h.id)}
                  onMouseEnter={() => setActive(i)}
                >
                  <b translate="no">{h.id}</b>
                  <span>{h.label.length > 110 ? `${h.label.slice(0, 109)}…` : h.label}</span>
                </a>
              </li>
            ))
          ) : (
            <li
              className="muted"
              role="option"
              aria-selected={false}
              aria-disabled="true"
              style={{ padding: '10px 12px' }}
            >
              {t('noMatch')}
            </li>
          )}
        </ul>
      ) : null}
    </div>
  );
}
