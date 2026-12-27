import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import YogaCalculator from './calculator';
import { ToolPageEntityGraph } from '@/components/seo/entity-graph';
import { ToolTakeaway } from '@/components/tools/tool-takeaway';
import { FAQSection } from '@/components/tools/faq-section';

// Yoga calculator keeps its FAQ list co-located with the page. The JSON-LD graph
// and the visible list below both read it; ./calculator.tsx shows none.
const YOGA_FAQS_EN: Array<{ question: string; answer: string }> = [
  {
    question: 'What yogas does this calculator check?',
    answer:
      'This calculator checks Raj Yogas (Gaja Kesari, Panch Mahapurusha, Budhaditya, Lakshmi, Dhana, Viparita, Neech Bhang), Challenging Yogas (Guru Chandal, Angarak), and Exchange Yogas (Maha Parivartan, Khala Parivartan, Dainya Parivartan).',
  },
  {
    question: 'What is Guru Chandal Yoga?',
    answer:
      'Guru Chandal Yoga forms when Jupiter is conjunct with Rahu or Ketu. It can cause confusion in beliefs and challenges with teachers, but can also give unique spiritual insights when channeled properly.',
  },
  {
    question: 'What is Angarak Yoga?',
    answer:
      'Angarak Yoga forms when Mars is conjunct with Rahu or Ketu. It can cause aggression, accidents, and impulsive decisions, but also gives courage and ability to overcome enemies.',
  },
  {
    question: 'What is Parivartan Yoga?',
    answer:
      'Parivartan Yoga occurs when two planets exchange signs (each planet is in the other\'s sign). Maha Parivartan between Kendra/Trikona lords is highly auspicious, while Dainya Parivartan involving dusthana houses is challenging.',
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
      "Neecha Bhanga Raj Yoga is a 'cancellation of debilitation' that turns a weakened planet into a source of rising fortune. The native often experiences hardship early in life and then rises significantly — the classic rags-to-riches chart signature.",
  },
];

const YOGA_FAQS_HI: Array<{ question: string; answer: string }> = [
  {
    question: 'यह कैलकुलेटर कौन से योग जांचता है?',
    answer:
      'यह कैलकुलेटर राजयोग (गजकेसरी, पंच महापुरुष, बुधादित्य, लक्ष्मी, धन, विपरीत, नीच भंग), चुनौतीपूर्ण योग (गुरु चांडाल, अंगारक), और परिवर्तन योग (महा परिवर्तन, खल परिवर्तन, दैन्य परिवर्तन) जांचता है।',
  },
  {
    question: 'गुरु चांडाल योग क्या है?',
    answer:
      'गुरु चांडाल योग तब बनता है जब गुरु राहु या केतु के साथ युति में होता है। यह विश्वासों में भ्रम और गुरुओं से चुनौतियां दे सकता है, लेकिन सही दिशा में अद्वितीय आध्यात्मिक अंतर्दृष्टि भी दे सकता है।',
  },
  {
    question: 'अंगारक योग क्या है?',
    answer:
      'अंगारक योग तब बनता है जब मंगल राहु या केतु के साथ युति में होता है। यह आक्रामकता, दुर्घटनाएं और आवेगी निर्णय दे सकता है, लेकिन साहस और शत्रुओं पर विजय की क्षमता भी देता है।',
  },
  {
    question: 'परिवर्तन योग क्या है?',
    answer:
      'परिवर्तन योग तब होता है जब दो ग्रह राशियों का आदान-प्रदान करते हैं। केंद्र/त्रिकोण स्वामियों के बीच महा परिवर्तन अत्यंत शुभ है, जबकि दुस्थान भावों का दैन्य परिवर्तन चुनौतीपूर्ण है।',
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
      'नीच भंग राजयोग नीच ग्रह के दोष को रद्द कर उसे उदय का स्रोत बना देता है। जातक जीवन की शुरुआत में कठिनाई झेलता है और बाद में उच्च स्थान प्राप्त करता है — शास्त्रीय साधारण-से-असाधारण कुंडली का संकेत।',
  },
];

type Props = {
  params: Promise<{ locale: string }>;
};

// ISR: tool pages are deterministic shells — calculations run client-side
// and inputs aren't part of the URL, so the rendered HTML is stable.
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
    openGraph: {
      title,
      description,
      type: 'website',
    },
    alternates: {
      canonical: locale === 'en' ? '/tools/yoga-calculator' : `/${locale}/tools/yoga-calculator`,
      languages: {
        en: '/tools/yoga-calculator',
        hi: '/hi/tools/yoga-calculator',
        'x-default': '/tools/yoga-calculator',
      },
    },
  };
}

export default async function YogaCalculatorPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const title = locale === 'hi'
    ? 'योग कैलकुलेटर - सभी योग जांचें | राजयोग, गुरु चांडाल, अंगारक, परिवर्तन'
    : 'Yoga Calculator - Check All Yogas | Raj Yoga, Guru Chandal, Angarak, Parivartan';

  const description = locale === 'hi'
    ? 'मुफ्त योग कैलकुलेटर से अपनी कुंडली में सभी योग जांचें। राजयोग, गजकेसरी, गुरु चांडाल, अंगारक, परिवर्तन योग और अधिक।'
    : 'Check all yogas in your birth chart with our free Yoga Calculator. Raj Yoga, Gaja Kesari, Guru Chandal, Angarak, Parivartan Yoga and more.';

  const faqs = locale === 'hi' ? YOGA_FAQS_HI : YOGA_FAQS_EN;

  return (
    <>
      <ToolPageEntityGraph
        locale={locale}
        toolSlug="yoga-calculator"
        toolName={title}
        toolDescription={description}
        categoryName={locale === 'hi' ? 'ज्योतिष' : 'Astrology'}
        categorySlug="astrology"
        faqs={faqs}
        heroImageUrl="https://www.vastucart.in/images/blog/yoga-calculator/hero.webp"
      />
      <div className="min-h-screen bg-cream-50 pattern-zodiac py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <YogaCalculator locale={locale as 'en' | 'hi'} />
          <ToolTakeaway slug="yoga-calculator" locale={locale as 'en' | 'hi'} />
          <div className="mt-8">
            <FAQSection
              faqs={faqs}
              title={locale === 'en' ? 'Frequently Asked Questions' : 'अक्सर पूछे जाने वाले प्रश्न'}
            />
          </div>
        </div>
      </div>
    </>
  );
}
