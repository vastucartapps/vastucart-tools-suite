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
import { compoundSense } from '@/lib/numerology/chaldean-compound';
import { ChaldeanToolForm } from './ChaldeanToolForm';
import './chaldean-tool.css';

export const revalidate = 3600;

interface Props {
  params: Promise<{ locale: string }>;
}

const CHALDEAN_ROWS = [
  { n: 1, letters: 'A I J Q Y' },
  { n: 2, letters: 'B K R' },
  { n: 3, letters: 'C G L S' },
  { n: 4, letters: 'D M T' },
  { n: 5, letters: 'E H N X' },
  { n: 6, letters: 'U V W' },
  { n: 7, letters: 'O Z' },
  { n: 8, letters: 'F P' },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.chaldean',
  });

  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    authors: [{ name: 'VastuCart' }],
    creator: 'VastuCart',
    publisher: 'VastuCart',
    alternates: {
      canonical: locale === 'en' ? '/tools/chaldean-numerology' : `/${locale}/tools/chaldean-numerology`,
      languages: {
        en: '/tools/chaldean-numerology',
        hi: '/hi/tools/chaldean-numerology',
        'x-default': '/tools/chaldean-numerology',
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/chaldean-numerology' : `https://www.vastucart.in/${locale}/tools/chaldean-numerology`,
      siteName: 'VastuCart',
      images: [{
        url: 'https://www.vastucart.in/images/blog/chaldean-numerology/hero.webp',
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
      images: ['https://www.vastucart.in/images/blog/chaldean-numerology/hero.webp'],
    },
  };
}

export default async function ChaldeanNumerologyPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  const isHi = locale === 'hi';
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.chaldean',
  });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/chaldean-numerology'
    : 'https://www.vastucart.in/tools/chaldean-numerology';

  return (
    <div className="ch-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="chaldean-numerology"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/chaldean-numerology/hero.webp"
      />

      {/* Full-Width Heritage Noir Hero */}
      <section className="ch-hero">
        <img
          className="ch-hero-bg"
          src="/images/dynamic/tools/chaldean-numerology/hero-wide.webp"
          alt=""
          aria-hidden="true"
        />
        <div className="ch-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap ch-hero-in">
          <div className="ch-hero-copy">
            <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'कैल्डियन नेम नंबर' : 'Chaldean Name Number'}</span>
            </nav>

            <p className="ch-eye">{isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}</p>
            <h1 className="ch-h1">{isHi ? 'कैल्डियन नेम नंबर कैलकुलेटर' : 'Chaldean Name Number'}</h1>
            <p className="ch-sub">
              {isHi
                ? 'पारंपरिक कैल्डियन ध्वनि-आधारित 1–8 पद्धति से अपने नाम का संयुक्त और मूल अंक जानें।'
                : 'Discover the compound and single-digit number behind your name through the traditional Chaldean 1–8 system.'}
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
              <span>{isHi ? 'कैल्डियन 1–8 विधि' : 'Chaldean 1–8 method'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Input Form Card (Full-Height Left Bleed) */}
      <section className="ch-form-wrap">
        <div className="ts-wrap">
          <ChaldeanToolForm locale={locale} />
        </div>
      </section>

      {/* The Chaldean Letter Values (1–8) */}
      <section className="ch-band" aria-labelledby="ch-chart-h">
        <div className="ch-in">
          <div className="ch-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ch-chart-h">{isHi ? 'कैल्डियन अक्षर मान (1–8)' : 'The Chaldean Letter Values'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ch-sec-sub">
            {isHi
              ? 'कैल्डियन अंकशास्त्र में प्रत्येक अक्षर को उसकी ध्वनि के आधार पर 1 से 8 तक का मान दिया जाता है।'
              : 'In the Chaldean system, each letter is assigned a value from 1 to 8 based on its sound vibration rather than alphabetical order.'}
          </p>

          <div className="ch-chart-grid">
            {CHALDEAN_ROWS.map((row) => (
              <div key={row.n} className="ch-chart-tile">
                <span className="ch-seal">{row.n}</span>
                <span className="ch-chart-letters">{row.letters}</span>
              </div>
            ))}
          </div>

          <p className="ch-sacred-note">
            <span className="ch-sacred-ico" aria-hidden="true">i</span>
            <span>
              {isHi
                ? 'संख्या 9 को पवित्र माना जाता है और इसे किसी भी अक्षर को नहीं दिया गया है।'
                : 'The number 9 is considered sacred in Chaldean numerology and is not assigned to any letter.'}
            </span>
          </p>
        </div>
      </section>

      {/* Why Your Name Number Matters (3 Sculpted Jewel Medallions) */}
      <section className="ch-band" aria-labelledby="ch-matters-h">
        <div className="ch-in">
          <div className="ch-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ch-matters-h">{isHi ? 'आपका नेम नंबर क्यों महत्वपूर्ण है' : 'Why Your Name Number Matters'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ch-sec-sub">
            {isHi
              ? 'जिस नाम से लोग आपको पुकारते हैं, वह आपकी अभिव्यक्ति, संबंधों और अवसरों की लय को आकार देता है।'
              : 'The name you use daily reflects how you express yourself, how others perceive you, and the opportunities that flow toward you.'}
          </p>

          <div className="ch-3col">
            <div className="ch-info-card">
              <span className="ch-info-ico" aria-hidden="true">
                <LotusFlourish size={26} />
              </span>
              <h3>{isHi ? 'व्यक्तिगत अभिव्यक्ति' : 'Personal Expression'}</h3>
              <p>
                {isHi
                  ? 'आपकी स्वाभाविक शैली, शक्तियाँ और बाहरी व्यक्तित्व को दर्शाता है।'
                  : 'Reflects your natural style, core strengths, and outward personality.'}
              </p>
            </div>
            <div className="ch-info-card">
              <span className="ch-info-ico ch-info-ico--gold" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 9c3-3 6 3 9 0s6 3 9 0" />
                  <path d="M3 15c3-3 6 3 9 0s6 3 9 0" />
                </svg>
              </span>
              <h3>{isHi ? 'संयुक्त संख्या का प्रभाव' : 'Compound Vibration'}</h3>
              <p>
                {isHi
                  ? 'केवल एकल अंक नहीं, बल्कि योग से पहले की संयुक्त संख्या (10–52) का गूढ़ अर्थ दिखाता है।'
                  : 'Reads both your compound total (10–52) and its single-digit planetary ruler.'}
              </p>
            </div>
            <div className="ch-info-card">
              <span className="ch-info-ico ch-info-ico--terra" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                </svg>
              </span>
              <h3>{isHi ? 'पारंपरिक व्याख्या' : 'Traditional Interpretation'}</h3>
              <p>
                {isHi
                  ? 'प्राचीन बैबिलोनियन ध्वनि-सिद्धांत से नाम सुधार और करियर मिलान की स्पष्ट समझ।'
                  : 'Rooted in ancient Babylonian sound-value mapping used widely in name correction.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TS-GAP-019: Compound Numbers 10–52 Static Reference Table */}
      <section className="ch-band" aria-labelledby="ch-ref-h">
        <div className="ch-in">
          <div className="ch-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2 id="ch-ref-h">{isHi ? 'संयुक्त संख्या 10–52 संदर्भ तालिका' : 'Compound Numbers 10–52 Reference'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <p className="ch-sec-sub">
            {isHi
              ? 'एकल अंक में घटाने से पहले कैल्डियन अंकशास्त्र में 10 से 52 तक हर संयुक्त योग का पारंपरिक अर्थ देखा जाता है।'
              : 'In Chaldean numerology, the compound total (10–52) carries its own traditional meaning before reducing to a single digit.'}
          </p>
          <details className="ch-ref-details">
            <summary className="ch-ref-summary">
              {isHi ? 'सभी 43 संयुक्त संख्याओं (10–52) के अर्थ खोलें / बंद करें' : 'View all 43 compound number meanings (10–52)'}
            </summary>
            <div className="ch-ref-grid">
              {Array.from({ length: 43 }, (_, i) => i + 10).map((num) => {
                const sense = compoundSense(num);
                if (!sense) return null;
                return (
                  <div key={num} className="ch-ref-cell">
                    <span className="ch-seal ch-seal--sm">{num}</span>
                    <p>{sense[locale]}</p>
                  </div>
                );
              })}
            </div>
          </details>
        </div>
      </section>

      {/* Full-Bleed Chaldean vs Pythagorean Editorial Card */}
      <section className="ch-band ch-band--bleed" aria-labelledby="ch-compare-h">
        <div className="ch-why">
          <img src="/images/dynamic/accents/astrolabe-books.webp" alt="" loading="lazy" />
          <div className="ch-why-body">
            <h2
              id="ch-compare-h"
              style={{
                fontFamily: 'var(--vc-font-serif)',
                fontSize: 'clamp(26px, 2.6vw, 34px)',
                fontWeight: 700,
                color: 'var(--vc-oxblood)',
                margin: 0,
              }}
            >
              {isHi ? 'कैल्डियन बनाम पाइथागोरियन अंकशास्त्र' : 'Chaldean vs. Pythagorean Numerology'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)', maxWidth: '64ch' }}>
              {isHi
                ? 'पाइथागोरियन विधि A–Z को 1–9 के क्रम में मान देती है, जबकि कैल्डियन विधि हर अक्षर की ध्वनि-कंपन के अनुसार 1–8 का उपयोग करती है और संयुक्त अंक (10–52) को मुख्य महत्व देती है। इसलिए दोनों से अक्सर अलग परिणाम मिलते हैं।'
                : 'Pythagorean numerology maps letters sequentially from 1 to 9, whereas Chaldean numerology maps them by sound vibration from 1 to 8 and emphasises the compound total (10–52) before reduction. That is why the same spelling often gives different readings across both systems.'}
            </p>
            <Link href="/blog/chaldean-vs-pythagorean-numerology-comparison" className="ch-why-link">
              {isHi ? 'पूरी तुलना गाइड पढ़ें →' : 'Read complete comparison guide →'}
            </Link>
          </div>
        </div>
      </section>

      {/* LOCKED Component 02: How We Calculate (Real ANITA = 1+5+1+4+1 = 12 → 3) */}
      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={
          isHi
            ? 'आपके नाम के हर अक्षर को कैल्डियन 1–8 मान देकर जोड़ा जाता है, फिर संयुक्त संख्या और एकल अंक दोनों पढ़े जाते हैं।'
            : 'Every letter maps to its Chaldean 1–8 sound value, then we read both the compound total and its reduced digit.'
        }
        steps={[
          {
            number: '1',
            title: isHi ? 'अक्षरों को मान दें' : 'Map each letter',
            description: isHi
              ? 'हर A–Z अक्षर को उसके कैल्डियन 1–8 ध्वनि-मान में बदलें।'
              : 'Convert each A–Z letter in your name into its Chaldean 1–8 value.',
          },
          {
            number: '2',
            title: isHi ? 'जोड़ें और घटाएँ' : 'Sum & reduce',
            description: isHi
              ? 'संयुक्त योग (10–52) निकालें और फिर एकल अंक या मास्टर अंक तक जोड़ें।'
              : 'Find your compound total first, then reduce to a single digit or Master Number.',
          },
          {
            number: '3',
            title: isHi ? 'अर्थ और संगति पढ़ें' : 'Interpret both',
            description: isHi
              ? 'संयुक्त संख्या (10–52) और मूल ग्रह अंक दोनों का पारंपरिक अर्थ जानें।'
              : 'Read the compound number meaning alongside the ruling planetary vibration.',
          },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={
          isHi
            ? ['अक्षरों के 1–8 ध्वनि मान', 'संयुक्त संख्या (10–52) का अर्थ', 'ग्रह स्वामी व मूल स्वभाव']
            : ['Chaldean 1–8 sound values', 'Compound total meaning (10–52)', 'Reduced planetary vibration']
        }
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={
          isHi
            ? 'कैल्डियन अंकशास्त्र एक पारंपरिक व्याख्यात्मक प्रणाली है — शैक्षिक और आत्मचिंतन उद्देश्यों के लिए, किसी गारंटी के रूप में नहीं।'
            : 'Chaldean numerology is a traditional interpretive system intended for educational and reflective insight, not guaranteed outcomes.'
        }
        samplePlate="ANITA"
        sampleTiles={[
          { ch: 'A', val: 1 },
          { ch: 'N', val: 5 },
          { ch: 'I', val: 1 },
          { ch: 'T', val: 4 },
          { ch: 'A', val: 1 },
        ]}
        sampleCoreNumber="3"
      />

      {/* Balanced 2-Column SSR BLUF Takeaway (Aligned to 1520px Rail) */}
      <div style={{ width: 'min(var(--vc-panel-max-w, 1520px), calc(100% - 48px))', margin: '0 auto' }}>
        <ToolTakeaway slug="chaldean-numerology" locale={locale} />
      </div>

      {/* LOCKED Component 03: Heritage FAQ Guide */}
      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={
          isHi
            ? 'कैल्डियन 1–8 चार्ट, संयुक्त संख्या (10–52), और नाम की वर्तनी से जुड़े आम प्रश्न।'
            : 'Common questions about the Chaldean 1–8 chart, compound numbers, and name spelling choices.'
        }
        faqs={faqs}
        helpCard={{
          title: isHi ? 'अधिक मार्गदर्शन चाहिए?' : 'Need more help?',
          description: isHi
            ? 'व्यक्तिगत नाम सुधार और जन्म-तिथि मिलान के लिए हमारे विशेषज्ञों से जुड़ें।'
            : 'Connect with our practitioners for personalised name-correction guidance.',
          ctaLabel: isHi ? 'विशेषज्ञ परामर्श' : 'Consult Experts',
          ctaHref: 'https://consultations.vastucart.in',
        }}
      />

      {/* LOCKED Component 01: Share This Tool (Full-Height Left-Bleed Plate) */}
      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={
          isHi
            ? 'अपने परिवार और मित्रों के साथ यह निशुल्क कैल्डियन नेम नंबर कैलकुलेटर साझा करें ताकि वे भी अपने नाम की संयुक्त संख्या (10–52), मूल ग्रह प्रभाव और शुभता को जान सकें। सभी गणनाएँ आपके डिवाइस पर पूरी तरह सुरक्षित रहती हैं।'
            : 'Share this free Chaldean Name Number calculator with family and friends so they can uncover the compound total (10–52), ruling planet, and traditional luck verdict carried inside their name. Every reading runs privately on their device with no sign-up required.'
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'कैल्डियन नेम नंबर कैलकुलेटर' : 'Chaldean Name Number Calculator'}
        cardSub={isHi ? 'पारंपरिक 1–8 अंकशास्त्र' : 'Traditional 1–8 Numerology'}
        cardImageSrc="/images/dynamic/tools/chaldean-numerology/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? 'अपने नाम का कैल्डियन संयुक्त और मूल अंक निशुल्क जानें:'
            : 'Check your Chaldean Name Number and compound meaning (10–52) free:'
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
            ? 'अपने कैल्डियन नेम नंबर को भाग्यांक, डेस्टिनी नंबर और नाम सुधार टूल के साथ मिलाकर देखें।'
            : 'Pair your Chaldean Name Number with Life Path, Pythagorean Destiny, and Name Correction readings.'
        }
        variant="four-up"
        items={[
          {
            id: 'name-correction',
            name: isHi ? 'नाम सुधार (Name Correction)' : 'Name Correction',
            description: isHi
              ? 'अपने जन्म तिथि अंक के साथ नाम की वर्तनी का सामंजस्य जाँचें।'
              : 'Align your spelling with your birth-date Mulank & Bhagyank harmony.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: नाम + जन्म तिथि' : 'Input: Name + DOB',
            href: isHi ? '/hi/tools/name-correction' : '/tools/name-correction',
            imageSrc: '/images/dynamic/tools/name-correction/hero.webp',
          },
          {
            id: 'destiny-number',
            name: isHi ? 'डेस्टिनी नंबर (Destiny)' : 'Destiny Number',
            description: isHi
              ? 'पाइथागोरियन 1–9 पद्धति से अपने कैल्डियन परिणाम की तुलना करें।'
              : 'Compare your Chaldean vibration with the Pythagorean 1–9 system.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: पूरा जन्म नाम' : 'Input: Full Birth Name',
            href: isHi ? '/hi/tools/destiny-number' : '/tools/destiny-number',
            imageSrc: '/images/dynamic/tools/destiny-number/hero.webp',
          },
          {
            id: 'life-path-number',
            name: isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number',
            description: isHi
              ? 'जन्म तिथि से अपना मूल उद्देश्य और जीवन की दिशा जानें।'
              : 'Read your birth-date core purpose alongside your name vibration.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
            imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
          },
          {
            id: 'lucky-number',
            name: isHi ? 'शुभ अंक (Lucky Number)' : 'Lucky Number',
            description: isHi
              ? 'अपनी जन्म तिथि के लिए अनुकूल और सहायक अंक खोजें।'
              : 'Find supportive numbers aligned with your birth-date planets.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            href: isHi ? '/hi/tools/lucky-number' : '/tools/lucky-number',
            imageSrc: '/images/dynamic/tools/lucky-number/hero.webp',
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
