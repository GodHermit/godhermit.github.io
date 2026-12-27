import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { tornEdge, tornScrap } from '@/lib/paper';
import styles from './Paper.module.css';

export type Stock =
  | 'parchment'
  | 'ivory'
  | 'red'
  | 'lavender'
  | 'mist'
  | 'sage'
  | 'ink';

/** Torn top edge for a full-width sheet, with the pale core of the paper showing. */
export function TornEdge({ stock, seed }: { stock: Stock; seed: number }) {
  const width = 3200;
  const height = 112;
  const outline = `torn-${seed}`;
  return (
    <div className={styles.edge} aria-hidden="true">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        data-edge=""
      >
        <clipPath
          id={outline}
          clipPathUnits="objectBoundingBox"
          transform={`scale(${1 / width} ${1 / height})`}
        >
          <path d={tornEdge(width, height * 1.5, seed + 5, 58, 24)} />
        </clipPath>
        {/* Ends out of sight, short of the seam: it must not shine through. */}
        <path d={tornEdge(width, height - 8, seed, 40, 26)} fill="#faf5ec" />
      </svg>
      {/* The same stock and the same fibre as the sheet below, in step with it, so
          that the two are one piece of paper. */}
      <div
        style={{
          clipPath: `url(#${outline})`,
          backgroundColor: `var(--${stock})`,
        }}
      />
    </div>
  );
}

interface TornPaperProps {
  stock: Stock;
  seed: number;
  /** Width / height of the scrap; keeps the tear from stretching. */
  ratio: number;
  className?: string;
  depth?: number;
  children?: ReactNode;
}

/** A loose scrap of paper, torn on every side. */
export function TornPaper({
  stock,
  seed,
  ratio,
  className,
  depth,
  children,
}: TornPaperProps) {
  // Drawn large so that whole units are still finer than a pixel.
  const height = 1200;
  const width = Math.round(height * ratio);
  return (
    <div
      className={clsx(styles.scrap, className)}
      data-depth={depth}
      data-unfold=""
    >
      <span className={styles.fall} data-fall="" />
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={tornScrap(width, height, seed, 14, 14)} fill="#faf5ec" />
        <path
          d={tornScrap(width, height, seed + 3, 12, 24)}
          fill={`var(--${stock})`}
        />
      </svg>
      {children && <div>{children}</div>}
    </div>
  );
}
