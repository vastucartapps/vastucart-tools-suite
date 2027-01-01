import type { ToolCategory } from '@/config/tools';
import { pick, type GuideTable, type Locale, type Text } from './types';

/** What a visitor wants to know, and what they need in hand, for every tool that is open. */
type Entry = { slug: string; name: Text; asks: Text; needs: Text };
const e = (slug: string, name: [string, string], asks: [string, string], needs: [string, string]): Entry => ({
  slug, name: { en: name[0], hi: name[1] }, asks: { en: asks[0], hi: asks[1] }, needs: { en: needs[0], hi: needs[1] },
});
const BIRTH: [string, string] = ['Date, time and place of birth', 'जन्म तिथि, समय और स्थान'];
const DATE: [string, string] = ['Date of birth', 'जन्म तिथि'];

export const DIRECTORY: Record<ToolCategory, Entry[]> = {
  astrology: [
    e('kundli', ['Kundli', 'कुंडली'], ['What does my whole birth chart look like?', 'मेरी पूरी जन्म कुंडली कैसी है?'], BIRTH),
    e('moon-sign', ['Moon sign', 'चंद्र राशि'], ['Which sign was the Moon in when I was born?', 'मेरे जन्म पर चंद्र किस राशि में था?'], ['Date and place, time if known', 'तिथि और स्थान, समय पता हो तो']),
    e('nakshatra', ['Nakshatra', 'नक्षत्र'], ['What is my birth star, and which name sound goes with it?', 'मेरा जन्म नक्षत्र और नाम अक्षर क्या है?'], ['Date and place, time if known', 'तिथि और स्थान, समय पता हो तो']),
    e('lagna', ['Lagna', 'लग्न'], ['Which sign was rising?', 'जन्म के समय कौन सी राशि उदय हो रही थी?'], BIRTH),
    e('mahadasha', ['Mahadasha', 'महादशा'], ['Which planet’s period am I in, and what comes next?', 'मेरी कौन सी दशा चल रही है और आगे क्या है?'], BIRTH),
    e('raj-yoga', ['Raj Yoga', 'राजयोग'], ['Does my chart have combinations for position and success?', 'क्या मेरी कुंडली में पद और सफलता के योग हैं?'], BIRTH),
    e('yoga-calculator', ['All yogas', 'सभी योग'], ['Which good, difficult and exchange yogas do I have?', 'मेरी कुंडली में कौन से शुभ, कठिन और परिवर्तन योग हैं?'], BIRTH),
    e('sade-sati', ['Sade Sati', 'साढ़े साती'], ['Is Saturn’s seven and a half year period on, and when does it end?', 'क्या साढ़े साती चल रही है और कब समाप्त होगी?'], ['Moon sign or birth details', 'चंद्र राशि या जन्म विवरण']),
    e('manglik', ['Manglik', 'मांगलिक'], ['Am I Manglik, and is it cancelled?', 'क्या मैं मांगलिक हूँ, और क्या दोष भंग होता है?'], BIRTH),
    e('kalsarp-dosha', ['Kaal Sarp', 'काल सर्प'], ['Are all planets on one side of Rahu and Ketu?', 'क्या सभी ग्रह राहु-केतु के एक ओर हैं?'], BIRTH),
    e('pitra-dosha', ['Pitra dosha', 'पितृ दोष'], ['Does my chart show the signs linked with ancestors?', 'क्या कुंडली में पितरों से जुड़े संकेत हैं?'], BIRTH),
    e('marriage-matching', ['Kundali matching', 'कुंडली मिलान'], ['How many of the 36 points do two people share?', 'दो लोगों के 36 में से कितने गुण मिलते हैं?'], ['Birth details of both, or both names', 'दोनों के जन्म विवरण या नाम']),
    e('marriage-timing-predictor', ['Marriage timing', 'विवाह का समय'], ['Which years favour marriage?', 'विवाह के लिए कौन से वर्ष अनुकूल हैं?'], BIRTH),
    e('career-predictor', ['Career', 'करियर'], ['What kind of work suits my chart?', 'मेरी कुंडली के अनुसार कौन सा काम उपयुक्त है?'], BIRTH),
    e('gemstone-recommender', ['Gemstone', 'रत्न'], ['Which stone suits my rising sign, and which to avoid?', 'मेरे लग्न के लिए कौन सा रत्न उपयुक्त है और कौन सा नहीं?'], BIRTH),
  ],
  numerology: [
    e('life-path-number', ['Life Path', 'मूलांक और भाग्यांक'], ['What is the main number of my birth date?', 'मेरी जन्म तिथि का मुख्य अंक क्या है?'], DATE),
    e('lucky-number', ['Lucky number', 'शुभ अंक'], ['Which numbers and dates suit me?', 'मेरे लिए कौन से अंक और तारीखें शुभ हैं?'], DATE),
    e('lo-shu-grid', ['Lo Shu Grid', 'लो शू ग्रिड'], ['Which digits of my birth date are present, repeated or missing?', 'मेरी जन्म तिथि में कौन से अंक हैं, दोहराए गए हैं या नहीं हैं?'], DATE),
    e('destiny-number', ['Destiny number', 'नामांक'], ['What does my full name add up to?', 'मेरे पूरे नाम का योग क्या है?'], ['Full name', 'पूरा नाम']),
    e('chaldean-numerology', ['Chaldean name number', 'कैल्डियन नाम अंक'], ['What is my name number in the Chaldean system?', 'कैल्डियन पद्धति में मेरा नाम अंक क्या है?'], ['Name', 'नाम']),
    e('name-correction', ['Name correction', 'नाम सुधार'], ['Would another spelling suit my birth date better?', 'क्या दूसरी वर्तनी मेरी जन्म तिथि से बेहतर मिलेगी?'], ['Name and date of birth', 'नाम और जन्म तिथि']),
    e('child-name', ['Baby name', 'शिशु का नाम'], ['Which names suit the baby and both parents?', 'कौन से नाम शिशु और माता-पिता दोनों से मेल खाते हैं?'], ['Dates of birth of baby and parents', 'शिशु और माता-पिता की जन्म तिथि']),
    e('business-name', ['Business name', 'व्यवसाय का नाम'], ['Does this company name suit its owner?', 'क्या यह कंपनी नाम मालिक के अनुकूल है?'], ['Name and owner’s date of birth', 'नाम और मालिक की जन्म तिथि']),
    e('love-compatibility-numerology', ['Love match', 'प्रेम मिलान'], ['How do the numbers of two people go together?', 'दो लोगों के अंक आपस में कैसे मिलते हैं?'], ['Two dates of birth', 'दो जन्म तिथियाँ']),
    e('lucky-mobile-number', ['Mobile number', 'मोबाइल नंबर'], ['Does this phone number suit me?', 'क्या यह फ़ोन नंबर मेरे अनुकूल है?'], ['Number and date of birth', 'नंबर और जन्म तिथि']),
    e('lucky-vehicle-number', ['Vehicle number', 'वाहन नंबर'], ['Does this number plate suit me?', 'क्या यह वाहन नंबर मेरे अनुकूल है?'], ['Plate and date of birth', 'नंबर प्लेट और जन्म तिथि']),
    e('lucky-bank-account-number', ['Bank account number', 'बैंक खाता संख्या'], ['What does my account number add up to?', 'मेरी खाता संख्या का योग क्या है?'], ['The digits', 'अंक']),
    e('lucky-color', ['Lucky colour', 'शुभ रंग'], ['Which colours go with my number?', 'मेरे अंक के साथ कौन से रंग जाते हैं?'], DATE),
    e('wealth-money-predictor', ['Wealth', 'धन'], ['How do I tend to earn, save and spend?', 'कमाने, बचाने और खर्च करने का मेरा स्वभाव कैसा है?'], DATE),
    e('bhagyodaya-year', ['Bhagyodaya', 'भाग्योदय'], ['Which ages are linked with a rise in fortune?', 'भाग्य के उदय से कौन सी आयु जुड़ी है?'], DATE),
  ],
  vastu: [
    e('room-advisor', ['Room advisor', 'कमरा सलाहकार'], ['Is this room in a good direction, and what can I do if not?', 'क्या यह कमरा सही दिशा में है, और न हो तो क्या करें?'], ['Room and its direction', 'कमरा और उसकी दिशा']),
    e('house-number', ['House number', 'मकान नंबर'], ['What does my house or flat number stand for?', 'मेरे मकान या फ़्लैट नंबर का अर्थ क्या है?'], ['The number', 'नंबर']),
  ],
  muhurat: [
    e('muhurat-finder', ['Muhurat finder', 'शुभ मुहूर्त'], ['Which days and hours suit a wedding, a new home or a purchase?', 'विवाह, गृह प्रवेश या खरीदारी के लिए कौन से दिन और घंटे शुभ हैं?'], ['Occasion, city and dates', 'अवसर, शहर और तिथियाँ']),
  ],
};

const rows = (category: ToolCategory, l: Locale) => DIRECTORY[category].map((x) => [{ text: x.name[l], href: `/tools/${x.slug}` }, x.asks[l], x.needs[l]]);
const head = (l: Locale) => (l === 'hi' ? ['टूल', 'किस प्रश्न का उत्तर', 'क्या चाहिए'] : ['Tool', 'The question it answers', 'What you need']);

export interface DirectoryGuide { title: string; tables: GuideTable[]; sections: { heading: string; paragraphs: string[] }[] }

export function categoryGuide(category: ToolCategory, l: Locale): DirectoryGuide {
  const { t } = pick(l);
  const table = (caption: string): GuideTable => ({ caption, head: head(l), rows: rows(category, l) });
  switch (category) {
    case 'astrology': return {
      title: t('Where to begin with Vedic astrology', 'वैदिक ज्योतिष में कहाँ से आरंभ करें'),
      tables: [table(t('Choose by your question', 'अपने प्रश्न के अनुसार चुनें'))],
      sections: [
        { heading: t('Three things to know first', 'पहले तीन बातें जानें'), paragraphs: [
          t('Begin with the Moon sign, the birth star and the rising sign. The Moon sign is the one Indian families mean by “rashi”, and it decides Sade Sati. The birth star is used for the name sound, for matching and for the order of your planetary periods. The rising sign decides which planet looks after which part of life.', 'चंद्र राशि, जन्म नक्षत्र और लग्न से आरंभ करें। भारतीय परिवार “राशि” से चंद्र राशि ही समझते हैं, और साढ़े साती उसी से देखी जाती है। नक्षत्र से नाम अक्षर, मिलान और दशाओं का क्रम निकलता है। लग्न तय करता है कि कौन सा ग्रह जीवन के किस भाग का स्वामी है।'),
          t('After these three, the Kundli puts everything in one place, and the Mahadasha shows when each part is likely to be felt.', 'इन तीनों के बाद कुंडली सब कुछ एक जगह दिखाती है, और महादशा बताती है कि कौन सी बात कब अनुभव हो सकती है।'),
        ] },
        { heading: t('How the calculation is done', 'गणना कैसे होती है'), paragraphs: [
          t('We work out where the Sun, the Moon and the planets stood at your birth, then move to the star zodiac with the Lahiri ayanamsa, the setting of the Indian national calendar. Rahu and Ketu are the two points where the Moon’s path crosses the Sun’s. Each sign counts as one house, starting from the rising sign.', 'हम निकालते हैं कि आपके जन्म पर सूर्य, चंद्र और ग्रह कहाँ थे, फिर लाहिरी अयनांश से निरयण राशि चक्र में लाते हैं, जो भारतीय राष्ट्रीय पंचांग का मानक है। राहु और केतु वे दो बिंदु हैं जहाँ चंद्र का पथ सूर्य के पथ को काटता है। लग्न से गिनते हुए हर राशि एक भाव मानी जाती है।'),
        ] },
        { heading: t('How much the birth time matters', 'जन्म समय कितना महत्वपूर्ण है'), paragraphs: [
          t('The rising sign changes about every two hours, the birth star about once a day and the Moon sign every two and a quarter days. So the star and the Moon sign usually survive a rough time, and the houses do not. Hospital papers are the best source.', 'लग्न लगभग हर दो घंटे में, नक्षत्र लगभग एक दिन में और चंद्र राशि सवा दो दिन में बदलती है। इसलिए अनुमानित समय में भी नक्षत्र और राशि प्रायः सही रहते हैं, भाव नहीं। अस्पताल के काग़ज़ सबसे अच्छा स्रोत हैं।'),
        ] },
        { heading: t('About the word “dosha”', '“दोष” शब्द के बारे में'), paragraphs: [
          t('A dosha is a point of caution in a chart. Manglik and Pitra dosha come with conditions that weaken or cancel them, and our tools show those beside the result. None of them decides a life, and no costly ritual is needed.', 'दोष कुंडली में सावधानी का संकेत है। मांगलिक और पितृ दोष के साथ ऐसी स्थितियाँ भी होती हैं जो उन्हें कम या समाप्त करती हैं, और हमारे टूल उन्हें परिणाम के साथ दिखाते हैं। इनमें से कोई जीवन तय नहीं करता, और महँगे अनुष्ठान की आवश्यकता नहीं।'),
        ] },
      ],
    };
    case 'numerology': return {
      title: t('Which numerology tool answers your question', 'आपके प्रश्न के लिए कौन सा अंक टूल'),
      tables: [table(t('Choose by your question', 'अपने प्रश्न के अनुसार चुनें'))],
      sections: [
        { heading: t('Three numbers that are often mixed up', 'तीन अंक जिनमें प्रायः भ्रम होता है'), paragraphs: [
          t('Mulank comes from the day of the month alone. Someone born on the 14th has Mulank 1 + 4 = 5. Bhagyank comes from the whole date, and is called the Life Path number in the West. Namank comes from the letters of the name, and is called the Destiny number.', 'मूलांक केवल जन्म के दिन से बनता है। 14 तारीख को जन्मे व्यक्ति का मूलांक 1 + 4 = 5 है। भाग्यांक पूरी तिथि से बनता है और पश्चिम में लाइफ पाथ नंबर कहलाता है। नामांक नाम के अक्षरों से बनता है और डेस्टिनी नंबर कहलाता है।'),
          t('The first two never change. The third changes with the spelling, which is why name correction exists at all.', 'पहले दो कभी नहीं बदलते। तीसरा वर्तनी के साथ बदलता है, और नाम सुधार इसी पर आधारित है।'),
        ] },
        { heading: t('Two ways to give letters a number', 'अक्षरों को अंक देने की दो विधियाँ'), paragraphs: [
          t('The Pythagorean table counts the alphabet from 1 to 9 and starts again: A is 1, I is 9, J is 1. The Chaldean table gives values from 1 to 8 by sound and keeps 9 apart. The same name often gets two different numbers. Neither is wrong; choose one and stay with it.', 'पाइथागोरियन तालिका वर्णमाला को 1 से 9 तक गिनकर फिर आरंभ करती है: A 1 है, I 9 है, J फिर 1। कैल्डियन तालिका ध्वनि के अनुसार 1 से 8 तक मान देती है और 9 को अलग रखती है। एक ही नाम के प्रायः दो अलग अंक आते हैं। कोई ग़लत नहीं; एक चुनें और उसी पर रहें।'),
        ] },
        { heading: t('Where the planets come in', 'ग्रह कहाँ से आते हैं'), paragraphs: [
          t('Indian numerology ties each digit to a planet: 1 Sun, 2 Moon, 3 Jupiter, 4 Rahu, 5 Mercury, 6 Venus, 7 Ketu, 8 Saturn and 9 Mars. When a tool says that a number suits you, it has compared the planet of that number with the planets of your Mulank and Bhagyank. The reasons are printed beside every score.', 'भारतीय अंक ज्योतिष हर अंक को एक ग्रह से जोड़ता है: 1 सूर्य, 2 चंद्र, 3 गुरु, 4 राहु, 5 बुध, 6 शुक्र, 7 केतु, 8 शनि और 9 मंगल। जब टूल कहता है कि कोई अंक आपके अनुकूल है, तो उसने उस अंक के ग्रह की तुलना आपके मूलांक और भाग्यांक के ग्रहों से की है। हर स्कोर के साथ कारण लिखे होते हैं।'),
          t('Numerology is a tradition of reading meaning into numbers. It has not been shown to predict events, so enjoy it as a mirror and not as a rule.', 'अंक ज्योतिष अंकों में अर्थ देखने की परंपरा है। इससे घटनाओं की भविष्यवाणी सिद्ध नहीं हुई है, इसलिए इसे दर्पण की तरह देखें, नियम की तरह नहीं।'),
        ] },
      ],
    };
    case 'vastu': return {
      title: t('Vastu for the home you already have', 'जिस घर में आप रहते हैं उसका वास्तु'),
      tables: [table(t('The two Vastu tools', 'दो वास्तु टूल')), {
        caption: t('The eight directions and what belongs there', 'आठ दिशाएँ और उनमें क्या उचित है'),
        head: [t('Direction', 'दिशा'), t('Guardian', 'दिक्पाल'), t('Traditional use', 'पारंपरिक उपयोग')],
        rows: [
          [t('North', 'उत्तर'), t('Kubera', 'कुबेर'), t('Living room, valuables', 'बैठक, मूल्यवान वस्तुएँ')],
          [t('North-east', 'उत्तर-पूर्व'), t('Ishana', 'ईशान'), t('Prayer, water, open space', 'पूजा, जल, खुला स्थान')],
          [t('East', 'पूर्व'), t('Indra', 'इंद्र'), t('Entrance, study, windows', 'प्रवेश, अध्ययन, खिड़कियाँ')],
          [t('South-east', 'दक्षिण-पूर्व'), t('Agni', 'अग्नि'), t('Kitchen and fire', 'रसोई और अग्नि')],
          [t('South', 'दक्षिण'), t('Yama', 'यम'), t('Bedroom, heavy storage', 'शयनकक्ष, भारी भंडार')],
          [t('South-west', 'दक्षिण-पश्चिम'), t('Nirriti', 'निर्ऋति'), t('Main bedroom', 'मुख्य शयनकक्ष')],
          [t('West', 'पश्चिम'), t('Varuna', 'वरुण'), t('Dining, children', 'भोजन, बच्चे')],
          [t('North-west', 'उत्तर-पश्चिम'), t('Vayu', 'वायु'), t('Guests, grain store', 'अतिथि, अन्न भंडार')],
        ],
      }],
      sections: [
        { heading: t('What Vastu is', 'वास्तु क्या है'), paragraphs: [
          t('Vastu Shastra is the Indian tradition of planning buildings. The Brihat Samhita of Varahamihira, from the 6th century, has a chapter on houses, and later works such as the Mayamata deal with towns and temples too. Its best known idea is that each direction suits a different use.', 'वास्तु शास्त्र भवन नियोजन की भारतीय परंपरा है। वराहमिहिर की छठी शताब्दी की बृहत्संहिता में घरों पर एक अध्याय है, और मयमत जैसे बाद के ग्रंथ नगरों और मंदिरों की भी बात करते हैं। इसका सबसे प्रसिद्ध विचार है कि हर दिशा अलग उपयोग के लिए उचित है।'),
        ] },
        { heading: t('Small changes come first', 'पहले छोटे बदलाव'), paragraphs: [
          t('Light, air, order and clean water do more for a home than any object you can buy. Our tools suggest moving a bed or a stove, changing a colour or clearing a corner before anything else. They never ask you to break a wall.', 'रोशनी, हवा, सफ़ाई और साफ़ पानी घर के लिए किसी भी खरीदी हुई वस्तु से अधिक करते हैं। हमारे टूल पहले पलंग या चूल्हा खिसकाने, रंग बदलने या कोना खाली करने का सुझाव देते हैं। वे कभी दीवार तोड़ने को नहीं कहते।'),
        ] },
      ],
    };
    default: return {
      title: t('How a Muhurat is chosen', 'मुहूर्त कैसे चुना जाता है'),
      tables: [table(t('The Muhurat tool', 'मुहूर्त टूल')), {
        caption: t('The five parts of the Panchang', 'पंचांग के पाँच अंग'),
        head: [t('Part', 'अंग'), t('What it is', 'क्या है'), t('How many', 'कितने')],
        rows: [
          [t('Tithi', 'तिथि'), t('The lunar day: each 12° the Moon gains on the Sun', 'चंद्र दिन: सूर्य से चंद्र की हर 12° की दूरी'), '30'],
          [t('Vara', 'वार'), t('The weekday, counted from sunrise', 'सप्ताह का दिन, सूर्योदय से गिना जाता है'), '7'],
          [t('Nakshatra', 'नक्षत्र'), t('The star the Moon stands in', 'वह नक्षत्र जिसमें चंद्र है'), '27'],
          [t('Yoga', 'योग'), t('The positions of Sun and Moon added together', 'सूर्य और चंद्र की स्थितियों का योग'), '27'],
          [t('Karana', 'करण'), t('Half of a tithi', 'तिथि का आधा भाग'), '11'],
        ],
      }],
      sections: [
        { heading: t('What makes a time good', 'समय शुभ कैसे बनता है'), paragraphs: [
          t('A Muhurat is a stretch of time in which all five parts suit the work. The star matters most: the Moon in Rohini suits a wedding, and in Pushya it suits a purchase but not a wedding. The hours of Rahu Kaal, Yamaganda and Gulika Kaal are then taken out.', 'मुहूर्त वह समय है जब पाँचों अंग कार्य के अनुकूल हों। नक्षत्र सबसे महत्वपूर्ण है: रोहिणी में चंद्र विवाह के लिए अच्छा है, और पुष्य में खरीदारी के लिए, पर विवाह के लिए नहीं। फिर राहु काल, यमगंड और गुलिक काल के घंटे हटा दिए जाते हैं।'),
        ] },
        { heading: t('Why your city changes the answer', 'शहर से उत्तर क्यों बदलता है'), paragraphs: [
          t('The day is counted from sunrise, and the sun rises almost an hour earlier in Kolkata than in Jaipur. Rahu Kaal moves with it. A printed calendar made for one city can therefore be wrong by many minutes in another.', 'दिन सूर्योदय से गिना जाता है, और कोलकाता में सूर्य जयपुर से लगभग एक घंटा पहले उगता है। राहु काल भी उसके साथ बदलता है। इसलिए एक शहर का छपा पंचांग दूसरे शहर में कई मिनट ग़लत हो सकता है।'),
        ] },
      ],
    };
  }
}

export function allToolsGuide(l: Locale): DirectoryGuide {
  const { t } = pick(l);
  const caption: Record<ToolCategory, string> = {
    astrology: t('Astrology: questions about the birth chart', 'ज्योतिष: जन्म कुंडली के प्रश्न'),
    numerology: t('Numerology: questions about dates, names and numbers', 'अंक ज्योतिष: तिथि, नाम और अंकों के प्रश्न'),
    vastu: t('Vastu: questions about the home', 'वास्तु: घर के प्रश्न'),
    muhurat: t('Muhurat: questions about timing', 'मुहूर्त: समय के प्रश्न'),
  };
  return {
    title: t('Find the right tool for your question', 'अपने प्रश्न के लिए सही टूल चुनें'),
    tables: (['astrology', 'numerology', 'vastu', 'muhurat'] as ToolCategory[]).map((c) => ({ caption: caption[c], head: head(l), rows: rows(c, l) })),
    sections: [
      { heading: t('If you have five minutes', 'यदि आपके पास पाँच मिनट हैं'), paragraphs: [
        t('With only a date of birth, open Life Path and then the Lo Shu Grid. With the time and place as well, open the Kundli. For a home, begin with the Room advisor. For a date, go straight to the Muhurat finder.', 'केवल जन्म तिथि हो तो लाइफ पाथ और फिर लो शू ग्रिड खोलें। समय और स्थान भी हो तो कुंडली खोलें। घर के लिए कमरा सलाहकार से आरंभ करें। तिथि चुननी हो तो सीधे मुहूर्त टूल खोलें।'),
      ] },
      { heading: t('What every result shows', 'हर परिणाम में क्या मिलता है'), paragraphs: [
        t('Each result gives the answer first, then the numbers or planet positions it came from, then the rule that was used. You can follow the working by hand. Where books differ, we say which one we follow.', 'हर परिणाम पहले उत्तर देता है, फिर वे अंक या ग्रह स्थितियाँ जिनसे वह बना, फिर नियम। आप गणना स्वयं जाँच सकते हैं। जहाँ ग्रंथों में अंतर है, हम बताते हैं कि किसका पालन करते हैं।'),
        t('These are readings from tradition. They can help you think, and they cannot promise what will happen.', 'ये परंपरा पर आधारित पठन हैं। ये सोचने में सहायक हैं, पर क्या होगा इसका वचन नहीं दे सकते।'),
      ] },
    ],
  };
}
