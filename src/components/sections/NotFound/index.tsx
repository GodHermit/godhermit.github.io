import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Specimen } from '@/components/botanica/Specimen';
import { Cursor } from '@/components/chrome/Cursor';
import { LocaleMenu } from '@/components/chrome/LocaleMenu';
import { Headline } from '@/components/editorial/Headline';
import { Sheet } from '@/components/editorial/Sheet';
import type { LOCALES } from '@/constants/i18n';
import { navigation } from '@/content/profile';
import styles from './NotFound.module.css';

/**
 * The whole page for an address that leads nowhere: one sheet, and the ways back.
 * The language is always passed in, never read from the request: see `not-found.tsx`.
 */
export async function NotFound({
  locale,
}: {
  locale: (typeof LOCALES)[number];
}) {
  const t = await getTranslations({ locale, namespace: 'notFound' });
  const nav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <>
      <header className={styles.header}>
        <Link href={`/${locale}`} className={styles.name}>
          Oleh Proidakov
        </Link>
        <LocaleMenu />
      </header>
      <main>
        <Sheet
          stock="parchment"
          labelledBy="not-found-title"
          className={styles.page}
        >
          <div className={styles.panel}>
            <Specimen
              name="branch-hanging"
              sizes="(min-width: 1024px) 31vw, 46vw"
              className={styles.branch}
              sways
              priority
            />
          </div>

          <div className={styles.text}>
            <p className="label">404</p>
            <Headline
              as="h1"
              id="not-found-title"
              lines={[t('titleA'), t('titleB')]}
              className={styles.title}
            />
            <p className={styles.lead}>{t('lead')}</p>
            <p className={styles.home}>
              <Link href={`/${locale}`} className="ink-link">
                {t('home')}
              </Link>
            </p>
            <nav aria-label={nav('label')}>
              <ul className={styles.links}>
                {/* "About" is the home page itself. */}
                {navigation
                  .filter(({ key }) => key !== 'about')
                  .map(({ key, href }) => (
                    <li key={key}>
                      <Link href={`/${locale}${href}`} className="ink-link">
                        {nav(key)}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </div>
        </Sheet>
      </main>
      <div
        className="bg-noise pointer-events-none fixed inset-0 z-[60] opacity-[0.05]"
        aria-hidden="true"
      />
      <Cursor />
    </>
  );
}
