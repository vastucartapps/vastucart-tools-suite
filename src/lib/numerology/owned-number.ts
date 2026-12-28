/**
 * A number a person owns: a phone, an account, a vehicle.
 *
 * One reading for all three. The verdict is written last, from the finished rating, so the label, the
 * figure and the sentence can only say the same thing.
 */

import type { BilingualText } from '@/types';
import { birthNumbers, rateForPerson, reduce, type BirthNumbers, type Rating, type RatingLevel } from './core';

export interface OwnedReading {
  person: BirthNumbers | null;
  /** Null until a birth date is given: a number is lucky or not for somebody. */
  rating: Rating | null;
  level: RatingLevel;
  /** Totals from 1 to 9 that would suit this person better, best first. */
  betterTotals: number[];
  verdict: BilingualText;
}

export function readOwnedNumber(total: number, standing: number, noun: BilingualText, birthDate?: Date): OwnedReading {
  const person = birthDate ? birthNumbers(birthDate) : null;
  const rating = person ? rateForPerson(total, person) : null;
  if (!rating || !person) {
    // Without an owner only the number's general name in tradition can be told, and it is never called bad.
    const level: RatingLevel = standing >= 80 ? 'good' : 'average';
    return {
      person: null, rating: null, level, betterTotals: [],
      verdict: level === 'good'
        ? { en: `Your ${noun.en} adds up to ${total}, a number tradition speaks well of. Add your birth date to see whether it suits you.`, hi: `आपके ${noun.hi} का योग ${total} है, जिसे परंपरा अच्छा मानती है। यह आपके लिए उपयुक्त है या नहीं, यह जानने के लिए जन्म तिथि जोड़ें।` }
        : { en: `Your ${noun.en} adds up to ${total}, a number tradition finds mixed. Add your birth date to see whether it suits you.`, hi: `आपके ${noun.hi} का योग ${total} है, जिसे परंपरा मिला-जुला मानती है। यह आपके लिए उपयुक्त है या नहीं, यह जानने के लिए जन्म तिथि जोड़ें।` },
    };
  }
  const own = reduce(total);
  const betterTotals = [1, 2, 3, 4, 5, 6, 7, 8, 9]
    .map((n) => ({ n, points: rateForPerson(n, person).points }))
    .filter(({ n, points }) => n !== own && points > rating.points)
    .sort((a, b) => b.points - a.points || a.n - b.n)
    .slice(0, 3)
    .map(({ n }) => n);
  const say: Record<RatingLevel, BilingualText> = {
    excellent: { en: 'It is friendly to both your birth number and your Life Path, so there is no reason to change it.', hi: 'यह आपके मूलांक और भाग्यांक दोनों का मित्र है, इसलिए इसे बदलने का कोई कारण नहीं।' },
    good: { en: 'It suits you well. There is no need to change it.', hi: 'यह आपके लिए अच्छा है। बदलने की आवश्यकता नहीं।' },
    average: { en: 'It is acceptable: it neither helps much nor harms.', hi: 'यह स्वीकार्य है: न विशेष लाभ, न हानि।' },
    challenging: { en: 'It does not get on with your own numbers. If you are choosing a new one, prefer a better total.', hi: 'यह आपके अपने अंकों से मेल नहीं खाता। नया चुन रहे हों तो बेहतर योग वाला लें।' },
  };
  const tail = betterTotals.length && rating.level !== 'excellent'
    ? { en: ` Totals that suit you better: ${betterTotals.join(', ')}.`, hi: ` आपके लिए बेहतर योग: ${betterTotals.join(', ')}।` }
    : { en: '', hi: '' };
  return {
    person, rating, level: rating.level, betterTotals,
    verdict: {
      en: `Your ${noun.en} adds up to ${total} and scores ${rating.points} out of ${rating.outOf} for you. ${say[rating.level].en}${tail.en}`,
      hi: `आपके ${noun.hi} का योग ${total} है और आपके लिए ${rating.outOf} में से ${rating.points} अंक पाता है। ${say[rating.level].hi}${tail.hi}`,
    },
  };
}

