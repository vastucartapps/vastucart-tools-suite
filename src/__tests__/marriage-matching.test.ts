/**
 * The matching page once had the wrong animal for 22 of 27 birth stars, the wrong temperament for 12, and
 * called a couple with 24.5 points "Not Recommended". The Manglik verdict was wrong for one chart in four.
 */
import { describe, expect, it } from 'vitest'
import { matchMoons } from '../lib/astrology/guna-milan'
import { manglikOf, manglikPair, MANGLIK_HOUSES } from '../lib/astrology/manglik'
import { longitudeOfQuarter, moonPlace, STARS } from '../lib/astrology/engine/stars'
import { NAKSHATRA_MEANINGS } from '../lib/astrology/data/nakshatra-meanings'
import { calculateFullChart, type FullChartData } from '../lib/astrology'

const QUARTERS = Array.from({ length: 108 }, (_, i) => longitudeOfQuarter(Math.floor(i / 4), i % 4))
const koota = (groom: number, bride: number, id: string) => matchMoons(groom, bride).kootas.find((k) => k.id === id)!

describe('birth stars', () => {
  it('agree with the Nakshatra page on name, animal, temperament and nadi', () => {
    const nadi = { adi: 'Vata', madhya: 'Pitta', antya: 'Kapha' }
    STARS.forEach((star, i) => {
      const page = NAKSHATRA_MEANINGS[i]
      expect(page.name.hi && page.animal.en.toLowerCase(), star.name.en).toContain(star.yoni)
      expect(page.gana.en.toLowerCase()).toContain(star.gana)
      expect(page.nadi.en).toBe(nadi[star.nadi])
    })
  })

  it('give 108 different sounds, one for each quarter', () => {
    const sounds = STARS.flatMap((star) => star.sounds.map((sound) => sound.hi))
    expect(new Set(sounds).size).toBe(108)
    QUARTERS.forEach((longitude, i) => expect(moonPlace(longitude)).toMatchObject({ star: Math.floor(i / 4), quarter: i % 4, sign: Math.floor(i / 9) }))
  })
})

describe('36 points', () => {
  it('stay inside each limit for all 11,664 pairs, and the level always fits the total', () => {
    for (const g of QUARTERS) for (const b of QUARTERS) {
      const r = matchMoons(g, b)
      for (const k of r.kootas) if (!(k.points >= 0 && k.points <= k.maxPoints)) throw new Error(`${k.id} ${k.points}`)
      const total = r.kootas.reduce((sum, k) => sum + k.points, 0)
      if (total !== r.total) throw new Error('total')
      const openNadi = r.doshas.some((d) => d.id === 'nadi' && !d.exceptions.length)
      const level = total >= 33 ? 'excellent' : total >= 25 ? 'good' : total >= 18 ? 'acceptable' : 'low'
      if (r.level !== (openNadi && total >= 25 ? 'acceptable' : level)) throw new Error(`${total} ${r.level}`)
    }
    expect(matchMoons(0, 0).kootas.reduce((sum, k) => sum + k.maxPoints, 0)).toBe(36)
  })

  it('follow the tables', () => {
    const [ashwini, rohini, hasta, anuradha, pushya] = [0, 3, 12, 16, 7].map((star) => longitudeOfQuarter(star, 1))
    expect(koota(ashwini, hasta, 'yoni').points).toBe(0) // horse and buffalo
    expect(koota(pushya, ashwini, 'varna').points).toBe(1) // Brahmin groom, Kshatriya bride
    expect(koota(ashwini, pushya, 'varna').points).toBe(0)
    expect(koota(ashwini, rohini, 'gana').points).toBe(5) // Deva groom, Manushya bride
    expect(koota(rohini, ashwini, 'gana').points).toBe(6)
    expect(koota(ashwini, anuradha, 'maitri').points).toBe(5) // both ruled by Mars
  })

  it('count tara both ways, so either order gives the same', () => {
    for (let a = 0; a < 27; a++) for (let b = 0; b < 27; b++) {
      expect(koota(longitudeOfQuarter(a, 0), longitudeOfQuarter(b, 0), 'tara').points).toBe(koota(longitudeOfQuarter(b, 0), longitudeOfQuarter(a, 0), 'tara').points)
    }
  })

  it('cancel Bhakoot for one lord and Nadi for one star in different quarters', () => {
    // Aries and Scorpio stand 6 and 8 apart, both ruled by Mars
    expect(matchMoons(5, 215).doshas.find((d) => d.id === 'bhakoot')!.exceptions).toHaveLength(1)
    const same = matchMoons(longitudeOfQuarter(3, 0), longitudeOfQuarter(3, 2)).doshas.find((d) => d.id === 'nadi')!
    expect(same.exceptions).toHaveLength(1)
    expect(matchMoons(longitudeOfQuarter(3, 0), longitudeOfQuarter(3, 0)).doshas.find((d) => d.id === 'nadi')!.exceptions).toHaveLength(0)
  })
})

describe('Manglik', () => {
  const charts: FullChartData[] = Array.from({ length: 1500 }, (_, i) => calculateFullChart({
    year: 1960 + (i % 50), month: 1 + ((i * 7) % 12), day: 1 + ((i * 11) % 28), hour: (i * 5) % 24, minute: (i * 13) % 60, latitude: 26.9, longitude: 75.8, timezone: 5.5,
  }))

  it('grades by the number of references and cancels only for a stated reason', () => {
    for (const chart of charts) {
      const m = manglikOf(chart)
      expect(m.marks[0].house).toBe(chart.planets.mars.house)
      for (const mark of m.marks) expect(mark.counts).toBe(MANGLIK_HOUSES.includes(mark.house))
      expect(['none', 'mild', 'medium', 'full'].indexOf(m.grade)).toBe(m.marks.filter((mark) => mark.counts).length)
      expect(m.cancelled).toBe(m.cancellations.length > 0)
    }
  })

  it('sees Jupiter only where Jupiter looks: the 5th, 7th and 9th', () => {
    for (const chart of charts) {
      const said = manglikOf(chart).cancellations.some((c) => c.en === 'Jupiter looks at Mars')
      const away = ((chart.planets.mars.sign.index - chart.planets.jupiter.sign.index + 12) % 12) + 1
      if (manglikOf(chart).grade !== 'none') expect(said).toBe([5, 7, 9].includes(away))
    }
  })

  it('does not call most people strongly Manglik', () => {
    const rate = (test: (m: ReturnType<typeof manglikOf>) => boolean) => charts.filter((c) => test(manglikOf(c))).length / charts.length
    console.log('manglik lagna', rate((m) => m.marks[0].counts), 'any', rate((m) => m.grade !== 'none'), 'full', rate((m) => m.grade === 'full'), 'full or medium still counting', rate((m) => !m.cancelled && ['medium', 'full'].includes(m.grade)))
    expect(rate((m) => !m.cancelled && m.grade === 'full')).toBeLessThan(0.2)
  })

  it('compares a couple the same way round', () => {
    for (let i = 0; i < 400; i++) expect(manglikPair(manglikOf(charts[i]), manglikOf(charts[i + 500])).balanced).toBe(manglikPair(manglikOf(charts[i + 500]), manglikOf(charts[i])).balanced)
  })
})
