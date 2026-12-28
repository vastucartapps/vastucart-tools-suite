/** Everything the kundli page shows: the chart, its divisions, doshas, yogas, and the career and marriage readings. */

import { calculateFullChart, calculateMahadashas, type BirthDetails } from './index';
import { calculateCareerPrediction } from './career-predictor';
import { analyseSadeSati } from './data/sadesati-data';
import { dashamshaChart, navamshaChart, rashiChart } from './divisional';
import { kalsarpOf, pitraOf, type Grade } from './doshas';
import { birthInstant } from './engine/periods';
import { MANGLIK_TEXT, manglikOf } from './manglik';
import { calculateMarriageTiming } from './marriage-timing';
import { whenActive, yogasOf } from './yogas';

interface Text { en: string; hi: string }
export interface DoshaLine { id: string; name: Text; present: boolean; status: Text; detail: Text; link: string }

const GRADE: Record<Grade, Text> = { mild: { en: 'Mild', hi: 'हल्का' }, moderate: { en: 'Moderate', hi: 'मध्यम' }, severe: { en: 'Strong', hi: 'प्रबल' } };
const NOT_PRESENT: Text = { en: 'Not present', hi: 'नहीं है' };

const day = (date: Date, lang: 'en' | 'hi') => date.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

export function buildKundli(birth: BirthDetails, now: Date = new Date()) {
  const chart = calculateFullChart(birth);
  const manglik = manglikOf(chart);
  const pitra = pitraOf(chart);
  const kalsarp = kalsarpOf(chart);
  const sadeSati = analyseSadeSati(chart.moonSign.sign.index, now);
  const saturn = sadeSati.current ?? sadeSati.next;

  const doshas: DoshaLine[] = [
    {
      id: 'manglik', name: { en: 'Manglik Dosha', hi: 'मांगलिक दोष' }, link: '/tools/manglik', present: manglik.grade !== 'none' && !manglik.cancelled,
      status: MANGLIK_TEXT[manglik.cancelled ? 'cancelled' : manglik.grade].title, detail: MANGLIK_TEXT[manglik.cancelled ? 'cancelled' : manglik.grade].text,
    },
    {
      id: 'pitra', name: { en: 'Pitra Dosha', hi: 'पितृ दोष' }, link: '/tools/pitra-dosha', present: pitra.present, status: pitra.grade ? GRADE[pitra.grade] : NOT_PRESENT,
      detail: pitra.present
        ? { en: 'The Sun, the 9th house or its lord is joined by Rahu, Ketu or Saturn.', hi: 'सूर्य, 9वें भाव या उसके स्वामी के साथ राहु, केतु या शनि का संबंध है।' }
        : { en: 'None of the main signs around the Sun and the 9th house is formed.', hi: 'सूर्य और 9वें भाव से जुड़ा कोई मुख्य संकेत नहीं बना।' },
    },
    {
      id: 'kalsarp', name: { en: 'Kaal Sarp Dosha', hi: 'काल सर्प दोष' }, link: '/tools/kalsarp-dosha', present: kalsarp.present, status: kalsarp.grade ? GRADE[kalsarp.grade] : NOT_PRESENT,
      detail: kalsarp.present
        ? { en: 'All seven planets lie on one side of the line between Rahu and Ketu.', hi: 'सातों ग्रह राहु और केतु की रेखा के एक ही ओर हैं।' }
        : { en: 'Planets lie on both sides of the line between Rahu and Ketu.', hi: 'ग्रह राहु और केतु की रेखा के दोनों ओर हैं।' },
    },
    {
      id: 'sade-sati', name: { en: 'Sade Sati', hi: 'साढ़े साती' }, link: '/tools/sade-sati', present: sadeSati.current !== null,
      status: sadeSati.current ? { en: 'Running now', hi: 'अभी चल रही है' } : { en: 'Not running', hi: 'अभी नहीं है' },
      detail: sadeSati.current
        ? { en: `From ${day(saturn.start, 'en')} to ${day(saturn.end, 'en')}.`, hi: `${day(saturn.start, 'hi')} से ${day(saturn.end, 'hi')} तक।` }
        : { en: `The next one runs from ${day(saturn.start, 'en')} to ${day(saturn.end, 'en')}.`, hi: `अगली साढ़े साती ${day(saturn.start, 'hi')} से ${day(saturn.end, 'hi')} तक रहेगी।` },
    },
  ];

  return {
    chart,
    charts: { rashi: rashiChart(chart), navamsha: navamshaChart(chart), dashamsha: dashamshaChart(chart) },
    doshas,
    yogas: yogasOf(chart).filter((y) => y.strength !== 'weak').map((yoga) => ({ yoga, when: whenActive(yoga, chart, birth, now) })),
    mahadashas: calculateMahadashas(chart.moonSign.moonLongitude, birthInstant(birth)).slice(0, 9),
    career: calculateCareerPrediction(birth, now),
    marriage: calculateMarriageTiming(birth, now),
  };
}

export type KundliReport = ReturnType<typeof buildKundli>;
