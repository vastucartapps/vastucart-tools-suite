import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  Activity,
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  Coins,
  Grid3X3,
  HandHeart,
  Heart,
  Palette,
  Star,
  Users,
} from 'lucide-react';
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
import { validateLocale } from '@/lib/utils/translations';
import './loshu-tool.css';
import LoShuToolForm from './LoShuToolForm';

export const revalidate = 3600;

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.loshuGrid',
  });

  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    authors: [{ name: 'VastuCart' }],
    creator: 'VastuCart',
    publisher: 'VastuCart',
    alternates: {
      canonical: locale === 'en' ? '/tools/lo-shu-grid' : `/${locale}/tools/lo-shu-grid`,
      languages: {
        en: '/tools/lo-shu-grid',
        hi: '/hi/tools/lo-shu-grid',
        'x-default': '/tools/lo-shu-grid',
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url:
        locale === 'en'
          ? 'https://www.vastucart.in/tools/lo-shu-grid'
          : `https://www.vastucart.in/${locale}/tools/lo-shu-grid`,
      siteName: 'VastuCart',
      images: [
        {
          url: 'https://www.vastucart.in/images/blog/lo-shu-grid/hero.webp',
          width: 1200,
          height: 630,
          alt: t('meta.title'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@vastucart',
      creator: '@vastucart',
      title: t('meta.title'),
      description: t('meta.description'),
      images: ['https://www.vastucart.in/images/blog/lo-shu-grid/hero.webp'],
    },
  };
}

function StepSealDark({ n }: { n: string }) {
  const gradId = `lsh-seal-grad-${n}`;
  return (
    <span className="vc-step-seal-dark lsh-step-seal-top" aria-hidden="true">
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
        <circle cx="20" cy="20.5" r="12.6" fill="none" stroke="rgba(243, 228, 195, 0.32)" strokeWidth="0.8" />
      </svg>
      <span>{n}</span>
    </span>
  );
}

const NINE_AREAS = [
  { n: 4, icon: Coins, titleEn: 'Prosperity', descEn: 'Material growth, resources and financial stability.', titleHi: 'समृद्धि', descHi: 'आर्थिक विकास, संसाधन और भौतिक स्थिरता।' },
  { n: 9, icon: Star, titleEn: 'Fame', descEn: 'Recognition, reputation and public image.', titleHi: 'यश', descHi: 'पहचान, प्रतिष्ठा और सामाजिक छवि।' },
  { n: 2, icon: Heart, titleEn: 'Relationships', descEn: 'Partnerships, bonding and emotional connections.', titleHi: 'संबंध', descHi: 'साझेदारी, जुड़ाव और भावनात्मक संतुलन।' },
  { n: 3, icon: Users, titleEn: 'Family', descEn: 'Family life, support system and home environment.', titleHi: 'परिवार', descHi: 'पारिवारिक जीवन, सहयोग और घर का वातावरण।' },
  { n: 5, icon: Activity, titleEn: 'Health', descEn: 'Physical vitality, balance and overall well-being.', titleHi: 'स्वास्थ्य', descHi: 'शारीरिक ऊर्जा, संतुलन और कल्याण।' },
  { n: 7, icon: Palette, titleEn: 'Creativity', descEn: 'Imagination, ideas, learning and inner expression.', titleHi: 'रचनात्मकता', descHi: 'कल्पनाशीलता, सीखना और अभिव्यक्ति।' },
  { n: 8, icon: BookOpen, titleEn: 'Knowledge', descEn: 'Wisdom, learning, expertise and discipline.', titleHi: 'ज्ञान', descHi: 'बुद्धि, अध्ययन, अनुभव और अनुशासन।' },
  { n: 1, icon: Briefcase, titleEn: 'Career', descEn: 'Professional life, ambition and direction.', titleHi: 'करियर', descHi: 'कार्यक्षेत्र, महत्वाकांक्षा और दिशा।' },
  { n: 6, icon: HandHeart, titleEn: 'Helpful People', descEn: 'Support, guidance and beneficial mentors.', titleHi: 'सहयोगी', descHi: 'मार्गदर्शन, समर्थन और शुभ सहयोग।' },
];

const EIGHT_ARROWS = [
  { nums: [4, 9, 2], en: 'Thought / Intellect', hi: 'विचार / बुद्धि' },
  { nums: [3, 5, 7], en: 'Will / Determination', hi: 'इच्छाशक्ति / दृढ़ता' },
  { nums: [8, 1, 6], en: 'Action / Practical', hi: 'कार्य / व्यावहारिकता' },
  { nums: [4, 3, 8], en: 'Planner / Vision', hi: 'योजनाकार / दूरदृष्टि' },
  { nums: [9, 5, 1], en: 'Spirituality / Balance', hi: 'आध्यात्मिकता / संतुलन' },
  { nums: [2, 7, 6], en: 'Activity / Energy', hi: 'गतिविधि / ऊर्जा' },
  { nums: [4, 5, 6], en: 'Determination', hi: 'दृढ़ संकल्प' },
  { nums: [2, 5, 8], en: 'Prosperity / Balance', hi: 'समृद्धि / संतुलन' },
];

const HERO_SQUARE = [4, 9, 2, 3, 5, 7, 8, 1, 6];

export default async function LoShuGridPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  const isHi = locale === 'hi';
  setRequestLocale(locale);

  const t = await getTranslations({
    locale,
    namespace: 'tools.numerology.loshuGrid',
  });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/lo-shu-grid'
    : 'https://www.vastucart.in/tools/lo-shu-grid';

  return (
    <div className="lsh-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="lo-shu-grid"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/lo-shu-grid/hero.webp"
      />

      {/* Full-Bleed Hero w/ Sculpted Golden 4-9-2 / 3-5-7 / 8-1-6 Plaque (1:1 V2!) */}
      <div className="lsh-hero">
        <img className="lsh-hero-bg" src="/images/dynamic/tools/lo-shu-grid/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="lsh-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap">
          <div className="lsh-hero-flex">
            <div className="lsh-hero-inner">
              <nav className="lsh-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
                <span aria-hidden="true">/</span>
                <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
                <span aria-hidden="true">/</span>
                <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link>
                <span aria-hidden="true">/</span>
                <span>{isHi ? 'लो शू ग्रिड' : 'Lo Shu Grid'}</span>
              </nav>
              <div className="lsh-kicker">{isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}</div>
              <h1 className="lsh-title">
                {isHi ? 'लो शू ग्रिड कैलकुलेटर' : 'Lo Shu Grid Calculator'}
              </h1>
              <p className="lsh-subtitle">
                {isHi
                  ? 'अपनी जन्म तिथि के अंकों, जीवन पैटर्न, तीरों और तीन तलों का संपूर्ण पारंपरिक विश्लेषण देखें।'
                  : 'Discover the numbers, patterns and planes in your birth date and understand how they shape different areas of your life.'}
              </p>
            </div>

            <div className="lsh-hero-plaque" aria-hidden="true">
              <div className="lsh-hero-plaque-in">
                {HERO_SQUARE.map((n) => (
                  <span key={n} className="lsh-hero-tile">{n}</span>
                ))}
              </div>
            </div>
          </div>
          <ToolSources slug="lo-shu-grid" locale={locale} />
        </div>
      </div>

      {/* 4-Item Gold Icon Trust Strip */}
      <div className="lsh-trust-strip">
        <div className="ts-wrap">
          <div className="lsh-trust-row">
            <span className="lsh-trust-item">
              <LotusFlourish size={20} />
              <span>{isHi ? 'निशुल्क उपयोग' : 'Free to Use'}</span>
            </span>
            <span className="lsh-trust-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <circle cx="12" cy="8" r="4" /><path d="M5 20a7 7 0 0 1 14 0" />
              </svg>
              <span>{isHi ? 'कोई साइन-अप नहीं' : 'No Sign-Up Required'}</span>
            </span>
            <span className="lsh-trust-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              <span>{isHi ? 'आपके ही डिवाइस पर गणना' : 'Private on This Device'}</span>
            </span>
            <span className="lsh-trust-item">
              <Grid3X3 size={18} aria-hidden="true" />
              <span>{isHi ? 'पारंपरिक लो शू विधि' : 'Traditional Lo Shu Method'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Ornate Double-Bordered Scalloped Form Card */}
      <div className="lsh-form-wrap">
        <div className="ts-wrap">
          <LoShuToolForm locale={locale} />
        </div>
      </div>

      {/* What Is the Lo Shu Grid? (1:1 V2 w/ right fading temple dome!) */}
      <section className="lsh-band lsh-band--rule" aria-labelledby="lsh-what-h">
        <img className="lsh-band-dome" src="/images/dynamic/accents/temple-pavilion.webp" alt="" aria-hidden="true" loading="lazy" />
        <div className="ts-wrap lsh-band-inner">
          <div className="lsh-what-grid">
            <div className="lsh-what-photo">
              <img
                src="/images/dynamic/tools/loshu/what-is.webp"
                alt={isHi ? 'प्राचीन लो शू ग्रिड स्क्रॉल और एस्ट्रोलेब' : 'Ancient Lo Shu Grid scroll and brass armillary'}
                loading="lazy"
              />
            </div>
            <div className="lsh-what-copy">
              <h2 id="lsh-what-h">
                {isHi ? 'लो शू ग्रिड क्या है?' : 'What Is the Lo Shu Grid?'}
              </h2>
              <p>
                {isHi
                  ? 'लो शू ग्रिड प्राचीन चीनी अंकशास्त्र की 3×3 जादुई वर्ग प्रणाली है, जो आपकी जन्म तिथि के प्रत्येक अंक को एक निश्चित स्थान (4-9-2 / 3-5-7 / 8-1-6) पर रखती है। इससे आपकी स्वाभाविक शक्तियाँ, दोहराए गए अंक, कमी वाले क्षेत्र, आठ तीर और तीन जीवन तल स्पष्ट रूप से दिखते हैं।'
                  : 'The Lo Shu Grid is a traditional 3×3 magic-square numerology system that places each non-zero digit from your birth date into a fixed grid position (4-9-2 / 3-5-7 / 8-1-6). It maps your natural strengths, repeating energies, missing numbers, formed arrows, and three life planes.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Your Birth Date Shapes the Grid — 1:1 V2 Horizontal Icon Cards w/ Overlapping Dark Seals! */}
      <section className="lsh-band lsh-band--rule" aria-labelledby="lsh-steps-h">
        <div className="ts-wrap">
          <div className="lsh-sec-head">
            <span className="line" aria-hidden="true" />
            <h2 id="lsh-steps-h">
              {isHi ? 'जन्म तिथि से ग्रिड कैसे बनता है' : 'How Your Birth Date Shapes the Grid'}
            </h2>
            <span className="line r" aria-hidden="true" />
          </div>

          <div className="lsh-steps-3">
            <div className="lsh-step-card">
              <StepSealDark n="1" />
              <span className="lsh-gold-ico-circle" aria-hidden="true"><Calendar size={24} strokeWidth={1.7} /></span>
              <div>
                <h3>{isHi ? 'अंक निकालें' : 'Extract the Digits'}</h3>
                <p>
                  {isHi
                    ? 'जन्म तिथि के सभी गैर-शून्य अंक लें (जैसे 14 May 1992 → 1, 4, 5, 1, 9, 9, 2)।'
                    : 'Take all non-zero numbers from your birth date (e.g. 14 May 1992 → 1, 4, 5, 1, 9, 9, 2).'}
                </p>
              </div>
            </div>
            <div className="lsh-step-card">
              <StepSealDark n="2" />
              <span className="lsh-gold-ico-circle" aria-hidden="true"><Grid3X3 size={24} strokeWidth={1.7} /></span>
              <div>
                <h3>{isHi ? 'निश्चित स्थान पर रखें' : 'Place in Fixed Positions'}</h3>
                <p>
                  {isHi
                    ? 'हर अंक को स्थायी स्थिति (4-9-2 / 3-5-7 / 8-1-6) में दर्ज किया जाता है।'
                    : 'Place digits in the fixed layout (4-9-2 / 3-5-7 / 8-1-6) to see present, repeating or missing.'}
                </p>
              </div>
            </div>
            <div className="lsh-step-card">
              <StepSealDark n="3" />
              <span className="lsh-gold-ico-circle" aria-hidden="true"><BarChart3 size={24} strokeWidth={1.7} /></span>
              <div>
                <h3>{isHi ? 'पैटर्न और तीर पढ़ें' : 'Read the Patterns'}</h3>
                <p>
                  {isHi
                    ? 'पूर्ण तीर, तीन जीवन तल और कमी वाले अंकों के परंपरागत उपाय समझें।'
                    : 'Analyse the filled grid for strengths, gaps, formed arrows and three life planes.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Understand the Nine Life Areas — 1:1 V2 Gold Line-Art Icon Cards! */}
      <section className="lsh-band lsh-band--rule" aria-labelledby="lsh-areas-h">
        <div className="ts-wrap">
          <div className="lsh-sec-head">
            <span className="line" aria-hidden="true" />
            <span className="lsh-sec-lotus" aria-hidden="true"><LotusFlourish size={28} /></span>
            <h2 id="lsh-areas-h">
              {isHi ? 'नौ जीवन क्षेत्रों को समझें' : 'Understand the Nine Life Areas'}
            </h2>
            <span className="lsh-sec-lotus" aria-hidden="true"><LotusFlourish size={28} /></span>
            <span className="line r" aria-hidden="true" />
          </div>

          <div className="lsh-areas-grid">
            {NINE_AREAS.map(({ n, icon: Icon, titleEn, descEn, titleHi, descHi }) => (
              <div key={n} className="lsh-area-card">
                <span className="lsh-gold-ico-circle" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.7} />
                </span>
                <div>
                  <h3>{n} – {isHi ? titleHi : titleEn}</h3>
                  <p>{isHi ? descHi : descEn}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bonus from V1: Photo Left + Eight Arrows 4×2 Right + V2 Traditional Method Bar */}
      <section className="lsh-band lsh-band--rule" aria-labelledby="lsh-arrows-h">
        <div className="ts-wrap">
          <div className="lsh-arrows-split">
            <div className="lsh-arrows-photo">
              <img
                src="/images/dynamic/tools/loshu/banner.webp"
                alt={isHi ? 'लो शू ग्रिड के आठ तीर' : 'Heritage compass and sacred books'}
                loading="lazy"
              />
            </div>
            <div>
              <div className="lsh-arrows-head">
                <h2 id="lsh-arrows-h">
                  {isHi ? 'लो शू ग्रिड के आठ तीर' : 'The Eight Arrows in the Lo Shu Grid'}
                </h2>
                <p>
                  {isHi
                    ? 'ग्रिड की पंक्तियों, स्तंभों और विकर्णों से आठ मुख्य जीवन तीर बनते हैं।'
                    : 'Specific number lines in the grid form eight distinct arrows across key life themes.'}
                </p>
              </div>
              <div className="lsh-arrows-ref">
                {EIGHT_ARROWS.map((a) => (
                  <div key={a.en} className="lsh-arrow-tile">
                    <div className="lsh-triple" aria-hidden="true">
                      <span className="lsh-triple-dot">{a.nums[0]}</span>
                      <span className="lsh-triple-dash" />
                      <span className="lsh-triple-dot">{a.nums[1]}</span>
                      <span className="lsh-triple-dash" />
                      <span className="lsh-triple-dot">{a.nums[2]}</span>
                    </div>
                    <h3>{isHi ? a.hi : a.en}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lsh-method-bar" style={{ marginTop: 26 }}>
            <span className="lsh-method-title">
              <BookOpen size={22} strokeWidth={1.7} aria-hidden="true" />
              <span>{isHi ? 'पारंपरिक विधि' : 'Traditional Method'}</span>
            </span>
            <span>
              {isHi
                ? 'प्राचीन लो शू (3×3 जादुई वर्ग) परंपरा पर आधारित, जो सदियों से जीवन के संतुलन को समझने हेतु प्रयुक्त होती रही है।'
                : 'Based on the ancient Lo Shu (Magic Square) system used for centuries to reflect on natural balance across life areas.'}
            </span>
            <span className="lsh-method-sep" aria-hidden="true" />
            <span className="lsh-method-note">
              <span className="lsh-info-ring" aria-hidden="true">i</span>
              <em>
                {isHi
                  ? 'यह आत्म-चिंतन हेतु पारंपरिक मार्गदर्शन है, कोई वैज्ञानिक मूल्यांकन या गारंटी नहीं।'
                  : 'Traditional numerology guidance for personal reflection — not a scientific assessment or guaranteed prediction.'}
              </em>
            </span>
          </div>
        </div>
      </section>

      {/* Component 02: How We Calculate (Exact real digit extraction: 14 May 1992!) */}
      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={
          isHi
            ? 'आपके लो शू ग्रिड के पीछे की पारदर्शी विधि।'
            : 'A transparent look at how your birth date builds the 3×3 grid.'
        }
        steps={[
          {
            number: '01',
            title: isHi ? 'अंक अलग करें' : 'Extract',
            description: isHi
              ? 'जन्म तिथि के प्रत्येक गैर-शून्य अंक को अलग किया जाता है।'
              : 'Every non-zero digit from your date of birth is listed individually.',
          },
          {
            number: '02',
            title: isHi ? 'ग्रिड में रखें' : 'Map',
            description: isHi
              ? 'हर अंक को 4-9-2 / 3-5-7 / 8-1-6 की स्थायी स्थिति में जोड़ा जाता है।'
              : 'Each digit is counted in its fixed 4-9-2 / 3-5-7 / 8-1-6 position.',
          },
          {
            number: '03',
            title: isHi ? 'तीर व तल पढ़ें' : 'Interpret',
            description: isHi
              ? 'पूर्ण तीर, अनुपस्थित तीर, तीन जीवन तल और पारंपरिक उपाय देखे जाते हैं।'
              : 'Check present/missing arrows, the 3 planes, and balancing remedies.',
          },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={
          isHi
            ? ['जन्म तिथि के सभी गैर-शून्य अंक', 'आठ तीर और तीन जीवन तल', 'अनुपस्थित अंकों के पारंपरिक उपाय']
            : ['Every non-zero digit in your birth date', 'All 8 arrows and 3 life planes', 'Traditional balancing suggestions for missing numbers']
        }
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={
          isHi
            ? 'लो शू ग्रिड एक पारंपरिक व्याख्यात्मक प्रणाली है; यह व्यावहारिक निर्णय या पेशेवर सलाह का स्थान नहीं लेती।'
            : 'The Lo Shu Grid is a traditional interpretive system; it does not replace practical judgement or professional advice.'
        }
        samplePlate="14 MAY 1992"
        sampleTiles={[
          { ch: '1', val: 1 }, { ch: '4', val: 4 }, { ch: '5', val: 5 },
          { ch: '1', val: 1 }, { ch: '9', val: 9 }, { ch: '9', val: 9 }, { ch: '2', val: 2 },
        ]}
        sampleCoreNumber="4"
      />

      {/* SEO BLUF / Takeaway */}
      <section className="lsh-band lsh-band--rule">
        <div className="ts-wrap">
          <ToolTakeaway slug="lo-shu-grid" locale={locale} />
        </div>
      </section>

      {/* Component 03: Heritage FAQ */}
      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={
          isHi
            ? 'लो शू ग्रिड की गणना, अनुपस्थित अंकों, तीरों और उपायों से जुड़े सामान्य प्रश्न।'
            : 'Clear answers about how the Lo Shu Grid works, what missing numbers mean, and how to read your planes and arrows.'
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

      {/* Component 01: Share This Tool (Option C) */}
      <ShareToolOrResult
        mode="tool"
        heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'}
        subtitle={
          isHi
            ? 'किसी मित्र या परिवार के सदस्य को अपना लो शू ग्रिड देखने के लिए यह लिंक भेजें।'
            : 'Know someone curious about their birth-date number pattern? Share this tool.'
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'लो शू ग्रिड' : 'Lo Shu Grid'}
        cardSub={isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}
        cardImageSrc="/images/dynamic/tools/lo-shu-grid/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? 'अपनी जन्म तिथि से मुफ्त लो शू ग्रिड, तीर और तीन जीवन तल देखें:'
            : 'Generate your free Lo Shu Grid, arrows, planes, and missing-number insights:'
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

      {/* Component 07: Continue Your Exploration (Real Tool Hero WebPs!) */}
      <ContinueExploration
        heading={isHi ? 'अपनी खोज जारी रखें' : 'Continue Your Exploration'}
        subtitle={
          isHi
            ? 'ये चुने हुए टूल्स आपके लो शू ग्रिड पठन को और गहरा बनाते हैं।'
            : 'These carefully selected tools complement your Lo Shu Grid reading.'
        }
        variant="four-up"
        items={[
          {
            id: 'life-path-number',
            name: isHi ? 'मूलांक व भाग्यांक' : 'Life Path Number',
            description: isHi ? 'जन्म तिथि से अपने जीवन के मुख्य उद्देश्य और मार्ग को जानें।' : 'Uncover the core purpose and themes woven into your birth date.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
            href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
          },
          {
            id: 'destiny-number',
            name: isHi ? 'भाग्यांक कैलकुलेटर' : 'Destiny Number',
            description: isHi ? 'अपने पूरे नाम के अक्षरों से जीवन की दिशा और स्वभाव समझें।' : 'Explore the natural strengths carried by your full name.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name',
            imageSrc: '/images/dynamic/tools/destiny-number/hero.webp',
            href: isHi ? '/hi/tools/destiny-number' : '/tools/destiny-number',
          },
          {
            id: 'lucky-vehicle-number',
            name: isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number',
            description: isHi ? 'अपनी वाहन नंबर प्लेट का स्वामी ग्रह और अंकशास्त्रीय अर्थ जानें।' : 'Check your vehicle plate number and ruling planet alignment.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: वाहन नंबर' : 'Input: Vehicle Plate',
            imageSrc: '/images/dynamic/tools/vehicle/hero.webp',
            href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number',
          },
          {
            id: 'chaldean-numerology',
            name: isHi ? 'कैल्डियन नाम अंक' : 'Chaldean Name Number',
            description: isHi ? 'अपने नाम का प्राचीन कैल्डियन मान और जीवन पर प्रभाव जानें।' : 'Explore the traditional Chaldean vibration of your name.',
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

      {/* Component 09: Legal Disclaimer */}
      <LegalDisclaimerBanner
        imageSrc="/images/dynamic/reusable/art/legal-scales.webp"
        heading={isHi ? 'इस पठन के बारे में एक नोट' : 'A Note on This Reading'}
        body={
          isHi
            ? 'यह जानकारी केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। ये गणनाएँ प्राचीन परंपराओं पर आधारित हैं और पेशेवर सलाह का स्थान नहीं लेतीं। महत्वपूर्ण निर्णय योग्य विशेषज्ञ की सलाह से लें।'
            : 'For educational and informational purposes only. These calculations are based on ancient traditions and should not replace professional advice. Consult qualified experts for important life decisions.'
        }
        linkLabel={isHi ? 'हमारा पूरा अस्वीकरण पढ़ें' : 'Read our full disclaimer'}
        linkHref={isHi ? '/hi/terms' : '/terms'}
      />
    </div>
  );
}
