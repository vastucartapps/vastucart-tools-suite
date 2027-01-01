import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { validateLocale } from '@/lib/utils/translations';
import { planetImage } from '@/lib/astrology/dynamic-art';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';
import { HowWeCalculate, ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner } from '@/components/heritage';
import { BirthAstroForm } from '@/components/heritage/BirthAstroForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;
interface Props { params: Promise<{ locale: string }>; }

const DASHA_DURATIONS = [
  { id: 'ketu', en: 'Ketu', hi: 'केतु', y: '7 yrs' },
  { id: 'venus', en: 'Venus', hi: 'शुक्र', y: '20 yrs' },
  { id: 'sun', en: 'Sun', hi: 'सूर्य', y: '6 yrs' },
  { id: 'moon', en: 'Moon', hi: 'चंद्र', y: '10 yrs' },
  { id: 'mars', en: 'Mars', hi: 'मंगल', y: '7 yrs' },
  { id: 'rahu', en: 'Rahu', hi: 'राहु', y: '18 yrs' },
  { id: 'jupiter', en: 'Jupiter', hi: 'गुरु', y: '16 yrs' },
  { id: 'saturn', en: 'Saturn', hi: 'शनि', y: '19 yrs' },
  { id: 'mercury', en: 'Mercury', hi: 'बुध', y: '17 yrs' },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.astrology.mahadasha' });
  return {
    title: { absolute: t('meta.title') },
    description: t('description'),
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/mahadasha' : `/${locale}/tools/mahadasha`,
      languages: { en: '/tools/mahadasha', hi: '/hi/tools/mahadasha', 'x-default': '/tools/mahadasha' },
    },
    openGraph: {
      title: t('meta.title'), description: t('description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/mahadasha' : `https://www.vastucart.in/${locale}/tools/mahadasha`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/mahadasha/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('description'), images: ['https://www.vastucart.in/images/blog/mahadasha/hero.webp'] },
  };
}

export default async function MahadashaPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.mahadasha' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/mahadasha' : 'https://www.vastucart.in/tools/mahadasha';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph locale={locale} toolSlug="mahadasha" toolName={t('meta.title')} toolDescription={t('description')} categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'} categorySlug="astrology" faqs={faqs} heroImageUrl="https://www.vastucart.in/images/blog/mahadasha/hero.webp" />
      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/mahadasha/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'महादशा' : 'Mahadasha'}</span>
            </nav>
            <p className="b1-eye">{isHi ? '120-वर्षीय विंशोत्तरी दशा' : 'Vimshottari Dasha Timeline'}</p>
            <h1 className="b1-h1">{isHi ? 'महादशा व अंतर्दशा कैलकुलेटर' : 'Mahadasha Calculator'}</h1>
            <p className="b1-sub">{isHi ? 'जन्म नक्षत्र से अपनी वर्तमान महादशा, अंतर्दशा, जन्म-शेष दशा और संपूर्ण 120-वर्षीय ग्रह दशा समयरेखा सटीक तिथियों सहित जानें।' : 'Calculate your exact Vimshottari Mahadasha, expandable Antardasha sub-periods, balance at birth & 120-year planetary timeline.'}</p>
          </div>
        </div>
      </section>
      <div className="vc-trust-strip" role="list"><div className="ts-wrap"><div className="vc-trust-row">
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span>{isHi ? '120-वर्षीय सटीक क्रम' : '120-year Vimshottari'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'विस्तृत अंतर्दशा सहित' : 'Expandable Antardashas'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निजी और निशुल्क' : 'Private on this device'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'लाहिरी अयनांश' : 'Lahiri ayanamsa'}</span></span>
      </div></div></div>
      <section className="b1-form-wrap"><div className="ts-wrap">
        <BirthAstroForm locale={locale} slug="mahadasha" imageSrc="/images/dynamic/tools/mahadasha/hero.webp" eyebrow={isHi ? '01 · सटीक जन्म विवरण दर्ज करें' : '01 · Enter Birth Date, Time & Place'} ctaLabel={isHi ? 'मेरी महादशा देखें →' : 'Calculate Mahadasha →'} busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'} privacyNote={isHi ? 'महादशा जन्म के चंद्र नक्षत्र पर आधारित होती है — डेटा आपके डिवाइस पर सुरक्षित रहता है।' : 'Mahadasha starts from your birth Moon nakshatra and stays strictly private.'} />
      </div></section>
      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'विंशोत्तरी दशा क्रम (120 वर्ष)' : 'Vimshottari Cycle — 9 Periods'}</h2><span className="ln r" /></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12 }}>
          {DASHA_DURATIONS.map((p) => (
            <article key={p.id} className="b1-lux" style={{ padding: '14px 10px', textAlign: 'center' }}>
              <img src={planetImage(p.id)} alt={p[locale]} loading="lazy" style={{ width: 58, height: 58, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 8px', border: '1.5px solid #dfbe83', display: 'block' }} />
              <strong style={{ display: 'block', fontFamily: 'var(--vc-font-serif)', fontSize: 16, color: 'var(--vc-oxblood)' }}>{p[locale]}</strong>
              <span style={{ fontSize: 11.5, color: 'var(--vc-gold-aa)', fontWeight: 700 }}>{p.y}</span>
            </article>
          ))}
        </div>
      </div></section>
      <HowWeCalculate heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'} subtitle={isHi ? 'जन्म के चंद्र नक्षत्र से प्रारंभिक ग्रह और शेष दशा निकाली जाती है, फिर 120-वर्षीय विंशोत्तरी क्रम जुड़ता है।' : 'We compute your Moon’s exact nakshatra balance at birth, then sequence all 9 Mahadashas and their 9 Antardasha sub-periods.'} steps={[{ number: '1', title: isHi ? 'चंद्र नक्षत्र' : 'Moon nakshatra', description: isHi ? 'नक्षत्र स्वामी पहली महादशा तय करता है।' : 'Your birth star’s ruler sets the opening period.' }, { number: '2', title: isHi ? 'जन्म-शेष दशा' : 'Balance at birth', description: isHi ? 'नक्षत्र में बचे अंश से शेष वर्ष-माह-दिन।' : 'Compute exact remaining years, months & days.' }, { number: '3', title: isHi ? 'अंतर्दशा विस्तार' : 'Sub-period drill-down', description: isHi ? 'किसी भी महादशा पर क्लिक कर 9 अंतर्दशा देखें।' : 'Expand any Mahadasha to inspect all 9 Antardashas.' }]} considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'} considers={isHi ? ['लाहिरी अयनांश चंद्र देशांतर', 'संपूर्ण 9 महादशा + 9 अंतर्दशा', 'करियर, संबंध व उपाय मार्गदर्शन'] : ['Exact sidereal Moon longitude', 'Interactive Mahadasha → Antardasha', 'Themes, positives, challenges & remedies']} limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'} limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। दशा का वास्तविक फल आपकी कुंडली के ग्रह बल पर भी निर्भर करता है।' : 'For educational and informational purposes only — planetary strength & house lordship shape each period’s results.'} samplePlate="120 YRS" sampleTiles={[{ ch: 'M', val: 16 }, { ch: 'A', val: 2 }, { ch: 'Y', val: 9 }]} sampleCoreNumber="9" />
      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}><ToolTakeaway slug="mahadasha" locale={locale} /></div>
      <FAQSection variant="heritage" eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'} title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'} intro={isHi ? 'महादशा, अंतर्दशा, और ग्रह दशा अवधि से जुड़े सामान्य प्रश्न।' : 'Common questions on Vimshottari Mahadasha & sub-periods.'} faqs={faqs} helpCard={{ title: isHi ? 'दशा का करियर प्रभाव?' : 'See career dasha timing?', description: isHi ? 'दशम भाव व विंशोत्तरी दशा से नौकरी/व्यापार समय देखें।' : 'Inspect upcoming career & promotion windows in Career Predictor.', ctaLabel: isHi ? 'करियर भविष्यवाणी खोलें' : 'Open Career Predictor', ctaHref: isHi ? '/hi/tools/career-predictor' : '/tools/career-predictor' }} />
      <ShareToolOrResult mode="tool" heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'} subtitle={isHi ? 'यह निशुल्क विंशोत्तरी महादशा कैलकुलेटर मित्रों व परिवार के साथ साझा करें ताकि वे भी अपनी वर्तमान दशा, अंतर्दशा अवधि और 120-वर्षीय ग्रह समयरेखा निशुल्क देख सकें। सभी गणनाएँ आपके डिवाइस पर निजी रहती हैं।' : 'Share this free Vimshottari Mahadasha calculator with family and friends so they can explore their active planetary period, expandable Antardasha sub-periods, and full 120-year timeline privately on their own device.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'महादशा कैलकुलेटर' : 'Mahadasha Calculator'} cardSub={isHi ? '120-वर्षीय दशा व अंतर्दशा' : 'Vimshottari Periods'} cardImageSrc="/images/dynamic/tools/mahadasha/hero.webp" shareUrl={toolUrl} shareText={isHi ? 'अपनी वर्तमान महादशा और अंतर्दशा निशुल्क जानें:' : 'Calculate your Vimshottari Mahadasha & Antardasha free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'} subtitle={isHi ? 'जन्म कुंडली, साढ़े साती, करियर और रत्न सलाहकार भी देखें।' : 'Explore Kundli, Sade Sati, Career Predictor & Gemstone Recommender.'} variant="four-up" items={[{ id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'D-1, D-9, D-10 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }, { id: 'sade-sati', name: isHi ? 'साढ़े साती' : 'Sade Sati', description: isHi ? 'शनि साढ़े साती चरण।' : 'Saturn transit phases.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/sade-sati' : '/tools/sade-sati', imageSrc: '/images/dynamic/tools/sade-sati/hero.webp' }, { id: 'career-predictor', name: isHi ? 'करियर भविष्यवाणी' : 'Career Predictor', description: isHi ? 'दशा अनुसार करियर समय।' : 'Job vs business timing.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/career-predictor' : '/tools/career-predictor', imageSrc: '/images/blog/career-predictor/hero.webp' }, { id: 'gemstone-recommender', name: isHi ? 'रत्न सलाहकार' : 'Gemstone Recommender', description: isHi ? 'लग्न अनुसार शुभ रत्न।' : 'Ascendant stone guide.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/gemstone-recommender' : '/tools/gemstone-recommender', imageSrc: '/images/blog/gemstone-recommender/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only. Based on traditional Vedic astrology principles.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
