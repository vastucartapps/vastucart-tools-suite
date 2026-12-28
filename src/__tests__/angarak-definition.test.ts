import { describe, it, expect } from "vitest"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { blogPosts } from "../content/blog/posts"
import { yogasOf } from "../lib/astrology/yogas"
import type { FullChartData } from "../lib/astrology"

/**
 * One meaning of Angarak Yoga across the site: Mars with Rahu, or with Ketu.
 *
 * The article taught Mars with Saturn while the calculator it links to tested Mars with Rahu or Ketu, so a
 * reader who followed the article got an answer about a different combination. Mars with Saturn is a real
 * combination, but it is not Angarak Yoga.
 */

const ARTICLE = readFileSync(join(process.cwd(), "src/components/blog/posts/angarak-yoga-post.tsx"), "utf8")
const post = blogPosts.find((p) => p.slug === "angarak-yoga-calculator-mars-saturn")!

const NAMES = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "rahu", "ketu"] as const

/** A chart with every planet apart from the others, then the given houses changed. Rahu and Ketu stay opposite. */
function chart(changes: Partial<Record<(typeof NAMES)[number], number>>): FullChartData {
  const houses = { sun: 1, moon: 4, mars: 3, mercury: 2, jupiter: 8, venus: 10, saturn: 11, rahu: 6, ketu: 12, ...changes }
  const planets = Object.fromEntries(NAMES.map((n) => [n, { house: houses[n], sign: { index: houses[n] - 1 }, longitude: houses[n] * 30 - 15, retrograde: false }]))
  return { planets, lagna: { sign: { index: 0 } } } as unknown as FullChartData
}
const hasAngarak = (c: FullChartData) => yogasOf(c).some((y) => y.id === "angarak")

describe("Angarak Yoga means the same thing everywhere", () => {
  it("the calculator finds it for Mars with Rahu and Mars with Ketu, and not for Mars with Saturn", () => {
    expect(hasAngarak(chart({ mars: 6 })), "Mars with Rahu").toBe(true)
    expect(hasAngarak(chart({ mars: 12 })), "Mars with Ketu").toBe(true)
    expect(hasAngarak(chart({ mars: 11 })), "Mars with Saturn").toBe(false)
    expect(hasAngarak(chart({})), "Mars alone").toBe(false)
  })

  it("the article teaches the combination the calculator tests", () => {
    expect(ARTICLE).toMatch(/Mars and Rahu/)
    expect(ARTICLE).toMatch(/Ketu/)
    expect(ARTICLE, "it must tell readers that Mars with Saturn is something else").toMatch(/Mars with Saturn is a different combination/)
    expect(ARTICLE).not.toMatch(/Mars[- ]Saturn conflict|Mars vs Saturn|Saturn blocks/i)
  })

  it("its title, description and contents list do not promise Mars with Saturn", () => {
    const shown = [post.title, post.description, post.seo.metaTitle, post.seo.metaDescription, ...post.seo.keywords, ...post.tableOfContents.map((i) => i.title)]
    // One contents entry may name Saturn, because that section explains the difference.
    const wrong = shown.filter((t) => /saturn/i.test(t) && !/^Mars with Saturn Is Different$/.test(t))
    expect(wrong).toEqual([])
  })

  it("every entry in the contents list has its section", () => {
    const missing = post.tableOfContents.filter((i) => !ARTICLE.includes(`id="${i.id}"`)).map((i) => i.id)
    expect(missing).toEqual([])
  })

  it("no invented success rates for remedies", () => {
    expect(ARTICLE + JSON.stringify(post.faqs)).not.toMatch(/\d+ ?(-|–|to) ?\d+ ?%|\(\d+%\)/)
  })
})
