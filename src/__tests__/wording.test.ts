import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { joinReasons, ordinalHi } from '@/lib/astrology/wording'

describe('sentences built from a chart', () => {
  it('uses the irregular Hindi ordinals', () => {
    expect([1, 2, 3, 4, 5, 6, 7].map((n) => ordinalHi(n))).toEqual(['पहले', 'दूसरे', 'तीसरे', 'चौथे', '5वें', 'छठे', '7वें'])
    expect(ordinalHi(6, 'feminine')).toBe('छठी')
  })

  it('says a repeated verb once', () => {
    expect(joinReasons(['rules your 3rd house', 'rules your 8th house'], 'en')).toBe('rules your 3rd house and your 8th house')
    expect(joinReasons(['rules your 3rd house', 'looks at your 10th house'], 'en')).toBe('rules your 3rd house and looks at your 10th house')
    expect(joinReasons(['आपके सूर्य के साथ है', 'आपके चंद्र के साथ है'], 'hi')).toBe('आपके सूर्य और आपके चंद्र के साथ है')
  })

  it('never glues a Hindi ending to a computed number outside the helper', () => {
    const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => /\.tsx?$/.test(f) && !f.includes('__tests__') && !f.endsWith('wording.ts'))
    expect(files.filter((f) => /\}(वें|वीं|वाँ)/.test(readFileSync(join('src', f), 'utf8')))).toEqual([])
  })
})
