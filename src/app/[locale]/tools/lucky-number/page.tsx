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
import { LuckyNumberToolForm } from './LuckyNumberToolForm';
import './lucky-number-tool.css';

export const revalidate = 3600;

interface Props {
  params: Promise<{ locale: string }>;
}

const LUCKY_NUM_GUIDE: Array<{ n: number; planet: { en: string; hi: string }; note: { en: string; hi: string } }> = [
  { n: 1, planet: { en: 'Sun (Surya)', hi: 'सूर्य' }, note: { en: 'Fire · Leadership, initiative, authority & fresh starts.', hi: 'अग्नि · नेतृत्व, नई शुरुआत और आत्मविश्वास।' } },
  { n: 2, planet: { en: 'Moon (Chandra)', hi: 'चंद्रमा' }, note: { en: 'Water · Intuition, harmony, partnerships & peace.', hi: 'जल · अंतर्ज्ञान, साझेदारी और संतुलन।' } },
  { n: 3, planet: { en: 'Jupiter (Guru)', hi: 'बृहस्पति' }, note: { en: 'Ether · Wisdom, growth, teaching & optimism.', hi: 'आकाश · ज्ञान, विस्तार और सकारात्मकता।' } },
  { n: 4, planet: { en: 'Rahu', hi: 'राहु' }, note: { en: 'Air · Systems, innovation, discipline & planning.', hi: 'वायु · व्यवस्था, नवाचार और स्थिर योजना।' } },
  { n: 5, planet: { en: 'Mercury (Budh)', hi: 'बुध' }, note: { en: 'Earth · Commerce, travel, wit & communication.', hi: 'पृथ्वी · व्यापार, संवाद और लचीलापन।' } },
  { n: 6, planet: { en: 'Venus (Shukra)', hi: 'शुक्र' }, note: { en: 'Water · Beauty, family, art, comfort & diplomacy.', hi: 'जल · सौंदर्य, परिवार, कला और सुख।' } },
  { n: 7, planet: { en: 'Ketu', hi: 'केतु' }, note: { en: 'Water · Research, contemplation & spiritual depth.', hi: 'जल · शोध, गहन अध्ययन और अध्यात्म।' } },
  { n: 8, planet: { en: 'Saturn (Shani)', hi: 'शनि' }, note: { en: 'Earth · Patience, justice, scale & lasting wealth.', hi: 'पृथ्वी · धैर्य, अनुशासन और स्थायी प्रगति।' } },
  { n: 9, planet: { en: 'Mars (Mangal)', hi: 'मंगल' }, note: { en: 'Fire · Courage, energy, completion & service.', hi: 'अग्नि · साहस, ऊर्जा और जनसेवा।' } },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.luckyNumber',
  });

  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    authors: [{ name: 'VastuCart' }],
    creator: 'VastuCart',
    publisher: 'VastuCart',
    alternates: {
      canonical: locale === 'en' ? '/tools/lucky-number' : `/${locale}/tools/lucky-number`,
      languages: {
        en: '/tools/lucky-number',
        hi: '/hi/tools/lucky-number',
        'x-default': '/tools/lucky-number',
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en'
        ? 'https://www.vastucart.in/tools/lucky-number'
        : `https://www.vastucart.in/${locale}/tools/lucky-number`,
      siteName: 'VastuCart',
      images: [{
        url: 'https://www.vastucart.in/images/blog/lucky-number/hero.webp',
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
      images: ['https://www.vastucart.in/images/blog/lucky-number/hero.webp'],
    },
  };
}

export default async function LuckyNumberPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.luckyNumber',
  });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lucky-number'
    : 'https://www.vastucart.in/tools/lucky-number';

  return (
    <div className="ln-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="lucky-number"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/lucky-number/hero.webp"
      />

      {/* Full-Width Hero */}
      <section className="ln-hero">
        <img
          className="ln-hero-bg"
          src="/images/dynamic/tools/lucky-number/hero-wide.webp"
          alt=""
          aria-hidden="true"
        />
        <div className="ln-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap ln-hero-in">
          <div className="ln-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'शुभ अंक' : 'Lucky Number'}</span>
            </nav>

            <p className="ln-eye">{isHi ? 'वैदिक अंकशास्त्र टूल' : 'Numerology Tool'}</p>
            <h1 className="ln-h1">{isHi ? 'जन्म तिथि से शुभ अंक जानें' : 'Lucky Number by Date of Birth'}</h1>
            <p className="ln-sub">
              {isHi
                ? 'अपनी जन्म तिथि से प्राथमिक व द्वितीयक शुभ अंक, 1–31 शुभ तारीख कैलेंडर, दिन, महीने, पर्सनल ईयर और किसी भी संख्या की जांच करें।'
                : 'Discover your primary lucky numbers, 1–31 lucky dates calendar, days, months, Personal Year focus, and check any number or date instantly.'}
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
              <span>{isHi ? 'कोई जन्म समय आवश्यक नहीं' : 'No birth time needed'}</span>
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
              <span>{isHi ? 'वैदिक अंकशास्त्र विधि' : 'Traditional Vedic method'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Input Form Card */}
      <section className="ln-form-wrap">
        <div className="ts-wrap">
          <LuckyNumberToolForm locale={locale} />
        </div>
      </section>

      {/* Editorial Intro (Distinct Image) */}
      <section className="ln-band ln-band--bleed" aria-labelledby="ln-why-h">
        <div className="ln-why">
          <img src="/images/dynamic/accents/diya-lotus.webp" alt="" loading="lazy" />
          <div className="ln-why-body">
            <h2 id="ln-why-h" style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 'clamp(28px, 2.8vw, 38px)', fontWeight: 700, color: 'var(--vc-oxblood)', margin: 0 }}>
              {isHi ? 'मूलांक और भाग्यांक मिलकर आपके शुभ अंक कैसे बनाते हैं' : 'How Mulank & Bhagyank Shape Your Lucky Numbers'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '66ch' }}>
              {isHi
                ? 'वैदिक अंकशास्त्र आपके शुभ अंक दो मूल स्तंभों से निकालता है: जन्म दिन का अंक (मूलांक) और पूरी जन्म तिथि का योग (भाग्यांक)। फिर दोनों के मित्र ग्रह सहायक अंक तय करते हैं, और विपरीत ग्रह वे अंक बताते हैं जिनका उपयोग संतुलित रखना बेहतर है।'
                : 'Vedic numerology builds your personal lucky set from two pillars: your Birth Day number (Mulank) and your full-date Life Path (Bhagyank). Numbers friendly to both become supportive picks; numbers in tension with either are marked calmly for balanced use.'}
            </p>
          </div>
        </div>
      </section>

      {/* What Your Reading Reveals */}
      <section className="ln-band" aria-labelledby="ln-rev-h">
        <div className="ln-in">
          <div className="ln-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ln-rev-h">{isHi ? 'आपके परिणाम में क्या मिलेगा' : 'What Your Reading Reveals'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <div className="ln-3col">
            <div className="ln-info-card">
              <span className="ln-jewel" aria-hidden="true"><LotusFlourish size={22} /></span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 6px' }}>
                {isHi ? 'प्राथमिक व द्वितीयक अंक' : 'Primary & Secondary Numbers'}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                {isHi ? 'मूलांक, भाग्यांक, स्वामी ग्रह, तत्व, दिशा, रत्न और धातु का पूरा विवरण।' : 'Your Mulank, Bhagyank, ruling planet, element, direction, gemstone & metal.'}
              </p>
            </div>
            <div className="ln-info-card">
              <span className="ln-jewel ln-jewel--gold" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></svg>
              </span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 6px' }}>
                {isHi ? '1–31 शुभ तारीख कैलेंडर' : '1–31 Lucky Dates Calendar'}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                {isHi ? 'पूरे महीने का विज़ुअल कैलेंडर, शुभ दिन, महीने और अनुकूल समय स्लॉट।' : 'Visual month calendar highlighting auspicious dates, weekdays, months & time slots.'}
              </p>
            </div>
            <div className="ln-info-card">
              <span className="ln-jewel ln-jewel--terra" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              </span>
              <h3 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 6px' }}>
                {isHi ? 'किसी भी संख्या की जांच' : 'Live Number & Date Checker'}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--vc-charcoal)' }}>
                {isHi ? 'परिणाम पृष्ठ पर कोई भी नंबर या तारीख डालकर तुरंत अनुकूलता जानें व PNG कार्ड डाउनलोड करें।' : 'Test any number or date live on your result page and download a shareable PNG card.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TS-GAP-036: SSR 1–9 Lucky Numbers & Planets Reference */}
      <section className="ln-band" aria-labelledby="ln-ref-h">
        <div className="ln-in">
          <div className="ln-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ln-ref-h">{isHi ? 'अंक 1 से 9 ग्रह और तत्व मार्गदर्शिका' : 'Lucky Numbers 1–9 Quick Reference'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ln-sec-sub">
            {isHi
              ? 'हर अंक एक ग्रह और तत्व का प्रतिनिधित्व करता है। अपने व्यक्तिगत शुभ और सहायक अंक जानने के लिए ऊपर अपनी जन्म तिथि दर्ज करें।'
              : 'Each core digit carries a ruling planet and element in Vedic numerology. Enter your birth date above for your personalised list.'}
          </p>
          <div className="ln-ref-grid">
            {LUCKY_NUM_GUIDE.map((item) => (
              <div key={item.n} className="ln-ref-cell">
                <span className="ln-seal">{item.n}</span>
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

      {/* LOCKED Component 02: How We Calculate (Exact: 1+4+0+5+1+9+9+2 = 31 → 4) */}
      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={
          isHi
            ? 'जन्म दिन से मूलांक, पूरी जन्म तिथि से भाग्यांक और दोनों के ग्रह मित्रों से आपके शुभ अंक निकाले जाते हैं।'
            : 'We compute your Birth Day (Mulank) and Life Path (Bhagyank), then map friendly planets, dates, days, and your Personal Year.'
        }
        steps={[
          {
            number: '1',
            title: isHi ? 'मूलांक व भाग्यांक' : 'Find core numbers',
            description: isHi ? 'जन्म दिन और पूरी जन्म तिथि जोड़कर 1–9 अंक निकालें।' : 'Reduce your birth day and full birth date to single digits (1–9).',
          },
          {
            number: '2',
            title: isHi ? 'मित्र व विरोधी ग्रह' : 'Match planetary friends',
            description: isHi ? 'जो अंक दोनों से मित्र हों वे सहायक, और जो विपरीत हों वे सावधानी में दिखते हैं।' : 'Friendly planets yield secondary picks; tense pairs are flagged calmly.',
          },
          {
            number: '3',
            title: isHi ? 'तिथियाँ व वार्षिक चक्र' : 'Map dates & year cycle',
            description: isHi ? '1–31 शुभ कैलेंडर, सप्ताह के दिन, महीने व वर्तमान पर्सनल ईयर देखें।' : 'View your 1–31 calendar, auspicious days, months & active Personal Year.',
          },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={
          isHi
            ? ['मूलांक और भाग्यांक दोनों', 'ग्रह मित्रता (1–9 चक्र)', 'पर्सनल ईयर और पर्सनल मंथ']
            : ['Both Mulank & Bhagyank', 'Vedic planetary friendship', 'Active Personal Year & Month']
        }
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={
          isHi
            ? 'यह जानकारी केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है — किसी भी अंक से निश्चित लाभ या हानि की भविष्यवाणी नहीं होती।'
            : 'For educational and informational purposes only — lucky numbers are a traditional preference guide, never a guarantee.'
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
        <ToolTakeaway slug="lucky-number" locale={locale} />
      </div>

      {/* LOCKED Component 03: Heritage FAQ Guide */}
      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={
          isHi
            ? 'जन्म तिथि से शुभ अंक, मूलांक बनाम भाग्यांक और शुभ तिथियों से जुड़े आम सवाल।'
            : 'Common questions about lucky numbers by date of birth, Mulank vs. Bhagyank, and how to use them practically.'
        }
        faqs={faqs}
        helpCard={{
          title: isHi ? 'और सहायता चाहिए?' : 'Need more help?',
          description: isHi
            ? 'व्यक्तिगत अंकशास्त्र और जीवन-दिशा परामर्श के लिए हमारे विशेषज्ञों से जुड़ें।'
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
            ? 'अपने परिवार और मित्रों के साथ यह निशुल्क शुभ अंक कैलकुलेटर साझा करें ताकि वे भी अपनी जन्म तिथि से शुभ अंक, 1–31 तारीख कैलेंडर और वार्षिक चक्र जान सकें। सब कुछ आपके डिवाइस पर सुरक्षित रहता है।'
            : 'Share this free Lucky Number by Date of Birth calculator with family and friends so they can discover their primary numbers, 1–31 lucky dates calendar, auspicious days, and downloadable PNG card. Everything runs privately on each device.'
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'शुभ अंक कैलकुलेटर' : 'Lucky Number Calculator'}
        cardSub={isHi ? 'जन्म तिथि से वैदिक शुभ अंक' : 'By Date of Birth · Free'}
        cardImageSrc="/images/dynamic/tools/lucky-number/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? 'अपनी जन्म तिथि से अपने शुभ अंक, शुभ तारीख कैलेंडर और पर्सनल ईयर जानें:'
            : 'Find your lucky numbers, 1–31 dates calendar & Personal Year from your date of birth:'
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
            ? 'अपने शुभ अंकों को भाग्यांक, शुभ रंग, मोबाइल नंबर और लो शू ग्रिड के साथ जोड़कर देखें।'
            : 'Pair your lucky numbers with Life Path, Lucky Colour, Lucky Mobile Number, and Lo Shu Grid.'
        }
        variant="four-up"
        items={[
          {
            id: 'life-path-number',
            name: isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number',
            description: isHi ? 'जन्म तिथि से अपना मुख्य जीवन उद्देश्य और चरण पढ़ें।' : 'Read your core birth-date purpose and long-term themes.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
            imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
          },
          {
            id: 'lucky-color',
            name: isHi ? 'शुभ रंग (Lucky Colour)' : 'Lucky Colour',
            description: isHi ? 'वस्त्र, घर और कार्यस्थल के लिए व्यक्तिगत शुभ रंग पैलेट।' : 'Discover primary shades, 7-day picks & live outfit/room previews.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि + नाम' : 'Input: DOB + Name',
            href: isHi ? '/hi/tools/lucky-color' : '/tools/lucky-color',
            imageSrc: '/images/dynamic/tools/lucky-color/hero.webp',
          },
          {
            id: 'lucky-mobile-number',
            name: isHi ? 'शुभ मोबाइल नंबर' : 'Lucky Mobile Number',
            description: isHi ? 'अपने 10-अंकों के मोबाइल नंबर की जन्म तिथि से अनुकूलता।' : 'Check your 10-digit mobile total and compare two SIM options.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: मोबाइल नंबर' : 'Input: Phone Digits',
            href: isHi ? '/hi/tools/lucky-mobile-number' : '/tools/lucky-mobile-number',
            imageSrc: '/images/dynamic/tools/lucky-mobile-number/hero.webp',
          },
          {
            id: 'lo-shu-grid',
            name: isHi ? 'लो शू ग्रिड (Lo Shu)' : 'Lo Shu Grid',
            description: isHi ? 'अपनी जन्म तिथि का 3×3 चार्ट, तीर और उपाय देखें।' : 'Explore your 3×3 birth-date grid, arrows & missing-number guide.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/lo-shu-grid' : '/tools/lo-shu-grid',
            imageSrc: '/images/dynamic/tools/loshu/hero-board.webp',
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
            ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ पारंपरिक अंकशास्त्र सिद्धांतों पर आधारित हैं और पेशेवर सलाह का विकल्प नहीं हैं।'
            : 'For educational and informational purposes only. These calculations are based on traditional numerology principles and should not replace professional advice.'
        }
        linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
