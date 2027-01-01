import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { expect, it } from 'vitest';
import { LIFE_PATH_MEANINGS, calculateLifePath } from '@/lib/numerology/life-path';

/** Follows the imports of every address on the site, so a file no page uses does not count and a file any page uses cannot hide. */
const pages = (dir: string): string[] => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? pages(path) : /^(page|layout|loading|error|not-found|global-error|template)\.tsx$/.test(name) ? [path] : [];
});
const find = (from: string, name: string) => {
  const base = name.startsWith('@/') ? join('src', name.slice(2)) : name.startsWith('.') ? resolve(dirname(from), name) : '';
  return base && ['', '.ts', '.tsx', '/index.ts', '/index.tsx'].map((end) => base + end).find((p) => existsSync(p) && statSync(p).isFile());
};
const used = new Map<string, string>();
const queue = pages('src/app').map((p) => resolve(p));
while (queue.length) {
  const file = queue.pop()!;
  if (used.has(file)) continue;
  const text = /\.tsx?$/.test(file) ? readFileSync(file, 'utf8') : '';
  used.set(file, text);
  for (const m of text.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)) { const next = find(file, m[1]); if (next) queue.push(resolve(next)); }
}
const using = (pattern: RegExp) => [...used].filter(([, text]) => pattern.test(text)).map(([f]) => f.replace(`${process.cwd()}/`, ''));

it('has no page in the old design', () => {
  expect(used.size).toBeGreaterThan(200);
  expect(using(/(deepteal|warmaccent|(?:bg|text|border|from|to|via)-(?:cream|gray|blue|purple|indigo|teal)-\d|pattern-zodiac|shadow-elevation)/)).toEqual([]);
});
it('shows none of the old pictures', () => {
  expect(using(/images\/blog\//)).toEqual([]);
  for (const text of used.values()) for (const m of text.matchAll(/['"`](?:https:\/\/www\.vastucart\.in)?(\/images\/[\w/-]+\.(?:webp|jpg|png))['"`]/g)) expect(existsSync(`public${m[1]}`), m[1]).toBe(true);
});
it('names famous people only under the number their birth date gives', () => {
  const born: Record<string, [number, number, number]> = {
    'Tom Hanks': [9, 7, 1956], 'Martin Luther King Jr.': [15, 1, 1929], 'Lady Gaga': [28, 3, 1986], 'Barack Obama': [4, 8, 1961], 'Jennifer Aniston': [11, 2, 1969], 'Diana Ross': [26, 3, 1944],
    'John Travolta': [18, 2, 1954], 'Snoop Dogg': [20, 10, 1971], 'Christina Aguilera': [18, 12, 1980], 'Oprah Winfrey': [29, 1, 1954], 'Bill Gates': [28, 10, 1955], 'Clint Eastwood': [31, 5, 1930],
    'Angelina Jolie': [4, 6, 1975], 'Mick Jagger': [26, 7, 1943], 'Steven Spielberg': [18, 12, 1946], 'John Lennon': [9, 10, 1940], 'Albert Einstein': [14, 3, 1879], 'Eddie Murphy': [3, 4, 1961],
    'Leonardo DiCaprio': [11, 11, 1974], 'Princess Diana': [1, 7, 1961], 'Johnny Depp': [9, 6, 1963], 'Nelson Mandela': [18, 7, 1918], 'Pablo Picasso': [25, 10, 1881], 'Sandra Bullock': [26, 7, 1964],
    'Mahatma Gandhi': [2, 10, 1869], 'Mother Teresa': [26, 8, 1910], 'Jim Carrey': [17, 1, 1962], 'Bill Clinton': [19, 8, 1946], 'Orlando Bloom': [13, 1, 1977], Mozart: [27, 1, 1756],
    'Paul McCartney': [18, 6, 1942], 'Dalai Lama': [6, 7, 1935], 'Dean Martin': [7, 6, 1917], 'Meryl Streep': [22, 6, 1949],
  };
  for (const [n, m] of Object.entries(LIFE_PATH_MEANINGS)) for (const c of m.celebrities) expect(calculateLifePath(...born[c.name]).lifePathNumber, c.name).toBe(Number(n));
});

it('leaves no blank box in an article: a colour sample shows its colour', () => {
  const posts = pages('src/components/blog/posts').length ? [] : readdirSync('src/components/blog/posts').map((f) => join('src/components/blog/posts', f));
  expect(posts.length).toBeGreaterThan(30);
  for (const file of posts) for (const [tag] of readFileSync(file, 'utf8').matchAll(/<(?:div|span)\b[^>]*>\s*<\/(?:div|span)>/g)) expect(tag, file).toMatch(/style=\{\{ background: /);
});
