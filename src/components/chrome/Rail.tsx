'use client';

import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { Star } from '@/components/editorial/Marks';
import { sections } from '@/content/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import styles from './Rail.module.css';

const pad = (value: number) => String(value).padStart(2, '0');

/** Folio in the left margin: which sheet is on the table. Purely a visual echo. */
export function Rail() {
  const t = useTranslations('rail');
  const active = useActiveSection();
  const index = sections.indexOf(active) + 1;

  return (
    <div className={styles.rail} aria-hidden="true">
      <span className={styles.progress} data-progress="" />
      <div className={styles.group}>
        <Star className={styles.star} />
        <span className={styles.text}>
          {pad(index)} / {pad(sections.length)}
        </span>
      </div>
      <div
        className={clsx(styles.group, styles.scroll)}
        data-hidden={index > 1}
      >
        <span className={styles.text}>{t('scroll')}</span>
        <Star className={styles.star} />
      </div>
    </div>
  );
}
