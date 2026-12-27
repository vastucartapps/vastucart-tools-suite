import { Sparkles } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import BhagyodayaCalculator from './calculator';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';
import { LegalDisclaimerServer } from '@/components/tools/legal-disclaimer-server';

type Props = {
  params: Promise<{ locale: string }>;
};

// ISR: tool pages are deterministic shells — calculations run client-side
// and inputs aren't part of the URL, so the rendered HTML is stable.
export const revalidate = 3600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'bhagyodaya' });

  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    authors: [{ name: 'VastuCart' }],
    creator: 'VastuCart',
    publisher: 'VastuCart',
    alternates: {
      canonical: locale === 'en' ? '/tools/bhagyodaya-year' : `/${locale}/tools/bhagyodaya-year`,
      languages: {
        en: '/tools/bhagyodaya-year',
        hi: '/hi/tools/bhagyodaya-year',
        'x-default': '/tools/bhagyodaya-year',
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      url: locale === 'en' ? `https://www.vastucart.in/tools/bhagyodaya-year` : `https://www.vastucart.in/${locale}/tools/bhagyodaya-year`,
      siteName: 'VastuCart',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      type: 'website',
      images: [{
        url: `https://www.vastucart.in/images/blog/bhagyodaya-year/hero.webp`,
        width: 1200,
        height: 630,
        alt: t('meta.title'),
      }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@vastucart',
      creator: '@vastucart',
      title: t('meta.title'),
      description: t('meta.description'),
      images: [`https://www.vastucart.in/images/blog/bhagyodaya-year/hero.webp`],
    },
  };
}

export default async function BhagyodayaPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'bhagyodaya' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];

  const translations = {
    title: t('calculator.title'),
    dateOfBirth: t('calculator.dateOfBirth'),
    name: t('calculator.name'),
    nameOptional: t('calculator.nameOptional'),
    calculate: t('calculator.calculate'),
    calculating: t('calculator.calculating'),
    results: {
      title: t('results.title'),
      coreNumbers: t('results.coreNumbers'),
      lifePathNumber: t('results.lifePathNumber'),
      birthDayNumber: t('results.birthDayNumber'),
      destinyNumber: t('results.destinyNumber'),
      currentAge: t('results.currentAge'),
      primaryBhagyodaya: t('results.primaryBhagyodaya'),
      fortuneYear: t('results.fortuneYear'),
      fortuneYears: t('results.fortuneYears'),
      pinnacles: t('results.pinnacles'),
      challenges: t('results.challenges'),
      saturnReturn: t('results.saturnReturn'),
      jupiterCycles: t('results.jupiterCycles'),
      currentYear: t('results.currentYear'),
      lifePhase: t('results.lifePhase'),
      upcomingPeaks: t('results.upcomingPeaks'),
      timeline: t('results.timeline'),
      major: t('results.major'),
      moderate: t('results.moderate'),
      minor: t('results.minor'),
      current: t('results.current'),
      past: t('results.past'),
      future: t('results.future'),
      preparation: t('results.preparation'),
      opportunities: t('results.opportunities'),
      howToOvercome: t('results.howToOvercome'),
    },
    placeholders: {
      day: t('calculator.placeholders.day'),
      month: t('calculator.placeholders.month'),
      year: t('calculator.placeholders.year'),
      name: t('calculator.placeholders.name'),
    },
    months: [
      t('months.january'),
      t('months.february'),
      t('months.march'),
      t('months.april'),
      t('months.may'),
      t('months.june'),
      t('months.july'),
      t('months.august'),
      t('months.september'),
      t('months.october'),
      t('months.november'),
      t('months.december'),
    ],
  };

  return (
    <div className="min-h-screen bg-cream-50 pattern-zodiac">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="bhagyodaya-year"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={locale === 'hi' ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/bhagyodaya-year/hero.webp"
      />

      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-warmaccent-500 to-warmaccent-600 rounded-2xl mb-4 shadow-lg"><Sparkles className="w-8 h-8" aria-hidden="true" /></div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            {t('meta.title')}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t('meta.description')}</p>
        </header>

        {/* Calculator */}
        <BhagyodayaCalculator locale={locale} translations={translations} />
        <ToolTakeaway slug="bhagyodaya-year" locale={locale as 'en' | 'hi'} />

        {/* Info Section */}
        <section className="mt-12 bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('info.title')}</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed">{t('info.description')}</p>

            <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">
              {t('info.whatIsTitle')}
            </h3>
            <p className="text-gray-600 leading-relaxed">{t('info.whatIsDescription')}</p>

            <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">
              {t('info.howItWorksTitle')}
            </h3>
            <p className="text-gray-600 leading-relaxed">{t('info.howItWorksDescription')}</p>

            <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">
              {t('info.componentsTitle')}
            </h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>{t('info.component1')}</li>
              <li>{t('info.component2')}</li>
              <li>{t('info.component3')}</li>
              <li>{t('info.component4')}</li>
              <li>{t('info.component5')}</li>
            </ul>
          </div>

          {/* Blog Link */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <Link
              href="/blog/bhagyodaya-year-calculator-personal-cycle"
              className="inline-flex items-center gap-2 text-deepteal-600 hover:text-deepteal-700 font-medium transition-colors"
            >
              <span>{locale === 'en' ? 'Read Complete Guide' : 'पूरी गाइड पढ़ें'}</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </section>

        {/* FAQ Section */}
        <div className="mt-8">
          <FAQSection
            faqs={t.raw('faqs') as Array<{question: string; answer: string}>}
            title={locale === 'en' ? 'Frequently Asked Questions' : 'अक्सर पूछे जाने वाले प्रश्न'}
          />
        </div>

        {/* Legal Disclaimer */}
        <LegalDisclaimerServer locale={locale} />
      </div>
    </div>
  );
}
