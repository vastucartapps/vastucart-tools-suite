import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { validateLocale } from '@/lib/utils/translations';
import { toolCategoryPath } from '@/config/routes';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';
import { LotusFlourish } from '@/components/heritage/HeritageOrnaments';
import { HowWeCalculate } from '@/components/heritage/HowWeCalculate';
import { ShareToolOrResult } from '@/components/heritage/ShareToolOrResult';
import { ContinueExploration } from '@/components/heritage/ContinueExploration';
import { LegalDisclaimerBanner } from '@/components/heritage/LegalDisclaimerBanner';
import DestinyToolForm from './DestinyToolForm';
import './destiny-tool.css';

export const revalidate = 3600;

interface Props {
  params: Promise<{ locale: string }>;
}

const PYTH_ROWS: Array<{ n: number; letters: string }> = [
  { n: 1, letters: 'A  J  S' },
  { n: 2, letters: 'B  K  T' },
  { n: 3, letters: 'C  L  U' },
  { n: 4, letters: 'D  M  V' },
  { n: 5, letters: 'E  N  W' },
  { n: 6, letters: 'F  O  X' },
  { n: 7, letters: 'G  P  Y' },
  { n: 8, letters: 'H  Q  Z' },
  { n: 9, letters: 'I  R' },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: 'tools.numerology.destinyNumber' });

  return {
    title: { absolute: t('meta.title') },
    description: t('meta.description'),
    keywords: t('meta.keywords').split(', '),
    authors: [{ name: 'VastuCart' }],
    creator: 'VastuCart',
    publisher: 'VastuCart',
    alternates: {
      canonical: locale === 'en' ? '/tools/destiny-number' : `/${locale}/tools/destiny-number`,
      languages: {
        en: '/tools/destiny-number',
        hi: '/hi/tools/destiny-number',
        'x-default': '/tools/destiny-number',
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'en'
        ? 'https://www.vastucart.in/tools/destiny-number'
        : `https://www.vastucart.in/${locale}/tools/destiny-number`,
      siteName: 'VastuCart',
      images: [{
        url: 'https://www.vastucart.in/images/blog/destiny-number/hero.webp',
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
      images: ['https://www.vastucart.in/images/blog/destiny-number/hero.webp'],
    },
  };
}

export default async function DestinyNumberPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const t = await getTranslations({ locale, namespace: 'tools.numerology.destinyNumber' });
  const faqs = (t.raw('faqs') as Array<{ question: string; answer: string }> | undefined) ?? [];
  const toolUrl = isHi
    ? 'https://www.vastucart.in/hi/tools/destiny-number'
    : 'https://www.vastucart.in/tools/destiny-number';

  return (
    <div className="dn-stage">
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="destiny-number"
        toolName={t('meta.title')}
        toolDescription={t('meta.description')}
        categoryName={isHi ? 'अंकशास्त्र' : 'Numerology'}
        categorySlug="numerology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/destiny-number/hero.webp"
      />

      {/* Full-Bleed Heritage Noir Hero */}
      <section className="dn-hero">
        <img className="dn-hero-bg" src="/images/dynamic/tools/destiny-number/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="dn-hero-scrim" aria-hidden="true" />
        <div className="ts-wrap">
          <div className="dn-hero-in">
            <nav className="vc-crumb" aria-label="Breadcrumb">
              <Link href="/">{isHi ? 'होम' : 'Home'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link>
              <span aria-hidden="true">/</span>
              <Link href={toolCategoryPath('numerology')}>{isHi ? 'अंकशास्त्र' : 'Numerology'}</Link>
              <span aria-hidden="true">/</span>
              <span>{isHi ? 'डेस्टिनी नंबर' : 'Destiny Number'}</span>
            </nav>
            <div className="dn-kicker">{isHi ? 'अंकशास्त्र टूल' : 'Numerology Tool'}</div>
            <h1 className="dn-h1">{t('title')}</h1>
            <p className="dn-sub">
              {isHi
                ? 'अपने पूरे जन्म नाम से प्राकृतिक प्रतिभाएँ, जीवन लक्ष्य, चुनौतियाँ और उपयुक्त करियर दिशा जानें।'
                : 'Discover the number that reveals your natural talents, life goals, challenges and suitable career directions through your full birth name.'}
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
              <span>{isHi ? 'पाइथागोरियन विधि' : 'Pythagorean method'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Double-Bordered Form Card */}
      <section className="dn-form-wrap">
        <div className="ts-wrap">
          <DestinyToolForm locale={locale} />
        </div>
      </section>

      {/* Pythagorean 1–9 Letter Chart */}
      <section className="dn-band dn-band--rule">
        <img className="dn-atmo-l" src="/images/dynamic/accents/botanical-leaves.webp" alt="" aria-hidden="true" loading="lazy" />
        <div className="ts-wrap dn-in dn-pyth-wrap">
          <div>
            <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 8px' }}>
              {isHi ? 'पाइथागोरियन अक्षर चार्ट' : 'The Pythagorean Letter Chart'}
            </h2>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'var(--vc-espresso)' }}>
              {isHi
                ? 'प्रत्येक अक्षर को वर्णमाला क्रम में 1 से 9 तक मान दिया जाता है, जो हर 9 अक्षरों के बाद दोहराता है।'
                : 'Each letter is assigned a value from 1 to 9 in alphabetical sequence, repeating in cycles of nine.'}
            </p>
          </div>
          <div className="dn-pyth-grid">
            {PYTH_ROWS.map((row) => (
              <div key={row.n} className="dn-pyth-cell">
                <span className="dn-seal">{row.n}</span>
                <span className="dn-letters">{row.letters}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Your Destiny Number Reveals */}
      <section className="dn-band dn-band--rule">
        <div className="ts-wrap">
          <div className="dn-sec-head">
            <span className="ln" aria-hidden="true" />
            <h2>{isHi ? 'डेस्टिनी नंबर क्या बताता है' : 'What Your Destiny Number Reveals'}</h2>
            <span className="ln r" aria-hidden="true" />
          </div>
          <div className="dn-3col">
            <div className="dn-info-card">
              <span className="dn-info-ico" aria-hidden="true"><LotusFlourish size={26} /></span>
              <h3>{isHi ? 'प्राकृतिक प्रतिभाएँ' : 'Natural Talents'}</h3>
              <p>{isHi ? 'आपकी जन्मजात क्षमताएँ और गुण जो आपके स्वभाव में स्वाभाविक हैं।' : 'Your inborn strengths, abilities and qualities that come naturally to you.'}</p>
            </div>
            <div className="dn-info-card">
              <span className="dn-info-ico dn-info-ico--gold" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="m3 18 6-9 4 5 3-4 5 8Z" /></svg>
              </span>
              <h3>{isHi ? 'जीवन की चुनौतियाँ' : 'Life Challenges'}</h3>
              <p>{isHi ? 'वे क्षेत्र जहाँ संतुलन, धैर्य और अधिक प्रयास की आवश्यकता होती है।' : 'Areas where you may face obstacles, lessons or the need for greater balance.'}</p>
            </div>
            <div className="dn-info-card">
              <span className="dn-info-ico dn-info-ico--terra" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" /></svg>
              </span>
              <h3>{isHi ? 'जीवन लक्ष्य' : 'Life Goals'}</h3>
              <p>{isHi ? 'आपकी दीर्घकालिक दिशा और सार्थक उपलब्धियों की ओर आपका मार्ग।' : 'Your deeper purpose, long-term direction and kind of fulfilment you build toward.'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Your Full Birth Name Matters */}
      <section className="dn-band dn-band--rule">
        <div className="ts-wrap dn-why">
          <img src="/images/dynamic/accents/astrolabe-books.webp" alt="" loading="lazy" />
          <div>
            <h2 style={{ fontFamily: 'var(--vc-font-serif)', fontSize: 32, fontWeight: 700, color: 'var(--vc-oxblood)', margin: '0 0 8px' }}>
              {isHi ? 'पूरा जन्म नाम क्यों महत्वपूर्ण है' : 'Why Your Full Birth Name Matters'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'var(--vc-charcoal)' }}>
              {isHi
                ? 'पाइथागोरियन अंकशास्त्र में आपका पूरा जन्म नाम एक विशिष्ट संख्यात्मक हस्ताक्षर बनाता है। उपनाम या संक्षिप्त नाम की तुलना में पूरा कानूनी जन्म नाम अधिक सटीक आधारभूत विश्लेषण देता है।'
                : 'In Pythagorean numerology, your full birth name carries a unique numerical signature reflecting core potential, opportunities and lessons. Using your complete name gives a stronger baseline reading than a nickname.'}
            </p>
          </div>
        </div>
      </section>

      {/* LOCKED Component 02: How We Calculate */}
      <HowWeCalculate
        heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'}
        subtitle={
          isHi
            ? 'आपके पूरे जन्म नाम के हर अक्षर को पाइथागोरियन 1–9 मान देकर जोड़ा जाता है और मास्टर अंक (11, 22, 33) सुरक्षित रखे जाते हैं।'
            : 'Every letter of your full birth name maps to 1–9 using the Pythagorean system, preserving Master Numbers 11, 22 and 33.'
        }
        steps={[
          {
            number: '1',
            title: isHi ? 'अक्षरों को अंक दें' : 'Map each letter',
            description: isHi ? 'नाम के प्रत्येक A–Z अक्षर को 1–9 मान में बदलें।' : 'Convert each A–Z letter in your birth name to its Pythagorean digit (1–9).',
          },
          {
            number: '2',
            title: isHi ? 'योग कर घटाएँ' : 'Sum & reduce',
            description: isHi ? 'सभी अंक जोड़ें और 11, 22, 33 को छोड़कर एकल अंक तक घटाएँ।' : 'Add all letter values together and reduce until a single digit or Master Number remains.',
          },
          {
            number: '3',
            title: isHi ? 'व्याख्या समझें' : 'Interpret your name',
            description: isHi ? 'प्राकृतिक प्रतिभा, चुनौतियाँ, लक्ष्य और करियर दिशा देखें।' : 'Discover natural talents, challenges, life goals, career alignment and modern roles.',
          },
        ]}
        considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'}
        considers={
          isHi
            ? ['पूरे जन्म नाम के सभी अक्षर', 'पाइथागोरियन 1–9 चार्ट व मास्टर अंक', 'पारंपरिक और आधुनिक करियर तालमेल']
            : ['All letters of your full birth name', 'Pythagorean 1–9 chart with Master Numbers', 'Traditional & modern career alignment']
        }
        limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'}
        limitationsText={
          isHi
            ? 'अंकशास्त्र एक पारंपरिक व्याख्यात्मक प्रणाली है; यह शैक्षिक और आत्मचिंतन हेतु है, किसी निश्चित भविष्यवाणी के लिए नहीं।'
            : 'Numerology is a traditional interpretive system intended for educational and reflective insight, not guaranteed prediction.'
        }
        samplePlate="AARAV"
        sampleTiles={[
          { ch: 'A', val: 1 }, { ch: 'A', val: 1 }, { ch: 'R', val: 9 }, { ch: 'A', val: 1 },
          { ch: 'V', val: 4 },
        ]}
        sampleCoreNumber="7"
      />

      {/* Preserved A8 SEO Prose */}
      <section className="dn-band dn-band--rule" style={{ padding: '24px 0 32px' }}>
        <div className="ts-wrap">
          <ToolTakeaway slug="destiny-number" locale={locale} />
        </div>
      </section>

      {/* LOCKED Component 03: Heritage FAQ Guide */}
      <FAQSection
        variant="heritage"
        eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'}
        title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'}
        intro={
          isHi
            ? 'डेस्टिनी नंबर कैलकुलेटर, पाइथागोरियन विधि और नाम की वर्तनी तुलना से जुड़े आम सवाल।'
            : 'Common questions about the Destiny Number calculator, Pythagorean mapping, and name spelling comparisons.'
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
            ? 'अपने परिवार और मित्रों के साथ यह निशुल्क पाइथागोरियन डेस्टिनी नंबर कैलकुलेटर साझा करें ताकि वे भी अपने पूरे जन्म नाम की प्राकृतिक प्रतिभाओं, जीवन लक्ष्यों, चुनौतियों और उपयुक्त करियर दिशाओं को तुरंत समझ सकें। कोई साइन-अप आवश्यक नहीं और सभी गणनाएँ आपके डिवाइस पर सुरक्षित रहती हैं।'
            : 'Share this free Pythagorean Destiny Number calculator with family and friends so they can uncover the natural talents, life goals, core challenges, and aligned career directions carried inside their full birth name. Every reading runs privately right on their device with no sign-up required.'
        }
        cardEyebrow="VastuCart"
        cardTitle={isHi ? 'डेस्टिनी नंबर कैलकुलेटर' : 'Destiny Number Calculator'}
        cardSub={isHi ? 'पाइथागोरियन अंकशास्त्र' : 'Pythagorean Numerology'}
        cardImageSrc="/images/dynamic/tools/destiny-number/hero-wide.webp"
        shareUrl={toolUrl}
        shareText={
          isHi
            ? 'अपने पूरे नाम से प्राकृतिक प्रतिभाएँ, लक्ष्य और करियर दिशा जानें:'
            : 'Reveal your natural talents, life goals and career direction from your full birth name:'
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
            ? 'अपने नाम के डेस्टिनी नंबर को जन्म तिथि भाग्यांक और कैल्डियन विधि के साथ जोड़कर देखें।'
            : 'Pair your Destiny Number with your birth-date Life Path & Chaldean name readings.'
        }
        variant="four-up"
        items={[
          {
            id: 'life-path-number',
            name: isHi ? 'भाग्यांक (Life Path)' : 'Life Path Number',
            description: isHi
              ? 'अपने नाम की अभिव्यक्ति के साथ अपनी जन्म तिथि का मुख्य उद्देश्य पढ़ें।'
              : 'Read your birth-date purpose alongside your name’s expression.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            imageSrc: '/images/dynamic/tools/life-path-number/hero.webp',
            href: isHi ? '/hi/tools/life-path-number' : '/tools/life-path-number',
          },
          {
            id: 'chaldean-numerology',
            name: isHi ? 'कैल्डियन नाम अंक' : 'Chaldean Name Number',
            description: isHi
              ? 'पाइथागोरियन डेस्टिनी की तुलना पारंपरिक कैल्डियन 1–8 प्रणाली से करें।'
              : 'Compare Pythagorean Destiny with traditional Chaldean 1–8 name vibration.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: पूरा नाम' : 'Input: Full Name',
            imageSrc: '/images/dynamic/tools/chaldean-name-number/hero.webp',
            href: isHi ? '/hi/tools/chaldean-numerology' : '/tools/chaldean-numerology',
          },
          {
            id: 'lo-shu-grid',
            name: isHi ? 'लो शू ग्रिड' : 'Lo Shu Grid',
            description: isHi
              ? 'जन्म तिथि के 3×3 चार्ट में मौजूद और अनुपस्थित अंक देखें।'
              : 'Map repeating and missing numbers across your 3×3 birth-date chart.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: जन्म तिथि' : 'Input: Date of Birth',
            imageSrc: '/images/dynamic/tools/loshu/hero-board.webp',
            href: isHi ? '/hi/tools/lo-shu-grid' : '/tools/lo-shu-grid',
          },
          {
            id: 'lucky-vehicle-number',
            name: isHi ? 'शुभ वाहन नंबर' : 'Lucky Vehicle Number',
            description: isHi
              ? 'किसी भी भारतीय वाहन नंबर प्लेट का स्वामी ग्रह और अर्थ जानें।'
              : 'Check the numerology ruling planet of any Indian registration plate.',
            categoryLabel: isHi ? 'श्रेणी: अंकशास्त्र' : 'Category: Numerology',
            inputLabel: isHi ? 'इनपुट: वाहन नंबर' : 'Input: Plate Number',
            imageSrc: '/images/dynamic/tools/vehicle/hero.webp',
            href: isHi ? '/hi/tools/lucky-vehicle-number' : '/tools/lucky-vehicle-number',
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
