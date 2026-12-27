import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { LOCALES } from '@/constants/i18n';
import { pageMetadata } from '@/lib/metadata';
import { Document } from './Document';

type Locale = (typeof LOCALES)[number];

interface LocaleProps {
  params: Promise<{ locale: Locale }>;
}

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

  return (
    <Document locale={locale}>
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
    </Document>
  );
}
