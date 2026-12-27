import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import roots from '@/assets/botanica/roots.svg';
import { Specimen } from '@/components/botanica/Specimen';
import { Headline } from '@/components/editorial/Headline';
import { Sheet } from '@/components/editorial/Sheet';
import { anatomy } from '@/content/craft';
import styles from './Craft.module.css';
import { Projects } from './Projects';

export function Craft() {
  const t = useTranslations('craft');

  return (
    <Sheet
      id="craft"
      stock="mist"
      tear={52}
      labelledBy="craft-title"
      className={styles.craft}
    >
      <div className={styles.head}>
        <Headline
          id="craft-title"
          lines={[t('titleA'), t('titleB')]}
          className={styles.title}
          lineClassName={[undefined, styles.titleB]}
        />
        <p className={styles.lead} data-lines="">
          {t('lead')}
        </p>
      </div>

      {/* The stack, grown as one plant: bloom, stem, root. */}
      <div className={styles.plant}>
        <Specimen
          name="rose-rooted"
          sizes="(min-width: 1024px) 24vw, 46vw"
          className={styles.crown}
          sways
        />
        <div className={styles.axis} data-grow="" aria-hidden="true">
          <svg viewBox="0 0 10 1000" preserveAspectRatio="none">
            <path d="M5 0C5 90 5.6 130 5.6 240S4.3 470 4.4 600 5 890 5 1000" />
          </svg>
        </div>

        <ul className={styles.anatomy}>
          {anatomy.map(({ key, name, part, side, size }) => (
            <li
              key={key}
              className={clsx(styles.organ, styles[side], styles[size])}
            >
              <span className={styles.branch} data-branch="" aria-hidden="true">
                <svg viewBox="0 0 100 48">
                  <path d="M0 68C-.6 28 13 8 46 6 66 4.8 84 6.6 100 5L100 6C84 7.9 66 6.3 47 7.9 18 10.3 2.6 28 0 68Z" />
                </svg>
              </span>
              <div className={styles.entry} data-sprout={side}>
                <span className={styles.name}>{name}</span>
                <span className={clsx('label', styles.part)}>{t(part)}</span>
                <p className={styles.note}>{t(`note.${key}`)}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.roots}
          src={roots.src}
          width={2400}
          height={900}
          alt=""
          loading="lazy"
          data-spread=""
        />
      </div>

      <Projects />
    </Sheet>
  );
}
