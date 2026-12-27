import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { LOCALES } from '@/constants/i18n';
import { profile } from '@/content/profile';

type Locale = (typeof LOCALES)[number];

const openGraphLocales: Record<Locale, string> = {
  en: 'en_GB',
  uk: 'uk_UA',
  ro: 'ro_RO',
  it: 'it_IT',
};

/** Search and sharing tags of one language. The bare domain uses the English ones. */
export async function pageMetadata(locale: Locale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t('title');
  const social = t('social');
  const image = {
    url: `/assets/og/${locale}.jpg`,
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: t('imageAlt'),
  };

  return {
    metadataBase: new URL(profile.siteUrl),
    title,
    description: t('description'),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(LOCALES.map(l => [l, `/${l}`])),
        'x-default': '/en',
      },
    },
    icons: {
      icon: [
        { url: '/assets/favicon.ico' },
        {
          url: '/assets/favicon-32x32.png',
          type: 'image/png',
          sizes: '32x32',
        },
        {
          url: '/assets/favicon-16x16.png',
          type: 'image/png',
          sizes: '16x16',
        },
      ],
      apple: '/assets/apple-touch-icon.png',
    },
    manifest: '/manifest.json',
    openGraph: {
      title,
      description: social,
      url: `/${locale}`,
      siteName: 'Oleh Proidakov',
      locale: openGraphLocales[locale],
      alternateLocale: LOCALES.filter(l => l !== locale).map(
        l => openGraphLocales[l]
      ),
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: social,
      images: [image],
    },
  };
}

/** The same tags for an address that leads nowhere: nothing to index or share. */
export async function notFoundMetadata(locale: Locale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'notFound' });
  return {
    ...(await pageMetadata(locale)),
    title: t('metaTitle'),
    description: t('lead'),
    alternates: null,
    openGraph: null,
    twitter: null,
    robots: { index: false },
  };
}
