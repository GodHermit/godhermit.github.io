import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { NotFound } from '@/components/sections/NotFound';
import { notFoundMetadata } from '@/lib/metadata';
import { Document } from './[locale]/Document';

export { viewport } from './[locale]/layout';

export const generateMetadata = () => notFoundMetadata('en');

/**
 * Exported as `404.html`, for addresses outside every language.
 *
 * Next also renders this inside every other page, in case that page turns out to be
 * missing. So it must not call `setRequestLocale`, which would turn those pages English,
 * and the provider gets every value here instead of looking them up for the request.
 */
export default async function RootNotFound() {
  const { nav } = await getMessages({ locale: 'en' });

  return (
    <Document locale="en">
      <NextIntlClientProvider
        locale="en"
        messages={{ nav }}
        formats={null}
        now={new Date()}
        timeZone="UTC"
      >
        {await NotFound({ locale: 'en' })}
      </NextIntlClientProvider>
    </Document>
  );
}
