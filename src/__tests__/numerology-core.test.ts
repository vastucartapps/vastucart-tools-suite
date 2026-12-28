import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  birthNumbers, birthNumbersFromText, isRealDate, levelOf, lifePathOf, mulankOf, rateForPerson, reduce, relationOfNumbers, suitedNumbers,
} from '../lib/numerology/core'
import { calculateLifePath } from '../lib/numerology/life-path'
import { calculateLoShuGrid } from '../lib/numerology/lo-shu'
import { calculateBhagyodaya } from '../lib/numerology/bhagyodaya'
import { calculateWealthPrediction } from '../lib/numerology/wealth-predictor'
import { analyzeLoveCompatibility } from '../lib/numerology/love-compatibility'
import { calculateChildNameSuggestions, AVAILABLE_QUALITIES } from '../lib/numerology/childName'
import { spellingChanges } from '../lib/numerology/spelling-changes'
import { calculateNameCorrection } from '../lib/numerology/name-correction'
import { analyzeHouseNumber } from '../lib/vastu/house-number'
import { calculateChaldean } from '../lib/numerology/chaldean'
import { calculateDestiny } from '../lib/numerology/destiny'
import { compoundSense } from '../lib/numerology/chaldean-compound'
import { getAllDirections, getAllRoomTypes, getRoomVastuAdvice } from '../lib/vastu/room-advisor'
import { CELEBRITIES } from '../lib/data/celebrities'
import { CHILD_NAMES } from '../lib/data/child-names'

/** One date for every combination of day, month and a spread of years. */
const DATES: [number, number, number][] = []
for (let year = 1950; year <= 2020; year += 7) for (let month = 1; month <= 12; month++) for (let day = 1; day <= 28; day += 3) DATES.push([day, month, year])

const NOW = new Date(2026, 11, 28)

describe('one set of birth numbers for every tool', () => {
  it('gives the known answers', () => {
    expect(lifePathOf(15, 8, 1990)).toBe(6)
    expect(lifePathOf(15, 8, 1987)).toBe(3)
    expect(mulankOf(29)).toBe(2)
    expect(birthNumbersFromText('1990-08-15')).toEqual({ mulank: 6, lifePath: 6 })
  })

  it('reads the calendar date on the visitor’s own clock', () => {
    expect(birthNumbers(new Date(1990, 7, 15, 0, 0))).toEqual({ mulank: 6, lifePath: 6 })
    expect(birthNumbers(new Date(1990, 7, 15, 23, 59))).toEqual({ mulank: 6, lifePath: 6 })
  })

  it('refuses dates that do not exist', () => {
    expect(isRealDate('2023-02-29')).toBe(false)
    expect(isRealDate('2024-02-29')).toBe(true)
  })

  it('agrees across Life Path, Lo Shu, Bhagyodaya, wealth, love and child names', () => {
    for (const [day, month, year] of DATES) {
      const lifePath = lifePathOf(day, month, year)
      const date = new Date(year, month - 1, day)
      expect(calculateLifePath(day, month, year).lifePathNumber).toBe(lifePath)
      expect(calculateLoShuGrid(date).core).toMatchObject({ mulank: mulankOf(day), bhagyank: reduce(lifePath) })
      expect(calculateBhagyodaya(day, month, year, undefined, NOW).lifePathNumber).toBe(reduce(lifePath))
      expect(calculateWealthPrediction(date, NOW).lifePathNumber).toBe(lifePath)
      expect(analyzeLoveCompatibility('Ram', date, 'Sita', date).partner1.lifePathNumber).toBe(lifePath)
      const parent = { day, month, year }
      expect(calculateChildNameSuggestions({ father: parent, mother: parent, childGender: 'any', desiredQualities: [] }).fatherLifePath).toBe(lifePath)
    }
  })
})

describe('ratings', () => {
  it('always match the points and never leave a person without a suited number', () => {
    for (let mulank = 1; mulank <= 9; mulank++) for (const lifePath of [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33]) {
      const person = { mulank, lifePath }
      expect(suitedNumbers(person).length).toBeGreaterThan(0)
      for (let n = 1; n <= 9; n++) {
        const rating = rateForPerson(n, person)
        expect(rating.points).toBeGreaterThanOrEqual(1)
        expect(rating.points).toBeLessThanOrEqual(rating.outOf)
        expect(rating.level).toBe(levelOf(rating.points, rating.outOf))
        expect(rating.reasons).toHaveLength(2)
      }
    }
  })

  it('counts friendship the same both ways', () => {
    for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) expect(relationOfNumbers(a, b)).toBe(relationOfNumbers(b, a))
  })
})

describe('love compatibility', () => {
  const a = new Date(1990, 7, 15)
  const b = new Date(1992, 2, 9)

  it('is the sum of the areas it shows, and the same in either order', () => {
    for (const [day, month, year] of DATES.slice(0, 200)) {
      const c = new Date(year, month - 1, day)
      const one = analyzeLoveCompatibility('Ram Kumar', a, 'Sita Devi', c)
      const two = analyzeLoveCompatibility('Sita Devi', c, 'Ram Kumar', a)
      expect(one.points).toBe(one.areas.reduce((sum, area) => sum + area.points, 0))
      expect(one.outOf).toBe(8)
      expect(two.points).toBe(one.points)
      expect(one.verdict.en).toContain(`${one.points} out of 8`)
    }
  })

  it('uses the birth dates alone, and says so, for names in Hindi', () => {
    const result = analyzeLoveCompatibility('राम', a, 'सीता', b)
    expect(result.outOf).toBe(4)
    expect(result.namesLeftOut).toBe(true)
  })
})

describe('wealth', () => {
  it('shows a reason for every comparison and only favourable years still ahead', () => {
    for (const [day, month, year] of DATES) {
      const result = calculateWealthPrediction(new Date(year, month - 1, day), NOW)
      expect(result.rating.outOf).toBe(12)
      expect(result.rating.reasons).toHaveLength(6)
      expect(result.favorableYears.length).toBeGreaterThan(0)
      for (const { year: y } of result.favorableYears) expect(y).toBeGreaterThanOrEqual(2026)
      expect(result.overallPrediction.en).toContain(`${result.rating.points} out of 12`)
    }
  })
})

describe('bhagyodaya', () => {
  it('takes the ages from the planets of the two numbers', () => {
    // 15 August 1990: birth number 6 and Life Path 6, both Venus
    const venus = calculateBhagyodaya(15, 8, 1990, undefined, NOW)
    expect(venus.ripenings.map((r) => r.age)).toEqual([25])
    // 1 January 2000: 1 (Sun, 22) and 1+1+2 = 4 (Rahu, 42)
    const two = calculateBhagyodaya(1, 1, 2000, undefined, NOW)
    expect(two.ripenings.map((r) => r.age)).toEqual([22, 42])
    expect(two.nextRise).toMatchObject({ age: 42, year: 2042 })
  })

  it('always names a next year that is not in the past', () => {
    for (const [day, month, year] of DATES) {
      const result = calculateBhagyodaya(day, month, year, undefined, NOW)
      expect(result.nextRise.year).toBeGreaterThanOrEqual(2026)
      expect(result.nextRise.year - year).toBe(result.nextRise.age)
    }
  })

  it('calls no more than about two years in nine favourable after the ages', () => {
    for (const [day, month, year] of DATES) {
      const repeating = calculateBhagyodaya(day, month, year, undefined, NOW).fortuneYears.filter((f) => f.type !== 'ripening')
      expect(repeating.length).toBeLessThanOrEqual(4)
    }
  })
})

describe('child names', () => {
  const father = { day: 15, month: 8, year: 1990 }
  const mother = { day: 9, month: 3, year: 1992 }
  const ask = (more = {}) => calculateChildNameSuggestions({ father, mother, childGender: 'any', desiredQualities: [], ...more })

  it('sorts by rating, and wished-for qualities never change a rating', () => {
    const plain = new Map(ask().nameSuggestions.map((n) => [n.name, n.rating.points]))
    const wished = ask({ desiredQualities: AVAILABLE_QUALITIES.map((q) => q.value) }).nameSuggestions
    for (const list of [ask().nameSuggestions, wished]) {
      const points = list.map((n) => n.rating.points)
      expect(points).toEqual([...points].sort((x, y) => y - x))
    }
    for (const n of wished) if (plain.has(n.name)) expect(n.rating.points).toBe(plain.get(n.name))
  })

  it('has a boy’s and a girl’s name for every letter but Q (boys only) and X', () => {
    for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') for (const childGender of ['male', 'female'] as const) {
      const found = ask({ childGender, preferredStartingLetter: letter }).nameSuggestions.length
      if (letter === 'X' || (letter === 'Q' && childGender === 'female')) expect(found).toBe(0)
      else expect(found, `${letter} ${childGender}`).toBeGreaterThan(0)
    }
  })

  it('lists each name once with every field filled', () => {
    expect(new Set(CHILD_NAMES.map((n) => n.name)).size).toBe(CHILD_NAMES.length)
    for (const n of CHILD_NAMES) {
      expect(n.nameHi).toMatch(/^[\u0900-\u097F]+$/)
      expect(n.meaning.en && n.meaning.hi && n.origin, n.name).toBeTruthy()
    }
  })
})

describe('names and houses', () => {
  it('offers only spellings that score higher', () => {
    for (const name of ['Prashant', 'Neha', 'Vikram Singh', 'Anita Sharma']) for (let mulank = 1; mulank <= 9; mulank++) {
      for (const change of spellingChanges(name, { mulank, lifePath: 5 })) expect(change.to.points).toBeGreaterThan(change.from.points)
    }
  })

  it('does not read a Hindi name as an empty one', () => {
    expect(calculateNameCorrection('प्रशांत', '1990-08-15')).toBeNull()
  })

  it('counts accented letters as their plain letter', () => {
    expect(calculateChaldean('José').finalNumber).toBe(calculateChaldean('Jose').finalNumber)
    expect(calculateDestiny('Renée').destinyNumber).toBe(calculateDestiny('Renee').destinyNumber)
  })

  it('refuses a house with nothing to add up', () => {
    expect(analyzeHouseNumber({ houseNumber: '0' })).toBeNull()
    expect(analyzeHouseNumber({ houseNumber: '---' })).toBeNull()
  })

  it('has a sense for every compound number from 10 to 52', () => {
    for (let n = 10; n <= 52; n++) expect(compoundSense(n), String(n)).not.toBeNull()
  })
})

describe('data', () => {
  it('works out the numbers of well-known people the way the calculators do', () => {
    for (const person of CELEBRITIES) {
      const [year, month, day] = person.birthDate.split('-').map(Number)
      expect(person.lifePathNumber).toBe(calculateLifePath(day, month, year).lifePathNumber)
      expect(person.destinyNumber, person.name).toBe(calculateDestiny(person.name).destinyNumber)
    }
  })

  it('lists a direction as one to avoid exactly when the room says so', () => {
    for (const { type } of getAllRoomTypes()) for (const { direction } of getAllDirections()) {
      const advice = getRoomVastuAdvice({ roomType: type, currentDirection: direction })
      expect(advice.avoidDirections.some((d) => d.direction === direction)).toBe(advice.currentSuitability === 'avoid')
    }
  })
})

describe('no invented scores', () => {
  const read = (file: string) => readFileSync(join(__dirname, '..', file), 'utf8')
  const tools = ['child-name', 'love-compatibility-numerology', 'wealth-money-predictor', 'bhagyodaya-year', 'name-correction', 'business-name', 'house-number', 'lucky-mobile-number', 'lucky-bank-account-number', 'lucky-vehicle-number', 'room-advisor', 'lo-shu-grid']

  it.each(tools)('%s shows no percentage', (tool) => {
    expect(read(`app/[locale]/tools/${tool}/calculator.tsx`)).not.toMatch(/\}%\s*(<|\n)/)
  })

  it('no number tool chooses at random', () => {
    for (const file of ['childName', 'business-name', 'love-compatibility', 'wealth-predictor', 'bhagyodaya', 'name-correction', 'lucky-number', 'lucky-color']) {
      expect(read(`lib/numerology/${file}.ts`), file).not.toContain('Math.random')
    }
  })

  it('no internal colour name reaches the page text', () => {
    for (const loc of ['en', 'hi']) expect(read(`i18n/messages/${loc}.json`)).not.toMatch(/warmaccent|deepteal/)
  })
})
