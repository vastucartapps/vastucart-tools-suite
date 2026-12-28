/**
 * The 27 birth stars as marriage matching uses them: animal (yoni), temperament (gana), nadi, and the four
 * sounds with which names begin, one for each quarter.
 */

interface Text { en: string; hi: string }

export type Gana = 'deva' | 'manushya' | 'rakshasa';
export type Nadi = 'adi' | 'madhya' | 'antya';

export interface Star {
  name: Text;
  yoni: string;
  gana: Gana;
  nadi: Nadi;
  sounds: Text[];
}

const LIST = `
Ashwini|अश्विनी|horse|deva|adi|Chu चू,Che चे,Cho चो,La ला
Bharani|भरणी|elephant|manushya|madhya|Li ली,Lu लू,Le ले,Lo लो
Krittika|कृत्तिका|sheep|rakshasa|antya|A अ,I ई,U उ,E ए
Rohini|रोहिणी|serpent|manushya|antya|O ओ,Va वा,Vi वी,Vu वू
Mrigashira|मृगशिरा|serpent|deva|madhya|Ve वे,Vo वो,Ka का,Ki की
Ardra|आर्द्रा|dog|manushya|adi|Ku कू,Gha घ,Nga ङ,Chha छ
Punarvasu|पुनर्वसु|cat|deva|adi|Ke के,Ko को,Ha हा,Hi ही
Pushya|पुष्य|sheep|deva|madhya|Hu हू,He हे,Ho हो,Da डा
Ashlesha|आश्लेषा|cat|rakshasa|antya|Di डी,Du डू,De डे,Do डो
Magha|मघा|rat|rakshasa|antya|Ma मा,Mi मी,Mu मू,Me मे
Purva Phalguni|पूर्वा फाल्गुनी|rat|manushya|madhya|Mo मो,Ta टा,Ti टी,Tu टू
Uttara Phalguni|उत्तरा फाल्गुनी|cow|manushya|adi|Te टे,To टो,Pa पा,Pi पी
Hasta|हस्त|buffalo|deva|adi|Pu पू,Sha ष,Na ण,Tha ठ
Chitra|चित्रा|tiger|rakshasa|madhya|Pe पे,Po पो,Ra रा,Ri री
Swati|स्वाति|buffalo|deva|antya|Ru रू,Re रे,Ro रो,Ta ता
Vishakha|विशाखा|tiger|rakshasa|antya|Ti ती,Tu तू,Te ते,To तो
Anuradha|अनुराधा|deer|deva|madhya|Na ना,Ni नी,Nu नू,Ne ने
Jyeshtha|ज्येष्ठा|deer|rakshasa|adi|No नो,Ya या,Yi यी,Yu यू
Mula|मूल|dog|rakshasa|adi|Ye ये,Yo यो,Bha भा,Bhi भी
Purva Ashadha|पूर्वाषाढ़ा|monkey|manushya|madhya|Bhu भू,Dha धा,Pha फा,Dha ढा
Uttara Ashadha|उत्तराषाढ़ा|mongoose|manushya|antya|Bhe भे,Bho भो,Ja जा,Ji जी
Shravana|श्रवण|monkey|deva|antya|Khi खी,Khu खू,Khe खे,Kho खो
Dhanishtha|धनिष्ठा|lion|rakshasa|madhya|Ga गा,Gi गी,Gu गू,Ge गे
Shatabhisha|शतभिषा|horse|rakshasa|adi|Go गो,Sa सा,Si सी,Su सू
Purva Bhadrapada|पूर्वभाद्रपद|lion|manushya|adi|Se से,So सो,Da दा,Di दी
Uttara Bhadrapada|उत्तरभाद्रपद|cow|manushya|madhya|Du दू,Tha थ,Jha झ,Nya ञ
Revati|रेवती|elephant|deva|antya|De दे,Do दो,Cha चा,Chi ची
`;

export const STARS: Star[] = LIST.trim().split('\n').map((line) => {
  const [en, hi, yoni, gana, nadi, sounds] = line.split('|');
  return {
    name: { en, hi },
    yoni,
    gana: gana as Gana,
    nadi: nadi as Nadi,
    sounds: sounds.split(',').map((sound) => {
      const [latin, devanagari] = sound.split(' ');
      return { en: latin, hi: devanagari };
    }),
  };
});

const QUARTER = 360 / 108;

export interface MoonPlace { sign: number; star: number; quarter: number; degreeInSign: number }

export const moonPlace = (longitude: number): MoonPlace => ({
  sign: Math.floor(longitude / 30),
  star: Math.floor(longitude / (QUARTER * 4)),
  quarter: Math.floor(longitude / QUARTER) % 4,
  degreeInSign: longitude % 30,
});

/** The middle of a quarter: where the Moon is taken to be when only the first sound of the name is known. */
export const longitudeOfQuarter = (star: number, quarter: number) => (star * 4 + quarter + 0.5) * QUARTER;
