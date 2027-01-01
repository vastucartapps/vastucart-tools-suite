/**
 * The short answer for each calculator.
 *
 * Every page here is a form, and a form answers nobody until they have found their birth certificate.
 * Someone who searched "what is a mahadasha" and landed on the mahadasha calculator should get the answer
 * before anything asks them for anything. That is what this text is for, and it is why it is written per
 * tool by hand rather than assembled from the tool's title: a sentence stitched together from a slug reads
 * like one, and neither a reader nor a search engine has any use for it.
 *
 * Two rules it is written to.
 *
 * It says only what the tool does. The lagna page, for example, returns the rising sign, its lord and its
 * degree; it does not draw a chart, so the copy does not say chart however many people search for one.
 *
 * It uses the words people actually type, taken from the site's own Search Console export, and only where
 * those words are true of the tool. Twenty of the thirty-three have such a phrase. The rest do not: the
 * queries reaching them are for neighbouring tools, and writing "lucky number" into the lucky colour page
 * to catch them would be the kind of thing that costs a site its rankings rather than earning them.
 *
 * `searchedPhrase` records the one phrase the English copy must contain, with the impressions it drew in
 * the 8 October export, so the reason for a given wording is visible to whoever edits it next.
 */

export interface TakeawayFact {
  /** Two or three words. The same three roles on every tool, so the block can be scanned at a glance. */
  label: string;
  value: string;
}

export interface Takeaway {
  /** The answer itself, in two or three sentences. This is the part a search result or an assistant quotes. */
  lead: string;
  facts: TakeawayFact[];
}

export interface ToolTakeawayEntry {
  en: Takeaway;
  hi: Takeaway;
  /** The searched phrase the English copy must contain, or omitted where no real query fits the tool. */
  searchedPhrase?: string;
  /** Impressions that phrase drew in the 8 October 2026 Search Console export, for whoever edits this next. */
  impressions?: number;
}

export const TOOL_TAKEAWAYS: Record<string, ToolTakeawayEntry> = {
  'career-predictor': {
    searchedPhrase: 'career prediction by date of birth',
    impressions: 5261,
    en: {
      lead: 'Career prediction by date of birth reads the tenth house of your birth chart, its lord and the planets that aspect it, because that is the part of a Vedic chart that describes work. It names the fields that suit you, whether a job or your own business fits you better, and the periods when a change is likely to go well.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth. Time matters: the tenth house moves roughly every two hours.' },
        { label: 'You get back', value: 'Suited professions, a job against business reading, promotion windows and the planetary periods behind them.' },
        { label: 'Worth knowing', value: 'It describes direction and timing, not a job offer. Two people born minutes apart can read differently.' },
      ],
    },
    hi: {
      lead: 'जन्म तिथि से करियर भविष्यवाणी आपकी कुंडली के दसवें भाव, उसके स्वामी और उस पर दृष्टि डालने वाले ग्रहों को पढ़ती है, क्योंकि वैदिक कुंडली में कर्म और आजीविका इसी भाव से देखी जाती है। यह बताती है कि कौन से क्षेत्र आपके अनुकूल हैं, नौकरी ठीक रहेगी या अपना व्यवसाय, और बदलाव के लिए कौन सा समय अनुकूल है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान। समय ज़रूरी है: दसवां भाव लगभग हर दो घंटे में बदल जाता है।' },
        { label: 'आपको क्या मिलता है', value: 'अनुकूल पेशे, नौकरी बनाम व्यवसाय का विश्लेषण, उन्नति के समय और उनके पीछे की ग्रह दशाएं।' },
        { label: 'ध्यान रखें', value: 'यह दिशा और समय बताती है, नौकरी की गारंटी नहीं। कुछ मिनट के अंतर से जन्मे दो लोगों का पाठ अलग हो सकता है।' },
      ],
    },
  },

  'marriage-timing-predictor': {
    searchedPhrase: 'marriage timing calculator',
    impressions: 622,
    en: {
      lead: 'A marriage timing calculator looks at the seventh house of your chart, the planet Venus and the dasha periods you are passing through, and names the ages and windows in which marriage is most likely. Where it sees delay, it says which combination is causing it rather than leaving you to guess.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth. Without a birth time the seventh house cannot be placed.' },
        { label: 'You get back', value: 'Favourable age range, the specific windows inside it, reasons for delay, and the classical remedies for each.' },
        { label: 'Worth knowing', value: 'A window is when conditions support a marriage, not a date on which one happens.' },
      ],
    },
    hi: {
      lead: 'विवाह समय कैलकुलेटर आपकी कुंडली के सातवें भाव, शुक्र ग्रह और चल रही दशाओं को देखकर बताता है कि विवाह की सबसे अधिक संभावना किस आयु और किन अवधियों में है। यदि देरी के योग हैं, तो यह भी बताता है कि कौन सा ग्रह योग उसका कारण बन रहा है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान। जन्म समय के बिना सातवां भाव तय नहीं हो सकता।' },
        { label: 'आपको क्या मिलता है', value: 'अनुकूल आयु, उसके भीतर की विशेष अवधियां, देरी के कारण और उनके शास्त्रीय उपाय।' },
        { label: 'ध्यान रखें', value: 'अवधि का अर्थ है कि परिस्थितियां अनुकूल हैं, यह विवाह की निश्चित तारीख नहीं है।' },
      ],
    },
  },

  'lo-shu-grid': {
    searchedPhrase: 'lo shu grid',
    impressions: 72347,
    en: {
      lead: 'The lo shu grid arranges the digits of your date of birth into a three by three square. Which cells fill up, and which stay empty, is the whole reading: a repeated digit is a strength carried to excess, and a missing one is the quality you have to build deliberately rather than one you were handed.',
      facts: [
        { label: 'You give it', value: 'Your date of birth. No birth time is needed, because the grid is built from digits alone.' },
        { label: 'You get back', value: 'The filled square, your missing numbers, the mind, heart and action planes, and a remedy for each weak digit.' },
        { label: 'Common mix-up', value: 'A missing number is not a fault. It marks the area that asks for conscious effort.' },
      ],
    },
    hi: {
      lead: 'लो शु ग्रिड आपकी जन्म तिथि के अंकों को तीन गुणा तीन के वर्ग में रखता है। कौन से खाने भरते हैं और कौन से खाली रह जाते हैं, यही पूरा पाठ है: बार-बार आने वाला अंक अति तक पहुंची हुई शक्ति है, और अनुपस्थित अंक वह गुण है जिसे आपको स्वयं विकसित करना पड़ता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'केवल जन्म तिथि। जन्म समय की आवश्यकता नहीं, क्योंकि ग्रिड अंकों से ही बनता है।' },
        { label: 'आपको क्या मिलता है', value: 'भरा हुआ वर्ग, अनुपस्थित अंक, मन, हृदय और कर्म के तल, और हर कमज़ोर अंक का उपाय।' },
        { label: 'आम भ्रम', value: 'अनुपस्थित अंक दोष नहीं है। वह उस क्षेत्र को दर्शाता है जिस पर सचेत प्रयास चाहिए।' },
      ],
    },
  },

  mahadasha: {
    searchedPhrase: 'mahadasha calculator',
    impressions: 21241,
    en: {
      lead: 'Your mahadasha is the planetary period you are living through now, and it is fixed by the nakshatra the Moon occupied at your birth. That is why a mahadasha calculator asks for your date, time and place of birth: without them the Moon cannot be placed, and without the Moon there is no starting point.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth. The Moon changes nakshatra roughly once a day.' },
        { label: 'You get back', value: 'The full Vimshottari sequence, the dasha running now, its antardasha and the effects of each.' },
        { label: 'Worth knowing', value: 'The nine periods run from 6 years for the Sun to 20 for Venus, 120 years in all.' },
      ],
    },
    hi: {
      lead: 'महादशा वह ग्रह अवधि है जिससे आप इस समय गुज़र रहे हैं, और यह जन्म के समय चंद्रमा जिस नक्षत्र में था उससे तय होती है। इसीलिए महादशा कैलकुलेटर जन्म की तारीख, समय और स्थान मांगता है: इनके बिना चंद्रमा की स्थिति नहीं निकलती, और उसके बिना कोई प्रारंभ बिंदु नहीं होता।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान। चंद्रमा लगभग हर दिन नक्षत्र बदलता है।' },
        { label: 'आपको क्या मिलता है', value: 'पूरा विंशोत्तरी क्रम, वर्तमान महादशा, उसकी अंतर्दशा और हर अवधि का फल।' },
        { label: 'ध्यान रखें', value: 'नौ दशाएं सूर्य की 6 वर्ष से शुक्र की 20 वर्ष तक, कुल मिलाकर 120 वर्ष की होती हैं।' },
      ],
    },
  },

  lagna: {
    searchedPhrase: 'lagna calculator',
    impressions: 7519,
    en: {
      lead: 'Your lagna, or ascendant, is the zodiac sign that was rising on the eastern horizon at the moment you were born. It changes about every two hours, which is why a lagna calculator needs your birth time and place as well as the date, and why it is the one thing in a chart that an approximate time will get wrong.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth. An hour of error usually moves the rising sign.' },
        { label: 'You get back', value: 'The rising sign, its ruling planet, the exact degree, and what that placement means for you.' },
        { label: 'Common mix-up', value: 'The lagna is not your sun sign or your moon sign. All three are usually different.' },
      ],
    },
    hi: {
      lead: 'लग्न वह राशि है जो आपके जन्म के समय पूर्वी क्षितिज पर उदय हो रही थी। यह लगभग हर दो घंटे में बदलती है, इसीलिए लग्न कैलकुलेटर को तारीख के साथ जन्म का समय और स्थान भी चाहिए, और इसीलिए अनुमानित समय से सबसे पहले यही गलत निकलता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान। एक घंटे की भूल से प्रायः लग्न राशि बदल जाती है।' },
        { label: 'आपको क्या मिलता है', value: 'उदय होती राशि, उसका स्वामी ग्रह, सटीक अंश, और उस स्थिति का अर्थ।' },
        { label: 'आम भ्रम', value: 'लग्न आपकी सूर्य राशि या चंद्र राशि नहीं है। प्रायः तीनों अलग होती हैं।' },
      ],
    },
  },

  'moon-sign': {
    searchedPhrase: 'moon sign calculator',
    impressions: 25330,
    en: {
      lead: 'Your moon sign, the chandra rashi, is the sign the Moon stood in when you were born, and in Vedic astrology it carries the inner life: temperament, emotion and instinct. A moon sign calculator needs your birth time because the Moon moves through a sign in roughly two and a half days.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth. Near a sign change the time decides the answer.' },
        { label: 'You get back', value: 'Your rashi, its ruling planet, the temperament it describes and how it reads with others.' },
        { label: 'Common mix-up', value: 'Indian astrology works from this sign, not the sun sign that newspaper columns use.' },
      ],
    },
    hi: {
      lead: 'चंद्र राशि वह राशि है जिसमें आपके जन्म के समय चंद्रमा स्थित था, और वैदिक ज्योतिष में यही मन, भावना और स्वभाव को दर्शाती है। चंद्र राशि कैलकुलेटर को जन्म समय चाहिए क्योंकि चंद्रमा एक राशि में लगभग ढाई दिन ही रहता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान। राशि बदलने के समय उत्तर समय से ही तय होता है।' },
        { label: 'आपको क्या मिलता है', value: 'आपकी राशि, उसका स्वामी ग्रह, उससे बनने वाला स्वभाव और दूसरों के साथ मेल।' },
        { label: 'आम भ्रम', value: 'भारतीय ज्योतिष इसी राशि से चलता है, अख़बार वाली सूर्य राशि से नहीं।' },
      ],
    },
  },

  nakshatra: {
    searchedPhrase: 'nakshatra calculator',
    impressions: 13928,
    en: {
      lead: 'Your nakshatra is the lunar mansion the Moon occupied at your birth, one of twenty-seven, each divided into four padas. A nakshatra calculator needs the birth time as well as the date, because the Moon crosses a nakshatra in about a day and a pada in roughly six hours.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth. The pada in particular turns on the time.' },
        { label: 'You get back', value: 'Your nakshatra and pada, its ruling planet and deity, its symbol and the traits attached to it.' },
        { label: 'Worth knowing', value: 'This is also what fixes your dasha sequence and much of marriage matching.' },
      ],
    },
    hi: {
      lead: 'नक्षत्र वह चंद्र भवन है जिसमें जन्म के समय चंद्रमा स्थित था, कुल सत्ताईस में से एक, और हर नक्षत्र के चार पाद होते हैं। नक्षत्र कैलकुलेटर को तारीख के साथ जन्म समय भी चाहिए, क्योंकि चंद्रमा एक नक्षत्र लगभग एक दिन में और एक पाद लगभग छह घंटे में पार करता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान। पाद विशेष रूप से समय पर निर्भर करता है।' },
        { label: 'आपको क्या मिलता है', value: 'आपका नक्षत्र और पाद, उसका स्वामी ग्रह और देवता, प्रतीक और स्वभाव।' },
        { label: 'ध्यान रखें', value: 'दशा क्रम और विवाह मिलान का बड़ा हिस्सा भी इसी से तय होता है।' },
      ],
    },
  },

  'lucky-vehicle-number': {
    searchedPhrase: 'lucky vehicle number calculator',
    impressions: 3952,
    en: {
      lead: 'A lucky vehicle number calculator reduces the digits of a registration number to a single number and reads it against the number your date of birth gives you. What it is really checking is whether the two agree, because in numerology a number is favourable for a person rather than favourable in itself.',
      facts: [
        { label: 'You give it', value: 'Your date of birth and the registration number, letters included.' },
        { label: 'You get back', value: 'The number the plate reduces to, how it sits with yours, and what it suggests for travel and safety.' },
        { label: 'Common mix-up', value: 'There is no universally lucky plate. The same number reads differently for two owners.' },
      ],
    },
    hi: {
      lead: 'वाहन अंक कैलकुलेटर पंजीकरण संख्या के अंकों को जोड़कर एक अंक पर लाता है और उसे आपकी जन्म तिथि से मिलने वाले अंक के साथ मिलाता है। असल जांच यही है कि दोनों में मेल है या नहीं, क्योंकि अंक ज्योतिष में कोई अंक अपने आप में नहीं, किसी व्यक्ति के लिए शुभ होता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'अपनी जन्म तिथि और वाहन की पूरी पंजीकरण संख्या, अक्षरों सहित।' },
        { label: 'आपको क्या मिलता है', value: 'नंबर का मूलांक, आपके अंक से उसका मेल, और यात्रा तथा सुरक्षा के संकेत।' },
        { label: 'आम भ्रम', value: 'कोई नंबर सबके लिए शुभ नहीं होता। वही नंबर दो मालिकों के लिए अलग पढ़ा जाता है।' },
      ],
    },
  },

  'raj-yoga': {
    searchedPhrase: 'raj yoga calculator',
    impressions: 3009,
    en: {
      lead: 'A raj yoga is formed when the lords of a kendra and a trikona house come together in a chart, and the classical texts treat it as a mark of standing and prosperity. A raj yoga calculator finds those combinations in your chart, says how strong each one is, and whether anything in the chart weakens it.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth, because every house lord depends on the rising sign.' },
        { label: 'You get back', value: 'The raj yogas present, dhana and panch mahapurush yogas, and a strength reading for each.' },
        { label: 'Worth knowing', value: 'A yoga is a potential. Its dasha period is what brings it forward, which is a separate reading.' },
      ],
    },
    hi: {
      lead: 'राज योग तब बनता है जब कुंडली में केंद्र और त्रिकोण भावों के स्वामी आपस में संबंध बनाते हैं, और शास्त्र इसे प्रतिष्ठा और समृद्धि का योग मानते हैं। राज योग कैलकुलेटर आपकी कुंडली में ऐसे योग खोजता है, हर एक की शक्ति बताता है, और यह भी कि कोई स्थिति उसे कमज़ोर तो नहीं कर रही।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान, क्योंकि हर भाव का स्वामी लग्न पर निर्भर करता है।' },
        { label: 'आपको क्या मिलता है', value: 'कुंडली में उपस्थित राज योग, धन योग, पंच महापुरुष योग और हर एक की शक्ति।' },
        { label: 'ध्यान रखें', value: 'योग संभावना है। उसे फल तक दशा लाती है, जो अलग गणना है।' },
      ],
    },
  },

  'lucky-number': {
    searchedPhrase: 'lucky number by date of birth',
    impressions: 5429,
    en: {
      lead: 'Your lucky number by date of birth is built from two things: the mulank, which is the day you were born reduced to a single digit, and the bhagyank, which comes from the whole date. The first describes how you act, the second the direction your life tends to take, and most numerology readings use both.',
      facts: [
        { label: 'You give it', value: 'Your date of birth alone. No birth time is needed for a numerology reading.' },
        { label: 'You get back', value: 'Your personal number, the digits favourable on a given day, your days of the week, directions and colours.' },
        { label: 'Common mix-up', value: 'The mulank and the bhagyank are different numbers and are often confused for each other.' },
      ],
    },
    hi: {
      lead: 'जन्म तिथि से भाग्यशाली अंक दो चीज़ों से बनता है: मूलांक, जो जन्म के दिन को एक अंक में लाने से मिलता है, और भाग्यांक, जो पूरी तारीख से निकलता है। पहला बताता है कि आप कैसे काम करते हैं, दूसरा यह कि जीवन किस दिशा में जाता है, और अधिकांश पाठ दोनों का उपयोग करते हैं।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'केवल जन्म तिथि। अंक ज्योतिष के लिए जन्म समय आवश्यक नहीं है।' },
        { label: 'आपको क्या मिलता है', value: 'आपका मूलांक और भाग्यांक, दिन के अनुकूल अंक, शुभ वार, दिशाएं और रंग।' },
        { label: 'आम भ्रम', value: 'मूलांक और भाग्यांक अलग-अलग अंक हैं और प्रायः एक दूसरे से भ्रमित कर दिए जाते हैं।' },
      ],
    },
  },

  'wealth-money-predictor': {
    searchedPhrase: 'wealth prediction by date of birth',
    impressions: 1539,
    en: {
      lead: 'Wealth prediction by date of birth works from your numerology chart rather than a planetary one: the numbers your birth date produces are read for how money tends to arrive, how it tends to leave, and which years support building rather than spending.',
      facts: [
        { label: 'You give it', value: 'Your date of birth. The reading is numerological, so no birth time is required.' },
        { label: 'You get back', value: 'Your wealth number, the pattern it describes, the stronger years and what suits them.' },
        { label: 'Worth knowing', value: 'It reads tendency and timing. No numerological method names an amount, and any that claims to is guessing.' },
      ],
    },
    hi: {
      lead: 'जन्म तिथि से धन की भविष्यवाणी ग्रहों से नहीं, आपके अंक ज्योतिष चार्ट से की जाती है: जन्म तिथि से बनने वाले अंक बताते हैं कि धन किस तरह आता है, किस तरह जाता है, और कौन से वर्ष संचय के लिए अनुकूल हैं।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'केवल जन्म तिथि। गणना अंक ज्योतिष से होती है, इसलिए जन्म समय आवश्यक नहीं।' },
        { label: 'आपको क्या मिलता है', value: 'आपका धन अंक, उससे बनने वाली प्रवृत्ति, अनुकूल वर्ष और उनके लिए उपयुक्त कार्य।' },
        { label: 'ध्यान रखें', value: 'यह प्रवृत्ति और समय बताता है। कोई भी अंक पद्धति राशि नहीं बताती, और जो बताए वह अनुमान है।' },
      ],
    },
  },

  'pitra-dosha': {
    searchedPhrase: 'pitra dosha calculator',
    impressions: 2846,
    en: {
      lead: 'Pitra dosha is read when the Sun stands with Rahu or Ketu, or when Rahu is in the ninth house, the house of father and forebears. A pitra dosha calculator checks for those placements, says how strong the affliction is, and names the areas of life the classical texts connect it to.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth, since the ninth house depends on the rising sign.' },
        { label: 'You get back', value: 'Whether the dosha is present, its severity, the life areas affected, and the remedies including shradh guidance.' },
        { label: 'Worth knowing', value: 'The texts describe it as a debt to be settled, not a curse. The remedies are rites of remembrance.' },
      ],
    },
    hi: {
      lead: 'पितृ दोष तब देखा जाता है जब सूर्य राहु या केतु के साथ हो, या राहु नवम भाव में हो, जो पिता और पूर्वजों का भाव है। पितृ दोष कैलकुलेटर इन स्थितियों की जांच करता है, दोष की तीव्रता बताता है, और शास्त्रों में इससे जुड़े जीवन क्षेत्रों का उल्लेख करता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान, क्योंकि नवम भाव लग्न पर निर्भर करता है।' },
        { label: 'आपको क्या मिलता है', value: 'दोष है या नहीं, उसकी तीव्रता, प्रभावित जीवन क्षेत्र, और श्राद्ध सहित उपाय।' },
        { label: 'ध्यान रखें', value: 'शास्त्र इसे ऋण कहते हैं, शाप नहीं। उपाय स्मरण और तर्पण के कर्म हैं।' },
      ],
    },
  },

  manglik: {
    searchedPhrase: 'manglik check',
    impressions: 1074,
    en: {
      lead: 'A manglik check looks for Mars in the first, second, fourth, seventh, eighth or twelfth house, counted from the ascendant, the Moon and Venus. The tradition also lists conditions that cancel it, which is why many people told they are manglik are not, in practice, affected.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth. Mars changes house roughly every two hours.' },
        { label: 'You get back', value: 'Whether the dosha is present, its intensity, which cancellation rules apply, and remedies.' },
        { label: 'Common mix-up', value: 'Cancellation is part of the classical rule, not a loophole. A check that ignores it is incomplete.' },
      ],
    },
    hi: {
      lead: 'मंगलिक जांच यह देखती है कि लग्न, चंद्र और शुक्र से गिनने पर मंगल पहले, दूसरे, चौथे, सातवें, आठवें या बारहवें भाव में तो नहीं है। यही स्थिति मंगल दोष कहलाती है, और वही परंपरा इसे रद्द करने वाली अनेक स्थितियां भी बताती है, इसीलिए मंगलिक कहे गए बहुत से लोग वास्तव में प्रभावित नहीं होते।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान। मंगल लगभग हर दो घंटे में भाव बदलता है।' },
        { label: 'आपको क्या मिलता है', value: 'दोष है या नहीं, उसकी तीव्रता, कौन से रद्द करने वाले नियम लागू हैं, और उपाय।' },
        { label: 'आम भ्रम', value: 'दोष भंग शास्त्र का ही हिस्सा है, कोई छूट नहीं। उसे छोड़ने वाली जांच अधूरी है।' },
      ],
    },
  },

  'lucky-mobile-number': {
    searchedPhrase: 'lucky mobile number',
    impressions: 5282,
    en: {
      lead: 'A lucky mobile number is judged by reducing all ten digits to a single number and reading it against the number your birth date gives you. The question is whether the two sit well together, so the same number can suit one person and work against another.',
      facts: [
        { label: 'You give it', value: 'Your date of birth and the mobile number you want checked.' },
        { label: 'You get back', value: 'The number your mobile reduces to, how it matches yours, its fit for business use, and whether a change is worth it.' },
        { label: 'Common mix-up', value: 'Numerology reads the whole number, not only the last digit people usually quote.' },
      ],
    },
    hi: {
      lead: 'मोबाइल नंबर का शुभ होना इस तरह देखा जाता है कि उसके सभी दस अंकों को जोड़कर एक अंक पर लाया जाए और उसे आपकी जन्म तिथि के अंक से मिलाया जाए। प्रश्न यही है कि दोनों में मेल है या नहीं, इसलिए एक ही नंबर किसी के लिए अनुकूल और किसी के लिए प्रतिकूल हो सकता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'अपनी जन्म तिथि और जिस मोबाइल नंबर की जांच करनी है वह।' },
        { label: 'आपको क्या मिलता है', value: 'नंबर का मूलांक, आपके अंक से मेल, व्यापार के लिए उपयुक्तता, और नंबर बदलने की सलाह।' },
        { label: 'आम भ्रम', value: 'अंक ज्योतिष पूरे नंबर को देखता है, केवल अंतिम अंक को नहीं।' },
      ],
    },
  },

  'chaldean-numerology': {
    searchedPhrase: 'chaldean numerology calculator',
    impressions: 2420,
    en: {
      lead: 'Chaldean numerology gives each letter a value from one to eight, assigned by the sound of the letter rather than its place in the alphabet, and it never uses nine. A chaldean numerology calculator totals your name by those values and returns both the single digit and the compound number behind it.',
      facts: [
        { label: 'You give it', value: 'Your name as you actually use it, spelled the way you write it.' },
        { label: 'You get back', value: 'The value of each letter, your compound number, the single digit it reduces to, and the reading for both.' },
        { label: 'Common mix-up', value: 'This is not the Pythagorean system. The letter values differ, so the two give different numbers.' },
      ],
    },
    hi: {
      lead: 'कैल्डियन अंक ज्योतिष हर अक्षर को एक से आठ तक का मान देता है, जो वर्णमाला के क्रम से नहीं बल्कि अक्षर की ध्वनि से तय होता है, और इसमें नौ का प्रयोग कभी नहीं होता। यह कैलकुलेटर आपके नाम का योग इन्हीं मानों से करता है और एकल अंक तथा उसके पीछे की संयुक्त संख्या दोनों देता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'अपना नाम वैसे ही जैसे आप उसे लिखते और प्रयोग करते हैं।' },
        { label: 'आपको क्या मिलता है', value: 'हर अक्षर का मान, संयुक्त संख्या, उससे बनने वाला एकल अंक, और दोनों का अर्थ।' },
        { label: 'आम भ्रम', value: 'यह पाइथागोरियन पद्धति नहीं है। अक्षरों के मान अलग हैं, इसलिए उत्तर भी अलग आता है।' },
      ],
    },
  },

  'love-compatibility-numerology': {
    en: {
      lead: 'Numerological compatibility compares two people by the numbers their birth dates and names produce, and reads how those numbers behave together. A high score describes an easy fit; a low one describes where two temperaments pull in different directions, which is useful in a different way.',
      facts: [
        { label: 'You give it', value: 'Both dates of birth, and both names if you want the name numbers included.' },
        { label: 'You get back', value: 'Each life path and name number, a match score, and what the pairing tends to be like day to day.' },
        { label: 'Worth knowing', value: 'A low score is not a verdict. It names the friction rather than deciding the outcome.' },
      ],
    },
    hi: {
      lead: 'अंक ज्योतिष में अनुकूलता दो लोगों की जन्म तिथि और नाम से बनने वाले अंकों की तुलना करके देखी जाती है। अधिक अंक सहज मेल बताते हैं, और कम अंक यह बताते हैं कि दो स्वभाव किन बातों में अलग दिशा में खिंचते हैं, जो अपने तरीके से उपयोगी जानकारी है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'दोनों की जन्म तिथि, और नाम अंक चाहिए तो दोनों के नाम भी।' },
        { label: 'आपको क्या मिलता है', value: 'दोनों के मूलांक और नाम अंक, मेल का स्कोर, और रोज़मर्रा में संबंध का स्वरूप।' },
        { label: 'ध्यान रखें', value: 'कम स्कोर निर्णय नहीं है। वह केवल बताता है कि टकराव कहां हो सकता है।' },
      ],
    },
  },

  'gemstone-recommender': {
    searchedPhrase: 'gemstone calculator',
    impressions: 1000,
    en: {
      lead: 'A gemstone calculator does not pick a stone you like the look of. It finds which planet in your chart needs strengthening, and recommends the stone that classical astrology assigns to that planet, together with the weight, metal and day the tradition attaches to wearing it.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth, because the recommendation follows your rising sign.' },
        { label: 'You get back', value: 'The stone, the planet behind it, the weight in ratti, the metal, the mantra and the day to begin.' },
        { label: 'Worth knowing', value: 'The stone for a benefic in your chart may be the wrong stone for someone else entirely.' },
      ],
    },
    hi: {
      lead: 'रत्न कैलकुलेटर पसंद के आधार पर पत्थर नहीं चुनता। यह देखता है कि आपकी कुंडली में किस ग्रह को बल चाहिए, और शास्त्र उस ग्रह के लिए जो रत्न बताते हैं वही सुझाता है, साथ में वज़न, धातु और धारण करने का दिन भी।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान, क्योंकि सुझाव लग्न के अनुसार बदलता है।' },
        { label: 'आपको क्या मिलता है', value: 'रत्न, उसका ग्रह, रत्ती में वज़न, धातु, मंत्र और धारण करने का दिन।' },
        { label: 'ध्यान रखें', value: 'आपकी कुंडली के शुभ ग्रह का रत्न किसी और के लिए प्रतिकूल हो सकता है।' },
      ],
    },
  },

  'business-name': {
    searchedPhrase: 'lucky business name by date of birth',
    impressions: 800,
    en: {
      lead: 'Checking a lucky business name by date of birth means reducing the name to its numerological value and reading it against the owner, because in this system a name works for the person running the business rather than on its own. Where the two disagree, the tool suggests spellings that bring them closer.',
      facts: [
        { label: 'You give it', value: 'The company or brand name as it will be registered, and the owner date of birth.' },
        { label: 'You get back', value: 'The name number, how it sits with the owner, a score, and alternative spellings that score better.' },
        { label: 'Worth knowing', value: 'A single letter changes the total, which is why so many firms alter one in the spelling.' },
      ],
    },
    hi: {
      lead: 'जन्म तिथि से व्यापार नाम की जांच का अर्थ है नाम को उसके अंक मान तक लाना और उसे मालिक के अंक से मिलाना, क्योंकि इस पद्धति में नाम अपने आप नहीं, चलाने वाले व्यक्ति के लिए काम करता है। मेल न होने पर यह ऐसी वर्तनी सुझाता है जो दोनों को पास लाए।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'कंपनी या ब्रांड का नाम जैसा पंजीकृत होगा, और मालिक की जन्म तिथि।' },
        { label: 'आपको क्या मिलता है', value: 'नाम का अंक, मालिक से उसका मेल, स्कोर, और बेहतर अंक वाली वैकल्पिक वर्तनी।' },
        { label: 'ध्यान रखें', value: 'एक अक्षर से पूरा योग बदल जाता है, इसीलिए कई कंपनियां वर्तनी में एक अक्षर बदलती हैं।' },
      ],
    },
  },

  'lucky-color': {
    en: {
      lead: 'Your auspicious colours come from the planet that rules your numerology number, since each planet carries a colour in the classical system. The result is a small set of shades worth favouring in what you wear, what you paint and what you brand, and one or two worth using sparingly.',
      facts: [
        { label: 'You give it', value: 'Your date of birth and full name. The reading is numerological, so no birth time is needed.' },
        { label: 'You get back', value: 'Colours that suit you, the ruling planet behind each, and where they help most: clothing, home or branding.' },
        { label: 'Worth knowing', value: 'A colour to use sparingly is not forbidden. It simply does not support you the way the others do.' },
      ],
    },
    hi: {
      lead: 'आपके शुभ रंग उस ग्रह से आते हैं जो आपके अंक का स्वामी है, क्योंकि शास्त्रीय पद्धति में हर ग्रह का अपना रंग है। परिणाम कुछ ऐसे रंग होते हैं जिन्हें वस्त्र, घर और ब्रांड में अपनाना चाहिए, और एक दो ऐसे जिनका प्रयोग कम रखना बेहतर है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म तिथि और पूरा नाम। गणना अंक ज्योतिष से होती है, जन्म समय आवश्यक नहीं।' },
        { label: 'आपको क्या मिलता है', value: 'आपके अनुकूल रंग, हर रंग का स्वामी ग्रह, और कहां सबसे उपयोगी हैं: वस्त्र, घर या ब्रांड।' },
        { label: 'ध्यान रखें', value: 'कम प्रयोग वाला रंग वर्जित नहीं है। वह बस उतना सहायक नहीं होता जितने बाकी।' },
      ],
    },
  },

  'yoga-calculator': {
    searchedPhrase: 'yoga calculator',
    impressions: 4186,
    en: {
      lead: 'A yoga in a kundli is a specific combination of planets that the classical texts single out and name, and a chart usually contains several. A yoga calculator finds the ones present in yours, from Gaja Kesari and the panch mahapurush group to neecha bhanga raja yoga, and reads the strength of each.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth, because most yogas depend on which houses the planets fall in.' },
        { label: 'You get back', value: 'Every recognised yoga in your chart, what each one means, and how strongly it is formed.' },
        { label: 'Common mix-up', value: 'Raj yoga is one family among many. A chart can carry several, and not all of them are favourable.' },
      ],
    },
    hi: {
      lead: 'कुंडली में योग ग्रहों का वह विशेष संयोग है जिसे शास्त्र अलग से नाम देते हैं, और प्रायः एक कुंडली में कई योग होते हैं। योग कैलकुलेटर आपकी कुंडली में उपस्थित योग खोजता है, गज केसरी और पंच महापुरुष से लेकर नीच भंग राज योग तक, और हर एक की शक्ति बताता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान, क्योंकि अधिकांश योग भाव स्थिति पर निर्भर हैं।' },
        { label: 'आपको क्या मिलता है', value: 'कुंडली के सभी मान्य योग, हर एक का अर्थ, और वह कितनी मज़बूती से बना है।' },
        { label: 'आम भ्रम', value: 'राज योग अनेक में से एक वर्ग है। एक कुंडली में कई योग हो सकते हैं, और सभी शुभ नहीं होते।' },
      ],
    },
  },

  'muhurat-finder': {
    en: {
      lead: 'A shubh muhurat is a window in which the panchang elements of a day, its tithi, nakshatra and yoga, line up in favour of what you intend to do. This finder works out those windows for a specific purpose, because the time that suits a marriage is not the time that suits buying a vehicle.',
      facts: [
        { label: 'You give it', value: 'What the occasion is, the date range you are considering, and the place.' },
        { label: 'You get back', value: 'The favourable windows inside that range, with the tithi, nakshatra and yoga that make each one favourable.' },
        { label: 'Worth knowing', value: 'Muhurat is reckoned by sunrise, not midnight, so a window can sit either side of a calendar date.' },
      ],
    },
    hi: {
      lead: 'शुभ मुहूर्त वह अवधि है जिसमें दिन के पंचांग अंग, अर्थात तिथि, नक्षत्र और योग, आपके कार्य के अनुकूल बैठते हैं। यह कैलकुलेटर किसी विशेष कार्य के लिए वे अवधियां निकालता है, क्योंकि विवाह के लिए उपयुक्त समय वाहन खरीदने के लिए उपयुक्त नहीं होता।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'कार्य कौन सा है, कौन सी तारीखों के बीच देखना है, और स्थान।' },
        { label: 'आपको क्या मिलता है', value: 'उस अवधि के शुभ समय, और हर समय के साथ वह तिथि, नक्षत्र और योग जो उसे शुभ बनाते हैं।' },
        { label: 'ध्यान रखें', value: 'मुहूर्त सूर्योदय से गिना जाता है, मध्यरात्रि से नहीं, इसलिए अवधि तारीख के दोनों ओर पड़ सकती है।' },
      ],
    },
  },

  'child-name': {
    searchedPhrase: 'numerology baby names with date of birth',
    impressions: 962,
    en: {
      lead: 'Choosing numerology baby names with date of birth means comparing the number of a name with the numbers of both parents, and keeping the names that sit well with each. The tool suggests names and shows the reason for every point.',
      facts: [
        { label: 'You give it', value: 'The birth dates of both parents, and if you like a first letter and the qualities you hope for.' },
        { label: 'You get back', value: 'Name suggestions with their number, a rating out of 5 and the meaning of each.' },
        { label: 'Worth knowing', value: 'Many traditions also fix the first syllable from the birth nakshatra, which is a separate question.' },
      ],
    },
    hi: {
      lead: 'अंक ज्योतिष से शिशु का नाम चुनने का अर्थ है नाम के अंक की तुलना माता और पिता दोनों के अंकों से करना, और वे नाम चुनना जो दोनों से मेल खाएं। यह टूल नाम सुझाता है और हर अंक का कारण भी दिखाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'माता और पिता की जन्म तिथियां, और चाहें तो पहला अक्षर और मनचाहे गुण।' },
        { label: 'आपको क्या मिलता है', value: 'नाम सुझाव, उनका अंक, 5 में से मेल और हर नाम का अर्थ।' },
        { label: 'ध्यान रखें', value: 'कई परंपराओं में पहला अक्षर जन्म नक्षत्र से तय होता है, जो अलग प्रश्न है।' },
      ],
    },
  },

  'lucky-bank-account-number': {
    searchedPhrase: 'lucky bank account number',
    impressions: 1200,
    en: {
      lead: 'A lucky bank account number is judged the same way as any other number in numerology: reduce its digits to one, then read that against the number your birth date gives you. Banks will usually let you choose from a few available numbers, which is the only point at which the question is worth asking.',
      facts: [
        { label: 'You give it', value: 'Your date of birth and the account number you want checked.' },
        { label: 'You get back', value: 'The number the account reduces to, how it sits with yours, and what it suggests for saving against spending.' },
        { label: 'Worth knowing', value: 'Numbers you cannot change are not worth worrying over. This is for the ones you can.' },
      ],
    },
    hi: {
      lead: 'बैंक खाता संख्या की जांच अंक ज्योतिष में बाकी संख्याओं की तरह ही होती है: उसके अंकों को जोड़कर एक अंक पर लाइए, फिर उसे जन्म तिथि के अंक से मिलाइए। बैंक प्रायः कुछ उपलब्ध नंबरों में से चुनने देते हैं, और यही वह क्षण है जब यह प्रश्न काम का होता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'अपनी जन्म तिथि और जिस खाता संख्या की जांच करनी है वह।' },
        { label: 'आपको क्या मिलता है', value: 'खाते का मूलांक, आपके अंक से मेल, और बचत तथा व्यय के संबंध में संकेत।' },
        { label: 'ध्यान रखें', value: 'जो नंबर बदला नहीं जा सकता उस पर चिंता व्यर्थ है। यह उनके लिए है जो चुने जा सकते हैं।' },
      ],
    },
  },

  kundli: {
    en: {
      lead: 'A janam kundli is the map of the sky at the moment and place you were born: every planet in its sign and house, drawn as a chart. Everything else in Vedic astrology, the dashas, the yogas, the doshas and the matching, is read off this one diagram, which is why it is made first.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth. All three, because the chart turns on the exact moment.' },
        { label: 'You get back', value: 'The full birth chart with planetary positions, dasha periods, yogas and doshas, downloadable as a PDF.' },
        { label: 'Worth knowing', value: 'It is cast on the Lahiri ayanamsa, the standard the Indian government calendar uses.' },
      ],
    },
    hi: {
      lead: 'जन्म कुंडली उस क्षण और स्थान के आकाश का नक्शा है जहां आपका जन्म हुआ: हर ग्रह अपनी राशि और भाव में, चार्ट के रूप में। वैदिक ज्योतिष का शेष सब कुछ, दशा, योग, दोष और मिलान, इसी एक चित्र से पढ़ा जाता है, इसीलिए यह सबसे पहले बनाई जाती है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान। तीनों, क्योंकि कुंडली सटीक क्षण पर टिकी है।' },
        { label: 'आपको क्या मिलता है', value: 'पूरी जन्म कुंडली, ग्रह स्थिति, दशा, योग और दोष, पीडीएफ में डाउनलोड सहित।' },
        { label: 'ध्यान रखें', value: 'गणना लाहिरी अयनांश पर है, वही मानक जो भारत सरकार का पंचांग अपनाता है।' },
      ],
    },
  },

  'marriage-matching': {
    en: {
      lead: 'Kundli matching scores two charts against each other on eight koota, giving a total out of thirty-six, and then checks separately for mangal dosha and nadi dosha. The score is a starting point for a conversation, not a verdict, and the two dosha checks matter more than a point or two in the total.',
      facts: [
        { label: 'You give it', value: 'Both dates, times and places of birth. If a birth time is not known, the first sound of each name.' },
        { label: 'You get back', value: 'The guna score out of thirty-six broken down by koota, with manglik and nadi dosha checked separately.' },
        { label: 'Common mix-up', value: 'Eighteen out of thirty-six is the usual threshold, and a high score with an unresolved dosha is not a pass.' },
      ],
    },
    hi: {
      lead: 'कुंडली मिलान दो कुंडलियों को आठ कूटों पर मिलाकर छत्तीस में से अंक देता है, और उसके अलग से मंगल दोष तथा नाड़ी दोष की जांच करता है। यह अंक बातचीत की शुरुआत है, निर्णय नहीं, और दोनों दोषों की जांच कुल अंक में एक दो गुण से अधिक महत्व रखती है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'दोनों की जन्म तारीख, समय और स्थान। समय न पता हो तो दोनों नामों का पहला अक्षर।' },
        { label: 'आपको क्या मिलता है', value: 'छत्तीस में से गुण, कूट के अनुसार विभाजन, और अलग से मंगल तथा नाड़ी दोष की जांच।' },
        { label: 'आम भ्रम', value: 'छत्तीस में से अठारह सामान्य सीमा है, और दोष रहते अधिक अंक भी स्वीकृति नहीं है।' },
      ],
    },
  },

  'life-path-number': {
    en: {
      lead: 'Your life path number comes from your whole date of birth and describes the direction your life tends to take. In India it is also called the bhagyank. The mulank, from the day alone, describes how you act. This page works out both, and needs only your date of birth.',
      facts: [
        { label: 'You give it', value: 'Your date of birth. No birth time, no place, no name.' },
        { label: 'You get back', value: 'Your life path number and your mulank, and for the life path the temperament, work and relationships it describes.' },
        { label: 'Common mix-up', value: 'The mulank comes from the day alone. The bhagyank, from the whole date, is a different number.' },
      ],
    },
    hi: {
      lead: 'मूलांक जन्म के दिन से बनता है और बताता है कि आप कैसे काम करते हैं। भाग्यांक, यानी जीवन पथ अंक, पूरी जन्म तिथि से बनता है और जीवन की दिशा बताता है। यह पेज दोनों निकालता है, और इसके लिए केवल जन्म तिथि चाहिए।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'केवल जन्म तिथि। न समय, न स्थान, न नाम।' },
        { label: 'आपको क्या मिलता है', value: 'आपका मूलांक और भाग्यांक, और भाग्यांक से जुड़ा स्वभाव, कार्य और संबंध।' },
        { label: 'आम भ्रम', value: 'मूलांक केवल दिन से बनता है। पूरी तारीख से बनने वाला भाग्यांक अलग अंक है।' },
      ],
    },
  },

  'destiny-number': {
    en: {
      lead: 'Your Destiny Number (also called the Expression Number) is calculated from every letter of your full birth name using the Pythagorean 1 to 9 chart, keeping Master Numbers 11, 22, and 33. It reveals your natural talents, expression style, core life goals, and suitable career directions.',
      facts: [
        { label: 'You give it', value: 'Your full legal name given at birth (first, middle, and last in English letters A to Z).' },
        { label: 'You get back', value: 'Your Pythagorean Destiny Number, letter-by-letter breakdown, talents, challenges, traditional and modern careers.' },
        { label: 'Common mix-up', value: 'Bhagyank uses your Date of Birth (see Life Path Number). Destiny Number uses your full birth name.' },
      ],
    },
    hi: {
      lead: 'आपका डेस्टिनी नंबर (एक्सप्रेशन नंबर) आपके पूरे जन्म नाम के प्रत्येक अक्षर को पाइथागोरियन 1 से 9 चार्ट से जोड़कर और मास्टर अंक (11, 22, 33) सुरक्षित रखकर निकाला जाता है। यह आपकी प्राकृतिक प्रतिभाएँ, अभिव्यक्ति शैली, जीवन लक्ष्य और उपयुक्त करियर दिशा दर्शाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म के समय दिया गया आपका पूरा नाम (प्रथम, मध्य और अंतिम नाम, अंग्रेजी अक्षर A से Z में)।' },
        { label: 'आपको क्या मिलता है', value: 'आपका पाइथागोरियन डेस्टिनी नंबर, अक्षर-दर-अक्षर गणना, प्रतिभाएँ, चुनौतियाँ, पारंपरिक और आधुनिक करियर।' },
        { label: 'आम भ्रम', value: 'भाग्यांक पूरी जन्म तिथि से निकलता है (Life Path देखें), जबकि यहाँ डेस्टिनी नंबर आपके पूरे जन्म नाम से बनता है।' },
      ],
    },
  },

  'house-number': {
    en: {
      lead: 'A house or flat number is reduced to a single digit and read against the people living there, so the question is never whether a number is good but whether it suits this household. Where it does not, Vastu offers remedies that work on the entrance and the energy of the rooms rather than on the number itself.',
      facts: [
        { label: 'You give it', value: 'The house or flat number, including any letter, and your date of birth.' },
        { label: 'You get back', value: 'The number the address reduces to, how it sits with yours, and the Vastu remedies for the gaps.' },
        { label: 'Worth knowing', value: 'You cannot change a flat number, and you are not meant to. The remedies are the point.' },
      ],
    },
    hi: {
      lead: 'मकान या फ्लैट संख्या को एक अंक पर लाकर वहां रहने वालों के अंक से मिलाया जाता है, इसलिए प्रश्न यह नहीं कि कोई संख्या अच्छी है या नहीं, बल्कि यह कि वह इस परिवार के अनुकूल है या नहीं। मेल न हो तो वास्तु प्रवेश द्वार और कक्षों की ऊर्जा पर उपाय बताता है, संख्या पर नहीं।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'मकान या फ्लैट संख्या, अक्षर सहित, और अपनी जन्म तिथि।' },
        { label: 'आपको क्या मिलता है', value: 'पते का मूलांक, आपके अंक से मेल, और कमी के लिए वास्तु उपाय।' },
        { label: 'ध्यान रखें', value: 'फ्लैट संख्या बदली नहीं जा सकती, और बदलनी भी नहीं है। उपाय ही उद्देश्य हैं।' },
      ],
    },
  },

  'bhagyodaya-year': {
    en: {
      lead: 'Bhagyodaya is the year numerology marks as the one from which your fortune tends to rise, worked out from your date of birth along with the pinnacles and challenges that divide a life into phases. It names a year, and more usefully it names which phase of your life you are standing in now.',
      facts: [
        { label: 'You give it', value: 'Your date of birth. The whole calculation is numerological.' },
        { label: 'You get back', value: 'Your bhagyodaya year, the life pinnacles and challenges around it, and where you currently sit.' },
        { label: 'Worth knowing', value: 'It describes a turn in direction, not a sum of money arriving on a date.' },
      ],
    },
    hi: {
      lead: 'भाग्योदय वह वर्ष है जिसे अंक ज्योतिष भाग्य के उदय का वर्ष मानता है, जो जन्म तिथि के साथ जीवन को चरणों में बांटने वाले शिखरों और चुनौतियों से निकाला जाता है। यह एक वर्ष बताता है, और उससे अधिक उपयोगी यह कि आप इस समय किस चरण में खड़े हैं।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'केवल जन्म तिथि। पूरी गणना अंक ज्योतिष से होती है।' },
        { label: 'आपको क्या मिलता है', value: 'आपका भाग्योदय वर्ष, आसपास के जीवन शिखर और चुनौतियां, और वर्तमान स्थिति।' },
        { label: 'ध्यान रखें', value: 'यह दिशा के मोड़ को दर्शाता है, किसी तारीख पर धन आने को नहीं।' },
      ],
    },
  },

  'name-correction': {
    en: {
      lead: 'Name correction compares the numerological value of your name with the number your date of birth gives you, and where the two pull against each other it suggests a spelling that brings them closer. The change is usually one letter, because one letter is enough to move the total.',
      facts: [
        { label: 'You give it', value: 'Your name as you write it now, and your date of birth.' },
        { label: 'You get back', value: 'Your current name number, how it sits with your birth number, and spellings that agree with it better.' },
        { label: 'Worth knowing', value: 'A suggestion is a spelling, not a new name. Most people change one letter or add one.' },
      ],
    },
    hi: {
      lead: 'नाम सुधार आपके नाम के अंक मान की तुलना जन्म तिथि से मिलने वाले अंक से करता है, और जहां दोनों में खिंचाव हो वहां ऐसी वर्तनी सुझाता है जो उन्हें पास लाए। बदलाव प्रायः एक अक्षर का होता है, क्योंकि एक अक्षर ही पूरा योग बदलने के लिए पर्याप्त है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'अपना नाम जैसा आप अभी लिखते हैं, और जन्म तिथि।' },
        { label: 'आपको क्या मिलता है', value: 'वर्तमान नाम अंक, जन्म अंक से उसका मेल, और बेहतर मेल वाली वर्तनी।' },
        { label: 'ध्यान रखें', value: 'सुझाव वर्तनी का है, नया नाम नहीं। अधिकतर लोग एक अक्षर बदलते या जोड़ते हैं।' },
      ],
    },
  },

  'kalsarp-dosha': {
    en: {
      lead: 'Kaal sarp dosha is read when every planet in a chart falls on one side of the axis between Rahu and Ketu. There are twelve named variants depending on where that axis sits, and which one you have decides what the classical texts say about it, so the type matters more than the fact of it.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth, because the Rahu and Ketu axis moves with the houses.' },
        { label: 'You get back', value: 'Whether it is present, which of the twelve types, how severe, the areas affected and the remedies.' },
        { label: 'Common mix-up', value: 'A partial formation, with one planet outside the axis, is not the full dosha and is often reported as though it were.' },
      ],
    },
    hi: {
      lead: 'काल सर्प दोष तब देखा जाता है जब कुंडली के सभी ग्रह राहु और केतु की धुरी के एक ही ओर पड़ जाएं। उस धुरी की स्थिति के अनुसार इसके बारह प्रकार हैं, और शास्त्र क्या कहते हैं यह प्रकार से तय होता है, इसलिए प्रकार होने से अधिक महत्वपूर्ण है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान, क्योंकि राहु केतु की धुरी भावों के साथ बदलती है।' },
        { label: 'आपको क्या मिलता है', value: 'दोष है या नहीं, बारह में से कौन सा प्रकार, तीव्रता, प्रभावित क्षेत्र और उपाय।' },
        { label: 'आम भ्रम', value: 'एक ग्रह धुरी से बाहर हो तो पूर्ण दोष नहीं बनता, फिर भी उसे प्रायः पूर्ण बता दिया जाता है।' },
      ],
    },
  },

  'room-advisor': {
    en: {
      lead: 'Vastu assigns each direction an element, and each room works best in the directions whose element suits what the room is for: a kitchen with fire in the south east, a bedroom with earth in the south west. This advisor gives that reading room by room, with what to do where the layout is already fixed.',
      facts: [
        { label: 'You give it', value: 'Which room you are asking about and the direction it faces.' },
        { label: 'You get back', value: 'Where the room ideally sits, how to place the furniture inside it, and the colours that support its element.' },
        { label: 'Worth knowing', value: 'Few homes can move a room. Most of the benefit is in placement and colour, which anyone can change.' },
      ],
    },
    hi: {
      lead: 'वास्तु हर दिशा को एक तत्व देता है, और हर कक्ष उन्हीं दिशाओं में सबसे अच्छा रहता है जिनका तत्व उसके काम से मेल खाए: रसोई अग्नि के साथ आग्नेय में, शयनकक्ष पृथ्वी के साथ नैऋत्य में। यह सलाहकार कक्ष दर कक्ष यही बताता है, और यह भी कि बना हुआ नक्शा न बदले तो क्या करें।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'कौन सा कक्ष पूछ रहे हैं और वह किस दिशा में है।' },
        { label: 'आपको क्या मिलता है', value: 'कक्ष की आदर्श दिशा, भीतर फर्नीचर की स्थिति, और उसके तत्व के अनुकूल रंग।' },
        { label: 'ध्यान रखें', value: 'कक्ष हटाना प्रायः संभव नहीं होता। अधिकांश लाभ स्थिति और रंग से मिलता है, जो कोई भी बदल सकता है।' },
      ],
    },
  },

  'sade-sati': {
    en: {
      lead: 'Sade sati is the seven and a half years during which Saturn transits the sign before your moon sign, your moon sign itself, and the sign after it. It runs in three phases of about two and a half years each, and which phase you are in matters more than the fact that it has started.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth, so your moon sign can be fixed first.' },
        { label: 'You get back', value: 'Whether it is running, which phase, the start and end dates, the effects of that phase and the remedies.' },
        { label: 'Common mix-up', value: 'It is reckoned from the moon sign, not the sun sign, which is why some people are told the wrong dates.' },
      ],
    },
    hi: {
      lead: 'साढ़े साती वे साढ़े सात वर्ष हैं जिनमें शनि आपकी चंद्र राशि से पहले वाली राशि, चंद्र राशि, और उसके बाद वाली राशि से गुज़रता है। यह लगभग ढाई ढाई वर्ष के तीन चरणों में चलती है, और आप किस चरण में हैं यह शुरू होने के तथ्य से अधिक महत्व रखता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म की तारीख, समय और स्थान, ताकि पहले चंद्र राशि तय हो सके।' },
        { label: 'आपको क्या मिलता है', value: 'चल रही है या नहीं, कौन सा चरण, आरंभ और समाप्ति तिथि, उस चरण का फल और उपाय।' },
        { label: 'आम भ्रम', value: 'यह चंद्र राशि से गिनी जाती है, सूर्य राशि से नहीं, इसीलिए कई लोगों को गलत तिथियां बताई जाती हैं।' },
      ],
    },
  },
  'government-job': {
    en: {
      lead: 'This calculator reads the Sun, Saturn, Jupiter, Mars, the 10th house of office, and the 6th house of competitive exams from your sidereal chart. It indicates how strongly public service appears, ranks nine government service tracks, and lists favorable exam timing windows across the next ten years.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth, plus an optional target service track.' },
        { label: 'You get back', value: 'Strong, some or few signs, ranked service tracks, and upcoming 10-year exam timing windows.' },
        { label: 'Common mix-up', value: 'A chart shows supportive periods and inclinations, not guaranteed selection. Preparation and eligibility still decide.' },
      ],
    },
    hi: {
      lead: 'यह कैलकुलेटर आपकी कुंडली में सूर्य, शनि, गुरु, मंगल, दशम भाव और प्रतियोगी परीक्षाओं के छठे भाव का विश्लेषण करता है। यह सरकारी सेवा के संकेतों की शक्ति, नौ प्रमुख विभागों की उपयुक्तता और आगामी दस वर्षों की अनुकूल परीक्षा अवधियाँ दिखाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म तिथि, समय और स्थान, साथ में वैकल्पिक लक्षित परीक्षा क्षेत्र।' },
        { label: 'आपको क्या मिलता है', value: 'मजबूत, मध्यम या सीमित संकेत, विभाग रैंकिंग और आगामी 10-वर्षीय परीक्षा समय।' },
        { label: 'आम भ्रम', value: 'कुंडली केवल अनुकूल समय और रुझान बताती है; चयन आपकी तैयारी और पात्रता पर निर्भर करता है।' },
      ],
    },
  },
  'antardasha-pratyantar-dates': {
    en: {
      lead: 'Antardasha and Pratyantar are the second and third layers inside a Vimshottari Mahadasha, narrowing a multi-year planetary chapter down to months and days. This calculator computes exact start and end dates for all three levels on any chosen date, plus your next twelve planetary shifts.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth, plus an optional lookup date (defaults to today).' },
        { label: 'You get back', value: 'Running Mahadasha, Antardasha and Pratyantar, all nine sub-period rows, and twelve upcoming transitions.' },
        { label: 'Common mix-up', value: 'Uses 365.25 days per year; other programs can differ by a few days, and birth-time errors shift dates further.' },
      ],
    },
    hi: {
      lead: 'अंतर्दशा और प्रत्यंतर दशा विंशोत्तरी महादशा के दूसरे और तीसरे स्तर हैं, जो वर्षों के बड़े चक्र को महीनों और दिनों तक सूक्ष्म बनाते हैं। यह कैलकुलेटर किसी भी चुनी गई तिथि पर तीनों स्तरों की सटीक तिथियाँ और अगले बारह परिवर्तन दिखाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म तिथि, समय और स्थान, साथ में वैकल्पिक तिथि (डिफ़ॉल्ट: आज)।' },
        { label: 'आपको क्या मिलता है', value: 'सक्रिय महादशा, अंतर्दशा व प्रत्यंतर, सभी नौ उप-अवधियाँ और अगले 12 परिवर्तन।' },
        { label: 'आम भ्रम', value: 'गणना 365.25 दिन प्रति वर्ष पर आधारित है; जन्म समय में अंतर होने पर तिथियाँ बदल सकती हैं।' },
      ],
    },
  },
  'future-partner': {
    en: {
      lead: 'Traditional Vedic astrology reads the 7th house, its lord, Jupiter or Venus, and the D-9 Navamsa to describe partner temperament, likely background, compass direction, and meeting contexts. No face picture is ever shown, because no chart can give a name, a face, or a guaranteed date.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth, plus an optional reading focus (husband, wife, or both).' },
        { label: 'You get back', value: 'Nature clues, likely work background, compass direction, meeting contexts, and Navamsa cross-check.' },
        { label: 'Common mix-up', value: 'No chart can produce a real face, name, or fixed date; treat these strictly as traditional indications.' },
      ],
    },
    hi: {
      lead: 'वैदिक ज्योतिष सप्तम भाव, सप्तमेश, गुरु या शुक्र और नवमांश (D-9) के आधार पर जीवनसाथी के स्वभाव, कार्यक्षेत्र, दिशा और परिचय के संभावित माध्यम बताता है। यहाँ कभी भी कोई काल्पनिक चेहरा नहीं दिखाया जाता, क्योंकि कोई कुंडली नाम, चेहरा या निश्चित तिथि नहीं बता सकती।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म तिथि, समय और स्थान, साथ में वैकल्पिक प्राथमिकता।' },
        { label: 'आपको क्या मिलता है', value: 'स्वभाव संकेत, संभावित कार्यक्षेत्र, दिशा, परिचय के माध्यम और नवमांश पुष्टि।' },
        { label: 'आम भ्रम', value: 'कोई भी कुंडली किसी का नाम, चेहरा या पक्की तिथि नहीं दे सकती।' },
      ],
    },
  },
  'love-or-arranged-marriage': {
    en: {
      lead: 'This tool weighs classical chart indications for personal choice against signs of a family-arranged match by comparing the 5th, 7th, 2nd and 4th houses alongside Venus, Jupiter and Rahu. It returns one of four balanced verdicts with upcoming windows for heart and family conversations.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth for a sidereal whole-sign chart.' },
        { label: 'You get back', value: 'One of four balanced outcomes, side-by-side sign lists, family agreement clues, and talk windows.' },
        { label: 'Common mix-up', value: 'Chart signs are tendencies rather than orders. You and your family always make the decision.' },
      ],
    },
    hi: {
      lead: 'यह टूल पंचम, सप्तम, द्वितीय और चतुर्थ भाव तथा शुक्र, गुरु और राहु के आधार पर प्रेम विवाह और पारिवारिक अरेंज्ड विवाह दोनों पक्षों के संकेतों की तुलना करता है। यह चार संतुलित निष्कर्षों में से एक और संवाद के अनुकूल समय दिखाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म तिथि, समय और स्थान।' },
        { label: 'आपको क्या मिलता है', value: 'चार में से एक संतुलित उत्तर, दोनों पक्षों की सूची, परिवार सहमति संकेत और संवाद समय।' },
        { label: 'आम भ्रम', value: 'संकेत कोई अंतिम निर्णय नहीं होते; निर्णय सदैव आपका होता है।' },
      ],
    },
  },
  'mulank-bhagyank-namank': {
    en: {
      lead: 'Mulank comes from the day you were born, Bhagyank from your full birth date, and Namank from the letters of your English name using the Chaldean table. Seeing all three side by side makes their difference immediately clear, along with planetary friendship between each pair and your current personal year.',
      facts: [
        { label: 'You give it', value: 'Your birth date, plus your English name if you want Namank included.' },
        { label: 'You get back', value: 'All three core numbers with planets, pair harmony, lucky colors and numbers, and this year’s cycle.' },
        { label: 'Common mix-up', value: 'People often confuse Mulank (day only) with Bhagyank (full date); this tool separates all three visually.' },
      ],
    },
    hi: {
      lead: 'मूलांक आपके जन्म दिन से, भाग्यांक पूरी जन्म तिथि से और नामांक आपके अंग्रेज़ी नाम के अक्षरों (कैल्डियन तालिका) से निकलता है। तीनों को एक साथ देखने से उनका अंतर, आपसी ग्रह मैत्री, शुभ रंग और वर्तमान व्यक्तिगत वर्ष तुरंत स्पष्ट हो जाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'आपकी जन्म तिथि, और नामांक जानने के लिए वैकल्पिक अंग्रेज़ी नाम।' },
        { label: 'आपको क्या मिलता है', value: 'तीनों अंक और ग्रह स्वामी, आपसी मित्रता, शुभ अंक-रंग और इस वर्ष का अंक।' },
        { label: 'आम भ्रम', value: 'लोग अक्सर मूलांक और भाग्यांक को एक मान लेते हैं; यहाँ तीनों अलग-अलग स्पष्ट दिखते हैं।' },
      ],
    },
  },
  'personal-year': {
    en: {
      lead: 'Your Personal Year number runs from 1 to 9 and describes the main theme of a given calendar year inside your nine-year cycle. This calculator computes your chosen year, all twelve personal months, what to start now, and what to leave for later.',
      facts: [
        { label: 'You give it', value: 'Your birth date and the year you want to inspect.' },
        { label: 'You get back', value: 'Personal Year number, all 12 personal months, Do and Leave-for-Later lists, and your 9-year cycle.' },
        { label: 'Common mix-up', value: 'We count from 1 January while some traditions count from birthday to birthday, so the birthday month is marked clearly.' },
      ],
    },
    hi: {
      lead: 'पर्सनल ईयर 1 से 9 के बीच का वह अंक है जो आपके नौ वर्षीय चक्र में किसी वर्ष का मुख्य विषय बताता है। यह कैलकुलेटर चुने हुए वर्ष के सभी बारह व्यक्तिगत महीने, करने योग्य कार्य और नौ वर्षीय क्रम दिखाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'आपकी जन्म तिथि और वह वर्ष जिसे आप देखना चाहते हैं।' },
        { label: 'आपको क्या मिलता है', value: 'व्यक्तिगत वर्ष अंक, 12 व्यक्तिगत महीने, क्या करें सूची और पूरा 9-वर्षीय चक्र।' },
        { label: 'आम भ्रम', value: 'हम 1 जनवरी से गिनते हैं और कुछ जन्मदिन से जन्मदिन तक; इसलिए जन्म माह स्पष्ट चिह्नित रहता है।' },
      ],
    },
  },
  'all-dosha-check': {
    en: {
      lead: 'This tool scans six common Vedic doshas in one calm reading: Manglik, Kaal Sarp, Pitra, Sade Sati, Guru Chandal, and Angarak. It separates cancelled from active indicators, avoids fear-based wording, and always highlights the strongest supportive features of your chart.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth for a sidereal whole-sign chart.' },
        { label: 'You get back', value: 'A calm count out of 6, each indicator status, cancellation note, and up to three chart strengths.' },
        { label: 'Common mix-up', value: 'Most charts show at least one common indicator. Nadi and Bhakoot doshas need two charts in Kundli Matching.' },
      ],
    },
    hi: {
      lead: 'यह टूल बिना किसी भय के एक साथ छह प्रमुख वैदिक दोष जाँचता है: मांगलिक, काल सर्प, पितृ, साढ़े साती, गुरु चांडाल और अंगारक। यह शांत और भंग संकेतों को अलग दिखाता है तथा हमेशा आपकी कुंडली की मजबूतियाँ उजागर करता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म तिथि, समय और स्थान।' },
        { label: 'आपको क्या मिलता है', value: '6 में से सक्रिय संख्या, प्रत्येक स्थिति, परिहार नोट और कुंडली के मजबूत पक्ष।' },
        { label: 'आम भ्रम', value: 'नाड़ी व भकूट दोष के लिए दो कुंडलियाँ चाहिए, इसलिए वे कुंडली मिलान में जाँचे जाते हैं।' },
      ],
    },
  },
  'navamsa-chart': {
    en: {
      lead: 'The Navamsa (D-9) chart divides each zodiac sign into nine equal parts to reveal inner planetary strength and marriage harmony. This tool renders your D-1 Rashi and D-9 Navamsa side by side in North or South Indian style and highlights Vargottama planets.',
      facts: [
        { label: 'You give it', value: 'Exact date, time and place of birth, because D-9 rising changes about every 13 minutes.' },
        { label: 'You get back', value: 'Side-by-side D-1 and D-9 charts, planet-by-planet sign shifts, and Vargottama highlights.' },
        { label: 'Common mix-up', value: 'Always read the Navamsa together with the D-1 birth chart rather than judging it alone.' },
      ],
    },
    hi: {
      lead: 'नवमांश (D-9) कुंडली प्रत्येक राशि को नौ समान अंशों में बाँटकर ग्रहों का आंतरिक बल और वैवाहिक सामंजस्य दिखाती है। यह टूल आपकी D-1 और D-9 कुंडली साथ-साथ दिखाता है और वर्गोत्तम ग्रहों को चिह्नित करता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'सटीक जन्म तिथि, समय और स्थान, क्योंकि नवमांश लग्न लगभग हर 13 मिनट में बदलता है।' },
        { label: 'आपको क्या मिलता है', value: 'D-1 व D-9 चार्ट तुलना, ग्रह परिवर्तन सूची और वर्गोत्तम ग्रह पहचान।' },
        { label: 'आम भ्रम', value: 'नवमांश को हमेशा जन्म कुंडली (D-1) के साथ पढ़ा जाता है, अकेले नहीं।' },
      ],
    },
  },
  'ishta-devata': {
    en: {
      lead: 'Following the four-step Jaimini Karakamsa method, this tool traces your Atmakaraka into the Navamsa chart and reads the 12th sign from Karakamsa to indicate your traditional Ishta Devata. It presents a mantra, day, offering, and a calm five-minute daily practice.',
      facts: [
        { label: 'You give it', value: 'Exact date, time and place of birth to fix your Atmakaraka and Navamsa.' },
        { label: 'You get back', value: 'The 4-step Karakamsa path, deity guidance, mantra, traditional day, and a simple free daily practice.' },
        { label: 'Common mix-up', value: 'Kul Devata is a separate family tradition, and your own sincere devotion always comes first.' },
      ],
    },
    hi: {
      lead: 'चार चरणीय जैमिनी कारकांश विधि से यह टूल आपके आत्मकारक की नवमांश राशि और उससे 12वें भाव को देखकर पारंपरिक इष्ट देवता का संकेत देता है। साथ में मंत्र, पूजन वार, अर्पण और पाँच मिनट की शांत दैनिक साधना दी जाती है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'सटीक जन्म तिथि, समय और स्थान।' },
        { label: 'आपको क्या मिलता है', value: '4-चरणीय मार्ग, देवता मार्गदर्शन, मंत्र, शुभ वार और सरल दैनिक साधना।' },
        { label: 'आम भ्रम', value: 'कुल देवता एक अलग पारिवारिक परंपरा है और आपकी अपनी श्रद्धा सदैव सर्वोपरि रहती है।' },
      ],
    },
  },
  'atmakaraka-darakaraka': {
    en: {
      lead: 'In Jaimini astrology, planets are ranked from highest to lowest degree inside their sign to assign life roles such as Atmakaraka (soul), Amatyakaraka (work), and Darakaraka (spouse). You can switch between the 7-karaka and 8-karaka schools directly on your result page.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth, plus a choice of 7-karaka or 8-karaka school.' },
        { label: 'You get back', value: 'Every karaka ranked on a 0 to 30 degree scale, Karakamsa sign, and a close-degree warning if under 0.1 degree.' },
        { label: 'Common mix-up', value: 'In the 8-karaka school Rahu moves backward, so its effective degree is counted as 30 minus its sign degree.' },
      ],
    },
    hi: {
      lead: 'जैमिनी ज्योतिष में ग्रहों को राशि के भीतर के अंश के आधार पर क्रमबद्ध करके आत्मकारक (आत्मा), अमात्यकारक (कर्म) और दाराकारक (जीवनसाथी) जैसी भूमिकाएँ दी जाती हैं। परिणाम पृष्ठ पर आप 7 और 8 कारक परंपरा तुरंत बदल सकते हैं।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म तिथि, समय और स्थान, साथ में 7 या 8 कारक विकल्प।' },
        { label: 'आपको क्या मिलता है', value: '0 से 30 अंश पैमाने पर सभी कारक, कारकांश राशि और निकट अंश चेतावनी।' },
        { label: 'आम भ्रम', value: '8 कारक परंपरा में राहु उल्टा चलता है, इसलिए उसका प्रभावी अंश 30 में से घटाकर गिना जाता है।' },
      ],
    },
  },
  'foreign-settlement': {
    en: {
      lead: 'This calculator reads the 12th house of distant lands, the 9th house of long travel, the 4th house of home roots, and Rahu or Saturn ties to show whether your chart leans toward study, work, business, or longer stays abroad across the next ten years.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth, plus the aim you have in mind.' },
        { label: 'You get back', value: 'Signs for going vs staying near home, ranked aims, a general compass direction, and 10-year dasha windows.' },
        { label: 'Common mix-up', value: 'No chart names a country or replaces visa rules, which depend on eligibility and documents.' },
      ],
    },
    hi: {
      lead: 'यह कैलकुलेटर 12वें विदेश भाव, 9वें लंबी यात्रा भाव, 4थे गृह भाव और राहु व शनि के संबंधों से आगामी दस वर्षों में शिक्षा, नौकरी, व्यापार या प्रवास के संकेत दिखाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म तिथि, समय, स्थान और यात्रा का उद्देश्य।' },
        { label: 'आपको क्या मिलता है', value: 'विदेश बनाम स्वदेश के संकेत, उद्देश्यों का क्रम, सामान्य दिशा और 10-वर्षीय दशा अवधियाँ।' },
        { label: 'आम भ्रम', value: 'कोई भी कुंडली देश का नाम या वीज़ा की गारंटी नहीं देती, क्योंकि वीज़ा नियमों और दस्तावेज़ों पर निर्भर करता है।' },
      ],
    },
  },
  'rudraksha-finder': {
    en: {
      lead: 'Find the traditional Rudraksha mukhi that aligns with your birth chart lords or with a chosen life intention such as peace of mind, study, career, or devotion. Each reading includes deity details, wearing day, mantra, care steps, and laboratory certificate checks.',
      facts: [
        { label: 'You give it', value: 'Either your birth details or one purpose such as focus, courage, peace, or family harmony.' },
        { label: 'You get back', value: 'Recommended mukhi bead, companion options, mantra in both scripts, care tips, and real-bead checks.' },
        { label: 'Common mix-up', value: 'Rudraksha belongs to belief and tradition and is never a substitute for medical treatment.' },
      ],
    },
    hi: {
      lead: 'यह टूल आपकी जन्म कुंडली के प्रमुख ग्रहों या आपके उद्देश्य जैसे शांति, अध्ययन, करियर या साधना के आधार पर उपयुक्त रुद्राक्ष मुखी बताता है। साथ में देवता, मंत्र, धारण विधि, देखभाल और असली की पहचान दी जाती है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म विवरण या शांति, शिक्षा, करियर जैसा कोई एक उद्देश्य।' },
        { label: 'आपको क्या मिलता है', value: 'सुझावित मुखी, 3 सहायक विकल्प, दोनों लिपियों में मंत्र और लैब प्रमाणपत्र जांच।' },
        { label: 'आम भ्रम', value: 'रुद्राक्ष आस्था और परंपरा का विषय है, यह किसी बीमारी का इलाज नहीं करता।' },
      ],
    },
  },
  'children-timing': {
    en: {
      lead: 'Reads the 5th house, Jupiter, and the Saptamsa (D-7) chart alongside Vimshottari dasha cycles over the next seven years to highlight gentle supportive periods in respectful language. Adding a partner marks periods that support both charts together.',
      facts: [
        { label: 'You give it', value: 'Birth details, plus optional partner birth details to check shared periods.' },
        { label: 'You get back', value: 'Supportive 7-year periods, a plain 5th-house and Jupiter overview, and a D-7 harmony note.' },
        { label: 'Common mix-up', value: 'This tool never tells the sex of a baby, health status, or number of children. Always consult a doctor for medical care.' },
      ],
    },
    hi: {
      lead: 'पंचम भाव, गुरु और सप्तमांश (D-7) के आधार पर यह टूल अगले सात वर्षों के सौम्य व अनुकूल चरण मर्यादित भाषा में दिखाता है। जीवनसाथी का विवरण जोड़ने पर दोनों के लिए साझा समय अलग से चिह्नित होता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म विवरण, और चाहें तो जीवनसाथी का जन्म विवरण।' },
        { label: 'आपको क्या मिलता है', value: '7-वर्षीय अनुकूल अवधियाँ, पंचम भाव व गुरु परिचय और D-7 सामंजस्य।' },
        { label: 'आम भ्रम', value: 'यह टूल कभी भी शिशु का लिंग, स्वास्थ्य या संख्या नहीं बताता। चिकित्सीय सलाह हेतु डॉक्टर से मिलें।' },
      ],
    },
  },
  'own-house-property': {
    en: {
      lead: 'Checks your 4th house, its lord, Mars (land significator), and active dasha periods across ages 21 to 80 to outline supportive windows for buying a flat or house, building, purchasing land, or selling property over the next ten years.',
      facts: [
        { label: 'You give it', value: 'Birth details and your property goal such as buying, building, land, or selling.' },
        { label: 'You get back', value: 'Strength outlook, pro vs care lists, funding-route hints, 10-year periods, and links to Vastu checks.' },
        { label: 'Common mix-up', value: 'Always verify title papers, loans, and pricing with qualified legal and financial advisors.' },
      ],
    },
    hi: {
      lead: 'चतुर्थ भाव, चतुर्थेश, मंगल और विंशोत्तरी दशा से यह कैलकुलेटर अगले दस वर्षों में फ्लैट या घर खरीदने, निर्माण, भूमि क्रय या बिक्री की अनुकूल अवधियाँ और धन स्रोत का रुझान दिखाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म विवरण और खरीद, निर्माण, भूमि या बिक्री की योजना।' },
        { label: 'आपको क्या मिलता है', value: 'पक्ष व सावधानी सूचियाँ, ऋण या स्व-प्रयास संकेत और 10-वर्षीय अवधियाँ।' },
        { label: 'आम भ्रम', value: 'कागजात, ऋण और मूल्य की जांच सदैव योग्य कानूनी व वित्तीय विशेषज्ञों से कराएँ।' },
      ],
    },
  },
  'gochar-transits': {
    en: {
      lead: 'Computes real Lahiri sidereal positions and daily planetary speeds on any date from one year ago to ten years ahead, measuring every planet relative to your natal Moon sign and Lagna alongside upcoming 12-month sign changes and Sade Sati state.',
      facts: [
        { label: 'You give it', value: 'Birth details and the transit date you want to inspect.' },
        { label: 'You get back', value: 'Spotlight on Saturn, Jupiter, Rahu and Ketu, a full 9-planet table with retrograde flags, and coming sign ingresses.' },
        { label: 'Common mix-up', value: 'Transits work together with your natal Vimshottari dasha rather than overriding the whole birth chart.' },
      ],
    },
    hi: {
      lead: 'लाहिड़ी अयनांश पर वास्तविक खगोलीय स्थिति और गति निकालकर यह टूल किसी भी तिथि पर सभी नौ ग्रहों का गोचर आपकी चंद्र राशि व लग्न से दिखाता है, साथ में वक्री स्थिति, साढ़ेसाती और आगामी 12 माह के राशि परिवर्तन।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म विवरण और देखने योग्य गोचर तिथि।' },
        { label: 'आपको क्या मिलता है', value: 'शनि, गुरु, राहु व केतु का विवरण, सभी 9 ग्रह और आगामी राशि परिवर्तन तिथियाँ।' },
        { label: 'आम भ्रम', value: 'गोचर को जन्म कुंडली की दशा के साथ मिलाकर पढ़ना ही सटीक परंपरा है।' },
      ],
    },
  },
  'soul-urge-personality': {
    en: {
      lead: 'Splits your full birth name under the Pythagorean 1 to 9 system into inner vowels (Soul Urge) and outer consonants (Personality), while showing your Expression total, missing Karmic Lessons, calm Karmic Debt readings (13, 14, 16, 19), and Hidden Passion.',
      facts: [
        { label: 'You give it', value: 'Your full birth name in English letters, plus optional birth date for date-based karmic checks.' },
        { label: 'You get back', value: 'Core triad totals, vowel and consonant letter breakdown, missing digits, and karmic tasks framed calmly.' },
        { label: 'Common mix-up', value: 'Karmic debt numbers are read in tradition as lessons of patience and balance, never as punishment.' },
      ],
    },
    hi: {
      lead: 'पाइथागोरियन 1 से 9 सारणी से यह कैलकुलेटर आपके पूरे नाम को स्वर (सोल अर्ज) और व्यंजन (व्यक्तित्व) में बाँटकर एक्सप्रेशन अंक, अनुपस्थित कर्मिक पाठ, कर्मिक ऋण (13, 14, 16, 19) और हिडन पैशन दिखाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'अंग्रेज़ी अक्षरों में पूरा जन्म नाम और वैकल्पिक जन्म तिथि।' },
        { label: 'आपको क्या मिलता है', value: 'स्वर व व्यंजन विभाजन, मुख्य त्रय अंक, अनुपस्थित अंक और शांत कर्मिक व्याख्या।' },
        { label: 'आम भ्रम', value: 'कर्मिक ऋण अंक किसी दंड का नहीं बल्कि धैर्य व संतुलन के अभ्यास का संकेत होते हैं।' },
      ],
    },
  },
  'home-vastu-score': {
    en: {
      lead: 'Evaluates your home across eight key rooms plus Brahmasthan openness and North-East clarity, scoring only the rooms you answer fairly so unknown spaces never penalize your total. Swap any room direction directly on the result page to watch your score update live.',
      facts: [
        { label: 'You give it', value: 'Home type, main door direction, at least two more rooms, and center or North-East status.' },
        { label: 'You get back', value: 'Points earned out of answered rooms, top three non-destructive remedies, and live room-by-room recalculation.' },
        { label: 'Common mix-up', value: 'First-line Vastu improvements focus on light, clutter, and placement rather than breaking walls.' },
      ],
    },
    hi: {
      lead: 'यह टूल आठ मुख्य कक्षों, केंद्र (ब्रह्मस्थान) के खुलेपन और ईशान कोण की स्वच्छता से पूरे घर का निष्पक्ष वास्तु स्कोर निकालता है। परिणाम पृष्ठ पर दिशा बदलकर तुरंत नया स्कोर देखा जा सकता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'घर का प्रकार, मुख्य द्वार और कम से कम दो अन्य कक्षों की दिशा।' },
        { label: 'आपको क्या मिलता है', value: 'निष्पक्ष स्कोर, बिना तोड़-फोड़ के 3 सरल उपाय और लाइव दिशा तुलना।' },
        { label: 'आम भ्रम', value: 'पता नहीं विकल्प स्कोर नहीं गिराता और प्राथमिक सुधार हमेशा सरल व निशुल्क रखे जाते हैं।' },
      ],
    },
  },
  'vastu-compass': {
    en: {
      lead: 'Measures the exact degree direction of a main door, room, plot, bed, or desk using either your phone direction sensor on request or manual degrees from 0 to 359. Toggle between 8 classical directions and 16 divisions, with automatic 3-degree boundary alerts.',
      facts: [
        { label: 'You give it', value: 'What you are measuring plus a manual degree, slider position, or optional phone compass reading.' },
        { label: 'You get back', value: 'Zone name in English and Hindi, deity, planet, element, colors, best uses, and boundary cautions.' },
        { label: 'Common mix-up', value: 'Metal frames, magnets, and lifts can skew phone sensors by several degrees, so confirm with three readings.' },
      ],
    },
    hi: {
      lead: 'मुख्य द्वार, कक्ष, प्लॉट, पलंग या मेज़ की सटीक दिशा 0 से 359 डिग्री में फ़ोन सेंसर या हाथ से मापें। 8 और 16 दिशा विभाजन बदलने के साथ यह टूल 3 डिग्री की सीमा संधि पर तुरंत चेतावनी भी देता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'मापन वस्तु और फ़ोन कम्पास या मैनुअल डिग्री।' },
        { label: 'आपको क्या मिलता है', value: 'दिशा का नाम, स्वामी देव, ग्रह, तत्व, शुभ रंग और सर्वोत्तम उपयोग।' },
        { label: 'आम भ्रम', value: 'धातु, चुंबक या लिफ़्ट के पास फ़ोन कम्पास भटक सकता है, इसलिए तीन बार रीडिंग लें।' },
      ],
    },
  },
  'birth-panchang': {
    en: {
      lead: 'Builds the Vedic almanac of your exact birth moment using Lahiri sidereal longitudes and NOAA local sunrise equations, listing all five limbs, Moon illumination, Vikram Samvat, Shaka year, and your upcoming five tithi birthdays with calendar download.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth for accurate sunrise and weekday checks.' },
        { label: 'You get back', value: 'Tithi, Vara, Nakshatra with pada, Yoga, Karana, lunar month, Samvat years and 5 tithi birthday dates.' },
        { label: 'Common mix-up', value: 'The Vedic weekday changes at local sunrise rather than midnight, so early-morning births follow the prior day.' },
      ],
    },
    hi: {
      lead: 'लाहिड़ी निरयण अयनांश और स्थानीय सूर्योदय गणना से यह टूल आपके जन्म क्षण के पाँचों पंचांग अंग, चंद्र कला, विक्रम व शक संवत और अगले 5 वर्षों की तिथि वर्षगाँठ तैयार करता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'सटीक सूर्योदय और वैदिक वार जाँच के लिए जन्म तिथि, समय व स्थान।' },
        { label: 'आपको क्या मिलता है', value: 'तिथि, वार, नक्षत्र पद, योग, करण, चंद्र मास, संवत और 5 तिथि जन्मदिन।' },
        { label: 'आम भ्रम', value: 'वैदिक वार मध्यरात्रि के बजाय स्थानीय सूर्योदय पर बदलता है।' },
      ],
    },
  },
  'naam-rashi': {
    en: {
      lead: 'Maps your first name opening sound across all 108 classical Avakahada syllables when exact birth time is unavailable, displaying your Naam Rashi, Nakshatra, Pada, ruling planet, element, lucky color, and every sibling sound in the same sign.',
      facts: [
        { label: 'You give it', value: 'Your first name in English or Hindi letters plus confirmation of the exact opening sound.' },
        { label: 'You get back', value: 'Naam Rashi, birth star and pada, all 9 sign syllables, element, day, color and lucky number.' },
        { label: 'Common mix-up', value: 'Naam Rashi applies best when a name was traditionally chosen from the birth star; otherwise use Birth Moon Sign.' },
      ],
    },
    hi: {
      lead: 'जन्म समय ज्ञात न होने पर यह टूल आपके नाम की प्रथम ध्वनि का मिलान सभी 108 अवकहड़ा अक्षरों से करता है और नाम राशि, नक्षत्र, पद, स्वामी ग्रह, तत्व, शुभ रंग व राशि के अन्य सभी अक्षर दिखाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'हिंदी या अंग्रेज़ी में नाम और उसकी सटीक प्रथम ध्वनि।' },
        { label: 'आपको क्या मिलता है', value: 'नाम राशि, नक्षत्र व पद, राशि के सभी 9 अक्षर, तत्व, दिन व शुभ अंक।' },
        { label: 'आम भ्रम', value: 'जन्म विवरण ज्ञात होने पर नाम राशि के स्थान पर जन्म चंद्र राशि ही प्राथमिक मानी जाती है।' },
      ],
    },
  },
  'divisional-charts': {
    en: {
      lead: 'Subdivides each 30-degree sidereal sign under classical Parashara rules to render all sixteen Shodashvarga charts from D1 Rashi and D9 Navamsa through D60 Shastiamsa, highlighting Vargottama stability and offering side-by-side chart comparison.',
      facts: [
        { label: 'You give it', value: 'Exact birth date, minute-accurate birth time and place of birth.' },
        { label: 'You get back', value: 'All 16 divisional sign tables, Vargottama flags, time-sensitivity warning and side-by-side comparison.' },
        { label: 'Common mix-up', value: 'Higher vargas such as D24 to D60 shift rapidly, so a rounded birth time can change the rising sign.' },
      ],
    },
    hi: {
      lead: 'पाराशरी नियमों के अनुसार प्रत्येक 30 अंश की राशि को विभाजित कर यह टूल D1 राशि से D60 षष्ट्यंश तक सभी 16 वर्ग कुंडलियाँ, वर्गोत्तम स्थिति और दो वर्गों की तुलना एक साथ दिखाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'मिनट तक सटीक जन्म समय, तिथि और स्थान।' },
        { label: 'आपको क्या मिलता है', value: 'सभी 16 वर्ग सारणियाँ, वर्गोत्तम संकेत और तुलनात्मक दृश्य।' },
        { label: 'आम भ्रम', value: 'D24 से D60 जैसे सूक्ष्म वर्ग कुछ ही मिनटों में बदल जाते हैं।' },
      ],
    },
  },
  'special-lagnas': {
    en: {
      lead: 'Computes the six classical special ascendants (Arudha, Upapada, Hora, Ghati, Bhava and Shree Lagna) from local sunrise and Moon nakshatra progress, alongside all twelve Jaimini Arudha Padas (A1 to A12) using the classical reflection exception.',
      facts: [
        { label: 'You give it', value: 'Birth date, time and place for exact sunrise offset calculation.' },
        { label: 'You get back', value: 'All 6 special lagnas with lords and meanings, plus the complete A1 to A12 pada grid.' },
        { label: 'Common mix-up', value: 'When an Arudha falls in the 1st or 7th sign from its house, classical Jaimini rules shift it by ten signs.' },
      ],
    },
    hi: {
      lead: 'स्थानीय सूर्योदय और चंद्र नक्षत्र अंश के आधार पर यह टूल छह विशेष लग्न (आरूढ़, उपपद, होरा, घटी, भाव व श्री लग्न) और जैमिनी अपवाद नियम सहित सभी 12 आरूढ़ पद (A1 से A12) निकालता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'सटीक सूर्योदय अंतर के लिए जन्म तिथि, समय व स्थान।' },
        { label: 'आपको क्या मिलता है', value: 'सभी 6 विशेष लग्न, उनके स्वामी और 12 आरूढ़ पदों की तालिका।' },
        { label: 'आम भ्रम', value: 'जब आरूढ़ उसी या सातवें भाव में आता है तो शास्त्रीय नियम से दसवाँ स्थान लिया जाता है।' },
      ],
    },
  },
  ashtakavarga: {
    en: {
      lead: 'Applies classical BPHS bindu contribution tables before reductions to generate Sarvashtakavarga points across all twelve signs (always totaling exactly 337) and lets you switch to each of the seven Bhinnashtakavarga planet heat maps.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth.' },
        { label: 'You get back', value: 'SAV 337-point heat map by house, strongest and weakest house, and all 7 planet BAV tables.' },
        { label: 'Common mix-up', value: 'Scores of 30 or more show strong natural support, 25 to 29 are steady average, and below 25 calls for patience.' },
      ],
    },
    hi: {
      lead: 'शास्त्रीय बृहत्पाराशर होराशास्त्र बिंदु सारणियों से यह टूल बारहों भावों का सर्वाष्टकवर्ग (सदैव कुल 337 बिंदु) और सातों ग्रहों का भिन्नाष्टकवर्ग हीटमैप दिखाता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म तिथि, समय और स्थान।' },
        { label: 'आपको क्या मिलता है', value: 'सर्वाष्टकवर्ग के 337 बिंदु, सबसे प्रबल व कमजोर भाव और 7 ग्रहों की सारणी।' },
        { label: 'आम भ्रम', value: '30 या अधिक बिंदु प्रबल सहयोग और 25 से कम बिंदु अधिक प्रयास दर्शाते हैं।' },
      ],
    },
  },
  shadbala: {
    en: {
      lead: 'Presents the seven classical planets (Sun through Saturn) alongside their verified sidereal dignities, combustion flags and required BPHS minimum rupa thresholds. Full six-fold rupa sub-component totals are logged transparently for calibration.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth.' },
        { label: 'You get back', value: 'Live planetary dignity, combustion status, strength band and exact required rupa benchmarks.' },
        { label: 'Common mix-up', value: 'Rahu and Ketu are not assigned classical Shadbala values in the Parashara tradition.' },
      ],
    },
    hi: {
      lead: 'सूर्य से शनि तक सातों पारंपरिक ग्रहों की वास्तविक गरिमा, अस्त स्थिति और BPHS न्यूनतम रुप मानकों की तुलना दिखाता है। छह-स्तरीय उप-सूत्र अगली कैलिब्रेशन रिलीज़ हेतु पंजीकृत हैं।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म तिथि, समय और स्थान।' },
        { label: 'आपको क्या मिलता है', value: 'ग्रहों की गरिमा, अस्त स्थिति, बल वर्ग और मानक रुप आवश्यकता।' },
        { label: 'आम भ्रम', value: 'पारंपरिक षड्बल में राहु और केतु की गणना नहीं की जाती।' },
      ],
    },
  },
  varshphal: {
    en: {
      lead: 'Tracks your annual Tajika Muntha sign, house from birth Lagna, and governing year lord across past, current, and upcoming birthday years without health forecasts or fear-based claims. Solar-return aspects and Mudda dasha are queued for backend calibration.',
      facts: [
        { label: 'You give it', value: 'Birth date, time and place, then toggle any year right on the result page.' },
        { label: 'You get back', value: 'Muntha sign, house number, year lord and multi-year comparison.' },
        { label: 'Common mix-up', value: 'Varshphal reads from birthday to birthday rather than January 1 like the Personal Year cycle.' },
      ],
    },
    hi: {
      lead: 'जन्मदिन से अगले जन्मदिन तक की वार्षिक ताजिक मुंथा राशि, भाव और वर्ष स्वामी ग्रह की गणना दिखाता है। इसमें कोई स्वास्थ्य या भय आधारित भविष्यवाणी नहीं होती।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म विवरण, और परिणाम पृष्ठ पर किसी भी वर्ष की तुलना।' },
        { label: 'आपको क्या मिलता है', value: 'मुंथा राशि, भाव संख्या, स्वामी ग्रह और बहु-वर्षीय चयन।' },
        { label: 'आम भ्रम', value: 'वर्षफल 1 जनवरी के बजाय जन्मदिन से जन्मदिन तक गिना जाता है।' },
      ],
    },
  },
  'kp-chart': {
    en: {
      lead: 'Provides a calm Krishnamurti Paddhati study table listing exact sidereal longitudes and Nakshatra Star Lords across all nine planets, with transparent notes marking Placidus cusps and sub-sub lord tables for calibration.',
      facts: [
        { label: 'You give it', value: 'Exact birth date, time and place within 66 degrees latitude.' },
        { label: 'You get back', value: 'Ascendant degree and all 9 planets paired with their sign and star lords.' },
        { label: 'Common mix-up', value: 'KP uses Placidus house cusps and KP ayanamsa, so placements may naturally differ from your Kundli.' },
      ],
    },
    hi: {
      lead: 'कृष्णमूर्ति पद्धति के अध्ययन हेतु सभी नौ ग्रहों के अंश और नक्षत्र स्वामी की शांत तालिका दिखाता है। प्लेसीडस भाव कस्प और उप-स्वामी कैलिब्रेशन हेतु दर्ज हैं।',
      facts: [
        { label: 'आप क्या भरते हैं', value: '66 अंश अक्षांश के भीतर सटीक जन्म तिथि, समय व स्थान।' },
        { label: 'आपको क्या मिलता है', value: 'लग्न अंश व सभी 9 ग्रहों के राशि और नक्षत्र स्वामी।' },
        { label: 'आम भ्रम', value: 'केपी पद्धति और जन्म कुंडली के भाव अलग दिखना सामान्य है, यह त्रुटि नहीं।' },
      ],
    },
  },
  prashna: {
    en: {
      lead: 'Offers a quiet, ethical moment-chart reading based on the sky when one sincere question is held, requiring zero birth details. Sensitive topics including illness, pregnancy, baby gender, gambling, and legal verdicts are respectfully blocked.',
      facts: [
        { label: 'You give it', value: 'A question topic, your current city, and an optional private note kept only in your browser.' },
        { label: 'You get back', value: 'A calm sky signal (Likely Yes, With Delay, or Not Clear) with planetary references.' },
        { label: 'Common mix-up', value: 'Tradition advises asking the same question only once rather than repeating until the answer pleases.' },
      ],
    },
    hi: {
      lead: 'बिना जन्म विवरण के वर्तमान क्षण के आकाश से एक शांत प्रश्न का संतुलित दृष्टिकोण देता है। स्वास्थ्य, गर्भावस्था, शिशु लिंग, सट्टा या न्यायालय के निर्णय से जुड़े प्रश्न सुरक्षित रूप से अस्वीकार किए जाते हैं।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'प्रश्न विषय, वर्तमान शहर और वैकल्पिक निजी नोट।' },
        { label: 'आपको क्या मिलता है', value: 'शांत क्षणिक संकेत और चंद्र-गुरु-सूर्य की वर्तमान स्थिति।' },
        { label: 'आम भ्रम', value: 'एक ही प्रश्न को बार-बार न पूछने की परंपरा है।' },
      ],
    },
  },
  'lal-kitab': {
    en: {
      lead: 'Maps your natal planets into the fixed Aries-based house frame of the Red Book tradition and pairs them exclusively with safe, free, everyday practices that never harm people, animals, water, or property.',
      facts: [
        { label: 'You give it', value: 'Date, time and place of birth.' },
        { label: 'You get back', value: 'Fixed 1 to 12 house table for all 9 planets and trackable safe daily habits.' },
        { label: 'Common mix-up', value: 'Lal Kitab differs structurally from Parashari Kundli, so house interpretations can vary.' },
      ],
    },
    hi: {
      lead: 'लाल किताब की स्थिर भाव पद्धति में सभी 9 ग्रहों की स्थिति दिखाता है और केवल सुरक्षित, निशुल्क एवं सात्विक दैनिक उपाय सुझाता है जिनसे किसी जीव, जल या संपत्ति को हानि न हो।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'जन्म तिथि, समय और स्थान।' },
        { label: 'आपको क्या मिलता है', value: 'स्थिर 1 से 12 भाव सारणी और सुरक्षित दैनिक उपाय सूची।' },
        { label: 'आम भ्रम', value: 'लाल किताब और वैदिक कुंडली के नियम भिन्न होते हैं।' },
      ],
    },
  },
  'plot-shape-vastu': {
    en: {
      lead: 'Scores residential, commercial, and industrial plots across eight traditional shapes, road facing, length-to-width ratio, and corner extensions with a live SVG diagram before purchase or construction begins.',
      facts: [
        { label: 'You give it', value: 'Plot shape, facing direction, intended use, and optional dimensions or corner shape.' },
        { label: 'You get back', value: 'Overall score, live SVG shape drawing, criterion-by-criterion rationale and pre-purchase checklist.' },
        { label: 'Common mix-up', value: 'Always verify legal title, approvals, road width, and soil testing with qualified professionals first.' },
      ],
    },
    hi: {
      lead: 'खरीदने या निर्माण से पहले आठ पारंपरिक आकारों, सड़क दिशा, लंबाई:चौड़ाई अनुपात और कोनों के आधार पर प्लॉट का वास्तु स्कोर और लाइव SVG आरेख तैयार करता है।',
      facts: [
        { label: 'आप क्या भरते हैं', value: 'भूखंड का आकार, दिशा, उपयोग और वैकल्पिक माप।' },
        { label: 'आपको क्या मिलता है', value: 'कुल प्रतिशत स्कोर, लाइव आरेख और सावधानी बिंदु।' },
        { label: 'आम भ्रम', value: 'कागजात, नक्शा स्वीकृति व मिट्टी जाँच हमेशा योग्य विशेषज्ञ से कराएँ।' },
      ],
    },
  },
  'floor-plan-check': {
    en: {
      lead: 'Lets you place main door, kitchen, bedroom, pooja, study, living room, and toilet markers directly onto a 9-zone Vastu grid inside your browser, scoring every placed room live through the Room Advisor engine with zero file uploads.',
      facts: [
        { label: 'You give it', value: 'Room placements clicked onto the 9-zone NW to SE grid.' },
        { label: 'You get back', value: 'Overall percentage score, per-room suitability meters and calm placement reasoning.' },
        { label: 'Common mix-up', value: 'Rooms are placed directly by you without guesswork, and structural changes always deserve an on-site review.' },
      ],
    },
    hi: {
      lead: 'बिना कोई फ़ाइल अपलोड किए सीधे ब्राउज़र में 9-क्षेत्र वास्तु ग्रिड पर मुख्य द्वार, रसोई, शयनकक्ष, पूजा व शौचालय रखकर तुरंत स्कोर और कक्ष-वार सुझाव प्राप्त करें।',
      facts: [
        { label: 'आप क्या भरते हैं', value: '9-दिशा ग्रिड पर कक्षों का स्थान चयन।' },
        { label: 'आपको क्या मिलता है', value: 'कुल वास्तु स्कोर, प्रत्येक कक्ष की अनुकूलता और सुधार संकेत।' },
        { label: 'आम भ्रम', value: 'तोड़-फोड़ या बड़े बदलाव से पूर्व विशेषज्ञ से स्थल निरीक्षण कराएँ।' },
      ],
    },
  },
};

/**
 * The short answer for one tool in one language, or null where there is none.
 *
 * Falls back to English rather than to nothing: a reader on a language we have not written yet is better
 * served by an answer in the wrong language than by an empty space where the answer should be.
 */
export function getTakeaway(slug: string, locale: string): Takeaway | null {
  const entry = TOOL_TAKEAWAYS[slug];
  if (!entry) return null;
  return locale === 'hi' ? entry.hi : entry.en;
}
