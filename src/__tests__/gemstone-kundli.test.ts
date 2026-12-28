/** An Aquarius ascendant was once told both to wear a ruby and to avoid it; the kundli page promised sections it did not have. */
import { describe, expect, it } from 'vitest'
import { calculateGemstoneRecommendation } from '../lib/astrology/gemstone-recommender'
import { buildKundli } from '../lib/astrology/kundli-report'
import { dayParts, limbsAt } from '../lib/astrology/engine/panchang'
import { manglikOf } from '../lib/astrology/manglik'
import type { BirthDetails } from '../lib/astrology'

const NOW = new Date('2026-12-28T06:00:00Z')
const people: BirthDetails[] = Array.from({ length: 300 }, (_, i) => ({
  year: 1955 + (i * 7) % 60, month: 1 + (i * 5) % 12, day: 1 + (i * 11) % 28, hour: (i * 13) % 24, minute: (i * 17) % 60,
  latitude: 9 + (i % 25), longitude: 70 + (i % 20), timezone: 5.5,
}))
const readings = people.map((birth) => ({ birth, r: calculateGemstoneRecommendation(birth, NOW) }))

describe('gemstone advice', () => {
  it('gives every planet exactly one verdict', () => {
    for (const { r } of readings) {
      const all = [r.primary, ...r.others, ...r.neutral, ...r.avoid].map((a) => a.planet)
      expect(all).toHaveLength(7)
      expect(new Set(all).size).toBe(7)
      expect(['good', 'care']).toContain(r.primary.verdict)
    }
  })

  it('follows house rulership for each ascendant', () => {
    const verdicts = new Map<string, Record<string, string>>(readings.map(({ r }) => [r.ascendant.sign.name.en, Object.fromEntries([r.primary, ...r.others, ...r.neutral, ...r.avoid].map((a) => [a.planet, a.verdict]))]))
    expect(verdicts.size).toBe(12)
    // The yogakarakas named in the classical texts.
    for (const [sign, planet] of [['Taurus', 'saturn'], ['Libra', 'saturn'], ['Cancer', 'mars'], ['Leo', 'mars'], ['Capricorn', 'venus'], ['Aquarius', 'venus']]) expect(verdicts.get(sign)![planet]).toBe('good')
    expect(verdicts.get('Aquarius')).toMatchObject({ sun: 'neutral', saturn: 'good', moon: 'avoid', mercury: 'care' })
    expect(verdicts.get('Aries')).toMatchObject({ mars: 'good', sun: 'good', mercury: 'avoid', jupiter: 'care' })
  })

  it('does not give everybody the same stone', () => {
    const share = new Map<string, number>()
    for (const { r } of readings) share.set(r.primary.planet, (share.get(r.primary.planet) ?? 0) + 1)
    expect(share.size).toBe(7)
    expect(Math.max(...share.values()) / readings.length).toBeLessThan(0.3)
  })

  it('offers wearing days in the waxing fortnight, on the right weekday, clear of Rahu Kaal', () => {
    for (const { birth, r } of readings) {
      expect(r.wearingDays).toHaveLength(3)
      for (const { day, from, to } of r.wearingDays) {
        expect(new Date(Date.UTC(day.year, day.month - 1, day.day)).getUTCDay()).toBe(r.primary.stone.weekday)
        expect(limbsAt(from).tithi).toBeLessThan(15)
        expect(to > NOW).toBe(true)
        const { rahuKaal } = dayParts(day, birth)
        expect(+rahuKaal.start >= +to || +rahuKaal.end <= +from).toBe(true)
      }
    }
  })
})

describe('kundli report', () => {
  it('holds every section the page promises, and agrees with the separate tools', () => {
    for (const birth of people.slice(0, 60)) {
      const k = buildKundli(birth, NOW)
      expect(k.doshas.map((d) => d.id)).toEqual(['manglik', 'pitra', 'kalsarp', 'sade-sati'])
      const manglik = manglikOf(k.chart)
      expect(k.doshas[0].present).toBe(manglik.grade !== 'none' && !manglik.cancelled)
      expect(k.chart.moonSign.pada).toBeGreaterThanOrEqual(1)
      expect(Object.keys(k.charts.navamsha.planets)).toHaveLength(9)
      expect(Object.keys(k.charts.dashamsha.planets)).toHaveLength(9)
      expect(k.mahadashas).toHaveLength(9) // one 120-year cycle, not two
      expect(k.career.summary.hi + k.marriage.summary.hi + k.doshas.map((d) => d.detail.hi + d.status.hi).join('')).not.toMatch(/[A-Za-z]/)
    }
  })
})
