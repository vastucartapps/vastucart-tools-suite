import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { toolCategoryPath } from '@/config/routes';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';
import { HowWeCalculate, ShareToolOrResult, ContinueExploration, LegalDisclaimerBanner } from '@/components/heritage';
import { BirthAstroForm } from '@/components/heritage/BirthAstroForm';
import '@/components/heritage/batch1-tools.css';

const YOGA_FAQS_EN: Array<{ question: string; answer: string }> = [
  {
    question: 'What yogas does this calculator check?',
    answer:
      'This calculator checks Raj Yogas (Kendra Trikona, Gaja Kesari, Adhi, Panch Mahapurusha, Budhaditya, Lakshmi, Dhana, Viparita, Neech Bhang), Challenging Yogas (Guru Chandal, Angarak), and Exchange Yogas (Maha Parivartan, Khala Parivartan, Dainya Parivartan).',
  },
  {
    question: 'What is Guru Chandal Yoga?',
    answer:
      'Guru Chandal Yoga forms when Jupiter is conjunct with Rahu or Ketu. It can cause confusion in beliefs and challenges with teachers, but can also give unique spiritual insights when channeled properly.',
  },
  {
    question: 'What is Angarak Yoga?',
    answer:
      'Angarak Yoga forms when Mars is conjunct with Rahu or Ketu. Tradition reads it as a quick temper and hurried decisions, and also as courage under pressure.',
  },
  {
    question: 'What is Parivartan Yoga?',
    answer:
      "Parivartan Yoga occurs when two planets exchange signs (each planet is in the other's sign). Maha Parivartan joins two good houses and helps both. Khala Parivartan involves the 3rd house and gives mixed results. Dainya Parivartan involves the 6th, 8th or 12th and asks for patience.",
  },
  {
    question: 'Can challenging yogas be remedied?',
    answer:
      'Yes, challenging yogas like Guru Chandal and Angarak can be mitigated through specific remedies like worship, mantras, donations, and lifestyle adjustments. The calculator provides specific remedies for each yoga found.',
  },
  {
    question: 'What is a Yoga in Vedic astrology?',
    answer:
      'In Vedic astrology, a Yoga is a specific combination of planets in a birth chart that produces a distinct result. There are hundreds of yogas across classical texts — some indicate wealth, leadership, and fame (Raj Yogas), while others warn of challenges (Guru Chandal, Angarak).',
  },
  {
    question: 'How is a Raj Yoga formed?',
    answer:
      'A Raj Yoga is formed when lords of kendras (1, 4, 7, 10) and trikonas (1, 5, 9) combine either by conjunction, aspect, or exchange. This blends angular action with trine fortune and typically produces status, authority, and material success.',
  },
  {
    question: 'Is Guru Chandal Yoga always negative?',
    answer:
      'Guru Chandal Yoga (Jupiter + Rahu) has a mixed reputation. Traditional texts consider it obstructive for dharma and guidance, but many modern practitioners note that it also drives unconventional wisdom and non-traditional success. Severity depends on the houses involved and supporting yogas.',
  },
  {
    question: 'What is Neecha Bhanga Raj Yoga?',
    answer:
      "Neecha Bhanga Raj Yoga is a 'cancellation of debilitation' that turns a weakened planet into a source of rising fortune. Here it counts when the ruler of the sign where the planet is debilitated stands in a kendra from the ascendant or the Moon. Tradition reads it as an early weakness that becomes a skill.",
  },
];

const YOGA_FAQS_HI: Array<{ question: string; answer: string }> = [
  {
    question: 'यह कैलकुलेटर कौन से योग जांचता है?',
    answer:
      'यह कैलकुलेटर राजयोग (केंद्र त्रिकोण, गजकेसरी, अधि, पंच महापुरुष, बुधादित्य, लक्ष्मी, धन, विपरीत, नीच भंग), चुनौतीपूर्ण योग (गुरु चांडाल, अंगारक), और परिवर्तन योग (महा परिवर्तन, खल परिवर्तन, दैन्य परिवर्तन) जांचता है।',
  },
  {
    question: 'गुरु चांडाल योग क्या है?',
    answer:
      'गुरु चांडाल योग तब बनता है जब गुरु राहु या केतु के साथ युति में होता है। यह विश्वासों में भ्रम और गुरुओं से चुनौतियां दे सकता है, लेकिन सही दिशा में अद्वितीय आध्यात्मिक अंतर्दृष्टि भी दे सकता है।',
  },
  {
    question: 'अंगारक योग क्या है?',
    answer:
      'अंगारक योग तब बनता है जब मंगल राहु या केतु के साथ युति में होता है। परंपरा इसे जल्दी गुस्सा और जल्दबाज़ी के निर्णयों का, और दबाव में साहस का संकेत मानती है।',
  },
  {
    question: 'परिवर्तन योग क्या है?',
    answer:
      'परिवर्तन योग तब होता है जब दो ग्रह राशियों का आदान-प्रदान करते हैं। महा परिवर्तन दो अच्छे भावों को जोड़ता है और दोनों की मदद करता है। खल परिवर्तन में तीसरा भाव होता है और फल मिश्रित रहते हैं। दैन्य परिवर्तन में छठा, आठवाँ या बारहवाँ भाव होता है और धैर्य चाहिए।',
  },
  {
    question: 'क्या चुनौतीपूर्ण योगों का उपाय हो सकता है?',
    answer:
      'हां, गुरु चांडाल और अंगारक जैसे चुनौतीपूर्ण योगों को पूजा, मंत्र, दान और जीवनशैली समायोजन जैसे विशिष्ट उपायों से कम किया जा सकता है। कैलकुलेटर प्रत्येक योग के लिए विशिष्ट उपाय प्रदान करता है।',
  },
  {
    question: 'वैदिक ज्योतिष में योग क्या है?',
    answer:
      'वैदिक ज्योतिष में योग जन्म कुंडली में ग्रहों का विशेष संयोजन है जो स्पष्ट फल देता है। शास्त्रों में सैकड़ों योग मिलते हैं — कुछ धन, नेतृत्व और प्रसिद्धि देते हैं (राजयोग), जबकि कुछ चुनौतियाँ देते हैं (गुरु चांडाल, अंगारक)।',
  },
  {
    question: 'राजयोग कैसे बनता है?',
    answer:
      'राजयोग तब बनता है जब केंद्र (1, 4, 7, 10) और त्रिकोण (1, 5, 9) के स्वामी युति, दृष्टि या परिवर्तन से जुड़ते हैं। यह केंद्रीय कर्म और त्रिकोणीय भाग्य को मिलाकर सामान्यतः सम्मान, अधिकार और सफलता देता है।',
  },
  {
    question: 'क्या गुरु चांडाल योग हमेशा नकारात्मक होता है?',
    answer:
      'गुरु चांडाल योग (गुरु + राहु) की छवि मिश्रित है। पारंपरिक शास्त्र इसे धर्म और मार्गदर्शन के लिए बाधक मानते हैं, लेकिन कई आधुनिक ज्योतिषी देखते हैं कि यह अपरंपरागत बुद्धि और सफलता भी देता है। प्रभाव भाव और सहायक योगों पर निर्भर करता है।',
  },
  {
    question: 'नीच भंग राजयोग क्या है?',
    answer:
      'नीच भंग राजयोग नीच ग्रह के दोष को रद्द कर उसे उदय का स्रोत बना देता है। यहाँ यह तब गिना जाता है जब नीच ग्रह की राशि का स्वामी लग्न या चंद्र से केंद्र में हो। परंपरा इसे शुरुआती कमज़ोरी का कौशल बनना मानती है।',
  },
];

type Props = { params: Promise<{ locale: string }>; };
export const revalidate = 3600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === 'hi'
    ? 'कुंडली में योग — मुफ्त वैदिक योग कैलकुलेटर | VastuCart'
    : 'Yoga in Kundli — Free Vedic Yoga Calculator | VastuCart';
  const description = locale === 'hi'
    ? 'जन्म तिथि से कुंडली के सभी योगों की मुफ्त जांच। राज योग, गज केसरी, पंच महापुरुष, नीच भंग राज योग, गुरु चांडाल और अन्य शास्त्रीय योग शक्ति विश्लेषण सहित।'
    : 'Check all yogas in your kundli free by date of birth. Raj yoga, Gaja Kesari, Panch Mahapurush, Neecha Bhanga, Guru Chandal and more with strength analysis.';

  return {
    title: { absolute: title },
    description,
    keywords: locale === 'hi'
      ? ['कुंडली में योग', 'राज योग', 'गज केसरी योग', 'पंच महापुरुष योग', 'नीच भंग राज योग', 'गुरु चांडाल योग', 'योग कैलकुलेटर']
      : ['yoga in kundli', 'vedic yoga calculator', 'raj yoga check', 'gaja kesari yoga', 'panch mahapurush yoga', 'neecha bhanga raj yoga', 'all yogas in my kundli free'],
    alternates: {
      canonical: locale === 'hi' ? '/hi/tools/yoga-calculator' : '/tools/yoga-calculator',
      languages: { en: '/tools/yoga-calculator', hi: '/hi/tools/yoga-calculator', 'x-default': '/tools/yoga-calculator' },
    },
    openGraph: {
      title, description, type: 'website',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      url: locale === 'hi' ? 'https://www.vastucart.in/hi/tools/yoga-calculator' : 'https://www.vastucart.in/tools/yoga-calculator',
      siteName: 'VastuCart',
      images: [{ url: 'https://www.vastucart.in/images/blog/parivartan-yoga/hero.webp', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['https://www.vastucart.in/images/blog/parivartan-yoga/hero.webp'] },
  };
}

export default async function YogaCalculatorPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale === 'hi' ? 'hi' : 'en';
  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const faqs = isHi ? YOGA_FAQS_HI : YOGA_FAQS_EN;
  const title = isHi ? 'कुंडली में योग — मुफ्त वैदिक योग कैलकुलेटर | VastuCart' : 'Yoga in Kundli — Free Vedic Yoga Calculator | VastuCart';
  const description = isHi
    ? 'जन्म तिथि से कुंडली के सभी योगों की मुफ्त जांच। राज योग, गज केसरी, पंच महापुरुष, नीच भंग राज योग, गुरु चांडाल और अन्य शास्त्रीय योग शक्ति विश्लेषण सहित।'
    : 'Check all yogas in your kundli free by date of birth. Raj yoga, Gaja Kesari, Panch Mahapurush, Neecha Bhanga, Guru Chandal and more with strength analysis.';
  const toolUrl = isHi ? 'https://www.vastucart.in/hi/tools/yoga-calculator' : 'https://www.vastucart.in/tools/yoga-calculator';

  return (
    <div className="b1-stage">
      <ToolPageEntityGraph locale={locale} toolSlug="yoga-calculator" toolName={title} toolDescription={description} categoryName={isHi ? 'वैदिक ज्योतिष' : 'Vedic Astrology'} categorySlug="astrology" faqs={faqs} heroImageUrl="https://www.vastucart.in/images/blog/parivartan-yoga/hero.webp" />
      <section className="b1-hero b1-hero--slate">
        <img className="b1-hero-bg b1-hero-bg--wide" src="/images/dynamic/tools/yoga-calculator/hero-wide.webp" alt="" aria-hidden="true" />
        <div className="b1-hero-scrim b1-hero-scrim--wide" aria-hidden="true" />
        <div className="ts-wrap b1-hero-in"><div className="b1-hero-copy">
          <nav className="vc-crumb" aria-label={isHi ? 'नेविगेशन पथ' : 'Breadcrumb'}>
            <Link href="/">{isHi ? 'होम' : 'Home'}</Link><span aria-hidden="true">/</span>
            <Link href="/tools">{isHi ? 'टूल्स' : 'Tools'}</Link><span aria-hidden="true">/</span>
            <Link href={toolCategoryPath('astrology')}>{isHi ? 'ज्योतिष' : 'Astrology'}</Link><span aria-hidden="true">/</span>
            <span>{isHi ? 'सभी योग' : 'All Yogas'}</span>
          </nav>
          <p className="b1-eye">{isHi ? 'संपूर्ण कुंडली योग परीक्षण' : 'Raj · Challenging · Exchange'}</p>
          <h1 className="b1-h1">{isHi ? 'वैदिक योग कैलकुलेटर' : 'All Yogas Calculator'}</h1>
          <p className="b1-sub">{isHi ? 'राजयोग, गजकेसरी, पंच महापुरुष, धन, विपरीत, नीच भंग, गुरु चांडाल, अंगारक और तीनों परिवर्तन योग एक साथ — शक्ति व उपाय सहित।' : 'Scan your entire birth chart for Raj Yogas, Challenging Yogas (Guru Chandal, Angarak), and Parivartan Exchange Yogas with active dasha windows & remedies.'}</p>
        </div></div>
      </section>

      <div className="vc-trust-strip" role="list"><div className="ts-wrap"><div className="vc-trust-row">
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2" /></svg><span>{isHi ? '14+ शास्त्रीय योग' : '14+ classical yogas'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" /><path d="m9.5 12 1.8 1.8 3.5-3.8" /></svg><span>{isHi ? 'शक्ति व सक्रिय समय' : 'Strength & timing'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20c0-6-3-10 0-15 3 5 0 9 0 15Z" /></svg><span>{isHi ? 'चुनौतीपूर्ण योग उपाय' : 'Mitigation remedies'}</span></span>
        <span className="vc-trust-item" role="listitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="10" rx="2.2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span>{isHi ? 'निशुल्क व निजी' : 'Private on this device'}</span></span>
      </div></div></div>

      <section className="b1-form-wrap"><div className="ts-wrap">
        <BirthAstroForm locale={locale} slug="yoga-calculator" imageSrc="/images/dynamic/tools/yoga-calculator/hero-wide.webp" eyebrow={isHi ? '01 · सटीक जन्म विवरण दर्ज करें' : '01 · Enter Birth Date, Time & Place'} ctaLabel={isHi ? 'सभी योग जाँचें →' : 'Check All My Yogas →'} busyLabel={isHi ? 'सभी योग खोजे जा रहे हैं…' : 'Scanning chart yogas…'} privacyNote={isHi ? 'आपका जन्म विवरण केवल इसी ब्राउज़र टैब में रहता है।' : 'Birth details stay strictly private in this browser tab.'} />
      </div></section>

      <section className="b1-band"><div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2>{isHi ? 'तीन मुख्य योग समूह' : 'Three Classical Yoga Categories'}</h2><span className="ln r" /></div>
        <div className="b1-3col">
          <article className="b1-lux b1-lux--emerald" style={{ padding: 22 }}>
            <p className="b1-lux-eye">{isHi ? 'शुभ योग' : 'Beneficial'}</p>
            <h3 className="b1-lux-title" style={{ fontSize: 20 }}>{isHi ? 'राजयोग व धन योग' : 'Raj & Dhana Yogas'}</h3>
            <p className="b1-lux-text">{isHi ? 'केंद्र-त्रिकोण, गजकेसरी, अधि, पंच महापुरुष, बुधादित्य, लक्ष्मी, धन, विपरीत व नीच भंग राजयोग।' : 'Kendra–Trikona, Gaja Kesari, Adhi, Panch Mahapurusha, Budhaditya, Lakshmi, Dhana, Viparita & Neecha Bhanga.'}</p>
          </article>
          <article className="b1-lux b1-lux--rose" style={{ padding: 22 }}>
            <p className="b1-lux-eye">{isHi ? 'चुनौतीपूर्ण' : 'Challenging'}</p>
            <h3 className="b1-lux-title" style={{ fontSize: 20 }}>{isHi ? 'गुरु चांडाल व अंगारक' : 'Guru Chandal & Angarak'}</h3>
            <p className="b1-lux-text">{isHi ? 'गुरु/मंगल के साथ राहु-केतु युति का शांत विश्लेषण और व्यावहारिक शमन उपाय।' : 'Calm assessment of Jupiter or Mars conjunct Rahu/Ketu, paired with classical balancing remedies.'}</p>
          </article>
          <article className="b1-lux b1-lux--slate" style={{ padding: 22 }}>
            <p className="b1-lux-eye">{isHi ? 'परिवर्तन' : 'Exchange'}</p>
            <h3 className="b1-lux-title" style={{ fontSize: 20 }}>{isHi ? 'महा, खल व दैन्य परिवर्तन' : 'Parivartan Exchanges'}</h3>
            <p className="b1-lux-text">{isHi ? 'दो ग्रह जब एक-दूसरे की राशि में बैठें — उनके भाव अनुसार शुभ, मिश्रित व धैर्यकारी परिणाम।' : 'Mutual sign exchanges categorized into Maha (benefic), Khala (3rd-house), and Dainya (dusthana).'}</p>
          </article>
        </div>
      </div></section>

      <section className="b1-band"><div className="b1-in"><ToolTakeaway slug="yoga-calculator" locale={locale} /></div></section>
      <HowWeCalculate heading={isHi ? 'हम गणना कैसे करते हैं' : 'How we calculate'} subtitle={isHi ? 'सटीक ग्रह स्थिति, दृष्टि, राशि परिवर्तन, उच्च/नीच अवस्था व आगामी दशा से सभी 14+ योग एक ही चार्ट से पढ़े जाते हैं।' : 'Checks mutual conjunction, classical Parashari aspects, sign exchanges, dignity, combustion, and next 30-year dashas.'} steps={[{ number: '1', title: isHi ? 'संपूर्ण ग्रह गणना' : 'Full chart engine', description: isHi ? 'लाहिड़ी अयनांश पर सभी 9 ग्रह व 12 भाव।' : 'Positions all 9 grahas across 12 whole-sign houses.' }, { number: '2', title: isHi ? 'तीन वर्गों में जाँच' : '3-category audit', description: isHi ? 'राज, चुनौतीपूर्ण और परिवर्तन योग अलग-अलग।' : 'Separates beneficial, challenging & exchange yogas cleanly.' }, { number: '3', title: isHi ? 'समय और उपाय' : 'Timing & remedies', description: isHi ? 'सक्रिय दशा अवधि और पारंपरिक उपाय साथ।' : 'Shows next active period and remedies where applicable.' }]} considersHeading={isHi ? 'यह विधि क्या देखती है' : 'What this method considers'} considers={isHi ? ['9+ शुभ राजयोग व धन योग', 'गुरु चांडाल व अंगारक योग शमन उपाय', 'महा, खल व दैन्य परिवर्तन योग'] : ['Raj, Gaja Kesari, Panch Mahapurusha & Neecha Bhanga', 'Guru Chandal & Angarak with classical remedies', 'Maha, Khala & Dainya Parivartan exchanges']} limitationsLabel={isHi ? 'विधि की सीमाएँ' : 'Method limitations'} limitationsText={isHi ? 'यह शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। किसी भी एक योग को संपूर्ण जीवन का अंतिम निर्णय न मानें।' : 'For educational and informational purposes only — no single yoga acts in isolation from the whole birth chart.'} samplePlate="14+ YOGAS" sampleTiles={[{ ch: 'R', val: 9 }, { ch: 'C', val: 2 }, { ch: 'P', val: 3 }]} sampleCoreNumber="14" />
      <FAQSection variant="heritage" eyebrow={isHi ? 'सहायता और मार्गदर्शन' : 'Help & Guidance'} title={isHi ? 'आपके प्रश्नों के स्पष्ट उत्तर' : 'Questions, clearly answered'} intro={isHi ? 'राजयोग, गुरु चांडाल, अंगारक, परिवर्तन योग और उपायों से जुड़े प्रश्न।' : 'Common questions about Raj, Guru Chandal, Angarak & Parivartan Yogas.'} faqs={faqs} helpCard={{ title: isHi ? 'केवल राजयोग देखना चाहते हैं?' : 'Focus on Raj Yogas only?', description: isHi ? 'अपनी कुंडली के प्रमुख राजयोग और योगकारक ग्रह की गहन जाँच करें।' : 'Inspect only status, wealth & Panch Mahapurusha yogas with strength filters.', ctaLabel: isHi ? 'राजयोग कैलकुलेटर खोलें' : 'Open Raj Yoga Tool', ctaHref: isHi ? '/hi/tools/raj-yoga' : '/tools/raj-yoga' }} />
      <ShareToolOrResult mode="tool" heading={isHi ? 'यह टूल साझा करें' : 'Share this tool'} subtitle={isHi ? 'यह निशुल्क वैदिक योग कैलकुलेटर परिवार व मित्रों के साथ साझा करें ताकि वे राजयोग, गुरु चांडाल, अंगारक और परिवर्तन योग शक्ति विश्लेषण सहित निशुल्क जाँच सकें। किसी साइन-अप की आवश्यकता नहीं।' : 'Share this free Vedic Yoga calculator with family and friends so they can scan their birth chart for Raj, Challenging, and Parivartan exchange yogas with strength ratings and dasha timing—no sign-up required.'} cardEyebrow="VastuCart" cardTitle={isHi ? 'सभी योग कैलकुलेटर' : 'All Yogas Calculator'} cardSub={isHi ? 'राज, चुनौतीपूर्ण व परिवर्तन योग' : '14+ Classical Yogas'} cardImageSrc="/images/dynamic/tools/yoga-calculator/hero-wide.webp" shareUrl={toolUrl} shareText={isHi ? 'अपनी कुंडली के सभी योग निशुल्क जाँचें:' : 'Scan all Raj, Challenging & Exchange yogas in your kundli free:'} labels={{ copy: isHi ? 'लिंक कॉपी' : 'Copy link', copied: isHi ? 'कॉपी हो गया' : 'Copied', whatsapp: 'WhatsApp', facebook: 'Facebook', pinterest: 'Pinterest', email: isHi ? 'ईमेल' : 'Email', nativeShare: isHi ? 'शेयर' : 'Share' }} />
      <ContinueExploration heading={isHi ? 'अपनी खोज जारी रखें' : 'Explore Further'} subtitle={isHi ? 'राजयोग, जन्म कुंडली, महादशा और काल सर्प दोष।' : 'Explore Raj Yoga, Kundli, Mahadasha & Kaal Sarp Dosha.'} variant="four-up" items={[{ id: 'raj-yoga', name: isHi ? 'राजयोग कैलकुलेटर' : 'Raj Yoga Calculator', description: isHi ? 'केवल शुभ राजयोग विश्लेषण।' : 'Dedicated Raj Yoga scan.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/raj-yoga' : '/tools/raj-yoga', imageSrc: '/images/dynamic/tools/raj-yoga/hero.webp' }, { id: 'kundli', name: isHi ? 'जन्म कुंडली' : 'Free Janam Kundli', description: isHi ? 'पूर्ण वैदिक चार्ट।' : 'D-1, D-9, D-10 & dashas.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kundli' : '/tools/kundli', imageSrc: '/images/dynamic/tools/kundali/hero.webp' }, { id: 'mahadasha', name: isHi ? 'महादशा कैलकुलेटर' : 'Mahadasha Calculator', description: isHi ? '120-वर्षीय ग्रह दशा।' : 'When yogas activate.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/mahadasha' : '/tools/mahadasha', imageSrc: '/images/dynamic/tools/mahadasha/hero.webp' }, { id: 'kalsarp-dosha', name: isHi ? 'काल सर्प दोष' : 'Kaal Sarp Dosha', description: isHi ? 'अंश-सटीक राहु-केतु जाँच।' : 'Degree-exact axis check.', categoryLabel: isHi ? 'श्रेणी: ज्योतिष' : 'Category: Astrology', inputLabel: isHi ? 'इनपुट: जन्म विवरण' : 'Input: Birth Details', href: isHi ? '/hi/tools/kalsarp-dosha' : '/tools/kalsarp-dosha', imageSrc: '/images/dynamic/tools/kaal-sarp-dosha/hero.webp' }]} exploreCta={isHi ? 'टूल खोलें' : 'Explore tool'} allToolsLabel={isHi ? 'सभी टूल्स देखें' : 'Explore all tools'} allToolsHref={isHi ? '/hi/tools' : '/tools'} />
      <LegalDisclaimerBanner imageSrc="/images/dynamic/reusable/art/legal-scales.webp" heading={isHi ? 'इस गणना के बारे में एक नोट' : 'A Note on This Reading'} body={isHi ? 'यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।' : 'For educational and informational purposes only.'} linkLabel={isHi ? 'हमारा पूर्ण अस्वीकरण पढ़ें' : 'Read our full disclaimer'} linkHref={isHi ? '/hi/terms' : '/terms'} />
    </div>
  );
}
