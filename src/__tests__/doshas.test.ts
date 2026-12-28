/**
 * Pitra dosha once said yes to 93 people in 100, because Saturn's looks were counted one house off and Rahu
 * was given looks of its own. Kalsarp said "partial" to 62 in 100.
 */
import { describe, expect, it } from 'vitest'
import { calculateFullChart, type FullChartData } from '../lib/astrology'
import { kalsarpOf, pitraOf } from '../lib/astrology/doshas'

const charts: FullChartData[] = Array.from({ length: 3000 }, (_, i) => calculateFullChart({
  year: 1955 + ((i * 17) % 60), month: 1 + ((i * 7) % 12), day: 1 + ((i * 11) % 28), hour: (i * 5) % 24, minute: (i * 13) % 60, latitude: 23, longitude: 77, timezone: 5.5,
}))
const rate = (test: (c: FullChartData) => boolean) => charts.filter(test).length / charts.length
const PLANETS = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn']

describe('Pitra dosha', () => {
  it('needs the Sun with Rahu or Ketu, or Rahu in the 9th', () => {
    for (const c of charts) {
      const p = c.planets
      expect(pitraOf(c).present).toBe(p.sun.house === p.rahu.house || p.sun.house === p.ketu.house || p.rahu.house === 9)
    }
  })
  it('is found in a minority, and strong in very few', () => {
    const [yes, strong] = [rate((c) => pitraOf(c).present), rate((c) => pitraOf(c).grade === 'severe')]
    console.log('pitra', yes, strong)
    expect(yes).toBeGreaterThan(0.15); expect(yes).toBeLessThan(0.32); expect(strong).toBeLessThan(0.05)
  })
})

describe('Kaal Sarp dosha', () => {
  it('forms only when every planet is on one side by degree', () => {
    for (const c of charts) {
      const after = PLANETS.filter((p) => (c.planets[p].longitude - c.planets.rahu.longitude + 360) % 360 < 180).length
      const r = kalsarpOf(c)
      expect(r.present).toBe(after === 0 || after === 7)
      expect(r.outside.length).toBe(Math.min(after, 7 - after))
      if (r.type) expect(r.type.rahuHouse).toBe(c.planets.rahu.house)
      expect(!!r.grade).toBe(r.present)
    }
  })
  it('is uncommon', () => {
    const yes = rate((c) => kalsarpOf(c).present)
    console.log('kalsarp', yes)
    expect(yes).toBeGreaterThan(0.01); expect(yes).toBeLessThan(0.12)
  })
})
