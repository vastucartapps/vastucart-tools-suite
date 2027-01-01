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
import { BhagyodayaForm } from './BhagyodayaForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }>; }

const RIPENING_AGES = [
  { num: 3, planet: { en: 'Jupiter', hi: 'बृहस्पति' }, age: 16 },
  { num: 1, planet: { en: 'Sun', hi: 'सूर्य' }, age: 22 },
  { num: 2, planet: { en: 'Moon', hi: 'चंद्रमा' }, age: 24 },
  { num: 6, planet: { en: 'Venus', hi: 'शुक्र' }, age: 25 },
  { num: 9, planet: { en: 'Mars', hi: 'मंगल' }, age: 28 },
  { num: 5, planet: { en: 'Mercury', hi: 'बुध' }, age: 32 },
  { num: 8, planet: { en: 'Saturn', hi: 'शनि' }, age: 36 },
  { num: 4, planet: { en: 'Rahu', hi: 'राहु' }, age: 42 },
  { num: 7, planet: { en: 'Ketu', hi: 'केतु' }, age: 48 },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'bhagyodaya' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: locale === 'en' ? '/tools/bhagyodaya-year' : `/${locale}/tools/bhagyodaya-year`,
      languages: { en: '/tools/bhagyodaya-year', hi: '/hi/tools/bhagyodaya-year', 'x-default': '/tools/bhagyodaya-year' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/bhagyodaya-year' : `https://www.vastucart.in/${locale}/tools/bhagyodaya-year`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/bhagyodaya-year/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/bhagyodaya-year/hero.webp'] },
  };
}

export default async function BhagyodayaPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'bhagyodaya' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/bhagyodaya-year' : 'https://www.vastucart.in/tools/bhagyodaya-year';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="bhagyodaya-year"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/bhagyodaya-year/hero.webp"
      />

      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/bhagyodaya/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'भाग्योदय वर्ष' : 'Bhagyodaya Year'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'जीवन समय चक्र' : 'Fortune Timing'}</p>
            <h1 className="b1-h1">{isHi ? 'भाग्योदय वर्ष कैलकुलेटर' : 'Bhagyodaya Year Calculator'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'जन्म तिथि से जानें कि आपके ग्रह कब परिपक्व होते हैं, आपका अगला बड़ा उत्कर्ष वर्ष कौन-सा है, और चारों जीवन शिखर व चुनौतियाँ क्या कहती हैं।'
                : 'Discover your planetary ripening ages, next major rise of fortune, 4 life pinnacles, challenges, Saturn Return & Jupiter cycles.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? '9 ग्रह परिपक्वता आयु' : '9 planetary ripening ages'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? '4 शिखर व चुनौतियाँ' : 'Pinnacles & challenges'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क और निजी' : 'Free & private'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'शनि व गुरु चक्र' : 'Saturn & Jupiter cycles'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <BhagyodayaForm locale={locale} />
        </div>
      </section>

      {/* SSR Planetary Ripening Ages Table */}
      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'ग्रह परिपक्वता आयु गाइड (भाग्योदय तालिका)' : 'Traditional Planetary Ripening Ages'}</h2><span className="ln r" /></div>
          <p className="b1-sec-sub">
            {isHi
              ? 'पारंपरिक वैदिक ज्योतिष व अंकशास्त्र के अनुसार प्रत्येक ग्रह जीवन की एक विशिष्ट आयु में पूर्ण फल देता है।'
              : 'Each ruling planet traditionally matures at a milestone age — your Mulank gives the first rise and Bhagyank gives the second.'}
          </p>
          <div className="b1-3col">
            {RIPENING_AGES.map((item) => (
              <article key={item.num} className={`b1-lux${item.num === 8 ? ' b1-lux--slate' : item.num === 1 || item.num === 3 ? ' b1-lux--warm' : ''}`}>
                <div className="b1-lux-head" style={{ justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span className={`b1-seal${item.num === 8 ? ' b1-jewel--gold' : ''}`} style={item.num === 8 ? { background: 'linear-gradient(180deg, #fae8c0, #d8b26e)', color: '#101824' } : undefined}>{item.num}</span>
                    <div>
                      <p className="b1-lux-eye">{item.planet[locale]}</p>
                      <h3 className="b1-lux-title">{isHi ? `आयु ${item.age}` : `Age ${item.age}`}</h3>
                    </div>
                  </div>
                  <LotusFlourish size={16} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? 'आपके मूलांक और भाग्यांक के स्वामी ग्रहों की पारंपरिक परिपक्वता आयु तथा व्यक्तिगत वर्ष चक्र से मुख्य भाग्योदय वर्ष निकाले जाते हैं।' : 'We combine planetary ripening ages for your Mulank & Bhagyank with repeating Personal Year cycles, life pinnacles & challenges.'}
        steps={[
          { number: '1', title: isHi ? 'दो मुख्य ग्रह' : 'Planetary rulers', description: isHi ? 'मूलांक प्रथम उदय और भाग्यांक द्वितीय उदय आयु तय करता है।' : 'Mulank planet sets first ripening age; Bhagyank sets the second.' },
          { number: '2', title: isHi ? 'शुभ वर्ष चक्र' : 'Fortune year cycles', description: isHi ? 'जब व्यक्तिगत वर्ष आपके मूलांक या भाग्यांक से मेल खाए।' : 'Flag future years repeating your Life Path or Birth Day number.' },
          { number: '3', title: isHi ? 'शिखर व चुनौतियाँ' : 'Pinnacles & Saturn cycle', description: isHi ? 'चारों जीवन चरण, शनि साढ़े-चक्र और गुरु गोचर दर्शाएँ।' : 'Map all 4 life pinnacles, challenges, Saturn Return & Jupiter cycles.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['मूलांक व भाग्यांक ग्रह परिपक्वता', '9-वर्षीय व्यक्तिगत वर्ष चक्र', 'शनि व बृहस्पति आयु चक्र'] : ['Planetary maturity ages (16–48)', '9-year Personal Year repeats', 'Pinnacles, challenges & Saturn/Jupiter']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। यह प्रवृत्ति व दिशा दर्शाता है, किसी निश्चित तिथि पर लाभ की गारंटी नहीं।' : 'For educational and informational purposes only — highlights supportive life phases rather than fixed guaranteed events.'}
        samplePlate="14·05·1992"
        sampleTiles={[{ ch: 'M', val: 5 }, { ch: 'B', val: 4 }, { ch: 'A', val: 32 }, { ch: '2', val: 42 }]}
        sampleCoreNumber="32"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="bhagyodaya-year" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'भाग्योदय आयु, शनि वापसी और जीवन शिखर से जुड़े सामान्य प्रश्न।' : 'Common questions on Bhagyodaya years, pinnacles & Saturn Return.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'दशा समय भी देखें?' : 'Want exact planetary periods?', description: isHi ? 'विंशोत्तरी महादशा और अंतर्दशा तिथियों के लिए महादशा कैलकुलेटर खोलें।' : 'Cross-check timing with your birth-time Vimshottari Mahadasha.', ctaLabel: isHi ? 'महादशा कैलकुलेटर खोलें' : 'Open Mahadasha Tool', ctaHref: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क भाग्योदय वर्ष कैलकुलेटर मित्रों और परिवार के साथ साझा करें ताकि वे अपने शुभ उत्कर्ष वर्ष और जीवन चरण जान सकें।' : 'Share this free Bhagyodaya Year calculator with family and friends to discover their milestone fortune ages privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'भाग्योदय वर्ष कैलकुलेटर' : 'Bhagyodaya Year'}
        cardSub={isHi ? 'ग्रह परिपक्वता और जीवन शिखर' : 'Fortune Years & Life Pinnacles'}
        cardImageSrc="/images/dynamic/tools/bhagyodaya/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'अपना भाग्योदय वर्ष और आने वाले शुभ साल निशुल्क जानें:' : 'Find your Bhagyodaya fortune year & life pinnacles free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'करियर भविष्यवाणी, लाइफ पाथ नंबर, शुभ अंक और महादशा भी देखें।' : 'Explore Career Predictor, Life Path, Lucky Number & Mahadasha.'}
        variant="four-up"
        items={[
          { id: 'career-predictor', name: isHi ? 'करियर भविष्यवाणी' : 'Career Predictor', description: isHi ? 'दसवें भाव और दशा से करियर समय।' : 'Job vs business & career timing windows.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/career-predictor' : '/tools/career-predictor', imageSrc: '/images/blog/career-predictor/hero.webp' },
          { id: 'life-path-number', name: isHi ? 'लाइफ पाथ नंबर' : 'Life Path Number', description: isHi ? 'मूलांक व भाग्यांक का पूर्ण पाठ।' : 'Read your Mulank & Bhagyank blueprint.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number', imageSrc: '/images/dynamic/tools/life-path-number/hero.webp' },
          { id: 'lucky-number', name: isHi ? 'शुभ अंक कैलकुलेटर' : 'Lucky Number', description: isHi ? 'पर्सनल ईयर और 1–31 शुभ तारीखें।' : 'Personal year, month & lucky calendar.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number', imageSrc: '/images/dynamic/tools/lucky-number/hero.webp' },
          { id: 'mahadasha', name: isHi ? 'महादशा कैलकुलेटर' : 'Mahadasha Calculator', description: isHi ? 'चल रही ग्रह दशा व अंतर्दशा।' : 'Track your Vimshottari planetary periods.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional numerology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
