'use client';

import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { useId, useState } from 'react';
import { encipher, toKeys } from '@/lib/enigma';
import styles from './Projects.module.css';

/** Three rotors, a keyboard and a lampboard, reduced to letters on paper. */
export function EnigmaMachine() {
  const t = useTranslations('projects');
  const id = useId();
  const [secret, setSecret] = useState('Love conquers all');
  const { text, windows } = encipher(toKeys(secret));

  return (
    <div className={styles.figure}>
      <div className={styles.rotors} aria-hidden="true">
        {windows.map((letter, i) => (
          <span key={i} className={styles.rotor}>
            <span key={letter} className={styles.rotorLetter}>
              {letter}
            </span>
          </span>
        ))}
      </div>
      <label htmlFor={id} className="annotation">
        {t('enigmaInput')}
      </label>
      <input
        id={id}
        className={styles.keys}
        value={secret}
        maxLength={20}
        autoComplete="off"
        autoCapitalize="characters"
        autoCorrect="off"
        spellCheck={false}
        onChange={event => setSecret(event.target.value)}
      />
      <p id={`${id}-output`} className={clsx('annotation', styles.cipherLabel)}>
        {t('enigmaOutput')}
      </p>
      <output
        htmlFor={id}
        aria-labelledby={`${id}-output`}
        className={styles.cipher}
      >
        {text.match(/.{1,5}/g)?.join(' ') ?? '\u00a0'}
      </output>
    </div>
  );
}
