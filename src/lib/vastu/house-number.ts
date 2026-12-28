/**
 * House Number Vastu Calculator
 *
 * Analyzes house/flat numbers for numerological compatibility
 * and provides Vastu-based remedies.
 */

import { digitsOf, lifePathOf, mulankOf, rateForPerson, reduce, type BirthNumbers, type Rating, type RatingLevel } from '../numerology/core';

interface BilingualText {
  en: string;
  hi: string;
}

export interface HouseNumberInput {
  houseNumber: string;
  ownerDob?: {
    day: number;
    month: number;
    year: number;
  };
}

export interface NumberMeaning {
  number: number;
  planet: BilingualText;
  element: BilingualText;
  energy: 'positive' | 'neutral' | 'challenging';
  keywords: BilingualText[];
  bestFor: BilingualText[];
  challenges: BilingualText[];
  colors: BilingualText[];
  direction: BilingualText;
}

export interface HouseNumberResult {
  originalNumber: string;
  reducedNumber: number;
  reductionSteps: string[];
  meaning: NumberMeaning;
  /** Null until the owner's birth date is given. */
  rating: Rating | null;
  remedies: BilingualText[];
  enhancements: BilingualText[];
  luckyDays: BilingualText[];
  overallVerdict: BilingualText;
}

// Number meanings based on Vastu and Numerology
const NUMBER_MEANINGS: Record<number, NumberMeaning> = {
  1: {
    number: 1,
    planet: { en: 'Sun', hi: 'सूर्य' },
    element: { en: 'Fire', hi: 'अग्नि' },
    energy: 'positive',
    keywords: [
      { en: 'Leadership', hi: 'नेतृत्व' },
      { en: 'Independence', hi: 'स्वतंत्रता' },
      { en: 'New Beginnings', hi: 'नई शुरुआत' },
      { en: 'Ambition', hi: 'महत्वाकांक्षा' },
    ],
    bestFor: [
      { en: 'Entrepreneurs and business owners', hi: 'उद्यमी और व्यवसाय मालिक' },
      { en: 'Those seeking independence', hi: 'स्वतंत्रता चाहने वाले' },
      { en: 'New couples starting fresh', hi: 'नई शुरुआत करने वाले जोड़े' },
      { en: 'Creative professionals', hi: 'रचनात्मक पेशेवर' },
    ],
    challenges: [
      { en: 'Can feel isolating for families', hi: 'परिवारों के लिए अलग-थलग महसूस हो सकता है' },
      { en: 'May promote ego conflicts', hi: 'अहंकार टकराव को बढ़ावा दे सकता है' },
    ],
    colors: [
      { en: 'Gold', hi: 'सुनहरा' },
      { en: 'Orange', hi: 'नारंगी' },
      { en: 'Yellow', hi: 'पीला' },
    ],
    direction: { en: 'East', hi: 'पूर्व' },
  },
  2: {
    number: 2,
    planet: { en: 'Moon', hi: 'चंद्रमा' },
    element: { en: 'Water', hi: 'जल' },
    energy: 'positive',
    keywords: [
      { en: 'Harmony', hi: 'सामंजस्य' },
      { en: 'Partnership', hi: 'साझेदारी' },
      { en: 'Sensitivity', hi: 'संवेदनशीलता' },
      { en: 'Peace', hi: 'शांति' },
    ],
    bestFor: [
      { en: 'Couples and partnerships', hi: 'जोड़े और साझेदारियाँ' },
      { en: 'Healers and counselors', hi: 'चिकित्सक और परामर्शदाता' },
      { en: 'Those seeking emotional balance', hi: 'भावनात्मक संतुलन चाहने वाले' },
      { en: 'Artists and musicians', hi: 'कलाकार और संगीतकार' },
    ],
    challenges: [
      { en: 'Can be too passive', hi: 'बहुत निष्क्रिय हो सकता है' },
      { en: 'May attract codependency', hi: 'परस्पर निर्भरता आकर्षित कर सकता है' },
    ],
    colors: [
      { en: 'White', hi: 'सफेद' },
      { en: 'Silver', hi: 'चांदी' },
      { en: 'Light Blue', hi: 'हल्का नीला' },
    ],
    direction: { en: 'North-West', hi: 'उत्तर-पश्चिम' },
  },
  3: {
    number: 3,
    planet: { en: 'Jupiter', hi: 'बृहस्पति' },
    element: { en: 'Fire', hi: 'अग्नि' },
    energy: 'positive',
    keywords: [
      { en: 'Creativity', hi: 'रचनात्मकता' },
      { en: 'Joy', hi: 'आनंद' },
      { en: 'Expression', hi: 'अभिव्यक्ति' },
      { en: 'Growth', hi: 'विकास' },
    ],
    bestFor: [
      { en: 'Families with children', hi: 'बच्चों वाले परिवार' },
      { en: 'Creative professionals', hi: 'रचनात्मक पेशेवर' },
      { en: 'Social gatherings', hi: 'सामाजिक समारोह' },
      { en: 'Those in entertainment', hi: 'मनोरंजन क्षेत्र के लोग' },
    ],
    challenges: [
      { en: 'Can be chaotic', hi: 'अव्यवस्थित हो सकता है' },
      { en: 'May lead to scattered energy', hi: 'बिखरी ऊर्जा हो सकती है' },
    ],
    colors: [
      { en: 'Yellow', hi: 'पीला' },
      { en: 'Purple', hi: 'बैंगनी' },
      { en: 'Mauve', hi: 'मौवे' },
    ],
    direction: { en: 'North-East', hi: 'उत्तर-पूर्व' },
  },
  4: {
    number: 4,
    planet: { en: 'Rahu', hi: 'राहु' },
    element: { en: 'Earth', hi: 'पृथ्वी' },
    energy: 'challenging',
    keywords: [
      { en: 'Stability', hi: 'स्थिरता' },
      { en: 'Hard Work', hi: 'कड़ी मेहनत' },
      { en: 'Structure', hi: 'संरचना' },
      { en: 'Discipline', hi: 'अनुशासन' },
    ],
    bestFor: [
      { en: 'Those building long-term foundations', hi: 'दीर्घकालिक नींव बनाने वाले' },
      { en: 'Disciplined individuals', hi: 'अनुशासित व्यक्ति' },
      { en: 'Engineers and architects', hi: 'इंजीनियर और वास्तुकार' },
    ],
    challenges: [
      { en: 'Can feel restrictive', hi: 'प्रतिबंधात्मक लग सकता है' },
      { en: 'May bring unexpected obstacles', hi: 'अप्रत्याशित बाधाएं आ सकती हैं' },
      { en: 'Requires more effort for success', hi: 'सफलता के लिए अधिक प्रयास चाहिए' },
    ],
    colors: [
      { en: 'Blue', hi: 'नीला' },
      { en: 'Grey', hi: 'धूसर' },
      { en: 'Electric Blue', hi: 'इलेक्ट्रिक नीला' },
    ],
    direction: { en: 'South-West', hi: 'दक्षिण-पश्चिम' },
  },
  5: {
    number: 5,
    planet: { en: 'Mercury', hi: 'बुध' },
    element: { en: 'Air', hi: 'वायु' },
    energy: 'positive',
    keywords: [
      { en: 'Change', hi: 'परिवर्तन' },
      { en: 'Freedom', hi: 'स्वतंत्रता' },
      { en: 'Communication', hi: 'संचार' },
      { en: 'Adventure', hi: 'साहसिक' },
    ],
    bestFor: [
      { en: 'Dynamic, active households', hi: 'गतिशील, सक्रिय परिवार' },
      { en: 'Writers and communicators', hi: 'लेखक और संचारक' },
      { en: 'Travelers and explorers', hi: 'यात्री और खोजकर्ता' },
      { en: 'Sales and marketing professionals', hi: 'बिक्री और विपणन पेशेवर' },
    ],
    challenges: [
      { en: 'Can be unstable', hi: 'अस्थिर हो सकता है' },
      { en: 'May lead to restlessness', hi: 'बेचैनी हो सकती है' },
    ],
    colors: [
      { en: 'Green', hi: 'हरा' },
      { en: 'Turquoise', hi: 'फ़िरोज़ा' },
      { en: 'Light Grey', hi: 'हल्का धूसर' },
    ],
    direction: { en: 'North', hi: 'उत्तर' },
  },
  6: {
    number: 6,
    planet: { en: 'Venus', hi: 'शुक्र' },
    element: { en: 'Earth', hi: 'पृथ्वी' },
    energy: 'positive',
    keywords: [
      { en: 'Love', hi: 'प्रेम' },
      { en: 'Family', hi: 'परिवार' },
      { en: 'Harmony', hi: 'सामंजस्य' },
      { en: 'Beauty', hi: 'सौंदर्य' },
    ],
    bestFor: [
      { en: 'Families and nurturers', hi: 'परिवार और पोषणकर्ता' },
      { en: 'Artists and designers', hi: 'कलाकार और डिजाइनर' },
      { en: 'Healers and caregivers', hi: 'चिकित्सक और देखभालकर्ता' },
      { en: 'Those seeking romance', hi: 'रोमांस चाहने वाले' },
    ],
    challenges: [
      { en: 'Can become overly domestic', hi: 'अत्यधिक घरेलू हो सकता है' },
      { en: 'May attract family burdens', hi: 'पारिवारिक बोझ आकर्षित कर सकता है' },
    ],
    colors: [
      { en: 'Pink', hi: 'गुलाबी' },
      { en: 'Light Blue', hi: 'हल्का नीला' },
      { en: 'Rose', hi: 'गुलाबी' },
    ],
    direction: { en: 'South-East', hi: 'दक्षिण-पूर्व' },
  },
  7: {
    number: 7,
    planet: { en: 'Ketu', hi: 'केतु' },
    element: { en: 'Water', hi: 'जल' },
    energy: 'neutral',
    keywords: [
      { en: 'Spirituality', hi: 'आध्यात्मिकता' },
      { en: 'Introspection', hi: 'आत्मनिरीक्षण' },
      { en: 'Wisdom', hi: 'ज्ञान' },
      { en: 'Solitude', hi: 'एकांत' },
    ],
    bestFor: [
      { en: 'Spiritual seekers', hi: 'आध्यात्मिक साधक' },
      { en: 'Researchers and scholars', hi: 'शोधकर्ता और विद्वान' },
      { en: 'Writers and philosophers', hi: 'लेखक और दार्शनिक' },
      { en: 'Those needing healing', hi: 'उपचार की जरूरत वाले' },
    ],
    challenges: [
      { en: 'Can feel isolating', hi: 'अलग-थलग महसूस हो सकता है' },
      { en: 'Not ideal for material pursuits', hi: 'भौतिक उद्देश्यों के लिए आदर्श नहीं' },
      { en: 'May bring mysterious events', hi: 'रहस्यमय घटनाएं हो सकती हैं' },
    ],
    colors: [
      { en: 'Violet', hi: 'बैंगनी' },
      { en: 'Lavender', hi: 'लैवेंडर' },
      { en: 'Purple', hi: 'जामुनी' },
    ],
    direction: { en: 'South-West', hi: 'दक्षिण-पश्चिम' },
  },
  8: {
    number: 8,
    planet: { en: 'Saturn', hi: 'शनि' },
    element: { en: 'Earth', hi: 'पृथ्वी' },
    energy: 'challenging',
    keywords: [
      { en: 'Power', hi: 'शक्ति' },
      { en: 'Karma', hi: 'कर्म' },
      { en: 'Material Success', hi: 'भौतिक सफलता' },
      { en: 'Authority', hi: 'अधिकार' },
    ],
    bestFor: [
      { en: 'Business tycoons', hi: 'व्यापार दिग्गज' },
      { en: 'Those in finance/banking', hi: 'वित्त/बैंकिंग में कार्यरत' },
      { en: 'Lawyers and judges', hi: 'वकील और न्यायाधीश' },
      { en: 'Those with strong Saturn', hi: 'मजबूत शनि वाले' },
    ],
    challenges: [
      { en: 'Can bring financial ups and downs', hi: 'वित्तीय उतार-चढ़ाव ला सकता है' },
      { en: 'May attract legal issues', hi: 'कानूनी मुद्दे आकर्षित कर सकता है' },
      { en: 'Requires discipline and patience', hi: 'अनुशासन और धैर्य चाहिए' },
    ],
    colors: [
      { en: 'Black', hi: 'काला' },
      { en: 'Dark Blue', hi: 'गहरा नीला' },
      { en: 'Grey', hi: 'धूसर' },
    ],
    direction: { en: 'West', hi: 'पश्चिम' },
  },
  9: {
    number: 9,
    planet: { en: 'Mars', hi: 'मंगल' },
    element: { en: 'Fire', hi: 'अग्नि' },
    energy: 'positive',
    keywords: [
      { en: 'Courage', hi: 'साहस' },
      { en: 'Completion', hi: 'पूर्णता' },
      { en: 'Humanitarianism', hi: 'मानवतावाद' },
      { en: 'Energy', hi: 'ऊर्जा' },
    ],
    bestFor: [
      { en: 'Humanitarians and helpers', hi: 'मानवतावादी और सहायक' },
      { en: 'Military and police', hi: 'सेना और पुलिस' },
      { en: 'Athletes and sportspersons', hi: 'एथलीट और खिलाड़ी' },
      { en: 'Social workers', hi: 'सामाजिक कार्यकर्ता' },
    ],
    challenges: [
      { en: 'Can bring arguments', hi: 'तर्क-वितर्क हो सकते हैं' },
      { en: 'May attract accidents', hi: 'दुर्घटनाएं आकर्षित कर सकता है' },
      { en: 'High energy can be exhausting', hi: 'उच्च ऊर्जा थकाऊ हो सकती है' },
    ],
    colors: [
      { en: 'Red', hi: 'लाल' },
      { en: 'Coral', hi: 'मूंगा' },
      { en: 'Scarlet', hi: 'लाल रंग' },
    ],
    direction: { en: 'South', hi: 'दक्षिण' },
  },
};

// Compatible numbers for each Life Path
// Remedies for challenging numbers
const REMEDIES: Record<number, BilingualText[]> = {
  4: [
    { en: 'Place a Ganesha idol at the entrance', hi: 'प्रवेश द्वार पर गणेश प्रतिमा रखें' },
    { en: 'Use more blue and grey colors in decor', hi: 'सजावट में नीले और धूसर रंग का अधिक उपयोग करें' },
    { en: 'Keep the South-West corner heavy with furniture', hi: 'दक्षिण-पश्चिम कोने में भारी फर्नीचर रखें' },
    { en: 'Light a lamp every evening', hi: 'हर शाम दीपक जलाएं' },
  ],
  7: [
    { en: 'Maintain a meditation or prayer room', hi: 'ध्यान या पूजा कक्ष बनाए रखें' },
    { en: 'Use lavender and violet colors', hi: 'लैवेंडर और बैंगनी रंगों का उपयोग करें' },
    { en: 'Keep the house well-lit to counter isolation energy', hi: 'अलगाव ऊर्जा का मुकाबला करने के लिए घर को अच्छी तरह रोशन रखें' },
    { en: 'Place crystals in the North-East', hi: 'उत्तर-पूर्व में क्रिस्टल रखें' },
    { en: 'Host regular social gatherings', hi: 'नियमित सामाजिक समारोह आयोजित करें' },
  ],
  8: [
    { en: 'Worship Lord Shani on Saturdays', hi: 'शनिवार को शनि देव की पूजा करें' },
    { en: 'Keep the house extremely clean', hi: 'घर को बेहद साफ रखें' },
    { en: 'Donate to the needy regularly', hi: 'नियमित रूप से जरूरतमंदों को दान करें' },
    { en: 'Use dark blue or black accents mindfully', hi: 'गहरे नीले या काले एक्सेंट का सावधानी से उपयोग करें' },
    { en: 'Maintain strict financial discipline', hi: 'सख्त वित्तीय अनुशासन बनाए रखें' },
    { en: 'Place a Shani Yantra in the West', hi: 'पश्चिम में शनि यंत्र रखें' },
  ],
};

// Enhancements for positive numbers
const ENHANCEMENTS: Record<number, BilingualText[]> = {
  1: [
    { en: 'Place a Sun symbol at the entrance', hi: 'प्रवेश द्वार पर सूर्य चिह्न लगाएं' },
    { en: 'Use golden and orange accents', hi: 'सुनहरे और नारंगी एक्सेंट का उपयोग करें' },
    { en: 'Keep the East direction open and bright', hi: 'पूर्व दिशा खुली और उज्ज्वल रखें' },
  ],
  2: [
    { en: 'Place a Moon or water element in North-West', hi: 'उत्तर-पश्चिम में चंद्रमा या जल तत्व रखें' },
    { en: 'Use white and silver colors', hi: 'सफेद और चांदी रंगों का उपयोग करें' },
    { en: 'Keep paired decorations for harmony', hi: 'सामंजस्य के लिए जोड़ी सजावट रखें' },
  ],
  3: [
    { en: 'Keep the North-East bright and clutter-free', hi: 'उत्तर-पूर्व उज्ज्वल और अव्यवस्था मुक्त रखें' },
    { en: 'Use yellow and purple colors', hi: 'पीले और बैंगनी रंगों का उपयोग करें' },
    { en: 'Display creative artwork', hi: 'रचनात्मक कलाकृति प्रदर्शित करें' },
  ],
  5: [
    { en: 'Keep the entrance vibrant and welcoming', hi: 'प्रवेश द्वार जीवंत और स्वागत योग्य रखें' },
    { en: 'Use green and turquoise colors', hi: 'हरे और फ़िरोज़ा रंगों का उपयोग करें' },
    { en: 'Install a wind chime at the entrance', hi: 'प्रवेश द्वार पर विंड चाइम लगाएं' },
  ],
  6: [
    { en: 'Create a beautiful garden or balcony', hi: 'सुंदर बगीचा या बालकनी बनाएं' },
    { en: 'Use pink and light blue colors', hi: 'गुलाबी और हल्के नीले रंगों का उपयोग करें' },
    { en: 'Display family photos in the South-West', hi: 'दक्षिण-पश्चिम में परिवार की तस्वीरें लगाएं' },
  ],
  9: [
    { en: 'Place Mars-related items in the South', hi: 'दक्षिण में मंगल संबंधित वस्तुएं रखें' },
    { en: 'Use red and coral accents', hi: 'लाल और मूंगा एक्सेंट का उपयोग करें' },
    { en: 'Keep the house energetic with plants', hi: 'पौधों से घर को ऊर्जावान रखें' },
  ],
};

/**
 * Get lucky days based on house number
 */
function getLuckyDays(number: number): BilingualText[] {
  const dayMapping: Record<number, BilingualText[]> = {
    1: [{ en: 'Sunday', hi: 'रविवार' }, { en: 'Monday', hi: 'सोमवार' }],
    2: [{ en: 'Monday', hi: 'सोमवार' }, { en: 'Friday', hi: 'शुक्रवार' }],
    3: [{ en: 'Thursday', hi: 'गुरुवार' }, { en: 'Sunday', hi: 'रविवार' }],
    4: [{ en: 'Saturday', hi: 'शनिवार' }, { en: 'Sunday', hi: 'रविवार' }],
    5: [{ en: 'Wednesday', hi: 'बुधवार' }, { en: 'Friday', hi: 'शुक्रवार' }],
    6: [{ en: 'Friday', hi: 'शुक्रवार' }, { en: 'Wednesday', hi: 'बुधवार' }],
    7: [{ en: 'Monday', hi: 'सोमवार' }, { en: 'Sunday', hi: 'रविवार' }],
    8: [{ en: 'Saturday', hi: 'शनिवार' }, { en: 'Thursday', hi: 'गुरुवार' }],
    9: [{ en: 'Tuesday', hi: 'मंगलवार' }, { en: 'Thursday', hi: 'गुरुवार' }],
  };
  return dayMapping[number] || [];
}

/** The digits and letters of a house number, added up. A letter counts by its place: A is 1, B is 2, Z is 26. */
function addUp(houseNumber: string): { total: number; steps: string[] } {
  const parts: { text: string; value: number }[] = [];
  for (const char of houseNumber.normalize('NFKC').toUpperCase()) {
    if (/[0-9०-९]/.test(char)) parts.push({ text: digitsOf(char), value: Number(digitsOf(char)) });
    else if (/[A-Z]/.test(char)) parts.push({ text: `${char}=${char.charCodeAt(0) - 64}`, value: char.charCodeAt(0) - 64 });
  }
  let total = parts.reduce((sum, part) => sum + part.value, 0);
  const steps = [`${houseNumber} → ${parts.map((part) => part.text).join(' + ')} = ${total}`];
  while (total > 9) {
    const digits = [...String(total)].map(Number);
    total = digits.reduce((sum, d) => sum + d, 0);
    steps.push(`${digits.join(' + ')} = ${total}`);
  }
  return { total, steps };
}

const VERDICT: Record<RatingLevel, BilingualText> = {
  excellent: { en: 'It is friendly to both your birth number and your Life Path.', hi: 'यह आपके मूलांक और भाग्यांक दोनों का मित्र है।' },
  good: { en: 'It suits you well.', hi: 'यह आपके लिए अच्छा है।' },
  average: { en: 'It is acceptable for you: it neither helps much nor harms.', hi: 'यह आपके लिए स्वीकार्य है: न विशेष लाभ, न हानि।' },
  challenging: { en: 'It does not get on with your own numbers. The traditional remedies below are meant for this.', hi: 'यह आपके अपने अंकों से मेल नहीं खाता। नीचे दिए पारंपरिक उपाय इसी के लिए हैं।' },
};

/** Null when there is nothing to add up: no digit from 1 to 9 and no letter. */
export function analyzeHouseNumber(input: HouseNumberInput): HouseNumberResult | null {
  const { houseNumber, ownerDob } = input;
  const { total, steps } = addUp(houseNumber);
  if (total === 0) return null;
  const meaning = NUMBER_MEANINGS[total];
  const owner = ownerDob
    ? { mulank: mulankOf(ownerDob.day), lifePath: lifePathOf(ownerDob.day, ownerDob.month, ownerDob.year) }
    : null;
  const rating = owner ? rateForPerson(total, owner) : null;

  // One verdict, written from the rating when there is an owner and from the number's own name when there is not.
  const needsCare = rating ? rating.level === 'challenging' : meaning.energy === 'challenging';
  const words = { en: meaning.keywords.map((k) => k.en.toLowerCase()).join(', '), hi: meaning.keywords.map((k) => k.hi).join(', ') };
  const overallVerdict: BilingualText = rating
    ? {
        en: `House number ${total} scores ${rating.points} out of ${rating.outOf} for you. ${VERDICT[rating.level].en} The number itself stands for ${words.en}.`,
        hi: `घर का अंक ${total} आपके लिए ${rating.outOf} में से ${rating.points} अंक पाता है। ${VERDICT[rating.level].hi} यह अंक स्वयं ${words.hi} का प्रतीक है।`,
      }
    : {
        en: `House number ${total} stands for ${words.en}. ${needsCare ? 'Tradition finds it demanding, and gives the remedies below.' : 'Tradition speaks well of it.'} Add the owner's birth date to see whether it suits them.`,
        hi: `घर का अंक ${total} ${words.hi} का प्रतीक है। ${needsCare ? 'परंपरा इसे कठिन मानती है और नीचे के उपाय बताती है।' : 'परंपरा इसे अच्छा मानती है।'} यह स्वामी के लिए उपयुक्त है या नहीं, यह जानने के लिए उनकी जन्म तिथि जोड़ें।`,
      };

  return {
    originalNumber: houseNumber,
    reducedNumber: total,
    reductionSteps: steps,
    meaning,
    rating,
    remedies: needsCare ? [...(owner ? [letterRemedy(total, owner)] : []), ...(REMEDIES[total] ?? GENERAL_REMEDIES)] : [],
    enhancements: needsCare ? [] : ENHANCEMENTS[total] ?? [],
    luckyDays: getLuckyDays(total),
    overallVerdict,
  };
}

/** The letter from A to I that turns this total into the best one for the owner. */
function letterRemedy(total: number, owner: BirthNumbers): BilingualText {
  const best = [1, 2, 3, 4, 5, 6, 7, 8, 9]
    .map((add) => ({ letter: String.fromCharCode(64 + add), to: reduce(total + add), rating: rateForPerson(total + add, owner) }))
    .reduce((a, b) => (b.rating.points > a.rating.points ? b : a));
  return {
    en: `Add the letter ${best.letter} to the name plate: the total becomes ${best.to}, which scores ${best.rating.points} out of ${best.rating.outOf} for you`,
    hi: `नाम पट्टिका में अक्षर ${best.letter} जोड़ें: योग ${best.to} हो जाता है, जो आपके लिए ${best.rating.outOf} में से ${best.rating.points} अंक पाता है`,
  };
}

const GENERAL_REMEDIES: BilingualText[] = [
  { en: 'Keep the entrance clean, bright and free of clutter', hi: 'प्रवेश द्वार साफ, उजला और अव्यवस्था मुक्त रखें' },
];

/**
 * Get all number meanings for reference
 */
export function getAllNumberMeanings(): NumberMeaning[] {
  return Object.values(NUMBER_MEANINGS);
}
