/**
 * Manglik dosha: Mars in the 1st, 2nd, 4th, 7th, 8th or 12th house, counted from the ascendant, the Moon and
 * Venus. One reference is mild, two medium, all three full. A cancellation sets it aside; a softening does not.
 */

import type { FullChartData } from './index';
import { aspectsSign, dignityOf, signOf, signOfHouse, together } from './engine/rules';

interface Text { en: string; hi: string }

export const MANGLIK_HOUSES = [1, 2, 4, 7, 8, 12];

export type ManglikGrade = 'none' | 'mild' | 'medium' | 'full';
export type ManglikFrom = 'lagna' | 'moon' | 'venus';

export interface ManglikResult {
  marks: { from: ManglikFrom; house: number; counts: boolean }[];
  grade: ManglikGrade;
  cancelled: boolean;
  cancellations: Text[];
  softenings: Text[];
}

const GRADES: ManglikGrade[] = ['none', 'mild', 'medium', 'full'];

export function manglikOf(chart: FullChartData): ManglikResult {
  const mars = signOf(chart, 'mars');
  const houseFrom = (sign: number) => ((mars - sign + 12) % 12) + 1;
  const marks = ([
    ['lagna', chart.lagna.sign.index], ['moon', signOf(chart, 'moon')], ['venus', signOf(chart, 'venus')],
  ] as [ManglikFrom, number][]).map(([from, sign]) => {
    const house = houseFrom(sign);
    return { from, house, counts: MANGLIK_HOUSES.includes(house) };
  });
  const grade = GRADES[marks.filter((mark) => mark.counts).length];
  if (grade === 'none') return { marks, grade, cancelled: false, cancellations: [], softenings: [] };

  const cancellations: Text[] = [];
  const dignity = dignityOf(chart, 'mars');
  if (dignity === 'own') cancellations.push({ en: 'Mars is in its own sign', hi: 'मंगल अपनी राशि में है' });
  if (dignity === 'exalted') cancellations.push({ en: 'Mars is exalted in Capricorn', hi: 'मंगल मकर में उच्च का है' });
  if (together(chart, 'jupiter', 'mars')) cancellations.push({ en: 'Jupiter is with Mars', hi: 'गुरु मंगल के साथ है' });
  else if (aspectsSign('jupiter', signOf(chart, 'jupiter'), mars)) cancellations.push({ en: 'Jupiter looks at Mars', hi: 'गुरु की दृष्टि मंगल पर है' });

  const softenings: Text[] = [];
  const seventh = signOfHouse(chart, 7);
  for (const [planet, en, hi] of [['jupiter', 'Jupiter', 'गुरु'], ['venus', 'Venus', 'शुक्र']]) {
    if (signOf(chart, planet) === seventh) softenings.push({ en: `${en} is in the 7th house, the house of marriage`, hi: `${hi} विवाह के सातवें भाव में है` });
  }
  if (marks[0].house === 1 && [4, 10].includes(mars)) {
    softenings.push({ en: 'Mars is in the 1st house in Leo or Aquarius, where many texts do not count it', hi: 'मंगल पहले भाव में सिंह या कुंभ राशि में है, जहाँ कई ग्रंथ इसे नहीं गिनते' });
  }
  if (marks[0].house === 7 && [3, 4].includes(mars)) {
    softenings.push({ en: 'Mars is in the 7th house in Cancer or Leo, a traditional exception', hi: 'मंगल सातवें भाव में कर्क या सिंह राशि में है, जो पारंपरिक अपवाद है' });
  }
  return { marks, grade, cancelled: cancellations.length > 0, cancellations, softenings };
}

/** What still counts after a cancellation: 0 none to 3 full. */
const weight = (m: ManglikResult) => (m.cancelled ? 0 : GRADES.indexOf(m.grade));

/** Two charts together. A difference of one step is usual and is not treated as a mismatch. */
export function manglikPair(groom: ManglikResult, bride: ManglikResult): { balanced: boolean; text: Text } {
  const [a, b] = [weight(groom), weight(bride)];
  if (a === 0 && b === 0) {
    return { balanced: true, text: { en: 'Neither chart has a Manglik dosha that still counts.', hi: 'किसी भी कुंडली में प्रभावी मांगलिक दोष नहीं है।' } };
  }
  if (Math.abs(a - b) <= 1) {
    return { balanced: true, text: { en: 'The two charts are close in this respect, which tradition accepts.', hi: 'इस विषय में दोनों कुंडलियाँ लगभग समान हैं, जिसे परंपरा स्वीकार करती है।' } };
  }
  const who = a > b ? { en: 'groom', hi: 'वर' } : { en: 'bride', hi: 'वधू' };
  return {
    balanced: false,
    text: {
      en: `It is clearly stronger in the ${who.en}'s chart. Families who follow this rule ask an astrologer to look at both charts.`,
      hi: `यह ${who.hi} की कुंडली में स्पष्ट रूप से अधिक है। इस नियम को मानने वाले परिवार दोनों कुंडलियाँ ज्योतिषी को दिखाते हैं।`,
    },
  };
}

/** What each result is called and what it means. */
export const MANGLIK_TEXT: Record<ManglikGrade | 'cancelled', { title: Text; text: Text }> = {
  none: {
    title: { en: 'Not Manglik', hi: 'मांगलिक नहीं' },
    text: { en: 'Mars is in none of the Manglik houses from the ascendant, the Moon or Venus.', hi: 'लग्न, चंद्र या शुक्र से मंगल किसी भी मांगलिक भाव में नहीं है।' },
  },
  mild: {
    title: { en: 'Mildly Manglik (Anshik)', hi: 'आंशिक मांगलिक' },
    text: { en: 'Mars counts from one of the three references. This is common, and most families do not treat it as an obstacle.', hi: 'तीन में से एक गणना से मंगल दोष बनता है। यह आम है और अधिकतर परिवार इसे बाधा नहीं मानते।' },
  },
  medium: {
    title: { en: 'Manglik, medium', hi: 'मध्यम मांगलिक' },
    text: { en: 'Mars counts from two of the three references. Tradition advises comparing it with the partner’s chart.', hi: 'तीन में से दो गणनाओं से मंगल दोष बनता है। परंपरा इसे साथी की कुंडली से मिलाने की सलाह देती है।' },
  },
  full: {
    title: { en: 'Fully Manglik (Purna)', hi: 'पूर्ण मांगलिक' },
    text: { en: 'Mars counts from the ascendant, the Moon and Venus. Tradition advises a partner whose chart has it too.', hi: 'लग्न, चंद्र और शुक्र तीनों से मंगल दोष बनता है। परंपरा ऐसे साथी की सलाह देती है जिसकी कुंडली में भी यह हो।' },
  },
  cancelled: {
    title: { en: 'Manglik, but cancelled', hi: 'मांगलिक, पर दोष निरस्त' },
    text: { en: 'Mars is in a Manglik house, but a traditional exception sets the dosha aside.', hi: 'मंगल मांगलिक भाव में है, पर एक पारंपरिक अपवाद के कारण दोष नहीं माना जाता।' },
  },
};
