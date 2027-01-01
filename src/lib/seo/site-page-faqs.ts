/**
 * Researched, genuine bilingual FAQs for VastuCart site pages & category hubs.
 * Every FAQ rendered visibly in <ToolFaqGuide> MUST match the FAQPage JSON-LD
 * emitted on that exact route — zero hidden spam, zero boilerplate duplication.
 */

import type { FaqItem } from '@/components/heritage';
import type { ToolCategory } from '@/config/tools';

type Locale = 'en' | 'hi';

export function getToolsIndexFaqs(locale: Locale): FaqItem[] {
  return locale === 'hi'
    ? [
        {
          question: 'वास्तुकार्ट पर कौन-से कैलकुलेटर सबसे पहले उपयोग करने चाहिए?',
          answer: 'शुरुआत के लिए जन्म कुंडली (लग्न, ग्रह, दशा और योग जानने हेतु), मूलांक या भाग्यांक (अंकशास्त्र के लिए), या रूम एडवाइज़र (घर के वास्तु संतुलन हेतु) सबसे उपयोगी प्रवेश बिंदु हैं।',
          linkLabel: 'जन्म कुंडली खोलें',
          linkHref: '/hi/tools/kundli',
        },
        {
          question: 'क्या मुझे परिणाम देखने के लिए खाता बनाना या ईमेल देना होगा?',
          answer: 'नहीं। सभी 33 सक्रिय कैलकुलेटर बिना लॉगिन, बिना मोबाइल ओटीपी और बिना ईमेल के तुरंत खुलते हैं। आपके जन्म विवरण, नाम और घर की दिशाएँ आपके ब्राउज़र टैब से बाहर नहीं भेजी जातीं।',
        },
        {
          question: 'ज्योतिष गणना में किस अयनांश का उपयोग होता है?',
          answer: 'वास्तुकार्ट सभी निरयण (वैदिक) गणनाओं में भारत के मानक लाहिड़ी (चित्रापक्ष) अयनांश का उपयोग करता है। यही मानक राष्ट्रीय पंचांग और अधिकांश पारंपरिक भारतीय ज्योतिष सॉफ्टवेयर में प्रचलित है।',
        },
        {
          question: 'यदि मेरे पास जन्म समय उपलब्ध नहीं है तो मैं कौन-से टूल्स देखूँ?',
          answer: 'बिना जन्म समय के आप सभी 15 अंकशास्त्र कैलकुलेटर (मूलांक, भाग्यांक, लो शू ग्रिड, नाम सुधार, वाहन/मोबाइल अंक) और वास्तु टूल्स (गृह संख्या व कक्ष सलाहकार) पूरी सटीकता से उपयोग कर सकते हैं।',
          linkLabel: 'अंकशास्त्र टूल्स देखें',
          linkHref: '/hi/tools/category/numerology',
        },
        {
          question: 'क्या परिणामों के साथ गणना के कारण और उपाय भी मिलते हैं?',
          answer: 'हाँ। हम केवल परिणाम नहीं दिखाते — हर टूल में संबंधित ग्रह, भाव, अंक योग और दोष-भंग नियम स्पष्ट रूप से दिखाए जाते हैं, और पहले सरल व निशुल्क उपाय सुझाए जाते हैं।',
        },
        {
          question: 'क्या मैं बिना जन्म विवरण साझा किए किसी परिणाम को प्रिंट या शेयर कर सकता हूँ?',
          answer: 'हाँ। हर टूल पेज पर स्वच्छ प्रिंट विकल्प और निजी शेयर बटन दिया गया है जो केवल सार्वजनिक टूल लिंक कॉपी करता है — आपका नाम, जन्म तिथि या समय कभी साझा नहीं होता।',
        },
      ]
    : [
        {
          question: 'Which VastuCart calculator should I start with?',
          answer: 'For astrology, start with the free Janam Kundli calculator (lagna, planets, dashas, and yogas). Without a birth time, Life Path Number and Lo Shu Grid are the strongest numerology entry points, and Room Advisor covers home Vastu.',
          linkLabel: 'Open Free Kundli',
          linkHref: '/tools/kundli',
        },
        {
          question: 'Do I need an account, phone OTP, or email to see results?',
          answer: 'No. Every calculator runs immediately without sign-up, paywalls, or email capture. Birth dates, names, phone digits, and room plans remain locally inside your browser tab.',
        },
        {
          question: 'Which ayanamsa do the Vedic astrology calculators use?',
          answer: 'All astrology calculators use the Lahiri (Chitrapaksha) ayanamsa. The Government of India’s Rashtriya Panchang uses it too, so results can be compared with most Indian panchangs.',
        },
        {
          question: 'Which tools work accurately if I do not know my birth time?',
          answer: 'All 15 numerology calculators (Life Path, Destiny, Lo Shu Grid, Chaldean Name, Business Name, Lucky Vehicle/Mobile Number) and both Vastu calculators (House Number and Room Advisor) require zero birth time.',
          linkLabel: 'Browse Numerology Tools',
          linkHref: '/tools/category/numerology',
        },
        {
          question: 'Do the results explain the underlying formulas and cancellation rules?',
          answer: 'Yes. Every result shows the planet positions, house lords or digits it was made from. Dosha checks also show the cancellation rules that apply, so you see both sides.',
        },
        {
          question: 'Can I download, print, or share a reading without exposing my birth details?',
          answer: 'Yes. Every tool page provides a clean print-friendly view and privacy-safe Share button that copies only the public calculator URL—never your name, birth date, birth time, or coordinates.',
        },
      ];
}

/** Questions these pages have answered since they were published. They stay, with their facts checked. */
const KEPT: Record<ToolCategory, Record<Locale, FaqItem[]>> = {
  astrology: {
    en: [
      { question: 'What does the Kundli (birth chart) actually show?', answer: 'The Kundli shows the sky as it appeared from your place of birth at the moment of birth: the sign rising on the eastern horizon (the lagna), the nine grahas in the twelve houses, and the nakshatra and pada of the Moon. From this chart Jyotish reads character, relationships, career, timing and remedies.' },
      { question: 'How is the Mahadasha used?', answer: 'The Vimshottari Mahadasha is a 120-year cycle of nine planetary periods. The Moon’s nakshatra at birth decides where you start. Each period is divided into antardashas and smaller parts. A reader first sees what the chart promises, then uses the running period to judge when that theme is likely to come up.' },
      { question: 'Are Mangal Dosha and Sade Sati only marriage issues?', answer: 'No. Mangal Dosha is best known from marriage matching, but tradition also reads the same placement for temper and conflict. Sade Sati is Saturn’s passage of about seven and a half years over the three signs around the natal Moon, and it is read for work and family too.' },
      { question: 'Do the calculations use classical Indian methods?', answer: 'Yes. Planet positions are calculated from astronomy with the Lahiri ayanamsa. The rules for dashas, yogas and doshas follow the Parashari tradition, and a tool says so when it uses a later custom.' },
    ],
    hi: [
      { question: 'जन्म-कुंडली वास्तव में क्या दर्शाती है?', answer: 'कुंडली जन्म के क्षण पर जन्म स्थान से दिखने वाला आकाश दर्शाती है: पूर्वी क्षितिज पर उदित राशि (लग्न), बारह भावों में नौ ग्रह, और चंद्र का नक्षत्र तथा पाद। इसी से ज्योतिष स्वभाव, संबंध, व्यवसाय, समय और उपाय पढ़ता है।' },
      { question: 'महादशा का उपयोग कैसे किया जाता है?', answer: 'विंशोत्तरी महादशा नौ ग्रहों के कालखंडों का 120 वर्ष का चक्र है। जन्म के समय का चंद्र नक्षत्र तय करता है कि आरंभ कहाँ से होगा। हर कालखंड अंतर्दशाओं और छोटे भागों में बँटता है। पहले कुंडली की संभावना देखी जाती है, फिर चल रही दशा से उसका समय।' },
      { question: 'क्या मंगल दोष और साढ़े साती केवल विवाह के विषय हैं?', answer: 'नहीं। मंगल दोष विवाह मिलान के लिए प्रसिद्ध है, पर परंपरा इसी स्थिति से स्वभाव और मतभेद भी पढ़ती है। साढ़े साती जन्म चंद्र के आस-पास की तीन राशियों पर शनि का लगभग साढ़े सात वर्ष का गोचर है और इसे काम तथा परिवार के लिए भी देखा जाता है।' },
      { question: 'क्या गणनाएँ शास्त्रीय भारतीय पद्धति पर आधारित हैं?', answer: 'हाँ। ग्रहों की स्थिति खगोल गणना और लाहिरी अयनांश से निकाली जाती है। दशा, योग और दोष के नियम पाराशरी परंपरा के अनुसार हैं, और जहाँ कोई टूल बाद की प्रथा अपनाता है, वह यह बताता है।' },
    ],
  },
  numerology: {
    en: [
      { question: 'How is Vedic numerology different from Western numerology?', answer: 'Vedic numerology links each digit from 1 to 9 with one of the nine grahas and begins with the birth date (Mulank and Bhagyank). Chaldean and Pythagorean numerology give values to letters from two different tables and put more weight on the name. In India the birth numbers are usually read first and the name number supports them.' },
      { question: 'Which number matters more, Mulank or Bhagyank?', answer: 'Mulank comes from the birth day alone and describes natural habits. Bhagyank, which the West calls the Life Path, comes from the full date of birth and describes the longer direction of life. They are read together, and neither replaces the other.' },
      { question: 'Do I need a Lo Shu Grid as well as my root number?', answer: 'The Lo Shu Grid answers a different question. It shows which digits from 1 to 9 are present in your date of birth, which repeat and which are missing. It is read beside the root number. It does not predict events.' },
      { question: 'Are these calculators free?', answer: 'Yes. Every calculator on this page is free. You do not need an account, and there is no limit on how many times you use it.' },
    ],
    hi: [
      { question: 'वैदिक अंकशास्त्र और पश्चिमी अंकशास्त्र में क्या अंतर है?', answer: 'वैदिक अंकशास्त्र 1 से 9 तक हर अंक को नौ ग्रहों में से एक से जोड़ता है और जन्म तिथि (मूलांक और भाग्यांक) से शुरू करता है। काल्डियन और पाइथागोरियन प्रणालियाँ दो अलग तालिकाओं से अक्षरों को मान देती हैं और नाम पर अधिक ध्यान देती हैं। भारत में प्रायः जन्म के अंक पहले पढ़े जाते हैं और नामांक उनका साथ देता है।' },
      { question: 'मूलांक और भाग्यांक में कौन अधिक महत्वपूर्ण है?', answer: 'मूलांक केवल जन्म के दिन से बनता है और स्वभाव बताता है। भाग्यांक पूरी जन्म तिथि से बनता है और जीवन की लंबी दिशा बताता है। दोनों साथ पढ़े जाते हैं और कोई दूसरे का स्थान नहीं लेता।' },
      { question: 'क्या मूलांक के साथ लो शू ग्रिड भी देखना चाहिए?', answer: 'लो शू ग्रिड अलग प्रश्न का उत्तर देता है। वह दिखाता है कि जन्म तिथि में 1 से 9 तक कौन से अंक हैं, कौन से दोहराए गए हैं और कौन से नहीं हैं। इसे मूलांक के साथ पढ़ा जाता है। यह घटनाओं की भविष्यवाणी नहीं करता।' },
      { question: 'क्या ये कैलकुलेटर निःशुल्क हैं?', answer: 'हाँ। इस पेज का हर कैलकुलेटर निःशुल्क है। खाता बनाने की ज़रूरत नहीं और उपयोग की कोई सीमा नहीं।' },
    ],
  },
  vastu: {
    en: [
      { question: 'Do Vastu rules still apply in a modern apartment?', answer: 'They can be adapted. The old texts describe separate houses, but the main ideas, such as keeping the centre open, placing heavy things to the south and west, and keeping fire and water apart, can be used in a flat too. The Room Advisor works room by room for this reason.' },
      { question: 'Can a house number really affect the home?', answer: 'This is a belief of numerology and has no scientific proof. The number is reduced to a single digit, linked with a graha, and compared with the birth numbers of the people who live there. Safety, light, air and cost should come first when you choose a home.' },
      { question: 'What is the Brahmasthana and why does it matter?', answer: 'The Brahmasthana is the centre of the Vastu Purusha Mandala, the 8 × 8 or 9 × 9 grid used to plan a building. The tradition keeps it open and clear. Heavy furniture, columns and plumbing are placed elsewhere where possible.' },
    ],
    hi: [
      { question: 'क्या आधुनिक फ्लैट में भी वास्तु नियम लागू होते हैं?', answer: 'उन्हें फ्लैट के अनुसार ढाला जा सकता है। पुराने ग्रंथ स्वतंत्र घरों की बात करते हैं, पर मुख्य बातें फ्लैट में भी काम आती हैं: बीच का भाग खुला रखना, भारी वस्तुएँ दक्षिण और पश्चिम में रखना, अग्नि और जल को अलग रखना। इसीलिए रूम एडवाइज़र एक-एक कमरे पर काम करता है।' },
      { question: 'क्या घर का नंबर घर को प्रभावित कर सकता है?', answer: 'यह अंकशास्त्र की मान्यता है और इसका वैज्ञानिक प्रमाण नहीं है। नंबर को एक अंक तक घटाकर उसके ग्रह से जोड़ा जाता है और घर में रहने वालों के जन्म अंकों से मिलाया जाता है। घर चुनते समय सुरक्षा, रोशनी, हवा और खर्च पहले देखें।' },
      { question: 'ब्रह्मस्थान क्या है और यह क्यों महत्वपूर्ण है?', answer: 'ब्रह्मस्थान वास्तु पुरुष मंडल का केंद्र है, यानी भवन की योजना में काम आने वाले 8 × 8 या 9 × 9 खानों के चित्र का बीच का भाग। परंपरा इसे खुला और साफ़ रखती है। भारी फर्नीचर, खंभे और पानी की पाइपें जहाँ हो सके दूसरी जगह रखी जाती हैं।' },
    ],
  },
  muhurat: {
    en: [
      { question: 'What is the difference between a muhurat and a shubh tithi?', answer: 'A shubh tithi is a good lunar day, and the tithi is only one of the five parts of the panchang. A full muhurat looks at all five: tithi, weekday, nakshatra, yoga and karana. So a good tithi alone does not give a good muhurat.' },
      { question: 'Are Rahu Kaal and Yamaganda the same thing?', answer: 'No. Both are parts of the day that tradition avoids for new work, but they fall at different times. Each is one eighth of the time between sunrise and sunset, about 90 minutes, and its place depends on the weekday. Gulika Kaal is a third such period.' },
      { question: 'Can I pick any date my panchang app marks as auspicious?', answer: 'Look at what the app checked. Many lists look at the tithi alone. For a marriage, a housewarming or a new business, families usually check all five parts of the panchang and ask their own priest before fixing the date.' },
    ],
    hi: [
      { question: 'मुहूर्त और शुभ तिथि में क्या अंतर है?', answer: 'शुभ तिथि एक अच्छा चंद्र दिन है, और तिथि पंचांग के पाँच अंगों में से केवल एक है। पूरा मुहूर्त पाँचों को देखता है: तिथि, वार, नक्षत्र, योग और करण। इसलिए केवल अच्छी तिथि से अच्छा मुहूर्त नहीं बनता।' },
      { question: 'क्या राहु काल और यमगंड एक ही हैं?', answer: 'नहीं। परंपरा नए काम के लिए दोनों से बचती है, पर इनका समय अलग होता है। हर एक सूर्योदय से सूर्यास्त के समय का आठवाँ भाग है, यानी लगभग 90 मिनट, और उसका स्थान वार पर निर्भर है। गुलिक काल ऐसा तीसरा समय है।' },
      { question: 'क्या पंचांग ऐप जिस दिन को शुभ बताए, वही चुन लें?', answer: 'पहले देखें कि ऐप ने क्या जाँचा है। कई सूचियाँ केवल तिथि देखती हैं। विवाह, गृह प्रवेश या नए व्यवसाय के लिए परिवार प्रायः पंचांग के पाँचों अंग देखते हैं और तारीख तय करने से पहले अपने पंडित जी से पूछते हैं।' },
    ],
  },
};

export const getCategoryFaqs = (category: ToolCategory, locale: Locale): FaqItem[] => [...newFaqs(category, locale), ...KEPT[category][locale]];

function newFaqs(category: ToolCategory, locale: Locale): FaqItem[] {
  const isHi = locale === 'hi';
  if (category === 'astrology') {
    return isHi
      ? [
          {
            question: 'वैदिक और पाश्चात्य ज्योतिष में क्या मुख्य अंतर है?',
            answer: 'वैदिक ज्योतिष निरयण (तारकीय) राशि चक्र और लाहिड़ी अयनांश का उपयोग करता है, जबकि पाश्चात्य ज्योतिष सायन (ऋतु आधारित) चक्र मानता है। दोनों में लगभग 24 अंश का अंतर होने से आपकी चंद्र राशि या लग्न बदल सकता है।',
          },
          {
            question: 'कुंडली गणना में जन्म समय कितना महत्वपूर्ण है?',
            answer: 'लग्न हर लगभग दो घंटे में बदलता है और नवमांश (D-9) या दशा सीमाएँ मिनटों के अंतर से प्रभावित हो सकती हैं। इसलिए जन्म प्रमाणपत्र या अस्पताल के रिकॉर्ड का समय सबसे उपयुक्त होता है।',
          },
          {
            question: 'क्या मांगलिक, कालसर्प या साढ़े साती का मतलब हमेशा परेशानी है?',
            answer: 'नहीं। शास्त्रीय ग्रंथों में अनेक दोष-भंग (Cancellation) नियम बताए गए हैं। हमारे सभी दोष टूल्स केवल लेबल नहीं लगाते, बल्कि सकारात्मक योग और व्यावहारिक संतुलन उपाय भी साथ दिखाते हैं।',
          },
          {
            question: 'क्या मैं अपने शहर की सटीक अक्षांश-देशांतर के साथ गणना कर सकता हूँ?',
            answer: 'हाँ। प्रत्येक जन्म-कुंडली आधारित टूल में शहर खोजने के साथ मैनुअल अक्षांश, देशांतर और टाइम ज़ोन (IST/UTC आदि) बदलने का विकल्प भी उपलब्ध है।',
          },
        ]
      : [
          {
            question: 'Why does my Vedic sign differ from my Western horoscope sign?',
            answer: 'Vedic Jyotish uses the sidereal zodiac adjusted by Lahiri ayanamsa (~24° behind the Western tropical zodiac). Because of that offset, your Vedic Moon sign, Sun sign, or Ascendant often shifts back one sign.',
          },
          {
            question: 'How accurate does my birth time need to be for Lagna and Dashas?',
            answer: 'The Ascendant (Lagna) shifts roughly every two hours, while divisional charts like Navamsa (D-9) and exact Vimshottari Dasha dates tighten within a few minutes. Always prefer hospital or birth-certificate records over rough estimates.',
          },
          {
            question: 'Do Manglik, Kaal Sarp, or Sade Sati checks include cancellation rules?',
            answer: 'The Manglik check shows every traditional condition that cancels or softens it, and says which ones apply to you. The Kaal Sarp check shows whether Jupiter eases it. Sade Sati is a period of time, so it has no cancellation: the tool shows its dates and its three parts.',
          },
          {
            question: 'Can I calculate charts for births outside India?',
            answer: 'Yes. Every astrology calculator supports global cities and includes optional manual latitude, longitude, and timezone offset inputs for accurate sidereal ascendants worldwide.',
          },
        ];
  }
  if (category === 'numerology') {
    return isHi
      ? [
          {
            question: 'मूलांक (Driver) और भाग्यांक (Life Path / Conductor) में क्या अंतर है?',
            answer: 'मूलांक केवल जन्म दिन की संख्या (जैसे 14 → 1+4 = 5) से निकलता है और स्वभाव दिखाता है, जबकि भाग्यांक पूरी जन्म तिथि के अंकों का योग होता है जो जीवन की दीर्घ दिशा दर्शाता है।',
          },
          {
            question: 'क्या काल्डियन और पाइथागोरियन नाम अंकशास्त्र अलग परिणाम देते हैं?',
            answer: 'हाँ। काल्डियन प्रणाली अक्षरों के ध्वनि कंपन पर आधारित है और 9 को पवित्र मानकर मुख्य मान में छोड़ती है, जबकि पाइथागोरियन प्रणाली A=1 से Z=26 क्रम (1–9) का उपयोग करती है।',
          },
          {
            question: 'क्या नाम की स्पेलिंग बदलना हमेशा ज़रूरी है?',
            answer: 'नहीं। यदि आपका वर्तमान नाम जन्म तिथि से स्वाभाविक सामंजस्य रखता है तो परिवर्तन की आवश्यकता नहीं होती। नाम सुधार टूल केवल विकल्प दिखाता है ताकि आप सहजता से तुलना कर सकें।',
          },
          {
            question: 'क्या 11, 22 और 33 मास्टर नंबर्स को एकल अंक में घटाया जाता है?',
            answer: 'पारंपरिक रूप से मास्टर नंबर्स (11, 22, 33) को विशेष संकेत के रूप में अलग से दर्शाया जाता है, और साथ में उनके आधार अंक (2, 4, 6) की व्याख्या भी दी जाती है।',
          },
        ]
      : [
          {
            question: 'What is the difference between Life Path (Bhagyank) and Mulank?',
            answer: 'Life Path reduces your full birth date (day + month + year) to describe your overarching direction, while Mulank reduces only the calendar day (1–31) to reflect day-to-day temperament and instincts.',
          },
          {
            question: 'Why do Chaldean and Pythagorean name calculators give different numbers?',
            answer: 'Chaldean assigns 1–8 based on traditional phonetic vibration (reserving 9 outside direct letter mapping), whereas Pythagorean maps letters sequentially from 1–9. Both schools are clearly labelled on VastuCart.',
          },
          {
            question: 'Does my name need to be changed if the number is marked neutral?',
            answer: 'No. Practical readability, personal comfort, and legal consistency always come first. Name Correction tools let you test minor spelling refinements side by side without pushing unnecessary changes.',
          },
          {
            question: 'Are Master Numbers (11, 22, 33) preserved during reduction?',
            answer: 'When a total comes to 11, 22 or 33, the number tools that use master numbers keep it and also show its single digit: 2, 4 or 6. Master numbers belong to modern numerology.',
          },
        ];
  }
  if (category === 'vastu') {
    return isHi
      ? [
          {
            question: 'क्या वास्तु सुधार के लिए घर में तोड़-फोड़ अनिवार्य है?',
            answer: 'बिल्कुल नहीं। आधुनिक और व्यावहारिक वास्तु में रंग संतुलन, प्रकाश व्यवस्था, फर्नीचर दिशा, स्वच्छता और व्यवस्था जैसे बिना तोड़-फोड़ उपाय सबसे पहले अपनाए जाते हैं।',
          },
          {
            question: 'किराए के घर या फ्लैट के लिए वास्तु जाँच कैसे करें?',
            answer: 'रूम एडवाइज़र में अपने कमरे की सही दिशा (फ़ोन कम्पास से मुख्य दीवार या प्रवेश से मापी गई) चुनें। यह आपको बिना किसी स्थायी बदलाव के सरल और सुरक्षित सुझाव देगा।',
          },
          {
            question: 'गृह संख्या (House Number) के लिए कौन-सा अंक देखना चाहिए?',
            answer: 'अंतिम फ्लैट या घर का मूल अंक (जैसे 402 → 4+0+2 = 6) सबसे अधिक प्रभावी माना जाता है। हमारा टूल टॉवर/विंग और निवासी के नाम-जन्म तिथि सामंजस्य को भी अलग से दिखाता है।',
          },
          {
            question: 'कम्पास रीडिंग घर के अंदर कहाँ खड़े होकर लेनी चाहिए?',
            answer: 'सही दिशा जानने के लिए घर के लगभग मध्य (ब्रह्मस्थान) से मुख्य द्वार की ओर या बाहर से अंदर देखते हुए रीडिंग लें और बड़े बिजली उपकरणों या चुंबकों से थोड़ा दूर रहें।',
          },
        ]
      : [
          {
            question: 'Do Vastu remedies require structural demolition?',
            answer: 'No. Practical residential and office Vastu always prioritizes non-destructive steps first—lighting, decluttering, furniture orientation, color harmony, and plant/water balance—before ever considering structural changes.',
          },
          {
            question: 'How should I check Vastu for a rented apartment or flat?',
            answer: 'Focus on the direction of your main door, bedroom sleeping orientation, kitchen stove placement, and workspace desk. Room Advisor highlights tenant-friendly adjustments that need zero landlord approval.',
          },
          {
            question: 'Which digits matter most in a House or Flat Number check?',
            answer: 'Use the number on your own door, because that is the address you live at (Flat 402 adds up to 6). You can check the building number too and compare the two.',
          },
          {
            question: 'Where should I stand when reading a compass direction?',
            answer: 'Stand near the geometric center of the home (Brahmasthan), hold your phone flat away from refrigerators, metal doors, or speakers, and note the heading toward the main entrance or each room.',
          },
        ];
  }
  return isHi
    ? [
        {
          question: 'शुभ मुहूर्त निकालते समय किन प्रमुख तत्वों का विचार होता है?',
          answer: 'पंचांग के पाँच अंग — तिथि, वार, नक्षत्र, योग और करण — के साथ राहुकाल, यमगंड, गुलिक काल और अभिजीत मुहूर्त को कार्य की प्रकृति (विवाह, गृह प्रवेश, वाहन या व्यापार) के अनुसार जाँचा जाता है।',
        },
        {
          question: 'शहर बदलने से शुभ मुहूर्त का समय क्यों बदल जाता है?',
          answer: 'हर स्थान पर सूर्योदय और सूर्यास्त का समय अलग होता है। इसलिए राहुकाल, चौघड़िया और अभिजीत मुहूर्त की गणना स्थानीय अक्षांश-देशांतर के अनुसार ही सटीक मानी जाती है।',
        },
        {
          question: 'क्या किसी सामान्य दिन में अभिजीत मुहूर्त हमेशा उपलब्ध होता है?',
          answer: 'लगभग सभी दिन स्थानीय मध्याह्न के आसपास 48 मिनट का अभिजीत मुहूर्त मिलता है, किंतु पारंपरिक रूप से बुधवार को इसके बजाय अन्य शुभ चौघड़िया या पंचांग योग देखे जाते हैं।',
        },
        {
          question: 'विवाह या गृह प्रवेश के लिए क्या व्यक्तिगत कुंडली मिलान भी आवश्यक है?',
          answer: 'सामान्य शुरुआत के लिए यह कैलकुलेटर अच्छे दिन सुझाता है। बड़े पारिवारिक आयोजनों (जैसे विवाह या गृह प्रवेश) में परिवार के मुख्य सदस्यों के नाम/नक्षत्र और व्यक्तिगत पंचांग परामर्श भी लेना उचित रहता है।',
        },
      ]
    : [
        {
          question: 'Which panchang factors determine an auspicious Muhurat?',
          answer: 'Calculators combine the five traditional limbs (Tithi, Vara, Nakshatra, Yoga, Karana) with local sunrise/sunset, Abhijit Muhurat, and avoidance windows like Rahu Kaal, Yamaganda, and Gulika Kaal matched to your event type.',
        },
        {
          question: 'Why does changing the city shift Muhurat and Rahu Kaal timings?',
          answer: 'Daytime avoidance windows and Abhijit Muhurat are computed from your exact local sunrise and sunset duration—so even two cities within the same timezone can differ by 20–45 minutes.',
        },
        {
          question: 'Is Abhijit Muhurat considered usable every day?',
          answer: 'Abhijit spans ~48 minutes around local solar noon on most days, though traditional authorities often avoid relying on it on Wednesdays or during major eclipses and severe tithi clashes.',
        },
        {
          question: 'Should family charts be checked before finalizing weddings or Griha Pravesh?',
          answer: 'Yes. Online Muhurat windows narrow strong candidate dates quickly; for lifelong milestones such as marriage or housewarming, confirming Tara Bala and Chandra Bala against the key family members’ charts is best practice.',
        },
      ];
}

export function getAboutFaqs(locale: Locale): FaqItem[] {
  return locale === 'hi'
    ? [
        {
          question: 'वास्तुकार्ट क्या है और इसकी शुरुआत कब हुई?',
          answer: 'वास्तुकार्ट 2022 में शुरू हुआ एक भारतीय वैदिक ज्ञान प्लेटफॉर्म है। इसका उद्देश्य ज्योतिष, अंकशास्त्र, वास्तु, पंचांग, स्तोत्र और व्यक्तिगत मार्गदर्शन को आधुनिक, शांत और पारदर्शी रूप में उपलब्ध कराना है।',
        },
        {
          question: 'क्या वास्तुकार्ट के टूल्स और स्टोर या परामर्श अलग-अलग हैं?',
          answer: 'हाँ। हमारे सभी कैलकुलेटर (www.vastucart.in) सदैव निशुल्क हैं। स्टोर (store.vastucart.in) और व्यक्तिगत परामर्श (consultations.vastucart.in) पूर्णतः वैकल्पिक सेवाएँ हैं।',
        },
        {
          question: 'आप गणनाओं और लेखों की गुणवत्ता कैसे सुनिश्चित करते हैं?',
          answer: 'ग्रहों की स्थिति लाहिड़ी अयनांश के साथ खगोल गणना से निकाली जाती है। हर नए संस्करण से पहले स्वचालित परीक्षण उन्हें मानक संदर्भ से मिलाते हैं और अंकों के नियम दोहराते हैं। अर्थ पारंपरिक नियमों से दिए जाते हैं और जहाँ मत अलग हैं, वहाँ हम बताते हैं।',
          linkLabel: 'संपादकीय प्रक्रिया देखें',
          linkHref: '/hi/authors/vastucart-editorial',
        },
        {
          question: 'क्या मेरी जन्म तिथि या नाम किसी सर्वर पर सहेजा जाता है?',
          answer: 'नहीं। अधिकांश गणनाएँ सीधे आपके ब्राउज़र में निष्पादित होती हैं। कोई अनिवार्य लॉगिन, ईमेल संग्रहण या व्यक्तिगत जन्म रिकॉर्ड डेटाबेस नहीं रखा जाता।',
        },
        {
          question: 'क्या वास्तुकार्ट के सभी टूल्स हिंदी और अंग्रेज़ी दोनों में उपलब्ध हैं?',
          answer: 'हाँ। सभी मुख्य कैलकुलेटर, परिणाम व्याख्याएँ, प्रश्नोत्तरी और सहायक पृष्ठ हिंदी (/hi/...) व अंग्रेज़ी दोनों में उपलब्ध हैं ताकि हर पाठक सहजता से पढ़ सके।',
        },
        {
          question: 'वास्तुकार्ट की कौन-कौन सी वेबसाइटें हैं?',
          answer: 'ये हैं www.vastucart.in (निःशुल्क कैलकुलेटर), store.vastucart.in (पूजा सामग्री और रुद्राक्ष), consultations.vastucart.in (व्यक्तिगत परामर्श), horoscope.vastucart.in (दैनिक राशिफल), stotra.vastucart.in (स्तोत्र), muhurta.vastucart.in (पंचांग और मुहूर्त) और blog.vastucart.in (लेख)।',
        },
      ]
    : [
        {
          question: 'What is VastuCart and when was it founded?',
          answer: 'VastuCart was founded in 2022. This site has the free calculators. Our other sites cover the daily horoscope, stotras, panchang and muhurat, articles, a store and personal consultations.',
        },
        {
          question: 'How do the free tools relate to VastuCart Store and Consultations?',
          answer: 'All calculators on this site are free, with no account. The store (store.vastucart.in) and personal consultations (consultations.vastucart.in) are paid services, and you never need them to see a result.',
        },
        {
          question: 'How does VastuCart verify astrological and numerological accuracy?',
          answer: 'Planet positions are calculated from astronomy with the Lahiri ayanamsa. Automatic tests compare them with a standard reference and repeat the number rules before every release. Meanings follow traditional rules, and where schools differ we say so.',
          linkLabel: 'Read Editorial Standards',
          linkHref: '/authors/vastucart-editorial',
        },
        {
          question: 'Does VastuCart store or sell my personal birth details?',
          answer: 'No. The calculation runs in your own browser, and what you type is not sent to us or saved on our servers. Share buttons share only the address of the tool, never your name or birth details.',
        },
        {
          question: 'Does VastuCart make medical, financial, or fear-based promises?',
          answer: 'Never. We present traditional systems for educational and reflective guidance, always display dosha cancellation rules, and encourage qualified medical, legal, or financial advice for critical decisions.',
        },
        {
          question: 'Which websites belong to VastuCart?',
          answer: 'They are www.vastucart.in (free calculators), store.vastucart.in (puja items and Rudraksha), consultations.vastucart.in (personal sessions), horoscope.vastucart.in (daily rashifal), stotra.vastucart.in (stotras), muhurta.vastucart.in (panchang and muhurat) and blog.vastucart.in (articles).',
        },
      ];
}

export function getContactFaqs(locale: Locale): FaqItem[] {
  return locale === 'hi'
    ? [
        {
          question: 'ईमेल या संपर्क फॉर्म का उत्तर कितने समय में मिलता है?',
          answer: 'हर संदेश पढ़ा जाता है। उत्तर आपके दिए ईमेल पते पर भेजा जाता है, इसलिए भेजने से पहले उसे जाँच लें। हम कोई तय समय नहीं बताते।',
        },
        {
          question: 'क्या मैं इस फॉर्म से अपनी व्यक्तिगत कुंडली दिखवा सकता हूँ?',
          answer: 'व्यक्तिगत कुंडली या वास्तु नक्शा समीक्षा के लिए कृपया सीधे consultations.vastucart.in पर सत्र बुक करें। सामान्य संपर्क फॉर्म में संवेदनशील जन्म डेटा न भेजें।',
        },
        {
          question: 'किसी टूल में त्रुटि या सुझाव भेजने का सबसे तेज़ तरीका क्या है?',
          answer: 'गणना अंतर, टूटे लिंक या लेआउट समस्या के लिए हमारे समर्पित Report an Error पृष्ठ का उपयोग करें ताकि हमारी टीम तुरंत सही पेज व डिवाइस की जाँच कर सके।',
          linkLabel: 'त्रुटि रिपोर्ट पृष्ठ खोलें',
          linkHref: '/hi/report-error',
        },
        {
          question: 'व्यापारिक सहयोग या थोक ऑर्डर के लिए कैसे संपर्क करें?',
          answer: 'ऊपर "व्यापार व साझेदारी" कार्ड चुनें, अपनी संस्था का नाम व उद्देश्य लिखें और तैयार ईमेल हमारी टीम को भेज दें।',
        },
        {
          question: 'वास्तुकार्ट का आधिकारिक सार्वजनिक ईमेल पता क्या है?',
          answer: 'सहायता, सुधार और सामान्य पूछताछ हेतु हमारा आधिकारिक सार्वजनिक ईमेल support@vastucart.in है।',
        },
      ]
    : [
        {
          question: 'How quickly does the VastuCart team reply to messages?',
          answer: 'A person reads every message. We reply to the email address you give, so please check it before you send. We do not promise a fixed time.',
        },
        {
          question: 'Can I request a personal Kundli reading through this contact form?',
          answer: 'Please avoid sending private birth records through general email. For calm, confidential one-on-one birth chart or floor-plan reviews, book directly on consultations.vastucart.in.',
        },
        {
          question: 'What is the fastest way to flag a bug or suggest a new calculator?',
          answer: 'Use the dedicated Report an Error page for broken links, typos, or formula discrepancies, and Request a New Tool for upcoming roadmap suggestions.',
          linkLabel: 'Open Report an Error',
          linkHref: '/report-error',
        },
        {
          question: 'Do you accept media, academic, or API partnership enquiries?',
          answer: 'Yes. Select Business & Partnerships above, note your organization and scope, and send the prepared message directly to our team.',
        },
        {
          question: 'What is VastuCart’s official public email address?',
          answer: 'Our single official public contact email for reader support, corrections, and enquiries is support@vastucart.in. Please avoid replying to any unverified lookalike domains.',
        },
      ];
}

export function getReportErrorFaqs(locale: Locale): FaqItem[] {
  return locale === 'hi'
    ? [
        {
          question: 'यदि वास्तुकार्ट के परिणाम किसी दूसरे ऐप से थोड़े अलग दिखें तो क्या करें?',
          answer: 'सबसे पहले अयनांश (हम लाहिड़ी चित्रापक्ष का उपयोग करते हैं), टाइम ज़ोन (IST +5:30), और जन्म समय की सटीकता जाँचें। यदि फिर भी अंतर दिखे तो केवल उदाहरण विवरण के साथ रिपोर्ट भेजें।',
        },
        {
          question: 'क्या मुझे त्रुटि रिपोर्ट में अपनी असली जन्म तिथि या नाम देना ज़रूरी है?',
          answer: 'बिल्कुल नहीं। कृपया गोपनीयता बनाए रखने हेतु कोई काल्पनिक या सामान्य उदाहरण तारीख़ और संबंधित पेज का URL भेजें।',
        },
        {
          question: 'मैं किस तरह की समस्याएँ यहाँ रिपोर्ट कर सकता हूँ?',
          answer: 'गणना अंतर, मोबाइल स्क्रीन पर कटता बटन/टेक्स्ट, टूटा लिंक (404), या हिंदी/अंग्रेज़ी अनुवाद की कोई भी त्रुटि यहाँ भेज सकते हैं।',
        },
      ]
    : [
        {
          question: 'Why might a chart differ slightly from another astrology app?',
          answer: 'Small differences usually stem from ayanamsa choice (VastuCart uses Lahiri Chitrapaksha), Mean vs True lunar node settings, daylight saving offsets, or rounded city coordinates. Send an anonymized sample if a figure still looks off.',
        },
        {
          question: 'Do I need to include my real birth details in an error report?',
          answer: 'No—please never include sensitive private records. An anonymized sample date, time, city, and the affected page URL are all we need to reproduce and verify the math.',
        },
        {
          question: 'Which types of issues are prioritized fastest?',
          answer: 'Wrong calculations come first, then broken links, and then pages that are hard to read or use on a phone.',
        },
      ];
}

export function getFeedbackFaqs(locale: Locale): FaqItem[] {
  return locale === 'hi'
    ? [
        {
          question: 'मेरी प्रतिक्रिया का उपयोग किस प्रकार किया जाता है?',
          answer: 'पाठकों के सुझाव हमारे अगले अपडेट में भाषा स्पष्टता, हिंदी अनुवाद गुणवत्ता, मोबाइल सुविधा और नए टूल्स की प्राथमिकता तय करने में सीधी भूमिका निभाते हैं।',
        },
        {
          question: 'क्या प्रतिक्रिया साझा करने के लिए ईमेल देना आवश्यक है?',
          answer: 'नहीं। आप केवल रेटिंग और अपना सुझाव लिखकर भी फीडबैक तैयार कर सकते हैं।',
        },
        {
          question: 'नए कैलकुलेटर का सुझाव कहाँ देना चाहिए?',
          answer: 'यदि आप कोई विशेष वैदिक या अंकशास्त्र टूल जोड़ना चाहते हैं तो कृपया Request a New Tool पृष्ठ पर बताएँ ताकि हम उसे रोडमैप में शामिल कर सकें।',
          linkLabel: 'नया टूल सुझाएँ',
          linkHref: '/hi/request-tool',
        },
      ]
    : [
        {
          question: 'How does reader feedback shape future VastuCart updates?',
          answer: 'We read every note and use it to decide what to fix or explain better: words that are unclear, Hindi that could read more naturally, and pages that are hard to use on a phone.',
        },
        {
          question: 'Do I need to provide my email address to share feedback?',
          answer: 'No. You can rate your experience and prepare feedback without entering any personal contact details.',
        },
        {
          question: 'Where should I request a completely new calculator?',
          answer: 'Visit our dedicated Request a New Tool page to tell us which classical Vedic astrology, numerology, panchang, or Vastu tool you would like to see built next.',
          linkLabel: 'Request a New Tool',
          linkHref: '/request-tool',
        },
      ];
}
