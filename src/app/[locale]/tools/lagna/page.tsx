import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { validateLocale } from '@/lib/utils/translations';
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.astrology.lagna' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/lagna' : `/${locale}/tools/lagna`,
      languages: { en: '/tools/lagna', hi: '/hi/tools/lagna', 'x-default': '/tools/lagna' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/lagna' : `https://www.vastucart.in/${locale}/tools/lagna`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/lagna/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/lagna/hero.webp'] },
  };
}

export default async function LagnaPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.lagna' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/lagna' : 'https://www.vastucart.in/tools/lagna';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="lagna"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'}
        categorySlug="astrology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/lagna/hero.webp"
      />

      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg" src="/images/dynamic/tools/lagna-ascendant/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'लग्न कैलकुलेटर' : 'Lagna (Ascendant)'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'वैदिक उदय राशि' : 'Rising Sign Analysis'}</p>
            <h1 className="b1-h1">{isHi ? 'लग्न कैलकुलेटर (Ascendant)' : 'Discover Your Lagna (Ascendant)'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'आपके जन्म के समय पूर्वी क्षितिज पर उदय हो रही राशि, उसका स्वामी ग्रह, सटीक अंश, लग्न चक्र, व्यक्तित्व व करियर दिशा जानें।'
                : 'Find the zodiac sign rising on the eastern horizon at birth — with North Indian Lagna Chart, lord placement, element, traits & lucky factors.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? 'निशुल्क गणना' : 'Free to use'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'लाहिरी अयनांश' : 'Traditional Lahiri method'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निजी और सुरक्षित' : 'Stays on this device'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'लग्न चार्ट सहित' : 'Includes Lagna Chart'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <BirthAstroForm
            locale={locale}
            slug="lagna"
            imageSrc="/images/dynamic/tools/lagna-ascendant/hero.webp"
            eyebrow={isHi ? '01 · सटीक जन्म तिथि, समय व स्थान' : '01 · Enter Exact Birth Date, Time & Place'}
            ctaLabel={isHi ? 'मेरा लग्न निकालें →' : 'Calculate Lagna →'}
            busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}
            privacyNote={isHi ? 'लग्न लगभग हर दो घंटे में बदलता है — सटीक समय अवश्य भरें।' : 'Your rising sign shifts every ~2 hours — exact birth time matters.'}
          />
        </div>
      </section>

      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'आपको परिणाम में क्या मिलेगा' : 'What You’ll Discover'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            {[
              { t: isHi ? 'उदय राशि और अंश' : 'Rising Sign & Degree', d: isHi ? 'लग्न राशि, सटीक अंश और संधि चेतावनी (यदि हो)।' : 'Exact Lagna sign, sidereal degree & cusp sensitivity note.' },
              { t: isHi ? 'लग्न चार्ट व स्वामी' : 'Lagna Chart & Lord', d: isHi ? 'उत्तर भारतीय चक्र और लग्न स्वामी की भाव स्थिति।' : 'North Indian chart showing where your ascendant lord stands.' },
              { t: isHi ? 'स्वभाव व शरीर' : 'Traits & Appearance', d: isHi ? 'शारीरिक बनावट, शक्तियाँ, कमजोरियाँ और दृष्टिकोण।' : 'Physical tendencies, personality strengths & watch points.' },
              { t: isHi ? 'अनुकूल करियर' : 'Suitable Careers', d: isHi ? 'आपके लग्न से स्वाभाविक रूप से मेल खाने वाले पेशे।' : 'Industries & work styles aligned with your rising sign.' },
              { t: isHi ? 'स्वास्थ्य व संबंध' : 'Health & Relationships', d: isHi ? 'संवेदनशील शारीरिक भाग और रिश्ते का स्वभाव।' : 'Ruled body zone, wellness guidance & relationship style.' },
              { t: isHi ? 'शुभ कारक' : 'Lucky Factors', d: isHi ? 'रत्न, शुभ रंग, शुभ दिन और अनुकूल अंक।' : 'Gemstone, lucky colour, day & harmonious numbers.' },
            ].map((item, i) => (
              <article key={item.t} className={`b1-lux${i === 1 ? ' b1-lux--slate' : i === 5 ? ' b1-lux--dark' : ''}`} style={{ padding: 20 }}>
                <div className="b1-lux-head"><span className={`b1-jewel${i === 5 ? ' b1-jewel--gold' : ''}`}><LotusFlourish size={16} /></span><h3 className="b1-lux-title" style={{ fontSize: 18 }}>{item.t}</h3></div>
                <p className="b1-lux-text">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? 'जन्म समय और स्थान के अक्षांश-देशांतर से लाहिरी अयनांश के आधार पर पूर्वी क्षितिज की उदय राशि निकाली जाती है।' : 'Computed from your exact geographic latitude, longitude & birth time using the Lahiri ayanamsa.'}
        steps={[
          { number: '1', title: isHi ? 'सूर्य-स्थानीय समय' : 'Compute horizon', description: isHi ? 'आपके जन्म स्थान पर स्थानीय नक्षत्र समय (LST) निकालें।' : 'Determine Local Sidereal Time at your birth coordinates.' },
          { number: '2', title: isHi ? 'निरयन लग्न अंश' : 'Find rising degree', description: isHi ? 'पूर्वी क्षितिज पर काटने वाली राशि व अंश तय करें।' : 'Identify the exact zodiac sign & degree crossing the horizon.' },
          { number: '3', title: isHi ? 'लग्न स्वामी स्थिति' : 'Trace Lagna lord', description: isHi ? 'आपकी कुंडली में लग्न स्वामी का भाव और प्रभाव दिखाएँ।' : 'Locate your ascendant lord’s house inside the D-1 chart.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['सटीक अक्षांश व देशांतर', '24-घंटे जन्म समय', 'उत्तर भारतीय लग्न चक्र'] : ['Exact city coordinates', '24-hour local birth time', 'Full Lagna lord placement']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। 15 मिनट का अंतर लग्न बदल सकता है।' : 'For educational and informational purposes only — even 15 minutes of error near a cusp can shift your rising sign.'}
        samplePlate="LAGNA D-1"
        sampleTiles={[{ ch: 'H', val: 1 }, { ch: 'S', val: 2 }, { ch: 'D', val: 14 }]}
        sampleCoreNumber="1"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="lagna" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'लग्न, चंद्र राशि, सूर्य राशि और जन्म समय से जुड़े सामान्य प्रश्न।' : 'Common questions on ascendant sign vs Moon sign & birth time.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'पूर्ण जन्म कुंडली देखें?' : 'Want the full birth chart?', description: isHi ? 'D-1, D-9, D-10, दशा और सभी योग एक साथ देखें।' : 'Generate your complete Kundli with divisional charts & dashas.', ctaLabel: isHi ? 'कुंडली खोलें' : 'Open Free Kundli', ctaHref: isHi ? '/hi/tools/kundli' : '/tools/kundli' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क लग्न कैलकुलेटर मित्रों व परिवार के साथ साझा करें ताकि वे अपनी उदय राशि और लग्न चार्ट तुरंत जान सकें।' : 'Share this free Lagna (Ascendant) Calculator so friends can discover their rising sign & chart privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'लग्न कैलकुलेटर' : 'Lagna (Ascendant)'}
        cardSub={isHi ? 'उदय राशि, अंश व स्वामी' : 'Rising Sign & Lagna Chart'}
        cardImageSrc="/images/dynamic/tools/lagna-ascendant/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'अपनी लग्न राशि (Ascendant), अंश और चार्ट निशुल्क निकालें:' : 'Calculate your Vedic Lagna (Ascendant) sign & chart free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'जन्म कुंडली, चंद्र राशि, नक्षत्र और रत्न सलाहकार भी देखें।' : 'Explore Kundli, Moon Sign, Nakshatra & Gemstone Recommender.'}
        variant="four-up"
        items={[
          { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'संपूर्ण वैदिक चार्ट।' : 'D-1, D-9, D-10 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
          { id: 'moon-sign', name: isHi ? 'चंद्र राशि' : 'Moon Sign', description: isHi ? 'जन्म चंद्र राशि जानें।' : 'Vedic Rashi & traits.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/moon-sign' : '/tools/moon-sign', imageSrc: '/images/dynamic/tools/moon-sign/hero.webp' },
          { id: 'nakshatra', name: isHi ? 'नक्षत्र' : 'Nakshatra', description: isHi ? 'जन्म नक्षत्र व पाद।' : 'Birth star & deity.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/nakshatra' : '/tools/nakshatra', imageSrc: '/images/dynamic/tools/nakshatra/hero.webp' },
          { id: 'gemstone-recommender', name: isHi ? 'रत्न सलाहकार' : 'Gemstone Recommender', description: isHi ? 'लग्न अनुसार शुभ रत्न।' : 'Ascendant gemstone guide.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/gemstone-recommender' : '/tools/gemstone-recommender', imageSrc: '/images/blog/gemstone-recommender/hero.webp' },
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
