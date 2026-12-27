'use client';

import { useLocale } from 'next-intl';
import { useEffect } from 'react';

const stage = () =>
  Promise.all([import('./choreography'), import('./smoothScroll')]);

/**
 * Sets the page in motion. Sections stay plain server-rendered markup and only
 * describe their behaviour in data attributes; everything that moves them is
 * fetched after hydration and skipped for visitors who prefer reduced motion.
 */
export function MotionStage() {
  const locale = useLocale();

  // The first plate lies still while the next covers it. Whoever tabs back to a link
  // on it should see where they are.
  useEffect(() => {
    const unearth = ({ target }: FocusEvent) => {
      const plate = document.getElementById('about');
      if (!(target instanceof HTMLElement) || target === plate) return;
      if (!plate?.contains(target) || !target.matches(':focus-visible')) return;
      const { left, top, width, height } = target.getBoundingClientRect();
      const above = document.elementFromPoint(
        left + width / 2,
        top + height / 2
      );
      if (above && !plate.contains(above)) window.scrollTo({ top: 0 });
    };
    document.addEventListener('focusin', unearth);
    return () => document.removeEventListener('focusin', unearth);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let touched = false;
    const cleanup: (() => void)[] = [];
    const touch = () => {
      touched = true;
    };
    const gestures = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const;
    gestures.forEach(type =>
      window.addEventListener(type, touch, { once: true, passive: true })
    );

    void stage().then(async ([choreography, scroll]) => {
      if (cancelled) return;
      const { lenis, settle, destroy } = scroll.smoothScroll();
      cleanup.push(destroy);

      // Everything measured against the page waits for its final height.
      if (document.readyState !== 'complete') {
        await new Promise(resolve =>
          window.addEventListener('load', resolve, { once: true })
        );
      }
      await document.fonts.ready;
      if (cancelled) return;
      cleanup.push(choreography.choreograph(lenis));
      // Late fonts also leave a deep link short of its target.
      if (!touched) settle();
    });

    return () => {
      cancelled = true;
      cleanup.reverse().forEach(undo => undo());
      gestures.forEach(type => window.removeEventListener(type, touch));
    };
  }, [locale]);

  return null;
}
