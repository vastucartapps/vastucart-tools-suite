/** The twelve Kaal Sarp types, named by the house of Rahu, and the traditional remedies. The rule is in ../doshas. */

export type KalsarpType =
  | 'anant' | 'kulik' | 'vasuki' | 'shankhpal'
  | 'padma' | 'mahapadma' | 'takshak' | 'karkotak'
  | 'shankhachud' | 'ghatak' | 'vishdhar' | 'sheshnag';

export interface KalsarpInfo {
  type: KalsarpType;
  name: { en: string; hi: string };
  rahuHouse: number;
  ketuHouse: number;
  effects: { en: string; hi: string };
  intensity: 'mild' | 'moderate' | 'severe';
}

// 12 types of Kalsarp based on Rahu's house position
export const KALSARP_TYPES: Record<number, KalsarpInfo> = {
  1: {
    type: 'anant',
    name: { en: 'Anant Kalsarp', hi: 'अनंत कालसर्प' },
    rahuHouse: 1,
    ketuHouse: 7,
    effects: {
      en: 'Tradition links this type with health and self-confidence, and on the other side with marriage and partnership.',
      hi: 'परंपरा इस प्रकार को स्वास्थ्य और आत्मविश्वास से, और दूसरी ओर विवाह और साझेदारी से जोड़ती है।'
    },
    intensity: 'severe'
  },
  2: {
    type: 'kulik',
    name: { en: 'Kulik Kalsarp', hi: 'कुलिक कालसर्प' },
    rahuHouse: 2,
    ketuHouse: 8,
    effects: {
      en: 'Tradition links this type with family and savings, and on the other side with sudden change and shared money.',
      hi: 'परंपरा इस प्रकार को परिवार और बचत से, और दूसरी ओर अचानक बदलाव और साझे धन से जोड़ती है।'
    },
    intensity: 'severe'
  },
  3: {
    type: 'vasuki',
    name: { en: 'Vasuki Kalsarp', hi: 'वासुकी कालसर्प' },
    rahuHouse: 3,
    ketuHouse: 9,
    effects: {
      en: 'Tradition links this type with brothers, sisters and courage, and on the other side with father, faith and fortune.',
      hi: 'परंपरा इस प्रकार को भाई-बहन और साहस से, और दूसरी ओर पिता, आस्था और भाग्य से जोड़ती है।'
    },
    intensity: 'moderate'
  },
  4: {
    type: 'shankhpal',
    name: { en: 'Shankhpal Kalsarp', hi: 'शंखपाल कालसर्प' },
    rahuHouse: 4,
    ketuHouse: 10,
    effects: {
      en: 'Tradition links this type with mother, home and property, and on the other side with work and reputation.',
      hi: 'परंपरा इस प्रकार को माता, घर और संपत्ति से, और दूसरी ओर काम और प्रतिष्ठा से जोड़ती है।'
    },
    intensity: 'moderate'
  },
  5: {
    type: 'padma',
    name: { en: 'Padma Kalsarp', hi: 'पद्म कालसर्प' },
    rahuHouse: 5,
    ketuHouse: 11,
    effects: {
      en: 'Tradition links this type with children and studies, and on the other side with income and friends.',
      hi: 'परंपरा इस प्रकार को संतान और पढ़ाई से, और दूसरी ओर आय और मित्रों से जोड़ती है।'
    },
    intensity: 'moderate'
  },
  6: {
    type: 'mahapadma',
    name: { en: 'Mahapadma Kalsarp', hi: 'महापद्म कालसर्प' },
    rahuHouse: 6,
    ketuHouse: 12,
    effects: {
      en: 'Tradition links this type with debts, rivals and daily work, and on the other side with expenses, sleep and foreign places.',
      hi: 'परंपरा इस प्रकार को ऋण, विरोधी और रोज़ के काम से, और दूसरी ओर खर्च, नींद और विदेश से जोड़ती है।'
    },
    intensity: 'moderate'
  },
  7: {
    type: 'takshak',
    name: { en: 'Takshak Kalsarp', hi: 'तक्षक कालसर्प' },
    rahuHouse: 7,
    ketuHouse: 1,
    effects: {
      en: 'Tradition links this type with marriage and partnership, and on the other side with health and self-confidence.',
      hi: 'परंपरा इस प्रकार को विवाह और साझेदारी से, और दूसरी ओर स्वास्थ्य और आत्मविश्वास से जोड़ती है।'
    },
    intensity: 'severe'
  },
  8: {
    type: 'karkotak',
    name: { en: 'Karkotak Kalsarp', hi: 'कर्कोटक कालसर्प' },
    rahuHouse: 8,
    ketuHouse: 2,
    effects: {
      en: 'Tradition links this type with sudden change and shared money, and on the other side with family and savings.',
      hi: 'परंपरा इस प्रकार को अचानक बदलाव और साझे धन से, और दूसरी ओर परिवार और बचत से जोड़ती है।'
    },
    intensity: 'severe'
  },
  9: {
    type: 'shankhachud',
    name: { en: 'Shankhachud Kalsarp', hi: 'शंखचूड़ कालसर्प' },
    rahuHouse: 9,
    ketuHouse: 3,
    effects: {
      en: 'Tradition links this type with father, faith and fortune, and on the other side with brothers, sisters and courage.',
      hi: 'परंपरा इस प्रकार को पिता, आस्था और भाग्य से, और दूसरी ओर भाई-बहन और साहस से जोड़ती है।'
    },
    intensity: 'moderate'
  },
  10: {
    type: 'ghatak',
    name: { en: 'Ghatak Kalsarp', hi: 'घातक कालसर्प' },
    rahuHouse: 10,
    ketuHouse: 4,
    effects: {
      en: 'Tradition links this type with work and reputation, and on the other side with mother, home and property.',
      hi: 'परंपरा इस प्रकार को काम और प्रतिष्ठा से, और दूसरी ओर माता, घर और संपत्ति से जोड़ती है।'
    },
    intensity: 'moderate'
  },
  11: {
    type: 'vishdhar',
    name: { en: 'Vishdhar Kalsarp', hi: 'विषधर कालसर्प' },
    rahuHouse: 11,
    ketuHouse: 5,
    effects: {
      en: 'Tradition links this type with income and friends, and on the other side with children and studies.',
      hi: 'परंपरा इस प्रकार को आय और मित्रों से, और दूसरी ओर संतान और पढ़ाई से जोड़ती है।'
    },
    intensity: 'mild'
  },
  12: {
    type: 'sheshnag',
    name: { en: 'Sheshnag Kalsarp', hi: 'शेषनाग कालसर्प' },
    rahuHouse: 12,
    ketuHouse: 6,
    effects: {
      en: 'Tradition links this type with expenses, sleep and foreign places, and on the other side with debts, rivals and daily work.',
      hi: 'परंपरा इस प्रकार को खर्च, नींद और विदेश से, और दूसरी ओर ऋण, विरोधी और रोज़ के काम से जोड़ती है।'
    },
    intensity: 'mild'
  }
};

// Remedies
export interface Remedy {
  id: string;
  name: { en: string; hi: string };
  description: { en: string; hi: string };
  type: 'puja' | 'mantra' | 'donation' | 'lifestyle';
}

export const REMEDIES: Remedy[] = [
  {
    id: 'kalsarp_puja',
    name: { en: 'Kalsarp Shanti Puja', hi: 'कालसर्प शांति पूजा' },
    description: {
      en: 'Perform Kalsarp Shanti Puja at Trimbakeshwar (Nasik) or any Shiva temple. This is the rite most often advised.',
      hi: 'त्र्यंबकेश्वर (नासिक) या किसी भी शिव मंदिर में कालसर्प शांति पूजा करें। यह सबसे अधिक बताया जाने वाला अनुष्ठान है।'
    },
    type: 'puja'
  },
  {
    id: 'nagpanchami',
    name: { en: 'Nag Panchami Worship', hi: 'नाग पंचमी पूजा' },
    description: {
      en: 'Worship snake deities on Nag Panchami. Offer milk to snake idols and feed Brahmins.',
      hi: 'नाग पंचमी पर नाग देवताओं की पूजा करें। नाग प्रतिमाओं को दूध चढ़ाएं और ब्राह्मणों को भोजन कराएं।'
    },
    type: 'puja'
  },
  {
    id: 'rahu_mantra',
    name: { en: 'Rahu Mantra Japa', hi: 'राहु मंत्र जाप' },
    description: {
      en: 'Chant "Om Bhram Bhreem Bhroum Sah Rahave Namah" 18,000 times over 40 days.',
      hi: '"ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः" मंत्र 40 दिनों में 18,000 बार जपें।'
    },
    type: 'mantra'
  },
  {
    id: 'ketu_mantra',
    name: { en: 'Ketu Mantra Japa', hi: 'केतु मंत्र जाप' },
    description: {
      en: 'Chant "Om Stram Streem Stroum Sah Ketave Namah" 17,000 times over 40 days.',
      hi: '"ॐ स्त्रां स्त्रीं स्त्रौं सः केतवे नमः" मंत्र 40 दिनों में 17,000 बार जपें।'
    },
    type: 'mantra'
  },
  {
    id: 'mahamrityunjay',
    name: { en: 'Mahamrityunjay Mantra', hi: 'महामृत्युंजय मंत्र' },
    description: {
      en: 'Chant Mahamrityunjay Mantra daily for protection and to reduce malefic effects.',
      hi: 'सुरक्षा और दुष्प्रभावों को कम करने के लिए प्रतिदिन महामृत्युंजय मंत्र का जाप करें।'
    },
    type: 'mantra'
  },
  {
    id: 'silver_nag',
    name: { en: 'Silver Nag Donation', hi: 'चांदी का नाग दान' },
    description: {
      en: 'Give a small silver snake to a Shiva temple.',
      hi: 'शिव मंदिर में चाँदी का छोटा नाग दान करें।'
    },
    type: 'donation'
  },
  {
    id: 'feeding',
    name: { en: 'Feed Birds and Animals', hi: 'पक्षियों और जानवरों को खिलाना' },
    description: {
      en: 'Regularly feed birds (especially crows) and offer food to ants.',
      hi: 'नियमित रूप से पक्षियों (विशेषकर कौओं) को खिलाएं और चींटियों को भोजन दें।'
    },
    type: 'lifestyle'
  }
];
