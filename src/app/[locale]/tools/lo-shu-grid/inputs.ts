export const LO_SHU_TOOL = 'lo-shu-grid';

export interface LoShuInputs {
  /** YYYY-MM-DD */
  birthDate: string;
}

/** What each cell of the square stands for. */
export const GRID_LABELS = {
  '0-0': { en: 'Prosperity', hi: 'समृद्धि', num: 4 },
  '0-1': { en: 'Fame', hi: 'प्रसिद्धि', num: 9 },
  '0-2': { en: 'Relationships', hi: 'संबंध', num: 2 },
  '1-0': { en: 'Family', hi: 'परिवार', num: 3 },
  '1-1': { en: 'Health', hi: 'स्वास्थ्य', num: 5 },
  '1-2': { en: 'Creativity', hi: 'रचनात्मकता', num: 7 },
  '2-0': { en: 'Knowledge', hi: 'ज्ञान', num: 8 },
  '2-1': { en: 'Career', hi: 'करियर', num: 1 },
  '2-2': { en: 'Helpful People', hi: 'सहायक लोग', num: 6 },
};
