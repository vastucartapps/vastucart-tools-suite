/** The nine stones: what tradition wears them for, and how. */

import type { Graha } from '../engine/rules';

interface Text { en: string; hi: string }
const t = (en: string, hi: string): Text => ({ en, hi });

export interface Gemstone {
  name: Text;
  metal: Text;
  finger: Text;
  day: Text;
  /** Weekday the planet rules, 0 for Sunday. */
  weekday: number;
  /** The smallest weight usually advised, in ratti. A diamond is counted in carats. */
  weight: Text;
  mantra: Text;
  wornFor: Text;
  substitutes: Text;
  care: Text;
}

/** One ratti is about 0.91 carat. */
const ratti = (n: number) => t(`${n} ratti or more (about ${(n * 0.91).toFixed(1)} carat)`, `${n} रत्ती या अधिक (लगभग ${(n * 0.91).toFixed(1)} कैरेट)`);

export const GEMSTONES: Record<Graha, Gemstone> = {
  sun: {
    name: t('Ruby (Manik)', 'माणिक्य'), metal: t('Gold', 'सोना'), finger: t('Ring finger', 'अनामिका'), day: t('Sunday', 'रविवार'), weekday: 0, weight: ratti(3),
    mantra: t('Om Suryaya Namah', 'ॐ सूर्याय नमः'), wornFor: t('confidence, authority and vitality', 'आत्मविश्वास, अधिकार और ऊर्जा'),
    substitutes: t('garnet, red spinel or rubellite', 'गार्नेट (तामड़ा), लाल स्पिनल या रूबेलाइट'),
    care: t('Many rubies are heated or glass-filled. Ask for a laboratory report.', 'कई माणिक्य गर्म किए हुए या काँच से भरे होते हैं। प्रयोगशाला की रिपोर्ट माँगें।'),
  },
  moon: {
    name: t('Pearl (Moti)', 'मोती'), metal: t('Silver', 'चाँदी'), finger: t('Little finger', 'कनिष्ठा'), day: t('Monday', 'सोमवार'), weekday: 1, weight: ratti(5),
    mantra: t('Om Chandraya Namah', 'ॐ चंद्राय नमः'), wornFor: t('a calm mind and steady feelings', 'मन की शांति और भावनाओं की स्थिरता'),
    substitutes: t('moonstone or mother of pearl', 'चंद्रकांत मणि या सीप'),
    care: t('A pearl is soft. Keep it away from perfume, soap and hot water.', 'मोती कोमल होता है। इसे इत्र, साबुन और गर्म पानी से बचाएँ।'),
  },
  mars: {
    name: t('Red Coral (Moonga)', 'मूंगा'), metal: t('Gold or copper', 'सोना या ताँबा'), finger: t('Ring finger', 'अनामिका'), day: t('Tuesday', 'मंगलवार'), weekday: 2, weight: ratti(5),
    mantra: t('Om Mangalaya Namah', 'ॐ मंगलाय नमः'), wornFor: t('courage, energy and drive', 'साहस, ऊर्जा और पहल'),
    substitutes: t('carnelian or red jasper', 'अकीक (कार्नेलियन) या लाल जैस्पर'),
    care: t('Coral is often dyed or imitated in glass. Ask for a laboratory report.', 'मूंगा अक्सर रंगा हुआ या काँच का नकली होता है। प्रयोगशाला की रिपोर्ट माँगें।'),
  },
  mercury: {
    name: t('Emerald (Panna)', 'पन्ना'), metal: t('Gold', 'सोना'), finger: t('Little finger', 'कनिष्ठा'), day: t('Wednesday', 'बुधवार'), weekday: 3, weight: ratti(4),
    mantra: t('Om Budhaya Namah', 'ॐ बुधाय नमः'), wornFor: t('study, speech and trade', 'पढ़ाई, वाणी और व्यापार'),
    substitutes: t('peridot, green tourmaline or green onyx', 'पेरिडॉट, हरा टूरमैलीन या हरा ओनिक्स'),
    care: t('Natural emeralds usually have fine inclusions and oil. Avoid stones with cracks that reach the surface.', 'प्राकृतिक पन्ने में प्रायः महीन रेशे और तेल होता है। सतह तक पहुँची दरार वाला पत्थर न लें।'),
  },
  jupiter: {
    name: t('Yellow Sapphire (Pukhraj)', 'पुखराज'), metal: t('Gold', 'सोना'), finger: t('Index finger', 'तर्जनी'), day: t('Thursday', 'गुरुवार'), weekday: 4, weight: ratti(3),
    mantra: t('Om Gurave Namah', 'ॐ गुरवे नमः'), wornFor: t('learning, good counsel and family growth', 'विद्या, अच्छी सलाह और परिवार की वृद्धि'),
    substitutes: t('yellow topaz or citrine', 'पीला टोपाज़ या सुनहला'),
    care: t('Topaz and citrine are often sold under this name. Ask for a report that says corundum.', 'इस नाम से टोपाज़ और सुनहला भी बेचे जाते हैं। ऐसी रिपोर्ट माँगें जिसमें कोरंडम लिखा हो।'),
  },
  venus: {
    name: t('Diamond (Heera)', 'हीरा'), metal: t('White gold or platinum', 'सफ़ेद सोना या प्लैटिनम'), finger: t('Middle or ring finger', 'मध्यमा या अनामिका'), day: t('Friday', 'शुक्रवार'), weekday: 5, weight: t('Half a carat or more', 'आधा कैरेट या अधिक'),
    mantra: t('Om Shukraya Namah', 'ॐ शुक्राय नमः'), wornFor: t('affection, art and comfort', 'प्रेम, कला और सुख'),
    substitutes: t('white sapphire, white zircon or white topaz', 'सफ़ेद पुखराज, सफ़ेद ज़िरकॉन या सफ़ेद टोपाज़'),
    care: t('White sapphire is the usual choice when a diamond costs too much.', 'हीरा महँगा हो तो सामान्यतः सफ़ेद पुखराज चुना जाता है।'),
  },
  saturn: {
    name: t('Blue Sapphire (Neelam)', 'नीलम'), metal: t('Iron, silver or panchadhatu', 'लोहा, चाँदी या पंचधातु'), finger: t('Middle finger', 'मध्यमा'), day: t('Saturday', 'शनिवार'), weekday: 6, weight: ratti(4),
    mantra: t('Om Shanaishcharaya Namah', 'ॐ शनैश्चराय नमः'), wornFor: t('discipline, patience and steady work', 'अनुशासन, धैर्य और स्थिर कर्म'),
    substitutes: t('amethyst, iolite or blue tourmaline', 'जामुनिया, काका नीली या नीला टूरमैलीन'),
    care: t('Tradition asks for a trial of three days, with the stone kept close, before it is set in a ring.', 'परंपरा कहती है कि अँगूठी में जड़वाने से पहले तीन दिन पत्थर को पास रखकर परखें।'),
  },
  rahu: {
    name: t('Hessonite (Gomed)', 'गोमेद'), metal: t('Silver or ashtadhatu', 'चाँदी या अष्टधातु'), finger: t('Middle finger', 'मध्यमा'), day: t('Saturday', 'शनिवार'), weekday: 6, weight: ratti(4),
    mantra: t('Om Rahave Namah', 'ॐ राहवे नमः'), wornFor: t('clear thinking in uncertain times', 'अनिश्चित समय में स्पष्ट सोच'),
    substitutes: t('orange zircon', 'नारंगी ज़िरकॉन'), care: t('Wear it only on the advice of someone who has read your whole chart.', 'इसे तभी पहनें जब पूरी कुंडली देखकर सलाह दी गई हो।'),
  },
  ketu: {
    name: t("Cat's Eye (Lehsuniya)", 'लहसुनिया'), metal: t('Silver or gold', 'चाँदी या सोना'), finger: t('Little or ring finger', 'कनिष्ठा या अनामिका'), day: t('Tuesday', 'मंगलवार'), weekday: 2, weight: ratti(3),
    mantra: t('Om Ketave Namah', 'ॐ केतवे नमः'), wornFor: t('inner focus', 'आंतरिक एकाग्रता'),
    substitutes: t("quartz cat's eye or tiger's eye", 'क्वार्ट्ज़ लहसुनिया या टाइगर आई'), care: t('Wear it only on the advice of someone who has read your whole chart.', 'इसे तभी पहनें जब पूरी कुंडली देखकर सलाह दी गई हो।'),
  },
};
