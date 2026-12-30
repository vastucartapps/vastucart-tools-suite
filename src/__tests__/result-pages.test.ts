import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { beforeEach, describe, expect, it } from "vitest"
import { calculateLoShuGrid } from "@/lib/numerology/lo-shu"
import { analyzeVehicleNumber } from "@/lib/numerology/lucky-vehicle"
import { clearInputs, dateToText, readInputs, saveInputs, textToDate } from "@/lib/tools/saved-inputs"
import { resultMetadata } from "@/lib/seo/result-metadata"

const tools = join(process.cwd(), "src/app/[locale]/tools")
const withResult = readdirSync(tools).filter((slug) => existsSync(join(tools, slug, "result/page.tsx")))

describe("a tool with a result page", () => {
  it("exists, so the rules below are really being checked", () => expect(withResult.length).toBeGreaterThanOrEqual(2))

  it.each(withResult)("%s keeps its result page out of search", (slug) => {
    expect(readFileSync(join(tools, slug, "result/page.tsx"), "utf8")).toContain("resultMetadata(")
    expect(readFileSync(join(process.cwd(), "src/app/sitemap.ts"), "utf8")).not.toContain("/result")
    expect(readFileSync(join(process.cwd(), "src/app/robots.ts"), "utf8"), "a blocked page cannot show its noindex").not.toContain("/result")
    expect(resultMetadata("x").robots).toEqual({ index: false, follow: true })
  })

  it.each(withResult)("%s puts no entry in the address, and no adverts between form and result", (slug) => {
    const form = readFileSync(join(tools, slug, "calculator.tsx"), "utf8")
    expect(form).toMatch(/router\.push\(`\/tools\/\$\{\w+\}\/result`\)/)
    expect(form).not.toMatch(/result\?|URLSearchParams|setTimeout/)
    expect(form).toContain("showRelated={false}")
  })
})

describe("saved entries", () => {
  beforeEach(() => clearInputs("t"))
  it("come back as they were and can be cleared", () => {
    saveInputs("t", { a: 1 })
    expect(readInputs("t")).toEqual({ a: 1 })
    clearInputs("t")
    expect(readInputs("t")).toBeNull()
  })
  it("keep a birth date on its own day, and refuse a date that does not exist", () => {
    expect(dateToText(textToDate("1987-08-15")!)).toBe("1987-08-15")
    for (const bad of ["2023-02-30", "15-08-1987", "", null, 5]) expect(textToDate(bad)).toBeNull()
  })
})

describe("vehicle number", () => {
  it("adds letters by their Chaldean value and digits as they are", () =>
    expect(analyzeVehicleNumber("MH 12-AB 1234").reductionSteps).toEqual([25, 7]))
  it("reads Hindi digits as digits; they once added up to 0", () =>
    expect(analyzeVehicleNumber("MH१२AB१२३४").reductionSteps).toEqual([25, 7]))
})

describe("what the Lo Shu page says about birth dates", () => {
  it("is what the calendar gives, 1950 to 2026", () => {
    let dates = 0, noFour = 0, arrow = 0, seven = 0, most = 0
    for (const d = new Date(1950, 0, 1); d.getFullYear() <= 2026; d.setDate(d.getDate() + 1)) {
      const { grid, arrows } = calculateLoShuGrid(d)
      const has = (n: number) => grid.presentNumbers.includes(n)
      dates++
      most = Math.max(most, grid.presentNumbers.length)
      if (grid.presentNumbers.length === 7) seven++
      if (!has(4)) noFour++
      if (arrows.present.length) arrow++
      if (d.getFullYear() < 2000 ? !(has(1) && has(9)) : !has(2)) throw new Error(`${d}`)
    }
    expect(most, "at least two cells stay empty").toBe(7)
    expect(seven / dates).toBeLessThan(0.01)
    expect(Math.round((100 * noFour) / dates)).toBe(74)
    expect(arrow / dates).toBeCloseTo(0.47, 1)
  })
})
