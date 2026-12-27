'use client';

import { useEffect } from 'react';

/** On a slow line better the wrong letters than none. */
const fonts = () =>
  Promise.race([
    document.fonts.ready,
    new Promise(resolve => setTimeout(resolve, 1000)),
  ]);

/**
 * The text of the first plate condenses out of ink like the headlines further down,
 * but without waiting for the rest of the page. Until then CSS keeps it hidden, and
 * gives up after a while; what is already in view by then stays as it is.
 */
export function InkOpening() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    const cleanup: (() => void)[] = [];
    const undo = () => cleanup.splice(0).forEach(step => step());

    void Promise.all([import('@/components/motion/inkType'), fonts()]).then(
      ([{ condense }]) => {
        if (cancelled) return;
        const texts = [
          ...document.querySelectorAll<HTMLElement>(
            '#about .display-line, #about [data-ink]'
          ),
        ].filter(text => getComputedStyle(text).opacity === '0');

        // On a small screen part of the plate is below the fold and waits its turn.
        const observer = new IntersectionObserver(
          entries => {
            const seen = entries
              .filter(entry => entry.isIntersecting)
              .map(entry => entry.target as HTMLElement);
            seen.forEach(text => {
              observer.unobserve(text);
              text.style.opacity = '';
            });
            cleanup.push(condense(seen, undefined, 0.14));
          },
          { threshold: 0.3 }
        );
        for (const text of texts) {
          text.style.animation = 'none';
          text.style.opacity = '0';
          observer.observe(text);
        }
        cleanup.push(() => {
          observer.disconnect();
          texts.forEach(text => (text.style.opacity = ''));
        });
      }
    );

    // On paper everything has to be there at once.
    window.addEventListener('beforeprint', undo);
    return () => {
      cancelled = true;
      window.removeEventListener('beforeprint', undo);
      undo();
    };
  }, []);

  return null;
}
