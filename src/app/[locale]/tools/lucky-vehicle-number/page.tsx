import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { ToolSources } from '@/components/tools/tool-sources';
import { FAQSection } from '@/components/tools/faq-section';
import {
  ContinueExploration,
  HowWeCalculate,
  LegalDisclaimerBanner,
  LotusFlourish,
  ShareToolOrResult,
} from '@/components/heritage';
import './vehicle-tool.css';
import VehicleToolForm from './VehicleToolForm';

type Props = {
  params: Promise<{ locale: string }>;
};

function validateLocale(locale: string): 'en' | 'hi' {
  return locale === 'hi' ? 'hi' : 'en';
}

export const revalidate = 3600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.luckyVehicleNumber',
  });

  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    authors: [{ name: 'VastuCart' }],
    creator: 'VastuCart',
    publisher: 'VastuCart',
    alternates: {
      canonical: locale === 'en' ? '/tools/lucky-vehicle-number' : `/${locale}/tools/lucky-vehicle-number`,
      languages: {
        en: '/tools/lucky-vehicle-number',
        hi: '/hi/tools/lucky-vehicle-number',
        'x-default': '/tools/lucky-vehicle-number',
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en' ? 'https://www.vastucart.in/tools/lucky-vehicle-number' : `https://www.vastucart.in/${locale}/tools/lucky-vehicle-number`,
      siteName: 'VastuCart',
      images: [{
        url: 'https://www.vastucart.in/images/blog/lucky-vehicle-number/hero.webp',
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
      images: ['https://www.vastucart.in/images/blog/lucky-vehicle-number/hero.webp'],
    },
  };
}

function StepSeal({ n }: { n: string }) {
  const gradId = `veh-seal-grad-${n}`;
  return (
    <span className="veh-step-seal vc-step-seal-dark" aria-hidden="true">
      <svg viewBox="0 0 40 40">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#66272c" />
            <stop offset="55%" stopColor="#432326" />
            <stop offset="100%" stopColor="#241012" />
          </linearGradient>
        </defs>
        <path
          d="M20 2 L23.8 5.6 L28.9 5 L30.7 9.9 L35.6 12.1 L35.1 17.3 L38.5 21.1 L35.8 25.4 L36.9 30.3 L32 32.3 L30.5 37.2 L25.3 36.5 L20 39 L14.7 36.5 L9.5 37.2 L8 32.3 L3.1 30.3 L4.2 25.4 L1.5 21.1 L4.9 17.3 L4.4 12.1 L9.3 9.9 L11.1 5 L16.2 5.6 Z"
          fill={`url(#${gradId})`}
          stroke="#dfbe83"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <circle
          cx="20"
          cy="20.5"
          r="12.6"
          fill="none"
          stroke="rgba(243, 228, 195, 0.32)"
          strokeWidth="0.8"
        />
      </svg>
      <span>{n}</span>
    </span>
  );
}

export default async function LuckyVehicleNumberPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const isHi = locale === 'hi';
  setRequestLocale(locale);

  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.luckyVehicleNumber',
  });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lucky-vehicle-number'
    : 'https://www.vastucart.in/tools/lucky-vehicle-number';

  return (
    <div className="veh-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="lucky-vehicle-number"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/lucky-vehicle-number/hero.webp"
      />

      {/* Full-Bleed Luxury Sedan Hero (Exact 1:1 Approved Mockup Craft!) */}
      <div className="veh-hero">
        <img
          className="veh-hero-bg"
          src="/images/dynamic/tools/vehicle/hero.webp"
          alt=""
          aria-hidden="true"
        />
        <div className="veh-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap">
          <div className="veh-hero-inner">
            <nav className="veh-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>
                {isHi ? 'अंकशास्त्र' : 'Numerology'}
              </Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number'}</span>
            </nav>
            <div className="veh-kicker">{isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}</div>
            <h1 className="veh-title">{t('title')}</h1>
            <p className="veh-subtitle">{t('subtitle')}</p>
          </div>
          <ToolSources slug="lucky-vehicle-number" locale={locale} />
        </div>
      </div>

      {/* 4-Item Gold Icon Trust Strip */}
      <div className="veh-trust-strip">
        <div className="ts-wrap">
          <div className="veh-trust-row">
            <span className="veh-trust-item">
              <LotusFlourish size={22} />
              <span>{isHi ? 'निशुल्क उपयोग' : 'Free to use'}</span>
            </span>
            <span className="veh-trust-item">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <circle cx="12" cy="8" r="4" /><path d="M5 20a7 7 0 0 1 14 0" />
              </svg>
              <span>{isHi ? 'कोई साइन-अप नहीं' : 'No sign-up required'}</span>
            </span>
            <span className="veh-trust-item">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              <span>{isHi ? 'आपके ही डिवाइस पर गणना' : 'Your details stay on this device'}</span>
            </span>
            <span className="veh-trust-item">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18" />
              </svg>
              <span>{isHi ? 'पारंपरिक अंकशास्त्र विधि' : 'Traditional numerology method'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Double-Bordered Scalloped Interactive Tool Form */}
      <div className="veh-form-wrap">
        <div className="ts-wrap">
          <VehicleToolForm locale={locale} />
        </div>
      </div>

      {/* What this tool reveals (BLUF / TL;DR seamlessly on ivory!) */}
      <section className="veh-ed-band" aria-labelledby="veh-reveals-h">
        <div className="ts-wrap">
          <div className="veh-split-lead">
            <h2 id="veh-reveals-h" className="veh-bar-title">
              {isHi ? 'यह टूल क्या बताता है' : 'What this tool reveals'}
            </h2>
            <p className="veh-body-p">
              {isHi
                ? 'शुभ वाहन नंबर कैलकुलेटर किसी भी भारतीय वाहन नंबर प्लेट (जैसे RJ14AB1234) के सभी अक्षरों और अंकों को जोड़कर एकल मुख्य अंक (1–9) या मास्टर नंबर में बदलता है। साथ ही स्वामी ग्रह, उपयुक्त वाहन प्रकार और जन्म तिथि देने पर व्यक्तिगत अनुकूलता भी स्पष्ट दिखाता है।'
                : 'This tool analyses the numerological value of your vehicle registration number (such as RJ14AB1234), reducing every letter and digit to a core number (1–9) or Master Number alongside its ruling planet, traditional themes, suitable vehicle uses, and optional compatibility with your birth date.'}
            </p>
          </div>
        </div>
      </section>

      {/* Warm Sand "How to use the calculator" 4-Step Strip */}
      <section className="veh-ed-band" aria-label={isHi ? 'कैलकुलेटर कैसे उपयोग करें' : 'How to use the calculator'}>
        <div className="ts-wrap">
          <div className="veh-how-strip">
            <div className="veh-how-left">
              <h2>{isHi ? 'कैलकुलेटर का\nउपयोग कैसे करें' : 'How to use the calculator'}</h2>
              <div className="veh-how-orn" aria-hidden="true">
                <LotusFlourish size={28} />
              </div>
            </div>
            <div className="veh-how-steps">
              <div className="veh-how-step">
                <StepSeal n="1" />
                <span className="veh-step-ico" aria-hidden="true">
                  <svg width="30" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M5 11l1.8-4.5A2 2 0 0 1 8.6 5.2h6.8a2 2 0 0 1 1.8 1.3L19 11" />
                    <rect x="3" y="11" width="18" height="6.5" rx="2" />
                    <circle cx="7.5" cy="14.2" r="1" /><circle cx="16.5" cy="14.2" r="1" />
                  </svg>
                </span>
                <h3>{isHi ? 'वाहन नंबर दर्ज करें' : 'Enter vehicle number'}</h3>
                <p>{isHi ? 'अपनी नंबर प्लेट लिखें (जैसे RJ14AB1234)।' : 'Type your registration plate (e.g. RJ14AB1234).'}</p>
              </div>
              <div className="veh-how-step">
                <StepSeal n="2" />
                <span className="veh-step-ico" aria-hidden="true">
                  <svg width="26" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 9h10M7 13h6M7 17h4" />
                  </svg>
                </span>
                <h3>{isHi ? 'लाइव गणना देखें' : 'Preview breakdown'}</h3>
                <p>{isHi ? 'टाइप करते ही हर अक्षर व अंक का मान देखें।' : 'Watch each letter and digit value add up live.'}</p>
              </div>
              <div className="veh-how-step">
                <StepSeal n="3" />
                <span className="veh-step-ico" aria-hidden="true">
                  <svg width="26" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" />
                  </svg>
                </span>
                <h3>{isHi ? 'जन्म तिथि जोड़ें' : 'Add birth date'}</h3>
                <p>{isHi ? 'गहरी अनुकूलता के लिए वैकल्पिक रूप से जोड़ें।' : 'Optionally toggle on for personal compatibility.'}</p>
              </div>
              <div className="veh-how-step">
                <StepSeal n="4" />
                <span className="veh-step-ico" aria-hidden="true">
                  <svg width="26" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M12 3l2.2 6.2L20 12l-5.8 2.8L12 21l-2.2-6.2L4 12l5.8-2.8Z" />
                  </svg>
                </span>
                <h3>{isHi ? 'अपना परिणाम पढ़ें' : 'Check the reading'}</h3>
                <p>{isHi ? 'तुरंत स्वामी ग्रह, अर्थ और सुझाव देखें।' : 'Get your ruling planet, themes, and reading instantly.'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Understanding vehicle numerology */}
      <section className="veh-ed-band" aria-labelledby="veh-understand-h">
        <div className="ts-wrap">
          <div className="veh-understand-grid">
            <h2 id="veh-understand-h" className="veh-bar-title">
              {isHi ? 'वाहन अंकशास्त्र को समझें' : 'Understanding vehicle numerology'}
            </h2>
            <p className="veh-body-p">
              {isHi
                ? 'अंकशास्त्र में वाहन संख्या के प्रत्येक अक्षर और अंक को मानक संख्यात्मक मान देकर एकल मुख्य अंक तक घटाया जाता है। यह पारंपरिक व्याख्या प्रतीकात्मक गुणों और सामान्य ऊर्जा का मार्गदर्शन देती है — यह सड़क सुरक्षा या किसी निश्चित परिणाम की भविष्यवाणी नहीं करती।'
                : 'In numerology, the letters and digits in a vehicle registration number are converted into numbers and reduced to a single core number. Combined optionally with your birth date, it offers a traditional perspective on symbolic alignment and everyday character — it is interpretive guidance, never a prediction of road safety or guaranteed outcomes.'}
            </p>
            <div className="veh-understand-photo">
              <img
                src="/images/dynamic/tools/vehicle/personal.webp"
                alt={isHi ? 'भारतीय वाहन संख्या परंपरा' : 'Heritage vehicle numerology illustration'}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What your reading will include (3 Cream Cards) */}
      <section className="veh-ed-band" style={{ paddingBottom: 38 }} aria-labelledby="veh-include-h">
        <div className="ts-wrap">
          <div className="veh-include-grid">
            <h2 id="veh-include-h" className="veh-bar-title">
              {isHi ? 'आपके परिणाम में क्या होगा' : 'What your reading will include'}
            </h2>
            <div className="veh-include-cards">
              <div className="veh-inc-card">
                <div className="veh-inc-head">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <path d="M5 11l1.8-4.5A2 2 0 0 1 8.6 5.2h6.8a2 2 0 0 1 1.8 1.3L19 11" /><rect x="3" y="11" width="18" height="6.5" rx="2" />
                  </svg>
                  <h3>{isHi ? 'मुख्य वाहन अंक' : 'Vehicle Number'}</h3>
                </div>
                <p>{isHi ? 'आपकी प्लेट का मुख्य अंक, पूरा जोड़ और हर चरण की व्याख्या।' : 'The core number from your registration plate with every reduction step shown.'}</p>
                <span className="veh-inc-pill">{isHi ? 'सभी परिणामों में शामिल' : 'Included in all readings'}</span>
              </div>
              <div className="veh-inc-card">
                <div className="veh-inc-head">
                  <LotusFlourish size={24} />
                  <h3>{isHi ? 'स्वामी ग्रह व अर्थ' : 'Planet & Themes'}</h3>
                </div>
                <p>{isHi ? 'स्वामी ग्रह, उपयुक्त वाहन प्रकार और परंपरागत रंग मार्गदर्शन।' : 'Ruling Navagraha planet, traditional qualities, colors, and vehicle uses.'}</p>
                <span className="veh-inc-pill">{isHi ? 'सभी परिणामों में शामिल' : 'Included in all readings'}</span>
              </div>
              <div className="veh-inc-card">
                <div className="veh-inc-head">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" />
                  </svg>
                  <h3>{isHi ? 'जन्म-तिथि अनुकूलता' : 'Birth-Date Match'}</h3>
                </div>
                <p>{isHi ? 'जन्म तिथि देने पर आपके मूलांक व भाग्यांक से सीधी तुलना।' : 'A deeper reading comparing your personal numbers with your vehicle plate.'}</p>
                <span className="veh-inc-pill">{isHi ? 'वैकल्पिक (जन्म तिथि जोड़ें)' : 'Optional (add your birth date)'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Component 02: Approved How We Calculate */}
      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={
          isHi
            ? 'आपके परिणाम के पीछे की विधि का स्पष्ट रूप।'
            : 'A clear look at the method behind your result.'
        }
        steps={[
          {
            number: '01',
            title: isHi ? 'रूपांतरण' : 'Convert',
            description: isHi
              ? 'आपकी नंबर प्लेट के प्रत्येक अक्षर और अंक को मानक अंक मान में बदला जाता है।'
              : 'Each letter and digit on your vehicle plate is converted into its standard numerical value.',
          },
          {
            number: '02',
            title: isHi ? 'योग और घटाव' : 'Reduce',
            description: isHi
              ? 'सभी मान जोड़कर एकल अंक (1–9) या मास्टर नंबर (11, 22, 33) तक घटाया जाता है।'
              : 'All values are summed and reduced step by step to a single digit (or Master Number).',
          },
          {
            number: '03',
            title: isHi ? 'व्याख्या' : 'Interpret',
            description: isHi
              ? 'अंतिम अंक का स्वामी ग्रह, परंपरागत अर्थ और जन्म तिथि के साथ वैकल्पिक मेल देखा जाता है।'
              : 'Read the final number’s ruling planet, traditional themes, and optional birth-date alignment.',
          },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={
          isHi
            ? [
                'नंबर प्लेट के अक्षर और अंक मान',
                'मुख्य अंक, स्वामी ग्रह और अर्थ',
                'जन्म तिथि देने पर वैकल्पिक अनुकूलता',
              ]
            : [
                'Letter and digit values from your plate',
                'The final core number and ruling planet',
                'Optional personal compatibility when birth date is provided',
              ]
        }
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={
          isHi
            ? 'अंकशास्त्र एक पारंपरिक व्याख्यात्मक प्रणाली है; यह सड़क सुरक्षा की भविष्यवाणी नहीं करती या व्यावहारिक समझ का स्थान नहीं लेती।'
            : 'Numerology is a traditional interpretive system; it does not predict driving safety or replace practical judgement.'
        }
        samplePlate="RJ14AB1234"
        sampleTiles={[
          { ch: 'R', val: 2 }, { ch: 'J', val: 1 }, { ch: '1', val: 1 }, { ch: '4', val: 4 },
          { ch: 'A', val: 1 }, { ch: 'B', val: 2 }, { ch: '1', val: 1 }, { ch: '2', val: 2 },
          { ch: '3', val: 3 }, { ch: '4', val: 4 },
        ]}
        sampleCoreNumber="3"
      />

      {/* Preserved existing A8 SEO Prose (seamlessly styled on ivory!) */}
      <section className="veh-ed-band" style={{ padding: '26px 0 34px', borderTop: '1px solid rgba(176,141,87,0.22)' }}>
        <div className="ts-wrap">
          <ToolTakeaway slug="lucky-vehicle-number" locale={locale} />
        </div>
      </section>

      {/* Component 03: Approved FAQ Guide */}
      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={
          isHi
            ? 'शुभ वाहन नंबर टूल, इसकी गणना विधि और परिणाम पढ़ने के तरीके से जुड़े आम सवाल।'
            : 'Find quick, reliable answers to common questions about the Lucky Vehicle Number tool, its method, and how to read your result.'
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

      {/* Component 01: Approved Share This Tool (Option C) */}
      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={
          isHi
            ? 'कोई नया वाहन चुन रहा है? उनके साथ यह कैलकुलेटर साझा करें।'
            : 'Know someone choosing a new vehicle plate? Share this calculator with them.'
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number'}
        cardSub={isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}
        cardImageSrc="/images/dynamic/tools/vehicle/hero.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? 'किसी भी भारतीय वाहन नंबर प्लेट का अंकशास्त्र अर्थ और स्वामी ग्रह जानें:'
            : 'Check the numerology meaning and ruling planet of any vehicle plate:'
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

      {/* Component 07: Approved Continue Your Exploration (Real Tool Hero WebPs!) */}
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={
          isHi
            ? 'ये चुने हुए टूल्स आपके वाहन नंबर विश्लेषण को और पूर्ण बनाते हैं।'
            : 'These carefully selected tools complement your vehicle number reading.'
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
            id: 'lucky-mobile-number',
            name: isHi ? 'शुभ मोबाइल नंबर' : 'Lucky Mobile Number',
            description: isHi
              ? 'अपने मोबाइल नंबर के अंक पैटर्न और व्यक्तिगत ऊर्जा का मेल जानें।'
              : 'Discover the number pattern in your mobile number and its everyday alignment.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: मोबाइल नंबर' : 'Input: Mobile Number',
            imageSrc: '/images/dynamic/tools/lucky-mobile-number/hero.webp',
            href: isHi ? '/hi/tools/lucky-mobile-number' : '/tools/lucky-mobile-number',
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
              : 'Explore the numerical value of your name and life path.',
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

      {/* Component 09: Approved Legal Disclaimer ("educational and informational purposes only") */}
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
