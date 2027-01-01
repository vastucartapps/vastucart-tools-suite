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
  const t = await getTranslations({ locale, namespace: 'tools.astrology.gemstoneRecommender' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/gemstone-recommender' : `/${locale}/tools/gemstone-recommender`,
      languages: { en: '/tools/gemstone-recommender', hi: '/hi/tools/gemstone-recommender', 'x-default': '/tools/gemstone-recommender' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/gemstone-recommender' : `https://www.vastucart.in/${locale}/tools/gemstone-recommender`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/gemstone-recommender/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/gemstone-recommender/hero.webp'] },
  };
}

export default async function GemstoneRecommenderPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.astrology.gemstoneRecommender' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/gemstone-recommender' : 'https://www.vastucart.in/tools/gemstone-recommender';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="gemstone-recommender"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'}
        categorySlug="astrology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/gemstone-recommender/hero.webp"
      />

      <section className="b1-hero">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/gemstone-recommender/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'रत्न सलाहकार' : 'Gemstone Recommender'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'वैदिक रत्न विज्ञान' : 'Vedic Ratna Guide'}</p>
            <h1 className="b1-h1">{isHi ? 'लग्न अनुसार भाग्यशाली रत्न सलाहकार' : 'Gemstone Recommender'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'आपके लग्न स्वामी, योगकारक ग्रह और चल रही दशा से जानें कौन-सा रत्न आपके लिए शुभ है — सही वजन, धातु, उंगली, मंत्र और शुभ धारण दिन सहित।'
                : 'Discover which Vedic gemstone supports your ascendant, with ratti weight, metal, finger, mantra, upcoming waxing wearing days & which stones to avoid.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? 'लग्न व योगकारक आधारित' : 'Ascendant & yogakaraka'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'बचने योग्य रत्न सूची' : 'Clear avoid-list'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Private on this device'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'शुक्ल पक्ष धारण तिथियाँ' : 'Waxing wearing days'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <BirthAstroForm
            locale={locale}
            slug="gemstone-recommender"
            imageSrc="/images/dynamic/tools/gemstone-recommender/hero-wide.webp"
            eyebrow={isHi ? '01 · सटीक जन्म विवरण दर्ज करें' : '01 · Enter Birth Date, Time & Place'}
            ctaLabel={isHi ? 'मेरा शुभ रत्न जानें →' : 'Find My Gemstone →'}
            busyLabel={isHi ? 'कुंडली विश्लेषण हो रहा है…' : 'Analyzing chart…'}
            privacyNote={isHi ? 'रत्न लग्न आधारित होते हैं — जन्म विवरण आपके ब्राउज़र में सुरक्षित रहते हैं।' : 'Recommendations rely on your rising sign and stay private in this tab.'}
          />
        </div>
      </section>

      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'रत्न विश्लेषण में क्या शामिल है' : 'Inside Your Ratna Protocol'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            <article className="b1-lux b1-lux--dark">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold"><LotusFlourish size={18} /></span><div><p className="b1-lux-eye">{isHi ? 'मुख्य रत्न' : 'Primary Stone'}</p><h3 className="b1-lux-title">{isHi ? 'संपूर्ण धारण विधि' : 'Metal, Weight & Mantra'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'रत्ती वजन, धातु, सही उंगली, उपरत्न विकल्प, बीज मंत्र और प्रयोगशाला प्रमाणपत्र सुझाव।' : 'Exact ratti weight, setting metal, finger, budget substitutes, mantra & lab-report care note.'}</p>
            </article>
            <article className="b1-lux b1-lux--emerald">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold">✓</span><div><p className="b1-lux-eye">{isHi ? 'सटीक मुहूर्त' : 'Wearing Windows'}</p><h3 className="b1-lux-title">{isHi ? 'आगामी 3 शुभ दिन' : 'Next 3 Wearing Days'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'शुक्ल पक्ष में ग्रह के अपने वार और प्रथम होरा (सूर्योदय के बाद) के सटीक समय।' : 'Calculated waxing-fortnight weekdays during the planet’s first sunrise hora (Rahu Kaal free).'}</p>
            </article>
            <article className="b1-lux b1-lux--rose">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra">!</span><div><p className="b1-lux-eye">{isHi ? 'स्पष्ट चेतावनी' : 'Strict Caution'}</p><h3 className="b1-lux-title">{isHi ? 'बचने योग्य रत्न' : 'Stones to Avoid'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? '6, 8 या 12वें भाव के स्वामी ग्रहों के रत्न स्पष्ट कारण सहित अलग दिखाए जाते हैं।' : 'Hard-house lords (6th, 8th, 12th) are explicitly flagged so you never wear a conflicting stone.'}</p>
            </article>
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? 'हर ग्रह को एक ही स्पष्ट निर्णय (शुभ / सावधानी / तटस्थ / बचें) दिया जाता है ताकि कोई विरोधाभास न हो।' : 'Every planet receives one consistent ascendant-based verdict (Good, Care, Neutral, or Avoid) — zero contradictions.'}
        steps={[
          { number: '1', title: isHi ? 'लग्न और स्वामित्व' : 'Map house lordships', description: isHi ? 'लग्न, पंचम/नवम त्रिकोण और 6/8/12 भावों के स्वामी तय करें।' : 'Identify ascendant lord, yogakaraka, trine & dusthana lords.' },
          { number: '2', title: isHi ? 'राशि रत्न तुलना' : 'Check Rashi stone', description: isHi ? 'चंद्र राशि के रत्न की आपकी लग्न कुंडली से जाँच।' : 'Cross-check the popular Moon-sign stone against your actual lagna.' },
          { number: '3', title: isHi ? 'शुक्ल पक्ष होरा' : 'Find wearing mornings', description: isHi ? 'सूर्योदय के बाद ग्रह की पहली होरा में अगले 3 शुभ दिन।' : 'Compute the next 3 waxing-fortnight planetary-hour windows.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['सटीक लग्न स्वामित्व नियम', 'चल रही महादशा व अंतर्दशा', 'राहु काल मुक्त प्रथम होरा'] : ['Single unified lordship verdict', 'Active Mahadasha / Antardasha', 'Lab-report & trial guidance']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। नीलम, गोमेद या लहसुनिया जैसे रत्न सदैव विशेषज्ञ परामर्श और परीक्षण के बाद ही धारण करें।' : 'For educational and informational purposes only — always trial potent stones like Blue Sapphire before setting.'}
        samplePlate="LAGNA"
        sampleTiles={[{ ch: '1', val: 1 }, { ch: '5', val: 5 }, { ch: '9', val: 9 }]}
        sampleCoreNumber="9"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="gemstone-recommender" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'राशि रत्न, उपरत्न, रत्ती वजन और धारण विधि से जुड़े प्रश्न।' : 'Common questions on Vedic gemstones, substitutes & wearing rituals.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'रत्न परामर्श चाहिए?' : 'Verify before purchasing?', description: isHi ? 'नीलम, माणिक्य या पुखराज पहनने से पहले पूरी कुंडली विशेषज्ञ से जाँचवाएँ।' : 'Have an astrologer review your divisional charts before buying.', ctaLabel: isHi ? 'विशेषज्ञ परामर्श' : 'Consult Experts', ctaHref: 'https://consultations.vastucart.in' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क रत्न सलाहकार मित्रों व परिवार के साथ साझा करें ताकि वे लग्न आधारित सही रत्न जान सकें।' : 'Share this free Vedic Gemstone Recommender so friends can check their ascendant-aligned stone privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'रत्न सलाहकार' : 'Gemstone Recommender'}
        cardSub={isHi ? 'लग्न, रत्ती, धातु व मंत्र' : 'Vedic Ratna & Wearing Days'}
        cardImageSrc="/images/dynamic/tools/gemstone-recommender/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'जन्म कुंडली से अपना शुभ रत्न, वजन, धातु और धारण दिन निशुल्क जानें:' : 'Find your lucky Vedic gemstone, weight & wearing days free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'जन्म कुंडली, महादशा, लग्न और शुभ रंग भी देखें।' : 'Explore Kundli, Mahadasha, Lagna Calculator & Lucky Colour.'}
        variant="four-up"
        items={[
          { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक जन्म कुंडली।' : 'Full Vedic birth chart & PDF.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
          { id: 'lagna', name: isHi ? 'लग्न कैलकुलेटर' : 'Lagna Calculator', description: isHi ? 'अपनी उदय राशि व स्वामी जानें।' : 'Rising sign, degree & lord.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/lagna' : '/tools/lagna', imageSrc: '/images/dynamic/tools/lagna-ascendant/hero.webp' },
          { id: 'mahadasha', name: isHi ? 'महादशा' : 'Mahadasha', description: isHi ? 'वर्तमान ग्रह दशा काल।' : 'Vimshottari planetary periods.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' },
          { id: 'lucky-color', name: isHi ? 'शुभ रंग' : 'Lucky Colour', description: isHi ? 'अपने ग्रह अनुसार शुभ रंग।' : 'Daily wardrobe & accent shades.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: DOB' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-color' : '/tools/lucky-color', imageSrc: '/images/dynamic/tools/lucky-color/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। प्राकृतिक रत्न खरीदते समय प्रमाणित प्रयोगशाला रिपोर्ट अवश्य लें।' : 'For educational and informational purposes only. Always ask for a certified gemological report before purchasing.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
