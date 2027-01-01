/**
 * Child name numerology.
 *
 * The number of a name (letters A to I count 1 to 9, J to R again, S to Z again) is compared with the Life
 * Path of each parent: friendly 2, neutral 1, unfriendly 0, starting from 1, so 5 is the most. Wished-for
 * qualities never change the rating. They only decide the order among names with the same rating.
 */

import { CHILD_NAMES } from '../data/child-names';
import { lifePathOf, PYTHAGOREAN, rateAgainst, reduce, sumLetters, type Rating } from './core';

interface BilingualText {
  en: string;
  hi: string;
}

// Number traits and meanings
const NUMBER_TRAITS: Record<number, { traits: BilingualText; careers: BilingualText; qualities: string[] }> = {
  1: {
    traits: {
      en: 'Leadership, Independence, Originality, Ambition, Pioneering Spirit',
      hi: 'नेतृत्व, स्वतंत्रता, मौलिकता, महत्वाकांक्षा, अग्रणी भावना',
    },
    careers: {
      en: 'Entrepreneur, CEO, Inventor, Director, Self-employed Professional',
      hi: 'उद्यमी, CEO, आविष्कारक, निर्देशक, स्व-रोजगार पेशेवर',
    },
    qualities: ['leadership', 'independence', 'ambition', 'courage'],
  },
  2: {
    traits: {
      en: 'Diplomacy, Cooperation, Sensitivity, Balance, Partnership',
      hi: 'कूटनीति, सहयोग, संवेदनशीलता, संतुलन, साझेदारी',
    },
    careers: {
      en: 'Diplomat, Counselor, Mediator, Team Player, Support Roles',
      hi: 'राजनयिक, परामर्शदाता, मध्यस्थ, टीम खिलाड़ी, सहायक भूमिकाएं',
    },
    qualities: ['harmony', 'cooperation', 'sensitivity', 'patience'],
  },
  3: {
    traits: {
      en: 'Creativity, Expression, Joy, Communication, Artistic Talent',
      hi: 'रचनात्मकता, अभिव्यक्ति, आनंद, संचार, कलात्मक प्रतिभा',
    },
    careers: {
      en: 'Artist, Writer, Speaker, Entertainer, Designer',
      hi: 'कलाकार, लेखक, वक्ता, मनोरंजनकर्ता, डिजाइनर',
    },
    qualities: ['creativity', 'expression', 'joy', 'communication'],
  },
  4: {
    traits: {
      en: 'Stability, Hard Work, Discipline, Organization, Practicality',
      hi: 'स्थिरता, कठिन परिश्रम, अनुशासन, संगठन, व्यावहारिकता',
    },
    careers: {
      en: 'Engineer, Architect, Manager, Accountant, Builder',
      hi: 'इंजीनियर, वास्तुकार, प्रबंधक, लेखाकार, निर्माता',
    },
    qualities: ['stability', 'discipline', 'hardwork', 'organization'],
  },
  5: {
    traits: {
      en: 'Freedom, Adventure, Versatility, Change, Curiosity',
      hi: 'स्वतंत्रता, साहस, बहुमुखी प्रतिभा, परिवर्तन, जिज्ञासा',
    },
    careers: {
      en: 'Traveler, Journalist, Sales, Marketing, Explorer',
      hi: 'यात्री, पत्रकार, बिक्री, विपणन, खोजकर्ता',
    },
    qualities: ['freedom', 'adventure', 'versatility', 'curiosity'],
  },
  6: {
    traits: {
      en: 'Responsibility, Love, Nurturing, Family, Harmony',
      hi: 'जिम्मेदारी, प्रेम, पालन-पोषण, परिवार, सामंजस्य',
    },
    careers: {
      en: 'Teacher, Healer, Counselor, Home Designer, Caregiver',
      hi: 'शिक्षक, चिकित्सक, परामर्शदाता, गृह डिजाइनर, देखभालकर्ता',
    },
    qualities: ['love', 'family', 'responsibility', 'nurturing'],
  },
  7: {
    traits: {
      en: 'Wisdom, Spirituality, Analysis, Introspection, Research',
      hi: 'ज्ञान, आध्यात्मिकता, विश्लेषण, आत्मनिरीक्षण, अनुसंधान',
    },
    careers: {
      en: 'Scientist, Researcher, Philosopher, Spiritual Guide, Analyst',
      hi: 'वैज्ञानिक, शोधकर्ता, दार्शनिक, आध्यात्मिक मार्गदर्शक, विश्लेषक',
    },
    qualities: ['wisdom', 'spirituality', 'analysis', 'intuition'],
  },
  8: {
    traits: {
      en: 'Power, Success, Material Abundance, Authority, Achievement',
      hi: 'शक्ति, सफलता, भौतिक समृद्धि, अधिकार, उपलब्धि',
    },
    careers: {
      en: 'Business Owner, Executive, Banker, Politician, Judge',
      hi: 'व्यवसाय स्वामी, कार्यकारी, बैंकर, राजनेता, न्यायाधीश',
    },
    qualities: ['success', 'power', 'wealth', 'authority'],
  },
  9: {
    traits: {
      en: 'Compassion, Humanitarianism, Wisdom, Completion, Universal Love',
      hi: 'करुणा, मानवतावाद, ज्ञान, पूर्णता, सार्वभौमिक प्रेम',
    },
    careers: {
      en: 'Philanthropist, Doctor, Social Worker, Artist, Spiritual Leader',
      hi: 'परोपकारी, डॉक्टर, समाज सेवक, कलाकार, आध्यात्मिक नेता',
    },
    qualities: ['compassion', 'humanitarian', 'wisdom', 'service'],
  },
  11: {
    traits: {
      en: 'Intuition, Inspiration, Spiritual Insight, Visionary, Idealism',
      hi: 'अंतर्ज्ञान, प्रेरणा, आध्यात्मिक अंतर्दृष्टि, दूरदर्शी, आदर्शवाद',
    },
    careers: {
      en: 'Spiritual Teacher, Counselor, Inventor, Artist, Healer',
      hi: 'आध्यात्मिक शिक्षक, परामर्शदाता, आविष्कारक, कलाकार, चिकित्सक',
    },
    qualities: ['intuition', 'spirituality', 'inspiration', 'vision'],
  },
  22: {
    traits: {
      en: 'Master Builder, Practicality, Vision, Achievement, Legacy',
      hi: 'मास्टर बिल्डर, व्यावहारिकता, दृष्टि, उपलब्धि, विरासत',
    },
    careers: {
      en: 'Architect, Diplomat, Politician, Large-scale Project Leader',
      hi: 'वास्तुकार, राजनयिक, राजनेता, बड़े पैमाने पर परियोजना नेता',
    },
    qualities: ['mastery', 'building', 'vision', 'achievement'],
  },
};

// Quality to number mapping
const QUALITY_TO_NUMBERS: Record<string, number[]> = {
  leadership: [1, 8],
  independence: [1, 5],
  ambition: [1, 8],
  courage: [1, 9],
  harmony: [2, 6],
  cooperation: [2, 6],
  sensitivity: [2, 7],
  patience: [2, 4],
  creativity: [3, 5, 9],
  expression: [3, 5],
  joy: [3, 5],
  communication: [3, 5],
  stability: [4, 8],
  discipline: [4, 8],
  hardwork: [4, 8],
  organization: [4, 8],
  freedom: [5],
  adventure: [5, 9],
  versatility: [5, 3],
  curiosity: [5, 7],
  love: [6, 2],
  family: [6, 2],
  responsibility: [6, 4],
  nurturing: [6, 2],
  wisdom: [7, 9],
  spirituality: [7, 9, 11],
  analysis: [7, 4],
  intuition: [7, 11],
  success: [8, 1],
  power: [8, 1],
  wealth: [8, 4],
  authority: [8, 1],
  compassion: [9, 6],
  humanitarian: [9, 6],
  service: [9, 6],
  mastery: [22, 8],
  building: [22, 4],
  vision: [11, 22],
  inspiration: [11, 3],
};

export interface ParentInfo {
  day: number;
  month: number;
  year: number;
}

export interface ChildNameInput {
  father: ParentInfo;
  mother: ParentInfo;
  childGender: 'male' | 'female' | 'any';
  desiredQualities: string[];
  preferredStartingLetter?: string;
}

export interface NameSuggestion {
  name: string;
  nameHi: string;
  meaning: BilingualText;
  gender: 'male' | 'female';
  origin: string;
  nameNumber: number;
  rating: Rating;
  matchesQualities: boolean;
  traits: BilingualText;
}

export interface ChildNameResult {
  fatherLifePath: number;
  motherLifePath: number;
  combinedNumber: number;
  /** The numbers from 1 to 9 that score best with both parents. */
  idealNumbers: number[];
  /** The letters whose own number is one of the ideal numbers. */
  recommendedLetters: string[];
  nameSuggestions: NameSuggestion[];
  guidance: BilingualText;
}

const SHOWN = 15;

export function calculateChildNameSuggestions(input: ChildNameInput): ChildNameResult {
  const { father, mother, childGender, desiredQualities, preferredStartingLetter } = input;
  const fatherLifePath = lifePathOf(father.day, father.month, father.year);
  const motherLifePath = lifePathOf(mother.day, mother.month, mother.year);
  const rate = (n: number) => rateAgainst(n, [
    { number: fatherLifePath, what: { en: 'the father’s Life Path', hi: 'पिता के भाग्यांक', whose: 'someone else' } },
    { number: motherLifePath, what: { en: 'the mother’s Life Path', hi: 'माता के भाग्यांक', whose: 'someone else' } },
  ]);

  const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const best = Math.max(...digits.map((n) => rate(n).points));
  const idealNumbers = digits.filter((n) => rate(n).points === best);
  const recommendedLetters = Object.keys(PYTHAGOREAN).filter((letter) => idealNumbers.includes(PYTHAGOREAN[letter])).sort();
  const wished = new Set(desiredQualities.flatMap((quality) => QUALITY_TO_NUMBERS[quality] ?? []));

  const nameSuggestions = CHILD_NAMES
    .filter((entry) => childGender === 'any' || entry.gender === childGender)
    .filter((entry) => !preferredStartingLetter || entry.name[0] === preferredStartingLetter.toUpperCase())
    .map((entry): NameSuggestion => {
      const nameNumber = reduce(sumLetters(entry.name, PYTHAGOREAN), true);
      return {
        ...entry,
        nameNumber,
        rating: rate(nameNumber),
        matchesQualities: wished.has(nameNumber) || wished.has(reduce(nameNumber)),
        traits: (NUMBER_TRAITS[nameNumber] ?? NUMBER_TRAITS[reduce(nameNumber)]).traits,
      };
    })
    .sort((a, b) =>
      b.rating.points - a.rating.points
      || Number(b.matchesQualities) - Number(a.matchesQualities)
      || (a.name < b.name ? -1 : 1))
    .slice(0, SHOWN);

  return {
    fatherLifePath,
    motherLifePath,
    combinedNumber: reduce(reduce(fatherLifePath) + reduce(motherLifePath)),
    idealNumbers,
    recommendedLetters,
    nameSuggestions,
    guidance: {
      en: `With the father’s Life Path ${fatherLifePath} and the mother’s ${motherLifePath}, name numbers ${idealNumbers.join(', ')} score highest, ${best} out of 5. A family that names by the birth star should choose the first letter from the child’s nakshatra, and use the number to decide between names or spellings.`,
      hi: `पिता के भाग्यांक ${fatherLifePath} और माता के भाग्यांक ${motherLifePath} के साथ नामांक ${idealNumbers.join(', ')} को सबसे अधिक, 5 में से ${best} अंक मिलते हैं। जो परिवार जन्म नक्षत्र से नाम रखते हैं, वे पहला अक्षर शिशु के नक्षत्र से चुनें और अंक से नामों या वर्तनी के बीच निर्णय लें।`,
    },
  };
}

// Available qualities for UI
export const AVAILABLE_QUALITIES = [
  { value: 'leadership', label: { en: 'Leadership', hi: 'नेतृत्व' } },
  { value: 'creativity', label: { en: 'Creativity', hi: 'रचनात्मकता' } },
  { value: 'wisdom', label: { en: 'Wisdom', hi: 'ज्ञान' } },
  { value: 'success', label: { en: 'Success', hi: 'सफलता' } },
  { value: 'harmony', label: { en: 'Harmony', hi: 'सामंजस्य' } },
  { value: 'spirituality', label: { en: 'Spirituality', hi: 'आध्यात्मिकता' } },
  { value: 'courage', label: { en: 'Courage', hi: 'साहस' } },
  { value: 'love', label: { en: 'Love & Compassion', hi: 'प्रेम और करुणा' } },
  { value: 'stability', label: { en: 'Stability', hi: 'स्थिरता' } },
  { value: 'adventure', label: { en: 'Adventure', hi: 'साहसिकता' } },
  { value: 'wealth', label: { en: 'Wealth', hi: 'धन' } },
  { value: 'intuition', label: { en: 'Intuition', hi: 'अंतर्ज्ञान' } },
];
