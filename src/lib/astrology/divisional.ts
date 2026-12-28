/** Divisional charts: the same planets, read through a finer division of each sign. */

import type { FullChartData } from './index';
import type { ChartSigns } from './engine/rules';

const PART = 1e-9;
/** Navamsha: ninths of a sign, counted without a break from Aries. */
export const navamshaSign = (longitude: number) => Math.floor(longitude / (30 / 9) + PART) % 12;

/** Dashamsha: tenths of a sign, counted from the sign itself when it is odd and from the 9th from it when even. */
export function dashamshaSign(longitude: number): number {
  const sign = Math.floor(longitude / 30);
  const part = Math.floor((longitude % 30) / 3 + PART);
  return (sign + (sign % 2 === 0 ? 0 : 8) + part) % 12;
}

function divide(chart: FullChartData, by: (longitude: number) => number): ChartSigns {
  return { lagna: by(chart.lagna.ascendant), planets: Object.fromEntries(Object.entries(chart.planets).map(([p, { longitude }]) => [p, by(longitude)])) };
}

export const rashiChart = (chart: FullChartData) => divide(chart, (longitude) => Math.floor(longitude / 30));
export const navamshaChart = (chart: FullChartData) => divide(chart, navamshaSign);
export const dashamshaChart = (chart: FullChartData) => divide(chart, dashamshaSign);
