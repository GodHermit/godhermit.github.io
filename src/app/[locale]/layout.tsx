import { GoogleAnalytics } from '@next/third-parties/google';
import { clsx } from 'clsx';
import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import {
  IBM_Plex_Mono,
  Manrope,
  Marck_Script,
  Playfair,
} from 'next/font/google';
import { notFound } from 'next/navigation';
import { LOCALES } from '@/constants/i18n';
import { profile } from '@/content/profile';
import { pageMetadata } from '@/lib/metadata';
import './global.css';

type Locale = (typeof LOCALES)[number];

interface LocaleProps {
  params: Promise<{ locale: Locale }>;
}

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

export const viewport: Viewport = {
  themeColor: '#e8dfd2',
};

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale);
}

export function generateStaticParams() {
  return LOCALES.map(locale => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: LocaleProps & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!LOCALES.includes(locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages({ locale });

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
        <NextIntlClientProvider
          locale={locale}
          messages={{
            nav: messages.nav,
            rail: messages.rail,
            beyond: messages.beyond,
            projects: messages.projects,
          }}
        >
          {children}
        </NextIntlClientProvider>
        <GoogleAnalytics gaId="G-3K2LVX6MD1" />
      </body>
    </html>
  );
}
