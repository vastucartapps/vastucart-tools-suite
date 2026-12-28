/**
 * Names for the child name tool. A name whose meaning is not found in an older source is marked as a
 * modern name, with the meaning people usually give it, and is not presented as settled.
 * Order inside a letter does not matter: the tool sorts by rating and then by alphabet.
 */

import type { BilingualText } from '@/types';

export interface ChildName {
  name: string;
  nameHi: string;
  gender: 'male' | 'female';
  origin: string;
  meaning: BilingualText;
}

const LIST = `
Aarav|आरव|m|Sanskrit|Sound, melody|ध्वनि, मधुर स्वर
Abhay|अभय|m|Sanskrit|Fearless|निर्भय
Aditya|आदित्य|m|Sanskrit|The Sun, son of Aditi|सूर्य, अदिति के पुत्र
Advait|अद्वैत|m|Sanskrit|Non-dual, one without a second|जिसका कोई दूसरा नहीं, एक
Akash|आकाश|m|Sanskrit|Sky|आसमान
Amit|अमित|m|Sanskrit|Boundless|असीम
Anand|आनंद|m|Sanskrit|Joy|प्रसन्नता
Ansh|अंश|m|Sanskrit|Portion, part|भाग, हिस्सा
Arjun|अर्जुन|m|Sanskrit|Bright, clear; the Pandava archer|उज्ज्वल, निर्मल; पांडव धनुर्धर
Ayush|आयुष|m|Sanskrit|Life, long life|जीवन, लंबी आयु
Aadhya|आद्या|f|Sanskrit|The first; a name of Durga|प्रथम; माँ दुर्गा का नाम
Aditi|अदिति|f|Sanskrit|Boundless; mother of the gods|असीम; देवताओं की माता
Ahana|अहाना|f|Sanskrit|Dawn|उषा, भोर
Aisha|आयशा|f|Arabic|Living|जीवित
Amrita|अमृता|f|Sanskrit|Immortal, nectar|अमर, अमृत
Ananya|अनन्या|f|Sanskrit|Like no other|जिसके जैसा कोई नहीं
Avni|अवनि|f|Sanskrit|The earth|पृथ्वी
Bharat|भरत|m|Sanskrit|One who is cherished; brother of Rama|जिसका पोषण हुआ हो; राम के भाई
Bhanu|भानु|m|Sanskrit|The Sun, light|सूर्य, प्रकाश
Bhavesh|भवेश|m|Sanskrit|Lord of the world, Shiva|संसार के स्वामी, शिव
Bhavya|भव्या|f|Sanskrit|Splendid|शानदार
Bhumi|भूमि|f|Sanskrit|The earth|पृथ्वी
Bhavna|भावना|f|Sanskrit|Feeling, thought|मन का भाव
Bela|बेला|f|Hindi|A jasmine flower|एक सुगंधित फूल
Chetan|चेतन|m|Sanskrit|Aware, conscious|सजग, सचेत
Chirag|चिराग|m|Persian|Lamp|दीपक
Chinmay|चिन्मय|m|Sanskrit|Full of awareness|चेतना से पूर्ण
Charu|चारु|f|Sanskrit|Lovely|सुंदर
Chitra|चित्रा|f|Sanskrit|Picture; a bright star|चित्र; एक चमकीला नक्षत्र
Chhaya|छाया|f|Sanskrit|Shade|परछाईं, छाँव
Daksh|दक्ष|m|Sanskrit|Skilled|कुशल
Dev|देव|m|Sanskrit|God|देवता
Dhruv|ध्रुव|m|Sanskrit|Constant; the pole star|अटल; ध्रुव तारा
Deepak|दीपक|m|Sanskrit|Lamp|दीया
Divya|दिव्या|f|Sanskrit|Divine|अलौकिक
Diya|दीया|f|Hindi|Lamp|दीपक
Dhriti|धृति|f|Sanskrit|Steadiness, courage|धीरज, साहस
Damini|दामिनी|f|Sanskrit|Lightning|बिजली
Eklavya|एकलव्य|m|Sanskrit|The devoted archer of the Mahabharata|महाभारत के समर्पित धनुर्धर
Ekansh|एकांश|m|Sanskrit|One part (a modern name)|एक अंश (आधुनिक नाम)
Ekta|एकता|f|Sanskrit|Unity|मेल, एका
Esha|एषा|f|Sanskrit|Wish, desire|इच्छा, चाह
Farhan|फ़रहान|m|Arabic|Joyful|प्रसन्न
Faiz|फ़ैज़|m|Arabic|Grace, generosity|कृपा, उदारता
Falguni|फाल्गुनी|f|Sanskrit|Born in the month of Phalgun|फाल्गुन मास में जन्मी
Farah|फ़राह|f|Arabic|Joy|खुशी
Gaurav|गौरव|m|Sanskrit|Honour, pride|सम्मान, मान
Gautam|गौतम|m|Sanskrit|A name of the Buddha|भगवान बुद्ध का नाम
Girish|गिरीश|m|Sanskrit|Lord of the mountain, Shiva|पर्वत के स्वामी, शिव
Garima|गरिमा|f|Sanskrit|Dignity|मर्यादा, गौरव
Gauri|गौरी|f|Sanskrit|Fair; a name of Parvati|गोरी; माँ पार्वती का नाम
Gayatri|गायत्री|f|Sanskrit|The Vedic metre and mantra; a goddess|वैदिक छंद और मंत्र; देवी
Gita|गीता|f|Sanskrit|Song|गीत
Hari|हरि|m|Sanskrit|A name of Vishnu|भगवान विष्णु का नाम
Harsh|हर्ष|m|Sanskrit|Joy|आनंद
Hemant|हेमंत|m|Sanskrit|The early winter season|शीत से पहले की ऋतु
Harshita|हर्षिता|f|Sanskrit|Full of joy|आनंदित
Hema|हेमा|f|Sanskrit|Golden|सुनहरी
Himani|हिमानी|f|Sanskrit|Snowfield, glacier|हिम का विस्तार
Ishaan|ईशान|m|Sanskrit|Shiva; the north-east|शिव; उत्तर-पूर्व दिशा
Indra|इंद्र|m|Sanskrit|King of the gods|देवताओं के राजा
Indu|इंदु|f|Sanskrit|The Moon|चंद्रमा
Ira|इरा|f|Sanskrit|The earth; Saraswati|पृथ्वी; माँ सरस्वती
Isha|ईशा|f|Sanskrit|One who rules; Durga|स्वामिनी; माँ दुर्गा
Ishita|ईशिता|f|Sanskrit|Greatness, mastery|श्रेष्ठता, प्रभुत्व
Jay|जय|m|Sanskrit|Victory|विजय
Jatin|जतिन|m|Sanskrit|One with matted hair, Shiva|जटाधारी, शिव
Jagdish|जगदीश|m|Sanskrit|Lord of the world|संसार के स्वामी
Jahnavi|जाह्नवी|f|Sanskrit|The river Ganga|गंगा नदी
Jaya|जया|f|Sanskrit|Victory; Durga|विजय; माँ दुर्गा
Jyoti|ज्योति|f|Sanskrit|Light, flame|प्रकाश, लौ
Kabir|कबीर|m|Arabic|Great; the poet-saint|महान; संत कवि
Kartik|कार्तिक|m|Sanskrit|Son of Shiva; a holy month|शिव के पुत्र; एक पवित्र मास
Keshav|केशव|m|Sanskrit|A name of Krishna|श्रीकृष्ण का नाम
Krishna|कृष्ण|m|Sanskrit|Dark; Lord Krishna|श्याम; भगवान कृष्ण
Kamala|कमला|f|Sanskrit|Lotus; Lakshmi|कमल; माँ लक्ष्मी
Kavya|काव्या|f|Sanskrit|Poetry|कविता
Kiara|कियारा|f|Italian|Bright, clear (from Chiara)|उज्ज्वल, स्पष्ट (कियारा, इतालवी)
Kriti|कृति|f|Sanskrit|A work, creation|रचना
Laksh|लक्ष|m|Sanskrit|Aim, target|लक्ष्य, निशाना
Lakshman|लक्ष्मण|m|Sanskrit|One with good marks; brother of Rama|शुभ लक्षणों वाला; राम के भाई
Lalit|ललित|m|Sanskrit|Graceful|मनोहर
Lata|लता|f|Sanskrit|Creeper, vine|बेल
Lavanya|लावण्या|f|Sanskrit|Beauty, grace|सुंदरता, सलोनापन
Lila|लीला|f|Sanskrit|Divine play|दिव्य क्रीड़ा
Madhav|माधव|m|Sanskrit|A name of Krishna; spring|श्रीकृष्ण का नाम; वसंत
Manav|मानव|m|Sanskrit|Human being|मनुष्य
Mayank|मयंक|m|Sanskrit|The Moon|चंद्रमा
Mihir|मिहिर|m|Sanskrit|The Sun|सूर्य
Mohan|मोहन|m|Sanskrit|Charming; Krishna|मन मोहने वाला; श्रीकृष्ण
Madhuri|माधुरी|f|Sanskrit|Sweetness|मिठास
Mahima|महिमा|f|Sanskrit|Greatness|बड़ाई, गौरव
Meera|मीरा|f|Hindi|The poet devoted to Krishna|श्रीकृष्ण की भक्त कवयित्री
Myra|मायरा|f|English|A name made by an English poet, often linked with myrrh|एक अंग्रेज़ कवि का रचा नाम, जिसे अक्सर सुगंधित गोंद (मर्र) से जोड़ा जाता है
Nakul|नकुल|m|Sanskrit|The fourth Pandava|चौथे पांडव
Naveen|नवीन|m|Sanskrit|New|नया
Neel|नील|m|Sanskrit|Dark blue, sapphire|गहरा रंग, नीलम
Nikhil|निखिल|m|Sanskrit|Whole, entire|संपूर्ण
Nandini|नंदिनी|f|Sanskrit|Daughter, one who gives joy|पुत्री, आनंद देने वाली
Navya|नव्या|f|Sanskrit|New, fresh|नई, ताज़ी
Nisha|निशा|f|Sanskrit|Night|रात
Nitya|नित्या|f|Sanskrit|Eternal|सदा रहने वाली
Ojas|ओजस|m|Sanskrit|Vigour, lustre|बल, तेज
Om|ओम|m|Sanskrit|The sacred sound|पवित्र ध्वनि
Omkar|ओंकार|m|Sanskrit|The sound of Om|ओम की ध्वनि
Ojasvi|ओजस्वी|f|Sanskrit|Full of vigour|तेज से भरी
Oviya|ओविया|f|Tamil|Painting, work of art|चित्र, कलाकृति
Parth|पार्थ|m|Sanskrit|Son of Pritha, Arjun|पृथा के पुत्र, अर्जुन
Prakash|प्रकाश|m|Sanskrit|Light|उजाला
Pranav|प्रणव|m|Sanskrit|The syllable Om|ओम का अक्षर
Pallavi|पल्लवी|f|Sanskrit|New leaves, a young shoot|नई कोंपल
Pari|परी|f|Persian|Fairy|परी
Pooja|पूजा|f|Sanskrit|Worship|आराधना
Priya|प्रिया|f|Sanskrit|Beloved|प्यारी
Qasim|क़ासिम|m|Arabic|One who shares out|बाँटने वाला
Rahul|राहुल|m|Sanskrit|The son of the Buddha|भगवान बुद्ध के पुत्र
Rajat|रजत|m|Sanskrit|Silver|चाँदी
Rishi|ऋषि|m|Sanskrit|Sage|मुनि
Rohan|रोहन|m|Sanskrit|Rising, ascending|ऊपर चढ़ता हुआ
Rudra|रुद्र|m|Sanskrit|The fierce form of Shiva|शिव का उग्र रूप
Radhika|राधिका|f|Sanskrit|Radha, beloved of Krishna|राधा, श्रीकृष्ण की प्रिया
Rachna|रचना|f|Sanskrit|Creation|निर्माण, कृति
Ritu|ऋतु|f|Sanskrit|Season|मौसम
Roshni|रोशनी|f|Persian|Light|प्रकाश
Samar|समर|m|Sanskrit|Battle|युद्ध
Shaurya|शौर्य|m|Sanskrit|Valour|वीरता
Shivam|शिवम|m|Sanskrit|Auspicious; of Shiva|कल्याणकारी; शिव का
Siddharth|सिद्धार्थ|m|Sanskrit|One who has reached the aim; the Buddha|जिसने लक्ष्य पा लिया; भगवान बुद्ध
Soham|सोहम|m|Sanskrit|I am That|मैं वही हूँ
Saanvi|सान्वी|f|Sanskrit|A modern name, usually given for Lakshmi|आधुनिक नाम, जिसे प्रायः माँ लक्ष्मी से जोड़ा जाता है
Sara|सारा|f|Hebrew|Princess|राजकुमारी
Shreya|श्रेया|f|Sanskrit|Better, auspicious|श्रेष्ठ, मंगलमयी
Siya|सिया|f|Hindi|Sita|माता सीता
Smriti|स्मृति|f|Sanskrit|Memory|याद
Sneha|स्नेहा|f|Sanskrit|Affection|प्रेम
Tanay|तनय|m|Sanskrit|Son|पुत्र
Tarun|तरुण|m|Sanskrit|Young|युवा
Tejas|तेजस|m|Sanskrit|Radiance|चमक, प्रताप
Tushar|तुषार|m|Sanskrit|Frost, snow|पाला, हिम
Tanvi|तन्वी|f|Sanskrit|Slender, delicate|सुकुमार
Tara|तारा|f|Sanskrit|Star; a goddess|सितारा; देवी
Tripti|तृप्ति|f|Sanskrit|Contentment|संतोष
Uday|उदय|m|Sanskrit|Rise, dawn|उगना, आरंभ
Ujjwal|उज्ज्वल|m|Sanskrit|Bright|चमकदार
Utkarsh|उत्कर्ष|m|Sanskrit|Advancement|उन्नति
Uma|उमा|f|Sanskrit|A name of Parvati|माँ पार्वती का नाम
Urvi|उर्वी|f|Sanskrit|The wide earth|विशाल पृथ्वी
Usha|उषा|f|Sanskrit|Dawn|भोर
Varun|वरुण|m|Sanskrit|God of the waters|जल के देवता
Ved|वेद|m|Sanskrit|Sacred knowledge|पवित्र ज्ञान
Vihaan|विहान|m|Sanskrit|Dawn, morning|भोर, सुबह
Vikram|विक्रम|m|Sanskrit|Valour|पराक्रम
Vivek|विवेक|m|Sanskrit|Discernment|सही-गलत की समझ
Vani|वाणी|f|Sanskrit|Speech; Saraswati|वचन; माँ सरस्वती
Vanya|वन्या|f|Sanskrit|Of the forest|वन की
Varsha|वर्षा|f|Sanskrit|Rain|बारिश
Vidya|विद्या|f|Sanskrit|Learning|ज्ञान
Wasim|वसीम|m|Arabic|Handsome|सुंदर
Wahida|वहीदा|f|Arabic|Unique|अनोखी
Yash|यश|m|Sanskrit|Fame|कीर्ति
Yogesh|योगेश|m|Sanskrit|Lord of yoga|योग के स्वामी
Yuvraj|युवराज|m|Sanskrit|Crown prince|राजकुमार
Yamini|यामिनी|f|Sanskrit|Night|रात
Yashoda|यशोदा|f|Sanskrit|One who gives fame; foster mother of Krishna|यश देने वाली; श्रीकृष्ण की पालक माता
Yukta|युक्ता|f|Sanskrit|Joined, fitting|जुड़ी हुई, उचित
Zaid|ज़ैद|m|Arabic|Increase, growth|बढ़ोतरी
Zain|ज़ैन|m|Arabic|Beauty, grace|सुंदरता
Zara|ज़ारा|f|Arabic|Blossom (from Zahra)|खिलता फूल (ज़हरा से)
Zoya|ज़ोया|f|Greek|Life|जीवन
`;

export const CHILD_NAMES: ChildName[] = LIST.trim().split('\n').map((line) => {
  const [name, nameHi, gender, origin, en, hi] = line.split('|');
  return { name, nameHi, gender: gender === 'm' ? 'male' : 'female', origin, meaning: { en, hi } };
});
