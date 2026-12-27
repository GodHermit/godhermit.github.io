import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type Lenis from 'lenis';
import { condense } from './inkType';

gsap.registerPlugin(ScrollTrigger, SplitText);

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
const number = (element: HTMLElement, key: string) =>
  Number(element.dataset[key] ?? 0);

/** Anything already on screen when the script arrives must not blink. */
const isBelowFold = (element: Element) =>
  element.getBoundingClientRect().top > window.innerHeight * 0.95;

/** Layers at different depths slide past each other as the page scrolls. */
function parallax() {
  for (const element of all('[data-depth]')) {
    const depth = number(element, 'depth');
    const inHero = element.closest('#about') !== null;
    const travel = () => window.innerHeight * depth;
    const trigger = inHero
      ? { trigger: '#about', start: 'top top', end: () => '+=' + innerHeight }
      : { trigger: element, start: 'top bottom', end: 'bottom top' };

    gsap.fromTo(
      element,
      { y: () => (inHero ? 0 : -travel() / 2) },
      {
        y: () => (inHero ? travel() : travel() / 2),
        ease: 'none',
        scrollTrigger: { ...trigger, scrub: 0.8, invalidateOnRefresh: true },
      }
    );
  }
}

/**
 * Each sheet slows down and falls into shade while the next one is laid over it.
 * The pale core of the torn edge shows more the faster the hand moves.
 */
function sheets(lenis: Lenis) {
  const sections = all('main section');
  // On a small screen the foot of a sheet is still being read as it goes.
  const hold = () => (innerWidth < 1024 ? 0.18 : 0.42);
  sections.slice(1, -1).forEach(section => {
    const scrollTrigger = {
      trigger: section,
      start: 'bottom bottom',
      end: 'bottom top',
      scrub: true,
    };
    gsap.fromTo(
      section.querySelector('[data-sheet]'),
      { y: 0 },
      { y: () => innerHeight * hold(), ease: 'none', scrollTrigger }
    );
  });
  all('[data-shade]')
    .slice(0, -1)
    .forEach((shade, i) => {
      gsap.fromTo(
        shade,
        { opacity: 0 },
        {
          opacity: 0.5,
          ease: 'power1.in',
          scrollTrigger: {
            trigger: sections[i + 1],
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        }
      );
    });

  const edges = all('[data-edge]').map(edge =>
    gsap.quickTo(edge, 'scaleY', { duration: 0.9, ease: 'power3.out' })
  );
  gsap.set('[data-edge]', { transformOrigin: '50% 100%' });
  return lenis.on('scroll', ({ velocity }: Lenis) => {
    const stretch = 1 + Math.min(Math.abs(velocity) * 0.012, 0.6);
    edges.forEach(edge => edge(stretch));
  });
}

/** Cut-outs lean a few pixels towards the pointer, heavier ones less. */
function drift() {
  const layers = all('[data-drift]').map(element => ({
    element,
    amount: number(element, 'drift'),
    x: gsap.quickTo(element, 'x', { duration: 1.6, ease: 'power3' }),
    y: gsap.quickTo(element, 'y', { duration: 1.6, ease: 'power3' }),
    turn: gsap.quickTo(element, 'rotation', { duration: 2.2, ease: 'power3' }),
    visible: false,
  }));

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const layer = layers.find(l => l.element === entry.target);
      if (layer) layer.visible = entry.isIntersecting;
    }
  });
  layers.forEach(layer => observer.observe(layer.element));

  const move = (event: PointerEvent) => {
    const px = event.clientX / window.innerWidth - 0.5;
    const py = event.clientY / window.innerHeight - 0.5;
    for (const layer of layers) {
      if (!layer.visible) continue;
      layer.x(px * layer.amount * 2);
      layer.y(py * layer.amount * 2);
      layer.turn(px * layer.amount * 0.14);
    }
  };
  window.addEventListener('pointermove', move, { passive: true });

  return () => {
    observer.disconnect();
    window.removeEventListener('pointermove', move);
  };
}

/**
 * Where on the page a paragraph is inked in. Within a section they take turns: a
 * paragraph waits until the one before it is black to the last word. Worked out from
 * the layout alone, so it holds whichever of them is measured first.
 */
function turn(paragraphs: HTMLElement[], index: number) {
  let start = 0;
  let end = 0;
  for (const paragraph of paragraphs.slice(0, index + 1)) {
    const { top, bottom } = paragraph.getBoundingClientRect();
    start = Math.max(end, top + scrollY - innerHeight * 0.9);
    end = Math.max(
      bottom + scrollY - innerHeight * 0.62,
      start + innerHeight * 0.16
    );
  }
  const last = ScrollTrigger.maxScroll(window);
  return { start: Math.min(start, last - 1), end: Math.min(end, last) };
}

/**
 * Headlines condense from ink; paragraphs are inked in word by word at the pace
 * they are read. Only opacity is animated, never visibility, so hidden links stay
 * reachable with the keyboard.
 */
function typography() {
  for (const headline of all('[data-headline]').filter(isBelowFold)) {
    condense(gsap.utils.toArray('.display-line', headline), headline);
  }

  for (const paragraph of all('[data-lines]').filter(isBelowFold)) {
    const section = paragraph.closest('section')!;
    const paragraphs = gsap.utils.toArray<HTMLElement>('[data-lines]', section);
    const index = paragraphs.indexOf(paragraph);
    SplitText.create(paragraph, {
      type: 'words',
      // Whole words keep the text readable to machines without an ARIA stand-in.
      aria: 'none',
      autoSplit: true,
      onSplit: split =>
        gsap.from(split.words, {
          opacity: 0.12,
          ease: 'none',
          stagger: 0.4,
          duration: 1,
          scrollTrigger: {
            trigger: paragraph,
            start: () => turn(paragraphs, index).start,
            end: () => turn(paragraphs, index).end,
            // Any lag of its own and two paragraphs would be on the move at once.
            scrub: true,
          },
        }),
    });
  }

  for (const element of all('[data-rise]').filter(isBelowFold)) {
    gsap.from(element, {
      opacity: 0,
      y: 26,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 90%' },
    });
  }
}

/** What is painted stays in the dark until the reader comes by, then the light finds it. */
function specimens() {
  const images = all('[data-enters]').filter(isBelowFold);
  for (const image of images) {
    image.dataset.entrance = 'waiting';
    ScrollTrigger.create({
      trigger: image,
      start: 'clamp(top 76%)',
      once: true,
      onEnter: async () => {
        // On a slow line the light waits for the picture, and under the glass for both.
        // Eager, because a browser may put off a hidden lazy picture for good.
        const pictures = [
          ...(image
            .closest('[data-glass]')
            ?.querySelectorAll<HTMLImageElement>('img') ?? [
            image as HTMLImageElement,
          ]),
        ];
        pictures.forEach(picture => (picture.loading = 'eager'));
        await Promise.allSettled(pictures.map(picture => picture.decode()));
        if (image.dataset.entrance) image.dataset.entrance = 'now';
      },
    });
  }

  // Once lit it needs no mask any more. (The swaying never ends, and never says so.)
  const lit = ({ target }: AnimationEvent) => {
    if (target instanceof HTMLImageElement) delete target.dataset.entrance;
  };
  document.addEventListener('animationend', lit);
  return () => {
    document.removeEventListener('animationend', lit);
    images.forEach(image => delete image.dataset.entrance);
  };
}

/** The name of a technology runs out of its twig, and back into it. */
function sprout(entry: HTMLElement, left: boolean) {
  const [name, ...notes] = entry.children;
  return gsap
    .timeline({ paused: true })
    .fromTo(
      name,
      {
        clipPath: left
          ? 'inset(-25% 0% -25% 100%)'
          : 'inset(-25% 100% -25% 0%)',
        x: left ? 40 : -40,
        skewX: left ? -10 : 10,
      },
      {
        clipPath: 'inset(-25% -5% -25% -5%)',
        x: 0,
        skewX: 0,
        duration: 1,
        ease: 'expo.out',
        clearProps: 'clipPath,transform',
      }
    )
    .from(
      notes,
      { opacity: 0, y: 10, duration: 0.7, stagger: 0.08, ease: 'power2.out' },
      0.17
    );
}

/**
 * The plant is drawn at the pace of the page, down and up again. A twig belongs to the
 * same line: it starts when the tip has reached its joint, not before, and on the way
 * back is gone before the tip leaves it. The name comes once the twig is whole.
 */
function plant() {
  const stems = all('[data-grow]');
  for (const stem of stems) {
    const twigs = all('[data-sprout]').map(entry => {
      const left = () => innerWidth >= 1024 && entry.dataset.sprout === 'left';
      const branch =
        entry.parentElement!.querySelector<HTMLElement>('[data-branch]')!;
      return {
        left,
        branch,
        root: branch.querySelector('path')!,
        at: 0,
        name: sprout(entry, left()),
        named: false,
      };
    });
    let height = 1;
    const measure = () => {
      const box = stem.getBoundingClientRect();
      height = box.height || 1;
      for (const twig of twigs) {
        twig.at = twig.root.getBoundingClientRect().bottom - box.top;
      }
    };
    const line = { drawn: 0 };
    let settled = false;
    const draw = () => {
      stem.style.clipPath = `inset(0% -50% ${100 - line.drawn * 100}% -50%)`;
      const tip = line.drawn * height;
      for (const twig of twigs) {
        const length = twig.branch.offsetWidth;
        const from = Math.min(twig.at, height - length);
        const rest = 110 * (1 - gsap.utils.clamp(0, 1, (tip - from) / length));
        twig.branch.style.clipPath = twig.left()
          ? `inset(-60% -5% -60% ${rest - 5}%)`
          : `inset(-60% ${rest - 5}% -60% -5%)`;

        const named = rest === 0;
        if (named === twig.named) continue;
        twig.named = named;
        // What the reader has already passed when the script arrives is simply there.
        if (!settled) twig.name.progress(named ? 1 : 0);
        else if (named) twig.name.timeScale(1).play();
        else twig.name.timeScale(2.2).reverse();
      }
    };
    measure();
    draw();
    gsap.to(line, {
      drawn: 1,
      ease: 'none',
      onUpdate: draw,
      scrollTrigger: {
        trigger: stem,
        start: 'top 82%',
        end: 'bottom 84%',
        // The page itself already scrolls smoothly; any more would only lag behind.
        scrub: true,
        onRefresh: ({ progress }) => {
          measure();
          line.drawn = progress;
          draw();
          settled = true;
        },
      },
    });
  }
  return () => {
    for (const cut of [...stems, ...all('[data-branch]')]) {
      cut.style.clipPath = '';
    }
  };
}

/** Scraps are laid on the table and drawn lines are drawn. */
function paper() {
  for (const scrap of all('[data-unfold]').filter(isBelowFold)) {
    // Flat and square to the reader throughout: only its height above the table
    // changes, and with it the shadow.
    const side = gsap.utils.random([-1, 1]);
    gsap
      .timeline({
        defaults: { duration: 1.5, ease: 'expo.out' },
        scrollTrigger: { trigger: scrap, start: 'top 88%' },
      })
      .from(scrap, { yPercent: 14, rotation: 1.6 * side, scale: 1.035 })
      .from(scrap, { opacity: 0, duration: 0.5, ease: 'power1.out' }, 0)
      .fromTo(
        scrap.querySelector('[data-fall]'),
        { y: 54, scale: 1.02, opacity: 1 },
        { y: 6, scale: 1, opacity: 0.3 },
        0
      );
  }

  // Roots spread from the foot of the stem in every direction at once.
  for (const roots of all('[data-spread]')) {
    gsap.fromTo(
      roots,
      { clipPath: 'circle(0% at 50% 0%)' },
      {
        clipPath: 'circle(105% at 50% 0%)',
        ease: 'power1.in',
        scrollTrigger: {
          trigger: roots,
          start: 'top 82%',
          end: 'bottom 66%',
          scrub: 0.8,
        },
      }
    );
  }

  for (const circle of all('[data-trace]')) {
    gsap.fromTo(
      circle,
      { strokeDasharray: '1 1', strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: circle.closest('section'),
          start: 'top 70%',
          end: 'clamp(bottom bottom)',
          scrub: 1,
        },
      }
    );
  }

  // Tupper's picture appears the way his formula plots it, column by column.
  for (const plot of all('[data-scan]')) {
    gsap.from(plot, {
      clipPath: 'inset(0% 100% 0% 0%)',
      duration: 2.4,
      ease: 'steps(80)',
      scrollTrigger: { trigger: plot.closest('svg'), start: 'top 78%' },
    });
  }

  gsap.to('[data-progress]', {
    scaleY: 1,
    ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
  });
}

export function choreograph(lenis: Lenis) {
  const media = gsap.matchMedia();

  media.add('all', () => {
    parallax();
    typography();
    paper();
    const uproot = plant();
    const uncover = specimens();
    const forget = sheets(lenis);
    return () => {
      forget();
      uncover();
      uproot();
    };
  });
  media.add('(hover: hover) and (pointer: fine)', drift);

  ScrollTrigger.refresh();
  // On paper there is no scrolling: everything has to be there at once.
  const print = () => media.revert();
  window.addEventListener('beforeprint', print);
  return () => {
    window.removeEventListener('beforeprint', print);
    media.revert();
  };
}
