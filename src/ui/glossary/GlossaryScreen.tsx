import { useEffect, useId, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { getGlossary, getGlossaryEntry, type GlossaryEntry, type GlossaryGroup } from '../../content';
import { GROUPINGS, type Grouping } from '../../domain/wheel';
import { useLocale, useStrings, type Strings } from '../../i18n';
import { useSpoilers } from '../../settings';
import { InlineVeil } from '../spoilers/Veil';
import './glossary.css';

const GROUPING_LABELS: Record<Grouping, keyof Strings> = {
  category: 'groupingCategory',
  book: 'groupingBook',
  letter: 'groupingLetter',
};

const anchorId = (id: string) => `glossary-${id}`;

/**
 * The Glossary screen (design: Glossary.dc.html): instant search, three
 * Groupings, collapsible groups with counts. Entries beyond the Reading
 * progress show as "hidden · book N" and are revealed with a tap. Deep link
 * `/glossary/:id` marks that entry, opens its group and scrolls to it.
 */
export function GlossaryScreen() {
  const { id } = useParams();
  const locale = useLocale();
  const t = useStrings();
  const { readingProgress, revealed } = useSpoilers();
  const [grouping, setGrouping] = useState<Grouping>('category');
  const [query, setQuery] = useState('');
  const [closed, setClosed] = useState<ReadonlySet<string>>(new Set());
  // Following a link to another entry clears the search, so the entry is in the list.
  const [linkedId, setLinkedId] = useState(id);
  if (linkedId !== id) {
    setLinkedId(id);
    setQuery('');
    setClosed(new Set());
  }

  useEffect(() => {
    if (id) document.getElementById(anchorId(id))?.scrollIntoView?.({ block: 'center' });
  }, [id]);

  if (id !== undefined && !getGlossaryEntry(id, locale)) return <Navigate to="/glossary" replace />;

  const { groups } = getGlossary(locale, readingProgress, revealed, { grouping, query });
  const toggle = (key: string) =>
    setClosed((prev) => {
      const next = new Set(prev);
      if (!next.delete(key)) next.add(key);
      return next;
    });

  return (
    <section className="screen glossary">
      <header className="glossary__header">
        <h1 className="screen__title">{t.navGlossary}</h1>
        <label className="glossary__search">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="glossary__search-icon">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16 L20 20" />
          </svg>
          <span className="visually-hidden">{t.glossarySearchLabel}</span>
          <input
            type="search"
            className="glossary__input"
            placeholder={t.glossarySearchPlaceholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setClosed(new Set());
            }}
          />
        </label>
        <div role="group" aria-label={t.groupingLabel} className="glossary__groupings">
          {GROUPINGS.map((g) => (
            <button
              key={g}
              type="button"
              className="glossary__grouping"
              aria-pressed={g === grouping}
              onClick={() => {
                setGrouping(g);
                setClosed(new Set());
              }}
            >
              {t[GROUPING_LABELS[g]]}
            </button>
          ))}
        </div>
      </header>

      <div className="glossary__groups">
        {groups.map((group) => (
          <Group
            key={group.key}
            group={group}
            currentId={id}
            open={!closed.has(group.key)}
            onToggle={() => toggle(group.key)}
          />
        ))}
        {groups.length === 0 && <p className="glossary__empty">{t.glossaryEmpty}</p>}
      </div>
    </section>
  );
}

function Group({
  group,
  currentId,
  open,
  onToggle,
}: {
  group: GlossaryGroup;
  currentId: string | undefined;
  open: boolean;
  onToggle: () => void;
}) {
  const listId = useId();
  return (
    <section className="glossary-group" aria-label={group.title} data-category={group.category ?? undefined}>
      <button type="button" className="glossary-group__toggle" aria-expanded={open} aria-controls={listId} onClick={onToggle}>
        <span className="glossary-group__title">
          <span className="glossary-group__dot" aria-hidden="true" />
          {group.title}
        </span>
        <span className="glossary-group__count">
          {group.entries.length}
          <svg viewBox="0 0 24 24" aria-hidden="true" className="glossary-group__chevron">
            <path d="M6 9 L12 15 L18 9" />
          </svg>
        </span>
      </button>
      {open && (
        <ul id={listId} className="glossary-group__list">
          {group.entries.map((e) => (
            <li key={e.id} id={anchorId(e.id)} className="glossary-group__item" data-current={e.id === currentId || undefined}>
              {e.veiled ? <VeiledEntry entry={e} /> : <Entry entry={e} current={e.id === currentId} />}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function VeiledEntry({ entry }: { entry: GlossaryEntry }) {
  const t = useStrings();
  const { reveal } = useSpoilers();
  return (
    <button type="button" className="glossary-veil" onClick={() => entry.hidden && reveal(entry.hidden.key)}>
      <span>
        {t.hiddenTitle} · {t.bookShort} {entry.firstBook}
      </span>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="glossary-veil__icon">
        <path d="M3 12c3-5 15-5 18 0M5 16c3-3 11-3 14 0M8 8c2-1 6-1 8 0" />
      </svg>
    </button>
  );
}

function Entry({ entry: e, current }: { entry: GlossaryEntry; current: boolean }) {
  const t = useStrings();
  return (
    <article className="glossary-entry" aria-label={e.title ?? undefined} aria-current={current || undefined}>
      <p className="glossary-entry__head">
        <span className="glossary-entry__title">{e.title}</span>
        <span className="glossary-entry__book">
          {t.bookBadge} {e.firstBook}
        </span>
      </p>
      <p className="glossary-entry__definition">{e.definition}</p>
      {e.aliases.length > 0 && (
        <p className="glossary-entry__meta">
          {t.glossaryAliases}{' '}
          {e.aliases.map((a, n) => (
            <span key={n}>
              {n > 0 && ', '}
              {a.hidden ? <InlineVeil hidden={a.hidden} /> : <span className="glossary-entry__alias">{a.text}</span>}
            </span>
          ))}
        </p>
      )}
      {e.seeAlso.length > 0 && (
        <p className="glossary-entry__meta">
          {t.glossarySeeAlso}{' '}
          {e.seeAlso.map((s, n) => (
            <span key={s.id}>
              {n > 0 && ', '}
              <Link to={`/glossary/${s.id}`} className={s.hidden ? 'glossary-entry__link glossary-entry__link--veiled' : 'glossary-entry__link'}>
                {s.hidden ? `${t.hiddenTitle} · ${t.bookShort} ${s.hidden.firstBook}` : s.title}
              </Link>
            </span>
          ))}
        </p>
      )}
      {e.metalId && (
        <Link to={`/metal/${e.metalId}`} className="glossary-entry__wheel">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="glossary-entry__wheel-icon">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v5M12 16v5M3 12h5M16 12h5" />
          </svg>
          {t.glossaryOnWheel}
        </Link>
      )}
    </article>
  );
}
