import { useEffect } from 'react';
import { useLocale } from '../i18n';
import { manifestFile } from './manifest';

/**
 * Points the page's install manifest at the current Locale's, so an install
 * takes the reader's language. Reuses the <link> the build injected.
 */
export function ManifestLink() {
  const locale = useLocale();
  useEffect(() => {
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'manifest';
      document.head.append(link);
    }
    link.setAttribute('href', manifestFile(locale));
  }, [locale]);
  return null;
}
