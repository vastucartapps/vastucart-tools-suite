/**
 * Small spelling changes that move a name to a number which suits its owner better.
 *
 * Every change is worked out from the full sum of the letters, the new spelling is written out in full, and
 * it is offered only when it scores higher than the name as it stands.
 */

import { lettersOf, PYTHAGOREAN, rateForPerson, reduce, sumLetters, type BirthNumbers, type Rating } from './core';

export type SpellingOperation = 'double' | 'add' | 'remove';

export interface SpellingChange {
  operation: SpellingOperation;
  letter: string;
  spelling: string;
  fromNumber: number;
  toNumber: number;
  from: Rating;
  to: Rating;
}

// Doubling keeps the sound of the name, a common ending nearly does, dropping a letter does so least.
const ORDER: SpellingOperation[] = ['double', 'add', 'remove'];
const COMMON_ENDINGS = ['A', 'H', 'E', 'I', 'Y', 'N', 'S', 'U', 'O', 'K'];
const VOWELS = 'AEIOU';

const splice = (text: string, at: number, remove: number, insert: string) => text.slice(0, at) + insert + text.slice(at + remove);

export function spellingChanges(name: string, person: BirthNumbers, limit = 6): SpellingChange[] {
  const total = sumLetters(name, PYTHAGOREAN);
  if (total === 0) return [];
  const fromNumber = reduce(total, true);
  const from = rateForPerson(fromNumber, person);
  const upper = name.toUpperCase();
  const letters = [...new Set(lettersOf(name))];
  const changes: SpellingChange[] = [];

  const consider = (operation: SpellingOperation, letter: string, spelling: string) => {
    const toNumber = reduce(sumLetters(spelling, PYTHAGOREAN), true);
    const to = rateForPerson(toNumber, person);
    if (to.points > from.points) changes.push({ operation, letter, spelling, fromNumber, toNumber, from, to });
  };

  for (const letter of letters) {
    const at = upper.indexOf(letter);
    if (at < 0) continue;
    if (upper[at + 1] !== letter) consider('double', letter, splice(name, at + 1, 0, name[at].toLowerCase()));
  }
  for (const letter of COMMON_ENDINGS) consider('add', letter, name + letter.toLowerCase());
  if (lettersOf(name).length > 3) {
    for (const letter of letters) {
      // Only a letter that is written twice running, or a silent H, can go without changing the sound much.
      const twice = upper.indexOf(letter + letter);
      if (twice >= 0) consider('remove', letter, splice(name, twice, 1, ''));
      else if (letter === 'H' && upper.lastIndexOf('H') > 0) consider('remove', 'H', splice(name, upper.lastIndexOf('H'), 1, ''));
    }
  }

  return changes
    .sort((a, b) =>
      b.to.points - a.to.points
      || ORDER.indexOf(a.operation) - ORDER.indexOf(b.operation)
      || Number(VOWELS.includes(b.letter)) - Number(VOWELS.includes(a.letter)))
    .slice(0, limit);
}
