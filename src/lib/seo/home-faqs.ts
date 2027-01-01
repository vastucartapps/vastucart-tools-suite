/**
 * Brand-level FAQs for the homepage.
 *
 * These answer the questions a first-time visitor (or a brand-search
 * user typing "vastucart" / "is vastucart free" / "is vastucart accurate")
 * would ask. Both rendered visibly on the homepage and emitted as
 * FAQPage JSON-LD via HomePageEntityGraph.
 *
 * Authored to give honest, sales-copywriting-aware answers — every Q
 * targets a real GSC query pattern and every A advances the conversion
 * intent (open a calculator, read a guide, visit the store).
 */

type LocaleStr = { en: string; hi: string };

export const HOME_FAQS: Array<{ question: LocaleStr; answer: LocaleStr }> = [
  {
    question: {
      en: 'Is VastuCart free to use?',
      hi: 'क्या VastuCart निःशुल्क है?',
    },
    answer: {
      en: 'Yes. Every calculator on VastuCart — kundli, mahadasha, manglik, gemstone recommender, life-path number, and over two dozen others — is free, with no signup required, no credit card, and no result paywall. We earn through optional consultations and the VastuCart store, never by gating the calculation.',
      hi: 'हाँ। VastuCart के सभी कैलकुलेटर — कुण्डली, महादशा, मांगलिक, रत्न परामर्शदाता, मूलांक, और दो दर्जन से अधिक अन्य — पूर्णतः निःशुल्क हैं। न पंजीकरण, न क्रेडिट कार्ड, न परिणाम-शुल्क। हमारी आय ऐच्छिक परामर्श एवं VastuCart स्टोर से आती है, गणना को रोककर नहीं।',
    },
  },
  {
    question: {
      en: 'How accurate are the kundli and astrology calculations?',
      hi: 'कुण्डली एवं ज्योतिष गणनाएँ कितनी सटीक हैं?',
    },
    answer: {
      en: 'Planet positions are calculated from astronomy with the Lahiri ayanamsa, and our tests compare them with a standard reference. The birth time matters most: the lagna changes about every two hours, so a time that is off by even a few minutes can move the lagna near a sign boundary and shift dasha dates. The meanings follow the traditional rules. They describe what the tradition says and are not proven predictions. If you find a mistake, please use the Report an Error page.',
      hi: 'ग्रहों की स्थिति लाहिड़ी अयनांश के साथ खगोल गणना से निकाली जाती है, और हमारी जाँच उन्हें मानक संदर्भ से मिलाती है। सबसे अहम जन्म समय है: लग्न लगभग हर दो घंटे में बदलता है, इसलिए राशि की सीमा के पास कुछ मिनट का अंतर भी लग्न बदल सकता है और दशा की तिथियाँ खिसका सकता है। अर्थ पारंपरिक नियमों से दिए जाते हैं। वे बताते हैं कि परंपरा क्या कहती है, वे सिद्ध भविष्यवाणी नहीं हैं। कोई गलती मिले तो कृपया त्रुटि रिपोर्ट पेज से बताएँ।',
    },
  },
  {
    question: {
      en: 'Do the tools use Vedic or Western astrology?',
      hi: 'टूल्स वैदिक ज्योतिष का उपयोग करते हैं या पाश्चात्य?',
    },
    answer: {
      en: 'All astrology tools use the Vedic (sidereal) zodiac with the Lahiri ayanamsa. It is measured against the fixed stars, while the Western zodiac is measured from the spring equinox. The two are now about 24 degrees apart, which is why your Vedic sign is often one sign earlier than your Western sign. In numerology, each tool names the system it uses: Chaldean letter values for some name tools, Pythagorean values for others.',
      hi: 'सभी ज्योतिष टूल लाहिड़ी अयनांश के साथ वैदिक (निरयण) राशिचक्र का उपयोग करते हैं। यह स्थिर तारों से नापा जाता है, जबकि पाश्चात्य राशिचक्र वसंत विषुव से। दोनों में अब लगभग 24 अंश का अंतर है, इसलिए आपकी वैदिक राशि अक्सर पाश्चात्य राशि से एक राशि पहले होती है। अंकशास्त्र में हर टूल अपनी पद्धति बताता है: कुछ नाम टूल काल्डियन मान लेते हैं और कुछ पाइथागोरियन।',
    },
  },
  {
    question: {
      en: 'What is included in a free kundli on VastuCart?',
      hi: 'VastuCart पर निःशुल्क कुण्डली में क्या शामिल है?',
    },
    answer: {
      en: 'Your free kundli includes the rashi (D-1) chart with planetary positions, the navamsha (D-9) chart, full Vimshottari Mahadasha and Antardasha timeline (120 years), key yogas (Gaja-Kesari, Raj Yoga, Manglik check, Sade Sati window), nakshatra at birth, lagna details, and the running planetary period. Open the Kundli Calculator at /tools/kundli to generate yours.',
      hi: 'आपकी निःशुल्क कुण्डली में शामिल हैं — राशि (D-1) चक्र ग्रह स्थितियों के साथ, नवांश (D-9) चक्र, पूर्ण विंशोत्तरी महादशा एवं अन्तर्दशा समय-रेखा (120 वर्ष), प्रमुख योग (गज-केसरी, राज योग, मांगलिक जाँच, साढ़ेसाती खण्ड), जन्म-नक्षत्र, लग्न विवरण, और चालू ग्रह-दशा। अपनी कुण्डली बनाने के लिए /tools/kundli पर कुण्डली कैलकुलेटर खोलें।',
    },
  },
  {
    question: {
      en: 'Are VastuCart tools available in Hindi?',
      hi: 'क्या VastuCart टूल्स हिन्दी में उपलब्ध हैं?',
    },
    answer: {
      en: 'Yes. Every calculator, its result page and its questions are in English and Hindi. Use the language switch at the top of any page. Blog articles and some of the longer concept guides are in English for now.',
      hi: 'हाँ। हर कैलकुलेटर, उसका परिणाम और उसके प्रश्नोत्तर हिंदी और अंग्रेज़ी दोनों में हैं। किसी भी पेज के ऊपर दिए भाषा बटन से भाषा बदलें। ब्लॉग लेख और कुछ लंबी मार्गदर्शिकाएँ अभी अंग्रेज़ी में हैं।',
    },
  },
  {
    question: {
      en: 'How is VastuCart different from AstroSage or other astrology sites?',
      hi: 'VastuCart, AstroSage अथवा अन्य ज्योतिष साइटों से कैसे भिन्न है?',
    },
    answer: {
      en: 'Three things. Every calculator is free, and no part of a result is kept behind a payment. Every result shows the planets, houses or digits it was made from, so you can check it yourself. And where traditions disagree, or a rule is only a modern custom, we say so instead of presenting one view as fact.',
      hi: 'तीन बातें। हर कैलकुलेटर निःशुल्क है और परिणाम का कोई भाग भुगतान के पीछे नहीं छिपा है। हर परिणाम वे ग्रह, भाव या अंक दिखाता है जिनसे वह बना है, ताकि आप स्वयं जाँच सकें। और जहाँ परंपराएँ अलग हैं या कोई नियम केवल आधुनिक प्रथा है, वहाँ हम यह साफ़ बताते हैं।',
    },
  },
  {
    question: {
      en: 'Do I need to register or sign up?',
      hi: 'क्या मुझे पंजीकरण कराना होगा?',
    },
    answer: {
      en: 'No. There is no signup, no email collection, and no account requirement to use any calculator. Your birth details are processed in your browser session and are not stored on our servers. We respect privacy — see our Privacy Policy for the full details.',
      hi: 'नहीं। किसी भी कैलकुलेटर के उपयोग हेतु पंजीकरण, ईमेल संग्रह, अथवा खाता आवश्यक नहीं। आपके जन्म विवरण आपके ब्राउज़र सत्र में संसाधित होते हैं और हमारे सर्वर पर संग्रहीत नहीं होते। हम गोपनीयता का सम्मान करते हैं — पूर्ण विवरण के लिए हमारी गोपनीयता नीति देखें।',
    },
  },
  {
    question: {
      en: 'How often are tools updated?',
      hi: 'टूल्स कितनी बार अद्यतन होते हैं?',
    },
    answer: {
      en: 'We update a page when a rule, a calculation or an explanation can be made better, not on a fixed timetable. Tool pages show the date their words last changed. Planet positions need no updating, because they are calculated for your date each time you use a tool. You can ask for a new tool or report a mistake from the links at the foot of every tool page.',
      hi: 'हम पेज तब बदलते हैं जब कोई नियम, गणना या व्याख्या बेहतर की जा सके, किसी तय समय पर नहीं। टूल पेज पर वह तारीख़ लिखी होती है जब उसके शब्द आख़िरी बार बदले। ग्रहों की स्थिति को अद्यतन करने की ज़रूरत नहीं, क्योंकि वह हर बार आपकी तिथि के लिए निकाली जाती है। नया टूल सुझाने या गलती बताने के लिंक हर टूल पेज के नीचे हैं।',
    },
  },
  {
    question: {
      en: 'How does VastuCart check 36-Guna Ashtakoot Milan and Manglik cancellation together?',
      hi: 'वास्तुकार्ट 36-गुण अष्टकूट मिलान और मांगलिक दोष-भंग की संयुक्त जाँच कैसे करता है?',
    },
    answer: {
      en: 'VastuCart’s Marriage Matching tool scores all eight Ashtakoota factors (Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi — totaling 36 points) using both partners’ Moon nakshatra and rashi, then checks Mars placement from Lagna and Moon alongside classical cancellation rules (including mutual Manglik balance, sign dignity, and Jupiter’s aspect) so families see a balanced reading rather than a single fear-based score.',
      hi: 'वास्तुकार्ट का विवाह मिलान टूल दोनों साथियों की चंद्र राशि व नक्षत्र से सभी आठ अष्टकूट कारकों (वर्ण, वश्य, तारा, योनि, ग्रह मैत्री, गण, भकूट और नाड़ी — कुल 36 गुण) की गणना करता है। साथ ही यह लग्न व चंद्र से मंगल की स्थिति और शास्त्रीय दोष-भंग नियम (परस्पर मांगलिक संतुलन, राशि बल व गुरु दृष्टि) दिखाता है ताकि परिवारों को संतुलित मार्गदर्शन मिले।',
    },
  },
  {
    question: {
      en: 'What is the difference between Chaldean, Pythagorean, and Lo Shu Grid numerology?',
      hi: 'काल्डियन, पाइथागोरियन और लो शू ग्रिड अंकशास्त्र में क्या अंतर है?',
    },
    answer: {
      en: 'Pythagorean numerology maps English letters sequentially from 1 to 9 (A=1 through I=9, repeating) and is widely used for Life Path and Destiny analysis. Chaldean numerology assigns values 1 to 8 by traditional sound vibration, omitting 9 from direct letter values and emphasizing compound numbers (e.g., 19, 23, 37). Lo Shu Grid plots only the digits of your date of birth into a 3×3 energy square (planes of mind, soul, practical action) to highlight repeating and missing numbers.',
      hi: 'पाइथागोरियन अंकशास्त्र अंग्रेज़ी अक्षरों को 1–9 के क्रम (A=1 से I=9) में रखता है और मूलांक-भाग्यांक के लिए प्रचलित है। काल्डियन प्रणाली ध्वनि कंपन पर आधारित 1–8 मान देती है (9 को सीधे अक्षर मान में छोड़कर संयुक्त अंकों जैसे 19, 23, 37 को महत्व देती है)। लो शू ग्रिड केवल जन्म तिथि के अंकों को 3×3 ऊर्जा वर्ग में रखकर प्रबल एवं अनुपस्थित अंकों का संतुलन दिखाता है।',
    },
  },
  {
    question: {
      en: 'Can I use VastuCart Vastu calculators for a rented apartment without structural changes?',
      hi: 'क्या किराए के फ्लैट या घर में बिना तोड़-फोड़ के वास्तु कैलकुलेटर उपयोगी हैं?',
    },
    answer: {
      en: 'Yes. VastuCart’s Room Advisor and House Number calculators are designed around non-destructive, tenant-safe remedies first—such as lighting, decluttering, furniture orientation, color harmony, and altar placement—before ever discussing structural changes. Simply measure each room’s direction from the center of the flat using a phone compass away from metal appliances.',
      hi: 'हाँ। वास्तुकार्ट के रूम एडवाइज़र और हाउस नंबर टूल्स विशेष रूप से बिना तोड़-फोड़ व किराएदार-अनुकूल उपायों (प्रकाश, स्वच्छता, फर्नीचर दिशा, रंग संतुलन और पूजा स्थान व्यवस्था) को प्राथमिकता देते हैं। घर के लगभग केंद्र से बड़े धातु उपकरणों से दूर रहकर फ़ोन कम्पास से दिशा मापें और तुरंत मार्गदर्शन प्राप्त करें।',
    },
  },
  {
    question: {
      en: 'How are Vimshottari Dasha, Sade Sati, and Muhurat windows calculated?',
      hi: 'विंशोत्तरी दशा, साढ़े साती और शुभ मुहूर्त की गणना कैसे की जाती है?',
    },
    answer: {
      en: 'Vimshottari Dasha calculates the remaining balance of the birth Moon’s nakshatra lord across the classical 120-year planetary cycle (Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17 years). Sade Sati tracks Saturn’s sidereal transit through the 12th, 1st, and 2nd signs from the natal Moon. Muhurat tools combine NOAA local sunrise/sunset equations with the five panchang limbs (Tithi, Vara, Nakshatra, Yoga, Karana) to compute city-accurate Abhijit and Rahu Kaal windows.',
      hi: 'विंशोत्तरी दशा जन्म समय पर चंद्र के नक्षत्र स्वामी की शेष अवधि से 120-वर्षीय ग्रह चक्र (केतु 7, शुक्र 20, सूर्य 6, चंद्र 10, मंगल 7, राहु 18, गुरु 16, शनि 19, बुध 17 वर्ष) बनाती है। साढ़े साती जन्म चंद्र से 12वें, 1ले और 2रे भाव में शनि के निरयण गोचर को ट्रैक करती है। मुहूर्त टूल्स स्थानीय NOAA सूर्योदय/सूर्यास्त को पंचांग के पाँच अंगों (तिथि, वार, नक्षत्र, योग, करण) के साथ मिलाकर शहर-वार अभिजीत व राहुकाल निकालते हैं।',
    },
  },
];

export function getHomeFaqs(locale: 'en' | 'hi'): Array<{ question: string; answer: string }> {
  return HOME_FAQS.map((f) => ({
    question: f.question[locale],
    answer: f.answer[locale],
  }));
}
