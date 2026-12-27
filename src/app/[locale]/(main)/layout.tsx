import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Cursor } from '@/components/chrome/Cursor';
import { Masthead } from '@/components/chrome/Masthead';
import { Rail } from '@/components/chrome/Rail';
import { MotionStage } from '@/components/motion/MotionStage';
import { LOCALES } from '@/constants/i18n';

export default async function MainLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: (typeof LOCALES)[number] }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('nav');

  return (
    <>
      <a
        href="#about"
        className="label sr-only z-[100] bg-ink px-5 py-4 text-parchment focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t('skip')}
      </a>
      <Masthead name="Oleh Proidakov" />
      <Rail />
      <main>{children}</main>
      <div
        className="bg-noise pointer-events-none fixed inset-0 z-[60] opacity-[0.05]"
        aria-hidden="true"
      />
      <Cursor />
      <MotionStage />
    </>
  );
}
