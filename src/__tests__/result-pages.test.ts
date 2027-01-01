import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest"
import { calculateLoShuGrid } from "@/lib/numerology/lo-shu"
import { analyzeVehicleNumber } from "@/lib/numerology/lucky-vehicle"
import { clearToolInputs, loadToolInputs, saveToolInputs } from "@/lib/tools/result-session"
import { resultMetadata } from "@/lib/seo/result-metadata"

const tools = join(process.cwd(), "src/app/[locale]/tools")
const folders = readdirSync(tools).filter((slug) => slug !== "category" && existsSync(join(tools, slug, "page.tsx")))
const filesIn = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? filesIn(join(dir, e.name)) : e.name.endsWith(".tsx") ? [join(dir, e.name)] : []))

describe("result pages", () => {
  it("exist for every tool", () => {
    expect(folders.length).toBe(33)
    expect(folders.filter((slug) => !existsSync(join(tools, slug, "result/page.tsx")))).toEqual([])
  })

  it.each(folders)("%s keeps its result page out of search", (slug) => {
    const page = readFileSync(join(tools, slug, "result/page.tsx"), "utf8")
    expect(page).toContain("resultMetadata(")
    expect(page, "a result page has no address of its own in search").not.toMatch(/canonical|languages:/)
  })

  it("are followed but not indexed, and search engines may read that", () => {
    expect(resultMetadata("x").robots).toEqual({ index: false, follow: true })
    for (const file of ["sitemap.ts", "robots.ts"]) expect(readFileSync(join(process.cwd(), "src/app", file), "utf8")).not.toContain("/result")
  })

  it.each(folders)("%s puts no entry of the visitor in the address", (slug) => {
    for (const file of filesIn(join(tools, slug))) expect(readFileSync(file, "utf8"), file).not.toMatch(/result\?(?![.\[(\s])|URLSearchParams|useSearchParams/)
  })
})

describe("saved entries", () => {
  beforeAll(() => {
    const kept = new Map<string, string>()
    vi.stubGlobal("window", {
      sessionStorage: { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => kept.set(k, v), removeItem: (k: string) => kept.delete(k) },
    })
  })
  afterAll(() => vi.unstubAllGlobals())
  it("come back as they were and can be cleared", () => {
    saveToolInputs("t", { a: 1 })
    expect(loadToolInputs("t")).toEqual({ a: 1 })
    clearToolInputs("t")
    expect(loadToolInputs("t")).toBeNull()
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
