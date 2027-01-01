import { describe, it, expect } from "vitest"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { blogPosts, TOOL_BLOG_MAP } from "../content/blog/posts"
import { PRIMARY_AUTHOR } from "../config/authors"
import { isEnglishOnlyPath, localizePath, toolCategoryPath } from "../config/routes"

/**
 * One question list, one main area, and links that arrive.
 *
 * In April 2026 a server-rendered FAQ was added to every tool page in the belief that none was visible.
 * Most calculators already drew one, so 50 tool pages printed every question twice, and three blog posts
 * did the same with a hand-written list beside the shared one. The page templates also opened a second
 * <main> inside the one the layout provides, and 45 internal links were broken or went through a redirect.
 *
 * These tests hold the rule behind each fix. `npm run check:site` checks the same three things on the
 * finished HTML of a running build.
 */

const ROOT = process.cwd()
const SRC = join(ROOT, "src")
const TOOLS_DIR = join(SRC, "app/[locale]/tools")
const read = (path: string) => readFileSync(path, "utf8")

function filesUnder(dir: string, match: RegExp): string[] {
  return readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((f) => match.test(f) && !f.startsWith("__tests__"))
    .map((f) => join(dir, f))
}
const short = (path: string) => path.replace(ROOT + "/", "")
const toolSlugs = readdirSync(TOOLS_DIR).filter((n) => existsSync(join(TOOLS_DIR, n, "calculator.tsx")))
const tsx = filesUnder(SRC, /\.tsx$/)

describe("each page shows its questions once", () => {
  it("every tool page renders exactly one FAQ section, from the page file", () => {
    expect(toolSlugs.length).toBeGreaterThan(30)
    const wrong = toolSlugs.filter((s) => (read(join(TOOLS_DIR, s, "page.tsx")).match(/<FAQSection\b/g) || []).length !== 1)
    expect(wrong, `these pages do not render exactly one: ${wrong.join(", ")}`).toEqual([])
  })

  it("nothing else the tool pages are built from renders another one", () => {
    const parts = [...filesUnder(TOOLS_DIR, /\.tsx$/).filter((f) => !f.endsWith("page.tsx")), ...filesUnder(join(SRC, "components/tools"), /\.tsx$/)]
    const wrong = parts.filter((f) => /<FAQSection\b/.test(read(f))).map(short)
    expect(wrong, `the page already renders the FAQ, so these repeat it: ${wrong.join(", ")}`).toEqual([])
  })

  it("the questions given to search engines are the ones shown on the page", () => {
    // Both must read the same list, or the structured data describes text the visitor cannot find.
    const wrong = toolSlugs.filter((s) => {
      const src = read(join(TOOLS_DIR, s, "page.tsx"))
      const graph = src.match(/<ToolPageEntityGraph\b[\s\S]*?\/>/)?.[0] ?? ""
      const section = src.match(/<FAQSection\b[\s\S]*?\/>/)?.[0] ?? ""
      return !/faqs=\{faqs\}/.test(graph) || !/faqs=\{(faqs|t\.raw\('faqs'\)[^}]*(\{[^}]*\}[^}]*)?)\}/.test(section)
    })
    expect(wrong, `structured data and visible list differ on: ${wrong.join(", ")}`).toEqual([])
  })

  it("no blog post writes its own FAQ beside the shared one", () => {
    const wrong = filesUnder(join(SRC, "components/blog/posts"), /\.tsx$/)
      .filter((f) => /id="faqs?"|Frequently Asked Questions/.test(read(f)))
      .map(short)
    expect(wrong, `blog-content.tsx already renders post.faqs, so these repeat it: ${wrong.join(", ")}`).toEqual([])
  })

  it("no blog post lists the same question twice", () => {
    for (const post of blogPosts) {
      const asked = post.faqs.map((f) => f.question.toLowerCase().replace(/['"‘’“”]/g, ""))
      expect(new Set(asked).size, post.slug).toBe(asked.length)
    }
  })

  it("the FAQ entry in a post's table of contents has somewhere to go", () => {
    expect(blogPosts.some((p) => p.tableOfContents.some((i) => i.id === "faqs"))).toBe(true)
    expect(read(join(SRC, "components/blog/blog-content.tsx"))).toMatch(/<ReadingFaq id="faqs"/)
  })
})

describe("each page has one main area", () => {
  it("only the shared layout opens <main>", () => {
    const withMain = tsx.filter((f) => /<main\b|role="main"/.test(read(f))).map(short)
    expect(withMain).toEqual(["src/app/[locale]/layout.tsx"])
    expect(read(join(SRC, "app/[locale]/layout.tsx")).match(/<main\b/g)).toHaveLength(1)
  })
})

describe("internal links go straight to a page that exists", () => {
  const pageExists = (path: string) => {
    const [, section, ...rest] = path.split(/[?#]/)[0].split("/")
    if (!section) return true
    if (section === "blog" && rest.length) return blogPosts.some((p) => p.slug === rest[0])
    if (section === "concepts" && rest.length) return conceptPaths.has(path.split(/[?#]/)[0])
    if (section === "authors" && rest.length) return rest[0] === PRIMARY_AUTHOR.slug
    return existsSync(join(SRC, "app/[locale]", section, ...rest, "page.tsx"))
  }
  const drafts = filesUnder(join(ROOT, "content/concepts/drafts"), /\.md$/)
  const conceptPaths = new Set(
    drafts.map((f) => `/concepts/${f.includes("/tithi/") ? "tithi/" : ""}${f.split("/").pop()!.replace(".md", "")}`)
  )

  it("the blog is English only, so a Hindi page links to the English address", () => {
    expect(localizePath("/blog", "hi")).toBe("/blog")
    expect(localizePath("/blog/kundli-birth-chart-guide", "hi")).toBe("/blog/kundli-birth-chart-guide")
    expect(localizePath("/blog?category=vastu", "hi")).toBe("/blog?category=vastu")
  })

  it("every other link on a Hindi page stays in Hindi", () => {
    expect(localizePath("/", "hi")).toBe("/hi")
    expect(localizePath("/tools/kundli", "hi")).toBe("/hi/tools/kundli")
    expect(localizePath("/hi/tools", "hi")).toBe("/hi/tools")
    expect(localizePath("/blogger", "hi")).toBe("/hi/blogger")
    expect(localizePath("https://example.com/blog", "hi")).toBe("https://example.com/blog")
    expect(localizePath("#faqs", "hi")).toBe("#faqs")
  })

  it("English links are never prefixed", () => {
    for (const p of ["/", "/tools", "/blog", "/concepts/surya"]) expect(localizePath(p, "en")).toBe(p)
  })

  it("the redirect and the links agree on what is English only", () => {
    expect(isEnglishOnlyPath("/blog")).toBe(true)
    expect(isEnglishOnlyPath("/tools")).toBe(false)
    expect(read(join(SRC, "middleware.ts"))).toMatch(/isEnglishOnlyPath\(/)
    expect(read(join(SRC, "i18n/navigation.tsx"))).toMatch(/localizePath\(/)
  })

  it("no component writes a Hindi blog address or the old category address", () => {
    const wrong = tsx.filter((f) => /["'`]\/hi\/blog|["'`]\/tools\?category=/.test(read(f))).map(short)
    expect(wrong, `use Link with /blog, and toolCategoryPath(): ${wrong.join(", ")}`).toEqual([])
    expect(toolCategoryPath("vastu")).toBe("/tools/category/vastu")
  })

  it("every address written in a component is a real page", () => {
    const broken = tsx.flatMap((f) =>
      [...read(f).matchAll(/(?:href|blogLink)(?:=|:\s*)["'](\/[^"']*)["']/g)]
        .map((m) => m[1])
        .filter((p) => !/\.\w+$/.test(p) && !pageExists(p))
        .map((p) => `${p} in ${short(f)}`)
    )
    expect(broken).toEqual([])
  })

  it("every tool named by a blog post exists", () => {
    const broken = blogPosts.flatMap((p) =>
      [p.toolSlug, ...p.relatedTools].filter((s) => !pageExists(`/tools/${s}`)).map((s) => `${s} in ${p.slug}`)
    )
    expect(broken).toEqual([])
    const unmapped = Object.values(TOOL_BLOG_MAP).filter((s) => !pageExists(`/blog/${s}`))
    expect(unmapped).toEqual([])
  })

  it("every link inside a concept article is a real page", () => {
    const broken = drafts.flatMap((f) =>
      [...read(f).matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]).filter((p) => !pageExists(p)).map((p) => `${p} in ${short(f)}`)
    )
    expect(broken).toEqual([])
  })
})
