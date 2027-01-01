import { PLANET_ABBREVIATIONS, RASHI_NAMES } from '@/lib/astrology/data/kundli-data';
import type { ChartSigns } from '@/lib/astrology/engine/rules';

/** Fixed South Indian (Dravida) grid coordinates: [signIndex, col (0-3), row (0-3)] */
const SOUTH_CELLS: Array<[number, number, number]> = [
  [11, 0, 0], [0, 1, 0], [1, 2, 0], [2, 3, 0],
  [10, 0, 1],                       [3, 3, 1],
  [9, 0, 2],                        [4, 3, 2],
  [8, 0, 3], [7, 1, 3], [6, 2, 3], [5, 3, 3],
];

export function SouthIndianChart({
  chart,
  title,
  locale,
}: {
  chart: ChartSigns;
  title: string;
  locale: 'en' | 'hi';
}) {
  return (
    <figure>
      <svg
        viewBox="-2 -2 404 404"
        className="w-full max-w-md mx-auto"
        role="img"
        aria-label={`${title}. ${locale === 'hi' ? 'लग्न' : 'Rising sign'} ${RASHI_NAMES[chart.lagna][locale]}`}
      >
        <rect width="400" height="400" fill="#f7efe1" stroke="#65363a" strokeWidth="2" />
        {/* Center label */}
        <rect x="100" y="100" width="200" height="200" fill="#efe2ca" stroke="#b08d57" strokeWidth="1.2" />
        <text x="200" y="192" textAnchor="middle" fontSize="14" fontWeight="700" fill="#432326">
          {title}
        </text>
        <text x="200" y="216" textAnchor="middle" fontSize="12" fill="#7a4a3c">
          {locale === 'hi' ? 'लग्न: ' : 'Asc: '}{RASHI_NAMES[chart.lagna][locale]}
        </text>

        {SOUTH_CELLS.map(([sign, col, row]) => {
          const x = col * 100;
          const y = row * 100;
          const isLagna = sign === chart.lagna;
          const planets = Object.keys(chart.planets)
            .filter((p) => chart.planets[p] === sign)
            .map((p) => PLANET_ABBREVIATIONS[p][locale]);
          const line1 = planets.slice(0, 3).join(' ');
          const line2 = planets.slice(3, 6).join(' ');
          const line3 = planets.slice(6).join(' ');
          return (
            <g key={sign}>
              <rect
                x={x}
                y={y}
                width="100"
                height="100"
                fill={isLagna ? '#e6d2b0' : '#fcf7ee'}
                stroke="#65363a"
                strokeWidth="1.4"
              />
              {isLagna && (
                <path d={`M${x} ${y + 18} L${x + 18} ${y}`} stroke="#8d3f2e" strokeWidth="1.8" />
              )}
              <text x={x + 8} y={y + 18} fontSize="10" fontWeight="700" fill="#7a4a3c">
                {RASHI_NAMES[sign][locale].slice(0, 3)}
              </text>
              {isLagna && (
                <text x={x + 92} y={y + 18} textAnchor="end" fontSize="9.5" fontWeight="700" fill="#6b2227">
                  {locale === 'hi' ? 'ल' : 'Asc'}
                </text>
              )}
              {line1 && (
                <text x={x + 50} y={y + (line2 ? 48 : 58)} textAnchor="middle" fontSize="14" fontWeight="700" fill="#432326">
                  {line1}
                </text>
              )}
              {line2 && (
                <text x={x + 50} y={y + 68} textAnchor="middle" fontSize="14" fontWeight="700" fill="#432326">
                  {line2}
                </text>
              )}
              {line3 && (
                <text x={x + 50} y={y + 86} textAnchor="middle" fontSize="14" fontWeight="700" fill="#432326">
                  {line3}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption className="text-sm text-[#4a332a] text-center mt-3">{title}</figcaption>
    </figure>
  );
}
