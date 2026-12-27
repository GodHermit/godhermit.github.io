import { clsx } from 'clsx';
import { useLocale, useTranslations } from 'next-intl';
import { Specimen } from '@/components/botanica/Specimen';
import { Headline } from '@/components/editorial/Headline';
import { Arrow, Star } from '@/components/editorial/Marks';
import { Sheet } from '@/components/editorial/Sheet';
import { stack } from '@/content/craft';
import styles from './Hero.module.css';
import { InkOpening } from './InkOpening';
import { Phrase } from './Phrase';

export function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale();

  return (
    // The anchor sits on the wrapper: the sheet itself is sticky, and a link to a
    // stuck element would scroll to wherever it happens to be stuck.
    <div id="about" className={styles.stage}>
      <Sheet stock="parchment" labelledBy="about-title" className={styles.hero}>
        {/* Printed colour blocks and construction lines */}
        <div className={styles.ground} aria-hidden="true">
          <div className={clsx(styles.block, styles.blockFoot)} />
          <svg
            className={styles.compass}
            viewBox="0 0 800 800"
            data-depth="0.16"
          >
            <circle cx="400" cy="400" r="399" pathLength="1" />
            <path d="M400 0v64" />
          </svg>
        </div>

        <div className={styles.opening}>
          <Headline
            as="h1"
            id="about-title"
            lines={[t('titleA'), t('titleB')]}
            className={clsx(styles.title, styles[`title_${locale}`])}
          />
          <Star className={styles.titleStar} />
          <p className={styles.lead} data-ink>
            {t('lead')}
          </p>
          <span className={styles.leadRule} aria-hidden="true" />
        </div>

        <div className={styles.art}>
          <div
            className={clsx(styles.block, styles.blockRed)}
            data-depth="0.1"
          />
          <Specimen
            name="rose-velvet"
            sizes="(min-width: 1024px) 34vw, 78vw"
            className={styles.rose}
            depth={0.06}
            drift={-8}
            sways
            alt={t('roseAlt')}
            priority
          />
        </div>

        <div className={styles.introduction}>
          <div className={styles.bio}>
            <p data-ink>{t('bioA')}</p>
            <p data-ink>{t('bioB')}</p>
          </div>
          <div className={styles.rule} aria-hidden="true">
            <Star />
          </div>
          <div>
            <h2 className={styles.stackTitle} data-ink>
              {t('stack')}
            </h2>
            <ul className={styles.list} data-ink>
              {stack.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className={styles.statement}>
          <Star className={styles.statementStar} />
          <Phrase phrases={t.raw('phrases')} />
        </aside>

        <a href="#beyond" className={styles.more}>
          <span data-ink>{t('more')}</span>
          <Arrow className={styles.moreArrow} />
        </a>
      </Sheet>
      <InkOpening />
    </div>
  );
}
