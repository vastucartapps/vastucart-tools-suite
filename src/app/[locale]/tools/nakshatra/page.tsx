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
  const t = await getTranslations({ locale, namespace: 'tools.astrology.nakshatra' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/nakshatra' : `/${locale}/tools/nakshatra`,
      languages: { en: '/tools/nakshatra', hi: '/hi/tools/nakshatra', 'x-default': '/tools/nakshatra' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/nakshatra' : `https://www.vastucart.in/${locale}/tools/nakshatra`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/nakshatra/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/nakshatra/hero.webp'] },
  };
}

export default async function NakshatraPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.nakshatra' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/nakshatra' : 'https://www.vastucart.in/tools/nakshatra';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="nakshatra"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'}
        categorySlug="astrology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/nakshatra/hero.webp"
      />

      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/nakshatra/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'नक्षत्र' : 'Nakshatra (Birth Star)'}</span>
            </nav>
            <p className="b1-eye">{isHi ? '27 वैदिक चंद्र भवन' : 'Birth Star Reading'}</p>
            <h1 className="b1-h1">{isHi ? 'नक्षत्र (जन्म तारा) कैलकुलेटर' : 'Nakshatra (Birth Star) Calculator'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'जन्म विवरण से जानें आपका जन्म नक्षत्र (27 में से), पाद (1–4), स्वामी ग्रह, अधिष्ठात्री देवता, गण, नाड़ी, गुण और व्यक्तित्व विश्लेषण।'
                : 'Find your exact Vedic Nakshatra (1–27) and Pada (1–4) with ruling planet portrait, deity artwork, symbol, gana, nadi & auspicious traits.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? 'सभी 27 नक्षत्र चित्र' : '27 star & deity artworks'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'गण, गुण व नाड़ी सहित' : 'Gana, guna & nadi'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'समय अज्ञात विकल्प' : 'Unknown-time option'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Private on this device'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <BirthAstroForm
            locale={locale}
            slug="nakshatra"
            imageSrc="/images/dynamic/tools/nakshatra/hero.webp"
            eyebrow={isHi ? '01 · जन्म विवरण दर्ज करें' : '01 · Enter Birth Details (time optional)'}
            ctaLabel={isHi ? 'मेरा नक्षत्र निकालें →' : 'Calculate Nakshatra →'}
            busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}
            privacyNote={isHi ? 'सटीक पाद के लिए जन्म समय दें — समय अज्ञात हो तो हम पूरे दिन की जाँच करेंगे।' : 'Birth time pinpoints your pada — unknown times are transparently flagged.'}
            timeOptional
          />
        </div>
      </section>

      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'आपका नक्षत्र क्या प्रकट करता है' : 'What Your Nakshatra Reveals'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            {[
              { t: isHi ? 'जन्म नक्षत्र और पाद' : 'Birth Star & Pada', d: isHi ? '27 चंद्र भवनों में आपकी स्थिति और पाद (1–4) का प्रभाव।' : 'Your lunar mansion & quarter guiding temperament and naming.' },
              { t: isHi ? 'स्वामी ग्रह व देवता' : 'Lord & Ruling Deity', d: isHi ? 'स्वामी ग्रह चित्र, अधिष्ठात्री देवता और पारंपरिक प्रतीक।' : 'Ruling graha portrait, Vedic presiding deity & sacred symbol.' },
              { t: isHi ? 'स्वभाव व शुभ कारक' : 'Traits & Favourables', d: isHi ? 'गण, गुण, नाड़ी, दिशा, शुभ अंक, रंग और उपयुक्त करियर।' : 'Gana, guna, nadi, direction, lucky colours, numbers & careers.' },
            ].map((item, i) => (
              <article key={item.t} className={`b1-lux${i === 1 ? ' b1-lux--dark' : i === 2 ? ' b1-lux--warm' : ''}`}>
                <div className="b1-lux-head"><span className={`b1-jewel${i === 1 ? ' b1-jewel--gold' : ''}`}><LotusFlourish size={18} /></span><h3 className="b1-lux-title" style={{ fontSize: 19 }}>{item.t}</h3></div>
                <p className="b1-lux-text">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? '360° राशिचक्र को 27 नक्षत्रों (प्रत्येक 13°20′) और 108 पादों (प्रत्येक 3°20′) में बाँटकर चंद्रमा की स्थिति पढ़ी जाती है।' : 'The 360° sidereal zodiac is divided into 27 nakshatras (13°20′ each) and 108 padas (3°20′ each) using the Lahiri ayanamsa.'}
        steps={[
          { number: '1', title: isHi ? 'चंद्र देशांतर' : 'Locate Moon', description: isHi ? 'जन्म समय व स्थान से निरयन चंद्र अंश ज्ञात करें।' : 'Compute true sidereal Moon longitude at birth.' },
          { number: '2', title: isHi ? 'नक्षत्र व पाद' : 'Assign star & pada', description: isHi ? '13°20′ खंड से नक्षत्र और 3°20′ से पाद तय करें।' : 'Find which of the 27 stars and 4 padas it occupies.' },
          { number: '3', title: isHi ? 'देवता व गुण' : 'Deity & profile', description: isHi ? 'शास्त्रीय देवता, प्रतीक, गण, गुण, नाड़ी और करियर मैप।' : 'Match classical deity, symbol, gana, guna, nadi & traits.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['लाहिरी अयनांश 27 नक्षत्र', 'पाद (1–4) विभाजन', 'अधिष्ठात्री देवता व ग्रह'] : ['Lahiri 27-star lunar zodiac', 'Exact 3°20′ pada quarter', 'Ruling deity & dasha lord']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। पाद लगभग हर 6 घंटे में बदलता है।' : 'For educational and informational purposes only — each pada shifts roughly every 6 hours.'}
        samplePlate="ROHINI"
        sampleTiles={[{ ch: 'N', val: 4 }, { ch: 'P', val: 2 }, { ch: 'G', val: 2 }]}
        sampleCoreNumber="4"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="nakshatra" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'जन्म नक्षत्र, पाद, नाम अक्षर और विवाह मिलान से जुड़े प्रश्न।' : 'Common questions about birth nakshatra, pada & naming syllables.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'शिशु नाम चुन रहे हैं?' : 'Naming a newborn?', description: isHi ? 'नक्षत्र के बाद माता-पिता की जन्म तिथि से शुभ शिशु नाम खोजें।' : 'Pair your baby’s star with our parent-matched Baby Name tool.', ctaLabel: isHi ? 'शिशु नाम टूल खोलें' : 'Open Baby Name Tool', ctaHref: isHi ? '/hi/tools/child-name' : '/tools/child-name' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क नक्षत्र कैलकुलेटर मित्रों व परिवार के साथ साझा करें ताकि वे अपना जन्म नक्षत्र, देवता और पाद जान सकें।' : 'Share this free Nakshatra Calculator so family and friends can find their birth star & deity privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'नक्षत्र कैलकुलेटर' : 'Nakshatra (Birth Star)'}
        cardSub={isHi ? '27 नक्षत्र, पाद व देवता' : 'Birth Star, Deity & Pada'}
        cardImageSrc="/images/dynamic/tools/nakshatra/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'अपना जन्म नक्षत्र, पाद, देवता और गुण निशुल्क जानें:' : 'Find your Vedic Nakshatra (Birth Star), Deity & Pada free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'चंद्र राशि, लग्न, जन्म कुंडली और शिशु नाम भी देखें।' : 'Explore Moon Sign, Lagna, Kundli & Baby Name Numerology.'}
        variant="four-up"
        items={[
          { id: 'moon-sign', name: isHi ? 'चंद्र राशि' : 'Moon Sign', description: isHi ? 'आपकी जन्म चंद्र राशि।' : 'Vedic Rashi & traits.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/moon-sign' : '/tools/moon-sign', imageSrc: '/images/dynamic/tools/moon-sign/hero.webp' },
          { id: 'lagna', name: isHi ? 'लग्न कैलकुलेटर' : 'Lagna Calculator', description: isHi ? 'उदय राशि व चार्ट।' : 'Rising sign & chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/lagna' : '/tools/lagna', imageSrc: '/images/dynamic/tools/lagna-ascendant/hero.webp' },
          { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'D-1, D-9, D-10 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
          { id: 'child-name', name: isHi ? 'शिशु नाम अंकशास्त्र' : 'Baby Name Numerology', description: isHi ? 'माता-पिता की जन्म तिथि से।' : 'Matched to both parents.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: माता-पिता DOB' : 'Input: Parents DOB', href: isHi ? '/hi/tools/child-name' : '/tools/child-name', imageSrc: '/images/dynamic/tools/baby-name-numerology/hero.webp' },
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
