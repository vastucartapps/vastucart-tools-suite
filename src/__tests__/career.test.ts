/**
 * The career tool once added points to a starting 50 and called the result a percentage, and dated Jupiter's
 * "transit" by rounding the person's age up to a multiple of twelve.
 */
import { describe, expect, it } from 'vitest'
import { calculateCareerPrediction } from '../lib/astrology/career-predictor'
import { readBirth } from '../lib/astrology/birth-entry'
import { calculateFullChart, type BirthDetails } from '../lib/astrology'
import { dashamshaSign, navamshaSign } from '../lib/astrology/divisional'
import { getSiderealSign } from '../lib/astrology/engine/transits'
import { signOf, signOfHouse, lordOfHouse, touchesSign } from '../lib/astrology/engine/rules'
import { YEAR_MS, birthInstant } from '../lib/astrology/engine/periods'

const NOW = new Date('2026-12-28T06:00:00Z')
const people: BirthDetails[] = Array.from({ length: 400 }, (_, i) => ({
  year: 1970 + (i * 7) % 38, month: 1 + (i * 5) % 12, day: 1 + (i * 11) % 28, hour: (i * 13) % 24, minute: (i * 17) % 60,
  latitude: 9 + (i % 25), longitude: 70 + (i % 20), timezone: 5.5,
}))
const readings = people.map((birth) => ({ birth, r: calculateCareerPrediction(birth, NOW) }))
const share = (test: (x: (typeof readings)[number]) => boolean) => readings.filter(test).length / readings.length

describe('career reading', () => {
  it('does not tell everyone the same thing', () => {
    const report = {
      job: share((x) => x.r.careerType.type === 'job'), business: share((x) => x.r.careerType.type === 'business'), both: share((x) => x.r.careerType.type === 'both'), unclear: share((x) => x.r.careerType.type === 'unclear'),
      govStrong: share((x) => x.r.government.level === 'strong'), govFair: share((x) => x.r.government.level === 'fair'),
      jobHigh: share((x) => x.r.timing.job.best?.level === 'high'), jobLow: share((x) => x.r.timing.job.best?.level === 'low'),
      govHigh: share((x) => x.r.timing.government.best?.level === 'high'), changeHigh: share((x) => x.r.timing.change.best?.level === 'high'),
      sameJobGov: share((x) => +x.r.timing.job.best!.start === +x.r.timing.government.best!.start), sameJobChange: share((x) => +x.r.timing.job.best!.start === +x.r.timing.change.best!.start),
    }
    expect(report.job).toBeGreaterThan(0.2)
    expect(report.business).toBeGreaterThan(0.2)
    expect(report.govStrong).toBeLessThan(0.2)
    const first = new Map<string, number>()
    for (const { r } of readings) first.set(r.fields[0].planet, (first.get(r.fields[0].planet) ?? 0) + 1)
    expect(first.size).toBe(9)
    expect(Math.max(...first.values()) / readings.length).toBeLessThan(0.3)
  })

  it('gives only future dates at a working age, and the peak months are real transits', () => {
    for (const { birth, r } of readings) for (const matter of ['job', 'government', 'change'] as const) {
      const { periods, best } = r.timing[matter]
      expect(periods.length).toBeGreaterThan(0)
      expect(periods).toContain(best)
      for (const p of periods) {
        expect(+p.start).toBeGreaterThanOrEqual(+NOW)
        expect((+p.start - +birthInstant(birth)) / YEAR_MS).toBeGreaterThan(17.9)
        expect(p.reason.en).not.toMatch(/undefined|NaN/)
      }
      const peak = best!.peak
      if (peak && matter === 'job') {
        const middle = new Date((+peak.start + +peak.end) / 2)
        const targets = [signOfHouse(r.chartData, 10), signOf(r.chartData, lordOfHouse(r.chartData, 10))]
        for (const planet of ['jupiter', 'saturn']) expect(targets.some((s) => touchesSign(planet, getSiderealSign(planet, middle), s))).toBe(true)
      }
    }
  })

  it('says nothing in Hindi with an English planet name', () => {
    for (const { r } of readings.slice(0, 60)) {
      const hindi = [r.summary.hi, ...r.strengths.map((s) => s.hi), ...r.challenges.map((s) => s.hi), ...r.fields.map((f) => f.reason.hi), ...r.government.signs.map((s) => s.hi), ...r.timing.change.periods.map((p) => p.reason.hi)].join(' ')
      expect(hindi).not.toMatch(/[A-Za-z]/)
    }
  })
})

describe('divisional charts', () => {
  it('follow the classical starting signs', () => {
    // Navamsha: fire signs start from Aries, earth from Capricorn, air from Libra, water from Cancer.
    expect([0, 30, 60, 90].map((x) => navamshaSign(x + 0.01))).toEqual([0, 9, 6, 3])
    expect(navamshaSign(29.99)).toBe(8)
    // Dashamsha: odd signs start from themselves, even signs from the 9th.
    expect([0, 30, 60, 90].map((x) => dashamshaSign(x + 0.01))).toEqual([0, 9, 2, 11])
    expect(dashamshaSign(29.99)).toBe(9)
  })
})

describe('the shared birth form', () => {
  const place = { lat: 28.6, lng: 77.2, tz: 5.5 } as Parameters<typeof readBirth>[0]['place']
  const full = { date: new Date(1990, 4, 15), hour: '08', minute: '30', place }
  it('never fills in a birth time by itself', () => {
    expect(readBirth({ ...full, hour: '' }, 'en', NOW).error).toContain('birth time')
    expect(readBirth({ ...full, minute: '' }, 'hi', NOW).birth).toBeNull()
    expect(readBirth({ ...full, hour: '', minute: '', timeUnknown: true }, 'en', NOW).birth).toMatchObject({ hour: 12, minute: 0 })
    expect(readBirth(full, 'en', NOW).birth).toMatchObject({ year: 1990, month: 5, day: 15, hour: 8, minute: 30 })
  })
  it('refuses a birth in the future', () => {
    expect(readBirth({ ...full, date: new Date(2030, 0, 1) }, 'en', NOW).birth).toBeNull()
  })
  it('gives the same dasha wherever the reader is', () => {
    const birth = readBirth(full, 'en', NOW).birth!
    const before = process.env.TZ
    const starts = ['Asia/Kolkata', 'America/New_York', 'UTC'].map((tz) => { process.env.TZ = tz; return +calculateFullChart(birth).dasha.mahadasha!.startDate })
    process.env.TZ = before
    expect(new Set(starts).size).toBe(1)
  })
})
