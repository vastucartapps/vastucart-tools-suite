/** What a planet has to do in one person's chart: the houses it rules, where it stands and how strong it is. */

import { ordinalHi } from '@/lib/astrology/wording';
import type { FullChartData } from './index';
import { dignityOf, GRAHA_NAMES, housesRuledBy, isCombust, ordinal, strengthOf } from './engine/rules';

const AREAS = [
  { en: 'self and health', hi: 'स्वयं और स्वास्थ्य' }, { en: 'money and family', hi: 'धन और परिवार' },
  { en: 'courage and siblings', hi: 'साहस और भाई-बहन' }, { en: 'home and mother', hi: 'घर और माता' },
  { en: 'children and learning', hi: 'संतान और विद्या' }, { en: 'work, debts and health problems', hi: 'सेवा, ऋण और रोग' },
  { en: 'marriage and partnership', hi: 'विवाह और साझेदारी' }, { en: 'sudden change', hi: 'अचानक बदलाव' },
  { en: 'fortune and father', hi: 'भाग्य और पिता' }, { en: 'career', hi: 'करियर' },
  { en: 'income and gains', hi: 'आय और लाभ' }, { en: 'expenses and distant places', hi: 'व्यय और दूर के स्थान' },
];

export function planetRole(chart: FullChartData, planet: string): { en: string; hi: string } {
  const { house } = chart.planets[planet];
  const rules = housesRuledBy(chart, planet);
  const name = GRAHA_NAMES[planet];
  const area = (h: number, lang: 'en' | 'hi') => (lang === 'en' ? `${ordinal(h)} (${AREAS[h - 1].en})` : `${ordinalHi(h)} (${AREAS[h - 1].hi})`);
  const node = planet === 'rahu' || planet === 'ketu';
  const dignity = dignityOf(chart, planet);
  const state = isCombust(chart, planet)
    ? { en: 'It is very close to the Sun, which weakens it.', hi: 'यह सूर्य के बहुत निकट (अस्त) है, जिससे इसका बल घटता है।' }
    : dignity === 'exalted' ? { en: 'It is exalted, its strongest place.', hi: 'यह उच्च राशि में है, जो इसका सबसे बलवान स्थान है।' }
      : dignity === 'own' ? { en: 'It is in its own sign and strong.', hi: 'यह अपनी राशि में है और बलवान है।' }
        : dignity === 'debilitated' ? { en: 'It is debilitated, its weakest place.', hi: 'यह नीच राशि में है, जो इसका सबसे कमज़ोर स्थान है।' }
          : { strong: { en: 'It is well placed.', hi: 'इसकी स्थिति अच्छी है।' }, average: { en: 'Its place is neither strong nor weak.', hi: 'इसकी स्थिति सामान्य है।' }, weak: { en: 'It stands in a difficult house, so results need more effort.', hi: 'यह कठिन भाव में है, इसलिए फल के लिए अधिक प्रयास चाहिए।' } }[strengthOf(chart, planet)];
  return {
    en: `${name.en} ${node ? 'rules no sign of its own' : `rules your ${rules.map((h) => area(h, 'en')).join(' and ')} ${rules.length > 1 ? 'houses' : 'house'}`} and stands in the ${area(house, 'en')} house.${node ? '' : ` ${state.en}`}`,
    hi: `${name.hi} ${node ? 'किसी राशि का स्वामी नहीं है' : `आपके ${rules.map((h) => area(h, 'hi')).join(' और ')} भाव का स्वामी है`} और ${area(house, 'hi')} भाव में स्थित है।${node ? '' : ` ${state.hi}`}`,
  };
}
