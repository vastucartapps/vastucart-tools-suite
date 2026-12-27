import { describe, it, expect } from "vitest"
import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"

/**
 * The site has one theme, and it is light.
 *
 * Tailwind's `dark:` styles follow the visitor's device, not the site. Five calculators carried
 * `dark:text-white` on their form heading, so on a device in dark mode the heading turned white on a cream
 * card and all but disappeared. A `dark:` style is only safe once every surface has one.
 */

const SRC = join(process.cwd(), "src")
const files = readdirSync(SRC, { recursive: true, encoding: "utf8" }).filter(
  (f) => /\.(tsx|ts|css)$/.test(f) && !f.startsWith("__tests__")
)

describe("nothing on the page changes colour with the visitor's device", () => {
  it("no component or stylesheet has a dark-mode style", () => {
    expect(files.length).toBeGreaterThan(100)
    const wrong = files.filter((f) => /[\s"'`:]dark:[a-z[-]|prefers-color-scheme/.test(readFileSync(join(SRC, f), "utf8")))
    expect(wrong, `the site has no dark design, so these become unreadable: ${wrong.join(", ")}`).toEqual([])
  })
})
