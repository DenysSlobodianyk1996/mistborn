import { useId } from 'react';
import { getBooks } from '../../content';
import { useLocale, useStrings } from '../../i18n';
import './settings.css';

/** About (ADR-0001): disclaimer, credits, Source editions and translator, and the books the app is based on. */
export function AboutScreen() {
  const t = useStrings();
  const books = getBooks(useLocale());
  const booksId = useId();

  return (
    <section className="screen">
      <header className="screen__header">
        <h1 className="screen__title">{t.aboutTitle}</h1>
      </header>
      <div className="settings about">
        <p className="about__disclaimer">{t.aboutDisclaimer}</p>
        <section>
          <h2>{t.aboutCreditsTitle}</h2>
          <p>{t.aboutAuthor}</p>
          <ul>
            <li>{t.aboutSourceEn}</li>
            <li>{t.aboutSourceUk}</li>
          </ul>
        </section>
        <section>
          <h2 id={booksId}>{t.aboutBooksTitle}</h2>
          <ol aria-labelledby={booksId}>
            {books.map(({ book, title }) => (
              <li key={book}>
                {t.progressBook} {book} · «{title}»
              </li>
            ))}
          </ol>
        </section>
        <p>{t.aboutOwnWords}</p>
      </div>
    </section>
  );
}
