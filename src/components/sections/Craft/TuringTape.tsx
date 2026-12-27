'use client';

import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './Projects.module.css';

const CELLS = 11;
const LAST = CELLS - 2;

interface Machine {
  tape: string[];
  head: number;
  state: 'carry' | 'return';
}

const initial: Machine = {
  tape: Array.from({ length: CELLS }, (_, i) =>
    i === LAST ? '1' : i === LAST - 1 ? '1' : i === LAST - 2 ? '0' : ''
  ),
  head: LAST,
  state: 'carry',
};

/** One transition of a two-state binary counter. */
function step({ tape, head, state }: Machine): Machine {
  const symbol = tape[head];
  if (state === 'carry') {
    if (head === 0) return initial; // Out of tape: start a clean one.
    const next = [...tape];
    if (symbol === '1') {
      next[head] = '0';
      return { tape: next, head: head - 1, state };
    }
    next[head] = '1';
    return { tape: next, head: head + 1, state: 'return' };
  }
  return head >= LAST + 1
    ? { tape, head: LAST, state: 'carry' }
    : { tape, head: head + 1, state };
}

export function TuringTape() {
  const t = useTranslations('projects');
  const ref = useRef<HTMLDivElement>(null);
  const [machine, setMachine] = useState(initial);
  const [running, setRunning] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    setRunning(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting)
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running || !visible) return;
    const timer = window.setInterval(() => setMachine(step), 620);
    return () => window.clearInterval(timer);
  }, [running, visible]);

  return (
    <div ref={ref} className={styles.figure}>
      <div className={styles.tape} role="img" aria-label={t('turingFigure')}>
        {machine.tape.map((symbol, i) => (
          <span key={i} className={styles.cell}>
            {symbol}
          </span>
        ))}
        <span
          className={styles.head}
          style={{ translate: `${machine.head * 100}% 0` }}
        />
      </div>
      <div className={clsx('annotation', styles.controls)}>
        <span aria-hidden="true">
          {t('state')} q{machine.state === 'carry' ? 0 : 1}
        </span>
        <button type="button" onClick={() => setRunning(!running)}>
          {running ? t('pause') : t('run')}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setMachine(step);
          }}
        >
          {t('step')}
        </button>
      </div>
    </div>
  );
}
