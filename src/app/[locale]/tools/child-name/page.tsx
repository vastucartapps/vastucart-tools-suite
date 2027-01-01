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
import { ChildNameForm } from './ChildNameForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'childName' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: locale === 'en' ? '/tools/child-name' : `/${locale}/tools/child-name`,
      languages: { en: '/tools/child-name', hi: '/hi/tools/child-name', 'x-default': '/tools/child-name' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/child-name' : `https://www.vastucart.in/${locale}/tools/child-name`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/child-name/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/child-name/hero.webp'] },
  };
}

export default async function ChildNamePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'childName' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/child-name' : 'https://www.vastucart.in/tools/child-name';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="child-name"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/child-name/hero.webp"
      />

      <section className="b1-hero">
        <img className="b1-hero-bg" src="/images/dynamic/tools/baby-name-numerology/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'शिशु नाम' : 'Child Name'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'परिवार अंकशास्त्र' : 'Family Numerology'}</p>
            <h1 className="b1-h1">{isHi ? 'शिशु नाम अंकशास्त्र कैलकुलेटर' : 'Baby Name Numerology'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'माता और पिता दोनों की जन्म तिथि के साथ श्रेष्ठ तालमेल रखने वाले अर्थपूर्ण भारतीय शिशु नाम खोजें और शॉर्टलिस्ट सहेजें।'
                : 'Discover meaningful baby names aligned with both parents’ Life Paths, complete with Devanagari script, meanings & live shortlist filters.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? 'दोनों माता-पिता का मिलान' : 'Both parents balanced'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'अर्थ व देवनागरी सहित' : 'Meanings & Hindi script'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'पूरी तरह निजी' : 'Private on this device'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'पसंदीदा नाम शॉर्टलिस्ट' : 'Shortlist & share'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <ChildNameForm locale={locale} />
        </div>
      </section>

      <section className="b1-band b1-band--bleed">
        <div className="b1-why">
          <img src="/images/dynamic/accents/diya-lotus.webp" alt="" loading="lazy" />
          <div className="b1-why-body">
            <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(26px, 2.7vw, 36px)', fontWeight: 700, color: 'var(--vc-oxblood)', margin: 0 }}>
              {isHi ? 'नक्षत्र अक्षर और अंकशास्त्र का सुंदर संगम' : 'Pairing Birth Star & Family Harmony'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '64ch' }}>
              {isHi
                ? 'यदि आपके परिवार में जन्म नक्षत्र के अनुसार पहला अक्षर रखा जाता है, तो ऊपर वही अक्षर चुनें — और फिर हम माता व पिता दोनों के भाग्यांक के साथ सबसे मधुर स्कोर (5 में से) देने वाले नाम क्रमबद्ध करके दिखाते हैं।'
                : 'If your family selects the baby’s first syllable from the birth nakshatra, simply pick that letter above — our engine scores every matching name out of 5 against both parents’ Life Paths and prioritises your wished-for qualities.'}
            </p>
          </div>
        </div>
      </section>

      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'परिणाम में क्या शामिल है' : 'What Families Receive'}</h2><span className="ln r" /></div>
          <div className="b1-3col">
            <article className="b1-lux">
              <div className="b1-lux-head"><span className="b1-jewel"><LotusFlourish size={20} /></span><div><p className="b1-lux-eye">{isHi ? 'परिवार अंक' : 'Parent Harmony'}</p><h3 className="b1-lux-title">{isHi ? 'आदर्श नामांक और अक्षर' : 'Ideal Numbers & Letters'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'पिता व माता दोनों के भाग्यांक से निकलने वाले श्रेष्ठ लक्ष्य अंक और शुभ शुरुआती अक्षर एक नज़र में।' : 'Combined harmony number, top target name numbers, and auspicious starting letters for both parents.'}</p>
            </article>
            <article className="b1-lux b1-lux--warm">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--gold">♥</span><div><p className="b1-lux-eye">{isHi ? 'शॉर्टलिस्ट' : 'Live Filters'}</p><h3 className="b1-lux-title">{isHi ? 'फ़िल्टर करें व सहेजें' : 'Shortlist & Share'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'परिणाम पृष्ठ पर बिना वापस गए लिंग, अक्षर व गुण फ़िल्टर बदलें और पसंदीदा नामों की सूची कॉपी करें।' : 'Filter gender, starting letter & quality matches right on the result page and save your favorites.'}</p>
            </article>
            <article className="b1-lux b1-lux--dark">
              <div className="b1-lux-head"><span className="b1-jewel b1-jewel--terra">ॐ</span><div><p className="b1-lux-eye">{isHi ? 'सांस्कृतिक अर्थ' : 'Rich Meanings'}</p><h3 className="b1-lux-title">{isHi ? 'हिंदी-अंग्रेजी सहित' : 'Script, Origin & Traits'}</h3></div></div>
              <p className="b1-lux-text">{isHi ? 'प्रत्येक नाम का देवनागरी लेखन, अर्थ, मूल, नामांक और व्यक्तित्व गुण एक सुंदर कार्ड में।' : 'Every suggestion includes Devanagari script, meaning, origin, numerology number & core traits.'}</p>
            </article>
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? 'प्रत्येक शिशु नाम का पाइथागोरियन मान निकालकर पिता और माता दोनों के भाग्यांक से मिलाया जाता है।' : 'Every name’s Pythagorean total is scored equally against the father’s and mother’s Life Path numbers.'}
        steps={[
          { number: '1', title: isHi ? 'दोनों भाग्यांक' : 'Both Life Paths', description: isHi ? 'पिता और माता की जन्म तिथि से दो भाग्यांक निकालें।' : 'Compute father’s & mother’s Life Path numbers.' },
          { number: '2', title: isHi ? 'मित्र अंक स्कोर' : 'Harmony rating (/5)', description: isHi ? 'मित्र = 2, सामान्य = 1, विपरीत = 0 (+1 आधार = 5 अधिकतम)।' : 'Friendly 2, neutral 1, unfriendly 0 per parent (base 1, max 5).' },
          { number: '3', title: isHi ? 'गुण प्राथमिकता' : 'Rank by qualities', description: isHi ? 'मनचाहे गुण समान स्कोर वाले नामों में ऊपर आते हैं।' : 'Chosen qualities break ties without distorting the harmony score.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['पिता व माता दोनों के भाग्यांक', '1–9 नामांक व मास्टर अंक', 'इच्छित गुण व प्रथम अक्षर'] : ['Father & mother Life Path balance', 'Pythagorean name totals & master numbers', 'Starting letter & wished qualities']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। नक्षत्र अक्षर के लिए शिशु के जन्म समय से नक्षत्र कैलकुलेटर देखें।' : 'For educational and informational purposes only. Use our Nakshatra Calculator for birth-star syllable lookup.'}
        samplePlate="AANYA"
        sampleTiles={[{ ch: 'A', val: 1 }, { ch: 'A', val: 1 }, { ch: 'N', val: 5 }, { ch: 'Y', val: 7 }, { ch: 'A', val: 1 }]}
        sampleCoreNumber="6"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="child-name" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'शिशु नामकरण, नक्षत्र अक्षर और अंकशास्त्र मिलान से जुड़े प्रश्न।' : 'Common questions about baby name numerology & parent compatibility.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'नक्षत्र से पहला अक्षर?' : 'Need the birth-star syllable?', description: isHi ? 'पहले शिशु का नक्षत्र और पाद जानकर सही पहला अक्षर चुनें।' : 'Find your baby’s exact nakshatra pada & traditional syllable first.', ctaLabel: isHi ? 'नक्षत्र कैलकुलेटर खोलें' : 'Open Nakshatra Tool', ctaHref: isHi ? '/hi/tools/nakshatra' : '/tools/nakshatra' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क शिशु नाम अंकशास्त्र कैलकुलेटर परिवार और होने वाले माता-पिता के साथ साझा करें ताकि वे दोनों के लिए शुभ अर्थपूर्ण नाम चुन सकें।' : 'Share this free Baby Name Numerology calculator with expecting parents and family to shortlist harmonious, meaningful names privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'शिशु नाम अंकशास्त्र' : 'Baby Name Numerology'}
        cardSub={isHi ? 'माता-पिता की जन्म तिथि से' : 'Balanced for Both Parents'}
        cardImageSrc="/images/dynamic/tools/baby-name-numerology/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'माता-पिता की जन्म तिथि से शुभ शिशु नाम निशुल्क खोजें:' : 'Find lucky baby names matched to both parents’ birth dates:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'नक्षत्र कैलकुलेटर, जन्म कुंडली, डेस्टिनी नंबर और नाम सुधार भी देखें।' : 'Explore Nakshatra Calculator, Kundli, Destiny Number & Name Correction.'}
        variant="four-up"
        items={[
          { id: 'nakshatra', name: isHi ? 'नक्षत्र कैलकुलेटर' : 'Nakshatra Calculator', description: isHi ? 'शिशु का जन्म नक्षत्र व पाद जानें।' : 'Find birth nakshatra, pada & traditional syllable.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/nakshatra' : '/tools/nakshatra', imageSrc: '/images/dynamic/tools/nakshatra/hero.webp' },
          { id: 'name-correction', name: isHi ? 'नाम सुधार' : 'Name Correction', description: isHi ? 'पसंदीदा नाम की वर्तनी जाँचें।' : 'Fine-tune spelling for higher harmony.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: नाम + DOB' : 'Input: Name + DOB', href: isHi ? '/hi/tools/name-correction' : '/tools/name-correction', imageSrc: '/images/dynamic/tools/name-correction/hero.webp' },
          { id: 'destiny-number', name: isHi ? 'डेस्टिनी नंबर' : 'Destiny Number', description: isHi ? 'पूरे नाम से प्रतिभा व दिशा जानें।' : 'See lifelong gifts & expression style.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name', href: isHi ? '/hi/tools/destiny-number' : '/tools/destiny-number', imageSrc: '/images/dynamic/tools/destiny-number/hero.webp' },
          { id: 'kundli', name: isHi ? 'निशुल्क जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'संपूर्ण वैदिक जन्म कुंडली बनाएँ।' : 'Generate a full Vedic birth chart & PDF.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये सुझाव पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Suggestions are based on traditional numerology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
