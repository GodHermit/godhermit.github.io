import { GoogleAnalytics } from '@next/third-parties/google';
import { clsx } from 'clsx';
import {
  IBM_Plex_Mono,
  Manrope,
  Marck_Script,
  Playfair,
} from 'next/font/google';
import type { ReactNode } from 'react';
import type { LOCALES } from '@/constants/i18n';
import { profile } from '@/content/profile';
import './global.css';

// Only the Latin files are preloaded. Cyrillic and Latin Extended are declared
// as well and fetched by the browser when a translation needs them.
const display = Playfair({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
  variable: '--font-display',
  fallback: ['Didot', 'Georgia', 'serif'],
});

const sans = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  preload: false,
});

const mono = IBM_Plex_Mono({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  preload: false,
});

const hand = Marck_Script({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-hand',
  preload: false,
});

interface DocumentProps {
  locale: (typeof LOCALES)[number];
  children: ReactNode;
}

/** Everything around the content of a page: fonts, styles, and what search engines read. */
export function Document({ locale, children }: DocumentProps) {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Oleh Proidakov',
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    jobTitle: 'Full-Stack Developer',
    sameAs: [profile.github, profile.linkedin, profile.telegram],
  };

  return (
    // Browser extensions mark these two elements before React arrives; that is no error.
    <html
      suppressHydrationWarning
      lang={locale}
      className={clsx(
        display.variable,
        sans.variable,
        mono.variable,
        hand.variable
      )}
    >
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        {children}
        <GoogleAnalytics gaId="G-3K2LVX6MD1" />
      </body>
    </html>
  );
}
