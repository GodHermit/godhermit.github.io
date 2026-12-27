import { setRequestLocale } from 'next-intl/server';
import { NotFound } from '@/components/sections/NotFound';
import { LOCALES } from '@/constants/i18n';
import { notFoundMetadata } from '@/lib/metadata';

interface LocaleProps {
  params: Promise<{ locale: (typeof LOCALES)[number] }>;
}

export async function generateMetadata({ params }: LocaleProps) {
  const { locale } = await params;
  return notFoundMetadata(locale);
}

/**
 * Exported as `uk/404.html` and so on. Cloudflare answers a missing address with the
 * nearest `404.html` above it, so everything under `/uk/` gets the Ukrainian one.
 */
export default async function LocaleNotFoundPage({ params }: LocaleProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return NotFound({ locale });
}
