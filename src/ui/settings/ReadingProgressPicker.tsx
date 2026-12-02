import { getBooks } from '../../content';
import type { Book } from '../../domain/wheel';
import { useLocale, useStrings } from '../../i18n';
import './settings.css';

/** "How many books have you read?" 1 / 2 / all 3 (design: Welcome.dc.html). Used on Welcome and in Settings. */
export function ReadingProgressPicker({ value, onChange }: { value: Book; onChange: (book: Book) => void }) {
  const t = useStrings();
  const books = getBooks(useLocale());
  const titles = { 1: t.progressOne, 2: t.progressTwo, 3: t.progressThree } satisfies Record<Book, string>;

  return (
    <fieldset className="progress-picker">
      <legend className="progress-picker__legend">{t.progressQuestion}</legend>
      {books.map(({ book, title }) => (
        <button
          key={book}
          type="button"
          className="progress-picker__option"
          aria-pressed={book === value}
          onClick={() => onChange(book)}
        >
          <span className="progress-picker__text">
            <span className="progress-picker__title">{titles[book]}</span>
            <span className="progress-picker__sub">
              {book > 1 && '+ '}
              {t.progressBook} {book} · «{title}»
            </span>
          </span>
          <span className="progress-picker__dot" aria-hidden="true" />
        </button>
      ))}
    </fieldset>
  );
}
