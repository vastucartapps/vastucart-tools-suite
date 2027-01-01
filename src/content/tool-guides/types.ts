export type Locale = 'en' | 'hi';
export interface Text { en: string; hi: string }
export type Cell = string | { text: string; href: string };

export interface GuideTable { caption: string; intro?: string; head: string[]; rows: Cell[][]; note?: string }

/** What a tool page explains beyond its form. Every number in it is taken from the engine the tool itself uses. */
export interface Guide {
  example?: { heading: string; steps: string[] };
  tables: GuideTable[];
  sections: { heading: string; paragraphs: string[] }[];
}
export type GuideMaker = (locale: Locale) => Guide;

export const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
export const pick = (locale: Locale) => ({
  /** One of two texts. */
  t: (en: string, hi: string) => (locale === 'hi' ? hi : en),
  /** One side of a bilingual text. */
  p: (text: Text) => text[locale],
});
