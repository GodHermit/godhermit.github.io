import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { Specimen } from '@/components/botanica/Specimen';
import { Headline } from '@/components/editorial/Headline';
import { Sheet } from '@/components/editorial/Sheet';
import { correspondence, profile } from '@/content/profile';
import styles from './Contact.module.css';

export function Contact() {
  const t = useTranslations('contact');

  return (
    <Sheet
      id="contact"
      stock="red"
      tear={131}
      labelledBy="contact-title"
      className={styles.contact}
    >
      <svg
        className={styles.compass}
        viewBox="0 0 800 800"
        data-depth="0.12"
        aria-hidden="true"
      >
        <circle cx="400" cy="400" r="399" pathLength="1" data-trace="" />
      </svg>
      <Specimen
        name="rose-heart"
        sizes="(min-width: 1024px) 58vw, 120vw"
        className={styles.rose}
        depth={-0.12}
        drift={-10}
        alt={t('roseAlt')}
      />
      <Specimen
        name="petal-open"
        sizes="8vw"
        className={styles.petalA}
        depth={-0.3}
        drift={22}
      />

      <Headline
        id="contact-title"
        lines={[t('titleA'), t('titleB')]}
        className={styles.title}
        lineClassName={[undefined, styles.titleB]}
      />

      <div className={styles.letter}>
        <p className={styles.lead} data-lines="">
          {t('lead')}
        </p>
        <p className={styles.address} data-rise="">
          <a
            href={`mailto:${profile.email}`}
            className="ink-link"
            aria-label={`${t('write')}: ${profile.email}`}
          >
            {profile.email.split('@')[0]}
            <wbr />@{profile.email.split('@')[1]}
          </a>
        </p>
      </div>

      <footer className={styles.footer}>
        <div>
          <h3 className="label">{t('elsewhere')}</h3>
          <ul className={styles.links}>
            {correspondence.map(({ key, label, handle, href }) => (
              <li key={key}>
                <a href={href} target="_blank" rel="noreferrer me">
                  <span>{label}</span>
                  <span className="annotation">{handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a href="#about" className={clsx('annotation ink-link', styles.top)}>
          {t('top')}
        </a>
      </footer>
    </Sheet>
  );
}
