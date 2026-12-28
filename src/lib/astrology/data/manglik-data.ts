/** Texts of the Manglik page: what each house touches, and the traditional remedies. The rules are in ../manglik. */

// Affected life areas by house
export const HOUSE_EFFECTS: Record<number, { en: string; hi: string }> = {
  1: {
    en: 'Personality and temperament - may cause aggressive behavior and ego clashes with spouse',
    hi: 'व्यक्तित्व और स्वभाव - आक्रामक व्यवहार और जीवनसाथी के साथ अहंकार टकराव हो सकता है'
  },
  2: {
    en: 'Family and speech - may cause harsh words and family conflicts',
    hi: 'परिवार और वाणी - कठोर शब्द और पारिवारिक विवाद हो सकते हैं'
  },
  4: {
    en: 'Domestic peace and property - may cause restlessness at home and property disputes',
    hi: 'घरेलू शांति और संपत्ति - घर में बेचैनी और संपत्ति विवाद हो सकते हैं'
  },
  7: {
    en: 'Marriage and partnerships - directly affects spouse, may cause delays or conflicts in marriage',
    hi: 'विवाह और साझेदारी - सीधे जीवनसाथी को प्रभावित करता है, विवाह में देरी या विवाद हो सकते हैं'
  },
  8: {
    en: 'Longevity and inheritance - may cause worry about shared money or inheritance',
    hi: 'आयु और विरासत - साझे धन या विरासत को लेकर चिंता हो सकती है'
  },
  12: {
    en: 'Expenses and bed pleasures - may cause financial strain or intimacy issues in marriage',
    hi: 'खर्च और शयन सुख - विवाह में वित्तीय तनाव या अंतरंगता समस्या हो सकती है'
  },
};

// Remedies
export interface Remedy {
  id: string;
  name: { en: string; hi: string };
  description: { en: string; hi: string };
  type: 'puja' | 'donation' | 'mantra' | 'gemstone' | 'lifestyle';
}

export const REMEDIES: Remedy[] = [
  {
    id: 'kumbh_vivah',
    name: { en: 'Kumbh Vivah', hi: 'कुंभ विवाह' },
    description: {
      en: 'Symbolic marriage with a clay pot, banana tree, or silver/gold idol of Lord Vishnu before actual marriage',
      hi: 'वास्तविक विवाह से पहले मिट्टी के घड़े, केले के पेड़, या भगवान विष्णु की चांदी/सोने की मूर्ति के साथ प्रतीकात्मक विवाह'
    },
    type: 'puja'
  },
  {
    id: 'mangal_puja',
    name: { en: 'Mangal Shanti Puja', hi: 'मंगल शांति पूजा' },
    description: {
      en: 'Perform Mars pacification puja on Tuesday at a Hanuman or Mangal temple',
      hi: 'मंगलवार को हनुमान या मंगल मंदिर में मंगल शांति पूजा करें'
    },
    type: 'puja'
  },
  {
    id: 'hanuman_worship',
    name: { en: 'Hanuman Worship', hi: 'हनुमान पूजा' },
    description: {
      en: 'Worship Lord Hanuman on Tuesdays, recite Hanuman Chalisa, visit Hanuman temple',
      hi: 'मंगलवार को हनुमान जी की पूजा करें, हनुमान चालीसा पढ़ें, हनुमान मंदिर जाएं'
    },
    type: 'puja'
  },
  {
    id: 'mangal_mantra',
    name: { en: 'Mangal Mantra', hi: 'मंगल मंत्र' },
    description: {
      en: 'Chant "Om Kraam Kreem Kraum Sah Bhaumaya Namah" 108 times daily',
      hi: '"ॐ क्रां क्रीं क्रौं सः भौमाय नमः" मंत्र प्रतिदिन 108 बार जपें'
    },
    type: 'mantra'
  },
  {
    id: 'donation',
    name: { en: 'Charitable Donations', hi: 'दान' },
    description: {
      en: 'Donate red lentils, red cloth, copper, jaggery, or wheat on Tuesdays',
      hi: 'मंगलवार को मसूर दाल, लाल कपड़ा, तांबा, गुड़ या गेहूं दान करें'
    },
    type: 'donation'
  },
  {
    id: 'fasting',
    name: { en: 'Tuesday Fasting', hi: 'मंगलवार व्रत' },
    description: {
      en: 'Observe fast on Tuesdays, consume only one meal without salt',
      hi: 'मंगलवार को व्रत रखें, बिना नमक का केवल एक भोजन करें'
    },
    type: 'lifestyle'
  },
];

