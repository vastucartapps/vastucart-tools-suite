/**
 * Love Compatibility Numerology Calculator
 * Analyzes relationship compatibility based on Life Path numbers
 */

import {
  birthNumbers, isMaster, lettersOf, levelOf, planetNameOf, POINTS, PYTHAGOREAN, reduce, relationOfNumbers, sumLetters,
  type RatingLevel,
} from './core';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface PartnerInfo {
  name: string;
  lifePathNumber: number;
  isMasterNumber: boolean;
  mulank: number;
  /** From the name. Null when it is not written in English letters. */
  destiny: number | null;
  soulUrge: number | null;
}

export interface LoveArea {
  area: BilingualText;
  points: 0 | 1 | 2;
  numbers: BilingualText;
  description: BilingualText;
}

export interface LoveCompatibilityResult {
  partner1: PartnerInfo;
  partner2: PartnerInfo;
  /** The sum of the areas below, 2 points each. */
  points: number;
  outOf: number;
  level: RatingLevel;
  combinedNumber: number;
  combinedMeaning: BilingualText;
  strengths: BilingualText[];
  challenges: BilingualText[];
  advice: BilingualText[];
  areas: LoveArea[];
  /** True when a name could not be read, so only the birth dates were compared. */
  namesLeftOut: boolean;
  verdict: BilingualText;
}

type Key = 'lifePathNumber' | 'mulank' | 'destiny' | 'soulUrge';

const AREAS: { key: Key; area: BilingualText; number: BilingualText; say: Record<0 | 1 | 2, BilingualText> }[] = [
  {
    key: 'lifePathNumber', area: { en: 'Direction in life', hi: 'जीवन की दिशा' }, number: { en: 'Life Paths', hi: 'भाग्यांक' },
    say: {
      2: { en: 'You tend to want the same kind of life, so the big decisions come more easily.', hi: 'आप दोनों एक जैसा जीवन चाहते हैं, इसलिए बड़े निर्णय आसानी से होते हैं।' },
      1: { en: 'Your aims differ without clashing. Talk early about home, money and children.', hi: 'आपके लक्ष्य अलग हैं पर टकराते नहीं। घर, धन और संतान पर पहले ही बात कर लें।' },
      0: { en: 'You are drawn towards different lives. Agree on the big things before you promise them.', hi: 'आप दोनों अलग जीवन की ओर खिंचते हैं। बड़े विषयों पर वचन देने से पहले सहमति बनाएँ।' },
    },
  },
  {
    key: 'mulank', area: { en: 'Everyday nature', hi: 'रोज़ का स्वभाव' }, number: { en: 'birth numbers', hi: 'मूलांक' },
    say: {
      2: { en: 'Your daily habits and moods sit well together.', hi: 'आपकी दिनचर्या और मन का मिज़ाज आपस में मेल खाता है।' },
      1: { en: 'Day to day you are different but workable. Small courtesies go a long way.', hi: 'रोज़ के जीवन में आप अलग हैं, पर निभ जाता है। छोटी-छोटी बातों का ध्यान बहुत काम आता है।' },
      0: { en: 'Small daily things can rub. Give each other room, and settle quarrels the same day.', hi: 'रोज़ की छोटी बातें खटक सकती हैं। एक-दूसरे को जगह दें और मनमुटाव उसी दिन सुलझाएँ।' },
    },
  },
  {
    key: 'destiny', area: { en: 'Working together', hi: 'साथ काम करना' }, number: { en: 'name numbers', hi: 'नामांक' },
    say: {
      2: { en: 'You make a good team when there is something to build or run.', hi: 'कुछ बनाना या चलाना हो तो आप एक अच्छी जोड़ी हैं।' },
      1: { en: 'You work side by side well when each has a clear part.', hi: 'जब दोनों का काम तय हो तब आप साथ अच्छा करते हैं।' },
      0: { en: 'You go about things in opposite ways. Divide the work instead of sharing every task.', hi: 'आपके काम करने के ढंग उलटे हैं। हर काम साथ करने के बजाय बाँट लें।' },
    },
  },
  {
    key: 'soulUrge', area: { en: 'What the heart wants', hi: 'मन की चाह' }, number: { en: 'inner numbers (the vowels of the name)', hi: 'आंतरिक अंक (नाम के स्वर)' },
    say: {
      2: { en: 'You are moved by the same things, so feelings are easily understood.', hi: 'आपको एक जैसी बातें छूती हैं, इसलिए भावनाएँ आसानी से समझ आती हैं।' },
      1: { en: 'You show love in different ways. Say what you need, rather than waiting for it to be guessed.', hi: 'आप प्रेम अलग ढंग से जताते हैं। जो चाहिए उसे कहें, अनुमान पर न छोड़ें।' },
      0: { en: 'What comforts one can leave the other cold. Ask often, and do not take it as a lack of love.', hi: 'जो एक को सुकून देता है वह दूसरे को छूता नहीं। पूछते रहें, और इसे प्रेम की कमी न समझें।' },
    },
  },
];

const VOWELS = 'AEIOU';

function partner(name: string, birthDate: Date): PartnerInfo {
  const { mulank, lifePath } = birthNumbers(birthDate);
  const letters = lettersOf(name);
  const vowels = [...letters].filter((letter) => VOWELS.includes(letter)).join('');
  return {
    name: name.trim(),
    lifePathNumber: lifePath,
    isMasterNumber: isMaster(lifePath),
    mulank,
    destiny: letters ? reduce(sumLetters(letters, PYTHAGOREAN), true) : null,
    soulUrge: vowels ? reduce(sumLetters(vowels, PYTHAGOREAN), true) : null,
  };
}

const VERDICT: Record<RatingLevel, BilingualText> = {
  excellent: { en: 'The numbers agree on nearly everything.', hi: 'अंक लगभग हर बात पर सहमत हैं।' },
  good: { en: 'The numbers agree on most things.', hi: 'अंक अधिकतर बातों पर सहमत हैं।' },
  average: { en: 'The numbers agree on some things and ask for patience on others.', hi: 'अंक कुछ बातों पर सहमत हैं और कुछ में धैर्य माँगते हैं।' },
  challenging: { en: 'The numbers pull in different directions. That is a call for patience, not a verdict on the two of you.', hi: 'अंक अलग दिशाओं में खींचते हैं। यह धैर्य का संकेत है, आप दोनों पर फ़ैसला नहीं।' },
};

export function analyzeLoveCompatibility(name1: string, birthDate1: Date, name2: string, birthDate2: Date): LoveCompatibilityResult {
  const partner1 = partner(name1, birthDate1);
  const partner2 = partner(name2, birthDate2);

  const areas = AREAS.flatMap(({ key, area, number, say }): LoveArea[] => {
    const a = partner1[key];
    const b = partner2[key];
    if (a === null || b === null) return [];
    const points = POINTS[relationOfNumbers(a, b)] as 0 | 1 | 2;
    return [{
      area,
      points,
      numbers: {
        en: `Your ${number.en} are ${a} (${planetNameOf(a).en}) and ${b} (${planetNameOf(b).en})`,
        hi: `आपके ${number.hi} ${a} (${planetNameOf(a).hi}) और ${b} (${planetNameOf(b).hi}) हैं`,
      },
      description: say[points],
    }];
  });

  const points = areas.reduce((sum, area) => sum + area.points, 0);
  const outOf = 2 * areas.length;
  const level = levelOf(points, outOf);
  const lp1 = reduce(partner1.lifePathNumber);
  const lp2 = reduce(partner2.lifePathNumber);
  const combinedNumber = reduce(lp1 + lp2);

  return {
    partner1,
    partner2,
    points,
    outOf,
    level,
    combinedNumber,
    combinedMeaning: getCombinedMeaning(combinedNumber),
    strengths: generateStrengths(lp1, lp2, level),
    challenges: generateChallenges(lp1, lp2, level),
    advice: generateAdvice(lp1, lp2, level),
    areas,
    namesLeftOut: areas.length < AREAS.length,
    verdict: {
      en: `${partner1.name} and ${partner2.name} score ${points} out of ${outOf}. ${VERDICT[level].en}`,
      hi: `${partner1.name} और ${partner2.name} को ${outOf} में से ${points} अंक मिले। ${VERDICT[level].hi}`,
    },
  };
}

/**
 * Generate strengths based on numbers
 */
function generateStrengths(num1: number, num2: number, level: RatingLevel): BilingualText[] {
  const strengths: BilingualText[] = [];

  if (level === 'excellent') {
    strengths.push({
      en: 'You share a natural understanding and harmony that makes your relationship feel effortless. This intuitive connection allows you to anticipate each other\'s needs and communicate without words.',
      hi: 'आप एक स्वाभाविक समझ और सामंजस्य साझा करते हैं जो आपके रिश्ते को सहज बनाता है। यह सहज संबंध आपको एक दूसरे की जरूरतों का अनुमान लगाने और बिना शब्दों के संवाद करने की अनुमति देता है।'
    });
  }

  if ([3, 6, 9].includes(num1) || [3, 6, 9].includes(num2)) {
    strengths.push({
      en: 'Your relationship is blessed with strong emotional depth and romantic energy. You both naturally express love and affection, creating a warm, nurturing environment for your bond to flourish.',
      hi: 'आपका रिश्ता गहरे भावनात्मक जुड़ाव और रोमांटिक ऊर्जा से भरपूर है। आप दोनों स्वाभाविक रूप से प्यार और स्नेह व्यक्त करते हैं, जिससे आपके बंधन के फलने-फूलने के लिए एक गर्म, पोषणकारी वातावरण बनता है।'
    });
  }

  if ([1, 5].includes(num1) || [1, 5].includes(num2)) {
    strengths.push({
      en: 'Your partnership thrives on excitement and adventure. Together, you\'re willing to explore new experiences, take risks, and push boundaries - keeping your relationship fresh and stimulating year after year.',
      hi: 'आपकी साझेदारी उत्साह और साहस पर फलती-फूलती है। साथ मिलकर, आप नए अनुभवों का पता लगाने, जोखिम लेने और सीमाओं को तोड़ने के लिए तैयार हैं - साल दर साल अपने रिश्ते को ताज़ा और प्रेरक बनाए रखते हैं।'
    });
  }

  if ([2, 4, 8].includes(num1) && [2, 4, 8].includes(num2)) {
    strengths.push({
      en: 'You both bring practical wisdom and stability to the relationship. This creates a solid foundation for building a life together - from financial planning to creating a comfortable home and long-term goals.',
      hi: 'आप दोनों रिश्ते में व्यावहारिक ज्ञान और स्थिरता लाते हैं। यह साथ में जीवन बनाने के लिए एक मजबूत नींव बनाता है - वित्तीय योजना से लेकर आरामदायक घर और दीर्घकालिक लक्ष्य बनाने तक।'
    });
  }

  if (num1 === num2) {
    strengths.push({
      en: 'Sharing the same Life Path number creates a mirror effect - you deeply understand each other\'s motivations, fears, and dreams. This can create an incredibly intimate bond where you feel truly seen and understood.',
      hi: 'एक ही भाग्यांक साझा करने से दर्पण प्रभाव बनता है - आप एक दूसरे की प्रेरणाओं, डर और सपनों को गहराई से समझते हैं। यह एक अविश्वसनीय रूप से अंतरंग बंधन बना सकता है जहां आप वास्तव में देखे और समझे जाते हैं।'
    });
  }

  if (strengths.length === 0) {
    strengths.push({
      en: 'Your complementary energies create a beautiful balance in your relationship. Where one partner may be strong, the other provides support, creating a well-rounded partnership that can handle life\'s challenges.',
      hi: 'आपकी पूरक ऊर्जाएं आपके रिश्ते में एक सुंदर संतुलन बनाती हैं। जहां एक साथी मजबूत हो सकता है, दूसरा समर्थन प्रदान करता है, एक सर्वांगीण साझेदारी बनाता है जो जीवन की चुनौतियों का सामना कर सकती है।'
    });
  }

  // Add a universal strength
  strengths.push({
    en: 'Both of you have the potential for deep spiritual growth together. Your relationship can be a powerful catalyst for personal transformation and mutual evolution.',
    hi: 'आप दोनों में साथ मिलकर गहन आध्यात्मिक विकास की क्षमता है। आपका रिश्ता व्यक्तिगत परिवर्तन और पारस्परिक विकास के लिए एक शक्तिशाली उत्प्रेरक हो सकता है।'
  });

  return strengths.slice(0, 4);
}

/**
 * Generate challenges based on numbers
 */
function generateChallenges(num1: number, num2: number, level: RatingLevel): BilingualText[] {
  const challenges: BilingualText[] = [];

  if (level === 'challenging') {
    challenges.push({
      en: 'Your different approaches to life may require extra patience and understanding. The key is to view these differences as opportunities to learn from each other rather than sources of conflict.',
      hi: 'जीवन के प्रति आपके अलग-अलग दृष्टिकोणों के लिए अतिरिक्त धैर्य और समझ की आवश्यकता हो सकती है। इन भिन्नताओं को संघर्ष के स्रोत के बजाय एक-दूसरे से सीखने के अवसर के रूप में देखना महत्वपूर्ण है।'
    });
  }

  if (num1 === 1 && [4, 8].includes(num2) || num2 === 1 && [4, 8].includes(num1)) {
    challenges.push({
      en: 'Both partners have strong personalities and leadership qualities, which can sometimes lead to power struggles. Practice taking turns in decision-making and appreciate each other\'s strengths without competing.',
      hi: 'दोनों साथियों में मजबूत व्यक्तित्व और नेतृत्व गुण हैं, जो कभी-कभी शक्ति संघर्ष का कारण बन सकते हैं। निर्णय लेने में बारी-बारी से अभ्यास करें और प्रतिस्पर्धा किए बिना एक-दूसरे की ताकत की सराहना करें।'
    });
  }

  if (num1 === 5 || num2 === 5) {
    challenges.push({
      en: 'The desire for freedom and variety can sometimes clash with the need for stability and commitment. Create space for individual adventures while building shared experiences that deepen your bond.',
      hi: 'स्वतंत्रता और विविधता की इच्छा कभी-कभी स्थिरता और प्रतिबद्धता की आवश्यकता से टकरा सकती है। व्यक्तिगत रोमांच के लिए जगह बनाएं साथ ही साझा अनुभव भी बनाएं जो आपके बंधन को गहरा करें।'
    });
  }

  if (num1 === 7 || num2 === 7) {
    challenges.push({
      en: 'The introspective nature of Life Path 7 may sometimes create emotional distance. Consciously make effort to share inner thoughts and feelings, even when it feels uncomfortable.',
      hi: 'भाग्यांक 7 की आत्मनिरीक्षक प्रकृति कभी-कभी भावनात्मक दूरी बना सकती है। आंतरिक विचारों और भावनाओं को साझा करने का सचेत प्रयास करें, भले ही यह असहज महसूस हो।'
    });
  }

  if ([4, 8].includes(num1) && [3, 9].includes(num2) || [4, 8].includes(num2) && [3, 9].includes(num1)) {
    challenges.push({
      en: 'One partner is more practical while the other is more creative and idealistic. Bridge this gap by finding projects where both approaches contribute - practical planning meets creative vision.',
      hi: 'एक साथी अधिक व्यावहारिक है जबकि दूसरा अधिक रचनात्मक और आदर्शवादी है। ऐसी परियोजनाएं खोजकर इस अंतर को पाटें जहां दोनों दृष्टिकोण योगदान दें - व्यावहारिक योजना रचनात्मक दृष्टि से मिले।'
    });
  }

  if (challenges.length === 0) {
    challenges.push({
      en: 'Your minor differences actually complement each other and can strengthen your relationship over time. Use them as opportunities for growth rather than sources of friction.',
      hi: 'आपकी छोटी-छोटी भिन्नताएं वास्तव में एक-दूसरे की पूरक हैं और समय के साथ आपके रिश्ते को मजबूत कर सकती हैं। इन्हें घर्षण के स्रोत के बजाय विकास के अवसर के रूप में उपयोग करें।'
    });
  }

  return challenges.slice(0, 3);
}

/**
 * Generate advice
 */
function generateAdvice(num1: number, num2: number, level: RatingLevel): BilingualText[] {
  const advice: BilingualText[] = [];

  advice.push({
    en: 'Embrace your differences as unique gifts that complement each other. What feels like friction can become the spark that keeps your relationship alive and growing when approached with curiosity and love.',
    hi: 'अपनी भिन्नताओं को अनूठे उपहारों के रूप में स्वीकार करें जो एक-दूसरे के पूरक हैं। जो घर्षण जैसा लगता है वह जिज्ञासा और प्रेम के साथ आने पर आपके रिश्ते को जीवंत और बढ़ता रख सकता है।'
  });

  if (level === 'excellent' || level === 'good') {
    advice.push({
      en: 'Your natural compatibility is a blessing - nurture it through regular date nights, meaningful conversations, and shared adventures. Never take this beautiful connection for granted.',
      hi: 'आपकी स्वाभाविक संगतता एक वरदान है - नियमित डेट नाइट्स, सार्थक बातचीत और साझा रोमांच के माध्यम से इसे पोषित करें। इस सुंदर संबंध को कभी भी हल्के में न लें।'
    });
  } else {
    advice.push({
      en: 'Make communication your priority. Schedule regular check-ins where you share feelings honestly, listen without judgment, and work together to find solutions that honor both perspectives.',
      hi: 'संचार को अपनी प्राथमिकता बनाएं। नियमित चर्चाएं निर्धारित करें जहां आप ईमानदारी से भावनाएं साझा करें, बिना निर्णय के सुनें, और दोनों दृष्टिकोणों का सम्मान करने वाले समाधान खोजने के लिए साथ काम करें।'
    });
  }

  if ([2, 6].includes(num1) || [2, 6].includes(num2)) {
    advice.push({
      en: 'Create rituals of connection like morning coffee together or evening walks. These small moments build the emotional foundation that carries you through challenging times.',
      hi: 'सुबह की चाय साथ में या शाम की सैर जैसे जुड़ाव के अनुष्ठान बनाएं। ये छोटे पल भावनात्मक नींव बनाते हैं जो आपको चुनौतीपूर्ण समय से गुजरने में मदद करती है।'
    });
  } else {
    advice.push({
      en: 'Consider wearing your lucky numbers or colors to enhance your personal energy and compatibility. Visit a temple or holy place together on auspicious days to strengthen your spiritual bond.',
      hi: 'अपनी व्यक्तिगत ऊर्जा और संगतता बढ़ाने के लिए अपनी भाग्यशाली संख्या या रंग पहनने पर विचार करें। अपने आध्यात्मिक बंधन को मजबूत करने के लिए शुभ दिनों पर साथ में मंदिर या पवित्र स्थान पर जाएं।'
    });
  }

  return advice;
}

/**
 * Calculate combined number meaning
 */
function getCombinedMeaning(combinedNum: number): BilingualText {
  const meanings: Record<number, BilingualText> = {
    1: { en: 'Your relationship is pioneering and independent - you inspire each other to be leaders in your own lives. Together, you forge new paths and encourage each other\'s individual growth while maintaining a strong bond.', hi: 'आपका रिश्ता अग्रणी और स्वतंत्र है - आप एक-दूसरे को अपने जीवन में नेता बनने के लिए प्रेरित करते हैं। साथ मिलकर, आप नए रास्ते बनाते हैं और मजबूत बंधन बनाए रखते हुए एक-दूसरे के व्यक्तिगत विकास को प्रोत्साहित करते हैं।' },
    2: { en: 'Your partnership is built on harmony, cooperation, and mutual support. You naturally balance each other and find strength in togetherness. Diplomacy and understanding are your relationship\'s greatest gifts.', hi: 'आपकी साझेदारी सामंजस्य, सहयोग और पारस्परिक समर्थन पर बनी है। आप स्वाभाविक रूप से एक-दूसरे को संतुलित करते हैं और एकजुटता में ताकत पाते हैं। कूटनीति और समझ आपके रिश्ते के सबसे बड़े उपहार हैं।' },
    3: { en: 'Joy, creativity, and self-expression define your relationship. You bring out each other\'s playful side and fill your lives with laughter, art, and meaningful communication. Your home is likely full of warmth and creativity.', hi: 'खुशी, रचनात्मकता और आत्म-अभिव्यक्ति आपके रिश्ते को परिभाषित करती है। आप एक-दूसरे के चंचल पक्ष को बाहर लाते हैं और अपने जीवन को हंसी, कला और सार्थक संचार से भर देते हैं। आपका घर गर्मजोशी और रचनात्मकता से भरपूर है।' },
    4: { en: 'Stability, security, and building a solid foundation together is your relationship\'s theme. You\'re committed to creating lasting structures - whether a home, family, or shared goals. Trust and reliability are your cornerstones.', hi: 'स्थिरता, सुरक्षा और साथ मिलकर एक ठोस नींव बनाना आपके रिश्ते की थीम है। आप स्थायी संरचनाएं बनाने के लिए प्रतिबद्ध हैं - चाहे वह घर हो, परिवार हो, या साझा लक्ष्य। विश्वास और विश्वसनीयता आपकी आधारशिला हैं।' },
    5: { en: 'Adventure, change, and excitement flow through your relationship. You keep each other young at heart and are always ready for the next experience. Flexibility and adaptability help you navigate life\'s twists together.', hi: 'साहस, परिवर्तन और उत्साह आपके रिश्ते में बहता है। आप एक-दूसरे को दिल से जवान रखते हैं और हमेशा अगले अनुभव के लिए तैयार रहते हैं। लचीलापन और अनुकूलनशीलता आपको जीवन के मोड़ों को साथ नेविगेट करने में मदद करती है।' },
    6: { en: 'Love, family, and nurturing define your beautiful bond. You create a warm, caring environment for each other and anyone in your lives. Responsibility and devotion come naturally to your partnership.', hi: 'प्रेम, परिवार और पोषण आपके सुंदर बंधन को परिभाषित करते हैं। आप एक-दूसरे और अपने जीवन में सभी के लिए एक गर्म, देखभाल करने वाला वातावरण बनाते हैं। जिम्मेदारी और समर्पण आपकी साझेदारी में स्वाभाविक रूप से आते हैं।' },
    7: { en: 'A deeply spiritual and introspective connection defines your relationship. You seek meaning together, appreciate quiet moments, and support each other\'s inner journey. Wisdom and understanding grow between you.', hi: 'एक गहरा आध्यात्मिक और आत्मनिरीक्षक संबंध आपके रिश्ते को परिभाषित करता है। आप साथ में अर्थ खोजते हैं, शांत क्षणों की सराहना करते हैं, और एक-दूसरे की आंतरिक यात्रा का समर्थन करते हैं। ज्ञान और समझ आपके बीच बढ़ती है।' },
    8: { en: 'Power, success, and material achievement drive your partnership. Together, you can build empires and achieve great things. Balance worldly ambition with emotional connection for lasting happiness.', hi: 'शक्ति, सफलता और भौतिक उपलब्धि आपकी साझेदारी को प्रेरित करती है। साथ मिलकर, आप साम्राज्य बना सकते हैं और महान चीजें हासिल कर सकते हैं। स्थायी खुशी के लिए सांसारिक महत्वाकांक्षा को भावनात्मक संबंध के साथ संतुलित करें।' },
    9: { en: 'Compassion, wisdom, and universal love characterize your bond. You inspire each other to be better humans and may together contribute to making the world a better place through your shared ideals.', hi: 'करुणा, ज्ञान और सार्वभौमिक प्रेम आपके बंधन की विशेषता है। आप एक-दूसरे को बेहतर इंसान बनने के लिए प्रेरित करते हैं और अपने साझा आदर्शों के माध्यम से दुनिया को एक बेहतर जगह बनाने में योगदान दे सकते हैं।' },
  };
  return meanings[combinedNum] || meanings[9];
}

