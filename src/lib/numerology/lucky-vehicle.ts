/**
 * Lucky Vehicle Number Calculator
 * Numerology-based vehicle number analysis. No number is presented as safer or more dangerous than another.
 */

import type { Rating, RatingLevel } from './core';
import { readOwnedNumber } from './owned-number';
export interface BilingualText {
  en: string;
  hi: string;
}

export interface VehicleNumberResult {
  // The vehicle number analyzed
  vehicleNumber: string;

  // Total number (reduced)
  totalNumber: number;
  isMasterNumber: boolean;

  // Breakdown
  digitSum: number;
  reductionSteps: number[];

  level: RatingLevel;
  rating: Rating | null;

  // Vehicle number meaning
  numberMeaning: BilingualText;

  // Positive attributes
  positiveAttributes: BilingualText[];

  // Safety tips
  safetyTips: BilingualText[];

  // Best vehicle types for this number
  bestVehicleTypes: BilingualText[];

  // Ruling planet
  rulingPlanet: BilingualText;

  // Compatibility with birth date

  // Overall verdict
  verdict: BilingualText;
}

// Vehicle numerology meanings
const VEHICLE_MEANINGS: Record<number, {
  meaning: BilingualText;
  positiveAttributes: BilingualText[];
  bestVehicleTypes: BilingualText[];
  rulingPlanet: BilingualText;
  /** How well tradition speaks of the number in general, for ranking only. Never shown. */
  baseScore: number;
}> = {
  1: {
    meaning: {
      en: 'Number 1 represents leadership and independence. This vehicle will take you to new beginnings and solo adventures.',
      hi: 'अंक 1 नेतृत्व और स्वतंत्रता का प्रतिनिधित्व करता है। यह वाहन आपको नई शुरुआत और एकल साहसिक कार्यों में ले जाएगा।'
    },
    positiveAttributes: [{ en: 'Traditionally linked with leadership and new beginnings', hi: 'परंपरा में नेतृत्व और नई शुरुआत से जुड़ा' }],
    bestVehicleTypes: [
      { en: 'Sports cars', hi: 'स्पोर्ट्स कार' },
      { en: 'Motorcycles', hi: 'मोटरसाइकिल' },
      { en: 'Personal sedans', hi: 'व्यक्तिगत सेडान' },
    ],
    rulingPlanet: { en: 'Sun (Surya)', hi: 'सूर्य' },
    baseScore: 75,
  },
  2: {
    meaning: {
      en: 'Number 2 represents partnership and cooperation. This vehicle is excellent for family trips and shared journeys.',
      hi: 'अंक 2 साझेदारी और सहयोग का प्रतिनिधित्व करता है। यह वाहन पारिवारिक यात्राओं और साझा यात्राओं के लिए उत्कृष्ट है।'
    },
    positiveAttributes: [{ en: 'Traditionally linked with family and shared journeys', hi: 'परंपरा में परिवार और साझा यात्राएँ से जुड़ा' }],
    bestVehicleTypes: [
      { en: 'Family SUVs', hi: 'फैमिली एसयूवी' },
      { en: 'Minivans', hi: 'मिनीवैन' },
      { en: 'Hatchbacks', hi: 'हैचबैक' },
    ],
    rulingPlanet: { en: 'Moon (Chandra)', hi: 'चंद्रमा' },
    baseScore: 70,
  },
  3: {
    meaning: {
      en: 'Number 3 brings Jupiter\'s blessings of expansion and protection. One of the most auspicious numbers for vehicles.',
      hi: 'अंक 3 गुरु की विस्तार और सुरक्षा का आशीर्वाद लाता है। वाहनों के लिए सबसे शुभ अंकों में से एक।'
    },
    positiveAttributes: [{ en: 'Traditionally linked with learning and long journeys', hi: 'परंपरा में विद्या और लंबी यात्राएँ से जुड़ा' }],
    bestVehicleTypes: [
      { en: 'Premium sedans', hi: 'प्रीमियम सेडान' },
      { en: 'Luxury SUVs', hi: 'लक्जरी एसयूवी' },
      { en: 'Commercial vehicles', hi: 'वाणिज्यिक वाहन' },
    ],
    rulingPlanet: { en: 'Jupiter (Guru)', hi: 'गुरु/बृहस्पति' },
    baseScore: 92,
  },
  4: {
    meaning: {
      en: 'Number 4 represents stability but also unexpected events. Rahu\'s influence requires extra caution.',
      hi: 'अंक 4 स्थिरता का प्रतिनिधित्व करता है लेकिन अप्रत्याशित घटनाएं भी। राहु के प्रभाव में अतिरिक्त सावधानी की आवश्यकता है।'
    },
    positiveAttributes: [{ en: 'Traditionally linked with order and daily work', hi: 'परंपरा में व्यवस्था और रोज़ का काम से जुड़ा' }],
    bestVehicleTypes: [
      { en: 'Work trucks', hi: 'कार्य ट्रक' },
      { en: 'Delivery vehicles', hi: 'डिलीवरी वाहन' },
    ],
    rulingPlanet: { en: 'Rahu', hi: 'राहु' },
    baseScore: 50,
  },
  5: {
    meaning: {
      en: 'Number 5 represents Mercury\'s energy of movement and communication. Excellent for frequent travelers.',
      hi: 'अंक 5 बुध की गति और संचार ऊर्जा का प्रतिनिधित्व करता है। बार-बार यात्रा करने वालों के लिए उत्कृष्ट।'
    },
    positiveAttributes: [{ en: 'Traditionally linked with movement and trade', hi: 'परंपरा में गति और व्यापार से जुड़ा' }],
    bestVehicleTypes: [
      { en: 'Compact cars', hi: 'कॉम्पैक्ट कार' },
      { en: 'Scooters and bikes', hi: 'स्कूटर और बाइक' },
      { en: 'Taxi/Uber vehicles', hi: 'टैक्सी/उबर वाहन' },
    ],
    rulingPlanet: { en: 'Mercury (Budh)', hi: 'बुध' },
    baseScore: 85,
  },
  6: {
    meaning: {
      en: 'Number 6 is Venus\'s number bringing comfort and luxury. Excellent for beautiful and comfortable vehicles.',
      hi: 'अंक 6 शुक्र का अंक है जो आराम और विलासिता लाता है। सुंदर और आरामदायक वाहनों के लिए उत्कृष्ट।'
    },
    positiveAttributes: [{ en: 'Traditionally linked with comfort and beauty', hi: 'परंपरा में सुख और सौंदर्य से जुड़ा' }],
    bestVehicleTypes: [
      { en: 'Luxury cars', hi: 'लक्जरी कार' },
      { en: 'Premium SUVs', hi: 'प्रीमियम एसयूवी' },
      { en: 'Beautiful vintage cars', hi: 'सुंदर विंटेज कार' },
    ],
    rulingPlanet: { en: 'Venus (Shukra)', hi: 'शुक्र' },
    baseScore: 88,
  },
  7: {
    meaning: {
      en: 'Number 7 represents Ketu\'s spiritual and unconventional energy. May bring unexpected travel experiences.',
      hi: 'अंक 7 केतु की आध्यात्मिक और अपरंपरागत ऊर्जा का प्रतिनिधित्व करता है। अप्रत्याशित यात्रा अनुभव ला सकता है।'
    },
    positiveAttributes: [{ en: 'Traditionally linked with quiet and pilgrimage', hi: 'परंपरा में शांति और तीर्थ यात्रा से जुड़ा' }],
    bestVehicleTypes: [
      { en: 'Off-road vehicles', hi: 'ऑफ-रोड वाहन' },
      { en: 'Adventure bikes', hi: 'एडवेंचर बाइक' },
    ],
    rulingPlanet: { en: 'Ketu', hi: 'केतु' },
    baseScore: 55,
  },
  8: {
    meaning: {
      en: 'Number 8 represents Saturn\'s karma. Requires discipline and patience. Results depend on karmic factors.',
      hi: 'अंक 8 शनि के कर्म का प्रतिनिधित्व करता है। अनुशासन और धैर्य की आवश्यकता है। परिणाम कर्मिक कारकों पर निर्भर करते हैं।'
    },
    positiveAttributes: [{ en: 'Traditionally linked with patience and heavy work', hi: 'परंपरा में धैर्य और भारी काम से जुड़ा' }],
    bestVehicleTypes: [
      { en: 'Heavy trucks', hi: 'भारी ट्रक' },
      { en: 'Industrial vehicles', hi: 'औद्योगिक वाहन' },
      { en: 'Old reliable cars', hi: 'पुरानी विश्वसनीय कार' },
    ],
    rulingPlanet: { en: 'Saturn (Shani)', hi: 'शनि' },
    baseScore: 58,
  },
  9: {
    meaning: {
      en: 'Number 9 represents Mars\'s energy and courage. Great for powerful vehicles and adventurous journeys.',
      hi: 'अंक 9 मंगल की ऊर्जा और साहस का प्रतिनिधित्व करता है। शक्तिशाली वाहनों और साहसिक यात्राओं के लिए बढ़िया।'
    },
    positiveAttributes: [{ en: 'Traditionally linked with energy and courage', hi: 'परंपरा में ऊर्जा और साहस से जुड़ा' }],
    bestVehicleTypes: [
      { en: 'Sports bikes', hi: 'स्पोर्ट्स बाइक' },
      { en: 'Emergency vehicles', hi: 'आपातकालीन वाहन' },
      { en: 'High-performance cars', hi: 'हाई-परफॉर्मेंस कार' },
    ],
    rulingPlanet: { en: 'Mars (Mangal)', hi: 'मंगल' },
    baseScore: 72,
  },
  11: {
    meaning: {
      en: 'Master Number 11 brings spiritual protection and intuitive driving. Highly auspicious for vehicles.',
      hi: 'मास्टर नंबर 11 आध्यात्मिक सुरक्षा और सहज ड्राइविंग लाता है। वाहनों के लिए अत्यधिक शुभ।'
    },
    positiveAttributes: [{ en: 'Traditionally linked with intuition and ideals', hi: 'परंपरा में अंतर्ज्ञान और आदर्श से जुड़ा' }],
    bestVehicleTypes: [
      { en: 'Any vehicle with proper care', hi: 'उचित देखभाल के साथ कोई भी वाहन' },
      { en: 'Electric vehicles', hi: 'इलेक्ट्रिक वाहन' },
    ],
    rulingPlanet: { en: 'Uranus/Moon', hi: 'यूरेनस/चंद्रमा' },
    baseScore: 90,
  },
  22: {
    meaning: {
      en: 'Master Number 22 is the Master Builder. Excellent for commercial and high-value vehicles.',
      hi: 'मास्टर नंबर 22 मास्टर बिल्डर है। वाणिज्यिक और उच्च मूल्य वाले वाहनों के लिए उत्कृष्ट।'
    },
    positiveAttributes: [{ en: 'Traditionally linked with large plans and business', hi: 'परंपरा में बड़ी योजनाएँ और व्यवसाय से जुड़ा' }],
    bestVehicleTypes: [
      { en: 'Luxury buses', hi: 'लक्जरी बसें' },
      { en: 'Commercial trucks', hi: 'वाणिज्यिक ट्रक' },
      { en: 'Fleet vehicles', hi: 'फ्लीट वाहन' },
    ],
    rulingPlanet: { en: 'Saturn/Master Energy', hi: 'शनि/मास्टर ऊर्जा' },
    baseScore: 88,
  },
};

// Letter to number mapping (Chaldean-based)
const LETTER_VALUES: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

/**
 * Calculate digit sum with reduction steps
 */
function calculateDigitSum(values: number[]): { sum: number; steps: number[] } {
  const steps: number[] = [];
  let sum = values.reduce((a, b) => a + b, 0);
  steps.push(sum);

  while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
    let newSum = 0;
    for (const digit of sum.toString()) {
      newSum += parseInt(digit);
    }
    sum = newSum;
    steps.push(sum);
  }

  return { sum, steps };
}

/**
 * Parse vehicle number and extract values
 */
function parseVehicleNumber(vehicleNumber: string): { digits: number[]; letters: number[] } {
  const cleanNumber = vehicleNumber.toUpperCase().replace(/[\s\-]/g, '');
  const digits: number[] = [];
  const letters: number[] = [];

  for (const char of cleanNumber) {
    if (/\d/.test(char)) {
      digits.push(parseInt(char));
    } else if (/[A-Z]/.test(char)) {
      letters.push(LETTER_VALUES[char] || 0);
    }
  }

  return { digits, letters };
}

/**
 * Analyze vehicle number
 */
export function analyzeVehicleNumber(
  vehicleNumber: string,
  birthDate?: Date
): VehicleNumberResult {
  const cleanNumber = vehicleNumber.toUpperCase().replace(/[\s\-]/g, '');
  const { digits, letters } = parseVehicleNumber(vehicleNumber);

  // Combine all values
  const allValues = [...digits, ...letters];
  const { sum, steps } = calculateDigitSum(allValues);
  const digitSum = steps[0];

  const isMasterNumber = sum === 11 || sum === 22;

  // Get meaning
  const meaningKey = VEHICLE_MEANINGS[sum] ? sum : (sum === 33 ? 6 : sum % 9 || 9);
  const vehicleData = VEHICLE_MEANINGS[meaningKey] || VEHICLE_MEANINGS[1];

  const { rating, level, verdict } = readOwnedNumber(sum, vehicleData.baseScore, { en: 'vehicle number', hi: 'वाहन नंबर' }, birthDate);

  return {
    vehicleNumber: cleanNumber,
    totalNumber: sum,
    isMasterNumber,
    digitSum,
    reductionSteps: steps,
    level,
    rating,
    numberMeaning: vehicleData.meaning,
    positiveAttributes: vehicleData.positiveAttributes,
    safetyTips: SAFETY_TIPS,
    bestVehicleTypes: vehicleData.bestVehicleTypes,
    rulingPlanet: vehicleData.rulingPlanet,
    verdict,
  };
}

/** The same for every number: road safety has nothing to do with the plate. */
const SAFETY_TIPS: BilingualText[] = [
  { en: 'Wear a seat belt or helmet on every trip, however short', hi: 'हर यात्रा में, चाहे छोटी हो, सीट बेल्ट या हेलमेट पहनें' },
  { en: 'Check tyres, brakes and lights every month', hi: 'हर महीने टायर, ब्रेक और लाइट जाँचें' },
  { en: 'Keep insurance, registration and emergency contacts up to date', hi: 'बीमा, पंजीकरण और आपातकालीन संपर्क अद्यतन रखें' },
  { en: 'Many families perform a vehicle puja before the first drive', hi: 'कई परिवार पहली बार चलाने से पहले वाहन पूजा करते हैं' },
];
