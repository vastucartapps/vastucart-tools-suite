import { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
// Sync JSON import used by generateMetadata only — see comment there for why.
import enMessages from '@/i18n/messages/en.json';
import hiMessages from '@/i18n/messages/hi.json';
import { ArrowRight, Sparkles, Eye, Languages, Gift, Calculator, Star, Home, Calendar, Clock, HelpCircle } from 'lucide-react';
import { ToolIcon } from '@/components/ui/tool-icon';
import {
  TOOL_CATEGORIES,
  CATEGORY_NAMES,
  CATEGORY_DESCRIPTIONS,
  getActiveTools,
} from '@/config/tools';
import { toolCategoryPath } from '@/config/routes';
import {
  getToolTranslation,
  formatSlugToTitle,
  validateLocale,
} from '@/lib/utils/translations';
import { NameStoryCTA } from '@/components/home/NameStoryCTA';
import { HomePageEntityGraph } from '@/components/seo/entity-graph';
import { buildSocialMetadata } from '@/lib/seo/social-metadata';
import { getHomeFaqs } from '@/lib/seo/home-faqs';

// Icon mapping for categories
const CATEGORY_ICONS = {
  numerology: Calculator,
  astrology: Star,
  vastu: Home,
  muhurat: Calendar,
} as const;

// ISR: regenerate static HTML at most once per hour. Tool catalog and copy
// change rarely, so a fresh build per hour is plenty. Without this, Vercel
// SSRs the page cold on every request (TTFB ~3s from India via IAD1).
export const revalidate = 3600;

interface Props {
  params: Promise<{ locale: string }>;
}

// Metadata uses a synchronous JSON read rather than awaiting
// getTranslations — see [locale]/layout.tsx for the full explanation of why.
// Short version: async metadata fetches make Next flush <head> before the
// <title>/<meta> arrive, so the tags end up in <body>, invisible to non-JS
// crawlers.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const messages = locale === 'hi' ? hiMessages : enMessages;
  const m = messages.metadata;

  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: {
      canonical: locale === 'en' ? '/' : `/${locale}`,
      languages: {
        en: '/',
        hi: '/hi',
        'x-default': '/',
      },
    },
    ...buildSocialMetadata({
      title: m.title,
      description: m.description,
      url: locale === 'en' ? 'https://www.vastucart.in' : `https://www.vastucart.in/${locale}`,
      locale,
    }),
  };
}

export default async function HomePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  const t = await getTranslations({ locale, namespace: 'home' });
  const tTools = await getTranslations({ locale, namespace: 'tools' });
  const tMeta = await getTranslations({ locale, namespace: 'metadata' });

  const features = [
    { id: 'accurate', icon: Sparkles },
    { id: 'transparent', icon: Eye },
    { id: 'bilingual', icon: Languages },
    { id: 'free', icon: Gift },
  ];

  // Tools list for the homepage's ItemList JSON-LD. Sharing @ids with the
  // per-tool detail pages lets Google merge the home reference with the
  // canonical tool entity rather than treating it as a duplicate node.
  const allActiveTools = getActiveTools();
  const toolsForGraph = allActiveTools.map((tool) => {
    const category = TOOL_CATEGORIES.find((c) => c.id === tool.category)!;
    const fallbackTitle = formatSlugToTitle(tool.slug);
    const name = getToolTranslation(
      tTools,
      category.translationKey,
      tool.translationKey,
      'shortTitle',
      fallbackTitle
    );
    const description = getToolTranslation(
      tTools,
      category.translationKey,
      tool.translationKey,
      'description',
      ''
    );
    return {
      name,
      slug: tool.slug,
      description: description || undefined,
      applicationSubCategory:
        tool.category === 'numerology' ? 'Numerology Calculator' :
        tool.category === 'astrology' ? 'Astrology Tool' :
        tool.category === 'vastu' ? 'Vastu Tool' :
        'Muhurat Tool',
    };
  });

  // Brand-level FAQ — both UI and FAQPage JSON-LD via HomePageEntityGraph.
  const homeFaqs = getHomeFaqs(locale);

  return (
    <div className="min-h-screen bg-cream-50 pattern-zodiac-subtle">
      <HomePageEntityGraph
        locale={locale}
        title={tMeta('title')}
        description={tMeta('description')}
        tools={toolsForGraph}
        faqs={homeFaqs}
      />
      {/* Hero Section with Name Story CTA */}
      <section className="relative py-12 md:py-24 overflow-hidden bg-gradient-to-br from-cream-50/80 via-deepteal-50/30 to-cream-100/80">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Animated gradient orbs - richer colors */}
          <div className="absolute top-10 md:top-20 left-5 md:left-10 w-48 md:w-72 h-48 md:h-72 rounded-full bg-gradient-to-br from-deepteal-400 to-deepteal-600 opacity-15 blur-3xl animate-float" />
          <div
            className="absolute bottom-10 md:bottom-20 right-5 md:right-10 w-48 md:w-72 h-48 md:h-72 rounded-full bg-gradient-to-br from-warmaccent-400 to-warmaccent-600 opacity-15 blur-3xl animate-float"
            style={{ animationDelay: '3s' }}
          />
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 pattern-dots opacity-30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-display-2 md:text-display-1 font-bold text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-deepteal-600 to-warmaccent-500 bg-clip-text text-transparent">
                {t('hero.title')}
              </span>
            </h1>
            <p className="text-body-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
              {t('hero.subtitle')}
            </p>

            {/* Name Story CTA - integrated into hero */}
            <NameStoryCTA locale={locale} />
          </div>
        </div>
      </section>

      {/* Separator between Hero and Tools */}
      <div className="section-separator-lotus">
        <span className="lotus-icon"></span>
      </div>

      {/* Tool Categories */}
      <section className="pt-8 pb-16 bg-cream-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {TOOL_CATEGORIES.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.id];

            return (
              <div key={category.id} className="mb-16 last:mb-0">
                {/* Category Header - Responsive */}
                <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
                  <div
                    className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg flex-shrink-0`}
                  >
                    <CategoryIcon className="w-5 h-5 md:w-7 md:h-7 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-lg md:text-2xl font-bold text-gray-900">
                      {CATEGORY_NAMES[category.id][locale]}
                    </h2>
                    <p className="text-sm md:text-base text-gray-600 line-clamp-1 md:line-clamp-none">
                      {CATEGORY_DESCRIPTIONS[category.id][locale]}
                    </p>
                  </div>
                </div>

                {/* Tools Grid - 2 cols on mobile */}
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                  {category.tools.map((tool) => {
                    const fallbackTitle = formatSlugToTitle(tool.slug);
                    const title = getToolTranslation(
                      tTools,
                      category.translationKey,
                      tool.translationKey,
                      'shortTitle',
                      fallbackTitle
                    );
                    const description = getToolTranslation(
                      tTools,
                      category.translationKey,
                      tool.translationKey,
                      'description',
                      ''
                    );

                    // For inactive tools, show a non-clickable card with "Coming Soon"
                    if (!tool.isActive) {
                      return (
                        <div
                          key={tool.slug}
                          className="relative bg-gray-50 rounded-xl md:rounded-2xl p-3 md:p-5 border border-gray-200 opacity-75"
                        >
                          <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4 text-center md:text-left">
                            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gray-200 flex items-center justify-center text-lg md:text-2xl flex-shrink-0 grayscale">
                              <ToolIcon name={tool.icon} className="w-5 h-5 md:w-6 md:h-6 text-deepteal-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-500 text-sm md:text-base">
                                {title}
                              </h3>
                              <p className="hidden md:block text-sm text-gray-500 line-clamp-2 mt-1">
                                {description}
                              </p>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 mt-2 md:mt-3 px-2 py-0.5 bg-gray-200 text-gray-600 text-xs font-medium rounded-full">
                            <Clock className="w-3 h-3" />
                            {locale === 'en' ? 'Soon' : 'जल्द'}
                          </span>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={tool.slug}
                        href={`/tools/${tool.slug}`}
                        className="group bg-white rounded-xl md:rounded-2xl p-3 md:p-5 shadow-elevation-2 border border-transparent transition-all duration-200 hover:shadow-elevation-3 hover:-translate-y-0.5 hover:border-deepteal-200"
                      >
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4 text-center md:text-left">
                          {/* Styled icon container */}
                          <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-deepteal-50 to-deepteal-100 flex items-center justify-center flex-shrink-0 shadow-sm transition-transform duration-200 group-hover:scale-105">
                            <ToolIcon name={tool.icon} className="w-5 h-5 md:w-6 md:h-6 text-deepteal-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 group-hover:text-deepteal-600 transition-colors text-sm md:text-base">
                              {title}
                            </h3>
                            <p className="hidden md:block text-sm text-gray-500 line-clamp-2 mt-1">
                              {description}
                            </p>
                          </div>
                          <ArrowRight className="hidden md:block w-5 h-5 text-gray-500 group-hover:text-deepteal-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
                        </div>

                        {tool.isPremium && (
                          <span className="inline-block mt-2 md:mt-3 px-2 py-0.5 bg-gradient-to-r from-warmaccent-500 to-warmaccent-600 text-white text-xs font-medium rounded-full shadow-sm">
                            PRO
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>

                {/* View All Link */}
                <div className="mt-6 text-center">
                  <Link
                    href={toolCategoryPath(category.id)}
                    className="inline-flex items-center gap-2 text-deepteal-600 hover:text-deepteal-700 font-medium transition-colors"
                  >
                    {locale === 'en'
                      ? `View all ${CATEGORY_NAMES[category.id].en} tools`
                      : `सभी ${CATEGORY_NAMES[category.id].hi} टूल्स देखें`}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider-ornate">
        <span className="text-deepteal-400 text-2xl">&#10022;</span>
      </div>

      {/* Features Section */}
      <section className="py-10 md:py-16 bg-cream-100/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl md:text-heading-1 font-bold text-center text-gray-900 mb-8 md:mb-12">
            {locale === 'en' ? 'Why Choose Us?' : 'हमें क्यों चुनें?'}
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 stagger-children">
            {features.map((feature) => {
              const FeatureIcon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 text-center shadow-elevation-2 border border-transparent transition-all duration-200 hover:shadow-elevation-3 hover:border-deepteal-100"
                >
                  <div className="relative w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-5">
                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-xl md:rounded-2xl bg-gradient-to-br from-deepteal-400 to-warmaccent-400 opacity-20 blur-lg" />
                    <div className="relative w-full h-full rounded-xl md:rounded-2xl bg-gradient-to-br from-deepteal-500 to-warmaccent-500 flex items-center justify-center shadow-lg">
                      <FeatureIcon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">
                    {t(`features.${feature.id}.title`)}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed line-clamp-3 md:line-clamp-none">
                    {t(`features.${feature.id}.description`)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-deepteal-600 to-deepteal-700">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">{t('cta.title')}</h2>
          <p className="text-deepteal-100 mb-8">{t('cta.subtitle')}</p>
          <Link
            href="/tools/life-path-number"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-deepteal-700 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          >
            {t('cta.button')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Brand FAQ — emitted as FAQPage JSON-LD by HomePageEntityGraph and
          rendered visibly here for both users and crawlers. */}
      <section
        className="py-12 md:py-16 bg-cream-50/70"
        aria-labelledby="home-faq-heading"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-8 md:mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 bg-deepteal-50 text-deepteal-700 rounded-full text-sm font-medium border border-deepteal-200">
              <HelpCircle className="w-4 h-4" />
              {locale === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}
            </div>
            <h2
              id="home-faq-heading"
              className="text-2xl md:text-heading-1 font-bold text-deepteal-900 mb-3"
            >
              {locale === 'hi'
                ? 'VastuCart के बारे में सब कुछ'
                : 'Everything You Want to Know About VastuCart'}
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              {locale === 'hi'
                ? 'मुफ़्त उपयोग, सटीकता, गोपनीयता, और आप क्या प्राप्त करते हैं — सब स्पष्ट उत्तर।'
                : 'Free use, accuracy, privacy, and what you actually get — answered straight.'}
            </p>
          </header>

          <div className="bg-white rounded-2xl shadow-card border border-deepteal-100 divide-y divide-deepteal-100">
            {homeFaqs.map((faq, i) => (
              <details
                key={i}
                className="group p-5 md:p-6"
                {...(i === 0 ? { open: true } : {})}
              >
                <summary className="cursor-pointer font-semibold text-deepteal-900 list-none flex items-start justify-between gap-4">
                  <span className="text-base md:text-lg">{faq.question}</span>
                  <ArrowRight
                    className="w-5 h-5 text-deepteal-400 transition-transform group-open:rotate-90 flex-shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </summary>
                <p className="text-gray-700 leading-relaxed mt-3">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Store CTA */}
      <section className="py-12 bg-cream-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-warmaccent-50 to-warmaccent-100 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {locale === 'en'
                  ? 'Looking for Vastu Products?'
                  : 'वास्तु उत्पाद खोज रहे हैं?'}
              </h2>
              <p className="text-gray-600">
                {locale === 'en'
                  ? 'Explore authentic yantras, gemstones, and spiritual items at our store.'
                  : 'हमारे स्टोर पर प्रामाणिक यंत्र, रत्न और आध्यात्मिक वस्तुएं देखें।'}
              </p>
            </div>
            <a
              href="https://store.vastucart.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 px-6 py-3 bg-gradient-to-r from-warmaccent-500 to-warmaccent-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              {locale === 'en' ? 'Visit VastuCart Store' : 'वास्तुकार्ट स्टोर देखें'}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
