/**
 * The muhurat finder once numbered the almanac one place off, so it praised Chaturthi and Navami and rejected
 * Panchami, called a harmless karana Bhadra, and recommended windows with Rahu Kaal inside them. It offered
 * marriage on the page and had none in the list.
 *
 * The reference values are the published day pages and marriage list for New Delhi at drikpanchang.com,
 * read on 28 December 2026.
 */
import { describe, expect, it } from 'vitest'
import { findMuhurats } from '../lib/astrology/engine/muhurat'
import { dayParts, limbNames, limbsAt, lunarMonthAt, splitByLimbs, type Day } from '../lib/astrology/engine/panchang'
import { MUHURAT_RULES } from '../lib/astrology/data/muhurat-rules'

const DELHI = { latitude: 28.6139, longitude: 77.209, timezone: 5.5 }
const at = (text: string) => new Date(`${text}+05:30`)
const minutesApart = (a: Date, b: Date) => Math.abs(a.getTime() - b.getTime()) / 60_000

const DAYS: { day: Day; sunrise: string; sunset: string; rahu: string; yama: string; gulika: string; abhijit: string; ends: [('tithi' | 'nakshatra' | 'yoga' | 'karana'), string, string][] }[] = [
  {
    day: { year: 2026, month: 12, day: 28 }, sunrise: '2026-12-28T07:13', sunset: '2026-12-28T17:33',
    rahu: '2026-12-28T08:30', yama: '2026-12-28T11:05', gulika: '2026-12-28T13:40', abhijit: '2026-12-28T12:02',
    ends: [['tithi', 'Panchami', '2026-12-28T14:57'], ['nakshatra', 'Magha', '2026-12-28T16:32'], ['yoga', 'Priti', '2026-12-28T17:55'], ['karana', 'Taitila', '2026-12-28T14:57']],
  },
  {
    day: { year: 2027, month: 2, day: 20 }, sunrise: '2027-02-20T06:55', sunset: '2027-02-20T18:15',
    rahu: '2027-02-20T09:45', yama: '2027-02-20T14:00', gulika: '2027-02-20T06:55', abhijit: '2027-02-20T12:12',
    ends: [['tithi', 'Chaturdashi', '2027-02-20T07:59'], ['nakshatra', 'Ashlesha', '2027-02-20T16:07'], ['yoga', 'Shobhana', '2027-02-20T15:08'], ['karana', 'Vanija', '2027-02-20T07:59'], ['karana', 'Vishti', '2027-02-20T18:24']],
  },
]

/** Published marriage dates of 2027, by month. */
const WEDDINGS: Record<number, number[]> = {
  1: [15, 18, 19, 20, 24, 26, 27, 30, 31], 2: [2, 3, 9, 10, 11, 14, 15, 21, 22, 25, 26, 27, 28], 3: [1, 2, 3, 4, 9, 10, 14],
  4: [18, 19, 21, 23, 24, 25, 26, 27, 28], 5: [4, 7, 9, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 30, 31],
  6: [1, 5, 9, 10, 11, 12, 13, 15, 16, 17, 19, 20, 21, 26, 27, 28], 7: [1, 7, 8, 9, 11, 12], 8: [], 9: [], 10: [],
  11: [10, 11, 15, 16, 20, 21, 23, 24, 25, 26, 29], 12: [2, 7, 8, 9, 12, 13, 14],
}

describe('the almanac', () => {
  for (const d of DAYS) it(`matches the published page for ${d.day.day}/${d.day.month}/${d.day.year}`, () => {
    const p = dayParts(d.day, DELHI)
    for (const [mine, published] of [[p.sunrise, d.sunrise], [p.sunset, d.sunset], [p.rahuKaal.start, d.rahu], [p.yamaganda.start, d.yama], [p.gulika.start, d.gulika], [p.abhijit.start, d.abhijit]] as const) {
      expect(minutesApart(mine, at(published)), published).toBeLessThanOrEqual(3)
    }
    const pieces = splitByLimbs({ start: p.sunrise, end: new Date(p.sunrise.getTime() + 24 * 3_600_000) })
    for (const [limb, name, end] of d.ends) {
      const mine = pieces.filter((x) => limbNames(x.limbs)[limb].name.en === name).at(-1)
      expect(mine, `${limb} ${name}`).toBeDefined()
      expect(minutesApart(mine!.end, at(end)), `${limb} ${name}`).toBeLessThanOrEqual(3)
    }
  })

  it('knows the lunar months and the extra month of 2026', () => {
    expect(lunarMonthAt(at('2026-05-25T12:00'))).toEqual({ index: 2, adhika: true })
    expect(lunarMonthAt(at('2027-04-10T12:00'))).toEqual({ index: 0, adhika: false })
  })
})

describe('muhurats', () => {
  const start = at('2027-01-01T00:00')

  it('marriage dates are all in the published list for the year', () => {
    const found = new Set(findMuhurats('marriage', start, 365, DELHI).map((m) => `${m.day.month}-${m.day.day}`))
    const published = new Set(Object.entries(WEDDINGS).flatMap(([month, days]) => days.map((day) => `${month}-${day}`)))
    const extra = [...found].filter((d) => !published.has(d))
    // 8 May: every limb is acceptable from 02:37 to dawn on the 9th. The list has the same star from dawn.
    expect(extra).toEqual(['5-8'])
    // The list also takes Chaturthi, Navami and Chaturdashi, which are left out here.
    expect(found.size).toBeGreaterThan(75)
  })

  it('no window touches Rahu Kaal, Yamaganda, Gulika, Bhadra or a tithi to avoid', () => {
    for (const { id } of MUHURAT_RULES.filter((r) => r.id !== 'abhijit')) for (const m of findMuhurats(id, start, 120, DELHI)) {
      for (const bad of [m.parts.rahuKaal, m.parts.yamaganda, m.parts.gulika]) expect(m.start < bad.end && m.end > bad.start).toBe(false)
      for (const moment of [m.start.getTime() + 60_000, (m.start.getTime() + m.end.getTime()) / 2, m.end.getTime() - 60_000]) {
        const names = limbNames(limbsAt(new Date(moment)))
        expect(names.karana.name.en).not.toBe('Vishti')
        expect(['Chaturthi', 'Navami', 'Chaturdashi', 'Amavasya']).not.toContain(names.tithi.name.en)
        expect(names.yoga.nature).not.toBe('inauspicious')
      }
    }
  })

  it('every purpose has windows in a normal year, and today starts from now', () => {
    for (const { id } of MUHURAT_RULES) expect(findMuhurats(id, start, 365, DELHI).length, id).toBeGreaterThan(5)
    const now = at('2027-01-05T12:30')
    for (const m of findMuhurats('abhijit', now, 3, DELHI)) expect(m.end.getTime()).toBeGreaterThan(now.getTime())
  })

  it('finds 60 days quickly for any city', () => {
    const south = { latitude: 8.52, longitude: 76.94, timezone: 5.5 }
    const t = performance.now(); findMuhurats('business-start', start, 60, south)
    expect(performance.now() - t).toBeLessThan(3000)
  })
})
