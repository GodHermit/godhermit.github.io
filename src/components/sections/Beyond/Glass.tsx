'use client';

import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { Specimen } from '@/components/botanica/Specimen';
import styles from './Glass.module.css';

/** Where the glass rests before anyone touches it, as a share of the plate. */
const REST = { x: 0.62, y: 0.37 };

/**
 * A magnifying glass over the black rose. Through it the petals are pale and
 * annotated by hand. Follows mouse and finger; the button lifts the whole
 * surface for keyboard users and for anyone who would rather not hunt.
 */
export function Glass() {
  const t = useTranslations('beyond');
  const plate = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const element = plate.current;
    if (!element) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frame = 0;
    const position = { ...REST };
    const target = { ...REST };

    const tick = () => {
      const ease = still ? 1 : 0.14;
      position.x += (target.x - position.x) * ease;
      position.y += (target.y - position.y) * ease;
      element.style.setProperty('--x', `${position.x * 100}%`);
      element.style.setProperty('--y', `${position.y * 100}%`);
      const rest =
        Math.abs(target.x - position.x) + Math.abs(target.y - position.y);
      frame = rest > 0.0005 ? requestAnimationFrame(tick) : 0;
    };

    const move = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      target.x = (event.clientX - box.left) / box.width;
      target.y = (event.clientY - box.top) / box.height;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    element.addEventListener('pointermove', move);
    element.addEventListener('pointerdown', move);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerdown', move);
    };
  }, []);

  return (
    <figure className={styles.figure}>
      <div ref={plate} className={styles.plate} data-open={open} data-glass="">
        <Specimen
          name="rose-heart"
          sizes="(min-width: 1024px) 46vw, 92vw"
          className={styles.rose}
          alt={t('roseAlt')}
        />
        <div className={styles.beneath}>
          <Specimen
            name="rose-crimson"
            sizes="(min-width: 1024px) 46vw, 92vw"
            className={styles.rose}
          />
          <span className={clsx('hand', styles.noteA)}>{t('noteA')}</span>
          <span className={clsx('hand', styles.noteB)}>{t('noteB')}</span>
          <span className={clsx('hand', styles.noteC)}>{t('noteC')}</span>
          <span className={clsx('hand', styles.noteD)}>{t('noteD')}</span>
        </div>
        <div className={styles.rim} aria-hidden="true" />
      </div>
      <figcaption className={clsx('annotation', styles.caption)}>
        <span>{t('plate')}</span>
        <span className={styles.hint}>{t('hint')}</span>
        <button
          type="button"
          className={clsx('ink-link', styles.button)}
          onClick={() => setOpen(!open)}
        >
          {open ? t('conceal') : t('reveal')}
        </button>
      </figcaption>
    </figure>
  );
}
