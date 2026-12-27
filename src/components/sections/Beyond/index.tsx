import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { Specimen } from '@/components/botanica/Specimen';
import { Headline } from '@/components/editorial/Headline';
import { TornPaper } from '@/components/editorial/Paper';
import { Sheet } from '@/components/editorial/Sheet';
import styles from './Beyond.module.css';
import { Glass } from './Glass';

export function Beyond() {
  const t = useTranslations('beyond');

  return (
    <Sheet
      id="beyond"
      stock="ivory"
      tear={14}
      labelledBy="beyond-title"
      className={styles.beyond}
    >
      <div className={styles.head}>
        <Headline
          id="beyond-title"
          lines={[t('titleA'), t('titleB')]}
          className={styles.title}
          lineClassName={[undefined, styles.titleB]}
        />
        <p className={styles.lead} data-lines="">
          {t('lead')}
        </p>
      </div>

      <div className={styles.plate}>
        <TornPaper
          stock="lavender"
          seed={41}
          ratio={0.92}
          className={styles.lavender}
          depth={0.1}
        />
        <TornPaper
          stock="mist"
          seed={77}
          ratio={2.6}
          className={styles.mist}
          depth={-0.12}
        />
        <Glass />
      </div>

      <article className={clsx(styles.note, styles.shape)}>
        <h3 className="label">{t('shapeTitle')}</h3>
        <p data-lines="">{t('shape')}</p>
      </article>

      <div className={styles.pressed}>
        <TornPaper
          stock="parchment"
          seed={128}
          ratio={0.68}
          className={styles.pressedSheet}
        >
          {/* The straps are placed on the picture itself, not on the sheet, so
              they stay on the stem at every width. */}
          <div className={styles.mount}>
            <Specimen
              name="branch-hanging"
              sizes="(min-width: 1024px) 23vw, 62vw"
              className={styles.pressedRose}
            />
            {/* Gummed linen straps: how a herbarium holds a stem down */}
            <span className={clsx(styles.strap, styles.strapA)} />
            <span className={clsx(styles.strap, styles.strapB)} />
          </div>
          <span className={clsx('hand', styles.margin)}>{t('margin')}</span>
        </TornPaper>
        <Specimen
          name="petal-curled"
          sizes="(min-width: 1024px) 11vw, 24vw"
          className={styles.petalA}
          depth={-0.12}
          drift={26}
        />
      </div>

      <article className={clsx(styles.note, styles.clue)}>
        <h3 className="label">{t('clueTitle')}</h3>
        <p data-lines="">{t('clue')}</p>
        <Specimen
          name="petal-falling"
          sizes="(min-width: 1024px) 10vw, 20vw"
          className={styles.petalC}
          depth={0.06}
          drift={20}
        />
      </article>

      <article className={clsx(styles.note, styles.failure)}>
        <h3 className="label">{t('failureTitle')}</h3>
        <p data-lines="">{t('failure')}</p>
      </article>

      <TornPaper
        stock="ink"
        seed={209}
        ratio={4}
        className={styles.belief}
        depth={-0.06}
      >
        <figure className={styles.quote}>
          <blockquote className={styles.quoteText}>{t('belief')}</blockquote>
          <figcaption className={clsx('label', styles.quoteBy)}>
            {t('beliefBy')}
          </figcaption>
        </figure>
      </TornPaper>
    </Sheet>
  );
}
