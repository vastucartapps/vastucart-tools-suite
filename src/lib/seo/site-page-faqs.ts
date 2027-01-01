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
          answer: 'All sidereal astrology calculators use Lahiri (Chitrapaksha) ayanamsa—the standard reference adopted by India’s Positional Astronomy Centre and traditional Jyotish practice—so charts align closely with respected panchang editions.',
        },
        {
          question: 'Which tools work accurately if I do not know my birth time?',
          answer: 'All 15 numerology calculators (Life Path, Destiny, Lo Shu Grid, Chaldean Name, Business Name, Lucky Vehicle/Mobile Number) and both Vastu calculators (House Number and Room Advisor) require zero birth time.',
          linkLabel: 'Browse Numerology Tools',
          linkHref: '/tools/category/numerology',
        },
        {
          question: 'Do the results explain the underlying formulas and cancellation rules?',
          answer: 'Yes. Every reading exposes the exact planetary positions, house lords, or digit reductions behind its conclusions—including classical dosha cancellations—rather than showing unexplained labels or fear-based scores.',
        },
        {
          question: 'Can I download, print, or share a reading without exposing my birth details?',
          answer: 'Yes. Every tool page provides a clean print-friendly view and privacy-safe Share button that copies only the public calculator URL—never your name, birth date, birth time, or coordinates.',
        },
      ];
}

export function getCategoryFaqs(category: ToolCategory, locale: Locale): FaqItem[] {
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
            answer: 'Yes. Classical texts like Brihat Parashara Hora Shastra define numerous cancellation and mitigation rules. Our checkers display those alongside any active condition so readings stay balanced and fear-free.',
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
            question: 'मूलांक (Life Path / Driver) और भाग्यांक (Destiny / Conductor) में क्या अंतर है?',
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
            question: 'What is the difference between Life Path (Mulank) and Destiny (Bhagyank)?',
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
            answer: 'Yes. Classical calculations retain 11, 22, and 33 whenever they appear cleanly in major totals while also noting their root single-digit frequencies (2, 4, and 6).',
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
            answer: 'The unit number itself carries the strongest day-to-day resonance (e.g., Flat 402 reduces to 6). Our calculator lets you weigh the full unit string alongside owner compatibility transparently.',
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
          answer: 'हमारी गणनाएँ मानक लाहिड़ी अयनांश, NOAA सूर्योदय सूत्र और पारंपरिक BPHS/अंकशास्त्र नियमों पर आधारित स्वचालित परीक्षणों से सत्यापित होती हैं, और लेख त्रैमासिक रूप से पुनः समीक्षित होते हैं।',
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
          question: 'वास्तुकार्ट ब्रांड परिवार की नौ वेबसाइटें कौन-सी हैं?',
          answer: 'इस परिवार में www.vastucart.in (निशुल्क टूल्स), store.vastucart.in (स्टोर), consultations.vastucart.in (व्यक्तिगत परामर्श), horoscope.vastucart.in (दैनिक राशिफल), stotra.vastucart.in (स्तोत्र-मंत्र), muhurta.vastucart.in (पंचांग-मुहूर्त), kundali.vastucart.in (कुंडली केंद्र), wedding.vastucart.in (विवाह परंपरा), और blog.vastucart.in (शैक्षिक लेख) शामिल हैं।',
        },
      ]
    : [
        {
          question: 'What is VastuCart and when was it founded?',
          answer: 'Founded in 2022, VastuCart is a connected family of nine Vedic websites spanning free calculators, daily horoscopes, sacred stotras, panchang/muhurat, editorial research, optional store essentials, and private consultations.',
        },
        {
          question: 'How do the free tools relate to VastuCart Store and Consultations?',
          answer: 'All core calculators on www.vastucart.in remain 100% free without accounts or paywalls. Store products (store.vastucart.in) and 1-on-1 readings (consultations.vastucart.in) are strictly optional companion services.',
        },
        {
          question: 'How does VastuCart verify astrological and numerological accuracy?',
          answer: 'Engines run deterministic Lahiri sidereal math, NOAA sunrise/sunset equations, and automated unit tests (667+ checks). Long-form interpretations are cross-checked against classical texts and documented on our Editorial Profile.',
          linkLabel: 'Read Editorial Standards',
          linkHref: '/authors/vastucart-editorial',
        },
        {
          question: 'Does VastuCart store or sell my personal birth details?',
          answer: 'No. Calculations execute locally inside your browser session with zero account creation or birth-data harvesting. Share buttons share only the public tool URL—never your personal chart or name.',
        },
        {
          question: 'Does VastuCart make medical, financial, or fear-based promises?',
          answer: 'Never. We present traditional systems for educational and reflective guidance, always display dosha cancellation rules, and encourage qualified medical, legal, or financial advice for critical decisions.',
        },
        {
          question: 'Which nine websites belong to the VastuCart ecosystem?',
          answer: 'The ecosystem includes www.vastucart.in (free calculators), store.vastucart.in (puja & Rudraksha store), consultations.vastucart.in (private sessions), horoscope.vastucart.in (daily rashifal), stotra.vastucart.in (sacred hymns), muhurta.vastucart.in (panchang & muhurat), kundali.vastucart.in (chart guides), wedding.vastucart.in (marriage traditions), and blog.vastucart.in (editorial articles).',
        },
      ];
}

export function getContactFaqs(locale: Locale): FaqItem[] {
  return locale === 'hi'
    ? [
        {
          question: 'ईमेल या संपर्क फॉर्म का उत्तर कितने समय में मिलता है?',
          answer: 'सामान्य सहायता और तकनीकी प्रश्नों का उत्तर आमतौर पर 1–2 कार्य दिवसों के भीतर दिया जाता है। साझेदारी और मीडिया प्रस्तावों के लिए कृपया Business & Partnerships विकल्प चुनें।',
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
          answer: 'Support and general enquiries typically receive a reply within 1–2 business days. Use the Business & Partnerships card above for press, collaborations, or bulk store requests.',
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
          answer: 'Formula discrepancies, broken internal links (404), unreadable contrast, and mobile button/overflow snags receive highest priority across every release cycle.',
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
          answer: 'We review feedback directly when prioritizing readability fixes, Hindi phrasing improvements, mobile layout polish, and new explanations inside existing calculators.',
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
