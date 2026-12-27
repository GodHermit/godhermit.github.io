'use client';

import { useEffect, useState } from 'react';
import styles from './Hero.module.css';

/**
 * One line about Oleh, a different one on each visit. The pages are static, so the
 * draw happens in the browser; the line fades in late enough to hide the swap, and
 * without a script the first one simply stays.
 */
export function Phrase({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(Math.floor(Math.random() * phrases.length));
  }, [phrases.length]);

  // The key restarts the fade, so a late draw never swaps a line already in view.
  return (
    <p key={index} className={styles.phrase}>
      {phrases[index]}
    </p>
  );
}
