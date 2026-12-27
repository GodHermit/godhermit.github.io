import { clsx } from 'clsx';
import type { CSSProperties, ReactNode } from 'react';
import type { SectionId } from '@/content/profile';
import { TornEdge, type Stock } from './Paper';
import styles from './Sheet.module.css';

interface SheetProps {
  /** Omit when a wrapper carries the anchor, as it does around the sticky hero. */
  id?: SectionId;
  stock: Stock;
  /** Seed for the torn top edge; omit it for the first sheet, which has none. */
  tear?: number;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}

/** A page section rendered as a sheet of paper laid over the one before it. */
export function Sheet({
  id,
  stock,
  tear,
  labelledBy,
  className,
  children,
}: SheetProps) {
  return (
    <section
      id={id}
      className={styles.sheet}
      style={{ '--stock': `var(--${stock})` } as CSSProperties}
      aria-labelledby={labelledBy}
    >
      {tear !== undefined && <TornEdge stock={stock} seed={tear} />}
      <div className={clsx(styles.content, className)} data-sheet="">
        <div className={styles.wear} />
        {children}
        <div className={styles.grain} />
        <div className={styles.shade} data-shade="" />
      </div>
    </section>
  );
}
