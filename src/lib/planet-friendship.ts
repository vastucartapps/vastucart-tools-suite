/**
 * Natural friendship between the planets (Brihat Parashara Hora Shastra, naisargika maitri).
 *
 * Marriage matching and every number tool read this one table. Six different versions of it used to live in
 * the number tools, so two of our own pages could call the same pair friends and enemies.
 */

export type Feeling = 'friend' | 'neutral' | 'enemy';

const FRIENDS: Record<string, readonly string[]> = {
  sun: ['moon', 'mars', 'jupiter'],
  moon: ['sun', 'mercury'],
  mars: ['sun', 'moon', 'jupiter'],
  mercury: ['sun', 'venus'],
  jupiter: ['sun', 'moon', 'mars'],
  venus: ['mercury', 'saturn'],
  saturn: ['mercury', 'venus'],
  // The nodes are not in Parashara's list. Later practice gives them the friends of Saturn and Mars.
  rahu: ['mercury', 'venus', 'saturn'],
  ketu: ['mars', 'venus', 'saturn'],
};

const ENEMIES: Record<string, readonly string[]> = {
  sun: ['venus', 'saturn', 'rahu', 'ketu'],
  moon: ['rahu', 'ketu'],
  mars: ['mercury', 'rahu'],
  mercury: ['moon'],
  jupiter: ['mercury', 'venus'],
  venus: ['sun', 'moon'],
  saturn: ['sun', 'moon', 'mars'],
  rahu: ['sun', 'moon', 'mars'],
  ketu: ['sun', 'moon'],
};

/** How one planet feels about another. It need not be returned. */
export function feels(planet: string, about: string): Feeling {
  if (planet === about || FRIENDS[planet].includes(about)) return 'friend';
  return ENEMIES[planet].includes(about) ? 'enemy' : 'neutral';
}

/** Both sides together: one enemy outweighs a neutral, and a friend against an enemy comes out neutral. */
export function relationBetween(a: string, b: string): Feeling {
  const value = { friend: 1, neutral: 0, enemy: -1 };
  const sum = value[feels(a, b)] + value[feels(b, a)];
  return sum > 0 ? 'friend' : sum < 0 ? 'enemy' : 'neutral';
}
