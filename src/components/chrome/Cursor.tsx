'use client';

import { useEffect, useRef } from 'react';
import styles from './Cursor.module.css';

/** A thin ring that trails the pointer and opens over anything clickable. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || getComputedStyle(element).display === 'none') return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let placed = false;

    const tick = () => {
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame =
        Math.abs(targetX - x) + Math.abs(targetY - y) > 0.2
          ? requestAnimationFrame(tick)
          : 0;
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!placed) {
        x = targetX;
        y = targetY;
        placed = true;
      }
      const target = event.target as Element;
      element.dataset.mode = target.closest('[data-glass]')
        ? 'none'
        : target.closest('a, button')
          ? 'link'
          : 'idle';
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => {
      element.dataset.mode = 'none';
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={styles.cursor}
      data-mode="none"
      aria-hidden="true"
    >
      <div className={styles.ring} />
    </div>
  );
}
