/**
 * The Raj Yoga tool once said yes to 96 people in 100, yet never looked at the rulers of the kendra and
 * trikona houses, which is what a Raj Yoga is. Leo and Aquarius ascendants always had a Dhana Yoga.
 */
import { describe, expect, it } from 'vitest'
import { calculateFullChart, type BirthDetails, type FullChartData } from '../lib/astrology'
import { linkBetween, whenActive, yogasOf } from '../lib/astrology/yogas'
import { isCombust, lordOfHouse } from '../lib/astrology/engine/rules'

const births: BirthDetails[] = Array.from({ length: 3000 }, (_, i) => ({
  year: 1955 + ((i * 17) % 60), month: 1 + ((i * 7) % 12), day: 1 + ((i * 11) % 28), hour: (i * 5) % 24, minute: (i * 13) % 60, latitude: 23, longitude: 77, timezone: 5.5,
}))
const charts = births.map((b) => calculateFullChart(b))
const all = charts.map((c) => yogasOf(c))
const rate = (test: (y: ReturnType<typeof yogasOf>, c: FullChartData) => boolean) => all.filter((y, i) => test(y, charts[i])).length / all.length
const has = (id: string) => (y: ReturnType<typeof yogasOf>) => y.some((x) => x.id === id)

describe('yogas', () => {
  it('finds a Kendra Trikona Raj Yoga exactly when such lords are joined', () => {
    charts.forEach((c, i) => {
      const joined = [1, 4, 7, 10].some((k) => [5, 9].some((t) => linkBetween(c, lordOfHouse(c, k), lordOfHouse(c, t))))
      expect(has('kendra_trikona')(all[i])).toBe(joined)
    })
  })

  it('never calls a combust Mercury Budhaditya', () => {
    charts.forEach((c, i) => { if (has('budhaditya')(all[i])) expect(isCombust(c, 'mercury')).toBe(false) })
  })

  it('names every exchange, and each only once', () => {
    charts.forEach((c, i) => {
      const planets = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn'] as const
      let exchanges = 0
      planets.forEach((a, x) => planets.slice(x + 1).forEach((b) => { if (linkBetween(c, a, b) === 'exchange') exchanges++ }))
      expect(all[i].filter((y) => y.category === 'exchange')).toHaveLength(exchanges)
    })
  })

  it('gives each yoga a believable frequency', () => {
    const ids = ['kendra_trikona', 'gaja_kesari', 'budhaditya', 'adhi', 'lakshmi', 'dhana', 'viparita', 'neech_bhang', 'guru_chandal', 'angarak', 'hamsa', 'malavya', 'ruchaka', 'bhadra', 'shasha', 'maha_parivartan', 'khala_parivartan', 'dainya_parivartan']
    const rates = Object.fromEntries(ids.map((id) => [id, rate(has(id))]))
    console.log(JSON.stringify(rates), 'any strong raj', rate((y) => y.some((x) => x.category === 'raj' && x.strength === 'strong')), 'any raj', rate((y) => y.some((x) => x.category === 'raj')))
    for (const id of ids) { expect(rates[id], id).toBeGreaterThan(0); if (id !== 'kendra_trikona') expect(rates[id], id).toBeLessThan(0.4) }
  })

  it('no ascendant is always given a Dhana Yoga', () => {
    for (let sign = 0; sign < 12; sign++) {
      const mine = all.filter((_, i) => charts[i].lagna.sign.index === sign)
      expect(mine.filter(has('dhana')).length / mine.length, `ascendant ${sign}`).toBeLessThan(0.5)
    }
  })

  it('dates each yoga from its own planets, never in the past', () => {
    const today = new Date('2026-12-28T06:00Z')
    births.slice(0, 200).forEach((b, i) => all[i].forEach((yoga) => {
      const when = whenActive(yoga, charts[i], b, today)
      if (!when) return
      expect(yoga.planets as string[]).toContain(when.antardasha)
      expect(when.end.getTime()).toBeGreaterThan(today.getTime())
    }))
  })
})
