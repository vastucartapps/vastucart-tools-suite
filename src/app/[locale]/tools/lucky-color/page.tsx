import React from 'react';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';
import { validateLocale } from '@/lib/utils/translations';
import {
  HowWeCalculate,
  ShareToolOrResult,
  ContinueExploration,
  LegalDisclaimerBanner,
  LotusFlourish,
} from '@/components/heritage';
import { LuckyColorToolForm } from './LuckyColorToolForm';
import './lucky-color-tool.css';

export const revalidate = 3600;

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.luckyColor',
  });

  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: [
      'lucky color calculator',
      'lucky colour by date of birth',
      'numerology colors',
      'vedic color therapy',
      'planetary colors',
      'chakra colors',
      'auspicious colors',
      locale === 'hi' ? 'भाग्यशाली रंग' : '',
      locale === 'hi' ? 'अंकशास्त्र रंग' : '',
    ].filter(Boolean),
    authors: [{ name: 'VastuCart' }],
    creator: 'VastuCart',
    publisher: 'VastuCart',
    alternates: {
      canonical: locale === 'en' ? '/tools/lucky-color' : `/${locale}/tools/lucky-color`,
      languages: {
        en: '/tools/lucky-color',
        hi: '/hi/tools/lucky-color',
        'x-default': '/tools/lucky-color',
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/lucky-color' : `https://www.vastucart.in/${locale}/tools/lucky-color`,
      siteName: 'VastuCart',
      images: [{
        url: 'https://www.vastucart.in/images/blog/lucky-color/hero.webp',
        width: 1200,
        height: 630,
        alt: t('meta.title'),
      }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@vastucart',
      creator: '@vastucart',
      title: t('meta.title'),
      description: t('meta.description'),
      images: ['https://www.vastucart.in/images/blog/lucky-color/hero.webp'],
    },
  };
}

export default async function LuckyColorPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  const isHi = locale === 'hi';
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.luckyColor',
  });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lucky-color'
    : 'https://www.vastucart.in/tools/lucky-color';

  return (
    <div className="lc-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="lucky-color"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/lucky-color/hero.webp"
      />

      {/* Full-Width Hero */}
      <section className="lc-hero">
        <img
          className="lc-hero-bg"
          src="/images/dynamic/tools/lucky-color/hero.webp"
          alt=""
          aria-hidden="true"
        />
        <div className="lc-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap lc-hero-in">
          <div className="lc-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'शुभ रंग' : 'Lucky Colour'}</span>
            </nav>

            <p className="lc-eye">{isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}</p>
            <h1 className="lc-h1">{isHi ? 'अपने शुभ रंग जानें' : 'Find Your Lucky Colours'}</h1>
            <p className="lc-sub">
              {isHi
                ? 'अपनी जन्म तिथि और नाम के ग्रह स्वामी के आधार पर दैनिक जीवन, घर और कार्यस्थल के लिए व्यक्तिगत रंग मार्गदर्शन।'
                : 'Personalised colour guidance for everyday life, home and work based on your birth date and ruling planet.'}
            </p>
          </div>
        </div>
      </section>

      {/* Jewelry-Grade Brushed-Gold Coin Trust Strip */}
      <div className="vc-trust-strip" role="list" aria-label={isHi ? 'विश्वास बिंदु' : 'Trust highlights'}>
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item" role="listitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" />
              </svg>
              <span>{isHi ? 'निशुल्क उपयोग' : 'Free to use'}</span>
            </span>
            <span className="vc-trust-item" role="listitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" />
              </svg>
              <span>{isHi ? 'कोई साइन-अप नहीं' : 'No sign-up required'}</span>
            </span>
            <span className="vc-trust-item" role="listitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
              </svg>
              <span>{isHi ? 'आपके ही डिवाइस पर गणना' : 'Private on this device'}</span>
            </span>
            <span className="vc-trust-item" role="listitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" />
              </svg>
              <span>{isHi ? 'वैदिक अंकशास्त्र विधि' : 'Traditional numerology method'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Input Form Card */}
      <section className="lc-form-wrap">
        <div className="ts-wrap">
          <LuckyColorToolForm locale={locale} />
        </div>
      </section>

      {/* Editorial Full-Bleed Intro Card */}
      <section className="lc-band lc-band--bleed" aria-labelledby="lc-personal-h">
        <div className="lc-why">
          <img src="/images/dynamic/accents/diya-lotus.webp" alt="" loading="lazy" />
          <div className="lc-why-body">
            <h2
              id="lc-personal-h"
              style={{
                fontFamily: 'var(--vc-font-serif)',
                fontSize: 'clamp(28px, 2.8vw, 38px)',
                fontWeight: 700,
                color: 'var(--vc-oxblood)',
                margin: 0,
              }}
            >
              {isHi ? 'रंगों को व्यक्तिगत रूप से समझें' : 'A More Personal Way to Explore Colour'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>
              {isHi
                ? 'शास्त्रीय वैदिक अंकशास्त्र में प्रत्येक ग्रह का अपना रंग कंपन होता है। आपकी जन्म तिथि (मूलांक और भाग्यांक) व नाम अंक का विश्लेषण करके यह टूल जीवन, घर और कार्यस्थल के लिए संतुलित व सहायक रंगों का सुझाव देता है।'
                : 'Each ruling planet carries its own traditional colour association. By analysing your birth day (Mulank), Life Path (Bhagyank), and name number, this tool builds a clear colour palette tailored for daily balance, spaces, and work.'}
            </p>
          </div>
        </div>
      </section>

      {/* What Your Colour Reading Will Reveal (6 Sculpted Jewel Cards) */}
      <section className="lc-band" aria-labelledby="lc-reveal-h">
        <div className="lc-in">
          <div className="lc-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lc-reveal-h">{isHi ? 'आपके परिणाम में क्या मिलेगा' : 'What Your Colour Reading Will Reveal'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>

          <div className="lc-grid6">
            <div className="lc-reveal-card">
              <span className="lc-jewel" aria-hidden="true"><LotusFlourish size={22} /></span>
              <div>
                <h3>{isHi ? 'प्राथमिक शुभ रंग' : 'Primary Lucky Colours'}</h3>
                <p>{isHi ? 'आपके शासक ग्रह और मुख्य अंक से सबसे अनुकूल रंग, चक्र और उपयोग के साथ।' : 'Your most supportive shades with hex codes, chakra links, and occasions.'}</p>
              </div>
            </div>
            <div className="lc-reveal-card">
              <span className="lc-jewel lc-jewel--gold" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><path d="M12 3a7 7 0 0 0 0 18c4 0 8-4 8-9s-4-9-8-9Z" /></svg>
              </span>
              <div>
                <h3>{isHi ? 'द्वितीयक रंग' : 'Secondary Colours'}</h3>
                <p>{isHi ? 'अतिरिक्त सहायक रंग जो स्थिरता और संतुलन लाते हैं।' : 'Complementary shades that bring balance, comfort, and daily harmony.'}</p>
              </div>
            </div>
            <div className="lc-reveal-card">
              <span className="lc-jewel lc-jewel--terra" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /></svg>
              </span>
              <div>
                <h3>{isHi ? 'जीवन क्षेत्रों के रंग' : 'Colours for Life Areas'}</h3>
                <p>{isHi ? 'करियर, स्वास्थ्य, धन और संबंधों के लिए अलग-अलग रंग सुझाव।' : 'Curated palettes for success, vitality, wealth, and relationships.'}</p>
              </div>
            </div>
            <div className="lc-reveal-card">
              <span className="lc-jewel lc-jewel--gold" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></svg>
              </span>
              <div>
                <h3>{isHi ? 'वार और मौसमी रंग' : 'Weekday & Seasonal Colours'}</h3>
                <p>{isHi ? 'सप्ताह के हर दिन (शुभ चिह्न सहित) और चारों मौसमों की गाइड।' : 'Seven-day wardrobe colours (marking auspicious days) plus seasonal picks.'}</p>
              </div>
            </div>
            <div className="lc-reveal-card">
              <span className="lc-jewel" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><path d="M3 11 12 3l9 8" /><path d="M5 10v10h14V10" /></svg>
              </span>
              <div>
                <h3>{isHi ? 'घर और कार्यस्थल के रंग' : 'Home Decor & Workwear'}</h3>
                <p>{isHi ? 'लिविंग स्पेस और प्रोफेशनल पहनावे के लिए व्यावहारिक रंग दिशा।' : 'Practical colour pairings for calm interiors and confident work attire.'}</p>
              </div>
            </div>
            <div className="lc-reveal-card">
              <span className="lc-jewel lc-jewel--terra" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><path d="m12 2 2.9 6.3 6.8.7-5.1 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8-5.1-4.6 6.8-.7L12 2Z" /></svg>
              </span>
              <div>
                <h3>{isHi ? 'इस वर्ष का पावर रंग' : "This Year's Power Colour"}</h3>
                <p>{isHi ? 'आपके वर्तमान पर्सनल ईयर चक्र से जुड़ा विशेष केंद्रित रंग।' : 'A dedicated accent shade aligned with your active Personal Year cycle.'}</p>
              </div>
            </div>
          </div>

          <div className="lc-avoid-note">
            <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 19, color: 'var(--vc-oxblood)', whiteSpace: 'nowrap' }}>
              {isHi ? 'कम उपयोग करने योग्य रंग' : 'Colours to Use Sparingly'}
            </strong>
            <div className="lc-fdiv" style={{ minHeight: 28 }} aria-hidden="true" />
            <p style={{ margin: 0, fontSize: 14, color: 'var(--vc-espresso)', lineHeight: 1.5 }}>
              {isHi
                ? 'ऐसे रंग जो आपके वर्तमान ग्रह पैटर्न के विपरीत पड़ सकते हैं — इन्हें वर्जित नहीं, बल्कि सीमित मात्रा में उपयोग करने की सलाह दी जाती है।'
                : 'Shades that sit less harmoniously with your ruling planet — not forbidden, simply best balanced with your supportive palette.'}
            </p>
          </div>
        </div>
      </section>

      {/* LOCKED Component 02: How We Calculate */}
      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={
          isHi
            ? 'आपके मूलांक, भाग्यांक और नाम अंक के ग्रह स्वामी से आपके शुभ और सहायक रंग तय किए जाते हैं।'
            : 'We derive your ruling planet from your birth day (Mulank), Life Path, and name number to map classic Vedic colour associations.'
        }
        steps={[
          {
            number: '1',
            title: isHi ? 'मुख्य अंक निकालें' : 'Read core numbers',
            description: isHi
              ? 'जन्म तिथि से मूलांक व भाग्यांक और नाम से एक्सप्रेशन अंक की गणना।'
              : 'Compute Mulank, Bhagyank, and Expression number from your birth details.',
          },
          {
            number: '2',
            title: isHi ? 'शासक ग्रह जोड़ें' : 'Map ruling planet',
            description: isHi
              ? 'प्रत्येक अंक को उसके पारंपरिक वैदिक ग्रह और रंग चक्र से जोड़ें।'
              : 'Match your core number to its traditional Vedic planet and colour profile.',
          },
          {
            number: '3',
            title: isHi ? 'व्यावहारिक पैलेट पाएँ' : 'Build your palette',
            description: isHi
              ? 'प्राथमिक, द्वितीयक, जीवन-क्षेत्र, साप्ताहिक, मौसमी व इस वर्ष का पावर रंग देखें।'
              : 'View primary, life-area, 7-day auspicious, seasonal, home, and power shades.',
          },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={
          isHi
            ? ['मूलांक और भाग्यांक के ग्रह स्वामी', 'प्राथमिक, द्वितीयक व वार रंग', 'व्यक्तिगत वर्ष का पावर रंग']
            : ['Mulank, Bhagyank & ruling planet', 'Primary, life-area & 7-day shades', 'Personal Year power colour']
        }
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={
          isHi
            ? 'अंकशास्त्र रंग मार्गदर्शन पारंपरिक और शैक्षिक उद्देश्यों के लिए है — किसी भी रंग का उपयोग आपकी पसंद और सुविधा पर निर्भर है।'
            : 'Numerology colour guidance is traditional and educational — always adapt colours thoughtfully to your comfort and preference.'
        }
        samplePlate="14051992"
        sampleTiles={[
          { ch: '1', val: 1 }, { ch: '4', val: 4 }, { ch: '0', val: 0 }, { ch: '5', val: 5 },
          { ch: '1', val: 1 }, { ch: '9', val: 9 }, { ch: '9', val: 9 }, { ch: '2', val: 2 },
        ]}
        sampleCoreNumber="4"
      />

      {/* Balanced 2-Column SSR BLUF Takeaway */}
      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="lucky-color" locale={locale} />
      </div>

      {/* LOCKED Component 03: Heritage FAQ Guide */}
      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={
          isHi
            ? 'जन्म तिथि से शुभ रंग, वार अनुसार वस्त्र और कम उपयोग करने योग्य रंगों से जुड़े प्रश्न।'
            : 'Common questions about lucky colours by date of birth, weekday picks, and how to use shades sparingly.'
        }
        faqs={faqs}
        helpCard={{
          title: isHi ? 'और सहायता चाहिए?' : 'Need more help?',
          description: isHi
            ? 'वास्तु और ग्रह-आधारित रंग सलाह के लिए हमारे विशेषज्ञों से जुड़ें।'
            : 'Connect with our practitioners for personalised colour & Vastu guidance.',
          ctaLabel: isHi ? 'विशेषज्ञ परामर्श' : 'Consult Experts',
          ctaHref: 'https://consultations.vastucart.in',
        }}
      />

      {/* LOCKED Component 01: Share This Tool */}
      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={
          isHi
            ? 'अपने परिवार और मित्रों के साथ यह निशुल्क शुभ रंग कैलकुलेटर साझा करें ताकि वे भी अपनी जन्म तिथि के अनुसार प्राथमिक, साप्ताहिक, मौसमी और इस वर्ष का पावर रंग जान सकें। सभी गणनाएँ आपके डिवाइस पर सुरक्षित रहती हैं।'
            : 'Share this free Lucky Colour calculator with family and friends so they can discover their primary shades, auspicious weekday colours, home decor pairings, and Personal Year power colour from their date of birth. Everything runs privately on their device.'
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'शुभ रंग कैलकुलेटर' : 'Lucky Colour Calculator'}
        cardSub={isHi ? 'वैदिक अंकशास्त्र रंग गाइड' : 'Vedic Numerology Colour Guide'}
        cardImageSrc="/images/dynamic/tools/lucky-color/hero.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? 'अपनी जन्म तिथि के अनुसार अपने शुभ रंग, वार रंग और पावर कलर जानें:'
            : 'Find your lucky colours by date of birth for clothing, home & work:'
        }
        labels={{
          copy: isHi ? 'लिंक कॉपी' : 'Copy link',
          copied: isHi ? 'कॉपी हो गया' : 'Copied',
          whatsapp: 'WhatsApp',
          facebook: 'Facebook',
          pinterest: 'Pinterest',
          email: isHi ? 'ईमेल' : 'Email',
          nativeShare: isHi ? 'शेयर' : 'Share',
        }}
      />

      {/* LOCKED Component 07: Continue Your Exploration */}
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={
          isHi
            ? 'अपने शुभ रंगों को शुभ अंक, भाग्यांक और डेस्टिनी नंबर रीडिंग के साथ जोड़कर देखें।'
            : 'Pair your colour palette with Lucky Number, Life Path, Destiny Number, and Chaldean Name readings.'
        }
        variant="four-up"
        items={[
          {
            id: 'lucky-number',
            name: isHi ? 'शुभ अंक (Lucky Number)' : 'Lucky Number',
            description: isHi ? 'अपनी जन्म तिथि के लिए अनुकूल और सहायक अंक जानें।' : 'Discover supportive numbers aligned with your birth-date planets.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number',
            imageSrc: '/images/dynamic/tools/lucky-number/hero.webp',
          },
          {
            id: 'life-path-number',
            name: isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number',
            description: isHi ? 'जन्म तिथि से अपना मूल जीवन उद्देश्य और चरण पढ़ें।' : 'Read your birth-date core purpose and long-term themes.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
            imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
          },
          {
            id: 'destiny-number',
            name: isHi ? 'डेस्टिनी नंबर (Destiny)' : 'Destiny Number',
            description: isHi ? 'अपने पूरे जन्म नाम से प्रतिभाएँ और करियर दिशा जानें।' : 'Uncover talents and career alignment from your full birth name.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: पूरा जन्म नाम' : 'Input: Full Birth Name',
            href: isHi ? '/hi/tools/destiny-number' : '/tools/destiny-number',
            imageSrc: '/images/dynamic/tools/destiny-number/hero.webp',
          },
          {
            id: 'chaldean-numerology',
            name: isHi ? 'कैल्डियन नेम नंबर' : 'Chaldean Name Number',
            description: isHi ? 'पारंपरिक 1–8 विधि से अपने नाम का संयुक्त अंक जानें।' : 'Check your compound total (10–52) in the Chaldean system.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name',
            href: isHi ? '/hi/tools/chaldean-numerology' : '/tools/chaldean-numerology',
            imageSrc: '/images/dynamic/tools/chaldean-name-number/hero.webp',
          },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      {/* LOCKED Component 09: Legal Disclaimer Banner */}
      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'}
        body={
          isHi
            ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं और पेशेवर सलाह का विकल्प नहीं हैं। महत्वपूर्ण निर्णयों के लिए योग्य विशेषज्ञ से परामर्श लें।'
            : 'For educational and informational purposes only. These calculations are based on traditional numerology principles and should not replace professional advice. Consult qualified experts for important life decisions.'
        }
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
