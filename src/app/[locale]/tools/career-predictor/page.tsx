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
  const t = await getTranslations({ locale, namespace: 'tools.astrology.careerPredictor' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/career-predictor' : `/${locale}/tools/career-predictor`,
      languages: { en: '/tools/career-predictor', hi: '/hi/tools/career-predictor', 'x-default': '/tools/career-predictor' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/career-predictor' : `https://www.vastucart.in/${locale}/tools/career-predictor`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/dynamic/tools/career-predictor/hero-wide.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/dynamic/tools/career-predictor/hero-wide.webp'] },
  };
}

export default async function CareerPredictorPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.careerPredictor' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/career-predictor' : 'https://www.vastucart.in/tools/career-predictor';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="career-predictor"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'}
        categorySlug="astrology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/dynamic/tools/career-predictor/hero-wide.webp"
      />

      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/career-predictor/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'करियर भविष्यवाणी' : 'Career Predictor'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'वैदिक करियर ज्योतिष' : 'Vedic Career Reading'}</p>
            <h1 className="b1-h1">{isHi ? 'जन्म कुंडली करियर भविष्यवाणी' : 'Career Predictor'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'दसवें भाव, उसके स्वामी और चल रही दशा से जानें आपके लिए उपयुक्त पेशा, नौकरी बनाम व्यापार, सरकारी सेवा योग और बदलाव का सही समय।'
                : 'Read your 10th house, lord strength, Job vs Business balance, government-service signs, suited fields & Vimshottari career windows.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? 'लाहिरी अयनांश' : 'Lahiri ayanamsa'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'दशम भाव + दशा समय' : '10th house & dasha timing'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निजी और निशुल्क' : 'Private on this device'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'नौकरी बनाम व्यापार' : 'Job vs business'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <BirthAstroForm
            locale={locale}
            slug="career-predictor"
            imageSrc="/images/dynamic/tools/career-predictor/hero-wide.webp"
            eyebrow={isHi ? '01 · सटीक जन्म विवरण दर्ज करें' : '01 · Enter Birth Date, Time & Place'}
            ctaLabel={isHi ? 'करियर रिपोर्ट देखें →' : 'Reveal Career Reading →'}
            busyLabel={isHi ? 'कुंडली गणना हो रही है…' : 'Calculating chart…'}
            privacyNote={isHi ? 'आपका जन्म विवरण केवल आपके ब्राउज़र पर गणना के लिए रहता है।' : 'Birth details stay strictly private in your browser tab.'}
          />
        </div>
      </section>

      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'इस करियर रिपोर्ट में क्या मिलेगा' : 'Inside Your Career Dossier'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            <article className="b1-lux b1-lux--slate">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold"><LotusFlourish size={18} /></span><div><p className="b1-lux-eye">{isHi ? 'दशम भाव' : '10th House'}</p><h3 className="b1-lux-title">{isHi ? 'स्वामी और ग्रह स्थिति' : 'Profession Blueprint'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'दसवें भाव की राशि, स्वामी ग्रह का बल, स्थिति और उस पर दृष्टि डालने वाले ग्रह।' : 'Rising 10th sign, lord dignity, house placement & planet groups guiding suited fields.'}</p>
            </article>
            <article className="b1-lux b1-lux--emerald">
              <div className="b1-lux-head"><span className="b1-jewel"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg></span><div><p className="b1-lux-eye">{isHi ? 'निर्णय मार्गदर्शन' : 'Career Path'}</p><h3 className="b1-lux-title">{isHi ? 'नौकरी बनाम व्यापार' : 'Job vs Business & Gov'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? '6ठे, 7वें, 10वें और सूर्य के प्रमाण के आधार पर स्पष्ट तुलना और सरकारी सेवा संकेत।' : 'Evidence-backed comparison of salaried employment, independent business & government roles.'}</p>
            </article>
            <article className="b1-lux b1-lux--dark">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg></span><div><p className="b1-lux-eye">{isHi ? 'अगले 10 वर्ष' : 'Next 10 Years'}</p><h3 className="b1-lux-title">{isHi ? 'बदलाव और उन्नति समय' : 'Dasha Timing Windows'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'विंशोत्तरी अंतर्दशा से नौकरी, सरकारी अवसर और परिवर्तन की अनुकूल अवधियाँ।' : 'Upcoming Vimshottari sub-periods for job growth, government exams & role transitions.'}</p>
            </article>
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? 'लाहिरी अयनांश से दशम भाव, षष्ठ/नवम संबंध, सूर्य स्थिति और वास्तविक विंशोत्तरी दशा समयरेखा की गणना की जाती है।' : 'Computed on the Lahiri ayanamsa using your 10th house, supporting lords, yogas & active Vimshottari sub-periods.'}
        steps={[
          { number: '1', title: isHi ? 'दशम भाव विश्लेषण' : 'Read the 10th house', description: isHi ? 'लग्न अनुसार दशम राशि, स्वामी ग्रह का बल और दृष्टि।' : 'Locate 10th sign, lord dignity & occupying or aspecting planets.' },
          { number: '2', title: isHi ? 'नौकरी व व्यापार संकेत' : 'Weigh path signals', description: isHi ? 'प्रत्येक निष्कर्ष के साथ कुंडली में उसके स्पष्ट कारण दिखाएँ।' : 'Show plain chart reasons behind job, business & government signs.' },
          { number: '3', title: isHi ? '10-वर्षीय दशा समय' : 'Map timing windows', description: isHi ? 'आने वाले दशकों में करियर के अनुकूल अंतर्दशा चरण।' : 'Highlight the strongest upcoming career & change sub-periods.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['सटीक जन्म समय से दशम भाव', 'सूर्य व कर्म ग्रह योग', 'विंशोत्तरी महादशा व अंतर्दशा'] : ['Exact birth-time 10th house', 'Career & Raja Yogas present', 'Upcoming Vimshottari windows']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। यह दिशा व अनुकूल समय दर्शाता है, नौकरी या लाभ की गारंटी नहीं।' : 'For educational and informational purposes only — describes tendencies and timing windows, not guaranteed job offers.'}
        samplePlate="10TH HOUSE"
        sampleTiles={[{ ch: 'H', val: 10 }, { ch: 'D', val: 9 }, { ch: 'L', val: 1 }]}
        sampleCoreNumber="10"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="career-predictor" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'करियर भविष्यवाणी, सरकारी नौकरी योग और दशा समय से जुड़े सामान्य प्रश्न।' : 'Common questions on career astrology, job vs business & dasha timing.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'पूर्ण जन्म कुंडली देखें?' : 'Need your full birth chart?', description: isHi ? 'लग्न, ग्रह स्थिति, सभी भाव और पीडीएफ रिपोर्ट के लिए जन्म कुंडली खोलें।' : 'Cast your complete Janam Kundli with divisional charts & PDF.', ctaLabel: isHi ? 'जन्म कुंडली खोलें' : 'Open Free Kundli', ctaHref: isHi ? '/hi/tools/kundli' : '/tools/kundli' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क करियर भविष्यवाणी टूल मित्रों और परिवार के साथ साझा करें ताकि वे दशा-आधारित करियर दिशा देख सकें।' : 'Share this free Vedic Career Predictor so friends can explore suited fields and upcoming dasha timing privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'करियर भविष्यवाणी' : 'Career Predictor'}
        cardSub={isHi ? 'दशम भाव + दशा समय' : 'Job vs Business & Timing'}
        cardImageSrc="/images/dynamic/tools/career-predictor/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'जन्म तिथि से करियर भविष्यवाणी और नौकरी vs व्यापार योग निशुल्क देखें:' : 'Check career prediction by date of birth & dasha timing free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'भाग्योदय वर्ष, व्यापार नाम, महादशा और रत्न सलाहकार भी देखें।' : 'Explore Bhagyodaya Year, Business Name, Mahadasha & Gemstone Recommender.'}
        variant="four-up"
        items={[
          { id: 'bhagyodaya-year', name: isHi ? 'भाग्योदय वर्ष' : 'Bhagyodaya Year', description: isHi ? 'ग्रह परिपक्वता और शुभ उत्कर्ष वर्ष।' : 'Planetary ripening ages & peaks.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Birth Date', href: isHi ? '/hi/tools/bhagyodaya-year' : '/tools/bhagyodaya-year', imageSrc: '/images/dynamic/tools/bhagyodaya/hero.webp' },
          { id: 'business-name', name: isHi ? 'व्यापार नाम' : 'Business Name', description: isHi ? '15 उद्योगों के लिए शुभ ब्रांड नाम।' : 'Generate or check lucky brand names.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB + उद्योग' : 'Input: DOB + Industry', href: isHi ? '/hi/tools/business-name' : '/tools/business-name', imageSrc: '/images/dynamic/tools/business-name-numerology/hero.webp' },
          { id: 'mahadasha', name: isHi ? 'महादशा कैलकुलेटर' : 'Mahadasha', description: isHi ? 'पूर्ण विंशोत्तरी दशा क्रम।' : 'Full 120-year Vimshottari timeline.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' },
          { id: 'gemstone-recommender', name: isHi ? 'रत्न सलाहकार' : 'Gemstone Calculator', description: isHi ? 'कुंडली के अनुसार शुभ रत्न और विधि।' : 'Ascendant-based Vedic gemstone guide.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/gemstone-recommender' : '/tools/gemstone-recommender', imageSrc: '/images/blog/gemstone-recommender/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। करियर और वित्तीय निर्णय अपनी परिस्थिति के अनुसार लें।' : 'For educational and informational purposes only. Based on traditional Vedic astrology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
