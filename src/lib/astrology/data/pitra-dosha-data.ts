/** Texts of the Pitra dosha page. The rules are in ../doshas. */

interface Text { en: string; hi: string }

export type PitraSignId = 'sun_rahu' | 'sun_ketu' | 'rahu_ninth' | 'sun_saturn' | 'ketu_ninth' | 'sun_ninth' | 'ninth_lord';

export interface PitraSign {
  id: PitraSignId;
  main: boolean;
  name: Text;
  description: Text;
}

const sign = (id: PitraSignId, main: boolean, name: Text, description: Text): PitraSign => ({ id, main, name, description });

export const PITRA_SIGNS: Record<PitraSignId, PitraSign> = {
  sun_rahu: sign('sun_rahu', true, { en: 'Sun with Rahu', hi: 'सूर्य के साथ राहु' }, {
    en: 'The Sun stands for the father and the forefathers. Rahu in the same sign is the sign of Pitra dosha named most often.',
    hi: 'सूर्य पिता और पूर्वजों का कारक है। उसी राशि में राहु का होना पितृ दोष का सबसे अधिक बताया जाने वाला संकेत है।',
  }),
  sun_ketu: sign('sun_ketu', true, { en: 'Sun with Ketu', hi: 'सूर्य के साथ केतु' }, {
    en: 'Ketu in the same sign as the Sun is read as distance from the father or from family tradition.',
    hi: 'सूर्य की राशि में केतु को पिता या कुल परंपरा से दूरी का संकेत माना जाता है।',
  }),
  rahu_ninth: sign('rahu_ninth', true, { en: 'Rahu in the 9th house', hi: 'नौवें भाव में राहु' }, {
    en: 'The 9th house belongs to the father, forefathers and fortune. Rahu there is read as a duty to them left unfinished.',
    hi: 'नौवाँ भाव पिता, पूर्वज और भाग्य का है। वहाँ राहु को उनके प्रति अधूरे कर्तव्य का संकेत माना जाता है।',
  }),
  sun_saturn: sign('sun_saturn', false, { en: 'Sun with Saturn', hi: 'सूर्य के साथ शनि' }, {
    en: 'Read as a strict or distant bond with the father. By itself it is not called Pitra dosha.',
    hi: 'इसे पिता से कठोर या दूरी वाले संबंध का संकेत माना जाता है। अकेले इसे पितृ दोष नहीं कहते।',
  }),
  ketu_ninth: sign('ketu_ninth', false, { en: 'Ketu in the 9th house', hi: 'नौवें भाव में केतु' }, {
    en: 'Read as a private, inward faith. It adds weight only beside a main sign.',
    hi: 'इसे निजी और अंतर्मुखी आस्था का संकेत माना जाता है। मुख्य संकेत के साथ ही इसका महत्व बढ़ता है।',
  }),
  sun_ninth: sign('sun_ninth', false, { en: 'Sun in the 9th house, seen by Saturn', hi: 'नौवें भाव में सूर्य पर शनि की दृष्टि' }, {
    en: 'The Sun is in the house of the father and Saturn looks at it.',
    hi: 'सूर्य पिता के भाव में है और शनि की दृष्टि उस पर है।',
  }),
  ninth_lord: sign('ninth_lord', false, { en: 'Lord of the 9th house under pressure', hi: 'नौवें भाव का स्वामी पीड़ित' }, {
    en: 'It stands in the 6th, 8th or 12th house together with Saturn, Rahu or Ketu.',
    hi: 'वह छठे, आठवें या बारहवें भाव में शनि, राहु या केतु के साथ है।',
  }),
};

/** What tradition connects with the dosha. It is belief, and the page says so. */
export const EFFECTS: { area: Text; effect: Text }[] = [
  { area: { en: 'Father and elders', hi: 'पिता और बड़े' }, effect: { en: 'Distance, or matters left unsaid, with the father or the elders of the family.', hi: 'पिता या परिवार के बड़ों से दूरी, या अनकही बातें।' } },
  { area: { en: 'Marriage and children', hi: 'विवाह और संतान' }, effect: { en: 'Plans for marriage or children that take longer than hoped.', hi: 'विवाह या संतान की योजना में अपेक्षा से अधिक समय।' } },
  { area: { en: 'Work and fortune', hi: 'काम और भाग्य' }, effect: { en: 'Effort that is recognised late.', hi: 'मेहनत को देर से पहचान मिलना।' } },
  { area: { en: 'Family property', hi: 'पारिवारिक संपत्ति' }, effect: { en: 'Unsettled questions over inheritance.', hi: 'विरासत के अनसुलझे प्रश्न।' } },
];

// Remedies for Pitra Dosha
export interface Remedy {
  id: string;
  name: { en: string; hi: string };
  description: { en: string; hi: string };
  type: 'puja' | 'donation' | 'mantra' | 'lifestyle';
  timing?: { en: string; hi: string };
}

export const REMEDIES: Remedy[] = [
  {
    id: 'shradh',
    name: { en: 'Shradh Ceremony', hi: 'श्राद्ध कर्म' },
    description: {
      en: 'Perform annual Shradh rituals during Pitru Paksha (16 days before Navratri) to honor and feed ancestors.',
      hi: 'पितृ पक्ष (नवरात्रि से पहले 16 दिन) में वार्षिक श्राद्ध अनुष्ठान करें पूर्वजों को सम्मान और तर्पण के लिए।'
    },
    type: 'puja',
    timing: { en: 'During Pitru Paksha', hi: 'पितृ पक्ष में' }
  },
  {
    id: 'pind_daan',
    name: { en: 'Pind Daan at Gaya', hi: 'गया में पिंडदान' },
    description: {
      en: 'Perform Pind Daan at Gaya (Bihar) for ancestors\' liberation. Tradition holds this rite in the highest regard.',
      hi: 'पूर्वजों की मुक्ति के लिए गया (बिहार) में पिंडदान करें। परंपरा में इस कर्म को सर्वोच्च माना गया है।'
    },
    type: 'puja'
  },
  {
    id: 'tarpan',
    name: { en: 'Daily Tarpan', hi: 'दैनिक तर्पण' },
    description: {
      en: 'Offer water mixed with black sesame seeds to ancestors daily, especially during Amavasya.',
      hi: 'काले तिल मिले जल से पूर्वजों को प्रतिदिन तर्पण करें, विशेषकर अमावस्या पर।'
    },
    type: 'puja',
    timing: { en: 'Daily, especially Amavasya', hi: 'प्रतिदिन, विशेषकर अमावस्या' }
  },
  {
    id: 'narayan_bali',
    name: { en: 'Narayan Bali Puja', hi: 'नारायण बलि पूजा' },
    description: {
      en: 'Perform Narayan Bali at Trimbakeshwar for souls who died unnatural deaths.',
      hi: 'असामान्य मृत्यु से मरने वालों के लिए त्र्यंबकेश्वर में नारायण बलि पूजा करें।'
    },
    type: 'puja'
  },
  {
    id: 'pitra_mantra',
    name: { en: 'Pitra Gayatri Mantra', hi: 'पितृ गायत्री मंत्र' },
    description: {
      en: 'Chant "Om Pitrubhyo Namah" or Pitra Gayatri Mantra 108 times daily.',
      hi: '"ॐ पितृभ्यो नमः" या पितृ गायत्री मंत्र प्रतिदिन 108 बार जपें।'
    },
    type: 'mantra'
  },
  {
    id: 'crow_feeding',
    name: { en: 'Feed Crows', hi: 'कौओं को खिलाना' },
    description: {
      en: 'Feed crows daily, especially on Amavasya and during Shradh. Crows represent ancestors.',
      hi: 'कौओं को प्रतिदिन खिलाएं, विशेषकर अमावस्या और श्राद्ध में। कौए पूर्वजों का प्रतिनिधित्व करते हैं।'
    },
    type: 'donation'
  },
  {
    id: 'brahmin_feeding',
    name: { en: 'Feed Brahmins', hi: 'ब्राह्मण भोजन' },
    description: {
      en: 'Offer food to Brahmins during Shradh and on death anniversaries of ancestors.',
      hi: 'श्राद्ध और पूर्वजों की पुण्यतिथि पर ब्राह्मणों को भोजन कराएं।'
    },
    type: 'donation'
  },
  {
    id: 'cow_donation',
    name: { en: 'Cow Donation', hi: 'गौ दान' },
    description: {
      en: 'Donate a cow or contribute to cow welfare for ancestors\' blessings.',
      hi: 'पूर्वजों के आशीर्वाद के लिए गाय दान करें या गौ सेवा में योगदान करें।'
    },
    type: 'donation'
  },
  {
    id: 'tree_planting',
    name: { en: 'Plant Peepal Tree', hi: 'पीपल वृक्षारोपण' },
    description: {
      en: 'Plant a Peepal tree and nurture it in memory of ancestors.',
      hi: 'पूर्वजों की स्मृति में पीपल का वृक्ष लगाएं और उसकी देखभाल करें।'
    },
    type: 'lifestyle'
  }
];
