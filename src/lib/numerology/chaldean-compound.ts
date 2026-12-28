/**
 * The compound numbers, 10 to 52: the total of a name before it is reduced. Older name reading looks at
 * this number first. The senses follow the traditional list; after 32 many repeat an earlier number.
 */

import type { BilingualText } from '@/types';

const SENSE: Record<number, BilingualText> = {
  10: { en: 'The wheel of fortune: honour and confidence, with rises and falls that follow your own choices.', hi: 'भाग्य का चक्र: सम्मान और आत्मविश्वास, जिसमें उतार-चढ़ाव आपके अपने निर्णयों से आते हैं।' },
  11: { en: 'Hidden difficulties and mixed loyalties. A call to choose company with care.', hi: 'छिपी कठिनाइयाँ और मिली-जुली निष्ठाएँ। संगति सोच-समझकर चुनने का संकेत।' },
  12: { en: 'Giving up something for others. Watch that your kindness is not used.', hi: 'दूसरों के लिए कुछ छोड़ना। ध्यान रखें कि आपकी भलमनसाहत का लाभ न उठाया जाए।' },
  13: { en: 'Change of plans and of place. Strength when it is used well.', hi: 'योजना और स्थान का बदलाव। सही उपयोग हो तो शक्ति।' },
  14: { en: 'Movement, trade and dealing with many people. Good for business, with care over risk.', hi: 'गति, व्यापार और बहुत लोगों से व्यवहार। काम-धंधे के लिए अच्छा, जोखिम में सावधानी रखें।' },
  15: { en: 'Charm, art and gifts from others. Things come through people who like you.', hi: 'आकर्षण, कला और दूसरों से मिले उपहार। चीज़ें उन लोगों से आती हैं जो आपको पसंद करते हैं।' },
  16: { en: 'A warning to plan ahead, because what is built in haste may fall.', hi: 'पहले से योजना बनाने की चेतावनी, क्योंकि जल्दी में बना गिर सकता है।' },
  17: { en: 'The star: peace and love, and a name that is remembered. Counted among the best.', hi: 'तारा: शांति, प्रेम और याद रहने वाला नाम। सबसे अच्छे अंकों में गिना जाता है।' },
  18: { en: 'Quarrels and strong feeling. Patience at home is the remedy.', hi: 'मनमुटाव और तीव्र भावनाएँ। घर में धैर्य ही उपाय है।' },
  19: { en: 'The sun: success, respect and happiness. Counted among the best.', hi: 'सूर्य: सफलता, सम्मान और सुख। सबसे अच्छे अंकों में गिना जाता है।' },
  20: { en: 'An awakening: a new purpose, often after a delay.', hi: 'जागृति: एक नया उद्देश्य, अक्सर कुछ देरी के बाद।' },
  21: { en: 'Advancement and honour after a long effort.', hi: 'लंबे परिश्रम के बाद उन्नति और सम्मान।' },
  22: { en: 'A good person who trusts too easily. Check facts before you act on them.', hi: 'एक भला व्यक्ति जो जल्दी भरोसा कर लेता है। करने से पहले तथ्य जाँचें।' },
  23: { en: 'Help from people in high places. Counted among the best.', hi: 'बड़े पद वालों से सहायता। सबसे अच्छे अंकों में गिना जाता है।' },
  24: { en: 'Help from friends and family, and gain through love.', hi: 'मित्रों और परिवार से सहायता, और प्रेम से लाभ।' },
  25: { en: 'Strength that comes from experience, after early trials.', hi: 'शुरुआती परीक्षाओं के बाद अनुभव से मिली शक्ति।' },
  26: { en: 'A warning about partnerships and other people’s advice.', hi: 'साझेदारी और दूसरों की सलाह को लेकर चेतावनी।' },
  27: { en: 'Good judgement and authority. Follow your own ideas.', hi: 'अच्छी समझ और अधिकार। अपने विचारों पर चलें।' },
  28: { en: 'Great promise that needs guarding. Put agreements in writing.', hi: 'बड़ी संभावना जिसकी रक्षा करनी पड़ती है। समझौते लिखकर करें।' },
  29: { en: 'Uncertainty in close ties. Trust slowly.', hi: 'निकट संबंधों में अनिश्चितता। धीरे-धीरे भरोसा करें।' },
  30: { en: 'Thought over money. Neither good nor bad: it goes as you direct it.', hi: 'धन से ऊपर विचार। न अच्छा न बुरा: जैसा आप चलाएँ वैसा चलता है।' },
  31: { en: 'Self-contained and often alone, though deep in thought.', hi: 'आत्मनिर्भर और अक्सर अकेला, पर विचारों में गहरा।' },
  32: { en: 'Gain through people and speech, when you hold to your own judgement.', hi: 'लोगों और वाणी से लाभ, जब आप अपनी समझ पर टिके रहें।' },
  37: { en: 'Good friendships, love and partnerships.', hi: 'अच्छी मित्रता, प्रेम और साझेदारी।' },
  43: { en: 'Upheaval and work undone. Older writers advise changing it.', hi: 'उथल-पुथल और अधूरा काम। पुराने लेखक इसे बदलने की सलाह देते हैं।' },
  51: { en: 'Sudden advancement, with rivals to watch.', hi: 'अचानक उन्नति, साथ में प्रतिद्वंद्वियों से सावधानी।' },
};

const SAME_AS: Record<number, number> = {
  33: 24, 34: 25, 35: 26, 36: 27, 38: 29, 39: 30, 40: 31, 41: 32, 42: 24, 44: 26, 45: 27, 46: 37,
  47: 29, 48: 30, 49: 31, 50: 32, 52: 43,
};

/** Null outside 10 to 52, where tradition gives no separate sense. */
export const compoundSense = (total: number): BilingualText | null => SENSE[SAME_AS[total] ?? total] ?? null;
