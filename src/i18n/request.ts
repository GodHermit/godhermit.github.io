import { getRequestConfig } from 'next-intl/server';
import { LOCALES } from '@/constants/i18n';

type Locale = (typeof LOCALES)[number];

const isLocale = (value: unknown): value is Locale =>
  LOCALES.includes(value as Locale);

export default getRequestConfig(async ({ locale, requestLocale }) => {
  // `locale` is only set when it is passed explicitly, e.g. getMessages({locale});
  // the one from the URL arrives as `requestLocale`.
  const requested = locale ?? (await requestLocale);
  const resolved = isLocale(requested) ? requested : LOCALES[0];

  return {
    locale: resolved,
    messages: (await import(`../messages/${resolved}.json`)).default,
  };
});
