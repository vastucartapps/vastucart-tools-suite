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
import { MobileToolForm } from './MobileToolForm';
import './lucky-mobile-tool.css';

export const revalidate = 3600;

type Props = {
  params: Promise<{ locale: string }>;
};

const MOBILE_REF: Array<{ n: number; planet: { en: string; hi: string }; note: { en: string; hi: string } }> = [
  { n: 1, planet: { en: 'Sun', hi: 'सूर्य' }, note: { en: 'Leadership, founders, authority & independent work.', hi: 'नेतृत्व, संस्थापक और स्वतंत्र कार्य के लिए।' } },
  { n: 2, planet: { en: 'Moon', hi: 'चंद्र' }, note: { en: 'Counseling, diplomacy, partnerships & harmony.', hi: 'परामर्श, कूटनीति और साझेदारी के लिए।' } },
  { n: 3, planet: { en: 'Jupiter', hi: 'गुरु' }, note: { en: 'Teaching, media, sales, creativity & growth.', hi: 'शिक्षा, मीडिया, बिक्री और रचनात्मक कार्य।' } },
  { n: 4, planet: { en: 'Rahu', hi: 'राहु' }, note: { en: 'Tech, research, systems & unconventional paths.', hi: 'तकनीक, शोध और व्यवस्थित कार्यों के लिए।' } },
  { n: 5, planet: { en: 'Mercury', hi: 'बुध' }, note: { en: 'Trade, business calls, travel & communication.', hi: 'व्यापार, संवाद, यात्रा और त्वरित निर्णय।' } },
  { n: 6, planet: { en: 'Venus', hi: 'शुक्र' }, note: { en: 'Design, hospitality, luxury & client warmth.', hi: 'डिज़ाइन, आतिथ्य, परिवार और सौंदर्य क्षेत्र।' } },
  { n: 7, planet: { en: 'Ketu', hi: 'केतु' }, note: { en: 'Research, spirituality, healing & deep study.', hi: 'शोध, अध्यात्म, उपचार और गहन अध्ययन।' } },
  { n: 8, planet: { en: 'Saturn', hi: 'शनि' }, note: { en: 'Finance, law, real estate & long-term scale.', hi: 'वित्त, कानून, संपत्ति और दीर्घकालिक कार्य।' } },
  { n: 9, planet: { en: 'Mars', hi: 'मंगल' }, note: { en: 'Courage, sports, emergency roles & bold action.', hi: 'साहस, खेल, रक्षा और ऊर्जावान नेतृत्व।' } },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.luckyMobileNumber',
  });

  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    authors: [{ name: 'VastuCart' }],
    creator: 'VastuCart',
    publisher: 'VastuCart',
    alternates: {
      canonical: locale === 'en' ? '/tools/lucky-mobile-number' : `/${locale}/tools/lucky-mobile-number`,
      languages: {
        en: '/tools/lucky-mobile-number',
        hi: '/hi/tools/lucky-mobile-number',
        'x-default': '/tools/lucky-mobile-number',
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en'
        ? 'https://www.vastucart.in/tools/lucky-mobile-number'
        : `https://www.vastucart.in/${locale}/tools/lucky-mobile-number`,
      siteName: 'VastuCart',
      images: [{
        url: 'https://www.vastucart.in/images/blog/lucky-mobile-number/hero.webp',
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
      images: ['https://www.vastucart.in/images/blog/lucky-mobile-number/hero.webp'],
    },
  };
}

export default async function LuckyMobileNumberPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.luckyMobileNumber',
  });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lucky-mobile-number'
    : 'https://www.vastucart.in/tools/lucky-mobile-number';

  return (
    <div className="lm-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="lucky-mobile-number"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/lucky-mobile-number/hero.webp"
      />

      {/* Full-Width Hero */}
      <section className="lm-hero">
        <img
          className="lm-hero-bg"
          src="/images/dynamic/tools/lucky-mobile-number/hero.webp"
          alt=""
          aria-hidden="true"
        />
        <div className="lm-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap lm-hero-in">
          <div className="lm-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'शुभ मोबाइल नंबर' : 'Lucky Mobile Number'}</span>
            </nav>

            <p className="lm-eye">{isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}</p>
            <h1 className="lm-h1">{isHi ? 'शुभ मोबाइल नंबर जांचें' : 'Lucky Mobile Number'}</h1>
            <p className="lm-sub">
              {isHi
                ? 'अपने 10-अंकों के मोबाइल नंबर का योग, स्वामी ग्रह, जन्म तिथि से अनुकूलता और दो नंबरों की सीधी तुलना देखें।'
                : 'Check what your 10-digit mobile number adds up to, how it matches your birth date, and compare two numbers side by side.'}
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
      <section className="lm-form-wrap">
        <div className="ts-wrap">
          <MobileToolForm locale={locale} />
        </div>
      </section>

      {/* Editorial Intro (Distinct Image — zero repeat of hero bowls/phone!) */}
      <section className="lm-band lm-band--bleed" aria-labelledby="lm-why-h">
        <div className="lm-why">
          <img src="/images/dynamic/accents/astrolabe-books.webp" alt="" loading="lazy" />
          <div className="lm-why-body">
            <h2 id="lm-why-h" style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(28px, 2.8vw, 38px)', fontWeight: 700, color: 'var(--vc-oxblood)', margin: 0 }}>
              {isHi ? 'मोबाइल नंबर के सभी 10 अंक क्यों मायने रखते हैं' : 'Why All 10 Digits Count'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>
              {isHi
                ? 'अंकशास्त्र केवल अंतिम अंक नहीं, बल्कि आपके मोबाइल नंबर के पूरे 10 अंकों का योग पढ़ता है। वही नंबर किसी एक व्यक्ति के मूलांक और भाग्यांक का मित्र हो सकता है और दूसरे के लिए सामान्य।'
                : 'Numerology reads the complete 10-digit sum rather than just the final digit. Because planetary friendship depends on your Birth Day (Mulank) and Life Path (Bhagyank), adding your birth date unlocks a personalised compatibility score out of 5.'}
            </p>
          </div>
        </div>
      </section>

      {/* What Your Reading Reveals */}
      <section className="lm-band" aria-labelledby="lm-rev-h">
        <div className="lm-in">
          <div className="lm-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lm-rev-h">{isHi ? 'आपके परिणाम में क्या मिलेगा' : 'What Your Reading Reveals'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <div className="lm-3col">
            <div className="lm-info-card">
              <span className="lm-jewel" aria-hidden="true"><LotusFlourish size={22} /></span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 6px' }}>
                {isHi ? 'सटीक स्कोर और निर्णय' : 'Rating & Clear Verdict'}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                {isHi ? 'मूलांक और भाग्यांक से मिलान का स्कोर, और ज़रूरत होने पर बेहतर योग सुझाव।' : 'Transparent points out of 5 plus better totals when your current number is not Excellent.'}
              </p>
            </div>
            <div className="lm-info-card">
              <span className="lm-jewel lm-jewel--gold" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M8 10h8M8 14h5" /></svg>
              </span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 6px' }}>
                {isHi ? 'दो नंबरों की तुलना' : 'Compare Two Numbers'}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                {isHi ? 'नया सिम चुनते समय दो मोबाइल नंबरों को परिणाम पृष्ठ पर साथ-साथ तुलना करें।' : 'Choosing a new SIM? Compare a second candidate side by side directly on the result page.'}
              </p>
            </div>
            <div className="lm-info-card">
              <span className="lm-jewel lm-jewel--terra" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
              </span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 6px' }}>
                {isHi ? 'पूर्ण गोपनीयता' : 'Masked & Private'}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                {isHi ? 'परिणाम पर आपका नंबर आंशिक रूप से छुपा रहता है और शेयर लिंक में कभी नहीं जाता।' : 'Your number displays partially hidden by default and is never included in share links.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TS-GAP-028: Static 1–9 Lucky Mobile Reference Grid (SSR for SEO) */}
      <section className="lm-band" aria-labelledby="lm-ref-h">
        <div className="lm-in">
          <div className="lm-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="lm-ref-h">{isHi ? 'मोबाइल नंबर योग 1 से 9 संदर्भ' : 'Mobile Number Totals 1–9 Guide'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="lm-sec-sub">
            {isHi
              ? 'हर योग अपने ग्रह स्वामी से जुड़ा है। कौन-सा अंक आपके लिए श्रेष्ठ है यह जानने के लिए ऊपर अपनी जन्म तिथि जोड़कर जाँचें।'
              : 'Each total carries its ruling planet’s traditional focus. Check compatibility with your birth date above to know which totals truly suit you.'}
          </p>
          <div className="lm-ref-grid">
            {MOBILE_REF.map((item) => (
              <div key={item.n} className="lm-ref-cell">
                <span className="lm-seal">{item.n}</span>
                <div>
                  <strong style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 19, color: 'var(--vc-oxblood)', display: 'block', lineHeight: 1.15 }}>
                    {item.planet[locale]}
                  </strong>
                  <p style={{ margin: '3px 0 0', fontSize: 13, lineHeight: 1.46, color: 'var(--vc-charcoal)' }}>
                    {item.note[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCKED Component 02: How We Calculate (Exact: 9+8+7+6+5+4+3+2+1+0 = 45 → 9) */}
      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={
          isHi
            ? 'आपके मोबाइल नंबर के अंतिम 10 अंक जोड़े जाते हैं और मास्टर अंक (11, 22) सुरक्षित रखते हुए एकल अंक तक घटाए जाते हैं।'
            : 'We sum the last 10 digits of your mobile number and reduce to a single digit (preserving Master Numbers 11 and 22).'
        }
        steps={[
          {
            number: '1',
            title: isHi ? '10 अंक जोड़ें' : 'Sum 10 digits',
            description: isHi ? 'कंट्री कोड हटाकर अंतिम 10 अंकों का कुल योग निकालें।' : 'Drop any country code and add all 10 mobile digits together.',
          },
          {
            number: '2',
            title: isHi ? 'मूल अंक निकालें' : 'Reduce to core',
            description: isHi ? '11 और 22 को छोड़कर एकल अंक (1–9) प्राप्त करें।' : 'Reduce step by step until a single digit or Master Number remains.',
          },
          {
            number: '3',
            title: isHi ? 'जन्म तिथि से मिलान' : 'Match your DOB',
            description: isHi ? 'वैकल्पिक रूप से मूलांक और भाग्यांक के साथ मित्रता स्कोर देखें।' : 'Optionally score planetary harmony against your Mulank & Bhagyank.',
          },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={
          isHi
            ? ['पूरे 10 अंकों का योग', 'मास्टर अंक 11 और 22 की पहचान', 'मूलांक व भाग्यांक से मित्रता स्कोर']
            : ['All 10 digits (not just the last)', 'Master Numbers 11 and 22', 'Mulank & Bhagyank harmony score']
        }
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={
          isHi
            ? 'यह विश्लेषण केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है — किसी भी मोबाइल नंबर से सफलता की गारंटी नहीं होती।'
            : 'For educational and informational purposes only — no phone number total guarantees financial or personal outcomes.'
        }
        samplePlate="9876543210"
        sampleTiles={[
          { ch: '9', val: 9 }, { ch: '8', val: 8 }, { ch: '7', val: 7 }, { ch: '6', val: 6 }, { ch: '5', val: 5 },
          { ch: '4', val: 4 }, { ch: '3', val: 3 }, { ch: '2', val: 2 }, { ch: '1', val: 1 }, { ch: '0', val: 0 },
        ]}
        sampleCoreNumber="9"
      />

      {/* Balanced 2-Column SSR BLUF Takeaway */}
      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="lucky-mobile-number" locale={locale} />
      </div>

      {/* LOCKED Component 03: Heritage FAQ Guide */}
      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={
          isHi
            ? 'मोबाइल नंबर योग, व्यवसाय के लिए शुभ अंक और जन्म तिथि अनुकूलता से जुड़े प्रश्न।'
            : 'Common questions about mobile number totals, business numbers, and birth-date compatibility.'
        }
        faqs={faqs}
        helpCard={{
          title: isHi ? 'और सहायता चाहिए?' : 'Need more help?',
          description: isHi
            ? 'व्यक्तिगत अंकशास्त्र और नंबर चयन परामर्श के लिए हमारे विशेषज्ञों से जुड़ें।'
            : 'Connect with our practitioners for personalised number selection guidance.',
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
            ? 'अपने परिवार और मित्रों के साथ यह निशुल्क शुभ मोबाइल नंबर कैलकुलेटर साझा करें ताकि वे भी अपने नंबर का योग, स्वामी ग्रह, जन्म तिथि अनुकूलता और दो नंबरों की तुलना देख सकें। नंबर कभी साझा नहीं होते।'
            : 'Share this free Lucky Mobile Number calculator with family and friends so they can check their 10-digit total, birth-date compatibility, and compare SIM choices side by side. Phone numbers stay strictly private on each device.'
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'शुभ मोबाइल नंबर कैलकुलेटर' : 'Lucky Mobile Number Calculator'}
        cardSub={isHi ? 'वैदिक अंकशास्त्र जांच' : 'Vedic Numerology Check'}
        cardImageSrc="/images/dynamic/tools/lucky-mobile-number/hero.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? 'जानें कि आपका मोबाइल नंबर आपकी जन्म तिथि के अनुसार शुभ है या नहीं:'
            : 'Check if your mobile number is lucky for your birth date — free & private:'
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
            ? 'अपने मोबाइल नंबर के साथ वाहन नंबर, बैंक खाता संख्या और शुभ अंक भी जाँचें।'
            : 'Check your vehicle plate, bank account number, Lucky Number, and Life Path together.'
        }
        variant="four-up"
        items={[
          {
            id: 'lucky-vehicle-number',
            name: isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number',
            description: isHi ? 'अपनी गाड़ी के नंबर प्लेट का अंक और स्वामी ग्रह देखें।' : 'Check the numerology total and planetary ruler of any number plate.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: वाहन नंबर' : 'Input: Plate Number',
            href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number',
            imageSrc: '/images/dynamic/tools/vehicle/hero.webp',
          },
          {
            id: 'lucky-bank-account-number',
            name: isHi ? 'शुभ बैंक खाता नंबर' : 'Lucky Bank Account',
            description: isHi ? 'अपने खाता नंबर का वित्तीय अंक और जन्म तिथि तालमेल जानें।' : 'Review your account number total privately (last 4 digits shown).',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: खाता संख्या' : 'Input: Account Digits',
            href: isHi ? '/hi/tools/lucky-bank-account-number' : '/tools/lucky-bank-account-number',
            imageSrc: '/images/dynamic/tools/lucky-bank-account-number/hero.webp',
          },
          {
            id: 'lucky-number',
            name: isHi ? 'शुभ अंक (Lucky Number)' : 'Lucky Number',
            description: isHi ? 'अपनी जन्म तिथि के सबसे सहायक अंक जानें।' : 'Find your personal supportive numbers from your birth date.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number',
            imageSrc: '/images/dynamic/tools/lucky-number/hero.webp',
          },
          {
            id: 'life-path-number',
            name: isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number',
            description: isHi ? 'अपनी जन्म तिथि से मुख्य जीवन उद्देश्य और चरण पढ़ें।' : 'Read your core birth-date purpose alongside your phone number.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
            imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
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
