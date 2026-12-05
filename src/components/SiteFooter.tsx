import { dict, type Locale } from '@/lib/i18n';
import { LanguageSwitch } from './LanguageSwitch';

/**
 * The three things every page has to be able to say for itself: where the text
 * came from, what is and is not collected, and why the tab is called "Arena";
 * then whose it is, that it is under testing, and where to send feedback.
 */
const CONTACT = 'hello@furqanlabs.com';
const LAB = 'https://furqanlabs.com/';

export function SiteFooter({ locale, path }: { locale: Locale; path: string }) {
  const t = dict(locale).footer;

  return (
    <footer className="mt-auto border-t border-night-edge pt-6 pb-2 text-sm text-muted">
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <p className="marginal mb-1.5">{t.textHeading}</p>
          <p>{t.text}</p>
        </div>
        <div>
          <p className="marginal mb-1.5">{t.dataHeading}</p>
          <p>{t.data}</p>
        </div>
        <div>
          <p className="marginal mb-1.5">{t.phoneHeading}</p>
          <p>{t.phone}</p>
        </div>
      </div>
      <p className="mt-6">
        {t.partOf}{' '}
        {/* A new tab, so following it does not end a round; noreferrer, so
            the lab's site is not told which page the reader came from. */}
        <a href={LAB} target="_blank" rel="noopener noreferrer" className="underline">
          {t.lab}
        </a>
      </p>
      <p className="mt-2">
        {t.testing}{' '}
        <a href={`mailto:${CONTACT}`} className="underline" dir="ltr">{CONTACT}</a>
      </p>
      <p className="mt-3">
        <LanguageSwitch locale={locale} path={path} />
      </p>
    </footer>
  );
}
