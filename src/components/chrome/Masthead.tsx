'use client';

import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { Specimen } from '@/components/botanica/Specimen';
import { navigation } from '@/content/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { LocaleMenu } from './LocaleMenu';
import styles from './Masthead.module.css';

type State = 'top' | 'hidden' | 'pinned';

/** Rests on the page at the top, leaves while reading, returns on the way back up. */
function useMastheadState() {
  const [state, setState] = useState<State>('top');

  useEffect(() => {
    let previous = window.scrollY;
    // A change of language starts this anew in the middle of the page.
    setState(previous < 40 ? 'top' : 'pinned');
    const update = () => {
      const y = window.scrollY;
      if (y >= 40 && Math.abs(y - previous) <= 6) return;
      setState(y < 40 ? 'top' : y > previous ? 'hidden' : 'pinned');
      previous = y;
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return state;
}

/**
 * Safari on iPhone colours its own bars after a narrow fixed element at the edge of the
 * screen, never after one that fills it, and looks only when such an element appears.
 * So each strip of the sheet's red appears once the sheet has come down to its edge.
 */
function tintBars(menu: HTMLDialogElement) {
  const reached = (edges: 'top' | 'both') => {
    if ('shown' in menu.dataset) menu.dataset.edges = edges;
  };
  window.setTimeout(() => {
    if (menu.dataset.edges !== 'both') reached('top');
  }, 120);
  void Promise.all(menu.getAnimations().map(a => a.finished)).then(
    () => reached('both'),
    () => {} // Called back halfway.
  );
}

/** Lets the sheet down. Caught on its way up, it turns round where it is. */
function unroll(menu: HTMLDialogElement) {
  // The bar on the sheet lies on the one underneath, whatever happens to that later.
  const height = getComputedStyle(menu.parentElement!);
  menu.style.setProperty('--masthead', height.getPropertyValue('--masthead'));
  menu.inert = false;
  menu.showModal();
  menu.focus(); // Or WebKit frames the first button, even after a tap.
  void menu.offsetHeight; // The transition needs a rolled-up sheet to start from.
  menu.dataset.shown = '';
  delete menu.dataset.leaving;
  tintBars(menu);

  const rose = menu.querySelector('img')!;
  rose.loading = 'eager';
  void rose
    .decode()
    .catch(() => {})
    .then(() => (menu.dataset.bloomed = ''));
}

/**
 * The dialog closes at once, so that the page has its focus and its scrolling back;
 * only the picture of the sheet stays until it is rolled up.
 */
async function rollUp(menu: HTMLDialogElement) {
  if (!menu.open) return;
  menu.dataset.leaving = '';
  delete menu.dataset.shown;
  delete menu.dataset.edges;
  menu.close();
  menu.inert = true;
  await Promise.allSettled(menu.getAnimations().map(a => a.finished));
  if (menu.open) return;
  menu.inert = false;
  delete menu.dataset.leaving;
  delete menu.dataset.bloomed;
}

export function Masthead({ name }: { name: string }) {
  const t = useTranslations('nav');
  const state = useMastheadState();
  const active = useActiveSection();
  const menu = useRef<HTMLDialogElement>(null);

  // Projects live inside The Craft, so that sheet lights up the Projects link.
  const current = active === 'craft' ? 'projects' : active;

  return (
    <header className={styles.masthead} data-state={state}>
      <a href="#about" className={styles.name} title={t('home')}>
        {name}
      </a>

      <nav className={styles.links} aria-label={t('label')}>
        {navigation.map(({ key, href }) => (
          <a
            key={key}
            href={href}
            className={clsx('label', styles.link)}
            aria-current={current === key ? 'true' : undefined}
          >
            {t(key)}
          </a>
        ))}
      </nav>

      <div className={styles.aside}>
        <LocaleMenu className={styles.locales} />
        <button
          type="button"
          className={clsx('label', styles.menuButton)}
          aria-haspopup="dialog"
          data-language=""
          onClick={() => unroll(menu.current!)}
        >
          {t('menu')}
        </button>
      </div>

      <dialog
        ref={menu}
        tabIndex={-1}
        className={styles.menu}
        aria-label={t('menu')}
        onCancel={event => {
          event.preventDefault();
          void rollUp(menu.current!);
        }}
      >
        <div className={styles.menuBar}>
          <span className={styles.name}>{name}</span>
          <button
            type="button"
            className={clsx('label', styles.menuButton)}
            onClick={() => rollUp(menu.current!)}
          >
            {t('close')}
          </button>
        </div>
        <nav aria-label={t('label')}>
          <ul className={styles.menuList}>
            {navigation.map(({ key, href }) => (
              <li key={key}>
                <a href={href} onClick={() => rollUp(menu.current!)}>
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.menuArt}>
          <Specimen
            name="rose-profile"
            sizes="100vw"
            className={styles.menuRose}
          />
        </div>
        <LocaleMenu className={styles.menuFoot} opens="up" />
        <span className={styles.edge} />
        <span className={styles.edge} />
      </dialog>
    </header>
  );
}
