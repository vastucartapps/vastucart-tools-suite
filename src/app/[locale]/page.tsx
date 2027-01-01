import { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import enMessages from '@/i18n/messages/en.json';
import hiMessages from '@/i18n/messages/hi.json';
import {
  TOOL_CATEGORIES,
  CATEGORY_NAMES,
  CATEGORY_DESCRIPTIONS,
  getActiveTools,
} from '@/config/tools';
import { toolCategoryPath } from '@/config/routes';
import { getToolTranslation, formatSlugToTitle, validateLocale } from '@/lib/utils/translations';
import { HomePageEntityGraph } from '@/components/seo/entity-graph';
import { buildSocialMetadata } from '@/lib/seo/social-metadata';
import { getHomeFaqs } from '@/lib/seo/home-faqs';
import { CATEGORY_HERO_ART, getToolArt } from '@/lib/tools/tool-art';
import { HomeEcosystemShowcase } from '@/components/heritage/HomeEcosystemShowcase';
import { ToolFaqGuide } from '@/components/heritage';
import { HnLotusMark, HnRibbon } from '@/components/heritage/StotraPrimitives';
import '@/components/heritage/batch1-tools.css';
import '@/components/heritage/heritage-pages.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const m = (locale === 'hi' ? hiMessages : enMessages).metadata;
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: {
      canonical: locale === 'en' ? '/' : `/${locale}`,
      languages: { en: '/', hi: '/hi', 'x-default': '/' },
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
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const tTools = await getTranslations({ locale, namespace: 'tools' });
  const tMeta = await getTranslations({ locale, namespace: 'metadata' });

  const allActiveTools = getActiveTools();
  const totalCount = allActiveTools.length + 1; // + live yoga-calculator
  const catCount = (id: string) =>
    (TOOL_CATEGORIES.find((c) => c.id === id)?.tools.filter((t) => t.isActive).length ?? 0) + (id === 'astrology' ? 1 : 0);

  const toolsForGraph = allActiveTools.map((tool) => {
    const category = TOOL_CATEGORIES.find((c) => c.id === tool.category)!;
    return {
      name: getToolTranslation(tTools, category.translationKey, tool.translationKey, 'shortTitle', formatSlugToTitle(tool.slug)),
      slug: tool.slug,
      description: getToolTranslation(tTools, category.translationKey, tool.translationKey, 'description', ''),
    };
  });

  const faqs = getHomeFaqs(locale);
  const featuredSlugs = ['kundli', 'marriage-matching', 'life-path-number', 'lo-shu-grid', 'career-predictor', 'room-advisor'];

  const featuredCards = featuredSlugs
    .map((slug) => {
      const catDef = TOOL_CATEGORIES.find((c) => c.tools.some((t) => t.slug === slug));
      const toolDef = catDef?.tools.find((t) => t.slug === slug);
      if (!catDef || !toolDef) return null;
      return {
        slug,
        title: getToolTranslation(tTools, catDef.translationKey, toolDef.translationKey, 'shortTitle', formatSlugToTitle(slug)),
        description: getToolTranslation(tTools, catDef.translationKey, toolDef.translationKey, 'description', ''),
        categoryLabel: CATEGORY_NAMES[catDef.id][locale],
        imageSrc: getToolArt(slug),
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const searchAction = isHi ? '/hi/tools' : '/tools';

  return (
    <div className="b1-stage">
      <HomePageEntityGraph
        locale={locale}
        title={tMeta('title')}
        description={tMeta('description')}
        heroImageUrl="https://www.vastucart.in/images/dynamic/tools/divisional-charts/hero-wide.webp"
        tools={toolsForGraph}
        faqs={faqs}
      />

      {/* 1. Stotra-Grade Hero w/ Live Search Bar + 2 Cream-Gold Quick-Link Cards */}
      <section className="hn-hero hn-hero--home">
        <img
          className="hn-hero-bg"
          src="/images/dynamic/tools/divisional-charts/hero-wide.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
        <div className="hn-hero-scrim" aria-hidden="true" />
        <div className="hn-hero-in">
          <div className="hn-hero-copy">
            <p className="hn-pill-eye">{isHi ? 'प्रामाणिक वैदिक ज्योतिष · अंकशास्त्र · वास्तु' : 'Classical Vedic Astrology · Numerology · Vastu'}</p>
            <h1 className="hn-hero-h1">
              {isHi ? 'स्पष्टता के साथ वैदिक कैलकुलेटर' : 'Trusted Vedic Tools for Everyday Clarity'}
            </h1>
            <p className="hn-hero-sub">
              {isHi
                ? 'जन्म कुंडली, 36-गुण विवाह मिलान, मूलांक-भाग्यांक और घर का वास्तु जांचें — बिना लॉगिन, पूर्णतः निजी और सदैव निशुल्क।'
                : 'Generate your Janam Kundli, 36-Guna Match, Life Path, Lo Shu Grid, and room Vastu checks instantly—deterministic, private, and free forever.'}
            </p>

            <form className="hn-hero-search" action={searchAction} method="get">
              <input
                name="q"
                type="search"
                placeholder={isHi ? 'कुंडली, विवाह मिलान, मूलांक या वास्तु खोजें…' : 'Search Kundli, Marriage Match, Life Path, Vastu…'}
                aria-label={isHi ? 'कैलकुलेटर खोजें' : 'Search calculators'}
              />
              <button type="submit">{isHi ? 'खोजें' : 'Search'}</button>
            </form>

            <div className="hn-qlinks">
              <Link href="/tools/kundli" className="hn-qlink">
                <span className="hn-qlink-ico" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18" /></svg>
                </span>
                <span className="hn-qlink-txt">
                  <strong>{isHi ? 'मुफ्त जन्म कुंडली' : 'Create Free Kundli'}</strong>
                  <span>{isHi ? 'लग्न, ग्रह, दशा व योग' : 'Chart, dashas & yogas'}</span>
                </span>
                <span className="hn-qlink-arr" aria-hidden="true">›</span>
              </Link>
              <Link href="/tools" className="hn-qlink">
                <span className="hn-qlink-ico" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
                </span>
                <span className="hn-qlink-txt">
                  <strong>{isHi ? `सभी ${totalCount} टूल्स` : `All ${totalCount} Calculators`}</strong>
                  <span>{isHi ? 'श्रेणी अनुसार खोजें' : 'Browse by discipline'}</span>
                </span>
                <span className="hn-qlink-arr" aria-hidden="true">›</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Embroidered Octagonal Oxblood Ribbon (Exact Stotra .st-stats!) */}
      <HnRibbon
        ariaLabel={isHi ? 'प्लेटफॉर्म सारांश' : 'VastuCart tools overview'}
        stats={[
          {
            value: String(totalCount),
            label: isHi ? 'सक्रिय टूल्स' : 'Calculators',
            href: '/tools',
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 12h3M13 12h3M8 16h8" /></svg>,
          },
          {
            value: String(catCount('astrology')),
            label: isHi ? 'ज्योतिष' : 'Astrology',
            href: toolCategoryPath('astrology'),
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="8" /><path d="M12 4v16M4 12h16" /></svg>,
          },
          {
            value: String(catCount('numerology')),
            label: isHi ? 'अंकशास्त्र' : 'Numerology',
            href: toolCategoryPath('numerology'),
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" /></svg>,
          },
          {
            value: String(catCount('vastu')),
            label: isHi ? 'वास्तु' : 'Vastu Shastra',
            href: toolCategoryPath('vastu'),
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z" /></svg>,
          },
          {
            value: String(catCount('muhurat')),
            label: isHi ? 'मुहूर्त' : 'Muhurat',
            href: toolCategoryPath('muhurat'),
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
          },
          {
            value: '₹0',
            label: isHi ? 'बिना लॉगिन' : 'Free Forever',
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>,
          },
        ]}
      />

      <div className="hn-wrap hn-wrap--end">
        {/* 3. Open-on-Canvas Brand Intro (Exact Stotra .st-intro) */}
        <section className="hn-intro" aria-labelledby="home-intro-h">
          <div className="hn-intro-l">
            <h2 id="home-intro-h">{isHi ? 'पारदर्शी वैदिक मार्गदर्शन' : 'Classical Math, Modern Clarity'}</h2>
            <div className="hn-intro-orn" aria-hidden="true">
              <span className="ln" />
              <HnLotusMark size={20} />
              <span className="ln r" />
            </div>
          </div>
          <div>
            <p>
              {isHi ? (
                <><strong>वास्तुकार्ट टूल्स सूट</strong> लाहिड़ी (चित्रापक्ष) अयनांश, मानक खगोलीय सूत्र और पारंपरिक BPHS नियमों पर आधारित है। हर परिणाम के साथ उसका सटीक ज्योतिषीय या अंकशास्त्रीय आधार दिखाया जाता है।</>
              ) : (
                <>Every calculator on <strong>VastuCart</strong> runs deterministically on Lahiri (Chitrapaksha) sidereal math, classical BPHS rules, and transparent numerology sums—showing you the exact houses, planets, and numbers behind every answer.</>
              )}
            </p>
            <p>
              {isHi
                ? 'आपके जन्म विवरण, नाम और घर के नक्शे कभी सर्वर पर सहेजे नहीं जाते। सभी मुख्य कैलकुलेटर हिंदी और अंग्रेज़ी दोनों में सदैव निशुल्क हैं।'
                : 'Your birth details, names, and room layouts never leave your browser tab. Zero accounts, zero fear-based claims, and full English & Hindi parity across the suite.'}
            </p>
          </div>
        </section>

        {/* 4. Most-Used Flagship Calculators */}
        <section className="hn-panel" aria-labelledby="home-feat-h">
          <div className="hn-panel-h">
            <h2 id="home-feat-h">
              <span style={{ color: '#b08d57', display: 'inline-flex' }}><HnLotusMark size={20} /></span>
              <span>{isHi ? 'सर्वाधिक लोकप्रिय कैलकुलेटर' : 'Most-Used Flagship Calculators'}</span>
            </h2>
            <Link href="/tools" className="hn-panel-more">{isHi ? `सभी ${totalCount} टूल्स देखें →` : `View All ${totalCount} Tools →`}</Link>
          </div>
          <div className="hn-tool-grid">
            {featuredCards.map((c, idx) => (
              <Link
                key={c.slug}
                href={`/tools/${c.slug}`}
                className={`hn-tool-card${idx === 0 ? ' hn-tool-card--obsidian' : ''}`}
              >
                <div className="hn-tool-media">
                  <img src={c.imageSrc} alt={c.title} loading={idx < 3 ? 'eager' : 'lazy'} />
                  <span className="hn-tool-cat-pill">{c.categoryLabel}</span>
                </div>
                <div className="hn-tool-body">
                  <h3 className="hn-tool-title">{c.title}</h3>
                  <p className="hn-tool-desc">{c.description}</p>
                  <div className="hn-tool-foot">
                    <span className="hn-tool-meta">{isHi ? 'निशुल्क · निजी' : 'Instant · Free'}</span>
                    <span className="hn-tool-cta">{isHi ? 'खोलें →' : 'Open →'}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Explore by Vedic Discipline */}
        <section className="hn-panel" aria-labelledby="home-cat-h">
          <div className="hn-panel-h">
            <h2 id="home-cat-h">
              <span style={{ color: '#b08d57', display: 'inline-flex' }}><HnLotusMark size={20} /></span>
              <span>{isHi ? 'विधा अनुसार अन्वेषण करें' : 'Explore by Vedic Discipline'}</span>
            </h2>
          </div>
          <div className="hn-tool-grid hn-tool-grid--4">
            {TOOL_CATEGORIES.map((cat) => (
              <Link key={cat.id} href={toolCategoryPath(cat.id)} className="hn-cat-card">
                <img src={CATEGORY_HERO_ART[cat.id]} alt={CATEGORY_NAMES[cat.id][locale]} loading="lazy" />
                <div className="hn-cat-card-scrim" aria-hidden="true" />
                <div className="hn-cat-card-body">
                  <span className="hn-cat-card-count">{isHi ? `${catCount(cat.id)} टूल्स` : `${catCount(cat.id)} Live ${catCount(cat.id) === 1 ? 'Tool' : 'Tools'}`}</span>
                  <h3 className="hn-cat-card-title">{CATEGORY_NAMES[cat.id][locale]}</h3>
                  <p className="hn-cat-card-desc">{CATEGORY_DESCRIPTIONS[cat.id][locale]}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. Compact Consultations + Store Shelves (Zero Bloated Banners!) */}
        <HomeEcosystemShowcase locale={locale} />

        {/* 7. Methodology Band (No Disclaimer on Home!) */}
        <section className="hn-cta-band" aria-labelledby="home-method-h">
          <div>
            <h2 id="home-method-h">{isHi ? 'हमारी गणना पद्धति और पारदर्शिता' : 'Our Classical Methodology & Standards'}</h2>
            <p>
              {isHi
                ? 'प्रत्येक कैलकुलेटर पारंपरिक लाहिड़ी निरयण अयनांश, मानक खगोलीय सारणियों और संतुलित दोष-भंग नियमों का पालन करता है — बिना किसी भय या छिपे शुल्क के।'
                : 'Every tool runs verified sidereal ephemeris math, classical BPHS rules, and balanced cancellation checks—written calmly in both English and Hindi.'}
            </p>
          </div>
          <div className="hn-cta-acts">
            <Link href="/about" className="hn-btn-gold">{isHi ? 'हमारे बारे में पढ़ें →' : 'About Our Standards →'}</Link>
            <Link href="/authors/vastucart-editorial" className="hn-btn-ghost">{isHi ? 'संपादकीय प्रक्रिया' : 'Editorial Process'}</Link>
          </div>
        </section>
      </div>

      {/* 8. Unified Tool-Grade Heritage Noir FAQ Section (Matching FAQPage JSON-LD!) */}
      <ToolFaqGuide
        eyebrow={isHi ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}
        heading={isHi ? 'वास्तुकार्ट के बारे में सामान्य प्रश्न' : 'Questions About VastuCart Tools'}
        intro={
          isHi
            ? 'लाहिड़ी अयनांश, निशुल्क उपयोग, डेटा गोपनीयता और हिंदी-अंग्रेज़ी सटीकता से जुड़े प्रमुख प्रश्नों के स्पष्ट उत्तर।'
            : 'Clear answers on accuracy, privacy, free forever access, classical methods, and Hindi support across every calculator.'
        }
        items={faqs.map((f) => ({ question: f.question, answer: f.answer }))}
        helpCard={{
          title: isHi ? 'कोई अन्य प्रश्न?' : 'Still Have a Question?',
          description: isHi
            ? 'हमारी टीम सामान्य सहायता, सुझाव या त्रुटि रिपोर्ट पर 1–2 कार्य दिवसों में उत्तर देती है।'
            : 'Our team replies to support enquiries, corrections, and tool ideas within 1–2 business days.',
          ctaLabel: isHi ? 'संपर्क करें' : 'Contact Support',
          ctaHref: isHi ? '/hi/contact' : '/contact',
        }}
      />
    </div>
  );
}
