import { PLANET_ABBREVIATIONS, PLANET_FULL_NAMES, RASHI_NAMES } from '@/lib/astrology/data/kundli-data';
import type { ChartSigns } from '@/lib/astrology/engine/rules';

/** For each house from the 1st: the middle of its box, where its sign number goes, and how many planets fit on a line. */
const BOXES: [number, number, number, number, number][] = [
  [200, 95, 200, 183, 3], [100, 32, 100, 86, 4], [32, 100, 84, 105, 2], [95, 200, 180, 205, 3],
  [32, 300, 84, 305, 2], [100, 372, 100, 324, 4], [200, 305, 200, 227, 3], [300, 372, 300, 324, 4],
  [368, 300, 316, 305, 2], [305, 200, 220, 205, 3], [368, 100, 316, 105, 2], [300, 32, 300, 86, 4],
];
const LINE = 17;

/** The North Indian chart: houses stay in place, the number in each box is the sign (1 Aries to 12 Pisces). */
export function NorthChart({ chart, title, locale }: { chart: ChartSigns; title: string; locale: 'en' | 'hi' }) {
  const houses = BOXES.map((_, i) => {
    const sign = (chart.lagna + i) % 12;
    return { sign, planets: Object.keys(chart.planets).filter((planet) => chart.planets[planet] === sign) };
  });
  const spoken = houses.filter((h) => h.planets.length).map((h) => `${RASHI_NAMES[h.sign][locale]}: ${h.planets.map((p) => PLANET_FULL_NAMES[p][locale]).join(', ')}`).join('; ');
  return (
    <figure>
      <svg viewBox="-2 -2 404 404" className="w-full max-w-md mx-auto" role="img" aria-label={`${title}. ${locale === 'hi' ? 'लग्न' : 'Rising sign'} ${RASHI_NAMES[chart.lagna][locale]}. ${spoken}`}>
        <rect width="400" height="400" fill="#f5f0e7" />
        <polygon points="200,0 300,100 200,200 100,100" fill="#eadfca" />
        <path d="M0 0H400V400H0ZM0 0L400 400M400 0L0 400M200 0L400 200L200 400L0 200Z" fill="none" stroke="#65363a" strokeWidth="1.5" />
        {houses.map(({ sign, planets }, i) => {
          const [x, y, sx, sy, perLine] = BOXES[i];
          const names = planets.map((p) => PLANET_ABBREVIATIONS[p][locale]);
          const lines = Array.from({ length: Math.ceil(names.length / perLine) }, (_, n) => names.slice(n * perLine, (n + 1) * perLine).join(' '));
          return (
            <g key={i} textAnchor="middle" fill="#432326">
              <text x={sx} y={sy} fontSize="12" fill="#7a4a3c">{sign + 1}</text>
              {lines.map((line, n) => (
                <text key={n} x={x} y={y + 5 + (n - (lines.length - 1) / 2) * LINE} fontSize="15" fontWeight="700">{line}</text>
              ))}
            </g>
          );
        })}
      </svg>
      <figcaption className="text-sm text-[#4a332a] text-center mt-3">{title}</figcaption>
    </figure>
  );
}
