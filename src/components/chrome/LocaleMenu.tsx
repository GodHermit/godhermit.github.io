'use client';

import { clsx } from 'clsx';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { KeyboardEvent, MouseEvent } from 'react';
import { useEffect, useId, useRef, useState } from 'react';
import { Star } from '@/components/editorial/Marks';
import { LOCALES, languages } from '@/constants/i18n';
import { soakInto } from '@/lib/inkTransition';
import styles from './LocaleMenu.module.css';

interface LocaleMenuProps {
  className?: string;
  /** Which way the list unrolls: down from the masthead, up from the mobile menu. */
  opens?: 'down' | 'up';
}

/** Languages come from LOCALES; the list scrolls once there are many of them. */
export function LocaleMenu({ className, opens = 'down' }: LocaleMenuProps) {
  const current = useLocale();
  const t = useTranslations('nav');
  const router = useRouter();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    // WebKit asks a dialog to close on Esc before, or without, telling the list.
    const dialog = root.current?.closest('dialog');
    const cancel = (event: Event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      setOpen(false);
      button.current?.focus();
    };
    dialog?.addEventListener('cancel', cancel, true);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      window.setTimeout(
        () => dialog?.removeEventListener('cancel', cancel, true),
        50
      );
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  const links = () => [...(root.current?.querySelectorAll('a') ?? [])];

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open) {
      // Inside the mobile menu this closes the list, not the whole dialog.
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      button.current?.focus();
      return;
    }
    const items = links();
    const at = items.indexOf(document.activeElement as HTMLAnchorElement);
    const next = {
      ArrowDown: (at + 1) % items.length,
      ArrowUp: at <= 0 ? items.length - 1 : at - 1,
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (next === undefined || (!open && !event.key.startsWith('Arrow'))) return;
    event.preventDefault();
    setOpen(true);
    // The list only becomes focusable once it is drawn open.
    requestAnimationFrame(() => items[next].focus());
  };

  const choose = (
    event: MouseEvent<HTMLAnchorElement>,
    locale: (typeof LOCALES)[number]
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    setOpen(false);
    if (locale === current) return;
    const box = (button.current ?? event.currentTarget).getBoundingClientRect();
    soakInto(locale, { x: box.left + box.width / 2, y: box.bottom }, () =>
      router.push(`/${locale}`, { scroll: false })
    );
  };

  return (
    <div
      ref={root}
      className={clsx(styles.menu, className)}
      data-open={open}
      data-opens={opens}
      onKeyDown={onKeyDown}
    >
      <button
        ref={button}
        type="button"
        className={styles.button}
        data-language=""
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <span className="sr-only">{t('language')}: </span>
        {languages[current as (typeof LOCALES)[number]]}
        <svg className={styles.chevron} viewBox="0 0 12 8" aria-hidden="true">
          <path d="M1 1.5c1.8.6 3.6 2.3 5 5 1.4-2.7 3.2-4.4 5-5" />
        </svg>
      </button>
      <nav id={id} className={styles.panel} aria-label={t('language')}>
        <ul className={styles.list} data-lenis-prevent="">
          {LOCALES.map(locale => (
            <li key={locale}>
              <Link
                href={`/${locale}`}
                lang={locale}
                hrefLang={locale}
                prefetch={open ? null : false}
                aria-current={locale === current ? 'true' : undefined}
                className={styles.option}
                onClick={event => choose(event, locale)}
              >
                <span>{languages[locale]}</span>
                {locale === current ? (
                  <Star className={styles.mark} />
                ) : (
                  <span className="annotation" aria-hidden="true">
                    {locale}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
