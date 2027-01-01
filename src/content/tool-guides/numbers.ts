import { analyzeBankAccountNumber } from '@/lib/numerology/lucky-bank-account';
import { calculateBhagyodaya } from '@/lib/numerology/bhagyodaya';
import { analyzeBusinessName, INDUSTRIES } from '@/lib/numerology/business-name';
import { calculateChaldean } from '@/lib/numerology/chaldean';
import { calculateChildNameSuggestions } from '@/lib/numerology/childName';
import {
  CHALDEAN, digitsOf, enemiesOf, friendsOf, lettersOf, lifePathOf, mulankOf, personalYearOf, planetNameOf, POINTS, PYTHAGOREAN,
  rateForPerson, reduce, relationOfNumbers, sumLetters,
} from '@/lib/numerology/core';
import { calculateDestiny, DESTINY_MEANINGS } from '@/lib/numerology/destiny';
import { LIFE_PATH_MEANINGS } from '@/lib/numerology/life-path';
import { LIFE_PATH_NUMBERS } from '@/lib/numerology/life-path-pages';
import { calculateLoShuGrid } from '@/lib/numerology/lo-shu';
import { analyzeLoveCompatibility } from '@/lib/numerology/love-compatibility';
import { calculateLuckyColors } from '@/lib/numerology/lucky-color';
import { analyzeMobileNumber } from '@/lib/numerology/lucky-mobile';
import { calculateLuckyNumbers } from '@/lib/numerology/lucky-number';
import { analyzeVehicleNumber } from '@/lib/numerology/lucky-vehicle';
import { calculateNameCorrection } from '@/lib/numerology/name-correction';
import { calculateWealthPrediction } from '@/lib/numerology/wealth-predictor';
import { analyzeHouseNumber, getAllNumberMeanings } from '@/lib/vastu/house-number';
import { DIGITS, pick, type GuideMaker, type Locale } from './types';

/** The person in every example: 14 May 1992, so Mulank 5 and Bhagyank 4. */
const BORN = { day: 14, month: 5, year: 1992 };
const BORN_DATE = new Date(1992, 4, 14);
const BORN_TEXT = '1992-05-14';
const OWN = { mulank: mulankOf(BORN.day), lifePath: lifePathOf(BORN.day, BORN.month, BORN.year) };

const list = (numbers: number[]) => numbers.join(', ') || '–';
const planet = (n: number, l: Locale) => planetNameOf(n)[l];
const spell = (name: string, table: Readonly<Record<string, number>>) => [...lettersOf(name)].map((c) => `${c} ${table[c]}`).join(' + ');
const lettersWorth = (table: Readonly<Record<string, number>>, n: number) => Object.keys(table).filter((c) => table[c] === n).sort().join(' ') || '–';
const daysOf = (mulank: number) => Array.from({ length: 31 }, (_, i) => i + 1).filter((d) => mulankOf(d) === mulank).join(', ');
const mulanksThatSuit = (total: number) => DIGITS.filter((m) => relationOfNumbers(total, m) === 'friend');

const lifePath: GuideMaker = (l) => {
  const { t, p } = pick(l);
  return {
    example: {
      heading: t('Worked example: 29 November 1984', 'उदाहरण: 29 नवंबर 1984'),
      steps: [
        t('Day: 29 gives 2 + 9 = 11. Eleven is a master number, so it stays 11.', 'दिन: 29 से 2 + 9 = 11। ग्यारह मास्टर अंक है, इसलिए 11 ही रहता है।'),
        t('Month: November is 11, and it also stays 11.', 'महीना: नवंबर 11 है, और यह भी 11 ही रहता है।'),
        t('Year: 1984 gives 1 + 9 + 8 + 4 = 22, again a master number.', 'वर्ष: 1984 से 1 + 9 + 8 + 4 = 22, यह भी मास्टर अंक है।'),
        t(`Together: 11 + 11 + 22 = 44, and 4 + 4 = ${lifePathOf(29, 11, 1984)}. The Life Path is ${lifePathOf(29, 11, 1984)}.`, `योग: 11 + 11 + 22 = 44, और 4 + 4 = ${lifePathOf(29, 11, 1984)}। भाग्यांक ${lifePathOf(29, 11, 1984)} है।`),
      ],
    },
    tables: [{
      caption: t('All twelve Life Path numbers at a glance', 'सभी बारह भाग्यांक एक नज़र में'),
      intro: t('Each number has a page of its own with strengths, work, relationships and cautions.', 'हर अंक का अपना पृष्ठ है, जिसमें गुण, काम, संबंध और सावधानियाँ दी गई हैं।'),
      head: [t('Number', 'अंक'), t('Name', 'नाम'), t('Planet', 'ग्रह'), t('Known for', 'पहचान')],
      rows: LIFE_PATH_NUMBERS.map((n) => {
        const m = LIFE_PATH_MEANINGS[n];
        return [{ text: t(`Life Path ${n}`, `भाग्यांक ${n}`), href: `/tools/life-path-number/${n}` }, p(m.title), planet(n, l), m.positiveTraits.slice(0, 3).map(p).join(', ')];
      }),
      note: t('The planets follow Indian practice, which gives 4 to Rahu and 7 to Ketu. Western books give these two to Uranus and Neptune.', 'ग्रह भारतीय परंपरा के अनुसार हैं, जो 4 राहु को और 7 केतु को देती है। पश्चिमी पुस्तकें इन्हें यूरेनस और नेपच्यून को देती हैं।'),
    }],
    sections: [
      {
        heading: t('Why the day, month and year are reduced separately', 'दिन, महीना और वर्ष अलग-अलग क्यों घटाए जाते हैं'),
        paragraphs: [
          t('Some websites add all eight digits in one row. The single digit at the end is always the same, but a master number can appear in one way and vanish in the other. We reduce the three parts first and keep 11, 22 or 33 whenever one turns up. That is why our answer can read 11 where another site shows 2. Both describe the same person: 11 is read as a stronger 2, 22 as a stronger 4 and 33 as a stronger 6.', 'कुछ वेबसाइटें आठों अंक एक साथ जोड़ती हैं। अंत का एक अंक हमेशा वही आता है, पर मास्टर अंक एक तरीके में दिख सकता है और दूसरे में नहीं। हम तीनों भाग पहले अलग घटाते हैं और 11, 22 या 33 आए तो उसे रखते हैं। इसलिए जहाँ दूसरी साइट 2 दिखाए वहाँ हमारा उत्तर 11 हो सकता है। दोनों एक ही व्यक्ति के बारे में हैं: 11 को प्रबल 2, 22 को प्रबल 4 और 33 को प्रबल 6 माना जाता है।'),
        ],
      },
      {
        heading: t('Life Path, Mulank and Destiny Number: which is which', 'भाग्यांक, मूलांक और नामांक में अंतर'),
        paragraphs: [
          t('The Life Path, called Bhagyank in Hindi, uses the whole birth date and speaks of the direction of a life. The Mulank uses only the day of the month and speaks of everyday nature. The Destiny Number uses the letters of the name. The first two never change. The third changes if you spell your name differently.', 'भाग्यांक पूरी जन्म तिथि से बनता है और जीवन की दिशा बताता है। मूलांक केवल जन्म के दिन से बनता है और रोज़ का स्वभाव बताता है। नामांक नाम के अक्षरों से बनता है। पहले दो कभी नहीं बदलते। तीसरा नाम की वर्तनी बदलने पर बदलता है।'),
          t('Two people born on the same day share a Life Path and still lead different lives. Read the number as a description of tendencies to think about, and not as a forecast.', 'एक ही दिन जन्मे दो लोगों का भाग्यांक एक होता है, फिर भी उनके जीवन अलग होते हैं। इस अंक को सोचने योग्य प्रवृत्तियों का वर्णन मानें, भविष्यवाणी नहीं।'),
        ],
      },
    ],
  };
};

const chaldean: GuideMaker = (l) => {
  const { t } = pick(l);
  const c = calculateChaldean('Anita');
  const western = reduce(sumLetters('Anita', PYTHAGOREAN), true);
  return {
    example: {
      heading: t('Worked example: the name Anita', 'उदाहरण: नाम Anita'),
      steps: [
        t(`Chaldean: ${spell('Anita', CHALDEAN)} = ${c.totalSum}. The compound number is ${c.totalSum}.`, `कैल्डियन: ${spell('Anita', CHALDEAN)} = ${c.totalSum}। संयुक्त अंक ${c.totalSum} है।`),
        t(`Reduced: 1 + 2 = ${c.finalNumber}. The name number is ${c.finalNumber}.`, `घटाने पर: 1 + 2 = ${c.finalNumber}। नाम का अंक ${c.finalNumber} है।`),
        t(`Pythagorean, for comparison: ${spell('Anita', PYTHAGOREAN)} = ${sumLetters('Anita', PYTHAGOREAN)}, which gives ${western}.`, `तुलना के लिए पाइथागोरियन: ${spell('Anita', PYTHAGOREAN)} = ${sumLetters('Anita', PYTHAGOREAN)}, जिससे ${western} आता है।`),
      ],
    },
    tables: [{
      caption: t('Letter values: Chaldean and Pythagorean side by side', 'अक्षरों के मान: कैल्डियन और पाइथागोरियन साथ-साथ'),
      head: [t('Value', 'मान'), t('Chaldean letters', 'कैल्डियन अक्षर'), t('Pythagorean letters', 'पाइथागोरियन अक्षर')],
      rows: DIGITS.map((n) => [String(n), lettersWorth(CHALDEAN, n), lettersWorth(PYTHAGOREAN, n)]),
      note: t('No letter is worth 9 in the Chaldean table. A name can still add up to 9.', 'कैल्डियन तालिका में किसी अक्षर का मान 9 नहीं है। फिर भी किसी नाम का योग 9 आ सकता है।'),
    }],
    sections: [
      {
        heading: t('Why one name gets two different numbers', 'एक नाम को दो अलग अंक क्यों मिलते हैं'),
        paragraphs: [
          t('The Pythagorean table simply counts through the alphabet: A is 1, B is 2, and after I it starts again. The Chaldean table follows no alphabetical order, so the same name usually gives another total. Neither is a correction of the other. Choose one system and use it for every name you compare, or the comparison means nothing.', 'पाइथागोरियन तालिका वर्णमाला के क्रम से चलती है: A का 1, B का 2, और I के बाद फिर 1 से। कैल्डियन तालिका वर्णमाला के क्रम में नहीं है, इसलिए उसी नाम का योग प्रायः अलग आता है। कोई भी एक दूसरे की भूल-सुधार नहीं है। एक पद्धति चुनें और जिन नामों की तुलना करें उन सबके लिए वही रखें, नहीं तो तुलना का अर्थ नहीं रहता।'),
        ],
      },
      {
        heading: t('Compound number and single number', 'संयुक्त अंक और एकल अंक'),
        paragraphs: [
          t('The compound number is the total before it is reduced, here 12. Chaldean practice reads it first, because 12, 21 and 30 all reduce to 3 and yet carry different old readings. The single number that follows is the one compared with your birth number.', 'संयुक्त अंक घटाने से पहले का योग है, यहाँ 12। कैल्डियन पद्धति इसे पहले पढ़ती है, क्योंकि 12, 21 और 30 सभी से 3 आता है, फिर भी उनके पुराने अर्थ अलग हैं। उसके बाद का एकल अंक आपके मूलांक से मिलाया जाता है।'),
          t('Write the name in the spelling people really use for you. Titles such as Mr, Dr or Shri are left out. A short name in daily use and a full name on documents may give two readings, and the daily one is usually given more weight.', 'नाम उसी वर्तनी में लिखें जिसका लोग वास्तव में उपयोग करते हैं। श्री, डॉ. जैसे संबोधन छोड़ दें। रोज़ का छोटा नाम और काग़ज़ों का पूरा नाम दो अलग परिणाम दे सकते हैं, और प्रायः रोज़ के नाम को अधिक महत्व दिया जाता है।'),
        ],
      },
    ],
  };
};

const destiny: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const d = calculateDestiny('Aarav');
  return {
    example: {
      heading: t('Worked example: the name Aarav', 'उदाहरण: नाम Aarav'),
      steps: [
        t(`Letters: ${spell('Aarav', PYTHAGOREAN)} = ${d.totalSum}.`, `अक्षर: ${spell('Aarav', PYTHAGOREAN)} = ${d.totalSum}।`),
        t(`Reduced: 1 + 6 = ${d.destinyNumber}. The Destiny Number is ${d.destinyNumber}, ${DESTINY_MEANINGS[d.destinyNumber].title.en}.`, `घटाने पर: 1 + 6 = ${d.destinyNumber}। नामांक ${d.destinyNumber} है, ${DESTINY_MEANINGS[d.destinyNumber].title.hi}।`),
      ],
    },
    tables: [{
      caption: t('What each Destiny Number stands for', 'हर नामांक का अर्थ'),
      head: [t('Number', 'अंक'), t('Letters with this value', 'इस मान के अक्षर'), t('Name', 'नाम'), t('In three words', 'तीन शब्दों में')],
      rows: [...DIGITS, 11, 22, 33].map((n) => [String(n), n > 9 ? '–' : lettersWorth(PYTHAGOREAN, n), p(DESTINY_MEANINGS[n].title), DESTINY_MEANINGS[n].microTags.map(p).join(', ')]),
    }],
    sections: [
      {
        heading: t('How to read it beside your Life Path', 'इसे भाग्यांक के साथ कैसे पढ़ें'),
        paragraphs: [
          t('The Life Path comes from the birth date, which nobody chooses. The Destiny Number comes from the name, which your family chose. Numerology reads the first as the road and the second as what you carry on it. When the two are the same number, its qualities are said to be marked. When they differ, both are read, and neither cancels the other.', 'भाग्यांक जन्म तिथि से आता है, जिसे कोई नहीं चुनता। नामांक नाम से आता है, जिसे परिवार ने चुना। अंकशास्त्र पहले को मार्ग और दूसरे को उस पर साथ चलने वाली योग्यता मानता है। दोनों एक हों तो उसके गुण प्रबल माने जाते हैं। अलग हों तो दोनों पढ़े जाते हैं, कोई दूसरे को काटता नहीं।'),
        ],
      },
      {
        heading: t('Indian names, initials and spelling', 'भारतीय नाम, आद्याक्षर और वर्तनी'),
        paragraphs: [
          t('The method was made for English letters, so an Indian name has to be written in English first, and Aarav and Arav give different totals. Use the spelling on the birth certificate. If the father’s name or the village name is part of your legal name, include it. Married names and pet names are read separately.', 'यह विधि अंग्रेज़ी अक्षरों के लिए बनी है, इसलिए भारतीय नाम पहले अंग्रेज़ी में लिखना होता है, और Aarav तथा Arav के योग अलग आते हैं। जन्म प्रमाण पत्र की वर्तनी लें। पिता या गाँव का नाम आपके कानूनी नाम का भाग हो तो उसे भी लिखें। विवाह के बाद का नाम और घर का नाम अलग से पढ़े जाते हैं।'),
        ],
      },
    ],
  };
};

const luckyNumber: GuideMaker = (l) => {
  const { t } = pick(l);
  const r = calculateLuckyNumbers(BORN.day, BORN.month, BORN.year);
  return {
    example: {
      heading: t('Worked example: born on 14 May 1992', 'उदाहरण: जन्म 14 मई 1992'),
      steps: [
        t(`Mulank: 1 + 4 = ${OWN.mulank}, the number of ${planet(OWN.mulank, 'en')}. Bhagyank: ${OWN.lifePath}, the number of ${planet(OWN.lifePath, 'en')}.`, `मूलांक: 1 + 4 = ${OWN.mulank}, जो ${planet(OWN.mulank, 'hi')} का अंक है। भाग्यांक: ${OWN.lifePath}, जो ${planet(OWN.lifePath, 'hi')} का अंक है।`),
        t(`Main lucky numbers: your own two, ${list(r.primaryLuckyNumbers)}.`, `मुख्य शुभ अंक: आपके अपने दो, ${list(r.primaryLuckyNumbers)}।`),
        t(`Supporting numbers, friendly to one and unfriendly to neither: ${list(r.secondaryLuckyNumbers)}.`, `सहायक अंक, जो एक के मित्र हैं और किसी के शत्रु नहीं: ${list(r.secondaryLuckyNumbers)}।`),
        t(`Numbers to leave for others: ${list(r.avoidNumbers)}.`, `छोड़ने योग्य अंक: ${list(r.avoidNumbers)}।`),
      ],
    },
    tables: [{
      caption: t('Friendly and unfriendly numbers for every birth day', 'हर जन्म दिन के मित्र और शत्रु अंक'),
      intro: t('Find the day of the month you were born on. The tool goes one step further and also checks your Bhagyank.', 'अपने जन्म का दिन खोजें। टूल एक कदम आगे जाकर आपका भाग्यांक भी जाँचता है।'),
      head: [t('Mulank', 'मूलांक'), t('Born on the', 'जन्म का दिन'), t('Friendly', 'मित्र'), t('Unfriendly', 'शत्रु')],
      rows: DIGITS.map((n) => [`${n} (${planet(n, l)})`, daysOf(n), list(friendsOf(n)), list(enemiesOf(n))]),
      note: t('Numbers in neither column are neutral. Every number counts as friendly to itself.', 'जो अंक किसी स्तंभ में नहीं हैं वे सम हैं। हर अंक अपना मित्र माना जाता है।'),
    }],
    sections: [
      {
        heading: t('Where the friendships come from', 'यह मित्रता कहाँ से आती है'),
        paragraphs: [
          t('Each number stands for a planet, and the old astrology texts list which planets are friends. We turn that list into numbers. Friendship need not be equal on both sides: the Moon sees Mercury as a friend, while Mercury sees the Moon as an enemy. We take both views together, and such a pair comes out neutral.', 'हर अंक एक ग्रह का है, और पुराने ज्योतिष ग्रंथों में ग्रहों की मित्रता की सूची है। हम उसी सूची को अंकों में बदलते हैं। मित्रता दोनों ओर समान हो यह आवश्यक नहीं: चंद्र बुध को मित्र मानता है, जबकि बुध चंद्र को शत्रु। हम दोनों पक्ष साथ लेते हैं, और ऐसी जोड़ी सम निकलती है।'),
        ],
      },
      {
        heading: t('Sensible ways to use them', 'इनका समझदारी से उपयोग'),
        paragraphs: [
          t('Use a lucky number to settle a choice that is otherwise equal: a seat, a SIM card, a date for a small beginning. Do not use it for medicine, money at risk or anything with a deadline. No number improves the odds of a lottery or a bet, because every draw is independent of who bought the ticket.', 'शुभ अंक का उपयोग वहाँ करें जहाँ विकल्प बराबर हों: कोई सीट, सिम कार्ड या किसी छोटी शुरुआत की तिथि। दवा, जोखिम वाले धन या समय-सीमा वाले काम में इसका उपयोग न करें। कोई अंक लॉटरी या सट्टे की संभावना नहीं बढ़ाता, क्योंकि हर ड्रॉ टिकट खरीदने वाले से स्वतंत्र होता है।'),
        ],
      },
    ],
  };
};

const nameCorrection: GuideMaker = (l) => {
  const { t } = pick(l);
  const r = calculateNameCorrection('Aarav', BORN_TEXT)!;
  const first = r.changes[0];
  return {
    example: {
      heading: t('Worked example: Aarav, born on 14 May 1992', 'उदाहरण: Aarav, जन्म 14 मई 1992'),
      steps: [
        t(`Today: ${spell('Aarav', PYTHAGOREAN)} = ${sumLetters('Aarav', PYTHAGOREAN)}, which gives ${r.pythagoreanNumber}. Beside Mulank ${OWN.mulank} and Bhagyank ${OWN.lifePath} it scores ${r.rating.points} out of ${r.rating.outOf}.`, `अभी: ${spell('Aarav', PYTHAGOREAN)} = ${sumLetters('Aarav', PYTHAGOREAN)}, जिससे ${r.pythagoreanNumber} आता है। मूलांक ${OWN.mulank} और भाग्यांक ${OWN.lifePath} के साथ इसे ${r.rating.outOf} में से ${r.rating.points} अंक मिलते हैं।`),
        t(`With one more ${first.letter} the spelling is ${first.spelling}, the number becomes ${first.toNumber} and the score ${first.to.points} out of ${first.to.outOf}.`, `एक और ${first.letter} जोड़ने पर वर्तनी ${first.spelling}, अंक ${first.toNumber} और स्कोर ${first.to.outOf} में से ${first.to.points} हो जाता है।`),
        t('A score of 3 is acceptable. Nobody has to change a name that the family likes for the sake of two points.', 'स्कोर 3 स्वीकार्य है। दो अंकों के लिए परिवार का पसंद किया हुआ नाम बदलना आवश्यक नहीं।'),
      ],
    },
    tables: [{
      caption: t('How far one extra letter moves the total', 'एक अतिरिक्त अक्षर योग को कितना बढ़ाता है'),
      intro: t('If your name adds up to 7 and a friendly number is 8, you need a letter worth 1.', 'यदि आपके नाम का अंक 7 है और मित्र अंक 8, तो 1 मान वाला अक्षर चाहिए।'),
      head: [t('Adds', 'बढ़ाता है'), t('Letters', 'अक्षर'), t('Planet of this value', 'इस मान का ग्रह')],
      rows: DIGITS.map((n) => [`+${n}`, lettersWorth(PYTHAGOREAN, n), planet(n, l)]),
      note: t('Adding 9 never changes the single number, so I and R only change the look of the name.', '9 जोड़ने से एकल अंक नहीं बदलता, इसलिए I और R से केवल नाम का रूप बदलता है।'),
    }],
    sections: [
      {
        heading: t('Which changes the tool suggests, and in what order', 'टूल कौन से बदलाव सुझाता है और किस क्रम में'),
        paragraphs: [
          t('It tries three kinds of change: writing a letter twice, adding a common ending, and dropping a letter that is already doubled or a silent H. Only spellings that score higher than the present one are shown. Among equals, a doubled letter comes first because it keeps the sound of the name.', 'टूल तीन तरह के बदलाव आज़माता है: किसी अक्षर को दो बार लिखना, कोई सामान्य अंतिम अक्षर जोड़ना, और पहले से दोहरे अक्षर या मूक H को हटाना। केवल वही वर्तनी दिखती है जिसका स्कोर अभी से अधिक हो। बराबर होने पर दोहरा अक्षर पहले आता है क्योंकि उससे नाम की ध्वनि बनी रहती है।'),
        ],
      },
      {
        heading: t('Before you change a spelling on paper', 'काग़ज़ों पर वर्तनी बदलने से पहले'),
        paragraphs: [
          t('Many people use the new spelling only for signatures, visiting cards or social media. Changing a legal name in India normally needs an affidavit, a newspaper notice and a gazette entry, and then every record has to match: Aadhaar, PAN, passport, bank and school certificates. A mismatch causes real trouble. Ask a lawyer first if you are thinking of it.', 'बहुत से लोग नई वर्तनी केवल हस्ताक्षर, कार्ड या सोशल मीडिया पर लिखते हैं। भारत में कानूनी नाम बदलने के लिए सामान्यतः शपथ पत्र, अख़बार में सूचना और राजपत्र में प्रविष्टि चाहिए, और फिर हर अभिलेख एक जैसा होना चाहिए: आधार, पैन, पासपोर्ट, बैंक और विद्यालय के प्रमाण पत्र। अंतर रहने पर वास्तविक परेशानी होती है। ऐसा सोच रहे हों तो पहले वकील से पूछें।'),
        ],
      },
    ],
  };
};

const businessName: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const r = analyzeBusinessName('Vastu', BORN_TEXT, 'technology')!;
  const first = r.changes[0];
  return {
    example: {
      heading: t('Worked example: a shop called Vastu', 'उदाहरण: Vastu नाम की दुकान'),
      steps: [
        t(`Letters: ${spell('Vastu', PYTHAGOREAN)} = ${sumLetters('Vastu', PYTHAGOREAN)}, which gives ${r.pythagoreanNumber}.`, `अक्षर: ${spell('Vastu', PYTHAGOREAN)} = ${sumLetters('Vastu', PYTHAGOREAN)}, जिससे ${r.pythagoreanNumber} आता है।`),
        t(`For an owner born on 14 May 1992 (Mulank ${OWN.mulank}, Bhagyank ${OWN.lifePath}) it scores ${r.rating.points} out of ${r.rating.outOf}.`, `14 मई 1992 को जन्मे स्वामी (मूलांक ${OWN.mulank}, भाग्यांक ${OWN.lifePath}) के लिए इसे ${r.rating.outOf} में से ${r.rating.points} अंक मिलते हैं।`),
        t(`Spelled ${first.spelling} the number becomes ${first.toNumber} and the score ${first.to.points} out of ${first.to.outOf}. Whether customers can still find and spell it is the more useful question.`, `${first.spelling} लिखने पर अंक ${first.toNumber} और स्कोर ${first.to.outOf} में से ${first.to.points} हो जाता है। ग्राहक उसे खोज और लिख पाएँगे या नहीं, यह अधिक उपयोगी प्रश्न है।`),
      ],
    },
    tables: [{
      caption: t('Numbers linked with each kind of business', 'हर तरह के व्यापार से जुड़े अंक'),
      intro: t('These are the lists the tool uses. They follow the nature of the planets and are a custom among numerologists.', 'टूल इन्हीं सूचियों का उपयोग करता है। ये ग्रहों के स्वभाव पर आधारित हैं और अंकशास्त्रियों की परंपरा हैं।'),
      head: [t('Business', 'व्यापार'), t('Numbers', 'अंक')],
      rows: INDUSTRIES.filter((i) => i.favorableNumbers.length < 9).map((i) => [p(i.name), list([...i.favorableNumbers].sort())]),
    }],
    sections: [
      {
        heading: t('Owner first, trade second', 'पहले स्वामी, फिर व्यापार'),
        paragraphs: [
          t('The score out of 5 looks only at the owner: is the number of the name friendly with the Mulank and the Bhagyank? Whether it also suits the trade is shown separately. With two or more partners, check the name against each birth date and prefer one that is at least neutral to all.', '5 में से स्कोर केवल स्वामी को देखता है: क्या नाम का अंक मूलांक और भाग्यांक का मित्र है? वह व्यापार के अनुकूल है या नहीं, यह अलग से दिखता है। दो या अधिक साझेदार हों तो हर जन्म तिथि से नाम मिलाएँ और वह नाम चुनें जो सबके लिए कम से कम सम हो।'),
          t('Use the name customers see. “Private Limited”, “LLP” and “& Sons” are usually left out, because nobody says them aloud.', 'वही नाम लें जो ग्राहक देखते हैं। “Private Limited”, “LLP” और “& Sons” प्रायः छोड़ दिए जाते हैं, क्योंकि बोलने में कोई इन्हें नहीं कहता।'),
        ],
      },
      {
        heading: t('Checks that matter more than the number', 'अंक से अधिक महत्वपूर्ण जाँच'),
        paragraphs: [
          t('Before you print anything, search the trade mark register and the company register, see whether the web address and the social media names are free, and say the name over the phone to someone who has never heard it. A name that passes these and has a middling number is better than a perfect number that is already taken.', 'कुछ भी छपवाने से पहले ट्रेडमार्क और कंपनी रजिस्टर में खोजें, देखें कि वेब पता और सोशल मीडिया नाम उपलब्ध हैं या नहीं, और किसी ऐसे व्यक्ति को फ़ोन पर नाम बताएँ जिसने इसे पहले न सुना हो। जो नाम इनमें सफल हो और जिसका अंक साधारण हो, वह उस उत्तम अंक से अच्छा है जो पहले से किसी का हो।'),
        ],
      },
    ],
  };
};

const luckyColor: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const rows = DIGITS.map((n) => {
    const r = calculateLuckyColors(`1990-01-0${n}`, '');
    return [`${n} (${planet(n, l)})`, r.primaryLuckyColors.map((c) => p(c.name)).join(', '), r.secondaryLuckyColors.map((c) => p(c.name)).join(', '), r.colorsToAvoid.map((c) => p(c.name)).join(', ')];
  });
  const r = calculateLuckyColors(BORN_TEXT, '');
  return {
    example: {
      heading: t('Worked example: born on the 14th', 'उदाहरण: जन्म 14 तारीख को'),
      steps: [
        t(`1 + 4 = ${OWN.mulank}, the number of ${planet(OWN.mulank, 'en')}.`, `1 + 4 = ${OWN.mulank}, जो ${planet(OWN.mulank, 'hi')} का अंक है।`),
        t(`Main colours: ${r.primaryLuckyColors.map((c) => c.name.en).join(', ')}.`, `मुख्य रंग: ${r.primaryLuckyColors.map((c) => c.name.hi).join(', ')}।`),
        t(`Use sparingly: ${r.colorsToAvoid.map((c) => c.name.en).join(', ')}. A scarf or a border in one of these does no harm.`, `कम उपयोग करें: ${r.colorsToAvoid.map((c) => c.name.hi).join(', ')}। इनमें से किसी का दुपट्टा या किनारी कोई हानि नहीं करती।`),
      ],
    },
    tables: [{
      caption: t('Lucky colours for every birth number', 'हर मूलांक के शुभ रंग'),
      head: [t('Mulank', 'मूलांक'), t('Main colours', 'मुख्य रंग'), t('Supporting', 'सहायक'), t('Use sparingly', 'कम उपयोग')],
      rows,
      note: t('Your Mulank is the day of the month you were born on, reduced to one digit. Born on the 28th: 2 + 8 = 10, 1 + 0 = 1.', 'मूलांक आपके जन्म का दिन है, एक अंक तक घटाया हुआ। जन्म 28 को: 2 + 8 = 10, 1 + 0 = 1।'),
    }],
    sections: [
      {
        heading: t('Two systems: your number and the day of the week', 'दो पद्धतियाँ: आपका अंक और सप्ताह का दिन'),
        paragraphs: [
          t('Many Indian families also dress by the day: white on Monday, red on Tuesday, green on Wednesday, yellow on Thursday, white or pink on Friday, black or dark shades on Saturday, and orange or red on Sunday. That custom honours the planet of the day and is the same for everyone. The birth number is personal. When they disagree, a small touch of the day’s colour with your own main colour satisfies both.', 'कई भारतीय परिवार दिन के अनुसार भी रंग पहनते हैं: सोमवार सफेद, मंगलवार लाल, बुधवार हरा, गुरुवार पीला, शुक्रवार सफेद या गुलाबी, शनिवार काला या गहरा, और रविवार नारंगी या लाल। यह परंपरा उस दिन के ग्रह के लिए है और सबके लिए एक है। मूलांक व्यक्तिगत है। दोनों अलग हों तो अपने मुख्य रंग के साथ दिन के रंग का थोड़ा सा स्पर्श दोनों को पूरा करता है।'),
        ],
      },
      {
        heading: t('Using colour at home and at work', 'घर और काम पर रंग'),
        paragraphs: [
          t('Start small: a cushion, a folder, the colour of a diary. For a wall, test a patch and look at it in morning and evening light, because light changes a colour more than its name does. If a whole family shares a room, choose a supporting colour that none of them has in the last column.', 'छोटे से आरंभ करें: कुशन, फ़ाइल, डायरी का रंग। दीवार के लिए पहले छोटा हिस्सा रंगकर सुबह और शाम की रोशनी में देखें, क्योंकि रोशनी रंग को बहुत बदल देती है। पूरा परिवार एक कमरा साझा करे तो ऐसा सहायक रंग चुनें जो किसी के भी अंतिम स्तंभ में न हो।'),
          t('Colour affects mood for many people, and that is a good enough reason to enjoy it. It does not treat illness or depression. For those, please see a doctor.', 'बहुत से लोगों के मन पर रंग का असर होता है, और उसका आनंद लेने के लिए इतना कारण पर्याप्त है। रंग किसी रोग या अवसाद का उपचार नहीं है। उसके लिए कृपया डॉक्टर से मिलें।'),
        ],
      },
    ],
  };
};

/** Total, planet and the birth numbers it suits: the part that differs between number tools is the third column. */
const mobile: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const r = analyzeMobileNumber('9876543210', BORN_DATE);
  return {
    example: {
      heading: t('Worked example: 98765 43210', 'उदाहरण: 98765 43210'),
      steps: [
        t(`All ten digits: ${[...digitsOf('9876543210')].join(' + ')} = ${r.digitSum}.`, `दसों अंक: ${[...digitsOf('9876543210')].join(' + ')} = ${r.digitSum}।`),
        t(`Reduced: 4 + 5 = ${r.totalNumber}, the number of ${planet(r.totalNumber, 'en')}.`, `घटाने पर: 4 + 5 = ${r.totalNumber}, जो ${planet(r.totalNumber, 'hi')} का अंक है।`),
        t(`For someone born on 14 May 1992 it scores ${r.rating!.points} out of ${r.rating!.outOf}, because ${planet(9, 'en')} is not a friend of ${planet(5, 'en')} or ${planet(4, 'en')}. For someone born on the 3rd the same number would do much better.`, `14 मई 1992 को जन्मे व्यक्ति के लिए इसे ${r.rating!.outOf} में से ${r.rating!.points} अंक मिलता है, क्योंकि ${planet(9, 'hi')} न ${planet(5, 'hi')} का मित्र है न ${planet(4, 'hi')} का। 3 तारीख को जन्मे व्यक्ति के लिए यही नंबर कहीं अच्छा रहेगा।`),
      ],
    },
    tables: [{
      caption: t('Mobile number totals from 1 to 9', 'मोबाइल नंबर के योग 1 से 9'),
      head: [t('Total', 'योग'), t('Planet', 'ग्रह'), t('Often chosen by', 'प्रायः किसके लिए'), t('Suits Mulank', 'किस मूलांक को')],
      rows: DIGITS.map((n) => {
        const one = analyzeMobileNumber(`900000000${n === 9 ? 9 : n}`);
        return [String(n), planet(n, l), one.bestFor.map(p).join(', '), list(mulanksThatSuit(n))];
      }),
    }],
    sections: [
      {
        heading: t('What to count and what to leave out', 'क्या गिनें और क्या छोड़ें'),
        paragraphs: [
          t('Count the ten digits of the number. The country code +91 is the same for everyone in India and is left out. Zeros add nothing. Some readers look only at the last four digits. The full total is the older and more common way, and it is the one used here.', 'नंबर के दस अंक गिनें। देश कोड +91 भारत में सबका एक है, इसलिए छोड़ा जाता है। शून्य से कुछ नहीं जुड़ता। कुछ लोग केवल अंतिम चार अंक देखते हैं। पूरे योग का तरीका पुराना और अधिक प्रचलित है, और यहाँ वही लिया गया है।'),
        ],
      },
      {
        heading: t('Choosing a new SIM with this in mind', 'नया सिम चुनते समय'),
        paragraphs: [
          t('Operators usually show a short list of free numbers. Add up each one and keep those whose total is friendly to your Mulank. Then pick the one that is easiest to read aloud. Repeated pairs such as 45 45 help people remember it, and that helps a business more than any total.', 'कंपनियाँ प्रायः खाली नंबरों की छोटी सूची दिखाती हैं। हर एक का योग निकालें और वे रखें जिनका योग आपके मूलांक का मित्र हो। फिर वह चुनें जो बोलने में सबसे सरल हो। 45 45 जैसे दोहराए अंक याद रखने में सहायक हैं, और व्यापार में यह किसी भी योग से अधिक काम आता है।'),
          t('Think twice before giving up an old number. Your bank, Aadhaar, email and friends are tied to it, and a number you stop using is later given to somebody else.', 'पुराना नंबर छोड़ने से पहले दो बार सोचें। बैंक, आधार, ईमेल और मित्र उसी से जुड़े हैं, और छोड़ा हुआ नंबर बाद में किसी और को दे दिया जाता है।'),
        ],
      },
    ],
  };
};

const bankAccount: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const r = analyzeBankAccountNumber('1234567890', BORN_DATE);
  return {
    example: {
      heading: t('Worked example: account 1234567890', 'उदाहरण: खाता 1234567890'),
      steps: [
        t(`Digits: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 0 = ${r.digitSum}, and 4 + 5 = ${r.totalNumber}.`, `अंक: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 0 = ${r.digitSum}, और 4 + 5 = ${r.totalNumber}।`),
        t(`${r.totalNumber} belongs to ${planet(r.totalNumber, 'en')}. For a birth date of 14 May 1992 it scores ${r.rating!.points} out of ${r.rating!.outOf}.`, `${r.totalNumber} ${planet(r.totalNumber, 'hi')} का अंक है। 14 मई 1992 की जन्म तिथि के लिए इसे ${r.rating!.outOf} में से ${r.rating!.points} अंक मिलता है।`),
        t('The money in the account is as safe as before. The score speaks only about the match of numbers.', 'खाते का धन पहले जितना ही सुरक्षित है। स्कोर केवल अंकों के मेल की बात करता है।'),
      ],
    },
    tables: [{
      caption: t('What tradition uses each total for', 'परंपरा में हर योग का उपयोग'),
      head: [t('Total', 'योग'), t('Planet', 'ग्रह'), t('Kind of account', 'खाते का प्रकार'), t('Suits Mulank', 'किस मूलांक को')],
      rows: DIGITS.map((n) => {
        const one = analyzeBankAccountNumber(`9000000${n}`);
        return [String(n), planet(n, l), one.bestUses.slice(0, 2).map(p).join(', '), list(mulanksThatSuit(n))];
      }),
    }],
    sections: [
      {
        heading: t('Your account number stays with you', 'आपका खाता नंबर आपके पास रहता है'),
        paragraphs: [
          t('The sum is done on your own device and the number is not sent to us. Never type an account number together with a PIN, a password or an OTP on any website. This tool will never ask for them. If you prefer, add the digits on paper and use the table above.', 'योग आपके अपने उपकरण पर होता है और नंबर हमारे पास नहीं भेजा जाता। किसी भी वेबसाइट पर खाता नंबर के साथ पिन, पासवर्ड या ओटीपी कभी न लिखें। यह टूल इन्हें कभी नहीं माँगेगा। चाहें तो अंक काग़ज़ पर जोड़कर ऊपर की तालिका देखें।'),
        ],
      },
      {
        heading: t('Can you choose an account number?', 'क्या खाता नंबर चुना जा सकता है?'),
        paragraphs: [
          t('Most banks give the next free number. A few let you choose some digits for a savings or current account, sometimes for a fee or a higher balance. If yours does, choose digits that bring the total to a friendly number. If not, do not close a working account for this reason: charges, interest, branch service and deposit insurance matter far more.', 'अधिकतर बैंक अगला खाली नंबर देते हैं। कुछ बैंक बचत या चालू खाते में कुछ अंक चुनने देते हैं, कभी शुल्क या अधिक राशि पर। आपका बैंक देता हो तो ऐसे अंक चुनें जिनसे योग मित्र अंक बने। न देता हो तो इस कारण चलता खाता बंद न करें: शुल्क, ब्याज, शाखा की सेवा और जमा बीमा कहीं अधिक महत्व रखते हैं।'),
          t('The branch code and the IFSC are shared by every customer of a branch, so they are left out of the count.', 'शाखा कोड और IFSC शाखा के हर ग्राहक के एक होते हैं, इसलिए वे गिनती में नहीं लिए जाते।'),
        ],
      },
    ],
  };
};

const vehicle: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const r = analyzeVehicleNumber('RJ14AB1234', BORN_DATE);
  return {
    example: {
      heading: t('Worked example: RJ 14 AB 1234', 'उदाहरण: RJ 14 AB 1234'),
      steps: [
        t('Letters: R 2 + J 1 + A 1 + B 2 = 6. Digits: 1 + 4 + 1 + 2 + 3 + 4 = 15.', 'अक्षर: R 2 + J 1 + A 1 + B 2 = 6। अंक: 1 + 4 + 1 + 2 + 3 + 4 = 15।'),
        t(`Together: 6 + 15 = ${r.digitSum}, and 2 + 1 = ${r.totalNumber}, the number of ${planet(r.totalNumber, 'en')}.`, `कुल: 6 + 15 = ${r.digitSum}, और 2 + 1 = ${r.totalNumber}, जो ${planet(r.totalNumber, 'hi')} का अंक है।`),
        t(`For an owner born on 14 May 1992 it scores ${r.rating!.points} out of ${r.rating!.outOf}.`, `14 मई 1992 को जन्मे स्वामी के लिए इसे ${r.rating!.outOf} में से ${r.rating!.points} अंक मिलते हैं।`),
      ],
    },
    tables: [{
      caption: t('Registration totals from 1 to 9', 'पंजीकरण नंबर के योग 1 से 9'),
      head: [t('Total', 'योग'), t('Planet', 'ग्रह'), t('Linked with', 'किससे जुड़ा'), t('Suits Mulank', 'किस मूलांक को')],
      rows: DIGITS.map((n) => {
        const one = analyzeVehicleNumber(String(n));
        return [String(n), planet(n, l), one.positiveAttributes.map(p).join(' '), list(mulanksThatSuit(n))];
      }),
    }],
    sections: [
      {
        heading: t('Fancy numbers at the RTO', 'आरटीओ में मनचाहा नंबर'),
        paragraphs: [
          t('In most states a number can be reserved online for a fee, and popular ones are auctioned. The state code, the RTO code and the letter series are fixed, so only the last four digits are yours to choose. Add up the fixed part first. Then look for four digits that bring the total to a number friendly to you.', 'अधिकतर राज्यों में शुल्क देकर ऑनलाइन नंबर आरक्षित किया जा सकता है, और लोकप्रिय नंबरों की नीलामी होती है। राज्य कोड, आरटीओ कोड और अक्षर श्रृंखला तय होती है, इसलिए केवल अंतिम चार अंक आपके चुनने के हैं। पहले तय भाग का योग निकालें, फिर ऐसे चार अंक खोजें जिनसे कुल योग आपका मित्र अंक बने।'),
        ],
      },
    ],
  };
};

const love: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const r = analyzeLoveCompatibility('Anita', BORN_DATE, 'Rohan', new Date(1990, 7, 21));
  const SIGN = { friend: '✓', neutral: '·', enemy: '×' } as const;
  return {
    example: {
      heading: t('Worked example: Anita and Rohan', 'उदाहरण: Anita और Rohan'),
      steps: [
        t('Anita was born on 14 May 1992 and Rohan on 21 August 1990.', 'Anita का जन्म 14 मई 1992 और Rohan का 21 अगस्त 1990 को हुआ।'),
        ...r.areas.map((a) => t(`${a.area.en}: ${a.numbers.en.replace(/^Your/, 'their')}: ${a.points} of 2.`, `${a.area.hi}: ${a.numbers.hi.replace(/^आपके/, 'उनके')}: 2 में से ${a.points}।`)),
        t(`Together ${r.points} out of ${r.outOf}. They work well side by side and need patience with daily habits. That is a topic to talk about, not a reason to part.`, `कुल ${r.outOf} में से ${r.points}। वे साथ काम अच्छा करते हैं और रोज़ की आदतों में धैर्य चाहिए। यह बात करने का विषय है, अलग होने का कारण नहीं।`),
      ],
    },
    tables: [{
      caption: t('Every pair of numbers from 1 to 9', '1 से 9 तक हर जोड़ी'),
      intro: t('✓ friendly (2 points), · neutral (1 point), × needs patience (0 points).', '✓ मित्र (2 अंक), · सम (1 अंक), × धैर्य चाहिए (0 अंक)।'),
      head: ['', ...DIGITS.map(String)],
      rows: DIGITS.map((a) => [String(a), ...DIGITS.map((b) => SIGN[relationOfNumbers(a, b)])]),
      note: t(`Use it for Life Path with Life Path, or Mulank with Mulank. Example: 1 and 5 score ${POINTS[relationOfNumbers(1, 5)]}, 3 and 6 score ${POINTS[relationOfNumbers(3, 6)]}.`, `इसे भाग्यांक के साथ भाग्यांक या मूलांक के साथ मूलांक के लिए देखें। उदाहरण: 1 और 5 को ${POINTS[relationOfNumbers(1, 5)]} अंक, 3 और 6 को ${POINTS[relationOfNumbers(3, 6)]}।`),
    }],
    sections: [
      {
        heading: t('What a low score is good for', 'कम स्कोर का क्या उपयोग है'),
        paragraphs: [
          t('A zero in one area names a subject worth a calm talk: money, home, how you show affection, how you divide work. Many happy couples have one or two. A high score is no promise either, because numbers know nothing about kindness, honesty or the effort two people make.', 'किसी क्षेत्र में शून्य यह बताता है कि किस विषय पर शांति से बात करना अच्छा होगा: धन, घर, स्नेह जताने का ढंग, काम का बँटवारा। कई सुखी जोड़ों में एक-दो ऐसे क्षेत्र होते हैं। अधिक स्कोर भी कोई वचन नहीं है, क्योंकि अंक दया, ईमानदारी और दोनों के प्रयास के बारे में कुछ नहीं जानते।'),
        ],
      },
      {
        heading: t('Numbers or kundali matching?', 'अंक या कुंडली मिलान?'),
        paragraphs: [
          t('This reading needs only names and dates, so it is quick and works when the birth time is not known. Kundali matching compares the birth stars and has eight parts worth 36 points. Families who follow tradition for a marriage use the second. The two can disagree, as they look at different things.', 'इस गणना के लिए केवल नाम और तिथि चाहिए, इसलिए यह सरल है और जन्म समय न हो तब भी चलती है। कुंडली मिलान जन्म नक्षत्रों की तुलना करता है और उसके आठ भागों में 36 अंक होते हैं। विवाह के लिए परंपरा मानने वाले परिवार दूसरा तरीका लेते हैं। दोनों अलग परिणाम दे सकते हैं, क्योंकि वे अलग बातें देखते हैं।'),
        ],
      },
    ],
  };
};

const wealth: GuideMaker = (l) => {
  const { t } = pick(l);
  const r = calculateWealthPrediction(BORN_DATE);
  const score = (mulank: number, n: number) => POINTS[relationOfNumbers(n, mulank)];
  return {
    example: {
      heading: t('Worked example: born on 14 May 1992', 'उदाहरण: जन्म 14 मई 1992'),
      steps: [
        t(`Mulank ${OWN.mulank}, Bhagyank ${OWN.lifePath}. Wealth number: ${OWN.mulank} + ${OWN.lifePath} = ${r.wealthNumber}.`, `मूलांक ${OWN.mulank}, भाग्यांक ${OWN.lifePath}। धन अंक: ${OWN.mulank} + ${OWN.lifePath} = ${r.wealthNumber}।`),
        t(`The money numbers 5, 6 and 8 are each compared with both, six comparisons of 2 points. Result: ${r.rating.points} out of ${r.rating.outOf}.`, `धन के अंक 5, 6 और 8 को दोनों से मिलाया जाता है, यानी 2-2 अंकों की छह तुलनाएँ। परिणाम: ${r.rating.outOf} में से ${r.rating.points}।`),
        t(`Next favourable years: ${r.favorableYears.map((y) => y.year).join(', ')}.`, `आगे के अनुकूल वर्ष: ${r.favorableYears.map((y) => y.year).join(', ')}।`),
      ],
    },
    tables: [{
      caption: t('How each birth number stands with 5, 6 and 8', 'हर मूलांक का 5, 6 और 8 से संबंध'),
      intro: t('Points out of 2. The tool adds the same comparison for your Bhagyank.', '2 में से अंक। टूल यही तुलना आपके भाग्यांक के लिए भी जोड़ता है।'),
      head: [t('Mulank', 'मूलांक'), t('5 Mercury', '5 बुध'), t('6 Venus', '6 शुक्र'), t('8 Saturn', '8 शनि')],
      rows: DIGITS.map((m) => [`${m} (${planet(m, l)})`, ...[5, 6, 8].map((n) => String(score(m, n)))]),
    }],
    sections: [
      {
        heading: t('How the favourable years are found', 'अनुकूल वर्ष कैसे मिलते हैं'),
        paragraphs: [
          t(`Add your birth day, your birth month and the calendar year, and reduce to one digit. This is the personal year. For 14 May in 2027: 5 + 5 + 2 = 12, which gives ${personalYearOf(14, 5, 2027)}. A year is marked when it equals your Bhagyank, when it is 8 (Saturn, results of past work) or when it is 3 (Jupiter, growth). The cycle repeats every nine years.`, `अपने जन्म का दिन, महीना और चालू वर्ष जोड़कर एक अंक तक घटाएँ। यह व्यक्तिगत वर्ष है। 2027 में 14 मई के लिए: 5 + 5 + 2 = 12, जिससे ${personalYearOf(14, 5, 2027)} आता है। वह वर्ष चुना जाता है जो आपके भाग्यांक के समान हो, या 8 हो (शनि, पुराने काम का फल), या 3 हो (गुरु, वृद्धि)। यह क्रम हर नौ वर्ष में दोहराता है।`),
        ],
      },
      {
        heading: t('What this cannot tell you', 'यह क्या नहीं बता सकता'),
        paragraphs: [
          t('It cannot tell you what to buy, when a share will rise or whether a loan is wise. Please do not time an investment by it. A written budget, an emergency fund of a few months’ expenses, insurance and clearing costly debt help people with every birth number. For decisions about large sums, speak to a registered financial adviser.', 'यह नहीं बता सकता कि क्या खरीदें, कोई शेयर कब बढ़ेगा या कर्ज लेना ठीक है या नहीं। कृपया इससे निवेश का समय न चुनें। लिखित बजट, कुछ महीनों के खर्च की आपात राशि, बीमा और महँगे कर्ज का भुगतान हर मूलांक वाले के काम आता है। बड़ी राशि के निर्णय के लिए पंजीकृत वित्तीय सलाहकार से बात करें।'),
        ],
      },
    ],
  };
};

const bhagyodaya: GuideMaker = (l) => {
  const { t } = pick(l);
  const r = calculateBhagyodaya(BORN.day, BORN.month, BORN.year);
  // Ask the engine itself for the age of each number, so this table cannot drift from it.
  const ages = DIGITS.map((n) => ({ n, age: calculateBhagyodaya(n, 1, 2000).ripenings.find((x) => x.reason.en.includes(`birth number ${n},`))?.age ?? calculateBhagyodaya(n, 1, 2000).ripenings[0].age }))
    .sort((a, b) => a.age - b.age);
  return {
    example: {
      heading: t('Worked example: born on 14 May 1992', 'उदाहरण: जन्म 14 मई 1992'),
      steps: r.ripenings.map((x) => t(`${x.reason.en} That is the year ${x.year}.`, `${x.reason.hi} यह वर्ष ${x.year} है।`)),
    },
    tables: [{
      caption: t('The age at which each planet is said to ripen', 'हर ग्रह के फल देने की आयु'),
      intro: t('Look up your Mulank and then your Bhagyank. The two ages are your main Bhagyodaya years.', 'पहले अपना मूलांक और फिर भाग्यांक देखें। ये दोनों आयु आपके मुख्य भाग्योदय वर्ष हैं।'),
      head: [t('Age', 'आयु'), t('Planet', 'ग्रह'), t('Number', 'अंक'), t('Born on the', 'जन्म का दिन')],
      rows: ages.map(({ n, age }) => [String(age), planet(n, l), String(n), daysOf(n)]),
    }],
    sections: [
      {
        heading: t('What Bhagyodaya means', 'भाग्योदय का अर्थ'),
        paragraphs: [
          t('Bhagyodaya means the rising of fortune. Tradition holds that a planet gives its full results only after a certain age, much as a tree fruits after some years. The age depends on the planet and not on the person, so everyone whose number is ruled by the same planet shares it.', 'भाग्योदय का अर्थ है भाग्य का उदय। परंपरा मानती है कि ग्रह अपना पूरा फल एक निश्चित आयु के बाद देता है, जैसे पेड़ कुछ वर्ष बाद फल देता है। यह आयु ग्रह पर निर्भर है, व्यक्ति पर नहीं, इसलिए एक ही ग्रह के अंक वाले सभी लोगों की यह आयु समान होती है।'),
        ],
      },
      {
        heading: t('If both ages have already passed', 'यदि दोनों आयु निकल चुकी हों'),
        paragraphs: [
          t('The tool then looks at the nine-year cycle. Once in nine years your personal year equals your Bhagyank, and once it equals your Mulank. These years are marked as supporting years. They are smaller than the two main ages and they keep coming back.', 'तब टूल नौ वर्ष के चक्र को देखता है। नौ वर्षों में एक बार आपका व्यक्तिगत वर्ष भाग्यांक के समान होता है और एक बार मूलांक के। इन्हें सहायक वर्ष कहा गया है। ये दो मुख्य आयु से छोटे हैं और बार-बार आते हैं।'),
          t('Nothing stops at these ages and nothing has to wait for them. People begin good work at every age. Use the years as a prompt to plan, and keep your judgement for the decision itself.', 'इन आयु पर कुछ रुकता नहीं और किसी काम को इनकी प्रतीक्षा नहीं करनी होती। लोग हर आयु में अच्छा काम आरंभ करते हैं। इन वर्षों को योजना बनाने का अवसर मानें और निर्णय अपनी समझ से लें।'),
        ],
      },
    ],
  };
};

const childName: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const r = calculateChildNameSuggestions({ father: BORN, mother: { day: 21, month: 8, year: 1990 }, childGender: 'any', desiredQualities: [], preferredStartingLetter: '' });
  const all = calculateChildNameSuggestions({ father: BORN, mother: BORN, childGender: 'any', desiredQualities: [], preferredStartingLetter: '' }).nameSuggestions;
  const shown = r.nameSuggestions.slice(0, 4).map((n) => (l === 'hi' ? `${n.nameHi} (${n.name})` : n.name)).join(', ');
  return {
    example: {
      heading: t('Worked example: a family of two birth dates', 'उदाहरण: माता-पिता की दो जन्म तिथियाँ'),
      steps: [
        t(`Father born on 14 May 1992: Bhagyank ${r.fatherLifePath}. Mother born on 21 August 1990: Bhagyank ${r.motherLifePath}.`, `पिता का जन्म 14 मई 1992: भाग्यांक ${r.fatherLifePath}। माता का जन्म 21 अगस्त 1990: भाग्यांक ${r.motherLifePath}।`),
        t(`Name numbers that suit both best: ${list(r.idealNumbers)}.`, `दोनों के लिए सबसे अच्छे नाम अंक: ${list(r.idealNumbers)}।`),
        t(`Some names with these numbers: ${shown}.`, `इन अंकों के कुछ नाम: ${shown}।`),
      ],
    },
    tables: [{
      caption: t('Name numbers, their qualities and examples', 'नाम के अंक, उनके गुण और उदाहरण'),
      head: [t('Number', 'अंक'), t('Qualities', 'गुण'), t('Names in our list', 'हमारी सूची के नाम')],
      rows: DIGITS.flatMap((n) => {
        const names = all.filter((x) => reduce(x.nameNumber) === n);
        const plain = names.find((x) => x.nameNumber === n) ?? names[0];
        if (!plain) return [];
        return [[String(n), p(plain.traits).split(',').slice(0, 3).join(','), names.slice(0, 5).map((x) => (l === 'hi' ? x.nameHi : x.name)).join(', ')]];
      }),
      note: t('The number is counted from the English spelling. Aadhya and Adya give different totals.', 'अंक अंग्रेज़ी वर्तनी से गिना जाता है। Aadhya और Adya के योग अलग आते हैं।'),
    }],
    sections: [
      {
        heading: t('Birth star or number: which comes first?', 'जन्म नक्षत्र या अंक: पहले क्या?'),
        paragraphs: [
          t('In most Hindu families the priest gives the first sound of the name from the baby’s birth star and its quarter. Find that first with the Nakshatra tool if your family follows it, and enter the letter here. The number then helps to choose among the names that begin with it. Once the baby is born you can also compare the name with the child’s own birth number.', 'अधिकतर हिंदू परिवारों में पंडित शिशु के जन्म नक्षत्र और उसके चरण से नाम का पहला अक्षर बताते हैं। आपका परिवार इसे मानता हो तो पहले नक्षत्र टूल से अक्षर जानें और उसे यहाँ भरें। फिर उसी अक्षर के नामों में से चुनने में अंक सहायक होता है। शिशु के जन्म के बाद नाम को उसके अपने मूलांक से भी मिला सकते हैं।'),
        ],
      },
      {
        heading: t('Five questions before you decide', 'निर्णय से पहले पाँच प्रश्न'),
        paragraphs: [
          t('Do you like the meaning? Can grandparents and teachers say it easily? Does it sit well with the surname? Will the English spelling be read the same way everywhere? Are the initials fine? A name that passes these will be a pleasure to carry, whatever its number.', 'क्या अर्थ आपको अच्छा लगता है? क्या दादा-दादी और शिक्षक इसे आसानी से बोल पाएँगे? क्या यह उपनाम के साथ जँचता है? क्या अंग्रेज़ी वर्तनी हर जगह एक जैसी पढ़ी जाएगी? क्या आद्याक्षर ठीक हैं? जो नाम इनमें ठीक हो वह सुखद रहेगा, उसका अंक जो भी हो।'),
          t('Names whose meaning we could not find in an older source are marked as modern names, with the meaning people usually give them.', 'जिन नामों का अर्थ हमें पुराने स्रोत में नहीं मिला, उन्हें आधुनिक नाम लिखा गया है, और वही अर्थ दिया है जो लोग प्रायः बताते हैं।'),
        ],
      },
    ],
  };
};

const houseNumber: GuideMaker = (l) => {
  const { t, p } = pick(l);
  const r = analyzeHouseNumber({ houseNumber: 'B-402', ownerDob: BORN })!;
  return {
    example: {
      heading: t('Worked example: flat B-402', 'उदाहरण: फ़्लैट B-402'),
      steps: [
        t(`B counts 2, then 4 + 0 + 2. Total: ${r.reducedNumber}, the number of ${planet(r.reducedNumber, 'en')}.`, `B का मान 2, फिर 4 + 0 + 2। योग: ${r.reducedNumber}, जो ${planet(r.reducedNumber, 'hi')} का अंक है।`),
        t(`For an owner born on 14 May 1992 it scores ${r.rating!.points} out of ${r.rating!.outOf}: ${planet(8, 'en')} is a friend of both ${planet(OWN.mulank, 'en')} and ${planet(OWN.lifePath, 'en')}.`, `14 मई 1992 को जन्मे स्वामी के लिए इसे ${r.rating!.outOf} में से ${r.rating!.points} अंक मिलते हैं: ${planet(8, 'hi')} ${planet(OWN.mulank, 'hi')} और ${planet(OWN.lifePath, 'hi')} दोनों का मित्र है।`),
        t(`Many lists call 8 a hard number for a house. For this owner it is the best there is, which shows why the birth date belongs in the sum. For someone born on the 1st it scores ${rateForPerson(8, { mulank: 1, lifePath: 1 }).points} if the Bhagyank is also 1.`, `कई सूचियाँ 8 को घर के लिए कठिन कहती हैं। इस स्वामी के लिए यह सबसे अच्छा है, इसलिए जन्म तिथि देखना आवश्यक है। 1 तारीख को जन्मे व्यक्ति के लिए, यदि भाग्यांक भी 1 हो, तो इसे ${rateForPerson(8, { mulank: 1, lifePath: 1 }).points} अंक मिलता है।`),
      ],
    },
    tables: [{
      caption: t('House numbers from 1 to 9', 'घर के अंक 1 से 9'),
      head: [t('Number', 'अंक'), t('Planet', 'ग्रह'), t('Stands for', 'किसका प्रतीक'), t('Suits Mulank', 'किस मूलांक को')],
      rows: getAllNumberMeanings().map((m) => [String(m.number), p(m.planet), m.keywords.slice(0, 3).map(p).join(', '), list(mulanksThatSuit(m.number))]),
    }],
    sections: [
      {
        heading: t('Which number should you count?', 'कौन सा नंबर गिनें?'),
        paragraphs: [
          t('Count what is written on your own door. In a building that is the flat number with its letter, such as B-402. For a separate house it is the plot or door number. The street, the sector and the PIN code are shared by many homes and are left out. If the plate says 12A, the A is counted.', 'वही गिनें जो आपके अपने द्वार पर लिखा है। इमारत में यह अक्षर सहित फ़्लैट नंबर है, जैसे B-402। अलग मकान में प्लॉट या द्वार संख्या। सड़क, सेक्टर और पिन कोड कई घरों के एक होते हैं, इसलिए छोड़े जाते हैं। पट्टिका पर 12A लिखा हो तो A भी गिना जाता है।'),
        ],
      },
      {
        heading: t('Husband, wife or the name on the deed?', 'पति, पत्नी या काग़ज़ वाला नाम?'),
        paragraphs: [
          t('Practice differs. Most readers take the person on whose name the house stands, or the eldest earning member. For a joint home, check both birth dates and be content if the number is at least neutral to each. In a rented home the person who signed the agreement is used.', 'इस पर मत अलग हैं। अधिकतर लोग उस व्यक्ति को लेते हैं जिसके नाम पर घर है, या कमाने वाले सबसे बड़े सदस्य को। संयुक्त घर में दोनों जन्म तिथियाँ देखें, और अंक दोनों के लिए कम से कम सम हो तो संतोष करें। किराए के घर में अनुबंध करने वाले व्यक्ति को लिया जाता है।'),
          t('Daylight, fresh air, water supply, safe wiring, clear papers and neighbours you like decide how a home feels. Let the number be the last question and not the first.', 'धूप, ताज़ी हवा, पानी, सुरक्षित बिजली, साफ़ काग़ज़ और अच्छे पड़ोसी तय करते हैं कि घर कैसा लगेगा। अंक को अंतिम प्रश्न रखें, पहला नहीं।'),
        ],
      },
    ],
  };
};

/** How often each digit is missing from a birth date, counted over every day from 1950 to 2026. */
let missing: Record<number, number> | null = null;
function missingShare(): Record<number, number> {
  if (missing) return missing;
  const count: Record<number, number> = Object.fromEntries(DIGITS.map((n) => [n, 0]));
  let days = 0;
  for (const d = new Date(1950, 0, 1); d.getFullYear() <= 2026; d.setDate(d.getDate() + 1)) {
    const digits = `${d.getDate()}${d.getMonth() + 1}${d.getFullYear()}`;
    for (const n of DIGITS) if (!digits.includes(String(n))) count[n]++;
    days++;
  }
  missing = Object.fromEntries(DIGITS.map((n) => [n, Math.round((100 * count[n]) / days)]));
  return missing;
}
const PRACTISE: Record<number, [string, string]> = {
  1: ['speaking up', 'अपनी बात कहना'], 2: ['sensitivity to others', 'दूसरों की भावना समझना'], 3: ['imagination', 'कल्पना'],
  4: ['order', 'व्यवस्था'], 5: ['balance', 'संतुलन'], 6: ['family', 'परिवार'], 7: ['faith', 'आस्था'], 8: ['care with money', 'धन की सावधानी'], 9: ['patience', 'धैर्य'],
};

const loShu: GuideMaker = (l) => {
  const { t } = pick(l);
  const { grid } = calculateLoShuGrid(BORN_DATE);
  const share = missingShare();
  return {
    example: {
      heading: t('Worked example: 14 May 1992', 'उदाहरण: 14 मई 1992'),
      steps: [
        t('The digits are 1, 4, 5, 1, 9, 9 and 2.', 'अंक हैं 1, 4, 5, 1, 9, 9 और 2।'),
        t(`Filled cells: ${list([...grid.presentNumbers].sort())}. Empty cells: ${list(DIGITS.filter((n) => !grid.presentNumbers.includes(n)))}.`, `भरे खाने: ${list([...grid.presentNumbers].sort())}। खाली खाने: ${list(DIGITS.filter((n) => !grid.presentNumbers.includes(n)))}।`),
        t('The row 4-9-2 and the column 9-5-1 are complete, so this date has the arrows of thought and of balance.', 'पंक्ति 4-9-2 और स्तंभ 9-5-1 पूरे हैं, इसलिए इस तिथि में विचार और संतुलन के तीर हैं।'),
      ],
    },
    tables: [{
      caption: t('The nine digits: meaning, and how often each is missing', 'नौ अंक: अर्थ और कितनी बार नहीं मिलते'),
      intro: t('We counted every birth date from 1950 to 2026.', 'हमने 1950 से 2026 तक की हर जन्म तिथि गिनी।'),
      head: [t('Digit', 'अंक'), t('A quality to practise', 'अभ्यास का गुण'), t('Missing in', 'इतनी तिथियों में नहीं')],
      rows: DIGITS.map((n) => [String(n), t(...PRACTISE[n]), t(`${share[n]} of 100 birth dates`, `100 में से ${share[n]}`)]),
    }],
    sections: [],
  };
};

export const NUMBER_GUIDES: Record<string, GuideMaker> = {
  'life-path-number': lifePath, 'chaldean-numerology': chaldean, 'destiny-number': destiny, 'lucky-number': luckyNumber,
  'name-correction': nameCorrection, 'business-name': businessName, 'lucky-color': luckyColor, 'lucky-mobile-number': mobile,
  'lucky-bank-account-number': bankAccount, 'lucky-vehicle-number': vehicle, 'love-compatibility-numerology': love,
  'wealth-money-predictor': wealth, 'bhagyodaya-year': bhagyodaya, 'child-name': childName, 'house-number': houseNumber, 'lo-shu-grid': loShu,
};
