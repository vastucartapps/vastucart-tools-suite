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
import { MarriageMatchingForm } from './MarriageMatchingForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;
interface Props { params: Promise<{ locale: string }>; }

const KOOTAS_PREVIEW = [
  { name: 'Varna', hi: 'वर्ण', pts: 1, en: 'Spiritual temperament' },
  { name: 'Vashya', hi: 'वश्य', pts: 2, en: 'Mutual harmony' },
  { name: 'Tara', hi: 'तारा', pts: 3, en: 'Birth-star fortune' },
  { name: 'Yoni', hi: 'योनि', pts: 4, en: 'Instinctive affinity' },
  { name: 'Graha Maitri', hi: 'ग्रह मैत्री', pts: 5, en: 'Mental friendship' },
  { name: 'Gana', hi: 'गण', pts: 6, en: 'Core nature match' },
  { name: 'Bhakoot', hi: 'भकूट', pts: 7, en: 'Family prosperity' },
  { name: 'Nadi', hi: 'नाड़ी', pts: 8, en: 'Health & vitality' },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale === 'hi' ? 'hi' : 'en';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.marriage' });
  const rawTitle = t('meta.title');
  const title = pickTitle([rawTitle, rawTitle.replace(/\s*\|\s*VastuCart\s*$/, '').trim()]);
  const description = clampDescription(t('description'), 160);
  return {
    title: { absolute: title },
    description,
    keywords: locale === 'hi'
      ? ['कुंडली मिलान', 'गुण मिलान', 'अष्टकूट', 'विवाह मिलान', 'राशि मिलान', '36 गुण']
      : ['kundli matching', 'gun milan', 'ashtakoot', 'marriage matching', 'horoscope matching', '36 gunas'],
    alternates: {
      canonical: locale === 'hi' ? '/hi/tools/marriage-matching' : '/tools/marriage-matching',
      languages: { en: '/tools/marriage-matching', hi: '/hi/tools/marriage-matching', 'x-default': '/tools/marriage-matching' },
    },
    openGraph: {
      title, description, type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'hi' ? 'https://www.vastucart.in/hi/tools/marriage-matching' : 'https://www.vastucart.in/tools/marriage-matching',
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/marriage-matching/hero.webp', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['https://www.vastucart.in/images/blog/marriage-matching/hero.webp'] },
  };
}

export default async function MarriageMatchingPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.marriage' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/marriage-matching' : 'https://www.vastucart.in/tools/marriage-matching';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph locale={locale} toolSlug="marriage-matching" toolName={t('meta.title')} toolDescription={t('description')} categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'} categorySlug="astrology" faqs={faqs} heroImageUrl="https://www.vastucart.in/images/blog/marriage-matching/hero.webp" />
      <section className="b1-hero b1-hero--rose">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/marriage-matching/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
            <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
            <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
            <Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span>
            <span>{isHi ? 'कुंडली मिलान' : 'Kundli Matching'}</span>
          </nav>
          <p className="b1-eye">{isHi ? '36 गुण अष्टकूट + मांगलिक जाँच' : '36-Guna Ashtakoot Milan'}</p>
          <h1 className="b1-h1">{isHi ? 'निशुल्क कुंडली मिलान' : 'Kundli Matching'}</h1>
          <p className="b1-sub">{isHi ? 'जन्म विवरण या नाम के पहले अक्षर से 8 कूट (36 गुण), नाड़ी व भकूट दोष परिहार तथा युगल मांगलिक संतुलन की सटीक जाँच।' : 'Compare both charts across all 8 Ashtakoot factors (36 Gunas), Nadi & Bhakoot cancellation exceptions, and paired Manglik balance — or match quickly by name sound.'}</p>
        </div></div>
      </section>

      <div className="vc-trust-strip" role="list"><div className="ts-wrap"><div className="vc-trust-row">
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z" /></svg><span>{isHi ? 'पूरे 36 गुण अष्टकूट' : 'Full 36-guna Ashtakoot'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'नाड़ी, भकूट व मांगलिक' : 'Nadi, Bhakoot & Manglik'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'जन्म या नाम अक्षर दोनों' : 'Birth or name-sound mode'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Private on this device'}</span></span>
      </div></div></div>

      <section className="b1-form-wrap"><div className="ts-wrap"><MarriageMatchingForm locale={locale} /></div></section>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'अष्टकूट के 8 स्तंभ (कुल 36 गुण)' : 'The Eight Ashtakoot Factors (36 Points)'}</h2><span className="ln r" /></div>
        <div className="b1-4col">
          {KOOTAS_PREVIEW.map((k, i) => (
            <article key={k.name} className={`b1-lux${i >= 6 ? ' b1-lux--rose' : i % 2 === 0 ? ' b1-lux--dark' : ' b1-lux--warm'}`} style={{ padding: 18 }}>
              <p className="b1-lux-eye">{k.pts} {isHi ? 'गुण' : k.pts === 1 ? 'Point' : 'Points'}</p>
              <h3 className="b1-lux-title" style={{ fontSize: 18, marginBottom: 4 }}>{isHi ? k.hi : k.name}</h3>
              <p className="b1-lux-text">{k.en}</p>
            </article>
          ))}
        </div>
      </div></section>

      <section className="b1-band"><div className="b1-in"><ToolTakeaway slug="marriage-matching" locale={locale} /></div></section>
      <HowWeCalculate heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'} subtitle={isHi ? 'दोनों चंद्र नक्षत्र, चरण और राशियों के शास्त्रीय मिलान के साथ नाड़ी/भकूट अपवाद और मांगलिक संतुलन जाँचा जाता है।' : 'Exact Lahiri Moon longitudes feed all 8 classical tables, checking cancellation exceptions before scoring doshas.'} steps={[{ number: '1', title: isHi ? 'दोनों चंद्र राशियाँ' : 'Two sidereal Moons', description: isHi ? 'नक्षत्र, चरण व चंद्र राशि गणना।' : 'Computes Moon sign, nakshatra & pada for both partners.' }, { number: '2', title: isHi ? '8 कूट = 36 गुण' : '8 kootas = 36 points', description: isHi ? 'वर्ण से नाड़ी तक शास्त्रीय अंक।' : 'Scores Varna through Nadi using published Saravali tables.' }, { number: '3', title: isHi ? 'दोष अपवाद व मांगलिक' : 'Doshas & Manglik pair', description: isHi ? 'नाड़ी/भकूट परिहार व दोनों मंगल स्तर।' : 'Checks classical cancellations and paired Mars balance.' }]} considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'} considers={isHi ? ['पूर्ण 36-गुण अष्टकूट तालिका', 'नाड़ी व भकूट दोष परिहार नियम', 'जन्म विवरण मोड में युगल मांगलिक संतुलन'] : ['Complete 36-point Saravali Ashtakoot tables', 'Nadi & Bhakoot cancellation exceptions', 'Paired Manglik check in birth-details mode']} limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'} limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। विवाह के निर्णय में पारस्परिक समझ और दोनों कुंडलियों का समग्र अध्ययन आवश्यक है।' : 'For educational and informational purposes only — Ashtakoot score complements mutual understanding and full chart review.'} samplePlate="36 GUNAS" sampleTiles={[{ ch: 'B', val: 7 }, { ch: 'N', val: 8 }, { ch: 'G', val: 6 }]} sampleCoreNumber="36" />
      <FAQSection variant="heritage" eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'} title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'} intro={isHi ? '36 गुण मिलान, नाड़ी दोष, भकूट दोष और मांगलिक अनुकूलता से जुड़े प्रश्न।' : 'Common questions on 36-guna score thresholds, Nadi & Bhakoot exceptions & Manglik matching.'} faqs={faqs} helpCard={{ title: isHi ? 'विवाह का सही समय जानें?' : 'Predict marriage timing?', description: isHi ? 'सप्तम भाव, शुक्र और दशा अनुसार विवाह की सबसे अनुकूल अवधियाँ देखें।' : 'Inspect 7th-house strength, Venus & dated Vimshottari marriage windows.', ctaLabel: isHi ? 'विवाह समय टूल खोलें' : 'Open Marriage Timing', ctaHref: isHi ? '/hi/tools/marriage-timing-predictor' : '/tools/marriage-timing-predictor' }} />
      <ShareToolOrResult mode="tool" heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'} subtitle={isHi ? 'यह निशुल्क कुंडली मिलान (36 गुण) टूल परिवार व मित्रों के साथ साझा करें ताकि वे अष्टकूट मिलान, नाड़ी-भकूट परिहार और मांगलिक संतुलन निशुल्क जाँच सकें। सभी विवरण निजी रहते हैं।' : 'Share this free 36-guna Kundli Matching calculator with family and friends so they can check Ashtakoot compatibility, Nadi & Bhakoot cancellations, and paired Manglik balance privately on their device.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'कुंडली मिलान (36 गुण)' : 'Kundli Matching'} cardSub={isHi ? 'अष्टकूट + मांगलिक जाँच' : '36 Guna Ashtakoot Milan'} cardImageSrc="/images/dynamic/tools/marriage-matching/hero-wide.webp" shareUrl={toolUrl} shareText={isHi ? '36 गुण अष्टकूट व मांगलिक संतुलन सहित कुंडली मिलान निशुल्क करें:' : 'Check 36-guna Kundli Matching & Manglik balance free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'विवाह समय, मांगलिक दोष, जन्म कुंडली और प्रेम अंक मिलान।' : 'Explore Marriage Timing, Manglik Check, Kundli & Love Compatibility.'} variant="four-up" items={[{ id: 'marriage-timing-predictor', name: isHi ? 'विवाह समय भविष्यवाणी' : 'Marriage Timing', description: isHi ? 'अनुकूल विवाह वर्ष व दशा।' : 'Dated marriage windows.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/marriage-timing-predictor' : '/tools/marriage-timing-predictor', imageSrc: '/images/dynamic/tools/marriage-timing-predictor/hero-wide.webp' }, { id: 'manglik', name: isHi ? 'मांगलिक दोष' : 'Manglik Check', description: isHi ? 'लग्न, चंद्र, शुक्र जाँच।' : '3-reference Mars check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/manglik' : '/tools/manglik', imageSrc: '/images/dynamic/tools/manglik-dosha/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'D-1, D-9 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }, { id: 'love-compatibility-numerology', name: isHi ? 'प्रेम अंक अनुकूलता' : 'Love Compatibility', description: isHi ? 'अंक ज्योतिष से जोड़ी।' : 'Numerology match.', categoryLabel: isHi ? 'श्रेणी: अंक ज्योतिष' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नाम व जन्म तिथि' : 'Input: Names & DOB', href: isHi ? '/hi/tools/love-compatibility-numerology' : '/tools/love-compatibility-numerology', imageSrc: '/images/dynamic/tools/love-compatibility/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। विवाह के निर्णय में पारस्परिक समझ और दोनों कुंडलियों का समग्र अध्ययन महत्वपूर्ण है।' : 'For educational and informational purposes only. Traditional matching complements mutual understanding and holistic chart review.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
