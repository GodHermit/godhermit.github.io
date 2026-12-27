import { setRequestLocale } from 'next-intl/server';
import { Beyond } from '@/components/sections/Beyond';
import { Contact } from '@/components/sections/Contact';
import { Craft } from '@/components/sections/Craft';
import { Hero } from '@/components/sections/Hero';
import { LOCALES } from '@/constants/i18n';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: (typeof LOCALES)[number] }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Beyond />
      <Craft />
      <Contact />
    </>
  );
}
