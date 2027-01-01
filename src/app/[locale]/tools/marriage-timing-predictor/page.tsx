import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { clampDescription, pickTitle } from '@/lib/seo/social-metadata';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';
import { HowWeCalculate, ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner } from '@/components/heritage';
import { BirthAstroForm } from '@/components/heritage/BirthAstroForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;
interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale === 'hi' ? 'hi' : 'en';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.marriageTimingPredictor' });
  const rawTitle = t('meta.title');
  const title = pickTitle([rawTitle, rawTitle.replace(/\s*\|\s*VastuCart\s*$/, '').trim()]);
  const description = clampDescription(t('meta.description'), 160);
  return {
    title: { absolute: title },
    description,
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'hi' ? '/hi/tools/marriage-timing-predictor' : '/tools/marriage-timing-predictor',
      languages: { en: '/tools/marriage-timing-predictor', hi: '/hi/tools/marriage-timing-predictor', 'x-default': '/tools/marriage-timing-predictor' },
    },
    openGraph: {
      title, description, type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'hi' ? 'https://www.vastucart.in/hi/tools/marriage-timing-predictor' : 'https://www.vastucart.in/tools/marriage-timing-predictor',
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/marriage-timing-predictor/hero.webp', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['https://www.vastucart.in/images/blog/marriage-timing-predictor/hero.webp'] },
  };
}

export default async function MarriageTimingPredictorPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.marriageTimingPredictor' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/marriage-timing-predictor' : 'https://www.vastucart.in/tools/marriage-timing-predictor';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph locale={locale} toolSlug="marriage-timing-predictor" toolName={t('meta.title')} toolDescription={t('meta.description')} categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'} categorySlug="astrology" faqs={faqs} heroImageUrl="https://www.vastucart.in/images/blog/marriage-timing-predictor/hero.webp" />
      <section className="b1-hero b1-hero--rose">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/marriage-timing-predictor/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
            <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
            <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
            <Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span>
            <span>{isHi ? 'विवाह समय' : 'Marriage Timing'}</span>
          </nav>
          <p className="b1-eye">{isHi ? 'सप्तम भाव · शुक्र · विंशोत्तरी दशा' : '7th House · Venus · Dasha Windows'}</p>
          <h1 className="b1-h1">{isHi ? 'मेरा विवाह कब होगा?' : 'Marriage Timing Predictor'}</h1>
          <p className="b1-sub">{isHi ? 'अपनी कुंडली से विवाह की सबसे अनुकूल तिथियाँ, आयु, प्रेम या अरेंज्ड योग, विलंब के कारण और सरल उपाय जानें।' : 'Discover your dated Vimshottari marriage windows, matching ages, 7th-house & Venus analysis, love vs arranged indicators, and delay remedies.'}</p>
        </div></div>
      </section>

      <div className="vc-trust-strip" role="list"><div className="ts-wrap"><div className="vc-trust-row">
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span>{isHi ? 'सटीक दशा व आयु अवधियाँ' : 'Dated dasha & age windows'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z" /></svg><span>{isHi ? 'प्रेम बनाम अरेंज्ड संकेत' : 'Love vs arranged signs'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'विलंब कारण व उपाय' : 'Delay reasons & remedies'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Private on this device'}</span></span>
      </div></div></div>

      <section className="b1-form-wrap"><div className="ts-wrap">
        <BirthAstroForm locale={locale} slug="marriage-timing-predictor" imageSrc="/images/dynamic/tools/marriage-timing-predictor/hero-wide.webp" eyebrow={isHi ? '01 · सटीक जन्म विवरण दर्ज करें' : '01 · Enter Birth Date, Time & Place'} ctaLabel={isHi ? 'विवाह समय देखें →' : 'Predict Marriage Timing →'} busyLabel={isHi ? 'विवाह योग गणना हो रही है…' : 'Analyzing marriage windows…'} privacyNote={isHi ? 'आपका जन्म विवरण केवल इसी ब्राउज़र टैब में रहता है।' : 'Birth details stay strictly private in this browser tab.'} />
      </div></section>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'इस रिपोर्ट में क्या जाँचा जाता है' : 'What This Reading Evaluates'}</h2><span className="ln r" /></div>
        <div className="b1-3col">
          <article className="b1-lux b1-lux--rose" style={{ padding: 20 }}>
            <p className="b1-lux-eye">01</p>
            <h3 className="b1-lux-title" style={{ fontSize: 19 }}>{isHi ? 'सप्तम भाव और शुक्र' : '7th House & Venus'}</h3>
            <p className="b1-lux-text">{isHi ? 'विवाह भाव का स्वामी, स्थिति, ग्रह दृष्टि और शुक्र की शक्ति।' : 'Checks 7th-house sign, lord placement, resident planets, and Venus dignity.'}</p>
          </article>
          <article className="b1-lux b1-lux--dark" style={{ padding: 20 }}>
            <p className="b1-lux-eye">02</p>
            <h3 className="b1-lux-title" style={{ fontSize: 19 }}>{isHi ? 'दशा + गोचर खिड़कियाँ' : 'Dasha + Transit Windows'}</h3>
            <p className="b1-lux-text">{isHi ? '21 वर्ष से आगे गुरु व शनि गोचर और अंतर्दशा से मेल खाती तिथियाँ।' : 'Finds sub-periods matching your marriage houses combined with Jupiter & Saturn transits.'}</p>
          </article>
          <article className="b1-lux b1-lux--emerald" style={{ padding: 20 }}>
            <p className="b1-lux-eye">03</p>
            <h3 className="b1-lux-title" style={{ fontSize: 19 }}>{isHi ? 'विवाह प्रकार व उपाय' : 'Type, Delays & Remedies'}</h3>
            <p className="b1-lux-text">{isHi ? 'प्रेम/अरेंज्ड संकेत, जीवनसाथी के गुण और व्यावहारिक उपाय।' : 'Balances love vs arranged clues, partner traits, and constructive remedies for delays.'}</p>
          </article>
        </div>
      </div></section>

      <section className="b1-band"><div className="b1-in"><ToolTakeaway slug="marriage-timing-predictor" locale={locale} /></div></section>
      <HowWeCalculate heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'} subtitle={isHi ? 'आयु और दशा तिथियाँ एक ही गणना से जुड़ी रहती हैं ताकि विवाह की प्रत्येक अवधि और आयु में कोई विरोधाभास न हो।' : 'Every age displayed is derived directly inside its corresponding Vimshottari sub-period, eliminating contradictory guesses.'} steps={[{ number: '1', title: isHi ? 'सप्तम भाव संवेदनशीलता' : '7th house & cusp check', description: isHi ? 'लग्न बदलने के 10 मिनट के पास चेतावनी देता है।' : 'Flags when birth time falls close to a rising-sign boundary.' }, { number: '2', title: isHi ? 'दशा व गोचर मिलान' : 'Sub-period & transits', description: isHi ? 'सबसे मजबूत आगामी व पिछली अवधियाँ।' : 'Ranks upcoming favorable periods alongside past ones.' }, { number: '3', title: isHi ? 'विलंब कारण व उपाय' : 'Delay factors & remedies', description: isHi ? 'शनि/राहु प्रभाव व पारंपरिक उपाय।' : 'Explains Saturn or node delays with balanced remedies.' }]} considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'} considers={isHi ? ['सप्तम भाव स्वामी, निवासी ग्रह व शुक्र बल', '21 वर्ष से आगे गुरु व शनि गोचर मिलान', 'प्रेम बनाम अरेंज्ड संकेत व विलंब उपाय'] : ['7th-house lord, residents & Venus dignity', 'Jupiter & Saturn transits from age 21 onward', 'Love vs arranged clues & delay remedies']} limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'} limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। विवाह समय का निर्णय व्यक्तिगत, पारिवारिक और सामाजिक परिस्थितियों पर भी निर्भर करता है।' : 'For educational and informational purposes only — timing windows reflect traditional indicators, not guaranteed dates.'} samplePlate="7TH HOUSE" sampleTiles={[{ ch: 'V', val: 7 }, { ch: 'J', val: 5 }, { ch: 'S', val: 9 }]} sampleCoreNumber="7" />
      <FAQSection variant="heritage" eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'} title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'} intro={isHi ? 'विवाह की आयु, दशा अवधि, विलंब और प्रेम-विवाह योग से जुड़े सामान्य प्रश्न।' : 'Common questions on marriage timing accuracy, love vs arranged signs & delay remedies.'} faqs={faqs} helpCard={{ title: isHi ? 'साथी से कुंडली मिलान करें?' : 'Match with a partner?', description: isHi ? '36 गुण अष्टकूट और युगल मांगलिक संतुलन की सटीक जाँच करें।' : 'Check 36-guna Ashtakoot compatibility & paired Manglik balance.', ctaLabel: isHi ? 'कुंडली मिलान खोलें' : 'Open Kundli Matching', ctaHref: isHi ? '/hi/tools/marriage-matching' : '/tools/marriage-matching' }} />
      <ShareToolOrResult mode="tool" heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'} subtitle={isHi ? 'यह निशुल्क विवाह समय कैलकुलेटर मित्रों व परिवार के साथ साझा करें ताकि वे सप्तम भाव, शुक्र और दशा अनुसार विवाह की अनुकूल अवधियाँ व आयु निशुल्क जान सकें। सभी विवरण निजी रहते हैं।' : 'Share this free Vedic Marriage Timing Predictor with family and friends so they can explore their dated Vimshottari marriage windows, matching ages, and 7th-house insights privately on their own device.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'विवाह समय भविष्यवाणी' : 'Marriage Timing Predictor'} cardSub={isHi ? 'सप्तम भाव + दशा अवधियाँ' : 'Dated Dasha Windows'} cardImageSrc="/images/dynamic/tools/marriage-timing-predictor/hero-wide.webp" shareUrl={toolUrl} shareText={isHi ? 'अपनी कुंडली से विवाह का अनुकूल समय और आयु निशुल्क जानें:' : 'Check your favorable Vedic marriage timing windows free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'कुंडली मिलान, मांगलिक दोष, महादशा और जन्म कुंडली।' : 'Explore Kundli Matching, Manglik Check, Mahadasha & Kundli.'} variant="four-up" items={[{ id: 'marriage-matching', name: isHi ? 'कुंडली मिलान' : 'Kundli Matching', description: isHi ? '36 गुण अष्टकूट मिलान।' : '36-guna Ashtakoot.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: दोनों का जन्म विवरण' : 'Input: Both Birth Details', href: isHi ? '/hi/tools/marriage-matching' : '/tools/marriage-matching', imageSrc: '/images/dynamic/tools/marriage-matching/hero-wide.webp' }, { id: 'manglik', name: isHi ? 'मांगलिक दोष' : 'Manglik Check', description: isHi ? 'त्रि-स्तरीय मंगल जाँच।' : '3-reference Mars check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/manglik' : '/tools/manglik', imageSrc: '/images/dynamic/tools/manglik-dosha/hero.webp' }, { id: 'mahadasha', name: isHi ? 'महादशा कैलकुलेटर' : 'Mahadasha', description: isHi ? '120-वर्षीय समयरेखा।' : 'Vimshottari periods.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'D-1, D-9 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
