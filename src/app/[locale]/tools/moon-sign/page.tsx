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
  const t = await getTranslations({ locale, namespace: 'tools.astrology.moonSign' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/moon-sign' : `/${locale}/tools/moon-sign`,
      languages: { en: '/tools/moon-sign', hi: '/hi/tools/moon-sign', 'x-default': '/tools/moon-sign' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/moon-sign' : `https://www.vastucart.in/${locale}/tools/moon-sign`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/moon-sign/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/moon-sign/hero.webp'] },
  };
}

export default async function MoonSignPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.moonSign' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/moon-sign' : 'https://www.vastucart.in/tools/moon-sign';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="moon-sign"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'}
        categorySlug="astrology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/moon-sign/hero.webp"
      />

      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg" src="/images/dynamic/tools/moon-sign/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'चंद्र राशि' : 'Moon Sign (Rashi)'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'वैदिक चंद्र राशि' : 'Chandra Rashi Reading'}</p>
            <h1 className="b1-h1">{isHi ? 'अपनी चंद्र राशि (Rashi) जानें' : 'Discover Your Moon Sign'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'जन्म विवरण से अपनी वैदिक चंद्र राशि, जन्म नक्षत्र, पाद, भावनात्मक स्वभाव, शुभ कारक, मंत्र और अनुकूल राशियाँ तुरंत जानें।'
                : 'Calculate your Vedic Moon Sign (Chandra Rashi), birth nakshatra & pada, emotional nature, spiritual mantra & compatible signs.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Free & private'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'समय अज्ञात विकल्प' : 'Unknown-time option'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'ब्राउज़र में सुरक्षित' : 'No sign-up required'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'नक्षत्र व पाद सहित' : 'Includes Nakshatra & Pada'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <BirthAstroForm
            locale={locale}
            slug="moon-sign"
            imageSrc="/images/dynamic/tools/moon-sign/hero.webp"
            eyebrow={isHi ? '01 · जन्म विवरण (समय अज्ञात हो तो चेकबॉक्स चुनें)' : '01 · Enter Birth Details (time optional)'}
            ctaLabel={isHi ? 'मेरी चंद्र राशि जानें →' : 'Calculate My Moon Sign →'}
            busyLabel={isHi ? 'गणना हो रही है…' : 'Calculating…'}
            privacyNote={isHi ? 'यदि समय ज्ञात नहीं है तो हम जाँचकर बताएँगे कि उस दिन राशि बदली थी या नहीं।' : 'If birth time is unknown, we check whether the Moon changed sign that day.'}
            timeOptional
          />
        </div>
      </section>

      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'यह टूल क्या बताता है' : 'What This Tool Reveals'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            {[
              { t: isHi ? 'चंद्र राशि (Rashi)' : 'Moon Sign (Rashi)', d: isHi ? 'आपका मन, भावनात्मक प्रकृति और आंतरिक दृष्टिकोण।' : 'Your emotional wiring, instincts & inner temperament.' },
              { t: isHi ? 'नक्षत्र और पाद' : 'Nakshatra & Pada', d: isHi ? '27 में से जन्म नक्षत्र और उसका सटीक चरण (1–4)।' : 'Your exact lunar mansion (1–27) and quarter (1–4).' },
              { t: isHi ? 'मंत्र और मित्र राशियाँ' : 'Mantra & Harmony', d: isHi ? 'आराध्य देवता, बीज मंत्र, शुभ कारक व अनुकूल राशियाँ।' : 'Ruling deity, traditional mantra, lucky days & compatible signs.' },
            ].map((item, i) => (
              <article key={item.t} className={`b1-lux${i === 0 ? ' b1-lux--slate' : i === 2 ? ' b1-lux--dark' : ''}`}>
                <div className="b1-lux-head"><span className={`b1-jewel${i === 2 ? ' b1-jewel--gold' : ''}`}><LotusFlourish size={18} /></span><h3 className="b1-lux-title" style={{ fontSize: 19 }}>{item.t}</h3></div>
                <p className="b1-lux-text">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? 'लाहिरी अयनांश से जन्म के समय चंद्रमा की निरयन स्थिति ज्ञात करके चंद्र राशि, अंश, नक्षत्र और पाद निकाले जाते हैं।' : 'Computed using the Lahiri ayanamsa to find the Moon’s exact sidereal longitude, sign, nakshatra & pada.'}
        steps={[
          { number: '1', title: isHi ? 'निरयन चंद्र अंश' : 'Lunar longitude', description: isHi ? 'जन्म समय व स्थान से चंद्रमा का सटीक अंश निकालें।' : 'Locate the Moon’s sidereal degree on the 360° zodiac.' },
          { number: '2', title: isHi ? 'राशि व नक्षत्र' : 'Sign & mansion', description: isHi ? '30° के आधार पर राशि और 13°20′ से नक्षत्र तय करें।' : 'Map 30° sign (Rashi) and 13°20′ lunar mansion.' },
          { number: '3', title: isHi ? 'सटीकता जाँच' : 'Day-change check', description: isHi ? 'यदि समय अज्ञात हो तो पूरे दिन चंद्रमा की गति जाँचें।' : 'Flag if the Moon changed sign on your birth date.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['वैदिक चंद्र राशि (सूर्य राशि नहीं)', 'जन्म समय अज्ञात होने पर स्पष्ट नोट', 'मंत्र, देवता और अनुकूल राशियाँ'] : ['True sidereal Chandra Rashi', 'Transparent unknown-time check', 'Mantra, deity & sign compatibility']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। चंद्रमा लगभग हर ढाई दिन में राशि बदलता है।' : 'For educational and informational purposes only — the Moon shifts sign roughly every 2.5 days.'}
        samplePlate="RASHI"
        sampleTiles={[{ ch: 'M', val: 2 }, { ch: 'P', val: 2 }, { ch: 'D', val: 12 }]}
        sampleCoreNumber="2"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="moon-sign" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'चंद्र राशि, सूर्य राशि, नक्षत्र और पाद से जुड़े प्रश्न।' : 'Common questions on Vedic Moon Sign, Nakshatra & unknown birth time.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'नक्षत्र विस्तार से देखें?' : 'Explore your birth star?', description: isHi ? 'अपने जन्म नक्षत्र के देवता, गुण, नाड़ी, पाद और करियर संकेत जानें।' : 'See deity, symbol, gana, nadi & traits for all 27 nakshatras.', ctaLabel: isHi ? 'नक्षत्र कैलकुलेटर खोलें' : 'Open Nakshatra Tool', ctaHref: isHi ? '/hi/tools/nakshatra' : '/tools/nakshatra' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क चंद्र राशि कैलकुलेटर मित्रों व परिवार के साथ साझा करें ताकि वे अपनी वैदिक राशि और नक्षत्र जान सकें।' : 'Share this free Vedic Moon Sign calculator with family and friends to find their Rashi & nakshatra privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'चंद्र राशि कैलकुलेटर' : 'Moon Sign (Rashi)'}
        cardSub={isHi ? 'राशि, नक्षत्र, पाद व मंत्र' : 'Vedic Rashi & Birth Star'}
        cardImageSrc="/images/dynamic/tools/moon-sign/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'अपनी वैदिक चंद्र राशि, नक्षत्र व पाद निशुल्क जानें:' : 'Discover your Vedic Moon Sign (Rashi) & Nakshatra free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'नक्षत्र, लग्न, जन्म कुंडली और साढ़े साती भी देखें।' : 'Explore Nakshatra, Lagna, Kundli & Sade Sati Calculator.'}
        variant="four-up"
        items={[
          { id: 'nakshatra', name: isHi ? 'नक्षत्र कैलकुलेटर' : 'Nakshatra Calculator', description: isHi ? 'जन्म नक्षत्र, देवता व पाद।' : 'Birth star, deity & traits.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/nakshatra' : '/tools/nakshatra', imageSrc: '/images/dynamic/tools/nakshatra/hero.webp' },
          { id: 'lagna', name: isHi ? 'लग्न कैलकुलेटर' : 'Lagna Calculator', description: isHi ? 'उदय राशि व अंश।' : 'Rising sign & chart.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/lagna' : '/tools/lagna', imageSrc: '/images/dynamic/tools/lagna-ascendant/hero.webp' },
          { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'D-1, D-9, D-10 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
          { id: 'sade-sati', name: isHi ? 'साढ़े साती कैलकुलेटर' : 'Sade Sati', description: isHi ? 'शनि साढ़े साती चरण व उपाय।' : 'Saturn transit phase & dates.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/sade-sati' : '/tools/sade-sati', imageSrc: '/images/dynamic/tools/sade-sati/hero.webp' },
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
