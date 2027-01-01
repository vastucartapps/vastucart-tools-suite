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
import { BankToolForm } from './BankToolForm';
import './lucky-bank-tool.css';

export const revalidate = 3600;

type Props = {
  params: Promise<{ locale: string }>;
};

const BANK_REF: Array<{ n: number; planet: { en: string; hi: string }; note: { en: string; hi: string } }> = [
  { n: 1, planet: { en: 'Sun', hi: 'सूर्य' }, note: { en: 'New ventures, business income & independent wealth.', hi: 'नए उद्यम, व्यावसायिक आय और स्वतंत्र धन।' } },
  { n: 2, planet: { en: 'Moon', hi: 'चंद्र' }, note: { en: 'Joint savings, family funds & cooperative ventures.', hi: 'संयुक्त बचत, पारिवारिक निधि और साझेदारी।' } },
  { n: 3, planet: { en: 'Jupiter', hi: 'गुरु' }, note: { en: 'Expansion, investments & long-term growth accounts.', hi: 'धन विस्तार, निवेश और दीर्घकालिक वृद्धि।' } },
  { n: 4, planet: { en: 'Rahu', hi: 'राहु' }, note: { en: 'Fixed deposits, rent & steady disciplined savings.', hi: 'सावधि जमा, स्थिर बचत और अनुशासित कोष।' } },
  { n: 5, planet: { en: 'Mercury', hi: 'बुध' }, note: { en: 'Current business accounts, trading & active cash flow.', hi: 'चालू खाता, व्यापार और तेज़ नकदी प्रवाह।' } },
  { n: 6, planet: { en: 'Venus', hi: 'शुक्र' }, note: { en: 'Family comfort, home upgrades & lifestyle reserves.', hi: 'पारिवारिक सुविधा, गृह सुधार और जीवनशैली कोष।' } },
  { n: 7, planet: { en: 'Ketu', hi: 'केतु' }, note: { en: 'Education, research grants & quiet reserve funds.', hi: 'शिक्षा, शोध निधि और शांत आरक्षित कोष।' } },
  { n: 8, planet: { en: 'Saturn', hi: 'शनि' }, note: { en: 'Retirement, legal funds & slow lasting accumulation.', hi: 'सेवानिवृत्ति और स्थायी दीर्घकालिक संचय।' } },
  { n: 9, planet: { en: 'Mars', hi: 'मंगल' }, note: { en: 'Property funds, trusts & charitable reserves.', hi: 'संपत्ति निधि, ट्रस्ट और दान संबंधी खाते।' } },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.luckyBankAccountNumber',
  });

  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    authors: [{ name: 'VastuCart' }],
    creator: 'VastuCart',
    publisher: 'VastuCart',
    alternates: {
      canonical: locale === 'en' ? '/tools/lucky-bank-account-number' : `/${locale}/tools/lucky-bank-account-number`,
      languages: {
        en: '/tools/lucky-bank-account-number',
        hi: '/hi/tools/lucky-bank-account-number',
        'x-default': '/tools/lucky-bank-account-number',
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en'
        ? 'https://www.vastucart.in/tools/lucky-bank-account-number'
        : `https://www.vastucart.in/${locale}/tools/lucky-bank-account-number`,
      siteName: 'VastuCart',
      images: [{
        url: 'https://www.vastucart.in/images/blog/lucky-bank-account-number/hero.webp',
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
      images: ['https://www.vastucart.in/images/blog/lucky-bank-account-number/hero.webp'],
    },
  };
}

export default async function LuckyBankAccountPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.luckyBankAccountNumber',
  });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lucky-bank-account-number'
    : 'https://www.vastucart.in/tools/lucky-bank-account-number';

  return (
    <div className="ba-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="lucky-bank-account-number"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/lucky-bank-account-number/hero.webp"
      />

      {/* Full-Width Hero */}
      <section className="ba-hero">
        <img
          className="ba-hero-bg"
          src="/images/dynamic/tools/lucky-bank-account-number/hero.webp"
          alt=""
          aria-hidden="true"
        />
        <div className="ba-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap ba-hero-in">
          <div className="ba-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'शुभ बैंक खाता नंबर' : 'Lucky Bank Account'}</span>
            </nav>

            <p className="ba-eye">{isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}</p>
            <h1 className="ba-h1">{isHi ? 'शुभ बैंक खाता नंबर जांचें' : 'Lucky Bank Account Number'}</h1>
            <p className="ba-sub">
              {isHi
                ? 'पूरी गोपनीयता के साथ अपने खाता नंबर का योग, स्वामी ग्रह और जन्म तिथि अनुकूलता जानें — केवल अंतिम 4 अंक दिखते हैं।'
                : 'Privately check your bank account number total, ruling planet, and birth-date harmony — only the last 4 digits are ever shown.'}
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
              <span>{isHi ? 'कोई बैंक नाम या PIN नहीं' : 'No bank name or PIN'}</span>
            </span>
            <span className="vc-trust-item" role="listitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
              </svg>
              <span>{isHi ? 'केवल अंतिम 4 अंक दिखते हैं' : 'Last 4 digits shown only'}</span>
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
      <section className="ba-form-wrap">
        <div className="ts-wrap">
          <BankToolForm locale={locale} />
        </div>
      </section>

      {/* Editorial Intro (Distinct Image) */}
      <section className="ba-band ba-band--bleed" aria-labelledby="ba-why-h">
        <div className="ba-why">
          <img src="/images/dynamic/accents/astrolabe-books.webp" alt="" loading="lazy" />
          <div className="ba-why-body">
            <h2 id="ba-why-h" style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(28px, 2.8vw, 38px)', fontWeight: 700, color: 'var(--vc-oxblood)', margin: 0 }}>
              {isHi ? 'खाता नंबर का योग कब काम आता है' : 'When Account Numerology Matters'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>
              {isHi
                ? 'कोई भी खाता नंबर अपने आप धन नहीं बढ़ाता — नियमित बचत और सही वित्तीय योजना सबसे महत्वपूर्ण है। अंकशास्त्र केवल यह दिखाता है कि उपलब्ध विकल्पों में से कौन-सा योग आपके मूलांक व भाग्यांक से बेहतर मेल खाता है।'
                : 'No account number creates wealth on its own — disciplined saving and sound planning do. Numerology is most helpful when a bank offers a choice of numbers, helping you compare options against your Mulank and Bhagyank.'}
            </p>
          </div>
        </div>
      </section>

      {/* What Your Reading Reveals */}
      <section className="ba-band" aria-labelledby="ba-rev-h">
        <div className="ba-in">
          <div className="ba-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ba-rev-h">{isHi ? 'आपके परिणाम में क्या मिलेगा' : 'What Your Reading Reveals'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <div className="ba-3col">
            <div className="ba-info-card">
              <span className="ba-jewel" aria-hidden="true"><LotusFlourish size={22} /></span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 6px' }}>
                {isHi ? 'वित्तीय स्कोर व ग्रह स्वामी' : 'Rating & Ruling Planet'}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                {isHi ? 'स्वामी ग्रह के साथ जन्म तिथि स्कोर (/5) और ज़रूरत हो तो बेहतर योग सुझाव।' : 'Transparent points out of 5, ruling planet, and better totals when applicable.'}
              </p>
            </div>
            <div className="ba-info-card">
              <span className="ba-jewel ba-jewel--gold" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
              </span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 6px' }}>
                {isHi ? 'उपयुक्त खाता प्रकार' : 'Best Account Uses'}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                {isHi ? 'जानें कि यह अंक बचत, चालू/व्यापार खाता, निवेश या संयुक्त कोष में किसके अनुकूल है।' : 'See whether your total suits savings, current/business use, FD, or joint accounts.'}
              </p>
            </div>
            <div className="ba-info-card">
              <span className="ba-jewel ba-jewel--terra" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
              </span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 6px' }}>
                {isHi ? 'अंतिम 4 अंक गोपनीयता' : 'Masked Last-4 Privacy'}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                {isHi ? 'पूरा खाता नंबर कभी स्क्रीन, PDF या शेयर लिंक में नहीं दिखाया जाता।' : 'Full account digits are never shown on the result screen, PDF, or share link.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TS-GAP-032: SSR 1–9 Wealth & Banking Number Guide */}
      <section className="ba-band" aria-labelledby="ba-ref-h">
        <div className="ba-in">
          <div className="ba-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ba-ref-h">{isHi ? 'बैंक खाता अंक 1 से 9 मार्गदर्शिका' : 'Bank Account Totals 1–9 Guide'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ba-sec-sub">
            {isHi
              ? 'हर खाता योग किसी विशिष्ट ग्रह ऊर्जा से जुड़ता है — व्यापारिक खाते (5), निवेश विस्तार (3), या स्थिर बचत (4, 8)।'
              : 'Different account totals align traditionally with distinct financial purposes — such as business cash flow (5), growth (3), or steady deposits (4, 8).'}
          </p>
          <div className="ba-ref-grid">
            {BANK_REF.map((item) => (
              <div key={item.n} className="ba-ref-cell">
                <span className="ba-seal">{item.n}</span>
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

      {/* LOCKED Component 02: How We Calculate (Exact: 1+2+3+4+5+6+7+8+9+0 = 45 → 9) */}
      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={
          isHi
            ? 'स्पेस व हाइफ़न हटाकर खाता संख्या के सभी अंक जोड़े जाते हैं और मास्टर अंक (11, 22) सुरक्षित रखे जाते हैं।'
            : 'We sum all digits of your account number (5–20 digits) and reduce step by step, preserving Master Numbers 11 and 22.'
        }
        steps={[
          {
            number: '1',
            title: isHi ? 'सभी अंक जोड़ें' : 'Sum account digits',
            description: isHi ? 'केवल अंकों (0–9) को आपस में जोड़कर कुल योग निकालें।' : 'Ignore spaces or hyphens and add all account digits together.',
          },
          {
            number: '2',
            title: isHi ? 'मूल अंक निकालें' : 'Reduce to core',
            description: isHi ? '11 और 22 को छोड़कर एकल अंक (1–9) प्राप्त करें।' : 'Reduce until a single digit or Master Number (11, 22) remains.',
          },
          {
            number: '3',
            title: isHi ? 'वित्तीय उपयोग व मिलान' : 'Check harmony & use',
            description: isHi ? 'वैकल्पिक जन्म तिथि से स्कोर देखें और अंतिम 4 अंक सुरक्षित रखें।' : 'Optionally score compatibility with your DOB; keep only last 4 visible.',
          },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={
          isHi
            ? ['पूरे खाता अंकों का योग (5–20)', 'ग्रह स्वामी और उपयुक्त उपयोग', 'केवल अंतिम 4 अंकों का प्रदर्शन']
            : ['Full account digit sum (5–20 digits)', 'Ruling planet & best account type', 'Strict last-4-digits privacy']
        }
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={
          isHi
            ? 'यह जानकारी केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है — यह कोई वित्तीय सलाह या लाभ की गारंटी नहीं है।'
            : 'For educational and informational purposes only — not financial advice and never a guarantee of gain or loss.'
        }
        samplePlate="1234567890"
        sampleTiles={[
          { ch: '1', val: 1 }, { ch: '2', val: 2 }, { ch: '3', val: 3 }, { ch: '4', val: 4 }, { ch: '5', val: 5 },
          { ch: '6', val: 6 }, { ch: '7', val: 7 }, { ch: '8', val: 8 }, { ch: '9', val: 9 }, { ch: '0', val: 0 },
        ]}
        sampleCoreNumber="9"
      />

      {/* Balanced 2-Column SSR BLUF Takeaway */}
      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="lucky-bank-account-number" locale={locale} />
      </div>

      {/* LOCKED Component 03: Heritage FAQ Guide */}
      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={
          isHi
            ? 'बैंक खाता अंकशास्त्र, गोपनीयता सुरक्षा और व्यापारिक बनाम बचत खाते से जुड़े प्रश्न।'
            : 'Common questions about bank account numerology, strict privacy, and choosing between savings or business accounts.'
        }
        faqs={faqs}
        helpCard={{
          title: isHi ? 'और सहायता चाहिए?' : 'Need more help?',
          description: isHi
            ? 'व्यक्तिगत अंकशास्त्र और व्यावसायिक खाता चयन मार्गदर्शन के लिए विशेषज्ञों से जुड़ें।'
            : 'Connect with our practitioners for personalised numerology guidance.',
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
            ? 'अपने परिवार और मित्रों के साथ यह निशुल्क शुभ बैंक खाता नंबर कैलकुलेटर साझा करें — कोई बैंक नाम या PIN नहीं मांगा जाता और सभी गणनाएँ आपके डिवाइस पर गोपनीय रहती हैं।'
            : 'Share this free Lucky Bank Account Number calculator with family and friends. No bank name, IFSC, or PIN is ever asked, and all calculations remain strictly private on each device.'
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'शुभ बैंक खाता नंबर कैलकुलेटर' : 'Lucky Bank Account Calculator'}
        cardSub={isHi ? 'गोपनीय अंकशास्त्र जांच' : 'Private Numerology Check'}
        cardImageSrc="/images/dynamic/tools/lucky-bank-account-number/hero.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? 'जानें कि आपकी बैंक खाता संख्या का योग और स्वामी ग्रह क्या दर्शाता है:'
            : 'Check your bank account number total privately (last 4 digits shown only):'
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
            ? 'अपने बैंक खाता अंक के साथ मोबाइल नंबर, वाहन नंबर और शुभ अंक भी जाँचें।'
            : 'Explore your mobile number, vehicle plate, Lucky Number, and Life Path together.'
        }
        variant="four-up"
        items={[
          {
            id: 'lucky-mobile-number',
            name: isHi ? 'शुभ मोबाइल नंबर' : 'Lucky Mobile Number',
            description: isHi ? '10-अंकों के मोबाइल नंबर का योग और दो नंबरों की तुलना।' : 'Check your 10-digit mobile total and compare two SIM choices.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: मोबाइल नंबर' : 'Input: Phone Digits',
            href: isHi ? '/hi/tools/lucky-mobile-number' : '/tools/lucky-mobile-number',
            imageSrc: '/images/dynamic/tools/lucky-mobile-number/hero.webp',
          },
          {
            id: 'lucky-vehicle-number',
            name: isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number',
            description: isHi ? 'किसी भी वाहन नंबर प्लेट का स्वामी ग्रह और अंक जानें।' : 'Check the numerology total and planetary ruler of any plate.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: वाहन नंबर' : 'Input: Plate Number',
            href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number',
            imageSrc: '/images/dynamic/tools/vehicle/hero.webp',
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
            description: isHi ? 'अपनी जन्म तिथि से मुख्य जीवन उद्देश्य और चरण पढ़ें।' : 'Read your core birth-date purpose alongside your finances.',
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
            ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं और पेशेवर वित्तीय सलाह का विकल्प नहीं हैं।'
            : 'For educational and informational purposes only. These calculations are based on traditional numerology principles and should not replace professional financial advice.'
        }
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
