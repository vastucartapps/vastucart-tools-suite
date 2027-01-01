import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { validateLocale } from '@/lib/utils/translations';
import { LIFE_PATH_NUMBERS } from '@/lib/numerology/life-path-pages';
import { LIFE_PATH_MEANINGS } from '@/lib/numerology/life-path';
import { toolCategoryPath } from '@/config/routes';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';
import { LotusFlourish } from '@/components/heritage/HeritageOrnaments';
import { HowWeCalculate } from '@/components/heritage/HowWeCalculate';
import { ShareToolOrResult } from '@/components/heritage/ShareToolOrResult';
import { ContinueExploration } from '@/components/heritage/ContinueExploration';
import { LegalDisclaimerBanner } from '@/components/heritage/LegalDisclaimerBanner';
import LifePathToolForm from './LifePathToolForm';
import './life-path-tool.css';

export const revalidate = 3600;

interface Props {
  params: Promise<{ locale: string }>;
}

const LP_SUMMARIES: Record<number, { en: string; hi: string }> = {
  1: { en: 'Independent, original and self-driven.', hi: 'स्वतंत्र, मौलिक और आत्म-प्रेरित।' },
  2: { en: 'Sensitive, cooperative and diplomatic.', hi: 'संवेदनशील, सहयोगी और कूटनीतिक।' },
  3: { en: 'Expressive, optimistic and creative.', hi: 'अभिव्यक्तिशील, आशावादी और रचनात्मक।' },
  4: { en: 'Practical, disciplined and dependable.', hi: 'व्यावहारिक, अनुशासित और भरोसेमंद।' },
  5: { en: 'Adaptable, curious and freedom-loving.', hi: 'अनुकूलनशील, जिज्ञासु और स्वतंत्रता-प्रेमी।' },
  6: { en: 'Caring, responsible and harmony-focused.', hi: 'देखभाल करने वाला, जिम्मेदार और संतुलित।' },
  7: { en: 'Analytical, intuitive and spiritually inclined.', hi: 'विश्लेषणात्मक, सहज ज्ञानी और आध्यात्मिक।' },
  8: { en: 'Ambitious, organised and results-oriented.', hi: 'महत्वाकांक्षी, संगठित और परिणाम-केंद्रित।' },
  9: { en: 'Compassionate, idealistic and service-minded.', hi: 'दयालु, आदर्शवादी और सेवा-भावी।' },
  11: { en: 'Intuitive, visionary and purpose-driven.', hi: 'सहज ज्ञानी, दूरदर्शी और उद्देश्य-प्रेरित।' },
  22: { en: 'A practical visionary with large-scale impact.', hi: 'व्यापक प्रभाव वाले व्यावहारिक दूरदर्शी।' },
  33: { en: 'Compassionate and spiritually uplifting.', hi: 'दयालु और आध्यात्मिक रूप से प्रेरक।' },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.numerology.lifePathNumber' });

  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    authors: [{ name: 'VastuCart' }],
    creator: 'VastuCart',
    publisher: 'VastuCart',
    alternates: {
      canonical: locale === 'en' ? '/tools/life-path-number' : `/${locale}/tools/life-path-number`,
      languages: {
        en: '/tools/life-path-number',
        hi: '/hi/tools/life-path-number',
        'x-default': '/tools/life-path-number',
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en'
        ? 'https://www.vastucart.in/tools/life-path-number'
        : `https://www.vastucart.in/${locale}/tools/life-path-number`,
      siteName: 'VastuCart',
      images: [{
        url: 'https://www.vastucart.in/images/blog/life-path-number/hero.webp',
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
      images: ['https://www.vastucart.in/images/blog/life-path-number/hero.webp'],
    },
  };
}

export default async function LifePathNumberPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.numerology.lifePathNumber' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/life-path-number'
    : 'https://www.vastucart.in/tools/life-path-number';

  return (
    <div className="lp-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="life-path-number"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/life-path-number/hero.webp"
      />

      {/* Full-Bleed Heritage Noir Hero */}
      <section className="lp-hero">
        <img className="lp-hero-bg" src="/images/dynamic/tools/life-path-number/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="lp-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap">
          <div className="lp-hero-in">
            <nav className="vc-crumb" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'भाग्यांक' : 'Life Path Number'}</span>
            </nav>
            <div className="lp-kicker">{isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}</div>
            <h1 className="lp-h1">{t('title')}</h1>
            <p className="lp-sub">
              {isHi
                ? 'आपकी जन्म तिथि आपके जीवन का मुख्य अंक, शक्तियाँ और पारंपरिक मार्गदर्शन दर्शाती है।'
                : 'Your date of birth reveals a core numerology number and its traditional interpretation for your life’s path, strengths and key life themes.'}
            </p>
          </div>
        </div>
      </section>

      {/* Jewelry-Grade Brushed-Gold Coin Trust Strip */}
      <div className="vc-trust-strip">
        <div className="ts-wrap">
          <div className="vc-trust-row">
            <span className="vc-trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /><path d="M12 20C8 17 4.5 13 4 8c4 1 7 4.5 8 12Z" /><path d="M12 20c4-3 7.5-7 8-12-4 1-7 4.5-8 12Z" />
              </svg>
              <span>{isHi ? 'निशुल्क उपयोग' : 'Free to use'}</span>
            </span>
            <span className="vc-trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" />
              </svg>
              <span>{isHi ? 'कोई साइन-अप नहीं' : 'No sign-up required'}</span>
            </span>
            <span className="vc-trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
              </svg>
              <span>{isHi ? 'आपके ही डिवाइस पर गणना' : 'Private on this device'}</span>
            </span>
            <span className="vc-trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" />
              </svg>
              <span>{isHi ? 'पारंपरिक विधि' : 'Traditional method'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Double-Bordered Scalloped Concave-Corner Interactive Form */}
      <section className="lp-form-wrap">
        <div className="ts-wrap">
          <LifePathToolForm locale={locale} />
        </div>
      </section>

      {/* What your Life Path Number reveals */}
      <section className="lp-band lp-band--rule">
        <div className="ts-wrap lp-reveals">
          <div className="lp-left-head">
            <h2>{isHi ? 'आपका भाग्यांक क्या बताता है' : 'What your Life Path Number reveals'}</h2>
            <span className="lp-lotus-rule" aria-hidden="true"><LotusFlourish size={22} /></span>
          </div>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: 'var(--vc-charcoal)' }}>
            {isHi
              ? 'आपकी पूर्ण जन्म तिथि से निकला भाग्यांक आपके जीवन का मुख्य विषय दर्शाता है। पारंपरिक अंकशास्त्र के अनुसार यह आपकी प्राकृतिक शक्तियों, स्वभाव, प्रमुख अवसरों और दीर्घकालिक दिशा की झलक देता है।'
              : 'Your Life Path Number is derived from your complete date of birth and represents your core life theme. It offers insight into your natural strengths, innate tendencies, key opportunities and the broader direction of your life journey, based on traditional numerology.'}
          </p>
          <div className="lp-photo">
            <img src="/images/dynamic/accents/astrolabe-books.webp" alt="" loading="lazy" />
          </div>
        </div>
      </section>

      {/* How to use this tool */}
      <section className="lp-band lp-band--rule">
        <div className="ts-wrap">
          <div className="lp-steps-bar">
            <div className="lp-left-head">
              <h2>{isHi ? 'इस टूल का उपयोग कैसे करें' : 'How to use this tool'}</h2>
              <span className="lp-lotus-rule" aria-hidden="true"><LotusFlourish size={22} /></span>
            </div>
            <div className="lp-steps-3">
              <div className="lp-step">
                <div className="lp-step-top"><span className="lp-seal">1</span></div>
                <h3>{isHi ? 'जन्म तिथि चुनें' : 'Choose your birth date'}</h3>
                <p>{isHi ? 'दिन, महीना और वर्ष आसानी से चुनें।' : 'Select your date of birth using the picker.'}</p>
              </div>
              <div className="lp-step">
                <div className="lp-step-top"><span className="lp-seal">2</span></div>
                <h3>{isHi ? 'अंक की गणना करें' : 'Calculate your number'}</h3>
                <p>{isHi ? 'तुरंत अपना भाग्यांक और चरण-दर-चरण योग देखें।' : 'Get your Life Path Number and breakdown instantly.'}</p>
              </div>
              <div className="lp-step">
                <div className="lp-step-top"><span className="lp-seal">3</span></div>
                <h3>{isHi ? 'व्याख्या पढ़ें' : 'Explore your reading'}</h3>
                <p>{isHi ? 'शक्तियाँ, जीवन चरण, करियर और अनुकूल अंक जानें।' : 'Understand strengths, life phases, careers and matches.'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore the 12 Life Path Numbers (All 12 Programmatic Routes!) */}
      <section className="lp-band lp-band--rule">
        <img className="lp-atmo-l" src="/images/dynamic/accents/botanical-leaves.webp" alt="" aria-hidden="true" loading="lazy" />
        <img className="lp-atmo-r" src="/images/dynamic/accents/sandstone-arch.webp" alt="" aria-hidden="true" loading="lazy" />
        <div className="ts-wrap lp-in">
          <div className="lp-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2>{isHi ? 'सभी 12 भाग्यांक जानें' : 'Explore the 12 Life Path Numbers'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <div className="lp-grid12">
            {LIFE_PATH_NUMBERS.map((num) => {
              const isMaster = num === 11 || num === 22 || num === 33;
              const meaning = LIFE_PATH_MEANINGS[num];
              const summary = LP_SUMMARIES[num];
              return (
                <Link key={num} href={`/tools/life-path-number/${num}`} className={`lp-num-card${isMaster ? ' is-master' : ''}`}>
                  <span className="lp-seal">{num}</span>
                  {isMaster && (
                    <span className="lp-master-tag">{isHi ? 'मास्टर अंक' : 'Master Number'}</span>
                  )}
                  <h3>{meaning?.title[locale] ?? `${isHi ? 'अंक' : 'Number'} ${num}`}</h3>
                  <p>{summary?.[locale] ?? ''}</p>
                  <span className="lp-num-link">{isHi ? 'गाइड पढ़ें →' : 'Read Guide →'}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Life Path Number vs Mulank */}
      <section className="lp-band lp-band--rule">
        <div className="ts-wrap lp-vs-wrap">
          <div className="lp-left-head">
            <h2>{isHi ? 'भाग्यांक बनाम मूलांक' : 'Life Path Number vs Mulank'}</h2>
            <span className="lp-lotus-rule" aria-hidden="true"><LotusFlourish size={22} /></span>
          </div>
          <div className="lp-vs-card">
            <div className="lp-vs-col">
              <span className="lp-vs-ico" aria-hidden="true"><LotusFlourish size={18} /></span>
              <div>
                <h3>{isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number'}</h3>
                <p>
                  {isHi
                    ? 'आपकी पूर्ण जन्म तिथि (दिन, माह, वर्ष) से निकलता है। यह जीवन का मुख्य विषय और दीर्घकालिक दिशा दिखाता है।'
                    : 'Derived from your complete date of birth (day, month and year). Shows your core life theme, long-term direction and overall potential.'}
                </p>
              </div>
            </div>
            <span className="lp-vs-pill" aria-hidden="true">VS</span>
            <div className="lp-vs-col">
              <span className="lp-vs-ico" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="5" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                </svg>
              </span>
              <div>
                <h3>{isHi ? 'मूलांक (Birth Number)' : 'Mulank (Birth Number)'}</h3>
                <p>
                  {isHi
                    ? 'केवल आपके जन्म के दिन से निकलता है (जैसे 14 → 1 + 4 = 5)। यह प्राकृतिक स्वभाव दर्शाता है।'
                    : 'Derived from the day of your birth alone (e.g. 14 → 1 + 4 = 5). Reflects your natural personality and immediate tendencies.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCKED Component 02: How We Calculate */}
      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={
          isHi
            ? 'दिन, माह और वर्ष को अलग-अलग घटाकर, फिर मास्टर अंक (11, 22, 33) सुरक्षित रखते हुए अंतिम भाग्यांक निकाला जाता है।'
            : 'Day, month and year are reduced separately first, then summed and reduced once more while preserving Master Numbers 11, 22 and 33.'
        }
        steps={[
          {
            number: '1',
            title: isHi ? 'दिन, माह व वर्ष घटाएँ' : 'Reduce day, month & year',
            description: isHi
              ? 'प्रत्येक भाग के अंकों को जोड़कर एकल अंक या मास्टर अंक प्राप्त करें।'
              : 'Reduce each component of your date of birth individually first.',
          },
          {
            number: '2',
            title: isHi ? 'योग कर अंतिम अंक निकालें' : 'Sum & final reduction',
            description: isHi
              ? 'तीनों मानों को जोड़ें और 11, 22, 33 को छोड़कर एकल अंक में घटाएँ।'
              : 'Add the three reduced numbers and reduce unless the sum is 11, 22 or 33.',
          },
          {
            number: '3',
            title: isHi ? 'जीवन विषय समझें' : 'Interpret your path',
            description: isHi
              ? 'शक्तियाँ, चुनौतियाँ, जीवन चरण, करियर और अनुकूलता देखें।'
              : 'Explore strengths, challenges, life phases, careers and compatibility.',
          },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={
          isHi
            ? [
                'संपूर्ण जन्म तिथि (दिन, माह और वर्ष)',
                'मास्टर अंक 11, 22 और 33 का संरक्षण',
                'मूलांक (जन्म दिन अंक) के साथ तुलना',
              ]
            : [
                'Complete date of birth (day, month and year)',
                'Master Numbers 11, 22 and 33 preserved',
                'Side-by-side Mulank (birth day) comparison',
              ]
        }
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={
          isHi
            ? 'अंकशास्त्र एक पारंपरिक व्याख्यात्मक प्रणाली है; यह शैक्षिक और आत्मचिंतन हेतु है, किसी निश्चित भविष्यवाणी के लिए नहीं।'
            : 'Numerology is a traditional interpretive system intended for educational and reflective insight, not guaranteed prediction.'
        }
        samplePlate="14 MAY 1992"
        sampleTiles={[
          { ch: '1', val: 1 }, { ch: '4', val: 4 }, { ch: '0', val: 0 }, { ch: '5', val: 5 },
          { ch: '1', val: 1 }, { ch: '9', val: 9 }, { ch: '9', val: 9 }, { ch: '2', val: 2 },
        ]}
        sampleCoreNumber="4"
      />

      {/* Preserved A8 SEO Prose */}
      <section className="lp-band lp-band--rule" style={{ padding: '24px 0 32px' }}>
        <div className="ts-wrap">
          <ToolTakeaway slug="life-path-number" locale={locale} />
        </div>
      </section>

      {/* LOCKED Component 03: Heritage FAQ Guide */}
      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={
          isHi
            ? 'भाग्यांक कैलकुलेटर, मास्टर अंकों और मूलांक अंतर से जुड़े आम सवाल।'
            : 'Find quick, reliable answers to common questions about the Life Path Number tool, Master Numbers, and Mulank differences.'
        }
        faqs={faqs}
        helpCard={{
          title: isHi ? 'और सहायता चाहिए?' : 'Need more help?',
          description: isHi
            ? 'व्यक्तिगत मार्गदर्शन के लिए हमारे विशेषज्ञों से परामर्श लें।'
            : 'Connect with our practitioners for personalised guidance.',
          ctaLabel: isHi ? 'विशेषज्ञ परामर्श' : 'Consult Experts',
          ctaHref: 'https://consultations.vastucart.in',
        }}
      />

      {/* LOCKED Component 01: Share This Tool (Option C) */}
      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={
          isHi
            ? 'अपने परिवार और मित्रों के साथ यह निशुल्क भाग्यांक कैलकुलेटर साझा करें।'
            : 'Know someone curious about their Life Path Number? Share this free calculator with them.'
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'भाग्यांक कैलकुलेटर' : 'Life Path Number'}
        cardSub={isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}
        cardImageSrc="/images/dynamic/tools/life-path-number/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? 'अपनी जन्म तिथि से अपना भाग्यांक, मूलांक, शक्तियाँ और जीवन चरण जानें:'
            : 'Discover your Life Path Number, Mulank, strengths, life phases, and career alignment:'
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
            ? 'ये चुने हुए टूल्स आपके भाग्यांक विश्लेषण को और पूर्ण बनाते हैं।'
            : 'These carefully selected tools complement your Life Path Number reading.'
        }
        variant="four-up"
        items={[
          {
            id: 'lo-shu-grid',
            name: isHi ? 'लो शू ग्रिड' : 'Lo Shu Grid',
            description: isHi
              ? 'जन्म तिथि के अंक पैटर्न और जीवन क्षेत्रों पर उनका प्रभाव समझें।'
              : 'Understand the unique number patterns in your birth date and how they influence life areas.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            imageSrc: '/images/dynamic/tools/loshu/hero-board.webp',
            href: isHi ? '/hi/tools/lo-shu-grid' : '/tools/lo-shu-grid',
          },
          {
            id: 'lucky-vehicle-number',
            name: isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number',
            description: isHi
              ? 'किसी भी भारतीय वाहन नंबर प्लेट का अंकशास्त्र अर्थ जानें।'
              : 'Check the numerology meaning and ruling planet of any Indian vehicle registration plate.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: वाहन नंबर' : 'Input: Plate Number',
            imageSrc: '/images/dynamic/tools/vehicle/hero.webp',
            href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number',
          },
          {
            id: 'house-number',
            name: isHi ? 'मकान नंबर जांच' : 'House Number Check',
            description: isHi
              ? 'अपने घर के नंबर का वास्तु और अंकशास्त्र संतुलन समझें।'
              : 'Check the Vastu and numerology harmony of your address.',
            categoryLabel: isHi ? 'श्रेणी: वास्तु' : 'Category: Vastu',
            inputLabel: isHi ? 'इनपुट: मकान नंबर' : 'Input: House Number',
            imageSrc: '/images/dynamic/reusable/related/vastu-compass.webp',
            href: isHi ? '/hi/tools/house-number' : '/tools/house-number',
          },
          {
            id: 'chaldean-numerology',
            name: isHi ? 'कैल्डियन नाम अंक' : 'Chaldean Name Number',
            description: isHi
              ? 'अपने नाम का संख्यात्मक मान और जीवन मार्ग से संबंध जानें।'
              : 'Explore the numerical value of your name and its alignment with your Life Path.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name',
            imageSrc: '/images/dynamic/tools/chaldean-name-number/hero.webp',
            href: isHi ? '/hi/tools/chaldean-numerology' : '/tools/chaldean-numerology',
          },
        ]}
        exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'}
        allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'}
        allToolsHref={isHi ? '/hi/tools' : '/tools'}
      />

      {/* LOCKED Component 09: Legal Disclaimer */}
      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस पठन के बारे में एक नोट' : 'A Note on This Reading'}
        body={
          isHi
            ? 'यह जानकारी केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ प्राचीन वैदिक परंपराओं पर आधारित हैं और पेशेवर सलाह का स्थान नहीं लेतीं। महत्वपूर्ण निर्णय योग्य विशेषज्ञ की सलाह से लें।'
            : 'For educational and informational purposes only. These calculations are based on ancient Vedic traditions and should not replace professional advice. Consult qualified experts for important life decisions.'
        }
        linkLabel={isHi ? 'हमारा पूरा अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
