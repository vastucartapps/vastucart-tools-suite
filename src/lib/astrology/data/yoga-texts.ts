/** What each yoga is and how tradition reads it. The rules that find them are in ../yogas. */

interface Text { en: string; hi: string }

export type YogaCategory = 'raj' | 'challenging' | 'exchange';

export type YogaId =
  | 'kendra_trikona' | 'gaja_kesari' | 'hamsa' | 'malavya' | 'ruchaka' | 'bhadra' | 'shasha' | 'budhaditya' | 'adhi'
  | 'lakshmi' | 'dhana' | 'viparita' | 'neech_bhang' | 'guru_chandal' | 'angarak'
  | 'maha_parivartan' | 'khala_parivartan' | 'dainya_parivartan';

export interface YogaText {
  category: YogaCategory;
  name: Text;
  rule: Text;
  effects: Text;
  remedies?: Text;
}

export const YOGA_TEXTS: Record<YogaId, YogaText> = {
  kendra_trikona: {
    category: 'raj',
    name: { en: 'Kendra Trikona Raj Yoga', hi: 'केंद्र त्रिकोण राजयोग' },
    rule: { en: 'The ruler of a kendra (1, 4, 7, 10) joins the ruler of the 5th or 9th.', hi: 'केंद्र (1, 4, 7, 10) का स्वामी पाँचवें या नौवें भाव के स्वामी से जुड़ता है।' },
    effects: { en: 'The main Raj Yoga of Parashara. Read as effort meeting good fortune: responsibility, position and recognition.', hi: 'पराशर का मुख्य राजयोग। इसे मेहनत और भाग्य का मेल माना जाता है: ज़िम्मेदारी, पद और पहचान।' },
  },
  gaja_kesari: {
    category: 'raj',
    name: { en: 'Gaja Kesari Yoga', hi: 'गजकेसरी योग' },
    rule: { en: 'Jupiter in the 1st, 4th, 7th or 10th from the Moon.', hi: 'गुरु चंद्र से पहले, चौथे, सातवें या दसवें भाव में।' },
    effects: { en: 'Read as good judgement, a good name and people who help. About one chart in three has it, so its strength matters.', hi: 'इसे अच्छी समझ, अच्छा नाम और सहायक लोगों का संकेत माना जाता है। लगभग हर तीसरी कुंडली में यह होता है, इसलिए इसकी शक्ति देखना ज़रूरी है।' },
  },
  hamsa: {
    category: 'raj',
    name: { en: 'Hamsa Yoga', hi: 'हंस योग' },
    rule: { en: 'Jupiter in Sagittarius, Pisces or Cancer, in a kendra.', hi: 'गुरु धनु, मीन या कर्क राशि में, केंद्र भाव में।' },
    effects: { en: 'Read as wisdom, fairness and respect. It suits teaching, law and guidance.', hi: 'इसे ज्ञान, न्यायप्रियता और सम्मान का संकेत माना जाता है। शिक्षण, कानून और मार्गदर्शन के लिए अनुकूल।' },
  },
  malavya: {
    category: 'raj',
    name: { en: 'Malavya Yoga', hi: 'मालव्य योग' },
    rule: { en: 'Venus in Taurus, Libra or Pisces, in a kendra.', hi: 'शुक्र वृषभ, तुला या मीन राशि में, केंद्र भाव में।' },
    effects: { en: 'Read as taste, comfort and warm relationships. It suits art, design and hospitality.', hi: 'इसे सुरुचि, सुख और मधुर संबंधों का संकेत माना जाता है। कला, डिज़ाइन और आतिथ्य के लिए अनुकूल।' },
  },
  ruchaka: {
    category: 'raj',
    name: { en: 'Ruchaka Yoga', hi: 'रुचक योग' },
    rule: { en: 'Mars in Aries, Scorpio or Capricorn, in a kendra.', hi: 'मंगल मेष, वृश्चिक या मकर राशि में, केंद्र भाव में।' },
    effects: { en: 'Read as courage and the ability to lead. It suits defence, sport, engineering and property.', hi: 'इसे साहस और नेतृत्व क्षमता का संकेत माना जाता है। रक्षा, खेल, इंजीनियरिंग और संपत्ति के लिए अनुकूल।' },
  },
  bhadra: {
    category: 'raj',
    name: { en: 'Bhadra Yoga', hi: 'भद्र योग' },
    rule: { en: 'Mercury in Gemini or Virgo, in a kendra.', hi: 'बुध मिथुन या कन्या राशि में, केंद्र भाव में।' },
    effects: { en: 'Read as a quick mind and clear speech. It suits business, writing and accounts.', hi: 'इसे तेज बुद्धि और स्पष्ट वाणी का संकेत माना जाता है। व्यापार, लेखन और हिसाब-किताब के लिए अनुकूल।' },
  },
  shasha: {
    category: 'raj',
    name: { en: 'Shasha Yoga', hi: 'शश योग' },
    rule: { en: 'Saturn in Capricorn, Aquarius or Libra, in a kendra.', hi: 'शनि मकर, कुंभ या तुला राशि में, केंद्र भाव में।' },
    effects: { en: 'Read as patience, discipline and authority earned slowly.', hi: 'इसे धैर्य, अनुशासन और धीरे-धीरे मिले अधिकार का संकेत माना जाता है।' },
  },
  budhaditya: {
    category: 'raj',
    name: { en: 'Budhaditya Yoga', hi: 'बुधादित्य योग' },
    rule: { en: 'The Sun and Mercury in one sign, with Mercury far enough from the Sun not to be combust.', hi: 'सूर्य और बुध एक राशि में, और बुध सूर्य से इतना दूर कि अस्त न हो।' },
    effects: { en: 'Read as a clear mind, good education and skill with words.', hi: 'इसे स्पष्ट बुद्धि, अच्छी शिक्षा और वाणी की कुशलता का संकेत माना जाता है।' },
  },
  adhi: {
    category: 'raj',
    name: { en: 'Adhi Yoga', hi: 'अधि योग' },
    rule: { en: 'Mercury, Jupiter and Venus all in the 6th, 7th or 8th from the Moon.', hi: 'बुध, गुरु और शुक्र तीनों चंद्र से छठे, सातवें या आठवें भाव में।' },
    effects: { en: 'Read as trust placed in you by others, and a steady rise.', hi: 'इसे दूसरों के भरोसे और स्थिर उन्नति का संकेत माना जाता है।' },
  },
  lakshmi: {
    category: 'raj',
    name: { en: 'Lakshmi Yoga', hi: 'लक्ष्मी योग' },
    rule: { en: 'The ruler of the 9th in its own or exalted sign in a kendra or trikona, with a strong Venus.', hi: 'नौवें भाव का स्वामी अपनी या उच्च राशि में केंद्र या त्रिकोण में, और शुक्र बलवान।' },
    effects: { en: 'Read as comfort, good fortune and a graceful home.', hi: 'इसे सुख, सौभाग्य और सुंदर गृहस्थी का संकेत माना जाता है।' },
  },
  dhana: {
    category: 'raj',
    name: { en: 'Dhana Yoga', hi: 'धन योग' },
    rule: { en: 'The rulers of the 2nd (savings) and 11th (income) joined, or one strong planet ruling both.', hi: 'दूसरे (बचत) और ग्यारहवें (आय) भाव के स्वामी जुड़े हों, या दोनों का एक ही बलवान स्वामी हो।' },
    effects: { en: 'Read as the ability to earn and to keep what is earned.', hi: 'इसे कमाने और बचाने की क्षमता का संकेत माना जाता है।' },
  },
  viparita: {
    category: 'raj',
    name: { en: 'Viparita Raj Yoga', hi: 'विपरीत राजयोग' },
    rule: { en: 'At least two of the rulers of the 6th, 8th and 12th standing inside those same houses.', hi: 'छठे, आठवें और बारहवें भाव के स्वामियों में से कम से कम दो इन्हीं भावों में हों।' },
    effects: { en: 'Read as gain that comes after a hard stretch.', hi: 'इसे कठिन समय के बाद मिलने वाले लाभ का संकेत माना जाता है।' },
  },
  neech_bhang: {
    category: 'raj',
    name: { en: 'Neech Bhang Raj Yoga', hi: 'नीच भंग राजयोग' },
    rule: { en: 'A debilitated planet is lifted because the ruler of its sign is in a kendra from the ascendant or the Moon.', hi: 'नीच ग्रह को बल मिलता है क्योंकि उसकी राशि का स्वामी लग्न या चंद्र से केंद्र में है।' },
    effects: { en: 'Read as an early weakness that turns into a skill with time.', hi: 'माना जाता है कि शुरुआती कमज़ोरी समय के साथ कौशल बन जाती है।' },
  },
  guru_chandal: {
    category: 'challenging',
    name: { en: 'Guru Chandal Yoga', hi: 'गुरु चांडाल योग' },
    rule: { en: 'Jupiter in the same sign as Rahu or Ketu.', hi: 'गुरु उसी राशि में जिसमें राहु या केतु है।' },
    effects: { en: 'Read as questioning teachers and tradition. It can bring confusion about beliefs, and also original thinking.', hi: 'इसे गुरु और परंपरा पर प्रश्न उठाने का संकेत माना जाता है। इससे आस्था में उलझन भी हो सकती है और मौलिक सोच भी।' },
    remedies: { en: 'Worship Vishnu, give yellow food on Thursdays, and take advice from someone you respect before large decisions.', hi: 'विष्णु की पूजा करें, गुरुवार को पीला भोजन दान करें, और बड़े निर्णय से पहले किसी आदरणीय व्यक्ति से सलाह लें।' },
  },
  angarak: {
    category: 'challenging',
    name: { en: 'Angarak Yoga', hi: 'अंगारक योग' },
    rule: { en: 'Mars in the same sign as Rahu or Ketu.', hi: 'मंगल उसी राशि में जिसमें राहु या केतु है।' },
    effects: { en: 'Read as quick temper and hurried decisions, and also as courage under pressure.', hi: 'इसे जल्दी गुस्सा और जल्दबाज़ी के निर्णयों का, और दबाव में साहस का संकेत माना जाता है।' },
    remedies: { en: 'Worship Hanuman, give red lentils on Tuesdays, and wait a day before answering in anger.', hi: 'हनुमान जी की पूजा करें, मंगलवार को मसूर दाल दान करें, और गुस्से में उत्तर देने से पहले एक दिन रुकें।' },
  },
  maha_parivartan: {
    category: 'exchange',
    name: { en: 'Maha Parivartan Yoga', hi: 'महा परिवर्तन योग' },
    rule: { en: 'Two planets in each other’s signs, joining houses among the 1st, 2nd, 4th, 5th, 7th, 9th, 10th and 11th.', hi: 'दो ग्रह एक-दूसरे की राशि में, और भाव 1, 2, 4, 5, 7, 9, 10, 11 में से कोई दो जुड़ें।' },
    effects: { en: 'The best kind of exchange. The two areas of life help each other.', hi: 'सबसे अच्छा परिवर्तन। जीवन के दोनों क्षेत्र एक-दूसरे की मदद करते हैं।' },
  },
  khala_parivartan: {
    category: 'exchange',
    name: { en: 'Khala Parivartan Yoga', hi: 'खल परिवर्तन योग' },
    rule: { en: 'An exchange that involves the 3rd house, and none of the 6th, 8th or 12th.', hi: 'ऐसा परिवर्तन जिसमें तीसरा भाव हो, और छठा, आठवाँ या बारहवाँ न हो।' },
    effects: { en: 'Results that swing. Courage and effort decide how it turns out.', hi: 'फल बदलते रहते हैं। साहस और मेहनत से परिणाम तय होता है।' },
  },
  dainya_parivartan: {
    category: 'exchange',
    name: { en: 'Dainya Parivartan Yoga', hi: 'दैन्य परिवर्तन योग' },
    rule: { en: 'An exchange that involves the 6th, 8th or 12th house.', hi: 'ऐसा परिवर्तन जिसमें छठा, आठवाँ या बारहवाँ भाव हो।' },
    effects: { en: 'The good house works harder and has more delays. It asks for patience in that area.', hi: 'अच्छे भाव को अधिक मेहनत करनी पड़ती है और देर होती है। उस क्षेत्र में धैर्य चाहिए।' },
    remedies: { en: 'Recite the mantras of the two planets on their own days, and give to those in need.', hi: 'दोनों ग्रहों के मंत्र उनके अपने दिन जपें और ज़रूरतमंदों को दान दें।' },
  },
};
