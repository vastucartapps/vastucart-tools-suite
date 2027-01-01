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
import { LoveCompatibilityForm } from './LoveCompatibilityForm';
import '@/components/heritage/batch1-tools.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.numerology.loveCompatibilityNumerology' });
  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    alternates: {
      canonical: locale === 'en' ? '/tools/love-compatibility-numerology' : `/${locale}/tools/love-compatibility-numerology`,
      languages: { en: '/tools/love-compatibility-numerology', hi: '/hi/tools/love-compatibility-numerology', 'x-default': '/tools/love-compatibility-numerology' },
    },
    openGraph: {
      title: t('meta.title'), description: t('meta.description'), type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/love-compatibility-numerology' : `https://www.vastucart.in/${locale}/tools/love-compatibility-numerology`,
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/love-compatibility-numerology/hero.webp', width: 1200, height: 630, alt: t('meta.title') }],
    },
    twitter: { card: 'summary_large_image', title: t('meta.title'), description: t('meta.description'), images: ['https://www.vastucart.in/images/blog/love-compatibility-numerology/hero.webp'] },
  };
}

export default async function LoveCompatibilityPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.numerology.loveCompatibilityNumerology' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/love-compatibility-numerology' : 'https://www.vastucart.in/tools/love-compatibility-numerology';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="love-compatibility-numerology"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/love-compatibility-numerology/hero.webp"
      />

      <section className="b1-hero b1-hero--rose">
        <img className="b1-hero-bg" src="/images/dynamic/tools/love-compatibility/hero.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in">
          <div className="b1-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link><span aria-hidden="true">/</span>
              <span>{isHi ? 'प्रेम अनुकूलता' : 'Love Compatibility'}</span>
            </nav>
            <p className="b1-eye">{isHi ? 'संबंध अंकशास्त्र' : 'Relationship Numerology'}</p>
            <h1 className="b1-h1">{isHi ? 'प्रेम अनुकूलता कैलकुलेटर' : 'Love Compatibility Numerology'}</h1>
            <p className="b1-sub">
              {isHi
                ? 'दोनों की जन्म तिथि और नाम से जानें जीवन दिशा, रोज़ के स्वभाव, तालमेल और मन की चाह के बीच कितना सुंदर संतुलन है।'
                : 'Compare both partners across Life Path, Birth Day, Name Destiny & Heart’s Desire to discover shared strengths, friction points & practical advice.'}
            </p>
          </div>
        </div>
      </section>

      <div className="vc-trust-strip" role="list">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" /></svg><span>{isHi ? '4 स्तंभ विश्लेषण' : '4 compatibility pillars'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'जन्म तिथि + नाम अंक' : 'DOB & name numbers'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Private on this device'}</span></span>
            <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? 'संतुलित मार्गदर्शन' : 'Practical insight'}</span></span>
          </div>
        </div>
      </div>

      <section className="b1-form-wrap">
        <div className="ts-wrap">
          <LoveCompatibilityForm locale={locale} />
        </div>
      </section>

      <section className="b1-band b1-band--bleed">
        <div className="b1-why">
          <img src="/images/dynamic/accents/diya-lotus.webp" alt="" loading="lazy" />
          <div className="b1-why-body">
            <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(26px, 2.7vw, 36px)', fontWeight: 700, color: 'var(--vc-oxblood)', margin: 0 }}>
              {isHi ? 'कम स्कोर निर्णय नहीं — बेहतर समझ का नक्शा है' : 'Insight Over Verdicts'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '64ch' }}>
              {isHi
                ? 'हर संबंध में सहजता और सीखने वाले क्षेत्र दोनों होते हैं। यह टूल सिर्फ़ एक प्रतिशत नहीं देता — बल्कि चार स्पष्ट स्तरों पर दिखाता है कि आप कहाँ एक-दूसरे को सबसे अच्छा समझते हैं और कहाँ धैर्य मदद करता है।'
                : 'Rather than reducing a relationship to a single percentage, this reading examines four distinct layers — life direction, everyday habits, working together, and what the heart wants — showing exactly where harmony flows and where patience helps.'}
            </p>
          </div>
        </div>
      </section>

      <section className="b1-band">
        <div className="b1-in">
          <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? '4 अनुकूलता क्षेत्र' : 'Four Pillars of Your Bond'}</h2><span className="ln r" /></div>
          <div className="b1-4col">
            {[
              { eye: isHi ? 'भाग्यांक' : 'Life Paths', t: isHi ? 'जीवन की दिशा' : 'Direction in Life', d: isHi ? 'बड़े लक्ष्य और साझा भविष्य की सहजता।' : 'Shared long-term aims & big life decisions.' },
              { eye: isHi ? 'मूलांक' : 'Birth Days', t: isHi ? 'रोज़ का स्वभाव' : 'Everyday Nature', d: isHi ? 'दिनचर्या, आदतों और मिज़ाज का मेल।' : 'Daily habits, moods & household rhythm.' },
              { eye: isHi ? 'नामांक' : 'Destiny Names', t: isHi ? 'साथ काम करना' : 'Working Together', d: isHi ? 'परियोजनाओं व ज़िम्मेदारियों में तालमेल।' : 'Teamwork when building a life together.' },
              { eye: isHi ? 'स्वर अंक' : 'Soul Urge', t: isHi ? 'मन की चाह' : 'What the Heart Wants', d: isHi ? 'भावनाओं और स्नेह अभिव्यक्ति का सामंजस्य।' : 'Emotional needs & how love is shown.' },
            ].map((item, i) => (
              <article key={item.t} className={`b1-lux${i === 3 ? ' b1-lux--rose' : i === 1 ? ' b1-lux--warm' : ''}`}>
                <div className="b1-lux-head"><span className={`b1-jewel${i === 3 ? ' b1-jewel--gold' : ''}`}><LotusFlourish size={18} /></span><div><p className="b1-lux-eye">{item.eye}</p><h3 className="b1-lux-title" style={{ fontSize: 19 }}>{item.t}</h3></div></div>
                <p className="b1-lux-text">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={isHi ? 'दोनों साथियों के चारों अंकों की परस्पर मित्रता से 0–2 अंक (कुल 8 में से) दिए जाते हैं।' : 'Each of the four pillars scores 0 (contrasting), 1 (neutral), or 2 (friendly) for a balanced total out of 8.'}
        steps={[
          { number: '1', title: isHi ? 'दोनों के अंक' : 'Extract 4 numbers each', description: isHi ? 'जन्म तिथि से मूलांक-भाग्यांक और नाम से नामांक-स्वर अंक।' : 'Life Path & Birth Day from DOB; Destiny & Soul Urge from names.' },
          { number: '2', title: isHi ? 'ग्रह मित्रता स्कोर' : 'Compare planet harmony', description: isHi ? 'हर जोड़ी को 0, 1 या 2 अंक दें।' : 'Score each pair as friendly (2), neutral (1), or contrasting (0).' },
          { number: '3', title: isHi ? 'संयुक्त संबंध अंक' : 'Combined number reading', description: isHi ? 'दोनों भाग्यांक जोड़कर रिश्ते की मुख्य ऊर्जा जानें।' : 'Add both Life Paths to reveal your combined relationship vibration.' },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={isHi ? ['दोनों के भाग्यांक और मूलांक', 'अंग्रेजी नाम के अक्षर व स्वर', 'संयुक्त संबंध अंक (1–9)'] : ['Both Life Path & Birth Day numbers', 'Name Destiny & Soul Urge vowels', 'Combined relationship number']}
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। विवाह मिलान (अष्टकूट 36 गुण) के लिए कुंडली मिलान कैलकुलेटर देखें।' : 'For educational and informational purposes only. For 36-guna Vedic Ashtakoot matching, use our Marriage Matching tool.'}
        samplePlate="3 + 6"
        sampleTiles={[{ ch: 'L', val: 3 }, { ch: 'O', val: 6 }, { ch: 'V', val: 4 }, { ch: 'E', val: 5 }]}
        sampleCoreNumber="9"
      />

      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="love-compatibility-numerology" locale={locale} />
      </div>

      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={isHi ? 'अंकशास्त्र प्रेम मिलान, भाग्यांक जोड़ी और विवाह मिलान से जुड़े प्रश्न।' : 'Common questions about numerology compatibility & relationship scores.'}
        faqs={faqs}
        helpCard={{ title: isHi ? 'वैदिक कुंडली मिलान चाहिए?' : 'Looking for 36-guna matching?', description: isHi ? 'अष्टकूट गुण, मंगल और नाड़ी दोष जाँचने के लिए विवाह मिलान खोलें।' : 'Run complete Vedic Ashtakoot, Mangal & Nadi Dosha checks.', ctaLabel: isHi ? 'कुंडली मिलान खोलें' : 'Open Marriage Matching', ctaHref: isHi ? '/hi/tools/marriage-matching' : '/tools/marriage-matching' }}
      />

      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={isHi ? 'यह निशुल्क प्रेम अनुकूलता कैलकुलेटर अपने साथी या मित्रों के साथ साझा करें ताकि वे अपने संबंध के 4 मुख्य स्तर निशुल्क जाँच सकें।' : 'Share this free Love Compatibility Numerology calculator so couples and friends can explore their relationship rhythm privately.'}
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'प्रेम अनुकूलता कैलकुलेटर' : 'Love Compatibility'}
        cardSub={isHi ? 'जन्म तिथि और नाम से मिलान' : '4-Pillar Relationship Reading'}
        cardImageSrc="/images/dynamic/tools/love-compatibility/hero.webp"
        shareUrl={toolUrl}
        shareText={isHi ? 'अंकशास्त्र से अपनी प्रेम अनुकूलता निशुल्क जाँचें:' : 'Check your numerology love compatibility free:'}
        labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }}
      />

      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={isHi ? 'कुंडली मिलान, विवाह समय, भाग्यांक और शुभ रंग भी देखें।' : 'Explore Marriage Matching, Marriage Timing, Life Path & Lucky Colour.'}
        variant="four-up"
        items={[
          { id: 'marriage-matching', name: isHi ? 'कुंडली मिलान' : 'Marriage Matching', description: isHi ? '36 गुण अष्टकूट और दोष जाँच।' : 'Full 36-guna Ashtakoot & dosha check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: दोनों जन्म विवरण' : 'Input: Both Birth Details', href: isHi ? '/hi/tools/marriage-matching' : '/tools/marriage-matching', imageSrc: '/images/dynamic/tools/kundali/hero.webp' },
          { id: 'life-path-number', name: isHi ? 'लाइफ पाथ नंबर' : 'Life Path Number', description: isHi ? 'अपना मूलांक व भाग्यांक गहराई से जानें।' : 'Discover your Mulank & Bhagyank traits.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Birth Date', href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number', imageSrc: '/images/dynamic/tools/life-path-number/hero.webp' },
          { id: 'destiny-number', name: isHi ? 'डेस्टिनी नंबर' : 'Destiny Number', description: isHi ? 'नाम के अक्षर व स्वर से स्वभाव।' : 'Read Expression & Soul Urge traits.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name', href: isHi ? '/hi/tools/destiny-number' : '/tools/destiny-number', imageSrc: '/images/dynamic/tools/destiny-number/hero.webp' },
          { id: 'lucky-color', name: isHi ? 'शुभ रंग कैलकुलेटर' : 'Lucky Colour', description: isHi ? 'अपने संबंध और जीवन के शुभ रंग।' : 'Discover shades aligned to your planet.', categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology', inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Birth Date', href: isHi ? '/hi/tools/lucky-color' : '/tools/lucky-color', imageSrc: '/images/dynamic/tools/lucky-color/hero.webp' },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये सुझाव पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं।' : 'For educational and informational purposes only. Based on traditional numerology principles.'}
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
