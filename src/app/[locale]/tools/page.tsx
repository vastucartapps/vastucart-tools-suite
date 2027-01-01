import { DirectoryGuideBlock } from '@/components/tools/tool-guide';
import { allToolsGuide } from '@/content/tool-guides/directory';
import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { TOOL_CATEGORIES, CATEGORY_NAMES } from '@/config/tools';
import { toolCategoryPath } from '@/config/routes';
import { getToolTranslation, formatSlugToTitle, validateLocale } from '@/lib/utils/translations';
import { ToolsIndexEntityGraph } from '@/components/seo/entity-graph';
import { buildSocialMetadata } from '@/lib/seo/social-metadata';
import { getToolArt } from '@/lib/tools/tool-art';
import { ToolsDirectoryGrid, type DirectoryToolItem } from '@/components/heritage/ToolsDirectoryGrid';
import { ToolFaqGuide } from '@/components/heritage';
import { getToolsIndexFaqs } from '@/lib/seo/site-page-faqs';
import { HnBreadcrumbs, HnLotusMark, HnRibbon } from '@/components/heritage/StotraPrimitives';
import '@/components/heritage/batch1-tools.css';
import '@/components/heritage/heritage-pages.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const title =
    locale === 'en'
      ? 'Free Astrology, Numerology & Vastu Calculators | VastuCart'
      : 'मुफ्त ज्योतिष, अंक ज्योतिष और वास्तु कैलकुलेटर | VastuCart';
  const description =
    locale === 'en'
      ? 'All free Vedic tools in one place — kundli, numerology, vastu, muhurat. Instant online calculators with Hindi & English support. No login required.'
      : 'एक जगह पर सभी मुफ्त वैदिक टूल्स — कुंडली, अंक ज्योतिष, वास्तु, मुहूर्त। तत्काल ऑनलाइन कैलकुलेटर, हिंदी और अंग्रेजी में। बिना लॉगिन।';
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: locale === 'en' ? '/tools' : `/${locale}/tools`,
      languages: { en: '/tools', hi: '/hi/tools', 'x-default': '/tools' },
    },
    ...buildSocialMetadata({
      title,
      description,
      url: locale === 'en' ? 'https://www.vastucart.in/tools' : `https://www.vastucart.in/${locale}/tools`,
      locale,
    }),
  };
}

export default async function ToolsPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const tTools = await getTranslations({ locale, namespace: 'tools' });

  const directoryItems: DirectoryToolItem[] = TOOL_CATEGORIES.flatMap((cat) =>
    cat.tools
      .filter((t) => t.isActive)
      .map((t) => ({
        slug: t.slug,
        category: cat.id,
        categoryLabel: CATEGORY_NAMES[cat.id][locale],
        title: getToolTranslation(tTools, cat.translationKey, t.translationKey, 'shortTitle', formatSlugToTitle(t.slug)),
        description: getToolTranslation(tTools, cat.translationKey, t.translationKey, 'description', ''),
        inputLabel: cat.id === 'numerology' ? (isHi ? 'नाम / जन्म तिथि' : 'Name / DOB') : cat.id === 'vastu' ? (isHi ? 'दिशा / अंक' : 'Room / Door') : cat.id === 'muhurat' ? (isHi ? 'शहर व प्रकार' : 'Event & City') : (isHi ? 'जन्म विवरण' : 'Birth Details'),
        imageSrc: getToolArt(t.slug),
        featured: t.slug === 'kundli' || t.slug === 'marriage-matching',
      })),
  );

  if (!directoryItems.some((d) => d.slug === 'yoga-calculator')) {
    directoryItems.push({
      slug: 'yoga-calculator',
      category: 'astrology',
      categoryLabel: CATEGORY_NAMES.astrology[locale],
      title: isHi ? 'संपूर्ण योग कैलकुलेटर' : 'All Yogas Calculator',
      description: isHi ? 'राजयोग, धनयोग, गजकेसरी, बुधादित्य व पंच महापुरुष योगों की संपूर्ण जाँच।' : 'Detect Raj, Dhana, Gaja Kesari, Budhaditya, Pancha Mahapurusha & other classical yogas.',
      inputLabel: isHi ? 'जन्म विवरण' : 'Birth Details',
      imageSrc: getToolArt('yoga-calculator'),
    });
  }

  const faqs = getToolsIndexFaqs(locale);

  return (
    <div className="b1-stage">
      <ToolsIndexEntityGraph
        locale={locale}
        title={isHi ? 'सभी टूल्स — VastuCart' : 'All Tools — VastuCart'}
        description={isHi ? 'वैदिक ज्योतिष, अंकशास्त्र, वास्तु व मुहूर्त कैलकुलेटर।' : 'Free Vedic astrology, numerology, Vastu & Muhurat calculators.'}
        heroImageUrl="https://www.vastucart.in/images/dynamic/tools/ashtakavarga/hero-wide.webp"
        faqs={faqs.map((f) => ({ question: f.question, answer: f.answer }))}
        tools={directoryItems.map((d) => ({ name: d.title, slug: d.slug, description: d.description }))}
      />

      <section className="hn-hero hn-hero--inner">
        <img className="hn-hero-bg" src="/images/dynamic/tools/ashtakavarga/hero-wide.webp" alt="" aria-hidden="true" fetchPriority="high" />
        <div className="hn-hero-scrim" aria-hidden="true" />
        <div className="hn-hero-in">
          <div className="hn-hero-copy">
            <HnBreadcrumbs items={[{ label: isHi ? 'होम' : 'Home', href: '/' }, { label: isHi ? 'सभी टूल्स' : 'All Tools' }]} />
            <p className="hn-pill-eye">{isHi ? `${directoryItems.length} सक्रिय निशुल्क कैलकुलेटर` : `${directoryItems.length} Live Free Calculators`}</p>
            <h1 className="hn-hero-h1">{isHi ? 'सभी वैदिक, अंकशास्त्र व वास्तु टूल्स' : 'All Astrology, Numerology & Vastu Tools'}</h1>
            <p className="hn-hero-sub">{isHi ? 'तुरंत खोजें, श्रेणी चुनें और बिना लॉगिन के किसी भी कैलकुलेटर का निजी रूप से उपयोग करें।' : 'Search by name, filter by discipline, and launch any calculator instantly—private, bilingual, and free forever.'}</p>
          </div>
        </div>
      </section>

      <HnRibbon
        ariaLabel={isHi ? 'श्रेणी अनुसार टूल्स' : 'Tools by category'}
        stats={[
          {
            value: String(directoryItems.length),
            label: isHi ? 'सभी टूल्स' : 'All Tools',
            active: true,
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>,
          },
          {
            value: String(directoryItems.filter((x) => x.category === 'astrology').length),
            label: isHi ? 'ज्योतिष' : 'Astrology',
            href: toolCategoryPath('astrology'),
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="8" /><path d="M12 4v16M4 12h16" /></svg>,
          },
          {
            value: String(directoryItems.filter((x) => x.category === 'numerology').length),
            label: isHi ? 'अंकशास्त्र' : 'Numerology',
            href: toolCategoryPath('numerology'),
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" /></svg>,
          },
          {
            value: String(directoryItems.filter((x) => x.category === 'vastu').length + directoryItems.filter((x) => x.category === 'muhurat').length),
            label: isHi ? 'वास्तु व मुहूर्त' : 'Vastu & Muhurat',
            href: toolCategoryPath('vastu'),
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z" /></svg>,
          },
        ]}
      />

      <div className="hn-wrap hn-wrap--end">
        <section className="hn-panel" aria-labelledby="tools-dir-h">
          <div className="hn-panel-h">
            <h2 id="tools-dir-h">
              <span style={{ color: '#b08d57', display: 'inline-flex' }}><HnLotusMark size={20} /></span>
              <span>{isHi ? 'खोजें और फ़िल्टर करें' : 'Browse All Live Calculators'}</span>
            </h2>
          </div>
          <Suspense fallback={null}>
            <ToolsDirectoryGrid locale={locale} tools={directoryItems} />
          </Suspense>
        </section>

        <section className="hn-cta-band" aria-labelledby="tools-cta-h">
          <div>
            <h2 id="tools-cta-h">{isHi ? 'क्या आपको कोई विशिष्ट कैलकुलेटर चाहिए?' : 'Need a Specific Calculator?'}</h2>
            <p>{isHi ? 'हमारे रोडमैप के लिए नया टूल सुझाएँ या किसी मौजूदा टूल की त्रुटि रिपोर्ट करें।' : 'Suggest a classical calculator or checker for our roadmap, or flag an issue on any existing tool.'}</p>
          </div>
          <div className="hn-cta-acts">
            <Link href="/request-tool" className="hn-btn-gold">{isHi ? 'नया टूल सुझाएँ →' : 'Request a New Tool →'}</Link>
            <Link href="/report-error" className="hn-btn-ghost">{isHi ? 'त्रुटि रिपोर्ट करें' : 'Report an Issue'}</Link>
          </div>
        </section>
      </div>

      <DirectoryGuideBlock guide={allToolsGuide(locale)} />

      <ToolFaqGuide
        eyebrow={isHi ? 'सहायता व प्रश्नोत्तरी' : 'Calculator Directory FAQ'}
        heading={isHi ? 'सही कैलकुलेटर चुनने से पहले' : 'Choosing & Using VastuCart Tools'}
        intro={isHi ? 'बिना लॉगिन, बिना जन्म समय वाले टूल्स, लाहिड़ी अयनांश और निजता नीति पर प्रमुख प्रश्न।' : 'Key answers on starting points, birth-time requirements, Lahiri ayanamsa, and browser-only privacy.'}
        items={faqs}
        helpCard={{
          title: isHi ? 'कोई टूल नहीं मिला?' : 'Missing a Calculator?',
          description: isHi ? 'हमारे रोडमैप के लिए नया ज्योतिष, अंकशास्त्र या वास्तु कैलकुलेटर सुझाएँ।' : 'Tell us which Vedic calculator or checker we should build next.',
          ctaLabel: isHi ? 'नया टूल सुझाएँ' : 'Request a Tool',
          ctaHref: isHi ? '/hi/request-tool' : '/request-tool',
        }}
      />
    </div>
  );
}
