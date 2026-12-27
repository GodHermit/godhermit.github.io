import { gsap } from 'gsap';

const SVG = 'http://www.w3.org/2000/svg';

/** WebKit paints SVG filters on the processor, far too slowly for a headline. */
const canFilter = () => !('GestureEvent' in window);

let count = 0;

/**
 * A headline condenses out of spilled ink: a wet stain that shrinks, sharpens and
 * finally is the letter. Blur makes the stain, the steep alpha curve gives it an
 * edge, turbulence frays it. Without a trigger it starts at once, and then does not
 * need ScrollTrigger to be there. Returns a way to call it off.
 */
export function condense(
  lines: HTMLElement[],
  trigger?: Element,
  stagger = 0.22
) {
  const when = (start: string) =>
    trigger ? { scrollTrigger: { trigger, start } } : {};

  if (!canFilter()) {
    const tweens = lines.map((line, i) =>
      line.matches('.display-line')
        ? gsap.from(line.firstElementChild, {
            yPercent: 118,
            rotation: 3,
            duration: 1.5,
            delay: i * 0.14,
            ease: 'expo.out',
            ...when('top 82%'),
          })
        : gsap.from(line, {
            opacity: 0,
            y: 14,
            duration: 1.3,
            delay: i * 0.14,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            ...when('top 82%'),
          })
    );
    return () => tweens.forEach(tween => tween.revert());
  }

  const timelines = lines.map((line, i) => {
    const id = `ink-${count++}`;
    const size = parseFloat(getComputedStyle(line).fontSize);
    // Small type gets a finer grain, or whole words would drift instead of fraying,
    // and a filter region wide enough for its stain.
    const small = size < 40;
    const grain = small ? 72 / size : 1;
    const x = small ? (size * 60) / line.offsetWidth : 8;
    const y = small ? (size * 60) / line.offsetHeight : 15;
    const holder = document.createElementNS(SVG, 'svg');
    holder.setAttribute('width', '0');
    holder.setAttribute('height', '0');
    holder.setAttribute('aria-hidden', 'true');
    holder.style.position = 'absolute';
    holder.innerHTML = `
      <filter id="${id}" x="${-x}%" y="${-y}%" width="${100 + 2 * x}%" height="${100 + 2 * y}%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="${0.012 * grain} ${0.02 * grain}" numOctaves="3" seed="${count}"/>
        <feDisplacementMap in="SourceGraphic" xChannelSelector="R" yChannelSelector="G"/>
        <feGaussianBlur/>
        <feComponentTransfer><feFuncA type="linear"/></feComponentTransfer>
      </filter>`;
    document.body.append(holder);
    const [warp, blur, edge] = [
      'feDisplacementMap',
      'feGaussianBlur',
      'feFuncA',
    ].map(name => holder.querySelector(name)!);

    // Thin strokes vanish in the blur unless the stain is allowed to spread.
    const [reach, soak, dryness] = small
      ? [0.6, 0.15, 0.14]
      : [0.85, 0.085, 0.3];
    const ink = { wet: 1 };
    const paint = () => {
      const { wet } = ink;
      const slope = 1 + 13 * Math.min(1, wet * 3);
      warp.setAttribute('scale', String(size * reach * wet));
      blur.setAttribute('stdDeviation', String(size * soak * wet));
      edge.setAttribute('slope', String(slope));
      edge.setAttribute(
        'intercept',
        String(-(slope - 1) * (dryness + wet * 0.12))
      );
    };
    const dry = () => {
      line.style.filter = '';
      holder.remove();
    };
    paint();
    line.style.filter = `url(#${id})`;

    return gsap
      .timeline({
        delay: i * stagger,
        ...when('top 84%'),
        onComplete: dry,
        onInterrupt: dry,
      })
      .from(line, { opacity: 0, duration: 0.7, ease: 'power1.out' }, 0)
      .to(
        ink,
        { wet: 0, duration: 2.1, ease: 'power3.out', onUpdate: paint },
        0
      );
  });
  return () => timelines.forEach(timeline => timeline.revert());
}
