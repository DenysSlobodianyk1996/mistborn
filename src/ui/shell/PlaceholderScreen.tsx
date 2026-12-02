import { useStrings, type Strings } from '../../i18n';

/** Stand-in for a screen a later ticket builds (Glossary #13, Settings #10). */
export function PlaceholderScreen({ title }: { title: keyof Strings }) {
  const t = useStrings();
  return (
    <section className="screen">
      <header className="screen__header">
        <h1 className="screen__title">{t[title]}</h1>
      </header>
      <p className="screen__note">{t.comingSoon}</p>
    </section>
  );
}
