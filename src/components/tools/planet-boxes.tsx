import { PLANET_ABBREVIATIONS, PLANET_COLORS, RASHI_NAMES } from '@/lib/astrology/data/kundli-data';
import type { ChartSigns } from '@/lib/astrology/engine/rules';

/** Houses clockwise around the edge of a four by four grid; the middle holds the rising sign. */
const ORDER = [12, 1, 2, 3, 11, 'middle', 4, 10, 5, 9, 8, 7, 6] as const;

/** The plain version of the chart: one numbered box for each house. */
export function PlanetBoxes({ chart, locale }: { chart: ChartSigns; locale: 'en' | 'hi' }) {
  return (
    <div className="grid grid-cols-4 gap-1 border-2 border-gray-800 aspect-square max-w-md mx-auto">
      {ORDER.map((house) => house === 'middle' ? (
        <div key={house} className="col-span-2 row-span-2 border border-gray-400 p-3 flex items-center justify-center bg-deepteal-100 text-center">
          <div>
            <div className="text-lg font-bold text-deepteal-700">{RASHI_NAMES[chart.lagna][locale]}</div>
            <div className="text-sm text-gray-700">{locale === 'en' ? 'Lagna' : 'लग्न'}</div>
          </div>
        </div>
      ) : (
        <div key={house} className={`border border-gray-400 p-2 flex flex-col justify-between ${house === 1 ? 'bg-deepteal-50' : 'bg-gray-50'}`}>
          <span className={`text-xs ${house === 1 ? 'text-deepteal-700 font-bold' : 'text-gray-600'}`}>{house}{house === 1 && (locale === 'en' ? ' (Asc)' : ' (लग्न)')}</span>
          <div className="text-xs font-bold text-center">
            {Object.keys(chart.planets).filter((p) => chart.planets[p] === (chart.lagna + house - 1) % 12).map((p) => (
              <span key={p} className="inline-block mx-0.5" style={{ color: PLANET_COLORS[p] }}>{PLANET_ABBREVIATIONS[p][locale]}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
