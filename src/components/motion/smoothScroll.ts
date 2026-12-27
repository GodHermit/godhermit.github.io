import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/** Where an element rests on the page, whatever animations have done to it. */
function restingTop(element: HTMLElement) {
  let top = 0;
  for (
    let node: HTMLElement | null = element;
    node;
    node = node.offsetParent as HTMLElement | null
  ) {
    top += node.offsetTop;
  }
  const inset =
    parseFloat(getComputedStyle(element).scrollMarginTop) +
    (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) ||
      0);
  return Math.max(0, top - inset);
}

/** Lenis for wheel, keyboard and anchor links; touch keeps its native feel. */
export function smoothScroll() {
  const lenis = new Lenis({
    lerp: 0.085,
    smoothKeyboard: true,
    prevent: node => node.nodeName === 'DIALOG',
  });
  const frame = (time: number) => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(frame);
  gsap.ticker.lagSmoothing(0);

  /**
   * Jumps straight to the section named in the address, if there is one. After a
   * reload or a step back the browser has already returned to the right place.
   */
  const settle = () => {
    const [visit] = performance.getEntriesByType('navigation');
    if ((visit as PerformanceNavigationTiming)?.type !== 'navigate') return;
    const target = document.getElementById(location.hash.slice(1));
    if (target) {
      lenis.scrollTo(restingTop(target), { immediate: true, force: true });
    }
  };

  // Links glide. Sheets are shifted while they are being covered, so distances
  // are taken from the layout and not from where things appear to be.
  const follow = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    const link = (event.target as Element).closest<HTMLAnchorElement>(
      'a[href^="#"]'
    );
    const target = link && document.getElementById(link.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    if (location.hash !== link.hash) {
      history.pushState(history.state, '', link.hash);
    }
    const top = restingTop(target);
    const distance = Math.abs(top - window.scrollY) / window.innerHeight;
    lenis.scrollTo(top, {
      duration: gsap.utils.clamp(1.2, 2.8, 1 + distance * 0.22),
      easing: gsap.parseEase('power3.inOut'),
      force: true,
    });
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  };
  document.addEventListener('click', follow);

  return {
    lenis,
    settle,
    destroy() {
      document.removeEventListener('click', follow);
      gsap.ticker.remove(frame);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    },
  };
}
