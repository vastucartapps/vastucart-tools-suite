import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { beforeEach, describe, expect, it } from "vitest"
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
