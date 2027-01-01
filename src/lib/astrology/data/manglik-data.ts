/** Texts of the Manglik page: what each house touches, and the traditional remedies. The rules are in ../manglik. */

// Affected life areas by house
export const HOUSE_EFFECTS: Record<number, { en: string; hi: string }> = {
  1: {
    en: 'Temperament. Read as a strong will that needs patience with a partner.',
    hi: 'स्वभाव। इसे दृढ़ इच्छाशक्ति माना जाता है, जिसमें साथी के साथ धैर्य चाहिए।'
  },
  2: {
    en: 'Family and speech. Read as plain speaking that is best softened at home.',
    hi: 'परिवार और वाणी। इसे स्पष्ट बोलना माना जाता है, जिसे घर में नरम रखना अच्छा है।'
  },
  4: {
    en: 'Home and property. Read as restlessness at home and a wish to change things often.',
    hi: 'घर और संपत्ति। इसे घर में बेचैनी और बार-बार बदलाव की इच्छा माना जाता है।'
  },
  7: {
    en: 'Marriage and partnership. Read as energy and argument between two strong people.',
    hi: 'विवाह और साझेदारी। इसे दो दृढ़ लोगों के बीच ऊर्जा और बहस माना जाता है।'
  },
  8: {
    en: 'Shared money and inheritance. Read as worry about what belongs to whom.',
    hi: 'साझा धन और विरासत। इसे इस चिंता से जोड़ा जाता है कि क्या किसका है।'
  },
  12: {
    en: 'Spending, sleep and private life. Read as a need for rest and for talk about money.',
    hi: 'खर्च, नींद और निजी जीवन। इसे विश्राम और धन पर बातचीत की आवश्यकता माना जाता है।'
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

