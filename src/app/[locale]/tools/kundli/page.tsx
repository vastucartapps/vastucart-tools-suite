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
import {
  HowWeCalculate,
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish,
} from '@/components/heritage';
import { BirthAstroForm } from '@/components/heritage/BirthAstroForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }>; }

const NINE_PLANETS = [
  { id: 'sun', en: 'Sun', hi: 'सूर्य' },
  { id: 'moon', en: 'Moon', hi: 'चंद्र' },
  { id: 'mars', en: 'Mars', hi: 'मंगल' },
  { id: 'mercury', en: 'Mercury', hi: 'बुध' },
  { id: 'jupiter', en: 'Jupiter', hi: 'बृहस्पति' },
  { id: 'venus', en: 'Venus', hi: 'शुक्र' },
  { id: 'saturn', en: 'Saturn', hi: 'शनि' },
  { id: 'rahu', en: 'Rahu', hi: 'राहु' },
  { id: 'ketu', en: 'Ketu', hi: 'केतु' },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.astrology.kundli' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/kundli' : `/${locale}/tools/kundli`,
      languages: { en: '/tools/kundli', hi: '/hi/tools/kundli', 'x-default': '/tools/kundli' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/kundli' : `https://www.vastucart.in/${locale}/tools/kundli`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/kundli/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/kundli/hero.webp'] },
  };
}

export default async function KundliPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.kundli' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/kundli' : 'https://www.vastucart.in/tools/kundli';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="kundli"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'}
        categorySlug="astrology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/kundli/hero.webp"
      />

      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/kundali/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'जन्म कुंडली' : 'Kundli'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'संपूर्ण वैदिक चार्ट' : 'Vedic Birth Chart'}</p>
            <h1 className="b1-h1">{isHi ? 'निशुल्क जन्म कुंडली (Kundli)' : 'Kundli — Your Vedic Birth Chart'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'उत्तर और दक्षिण भारतीय चार्ट (D-1, D-9 नवमांश, D-10 दशमांश), ग्रह स्थिति, 120-वर्षीय महादशा, योग, दोष और करियर/विवाह विश्लेषण एक साथ।'
                : 'Generate your complete Janam Kundli with North & South Indian charts, Navamsha (D-9), Dashamsha (D-10), planetary degrees, yogas, doshas & 120-year dasha timeline.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? 'लाहिरी अयनांश' : 'Lahiri ayanamsa'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'D-1, D-9 व D-10 चार्ट' : 'D-1, D-9 & D-10 charts'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निजी और निशुल्क' : 'Private on this device'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'प्रिंट / PDF तैयार' : 'Print & PDF ready'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <BirthAstroForm
            locale={locale}
            slug="kundli"
            imageSrc="/images/dynamic/tools/kundali/hero.webp"
            eyebrow={isHi ? '01 · सटीक जन्म विवरण दर्ज करें' : '01 · Enter Your Birth Details'}
            ctaLabel={isHi ? 'जन्म कुंडली बनाएँ →' : 'Generate Kundli →'}
            busyLabel={isHi ? 'कुंडली तैयार हो रही है…' : 'Casting chart…'}
            privacyNote={isHi ? 'आपका जन्म विवरण केवल आपके ब्राउज़र पर गणना हेतु रहता है।' : 'Your birth details stay strictly private in this browser tab.'}
            crestFrame
          />
        </div>
      </section>

      {/* What your birth chart reveals */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'आपकी जन्म कुंडली क्या दर्शाती है' : 'What Your Birth Chart Reveals'}</h2><span className="ln r" /></div>
          <div className="b1-4col">
            {[
              { t: isHi ? 'लग्न (Ascendant)' : 'Lagna (Ascendant)', d: isHi ? 'जन्म के समय उदय राशि जो व्यक्तित्व और दिशा तय करती है।' : 'The rising sign shaping your temperament, health & life path.' },
              { t: isHi ? 'ग्रह स्थिति (Planets)' : 'Planetary Positions', d: isHi ? 'नवग्रहों की राशि, अंश, नक्षत्र, पाद और भाव।' : 'Exact sidereal sign, degree, nakshatra & pada of all 9 planets.' },
              { t: isHi ? '12 भाव (Bhavas)' : '12 Houses (Bhavas)', d: isHi ? 'करियर, विवाह, धन, शिक्षा व स्वास्थ्य के जीवन क्षेत्र।' : 'Every life area mapped across your 12 astrological houses.' },
              { t: isHi ? 'महादशा (Dashas)' : '120-Year Dashas', d: isHi ? 'विंशोत्तरी दशा से वर्तमान व आगामी समय चक्र।' : 'Complete Vimshottari planetary periods from birth to age 120.' },
            ].map((item, i) => (
              <article key={item.t} className={`b1-lux${i === 0 ? ' b1-lux--dark' : i === 2 ? ' b1-lux--emerald' : ''}`}>
                <div className="b1-lux-head"><span className={`b1-jewel${i === 0 ? ' b1-jewel--gold' : ''}`}><LotusFlourish size={18} /></span><h3 className="b1-lux-title" style={{ fontSize: 19 }}>{item.t}</h3></div>
                <p className="b1-lux-text">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Explore the Nine Planets (real dynamic assets!) */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'नवग्रह परिचय' : 'Explore the Nine Planets'}</h2><span className="ln r" /></div>
          <p className="b1-sec-sub">{isHi ? 'आपकी जन्म कुंडली में प्रयुक्त नौ वैदिक ग्रह (नवग्रह)।' : 'The nine classical Vedic grahas mapped across every sign and house of your chart.'}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(112px, 1fr))', gap: 12 }}>
            {NINE_PLANETS.map((p) => (
              <article key={p.id} className="b1-lux" style={{ padding: '14px 10px', textAlign: 'center' }}>
                <img
                  src={planetImage(p.id)}
                  alt={p[locale]}
                  loading="lazy"
                  style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 8px', border: '1.5px solid #dfbe83', display: 'block' }}
                />
                <strong style={{ display: 'block', fontFamily: 'var(--vc-font-serif)', fontSize: 16, color: 'var(--vc-oxblood)' }}>{p.en}</strong>
                <span style={{ fontSize: 11.5, color: 'var(--vc-gold-aa)', fontWeight: 700 }}>{p.hi}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? 'भारत सरकार द्वारा मान्य लाहिरी अयनांश से संपूर्ण ग्रह स्पष्ट, वर्ग कुंडलियाँ (D-9, D-10) और दशा क्रम तैयार होता है।' : 'Built on the Lahiri ayanamsa (Chitra Paksha) to compute D-1 Rashi, D-9 Navamsha, D-10 Dashamsha, yogas, doshas & Vimshottari periods.'}
        steps={[
          { number: '1', title: isHi ? 'सटीक ग्रह गणना' : 'Cast sidereal chart', description: isHi ? 'जन्म समय व स्थान से नौ ग्रहों के निरयन अंश निकालें।' : 'Compute true sidereal longitudes for all 9 grahas.' },
          { number: '2', title: isHi ? 'वर्ग व दोष जाँच' : 'Divisions & checks', description: isHi ? 'नवमांश, दशमांश, मांगलिक, काल सर्प, पितृ व साढ़े साती।' : 'Build D-9/D-10 charts and run all 4 classical dosha checks.' },
          { number: '3', title: isHi ? 'महादशा समयरेखा' : '120-year dashas', description: isHi ? 'चंद्र नक्षत्र के अनुसार पूर्ण दशा-अंतर्दशा सारणी।' : 'Sequence Vimshottari periods from your birth Moon nakshatra.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['उत्तर व दक्षिण भारतीय चार्ट', 'नवमांश (D-9) व दशमांश (D-10)', 'योग, दोष, करियर व विवाह संकेत'] : ['North & South Indian chart styles', 'D-9 Navamsha & D-10 Dashamsha', 'Yogas, doshas, career & marriage']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। जन्म समय में कुछ मिनट का अंतर लग्न व D-9 बदल सकता है।' : 'For educational and informational purposes only — even a few minutes of birth-time error can shift Lagna & D-9.'}
        samplePlate="D-1 · D-9"
        sampleTiles={[{ ch: 'L', val: 1 }, { ch: 'N', val: 9 }, { ch: 'D', val: 10 }]}
        sampleCoreNumber="12"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="kundli" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'जन्म कुंडली, नवमांश, लाहिरी अयनांश और जन्म समय से जुड़े प्रश्न।' : 'Common questions about Vedic birth charts, D-9, yogas & birth time.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'व्यक्तिगत कुंडली परामर्श?' : 'Want an astrologer review?', description: isHi ? 'जन्म कुंडली के योग, दोष और आगामी दशाओं पर व्यक्तिगत मार्गदर्शन लें।' : 'Speak with our Vedic astrologers about your full chart reading.', ctaLabel: isHi ? 'विशेषज्ञ परामर्श' : 'Consult Experts', ctaHref: 'https://consultations.vastucart.in' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क जन्म कुंडली कैलकुलेटर मित्रों व परिवार के साथ साझा करें ताकि वे अपना पूर्ण वैदिक चार्ट और PDF तुरंत बना सकें।' : 'Share this free Janam Kundli calculator with family and friends to cast North & South Indian charts privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'निशुल्क जन्म कुंडली' : 'Free Janam Kundli'}
        cardSub={isHi ? 'D-1, D-9, D-10, दशा व योग' : 'Complete Vedic Birth Chart'}
        cardImageSrc="/images/dynamic/tools/kundali/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'निशुल्क जन्म कुंडली (D-1, D-9, D-10, दशा और योग) ऑनलाइन बनाएँ:' : 'Generate your free Vedic Janam Kundli with D-9, D-10 & dashas:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'लग्न, चंद्र राशि, नक्षत्र और महादशा भी देखें।' : 'Explore Lagna, Moon Sign, Nakshatra & Mahadasha Calculator.'}
        variant="four-up"
        items={[
          { id: 'lagna', name: isHi ? 'लग्न कैलकुलेटर' : 'Lagna Calculator', description: isHi ? 'आपकी उदय राशि व अंश।' : 'Rising sign, lord & traits.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/lagna' : '/tools/lagna', imageSrc: '/images/dynamic/tools/lagna-ascendant/hero.webp' },
          { id: 'moon-sign', name: isHi ? 'चंद्र राशि कैलकुलेटर' : 'Moon Sign (Rashi)', description: isHi ? 'आपकी जन्म चंद्र राशि।' : 'Vedic Rashi & nakshatra pada.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/moon-sign' : '/tools/moon-sign', imageSrc: '/images/dynamic/tools/moon-sign/hero.webp' },
          { id: 'nakshatra', name: isHi ? 'नक्षत्र कैलकुलेटर' : 'Nakshatra Calculator', description: isHi ? 'जन्म नक्षत्र, देवता व मंत्र।' : 'Birth star, deity & pada.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/nakshatra' : '/tools/nakshatra', imageSrc: '/images/dynamic/tools/nakshatra/hero.webp' },
          { id: 'mahadasha', name: isHi ? 'महादशा कैलकुलेटर' : 'Mahadasha', description: isHi ? 'पूर्ण विंशोत्तरी दशा समय।' : 'Planetary period timeline.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक वैदिक ज्योतिष सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional Vedic astrology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
