/**
 * Sade Sati (Saturn Transit) Data
 *
 * Sade Sati is the 7.5 year period when Saturn transits through
 * the 12th, 1st, and 2nd houses from natal Moon sign.
 * Each phase lasts about 2.5 years; the exact dates are read from Saturn's own movement.
 */

import { getSiderealSign, getSignStays } from '../engine/transits';

// Phases of Sade Sati
export type SadeSatiPhase = 'rising' | 'peak' | 'setting' | 'none';

export interface PhaseInfo {
  name: { en: string; hi: string };
  description: { en: string; hi: string };
  intensity: 'mild' | 'moderate' | 'intense';
  houseFromMoon: number;
}

export const PHASE_INFO: Record<SadeSatiPhase, PhaseInfo> = {
  rising: {
    name: { en: 'Rising Phase (Dhayya 1)', hi: 'आरोही चरण (ढैया 1)' },
    description: {
      en: 'Saturn transits the 12th house from Moon. This phase brings expenses, sleep issues, and mental stress. Health of elders may need attention.',
      hi: 'शनि चंद्र से 12वें भाव में गोचर करता है। इस चरण में खर्च, नींद की समस्या और मानसिक तनाव आता है। बड़ों के स्वास्थ्य पर ध्यान देना चाहिए।'
    },
    intensity: 'moderate',
    houseFromMoon: 12
  },
  peak: {
    name: { en: 'Peak Phase (Dhayya 2)', hi: 'शिखर चरण (ढैया 2)' },
    description: {
      en: 'Saturn transits over the Moon sign. This is the most intense phase causing health issues, career challenges, and emotional turbulence. Major life changes often occur.',
      hi: 'शनि चंद्र राशि पर गोचर करता है। यह सबसे तीव्र चरण है जिसमें स्वास्थ्य समस्याएं, करियर चुनौतियां और भावनात्मक उथल-पुथल होती है। जीवन में बड़े बदलाव अक्सर होते हैं।'
    },
    intensity: 'intense',
    houseFromMoon: 1
  },
  setting: {
    name: { en: 'Setting Phase (Dhayya 3)', hi: 'अस्त चरण (ढैया 3)' },
    description: {
      en: 'Saturn transits the 2nd house from Moon. This phase affects family, finances, and speech. Financial strain and family disputes may arise.',
      hi: 'शनि चंद्र से दूसरे भाव में गोचर करता है। यह चरण परिवार, वित्त और वाणी को प्रभावित करता है। आर्थिक तनाव और पारिवारिक विवाद हो सकते हैं।'
    },
    intensity: 'moderate',
    houseFromMoon: 2
  },
  none: {
    name: { en: 'No Sade Sati', hi: 'साढ़े साती नहीं' },
    description: {
      en: 'Saturn is not transiting through the Sade Sati houses from your Moon sign today.',
      hi: 'शनि आपकी चंद्र राशि से साढ़े साती भावों में आज गोचर नहीं कर रहा है।'
    },
    intensity: 'mild',
    houseFromMoon: 0
  }
};

// General effects during Sade Sati
export interface Effect {
  id: string;
  area: { en: string; hi: string };
  effect: { en: string; hi: string };
}

export const GENERAL_EFFECTS: Effect[] = [
  {
    id: 'health',
    area: { en: 'Health', hi: 'स्वास्थ्य' },
    effect: {
      en: 'The days can feel tiring. Sleep, simple food and rest help. For any symptom, see a doctor.',
      hi: 'दिन थकाने वाले लग सकते हैं। नींद, सादा भोजन और आराम सहायक हैं। कोई भी लक्षण हो तो चिकित्सक से मिलें।'
    }
  },
  {
    id: 'career',
    area: { en: 'Career', hi: 'करियर' },
    effect: {
      en: 'Career obstacles, delays in promotions, job changes, or increased workload are possible.',
      hi: 'करियर में बाधाएं, पदोन्नति में देरी, नौकरी बदलना या काम का बोझ बढ़ना संभव है।'
    }
  },
  {
    id: 'finance',
    area: { en: 'Finance', hi: 'वित्त' },
    effect: {
      en: 'Financial strain, unexpected expenses, and difficulty in saving money.',
      hi: 'आर्थिक तनाव, अप्रत्याशित खर्च और पैसे बचाने में कठिनाई।'
    }
  },
  {
    id: 'relationships',
    area: { en: 'Relationships', hi: 'संबंध' },
    effect: {
      en: 'Relationships may face tests. Misunderstandings and conflicts with family members possible.',
      hi: 'रिश्तों की परीक्षा हो सकती है। परिवार के सदस्यों के साथ गलतफहमी और विवाद संभव।'
    }
  },
  {
    id: 'mental',
    area: { en: 'Mental State', hi: 'मानसिक स्थिति' },
    effect: {
      en: 'Worry and self-doubt can come up. Talk to people you trust, and to a doctor if low mood lasts.',
      hi: 'चिंता और अपने पर संदेह हो सकता है। भरोसे के लोगों से बात करें, और उदासी बनी रहे तो चिकित्सक से मिलें।'
    }
  }
];

// Remedies for Sade Sati
export interface Remedy {
  id: string;
  name: { en: string; hi: string };
  description: { en: string; hi: string };
  type: 'puja' | 'donation' | 'mantra' | 'gemstone' | 'lifestyle';
}

export const REMEDIES: Remedy[] = [
  {
    id: 'shani_mantra',
    name: { en: 'Shani Mantra', hi: 'शनि मंत्र' },
    description: {
      en: 'Chant "Om Sham Shanicharaya Namah" 108 times daily, especially on Saturdays',
      hi: '"ॐ शं शनैश्चराय नमः" मंत्र प्रतिदिन 108 बार जपें, विशेषकर शनिवार को'
    },
    type: 'mantra'
  },
  {
    id: 'hanuman_chalisa',
    name: { en: 'Hanuman Chalisa', hi: 'हनुमान चालीसा' },
    description: {
      en: 'Recite Hanuman Chalisa daily, especially on Tuesdays and Saturdays',
      hi: 'हनुमान चालीसा प्रतिदिन पढ़ें, विशेषकर मंगलवार और शनिवार को'
    },
    type: 'mantra'
  },
  {
    id: 'shani_puja',
    name: { en: 'Shani Shanti Puja', hi: 'शनि शांति पूजा' },
    description: {
      en: 'Perform Shani Shanti Puja at a Shani temple on Saturday',
      hi: 'शनिवार को शनि मंदिर में शनि शांति पूजा करें'
    },
    type: 'puja'
  },
  {
    id: 'oil_donation',
    name: { en: 'Mustard Oil Donation', hi: 'सरसों तेल दान' },
    description: {
      en: 'Donate mustard oil, black sesame, iron items, and black cloth on Saturdays',
      hi: 'शनिवार को सरसों का तेल, काले तिल, लोहे की वस्तुएं और काला कपड़ा दान करें'
    },
    type: 'donation'
  },
  {
    id: 'blue_sapphire',
    name: { en: 'Blue Sapphire (Neelam)', hi: 'नीलम रत्न' },
    description: {
      en: 'Wear Blue Sapphire only after proper consultation, as it is a powerful gemstone',
      hi: 'नीलम उचित परामर्श के बाद ही धारण करें, क्योंकि यह शक्तिशाली रत्न है'
    },
    type: 'gemstone'
  },
  {
    id: 'saturday_fast',
    name: { en: 'Saturday Fasting', hi: 'शनिवार व्रत' },
    description: {
      en: 'Observe fast on Saturdays, avoid salt and consume only one meal',
      hi: 'शनिवार को व्रत रखें, नमक का त्याग करें और केवल एक भोजन करें'
    },
    type: 'lifestyle'
  },
  {
    id: 'feed_crows',
    name: { en: 'Feed Crows', hi: 'कौओं को खिलाना' },
    description: {
      en: 'Feed crows with rice mixed with mustard oil on Saturdays',
      hi: 'शनिवार को कौओं को सरसों के तेल में मिले चावल खिलाएं'
    },
    type: 'lifestyle'
  },
  {
    id: 'shani_temple',
    name: { en: 'Visit Shani Temple', hi: 'शनि मंदिर दर्शन' },
    description: {
      en: 'Visit Shani temple on Saturdays and offer mustard oil to Shani idol',
      hi: 'शनिवार को शनि मंदिर जाएं और शनि देव को सरसों का तेल चढ़ाएं'
    },
    type: 'puja'
  }
];

// Small Panoti (Dhaiya) - Saturn in 4th or 8th from Moon
export interface SmallPanoti {
  position: 4 | 8;
  name: { en: string; hi: string };
  description: { en: string; hi: string };
}

export const SMALL_PANOTI: SmallPanoti[] = [
  {
    position: 4,
    name: { en: 'Kantak Shani (4th)', hi: 'कंटक शनि (चौथा)' },
    description: {
      en: 'Saturn in 4th from Moon causes domestic issues, vehicle problems, mother\'s health concerns, and mental unrest.',
      hi: 'चंद्र से 4वें में शनि घरेलू समस्याएं, वाहन समस्याएं, माता के स्वास्थ्य की चिंता और मानसिक अशांति देता है।'
    }
  },
  {
    position: 8,
    name: { en: 'Ashtam Shani (8th)', hi: 'अष्टम शनि (आठवां)' },
    description: {
      en: 'Saturn in the 8th from the Moon is read as a time of delay and change. Take care of your health, avoid debt and keep plans simple.',
      hi: 'चंद्र से आठवें भाव में शनि को देरी और बदलाव का समय माना जाता है। स्वास्थ्य का ध्यान रखें, कर्ज से बचें और योजनाएँ सरल रखें।'
    }
  }
];

// Zodiac sign names
export const ZODIAC_SIGNS = [
  { en: 'Aries', hi: 'मेष' },
  { en: 'Taurus', hi: 'वृषभ' },
  { en: 'Gemini', hi: 'मिथुन' },
  { en: 'Cancer', hi: 'कर्क' },
  { en: 'Leo', hi: 'सिंह' },
  { en: 'Virgo', hi: 'कन्या' },
  { en: 'Libra', hi: 'तुला' },
  { en: 'Scorpio', hi: 'वृश्चिक' },
  { en: 'Sagittarius', hi: 'धनु' },
  { en: 'Capricorn', hi: 'मकर' },
  { en: 'Aquarius', hi: 'कुंभ' },
  { en: 'Pisces', hi: 'मीन' }
];

/**
 * Determine Sade Sati phase based on Saturn's position relative to Moon
 */
export function getSadeSatiPhase(moonSign: number, saturnSign: number): SadeSatiPhase {
  // Calculate house of Saturn from Moon (1-indexed)
  const houseFromMoon = ((saturnSign - moonSign + 12) % 12) + 1;

  if (houseFromMoon === 12) return 'rising';
  if (houseFromMoon === 1) return 'peak';
  if (houseFromMoon === 2) return 'setting';

  return 'none';
}

/**
 * Check for Small Panoti (Kantak/Ashtam Shani)
 */
export function getSmallPanoti(moonSign: number, saturnSign: number): SmallPanoti | null {
  const houseFromMoon = ((saturnSign - moonSign + 12) % 12) + 1;

  if (houseFromMoon === 4) return SMALL_PANOTI[0];
  if (houseFromMoon === 8) return SMALL_PANOTI[1];

  return null;
}

/** One unbroken stay of Saturn in a Sade Sati sign. */
export interface SadeSatiStay {
  phase: Exclude<SadeSatiPhase, 'none'>;
  start: Date;
  end: Date;
}

/**
 * One whole Sade Sati, from Saturn's first entry into the 12th from the Moon to its last exit from the 2nd.
 * Saturn turns back most years, so a phase can come twice and there can be a few months' pause inside.
 */
export interface SadeSatiPeriod {
  start: Date;
  end: Date;
  stays: SadeSatiStay[];
}

const YEAR = 31_557_600_000;
/** Longer than any pause caused by retrograde motion, far shorter than the 22 years between two periods. */
const LONGEST_PAUSE = 2 * YEAR;

/** Every whole Sade Sati that touches the span. Its true start and end are found even when they lie outside. */
export function getSadeSatiPeriods(moonSign: number, from: Date, to: Date): SadeSatiPeriod[] {
  const wideFrom = new Date(from.getTime() - 12 * YEAR);
  const wideTo = new Date(to.getTime() + 12 * YEAR);
  const periods: SadeSatiPeriod[] = [];
  for (const { sign, start, end } of getSignStays('saturn', wideFrom, wideTo)) {
    const phase = getSadeSatiPhase(moonSign, sign);
    if (phase === 'none') continue;
    const last = periods.at(-1);
    if (last && start.getTime() - last.end.getTime() < LONGEST_PAUSE) {
      last.stays.push({ phase, start, end });
      last.end = end;
    } else {
      periods.push({ start, end, stays: [{ phase, start, end }] });
    }
  }
  return periods.filter((p) => p.end > from && p.start < to);
}

export interface SadeSatiAnalysis {
  saturnSign: number;
  /** Where Saturn is today. 'none' inside a current period means it has stepped out and will return. */
  phase: SadeSatiPhase;
  current: SadeSatiPeriod | null;
  /** When Saturn comes back, if today falls in such a pause. */
  resumes: Date | null;
  next: SadeSatiPeriod;
  smallPanoti: SmallPanoti | null;
}

export function analyseSadeSati(moonSign: number, now: Date = new Date()): SadeSatiAnalysis {
  const saturnSign = getSiderealSign('saturn', now);
  const phase = getSadeSatiPhase(moonSign, saturnSign);
  const periods = getSadeSatiPeriods(moonSign, now, new Date(now.getTime() + 32 * YEAR));
  const current = periods.find((p) => p.start <= now) ?? null;
  const next = periods.find((p) => p.start > now)!;
  const resumes = current && phase === 'none' ? current.stays.find((s) => s.start > now)!.start : null;
  return { saturnSign, phase, current, resumes, next, smallPanoti: getSmallPanoti(moonSign, saturnSign) };
}
