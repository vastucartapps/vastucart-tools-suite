/**
 * Name Correction Tool based on Vedic Numerology
 *
 * This module analyzes names using multiple numerology systems and suggests
 * corrections to achieve more favorable vibrations. It considers:
 * 1. Pythagorean system (Western)
 * 2. Chaldean system (Ancient Babylonian)
 * 3. Birth date compatibility
 * 4. Master number preservation
 * 5. Letter sound vibrations
 */

// ============================================================================
// ============================================================================

import {
  birthNumbersFromText, CHALDEAN, isMaster, lettersOf, PYTHAGOREAN, rateForPerson, reduce, suitedNumbers, sumLetters,
  type Rating,
} from './core';
import { spellingChanges, type SpellingChange } from './spelling-changes';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface NameCorrectionResult {
  originalName: string;
  lifePathNumber: number;
  birthDayNumber: number;
  pythagoreanNumber: number;
  chaldeanNumber: number;
  soulUrge: number;
  personality: number;
  planet: BilingualText;
  traits: BilingualText[];
  rating: Rating;
  targetNumbers: number[];
  /** Spellings that score higher than the name as it stands. Empty when nothing small does better. */
  changes: SpellingChange[];
  guidance: BilingualText;
}

// ============================================================================
// ============================================================================

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

// ============================================================================
// ============================================================================

const NUMBER_MEANINGS: Record<number, {
  meaning: BilingualText;
  planet: BilingualText;
  traits: BilingualText[];
}> = {
  1: {
    meaning: {
      en: 'Leadership, independence, originality, and new beginnings. Strong will and determination.',
      hi: 'नेतृत्व, स्वतंत्रता, मौलिकता और नई शुरुआत। मजबूत इच्छाशक्ति और दृढ़ संकल्प।',
    },
    planet: { en: 'Sun', hi: 'सूर्य' },
    traits: [
      { en: 'Natural leader', hi: 'प्राकृतिक नेता' },
      { en: 'Self-starter', hi: 'स्व-प्रेरित' },
      { en: 'Innovative', hi: 'नवोन्मेषी' },
    ],
  },
  2: {
    meaning: {
      en: 'Partnership, diplomacy, sensitivity, and cooperation. Harmony and balance.',
      hi: 'साझेदारी, कूटनीति, संवेदनशीलता और सहयोग। सामंजस्य और संतुलन।',
    },
    planet: { en: 'Moon', hi: 'चंद्रमा' },
    traits: [
      { en: 'Peacemaker', hi: 'शांति निर्माता' },
      { en: 'Intuitive', hi: 'अंतर्ज्ञानी' },
      { en: 'Supportive', hi: 'सहायक' },
    ],
  },
  3: {
    meaning: {
      en: 'Creativity, self-expression, communication, and joy. Artistic and social.',
      hi: 'रचनात्मकता, आत्म-अभिव्यक्ति, संचार और आनंद। कलात्मक और सामाजिक।',
    },
    planet: { en: 'Jupiter', hi: 'बृहस्पति' },
    traits: [
      { en: 'Creative', hi: 'रचनात्मक' },
      { en: 'Optimistic', hi: 'आशावादी' },
      { en: 'Expressive', hi: 'अभिव्यंजक' },
    ],
  },
  4: {
    meaning: {
      en: 'Stability, hard work, practicality, and foundation building. Disciplined and organized.',
      hi: 'स्थिरता, कड़ी मेहनत, व्यावहारिकता और नींव निर्माण। अनुशासित और संगठित।',
    },
    planet: { en: 'Rahu', hi: 'राहु' },
    traits: [
      { en: 'Methodical', hi: 'व्यवस्थित' },
      { en: 'Reliable', hi: 'विश्वसनीय' },
      { en: 'Hardworking', hi: 'मेहनती' },
    ],
  },
  5: {
    meaning: {
      en: 'Freedom, adventure, change, and versatility. Dynamic and progressive.',
      hi: 'स्वतंत्रता, साहसिक कार्य, परिवर्तन और बहुमुखी प्रतिभा। गतिशील और प्रगतिशील।',
    },
    planet: { en: 'Mercury', hi: 'बुध' },
    traits: [
      { en: 'Adaptable', hi: 'अनुकूलनीय' },
      { en: 'Communicative', hi: 'संचारी' },
      { en: 'Resourceful', hi: 'कुशल' },
    ],
  },
  6: {
    meaning: {
      en: 'Responsibility, love, nurturing, and domesticity. Caring and artistic.',
      hi: 'जिम्मेदारी, प्रेम, पालन-पोषण और घरेलू जीवन। देखभाल करने वाला और कलात्मक।',
    },
    planet: { en: 'Venus', hi: 'शुक्र' },
    traits: [
      { en: 'Nurturing', hi: 'पोषण करने वाला' },
      { en: 'Harmonious', hi: 'सामंजस्यपूर्ण' },
      { en: 'Responsible', hi: 'जिम्मेदार' },
    ],
  },
  7: {
    meaning: {
      en: 'Spirituality, introspection, wisdom, and analysis. Mystical and thoughtful.',
      hi: 'आध्यात्मिकता, आत्मनिरीक्षण, ज्ञान और विश्लेषण। रहस्यमय और विचारशील।',
    },
    planet: { en: 'Ketu', hi: 'केतु' },
    traits: [
      { en: 'Analytical', hi: 'विश्लेषणात्मक' },
      { en: 'Spiritual', hi: 'आध्यात्मिक' },
      { en: 'Introspective', hi: 'आत्मनिरीक्षणकर्ता' },
    ],
  },
  8: {
    meaning: {
      en: 'Power, abundance, achievement, and material success. Ambitious and authoritative.',
      hi: 'शक्ति, प्रचुरता, उपलब्धि और भौतिक सफलता। महत्वाकांक्षी और आधिकारिक।',
    },
    planet: { en: 'Saturn', hi: 'शनि' },
    traits: [
      { en: 'Ambitious', hi: 'महत्वाकांक्षी' },
      { en: 'Businesslike', hi: 'व्यापारिक' },
      { en: 'Authoritative', hi: 'प्रभावशाली' },
    ],
  },
  9: {
    meaning: {
      en: 'Humanitarianism, compassion, completion, and universal love. Selfless and wise.',
      hi: 'मानवतावाद, करुणा, पूर्णता और सार्वभौमिक प्रेम। निस्वार्थ और बुद्धिमान।',
    },
    planet: { en: 'Mars', hi: 'मंगल' },
    traits: [
      { en: 'Compassionate', hi: 'दयालु' },
      { en: 'Generous', hi: 'उदार' },
      { en: 'Idealistic', hi: 'आदर्शवादी' },
    ],
  },
};

// ============================================================================
// ============================================================================

/** Null when the name has no English letters to count. */
export function calculateNameCorrection(fullName: string, dateOfBirth: string): NameCorrectionResult | null {
  const letters = lettersOf(fullName);
  if (!letters) return null;
  const person = birthNumbersFromText(dateOfBirth);
  const number = reduce(sumLetters(letters, PYTHAGOREAN), true);
  const rating = rateForPerson(number, person);
  const changes = spellingChanges(fullName, person);
  const meaning = NUMBER_MEANINGS[reduce(number)];
  const numberText = isMaster(number) ? `${number}/${reduce(number)}` : `${number}`;

  const fits = rating.level === 'excellent' || rating.level === 'good';
  const guidance: BilingualText = fits
    ? {
        en: `"${fullName}" adds up to ${numberText} and scores ${rating.points} out of ${rating.outOf} for you. It suits you, so there is no need to change it.${changes.length ? ' The spellings below score a little higher, if you ever want one.' : ''}`,
        hi: `"${fullName}" का योग ${numberText} है और आपके लिए ${rating.outOf} में से ${rating.points} अंक पाता है। यह आपके अनुकूल है, इसलिए बदलने की आवश्यकता नहीं।${changes.length ? ' यदि आप चाहें तो नीचे की वर्तनी थोड़े अधिक अंक पाती हैं।' : ''}`,
      }
    : changes.length
      ? {
          en: `"${fullName}" adds up to ${numberText} and scores ${rating.points} out of ${rating.outOf} for you. The spellings below score higher.`,
          hi: `"${fullName}" का योग ${numberText} है और आपके लिए ${rating.outOf} में से ${rating.points} अंक पाता है। नीचे की वर्तनी अधिक अंक पाती हैं।`,
        }
      : {
          en: `"${fullName}" adds up to ${numberText} and scores ${rating.points} out of ${rating.outOf} for you. No one-letter change does better. Try an initial or a shorter form of the name in the test box below.`,
          hi: `"${fullName}" का योग ${numberText} है और आपके लिए ${rating.outOf} में से ${rating.points} अंक पाता है। एक अक्षर के बदलाव से यह बेहतर नहीं होता। नीचे परीक्षण बॉक्स में आद्याक्षर या छोटा नाम आज़माएँ।`,
        };

  const partOf = (wanted: (letter: string) => boolean) =>
    reduce(sumLetters([...letters].filter(wanted).join(''), PYTHAGOREAN), true);

  return {
    originalName: fullName,
    lifePathNumber: person.lifePath,
    birthDayNumber: person.mulank,
    pythagoreanNumber: number,
    chaldeanNumber: reduce(sumLetters(letters, CHALDEAN), true),
    soulUrge: partOf((letter) => VOWELS.has(letter)),
    personality: partOf((letter) => !VOWELS.has(letter)),
    planet: meaning.planet,
    traits: meaning.traits,
    rating,
    targetNumbers: suitedNumbers(person),
    changes,
    guidance,
  };
}
