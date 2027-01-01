import { VIMSHOTTARI_ORDER, ZODIAC_SIGNS } from '@/lib/astrology/constants';
import { FIELDS } from '@/lib/astrology/data/career-texts';
import { GEMSTONES } from '@/lib/astrology/data/gemstones';
import { KALSARP_TYPES } from '@/lib/astrology/data/kalsarp-data';
import { HOUSE_NAMES, HOUSE_SIGNIFICATIONS } from '@/lib/astrology/data/kundli-data';
import { HOUSE_EFFECTS } from '@/lib/astrology/data/manglik-data';
import { MUHURAT_RULES } from '@/lib/astrology/data/muhurat-rules';
import { NAKSHATRA_MEANINGS } from '@/lib/astrology/data/nakshatra-meanings';
import { WEEKDAYS } from '@/lib/astrology/data/panchang-data';
import { PITRA_SIGNS } from '@/lib/astrology/data/pitra-dosha-data';
import { analyseSadeSati } from '@/lib/astrology/data/sadesati-data';
import { YOGA_TEXTS } from '@/lib/astrology/data/yoga-texts';
import { ordinalHi } from '@/lib/astrology/wording';
import { monthYear } from '@/lib/astrology/engine/periods';
import { GRAHA_NAMES, SIGN_LORDS, type Graha } from '@/lib/astrology/engine/rules';
import { longitudeOfQuarter, STARS } from '@/lib/astrology/engine/stars';
import { matchMoons } from '@/lib/astrology/guna-milan';
import { getAllPlanets } from '@/lib/astrology/mahadasha';
import { getAllDirections, getAllRoomTypes, getRoomVastuAdvice } from '@/lib/vastu/room-advisor';
import { pick, type Guide, type GuideMaker, type Locale } from './types';

const PLANETS: Graha[] = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn', 'rahu', 'ketu'];
const sign = (index: number, l: Locale) => ZODIAC_SIGNS[(index + 12) % 12].name[l];
const lord = (index: number, l: Locale) => GRAHA_NAMES[SIGN_LORDS[(index + 12) % 12]][l];
const nth = (n: number, l: Locale) => (l === 'hi' ? ordinalHi(n, 'direct') : `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`);
/** A name without the explanation in brackets, so a table stays narrow. */
const short = (text: string) => text.replace(/\s*\([^)]*\)/g, '');

const moonSign: GuideMaker = (l) => {
  const { t } = pick(l);
  const starsOf = (s: number) => [...new Set(Array.from({ length: 9 }, (_, i) => Math.floor((s * 9 + i) / 4)))].map((i) => STARS[i].name[l]).join(', ');
  return {
    tables: [{
      caption: t('The twelve Moon signs, their rulers and birth stars', 'बारह चंद्र राशियाँ, उनके स्वामी और नक्षत्र'),
      head: [t('Moon sign', 'चंद्र राशि'), t('Ruler', 'स्वामी'), t('Birth stars in it', 'इसके नक्षत्र')],
      rows: ZODIAC_SIGNS.map((s) => [s.name[l], lord(s.index, l), starsOf(s.index)]),
      note: t('A sign holds nine quarters, so some stars are shared by two signs.', 'एक राशि में नौ चरण होते हैं, इसलिए कुछ नक्षत्र दो राशियों में बँटे हैं।'),
    }],
    sections: [],
  };
};

const lagna: GuideMaker = (l) => {
  const { t } = pick(l);
  return {
    tables: [{
      caption: t('Who rules the main houses for each rising sign', 'हर लग्न में मुख्य भावों के स्वामी'),
      intro: t('The rising sign decides which planet looks after which part of life. The 7th house is marriage, the 9th fortune and the 10th work.', 'लग्न तय करता है कि कौन सा ग्रह जीवन के किस भाग का स्वामी है। सातवाँ भाव विवाह, नौवाँ भाग्य और दसवाँ काम का है।'),
      head: [t('Rising sign', 'लग्न'), t('Its ruler', 'लग्नेश'), t('7th', 'सातवाँ'), t('9th', 'नौवाँ'), t('10th', 'दसवाँ')],
      rows: ZODIAC_SIGNS.map((s) => [s.name[l], lord(s.index, l), lord(s.index + 6, l), lord(s.index + 8, l), lord(s.index + 9, l)]),
    }],
    sections: [],
  };
};

const nakshatra: GuideMaker = (l) => {
  const { t, p } = pick(l);
  return {
    example: {
      heading: t('Worked example: the Moon at 15° of Taurus', 'उदाहरण: वृषभ राशि में 15° पर चंद्र'),
      steps: [
        t('Taurus begins at 30° of the zodiac, so the Moon stands at 45°.', 'वृषभ राशि चक्र के 30° से आरंभ होती है, इसलिए चंद्र 45° पर है।'),
        t('Each star covers 13°20′. Three stars end at 40°, so 45° lies in the fourth, Rohini.', 'हर नक्षत्र 13°20′ का है। तीन नक्षत्र 40° पर समाप्त होते हैं, इसलिए 45° चौथे नक्षत्र रोहिणी में है।'),
        t('The Moon is 5° into Rohini. Each quarter is 3°20′, so this is the 2nd quarter and the first sound of the name is Va.', 'चंद्र रोहिणी में 5° आगे है। हर चरण 3°20′ का है, इसलिए यह दूसरा चरण है और नाम का पहला अक्षर वा है।'),
      ],
    },
    tables: [{
      caption: t('All 27 birth stars with ruler, deity and name sounds', 'सभी 27 नक्षत्र: स्वामी, देवता और नाम अक्षर'),
      intro: t('The four sounds belong to the four quarters, in order.', 'चार अक्षर क्रम से चार चरणों के हैं।'),
      head: [t('Birth star', 'नक्षत्र'), t('Ruler', 'स्वामी'), t('Deity', 'देवता'), t('Name sounds', 'नाम अक्षर')],
      rows: STARS.map((s, i) => [`${i + 1}. ${p(s.name)}`, VIMSHOTTARI_ORDER[i % 9].name[l], short(p(NAKSHATRA_MEANINGS[i].deity)), s.sounds.map(p).join(', ')]),
      note: t('The ruler also decides which Mahadasha runs at birth.', 'यही स्वामी तय करता है कि जन्म के समय कौन सी महादशा चल रही थी।'),
    }],
    sections: [
      {
        heading: t('What the birth star is used for', 'जन्म नक्षत्र का उपयोग कहाँ होता है'),
        paragraphs: [
          t('Four everyday customs begin with it. The first sound of a baby’s name is taken from the quarter of the star. Kundali matching gives points by comparing two stars. The order of the planetary periods starts from its ruler. And a Muhurat is chosen when the Moon stands in a star that suits the work.', 'चार परंपराएँ इसी से आरंभ होती हैं। शिशु के नाम का पहला अक्षर नक्षत्र के चरण से लिया जाता है। कुंडली मिलान दो नक्षत्रों की तुलना से अंक देता है। ग्रहों की दशा का क्रम इसके स्वामी से आरंभ होता है। और मुहूर्त तब चुना जाता है जब चंद्र कार्य के अनुकूल नक्षत्र में हो।'),
        ],
      },
      {
        heading: t('If you do not know the birth time', 'यदि जन्म समय पता न हो'),
        paragraphs: [
          t('The Moon stays in one star for about a day, so the date alone is often enough for the star but not for the quarter. Leave the time empty and the tool checks the whole day. If the Moon changed star that day, it shows both, and you can ask the family whether the birth was in the morning or at night.', 'चंद्र एक नक्षत्र में लगभग एक दिन रहता है, इसलिए नक्षत्र के लिए प्रायः तिथि पर्याप्त है, चरण के लिए नहीं। समय खाली छोड़ दें तो टूल पूरे दिन की जाँच करता है। उस दिन चंद्र ने नक्षत्र बदला हो तो दोनों दिखते हैं, और आप परिवार से पूछ सकते हैं कि जन्म सुबह हुआ था या रात में।'),
          t('The star your family remembers may differ by one from ours if the old chart used another ayanamsa or a rounded time. We use the Lahiri ayanamsa, the standard of the Indian national calendar.', 'परिवार को याद नक्षत्र हमारे परिणाम से एक आगे-पीछे हो सकता है, यदि पुरानी कुंडली में दूसरा अयनांश या अनुमानित समय लिया गया हो। हम लाहिरी अयनांश लेते हैं, जो भारतीय राष्ट्रीय पंचांग का मानक है।'),
        ],
      },
    ],
  };
};

const mahadasha: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const slugOf: Record<string, string> = Object.fromEntries(getAllPlanets().map((x) => [x.slug, x.slug]));
  const PAGE: Record<string, string> = { ketu: 'ketu', venus: 'shukra', sun: 'surya', moon: 'chandra', mars: 'mangal', rahu: 'rahu', jupiter: 'guru', saturn: 'shani', mercury: 'budh' };
  return {
    tables: [{
      caption: t('The nine periods in order, with their years', 'नौ दशाएँ क्रम से, उनके वर्षों सहित'),
      intro: t('After the last one the cycle begins again. Your own starting point depends on your birth star. Open a planet to read about its period.', 'अंतिम के बाद क्रम फिर आरंभ होता है। आपका आरंभ आपके जन्म नक्षत्र पर निर्भर है। किसी ग्रह की दशा पढ़ने के लिए उसे खोलें।'),
      head: [t('Period', 'दशा'), t('Years', 'वर्ष'), t('If your birth star is', 'यदि जन्म नक्षत्र हो')],
      rows: VIMSHOTTARI_ORDER.map((v, i) => {
        const id = v.name.en.toLowerCase();
        const slug = slugOf[PAGE[id]];
        const name = t(`${v.name.en} Mahadasha`, `${v.name.hi} महादशा`);
        return [slug ? { text: name, href: `/tools/mahadasha/${slug}` } : name, String(v.vimshottariYears), [i, i + 9, i + 18].map((s) => p(STARS[s].name)).join(', ')];
      }),
      note: t('Together: 120 years.', 'कुल: 120 वर्ष।'),
    }],
    sections: [],
  };
};

const kundli: GuideMaker = (l) => {
  const { t, p } = pick(l);
  return {
    example: {
      heading: t('How to read one line of your chart', 'अपनी कुंडली की एक पंक्ति कैसे पढ़ें'),
      steps: [
        t('Suppose Virgo is rising and Jupiter stands in Pisces.', 'मान लें कन्या लग्न है और गुरु मीन राशि में है।'),
        t('Count from Virgo to Pisces, both included: Pisces is the 7th sign, so Jupiter is in the 7th house, the house of marriage.', 'कन्या से मीन तक गिनें, दोनों को मिलाकर: मीन सातवीं राशि है, इसलिए गुरु सातवें भाव में है, जो विवाह का भाव है।'),
        t('Jupiter rules Pisces, so it is in its own sign and strong. Tradition reads this as a partner with good judgement.', 'गुरु मीन का स्वामी है, इसलिए वह अपनी राशि में और बलवान है। परंपरा इसे समझदार जीवनसाथी का संकेत मानती है।'),
        t('When this is likely to be felt is read from the periods of Jupiter in the Mahadasha list.', 'इसका प्रभाव कब अनुभव होगा, यह महादशा सूची में गुरु की अवधि से देखा जाता है।'),
      ],
    },
    tables: [{
      caption: t('The twelve houses and what each one is about', 'बारह भाव और उनका विषय'),
      head: [t('House', 'भाव'), t('What it covers', 'विषय')],
      rows: HOUSE_NAMES.map((h, i) => [short(p(h)), p(HOUSE_SIGNIFICATIONS[i]).split(/(?<=[.।])\s/)[0]]),
    }],
    sections: [
      {
        heading: t('North Indian and South Indian charts show the same thing', 'उत्तर और दक्षिण भारतीय कुंडली एक ही बात दिखाती हैं'),
        paragraphs: [
          t('In the North Indian drawing the houses stay in place and the sign numbers move: the top diamond is always the first house. In the South Indian drawing the signs stay in place and the rising sign is marked. The planets and the meaning are the same. Choose the one your family reads.', 'उत्तर भारतीय शैली में भाव स्थिर रहते हैं और राशियों के अंक बदलते हैं: ऊपर का बीच वाला खाना सदा पहला भाव है। दक्षिण भारतीय शैली में राशियाँ स्थिर रहती हैं और लग्न पर चिह्न होता है। ग्रह और अर्थ एक ही हैं। जो शैली आपका परिवार पढ़ता हो वह चुनें।'),
        ],
      },
      {
        heading: t('D-1, D-9 and D-10: why there are three charts', 'D-1, D-9 और D-10: तीन कुंडलियाँ क्यों'),
        paragraphs: [
          t('D-1 is the birth chart itself. D-9, the Navamsha, divides every sign into nine parts and is read for marriage and for the inner strength of a planet. D-10, the Dashamsha, divides it into ten and is read for work. The finer the division, the more the birth time matters: the rising sign of the D-9 changes about every 13 minutes. If your time is rounded to the nearest half hour, rely on D-1 and treat the other two lightly.', 'D-1 जन्म कुंडली है। D-9 यानी नवांश हर राशि के नौ भाग करता है और विवाह तथा ग्रह के भीतरी बल के लिए पढ़ा जाता है। D-10 यानी दशमांश दस भाग करता है और काम के लिए पढ़ा जाता है। भाग जितने सूक्ष्म, जन्म समय उतना महत्वपूर्ण: D-9 का लग्न लगभग हर 13 मिनट में बदलता है। आपका समय आधे घंटे तक अनुमानित हो तो D-1 पर भरोसा करें और बाकी दो को हल्के में लें।'),
        ],
      },
      {
        heading: t('Why two websites may not agree', 'दो वेबसाइटों में अंतर क्यों हो सकता है'),
        paragraphs: [
          t('Three settings explain nearly every difference: the ayanamsa (we use Lahiri), the house system (we count each sign as one house) and the birth place, since a wrong time zone or an old daylight saving rule moves the rising sign. Check these three before you decide that one chart is wrong.', 'लगभग हर अंतर तीन बातों से समझ आता है: अयनांश (हम लाहिरी लेते हैं), भाव पद्धति (हम हर राशि को एक भाव मानते हैं) और जन्म स्थान, क्योंकि गलत समय क्षेत्र या पुराना ग्रीष्मकालीन समय लग्न बदल देता है। किसी कुंडली को गलत मानने से पहले ये तीन बातें देखें।'),
        ],
      },
    ],
  };
};

const sadeSati: GuideMaker = (l) => {
  const { t } = pick(l);
  const now = new Date();
  const rows = ZODIAC_SIGNS.map((s) => {
    const a = analyseSadeSati(s.index, now);
    const span = a.current ?? a.next;
    return [s.name[l], a.current ? t('Running now', 'अभी चल रही है') : t('Not now', 'अभी नहीं'), `${monthYear(span.start, l)} – ${monthYear(span.end, l)}`];
  });
  return {
    example: {
      heading: t('Worked example: Moon in Pisces', 'उदाहरण: चंद्र मीन राशि में'),
      steps: (() => {
        const a = analyseSadeSati(11, now);
        const span = a.current ?? a.next;
        return [
          t('The sign before Pisces is Aquarius, and the sign after it is Aries. Sade Sati is the time Saturn spends in these three.', 'मीन से पहले कुंभ और बाद में मेष राशि है। साढ़े साती वह समय है जो शनि इन तीनों में बिताता है।'),
          t(`From our calculation Saturn ${a.current ? 'entered' : 'will enter'} Aquarius in ${monthYear(span.start, 'en')} and leaves Aries for good in ${monthYear(span.end, 'en')}.`, `हमारी गणना से शनि ${monthYear(span.start, 'hi')} में कुंभ में ${a.current ? 'आया' : 'आएगा'} और ${monthYear(span.end, 'hi')} में मेष से पूरी तरह निकलेगा।`),
          t('The whole span is a little over seven and a half years here, because Saturn turns back for some months almost every year and crosses a border more than once.', 'यह अवधि यहाँ साढ़े सात वर्ष से कुछ अधिक है, क्योंकि शनि लगभग हर वर्ष कुछ महीने वक्री रहता है और सीमा एक से अधिक बार पार करता है।'),
        ];
      })(),
    },
    tables: [{
      caption: t('Sade Sati dates for all twelve Moon signs', 'सभी बारह चंद्र राशियों की साढ़े साती की तिथियाँ'),
      intro: t('The present period, or the next one if none is running. The dates are worked out from the movement of Saturn with the Lahiri ayanamsa.', 'अभी की अवधि, या न चल रही हो तो अगली। तिथियाँ लाहिरी अयनांश और शनि की गति से निकाली गई हैं।'),
      head: [t('Moon sign', 'चंद्र राशि'), t('Today', 'आज'), t('From and to', 'कब से कब तक')],
      rows,
      note: t('Use your Moon sign, not the Sun sign of Western horoscopes.', 'अपनी चंद्र राशि देखें, पश्चिमी राशिफल की सूर्य राशि नहीं।'),
    }],
    sections: [
      {
        heading: t('The three parts are not the same', 'तीनों भाग एक जैसे नहीं होते'),
        paragraphs: [
          t('In the first part Saturn is in the sign before your Moon, and tradition speaks of spending, travel and poor sleep. In the second it crosses the Moon sign itself, and the mind and the daily duties are said to feel heavy. In the third it is in the next sign, and money and family talks take centre stage. Each part lasts about two and a half years.', 'पहले भाग में शनि चंद्र से पिछली राशि में होता है, और परंपरा खर्च, यात्रा और कम नींद की बात करती है। दूसरे में वह चंद्र राशि पर होता है, और मन तथा रोज़ के दायित्व भारी लगते हैं, ऐसा कहा जाता है। तीसरे में वह अगली राशि में होता है, और धन तथा परिवार की बातें प्रमुख रहती हैं। हर भाग लगभग ढाई वर्ष का होता है।'),
        ],
      },
      {
        heading: t('Keep it in proportion', 'इसे संतुलित दृष्टि से देखें'),
        paragraphs: [
          t('At any moment three of the twelve Moon signs are in Sade Sati, which is about one person in four. People marry, pass examinations and build businesses in these years. Saturn stands for patience, routine and honest work, so those are the traditional advice. Anyone who sells an expensive ritual by frightening you is not following that tradition.', 'हर समय बारह में से तीन चंद्र राशियाँ साढ़े साती में होती हैं, यानी लगभग हर चौथा व्यक्ति। लोग इन वर्षों में विवाह करते हैं, परीक्षाएँ पास करते हैं और व्यापार खड़े करते हैं। शनि धैर्य, नियम और ईमानदार काम का प्रतीक है, इसलिए परंपरा यही सलाह देती है। जो डराकर महँगा अनुष्ठान बेचे वह इस परंपरा का पालन नहीं कर रहा।'),
          t('If you feel low for weeks, sleep badly or have a health worry, see a doctor whatever Saturn is doing.', 'कई सप्ताह मन उदास रहे, नींद न आए या स्वास्थ्य की चिंता हो, तो शनि कहीं भी हो, डॉक्टर से मिलें।'),
        ],
      },
    ],
  };
};

const kalsarp: GuideMaker = (l) => {
  const { t, p } = pick(l);
  return {
    example: {
      heading: t('Worked example: one planet decides', 'उदाहरण: एक ग्रह से निर्णय'),
      steps: [
        t('Say Rahu is at 10° Aries, so Ketu is exactly opposite at 10° Libra.', 'मान लें राहु मेष के 10° पर है, तो केतु ठीक सामने तुला के 10° पर है।'),
        t('Six planets lie between Aries and Libra. The Moon is at 12° Libra.', 'छह ग्रह मेष और तुला के बीच हैं। चंद्र तुला के 12° पर है।'),
        t('The Moon is two degrees past Ketu, on the other side of the line. There is no Kaal Sarp Dosha, even though Moon and Ketu share a sign.', 'चंद्र केतु से दो अंश आगे, रेखा के दूसरी ओर है। चंद्र और केतु एक ही राशि में हैं, फिर भी काल सर्प दोष नहीं है।'),
      ],
    },
    tables: [{
      caption: t('The twelve types, named by the house of Rahu', 'बारह प्रकार, राहु के भाव के अनुसार'),
      head: [t('Type', 'प्रकार'), t('Rahu and Ketu in', 'राहु और केतु'), t('What tradition links it with', 'परंपरा किससे जोड़ती है')],
      rows: Object.values(KALSARP_TYPES).map((k) => [p(k.name), t(`House ${k.rahuHouse} and ${k.ketuHouse}`, `भाव ${k.rahuHouse} और ${k.ketuHouse}`), p(k.effects).replace(/^Tradition links this type with /, '').replace(/^परंपरा इस प्रकार को /, '').replace(/ से जोड़ती है।$/, '')]),
    }],
    sections: [
      {
        heading: t('What the old books say, and what they do not', 'पुराने ग्रंथ क्या कहते हैं और क्या नहीं'),
        paragraphs: [
          t('The well-known classical works on birth charts, such as the Brihat Jataka, do not describe a dosha by this name. It became popular much later. Many astrologers use it, and others set it aside. We show the result because so many people are told they have it, and we show the rule openly so you can check it yourself.', 'जन्म कुंडली के प्रसिद्ध शास्त्रीय ग्रंथ, जैसे बृहज्जातक, इस नाम के दोष का वर्णन नहीं करते। यह बहुत बाद में लोकप्रिय हुआ। कई ज्योतिषी इसे मानते हैं और कई नहीं। हम परिणाम इसलिए दिखाते हैं कि बहुत से लोगों को यह दोष बताया जाता है, और नियम खुलकर बताते हैं ताकि आप स्वयं जाँच सकें।'),
        ],
      },
      {
        heading: t('Why results differ between websites', 'वेबसाइटों के परिणाम अलग क्यों होते हैं'),
        paragraphs: [
          t('Some tools look only at houses and call it a dosha when all planets fall between the two signs. Ours compares exact degrees, so a planet a little past Rahu or Ketu breaks it. Others report a “partial” Kaal Sarp when one planet is outside. By the rule itself that is not the dosha, and we say so.', 'कुछ टूल केवल भाव देखते हैं और सभी ग्रह दोनों राशियों के बीच हों तो दोष कहते हैं। हमारा टूल अंश मिलाता है, इसलिए राहु या केतु से थोड़ा आगे निकला ग्रह भी इसे भंग करता है। कुछ टूल एक ग्रह बाहर होने पर “आंशिक” काल सर्प बताते हैं। नियम के अनुसार वह दोष नहीं है, और हम यही कहते हैं।'),
          t('You do not need to spend a large sum. The simple traditional acts are prayer to Shiva, charity and steady conduct, and all of them are free.', 'बड़ी राशि खर्च करने की आवश्यकता नहीं। सरल पारंपरिक उपाय हैं शिव की पूजा, दान और संयमित आचरण, और ये सब बिना शुल्क के हैं।'),
        ],
      },
    ],
  };
};

const manglik: GuideMaker = (l) => {
  const { t, p } = pick(l);
  return {
    tables: [{
      caption: t('The six houses that count, and why', 'गिने जाने वाले छह भाव और कारण'),
      intro: t('Mars is counted from the rising sign, from the Moon and from Venus.', 'मंगल को लग्न से, चंद्र से और शुक्र से गिना जाता है।'),
      head: [t('Mars in', 'मंगल'), t('What tradition watches for', 'परंपरा किस पर ध्यान देती है')],
      rows: Object.entries(HOUSE_EFFECTS).map(([house, text]) => [t(`${nth(Number(house), 'en')} house`, `भाव ${house}`), p(text)]),
      note: t('Six of twelve houses count and there are three starting points, so most people have at least one mark. That is why the cancellations matter.', 'बारह में से छह भाव गिने जाते हैं और आरंभ के तीन स्थान हैं, इसलिए अधिकतर लोगों में कम से कम एक संकेत मिलता है। इसी कारण भंग के नियम महत्वपूर्ण हैं।'),
    }],
    sections: [],
  };
};

const pitra: GuideMaker = (l) => {
  const { t, p } = pick(l);
  return {
    tables: [{
      caption: t('The seven signs the tool checks', 'टूल जिन सात संकेतों की जाँच करता है'),
      head: [t('Sign in the chart', 'कुंडली का संकेत'), t('Weight', 'महत्व'), t('How it is read', 'कैसे पढ़ा जाता है')],
      rows: Object.values(PITRA_SIGNS).map((s) => [p(s.name), s.main ? t('Main', 'मुख्य') : t('Supporting', 'सहायक'), p(s.description)]),
      note: t('Without a main sign the tool does not report Pitra dosha.', 'कोई मुख्य संकेत न हो तो टूल पितृ दोष नहीं बताता।'),
    }],
    sections: [],
  };
};

const yogaTable = (l: Locale, only?: 'raj'): Guide['tables'][number] => {
  const { t, p } = pick(l);
  return {
    caption: only ? t('The Raj Yogas this tool looks for', 'यह टूल जिन राजयोगों की जाँच करता है') : t('Every yoga this tool looks for, with its rule', 'यह टूल जिन योगों की जाँच करता है, नियम सहित'),
    intro: t('A kendra is the 1st, 4th, 7th or 10th house.', 'केंद्र का अर्थ है पहला, चौथा, सातवाँ या दसवाँ भाव।'),
    head: [t('Yoga', 'योग'), t('How it is formed', 'कैसे बनता है')],
    rows: Object.values(YOGA_TEXTS).filter((y) => !only || y.category === only).map((y) => [p(y.name), p(y.rule)]),
  };
};
const rajYoga: GuideMaker = (l) => ({ tables: [yogaTable(l, 'raj')], sections: [] });
const allYogas: GuideMaker = (l) => {
  const { t } = pick(l);
  return {
    example: {
      heading: t('Worked example: Gaja Kesari Yoga', 'उदाहरण: गजकेसरी योग'),
      steps: [
        t('The Moon is in Gemini and Jupiter in Virgo.', 'चंद्र मिथुन में और गुरु कन्या में है।'),
        t('From Gemini to Virgo is four signs, both included, so Jupiter is in the 4th from the Moon. The yoga is formed.', 'मिथुन से कन्या चार राशियाँ हैं, दोनों को मिलाकर, इसलिए गुरु चंद्र से चौथे भाव में है। योग बनता है।'),
        t('Now its strength: is Jupiter in its own or exalted sign, is it hidden by the Sun, is it in the 6th, 8th or 12th house? The tool grades it strong, average or weak on these points.', 'अब इसका बल: गुरु अपनी या उच्च राशि में है या नहीं, सूर्य से अस्त है या नहीं, छठे, आठवें या बारहवें भाव में है या नहीं? टूल इन्हीं बातों से इसे प्रबल, सामान्य या कमज़ोर बताता है।'),
      ],
    },
    tables: [yogaTable(l)],
    sections: [
      {
        heading: t('A yoga is a pattern, not a promise', 'योग एक संरचना है, वचन नहीं'),
        paragraphs: [
          t('A yoga is a named arrangement of two or more planets. Hundreds are described in old books, and most charts have several good and several difficult ones. Counting them says little. What matters is how strong the planets are and whether their period is running.', 'योग दो या अधिक ग्रहों की एक नाम वाली व्यवस्था है। पुराने ग्रंथों में सैकड़ों योग हैं, और अधिकतर कुंडलियों में कई अच्छे और कई कठिन योग होते हैं। उन्हें गिनने से बहुत कम पता चलता है। महत्व इस बात का है कि ग्रह कितने बलवान हैं और उनकी दशा चल रही है या नहीं।'),
          t('The tool therefore shows three things for each yoga: how it was formed in your chart, how strong it is, and when the planets that form it next run their period.', 'इसलिए टूल हर योग के लिए तीन बातें दिखाता है: वह आपकी कुंडली में कैसे बना, कितना बलवान है, और उसे बनाने वाले ग्रहों की अगली अवधि कब है।'),
        ],
      },
      {
        heading: t('About the difficult yogas', 'कठिन योगों के बारे में'),
        paragraphs: [
          t('Guru Chandal (Jupiter with Rahu or Ketu) is read as a mind that questions teachers and customs. Angarak (Mars with Rahu or Ketu) is read as heat and hurry. Both describe a temper that can be put to good use: research for the first, sport or engineering for the second. They are not a sentence on anyone’s life.', 'गुरु चांडाल (गुरु के साथ राहु या केतु) को गुरुओं और परंपरा पर प्रश्न करने वाला मन माना जाता है। अंगारक (मंगल के साथ राहु या केतु) को आवेश और जल्दबाज़ी। दोनों ऐसे स्वभाव बताते हैं जिनका अच्छा उपयोग हो सकता है: पहले का शोध में, दूसरे का खेल या इंजीनियरिंग में। ये किसी के जीवन पर निर्णय नहीं हैं।'),
        ],
      },
      {
        heading: t('Exchange yogas', 'परिवर्तन योग'),
        paragraphs: [
          t('Two planets exchange signs when each stands in a sign ruled by the other, for example Mars in Taurus and Venus in Aries. The two houses they rule are then read together. Between good houses it is called Maha Parivartan, with the 3rd house Khala, and with the 6th, 8th or 12th Dainya.', 'जब दो ग्रह एक-दूसरे की राशि में हों, जैसे मंगल वृषभ में और शुक्र मेष में, तो वे राशि परिवर्तन करते हैं। तब उनके दोनों भाव साथ पढ़े जाते हैं। अच्छे भावों के बीच इसे महा परिवर्तन, तीसरे भाव के साथ खल और छठे, आठवें या बारहवें के साथ दैन्य कहते हैं।'),
        ],
      },
    ],
  };
};

const marriage: GuideMaker = (l) => {
  const { t, p } = pick(l);
  // Rohini, 2nd quarter, with Hasta, 1st quarter.
  const r = matchMoons(longitudeOfQuarter(3, 1), longitudeOfQuarter(12, 0));
  return {
    example: {
      heading: t('Worked example: groom Rohini, bride Hasta', 'उदाहरण: वर रोहिणी, वधू हस्त'),
      steps: [
        ...r.kootas.map((k) => t(`${k.name.en} (${k.about.en.toLowerCase()}): groom ${k.groom.en}, bride ${k.bride.en}. ${k.points} of ${k.maxPoints}.`, `${k.name.hi} (${k.about.hi}): वर ${k.groom.hi}, वधू ${k.bride.hi}। ${k.maxPoints} में से ${k.points}।`)),
        t(`Total: ${r.verdict.en}`, `कुल: ${r.verdict.hi}`),
      ],
    },
    tables: [{
      caption: t('The eight parts of the 36 points', '36 गुणों के आठ भाग'),
      head: [t('Koota', 'कूट'), t('What it compares', 'क्या मिलाता है'), t('Points', 'अंक')],
      rows: r.kootas.map((k) => [p(k.name), p(k.about), String(k.maxPoints)]),
      note: t('The last three, Gana, Bhakoot and Nadi, hold 21 of the 36 points. That is why one zero there changes the total so much.', 'अंतिम तीन, गण, भकूट और नाड़ी, में 36 में से 21 अंक हैं। इसलिए वहाँ एक शून्य से योग बहुत बदल जाता है।'),
    }],
    sections: [
      {
        heading: t('When a dosha is set aside', 'दोष कब नहीं माना जाता'),
        paragraphs: [
          t('Nadi dosha arises when both partners have the same Nadi. Tradition sets it aside when they share the birth star but not the Moon sign, share the star but not the quarter, or share the Moon sign but not the star. Bhakoot dosha is set aside when the two Moon signs have the same ruler or rulers who are friends. The tool checks these for you and names the one that applies.', 'दोनों की नाड़ी एक हो तो नाड़ी दोष बनता है। परंपरा इसे तब नहीं मानती जब नक्षत्र एक हो पर राशि अलग, नक्षत्र एक हो पर चरण अलग, या राशि एक हो पर नक्षत्र अलग। दोनों राशियों का स्वामी एक हो या स्वामी आपस में मित्र हों तो भकूट दोष नहीं माना जाता। टूल यह जाँचता है और जो अपवाद लागू हो उसका नाम बताता है।'),
        ],
      },
      {
        heading: t('Is 18 a pass mark?', 'क्या 18 उत्तीर्ण अंक है?'),
        paragraphs: [
          t('Eighteen is half of 36 and is the number families usually ask for. It is a custom for opening a conversation. A couple with 17 points is not doomed and a couple with 30 is not safe. After the points, tradition looks at Mars in both charts, at the 7th house and at the periods that are running. Before all of that come respect, honesty, shared plans and the free consent of both.', 'अठारह 36 का आधा है और परिवार प्रायः यही संख्या देखते हैं। यह बात आगे बढ़ाने की परंपरा है। 17 अंक वाला जोड़ा अभागा नहीं और 30 वाला सुरक्षित नहीं। अंकों के बाद परंपरा दोनों कुंडलियों में मंगल, सातवाँ भाव और चल रही दशा देखती है। इन सबसे पहले हैं सम्मान, ईमानदारी, साझा योजनाएँ और दोनों की स्वतंत्र सहमति।'),
          t('Nadi is sometimes presented as a medical test. It is not one. For questions about inherited conditions such as thalassaemia, ask a doctor for a blood test before marriage.', 'नाड़ी को कभी-कभी चिकित्सा जाँच की तरह बताया जाता है। यह ऐसी जाँच नहीं है। थैलेसीमिया जैसे वंशानुगत रोगों के प्रश्न के लिए विवाह से पहले डॉक्टर से रक्त जाँच कराएँ।'),
        ],
      },
      {
        heading: t('Matching by name when the birth details are lost', 'जन्म विवरण न हो तो नाम से मिलान'),
        paragraphs: [
          t('Traditionally the first sound of a name comes from the birth star. If your name was given that way, the sound leads back to the star and the matching works. If it was chosen freely, the result describes the name and not the person. Use birth details whenever you have them.', 'परंपरा में नाम का पहला अक्षर जन्म नक्षत्र से आता है। आपका नाम ऐसे रखा गया हो तो अक्षर से नक्षत्र मिल जाता है और मिलान सही रहता है। नाम स्वतंत्र रूप से चुना गया हो तो परिणाम नाम का है, व्यक्ति का नहीं। जन्म विवरण हो तो वही भरें।'),
        ],
      },
    ],
  };
};

const marriageTiming: GuideMaker = (l) => {
  const { t } = pick(l);
  return {
    tables: [{
      caption: t('The marriage house for each rising sign', 'हर लग्न का विवाह भाव'),
      intro: t('The 7th sign from the rising sign is the house of marriage. The periods of its ruler, and of Venus, are looked at first.', 'लग्न से सातवीं राशि विवाह का भाव है। सबसे पहले उसके स्वामी और शुक्र की अवधि देखी जाती है।'),
      head: [t('Rising sign', 'लग्न'), t('7th house', 'सातवाँ भाव'), t('Its ruler', 'उसका स्वामी')],
      rows: ZODIAC_SIGNS.map((s) => [s.name[l], sign(s.index + 6, l), lord(s.index + 6, l)]),
    }],
    sections: [
      {
        heading: t('How strongly each planet is tied to marriage', 'हर ग्रह विवाह से कितना जुड़ा है'),
        paragraphs: [
          t('The tool gives points to planets. Three points go to the ruler of the 7th house, to any planet standing in it and to Venus. Two go to a planet that stands with the 7th ruler or looks at the 7th house. One goes to the rulers of the 2nd and 11th houses and to the ruler of the 7th sign from the Moon. A sub-period counts as strong when its own planet has at least three points, the main period’s planet at least two, and Jupiter and Saturn agree for two months or more.', 'टूल ग्रहों को अंक देता है। सातवें भाव के स्वामी को, उसमें बैठे ग्रह को और शुक्र को तीन अंक मिलते हैं। सातवें के स्वामी के साथ बैठे या सातवें भाव को देखने वाले ग्रह को दो। दूसरे और ग्यारहवें भाव के स्वामी को और चंद्र से सातवीं राशि के स्वामी को एक। कोई अंतर्दशा तब प्रबल मानी जाती है जब उसके ग्रह के कम से कम तीन अंक हों, महादशा के ग्रह के कम से कम दो, और गुरु तथा शनि दो महीने या अधिक सहमत हों।'),
        ],
      },
      {
        heading: t('Use the answer gently', 'उत्तर का सहज उपयोग करें'),
        paragraphs: [
          t('A favourable period is a good time to meet people and talk to families. It does not order anyone to marry, and a quiet period does not forbid it. Please do not hurry a decision because a window is about to close: several windows come in every ten years, and the tool lists the next ones. In India the legal age is 21 for men and 18 for women, and the search here starts at 21 for everyone.', 'अनुकूल अवधि लोगों से मिलने और परिवारों से बात करने का अच्छा समय है। यह किसी को विवाह का आदेश नहीं देती, और शांत अवधि मना नहीं करती। अवधि समाप्त होने के डर से निर्णय में जल्दी न करें: हर दस वर्ष में ऐसी कई अवधियाँ आती हैं, और टूल अगली अवधियाँ भी दिखाता है। भारत में विवाह की कानूनी आयु पुरुष के लिए 21 और स्त्री के लिए 18 वर्ष है, और यहाँ खोज सबके लिए 21 से आरंभ होती है।'),
        ],
      },
    ],
  };
};

const gemstone: GuideMaker = (l) => {
  const { t, p } = pick(l);
  return {
    tables: [{
      caption: t('The nine stones and how each is worn', 'नौ रत्न और उन्हें पहनने की विधि'),
      head: [t('Planet', 'ग्रह'), t('Stone', 'रत्न'), t('Metal', 'धातु'), t('Finger', 'उँगली'), t('First worn on', 'पहनने का दिन')],
      rows: PLANETS.map((g) => [p(GRAHA_NAMES[g]), p(GEMSTONES[g].name), p(GEMSTONES[g].metal), p(GEMSTONES[g].finger), p(GEMSTONES[g].day)]),
      note: t('The table tells you how a stone is worn. Whether it suits you depends on your rising sign, which is what the tool checks.', 'तालिका बताती है कि रत्न कैसे पहना जाता है। वह आपके लिए है या नहीं, यह लग्न पर निर्भर है, और टूल यही जाँचता है।'),
    }],
    sections: [],
  };
};

const career: GuideMaker = (l) => {
  const { t, p } = pick(l);
  return {
    tables: [{
      caption: t('Planets and the work they stand for', 'ग्रह और उनसे जुड़े काम'),
      intro: t('The tool gives most weight to the ruler of your 10th house and to planets standing in it.', 'टूल सबसे अधिक महत्व आपके दसवें भाव के स्वामी और उसमें बैठे ग्रहों को देता है।'),
      head: [t('Planet', 'ग्रह'), t('Kinds of work', 'काम के प्रकार')],
      rows: PLANETS.map((g) => [p(GRAHA_NAMES[g]), FIELDS[g].map(p).join(', ')]),
    }],
    sections: [],
  };
};

const muhurat: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const SEASON: Record<string, [string, string]> = {
    kharmas: ['Kharmas', 'खरमास'], chaturmas: ['Chaturmas', 'चातुर्मास'], adhika: ['Adhik Maas', 'अधिक मास'], combust: ['Venus or Jupiter hidden', 'शुक्र या गुरु अस्त'],
    'pitru-paksha': ['Pitru Paksha', 'पितृ पक्ष'], 'house-months': ['months not used for house work', 'गृह कार्य के वर्जित मास'],
  };
  const dayName = (i: number) => p(WEEKDAYS[i].name);
  return {
    example: {
      heading: t('How one day is worked out', 'एक दिन की गणना कैसे होती है'),
      steps: [
        t('Take sunrise and sunset for your city. In Jaipur and in Kolkata they differ by almost an hour.', 'अपने शहर का सूर्योदय और सूर्यास्त लें। जयपुर और कोलकाता में लगभग एक घंटे का अंतर है।'),
        t('Divide the day into eight equal parts. One of them is Rahu Kaal: on Monday the second, on Saturday the third, on Friday the fourth, on Wednesday the fifth, on Thursday the sixth, on Tuesday the seventh, on Sunday the eighth.', 'दिन को आठ बराबर भागों में बाँटें। एक भाग राहु काल है: सोमवार को दूसरा, शनिवार को तीसरा, शुक्रवार को चौथा, बुधवार को पाँचवाँ, गुरुवार को छठा, मंगलवार को सातवाँ, रविवार को आठवाँ।'),
        t('Find the hours when tithi, star, yoga and karana all suit the work, and take Rahu Kaal, Yamaganda and Gulika Kaal out of them.', 'वे घंटे खोजें जब तिथि, नक्षत्र, योग और करण सभी कार्य के अनुकूल हों, और उनमें से राहु काल, यमगंड और गुलिक काल हटा दें।'),
        t('What is left, if it lasts at least half an hour, is shown as a Muhurat.', 'जो बचे और कम से कम आधे घंटे का हो, वही मुहूर्त दिखाया जाता है।'),
      ],
    },
    tables: [{
      caption: t('What is asked for each occasion', 'हर अवसर के लिए क्या देखा जाता है'),
      head: [t('Occasion', 'अवसर'), t('Best days', 'उत्तम दिन'), t('Left out', 'वर्जित दिन'), t('Closed seasons', 'वर्जित काल')],
      rows: MUHURAT_RULES.filter((r) => r.stars.length).map((r) => [p(r.name), r.bestDays.map(dayName).join(', '), r.avoidDays.map(dayName).join(', ') || '–', r.avoidSeasons.map((s) => t(...SEASON[s])).join(', ') || '–']),
      note: t('Chaturthi, Navami, Chaturdashi and Amavasya are left out for all of these.', 'इन सबके लिए चतुर्थी, नवमी, चतुर्दशी और अमावस्या छोड़ी जाती हैं।'),
    }],
    sections: [
      {
        heading: t('Excellent, good or acceptable', 'उत्तम, अच्छा या स्वीकार्य'),
        paragraphs: [
          t('Every time that is shown has already passed the rules. The grade adds three extra points: a tithi held to be especially good, one of the best weekdays, and the bright half of the month with a good yoga. All three make it excellent, two make it good, and one or none leaves it acceptable. An acceptable time is fully usable.', 'जो भी समय दिखता है वह सभी नियम पहले ही पूरा कर चुका है। श्रेणी तीन अतिरिक्त बातों से बनती है: विशेष शुभ तिथि, उत्तम वार, और शुक्ल पक्ष के साथ शुभ योग। तीनों हों तो उत्तम, दो हों तो अच्छा, एक या कोई नहीं तो स्वीकार्य। स्वीकार्य समय भी पूरी तरह उपयोगी है।'),
        ],
      },
      {
        heading: t('When there is no time to choose', 'जब समय चुनना संभव न हो'),
        paragraphs: [
          t('Abhijit Muhurat, the middle part of the day around local noon, is the traditional answer. It comes every day and is used for nearly everything except on Wednesdays. Medical treatment, examinations, travel for an emergency and court dates never wait for a Muhurat.', 'दिन के मध्य, स्थानीय दोपहर के आसपास का अभिजीत मुहूर्त इसका पारंपरिक उत्तर है। यह रोज़ आता है और बुधवार को छोड़कर लगभग हर काम में लिया जाता है। इलाज, परीक्षा, आपात यात्रा और अदालत की तारीख कभी मुहूर्त की प्रतीक्षा नहीं करते।'),
          t('For a wedding, the birth charts of both partners and the rising sign of the hour are also considered. The dates here are the general list from which a family priest makes the final choice.', 'विवाह के लिए दोनों की जन्म कुंडली और उस घड़ी का लग्न भी देखा जाता है। यहाँ की तिथियाँ सामान्य सूची हैं, जिनमें से परिवार के पंडित अंतिम चुनाव करते हैं।'),
        ],
      },
    ],
  };
};

const roomAdvisor: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const advice = getAllRoomTypes().map((r) => ({ room: r, sides: getAllDirections().map((d) => ({ name: short(p(d.name)), suits: getRoomVastuAdvice({ roomType: r.type, currentDirection: d.direction }).currentSuitability })) }));
  const sides = (a: (typeof advice)[number], kind: string) => a.sides.filter((s) => s.suits === kind).map((s) => s.name).join(', ') || '–';
  return {
    example: {
      heading: t('How to find the direction of a room', 'कमरे की दिशा कैसे जानें'),
      steps: [
        t('Stand in the middle of the home, not in the room itself.', 'घर के बीच में खड़े हों, कमरे में नहीं।'),
        t('Open the compass on your phone and hold it flat, away from steel cupboards and large appliances.', 'फ़ोन का कंपास खोलें और उसे समतल रखें, लोहे की अलमारी और बड़े उपकरणों से दूर।'),
        t('Turn towards the middle of the room and read the compass. 0° is north, 90° east, 180° south and 270° west.', 'कमरे के मध्य की ओर मुड़ें और कंपास पढ़ें। 0° उत्तर, 90° पूर्व, 180° दक्षिण और 270° पश्चिम है।'),
        t('Each of the eight directions covers 45°. A reading of 130° is south-east, because south-east runs from 112° to 157°.', 'आठ दिशाओं में हर एक 45° की है। 130° दक्षिण-पूर्व है, क्योंकि दक्षिण-पूर्व 112° से 157° तक है।'),
      ],
    },
    tables: [{
      caption: t('Every room and its directions', 'हर कमरा और उसकी दिशाएँ'),
      head: [t('Room', 'कमरा'), t('Best', 'सर्वोत्तम'), t('Good', 'अच्छी'), t('Acceptable', 'स्वीकार्य'), t('Usually avoided', 'प्रायः वर्जित')],
      rows: advice.map((a) => [p(a.room.name), sides(a, 'ideal'), sides(a, 'good'), sides(a, 'acceptable'), sides(a, 'avoid')]),
    }],
    sections: [
      {
        heading: t('The reasons behind the places', 'इन स्थानों के पीछे का विचार'),
        paragraphs: [
          t('People often explain these rules by the Indian climate. Morning light comes from the east and north-east, which is pleasant for prayer and study. The south and west get the hottest sun of the afternoon, so thick walls, stores and the main bedroom with its heavy furniture were placed there. Smoke and heat from a south-east kitchen were thought to be carried away from the house. In another climate the practical reason may be different even where the tradition is the same.', 'लोग प्रायः इन नियमों को भारतीय जलवायु से समझाते हैं। सुबह की रोशनी पूर्व और उत्तर-पूर्व से आती है, जो पूजा और पढ़ाई के लिए सुखद है। दक्षिण और पश्चिम में दोपहर की सबसे तेज़ धूप आती है, इसलिए मोटी दीवारें, भंडार और भारी सामान वाला मुख्य शयनकक्ष वहाँ रखे गए। माना जाता था कि दक्षिण-पूर्व की रसोई का धुआँ और गर्मी घर से दूर जाती है। दूसरी जलवायु में परंपरा वही रहे तो भी व्यावहारिक कारण अलग हो सकता है।'),
        ],
      },
      {
        heading: t('Living in a flat you cannot change', 'फ़्लैट, जिसे बदला नहीं जा सकता'),
        paragraphs: [
          t('Few flats match the table. Begin with what costs nothing: clear the north-east corner, mend dripping taps, let daylight in, keep the centre of the home open and place heavy cupboards on the south or west wall. Next come the colours and the placing of the bed, the stove and the desk. Breaking a wall is the last step, and never one to take on the word of a website. A load-bearing wall needs a structural engineer and the permission of the society.', 'बहुत कम फ़्लैट इस तालिका से मेल खाते हैं। पहले वह करें जिसमें खर्च नहीं: उत्तर-पूर्व का कोना खाली और साफ़ रखें, टपकते नल ठीक करें, धूप आने दें, घर का मध्य खुला रखें और भारी अलमारी दक्षिण या पश्चिम की दीवार पर रखें। फिर रंग और पलंग, चूल्हे तथा मेज़ का स्थान। दीवार तोड़ना अंतिम कदम है, और किसी वेबसाइट के कहने पर कभी नहीं। भार उठाने वाली दीवार के लिए स्ट्रक्चरल इंजीनियर और सोसायटी की अनुमति चाहिए।'),
        ],
      },
    ],
  };
};

export const ASTROLOGY_GUIDES: Record<string, GuideMaker> = {
  'moon-sign': moonSign, lagna, nakshatra, mahadasha, kundli, 'sade-sati': sadeSati, 'kalsarp-dosha': kalsarp, manglik, 'pitra-dosha': pitra,
  'raj-yoga': rajYoga, 'yoga-calculator': allYogas, 'marriage-matching': marriage, 'marriage-timing-predictor': marriageTiming,
  'gemstone-recommender': gemstone, 'career-predictor': career, 'muhurat-finder': muhurat, 'room-advisor': roomAdvisor,
};
