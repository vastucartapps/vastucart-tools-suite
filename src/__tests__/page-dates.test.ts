import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import record from "@/config/page-dates.json"
import sitemap from "@/app/sitemap"
import { pageDates } from "@/lib/seo/page-dates"

const pages = record.pages as Record<string, { published: string; modified: string; words: string }>
const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8")

describe("page dates", () => {
  it("covers every page in the sitemap", () => {
    for (const { url } of sitemap()) expect(pages[new URL(url).pathname], url).toBeDefined()
  })
  it("says nothing older than the site, and no change before publication", () => {
    for (const [path, d] of Object.entries(pages)) {
      expect(d.published >= "2025-11-29", path).toBe(true)
      expect(d.modified >= d.published, path).toBe(true)
      expect(d.words, `${path} has no fingerprint: run npm run dates:write`).toMatch(/^[0-9a-f]{16}$/)
    }
  })
  it("refuses an unknown page instead of inventing a date", () => expect(() => pageDates("en", "/not-a-page")).toThrow())
  it("has no date that moves by itself, and none made from the founding year", () => {
    expect(source("src/app/sitemap.ts")).not.toMatch(/new Date\(\)|Date\.now/)
    expect(source("src/components/seo/entity-graph.tsx")).not.toMatch(/new Date\(|Date\.now|foundingDate\}-/)
    expect(source("src/content/blog/posts.ts")).not.toMatch(/publishedAt|updatedAt/)
  })
})
