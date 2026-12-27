import { sections } from '@/content/profile';

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => Promise<void>) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

/** The section across the middle of the screen, and how far into it we are. */
function readingPlace() {
  const middle = window.innerHeight / 2;
  for (const id of [...sections].reverse()) {
    const box = document.getElementById(id)?.getBoundingClientRect();
    if (box && box.top <= middle) {
      return { id, share: (middle - box.top) / box.height };
    }
  }
  return { id: sections[0], share: 0 };
}

function returnTo({ id, share }: ReturnType<typeof readingPlace>) {
  const box = document.getElementById(id)?.getBoundingClientRect();
  if (!box) return;
  const top = window.scrollY + box.top + share * box.height;
  window.scrollTo({ top: top - window.innerHeight / 2 });
}

/** The page is built anew, so the keyboard has to be handed its place back. */
function refocus() {
  const buttons = document.querySelectorAll<HTMLElement>('[data-language]');
  [...buttons]
    .find(button => button.offsetWidth > 0)
    ?.focus({ preventScroll: true });
}

let changes = 0;

/**
 * Changes the language in place. The new page soaks through the old one as a
 * spreading ink blot, and the reader stays at the paragraph they were on even
 * though every translation has a different length.
 */
export function soakInto(
  locale: string,
  origin: { x: number; y: number },
  navigate: () => void
) {
  const root = document.documentElement;
  const atTop = window.scrollY < 40;
  const place = readingPlace();
  const change = ++changes;

  const update = () =>
    new Promise<void>(resolve => {
      const arrived = () => {
        observer.disconnect();
        window.clearTimeout(timeout);
        if (!atTop) returnTo(place);
        refocus();
        if (late) return;
        // Set this late because React rewrites the attributes of <html>.
        root.style.setProperty('--ink-x', `${origin.x}px`);
        root.style.setProperty('--ink-y', `${origin.y}px`);
        root.dataset.soaking = '';
        resolve();
      };
      let late = false;
      const observer = new MutationObserver(() => {
        if (root.lang === locale) arrived();
      });
      observer.observe(root, { attributeFilter: ['lang'] });
      // A slow network must not leave the page frozen under its own snapshot.
      const timeout = window.setTimeout(() => {
        late = true;
        resolve();
      }, 3000);
      navigate();
    });

  const done = () => {
    if (change === changes) delete root.dataset.soaking;
  };
  const { startViewTransition } = document as ViewTransitionDocument;
  if (
    !startViewTransition ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    void update().then(done);
    return;
  }

  const transition = startViewTransition.call(document, update);
  // Skipped in a hidden tab, or when another change interrupts it.
  transition.ready.catch(() => {});
  transition.finished.catch(() => {}).finally(done);
}
