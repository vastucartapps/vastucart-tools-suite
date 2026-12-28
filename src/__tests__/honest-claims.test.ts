import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import en from '../i18n/messages/en.json';
import hi from '../i18n/messages/hi.json';
import { blogPosts } from '../content/blog/posts';

type Node = Record<string, unknown>;

/** Every place in the English texts that has a given key, as a dotted path. */
function withKey(node: Node, key: string, path = ''): string[] {
  return Object.entries(node).flatMap(([k, v]) => {
    const here = path ? `${path}.${k}` : k;
    if (k === key) return [here];
    return v && typeof v === 'object' && !Array.isArray(v) ? withKey(v as Node, key, here) : [];
  });
}
const at = (node: Node, path: string) => path.split('.').reduce<unknown>((n, k) => (n as Node | undefined)?.[k], node);

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? (f === '__tests__' ? [] : files(p)) : /\.(tsx?|json)$/.test(f) ? [p] : [];
  });

describe('Hindi pages', () => {
  // The site shows English wherever Hindi is missing, so a gap is invisible until someone reads the page.
  it.each(['educational', 'faqs'])('have their own %s wherever English has one', (key) => {
    const missing = withKey(en as Node, key).filter((p) => !/[\u0900-\u097F]/.test(JSON.stringify(at(hi as Node, p) ?? '')));
    expect(missing).toEqual([]);
  });

  it('have as many questions as they need', () => {
    const empty = withKey(en as Node, 'faqs').filter((p) => ((at(hi as Node, p) as unknown[]) ?? []).length < 3);
    expect(empty).toEqual([]);
  });
});

describe('tool texts', () => {
  it('are kept in one place only, so a correction cannot miss the copy visitors read', () => {
    const both = Object.keys(en).filter((k) => 'faqs' in ((en as Node)[k] as Node) && withKey(en.tools as Node, k).some((p) => 'faqs' in (at(en.tools as Node, p) as Node)));
    expect(both).toEqual([]);
  });
});

describe('claims on the site', () => {
  const BANNED: [string, RegExp][] = [
    ['a measured accuracy', /label: '[^']*Accuracy', value/],
    ['100% accurate', /100% (accurate|सटीक)/i],
    ['a measured effect of a remedy or lucky number', /(success|effectiveness|severity|growth|wealth|accident|satisfaction|outcomes|confidence|business|probability)[^.\n<']{0,40}\d+(-\d+)?%/i],
    ['a user count nobody can show', /label: 'Users', value: '\d/],
    ['checked by scholars', /verified by (our )?scholars|विद्वानों द्वारा सत्यापित/i],
    ['a number that causes accidents', /attracts? accidents|accident probability|दुर्घटनाएं आकर्षित/i],
    ['an illness a chart cannot show', /prone to [^'`]*(problem|issue|disorder|injur|fever|cough|cold)|की संभावना।.*(रोग|समस्या)|Health-wise|autoimmun|suicidal|miscarriage|infertility/i],
    ['gains from speculation', /speculation gains|stock market|crypto|leveraged trading|सट्टा-लाभ|सट्टे में लाभ|शेयर बाज़?ार|क्रिप्टो/i],
    ['a caste as someone to give to', /outcaste?s?\b|दलितों को/i],
    ['surgery timed by astrology', /elective surgery|ऐच्छिक शल्य/i],
  ];
  const sources = files('src').map((p) => [p, readFileSync(p, 'utf8')] as const);

  it.each(BANNED)('never state %s', (_, pattern) => {
    const hits = sources.flatMap(([p, text]) => text.split('\n').flatMap((l, i) => (pattern.test(l) ? [`${p}:${i + 1} ${l.trim().slice(0, 140)}`] : [])));
    expect(hits).toEqual([]);
  });
});

describe('answers', () => {
  it('never show raw codes such as &apos; to the reader', () => {
    const texts = JSON.stringify([blogPosts, en, hi]);
    expect(texts.match(/&(apos|quot|amp|nbsp|lt|gt);/g) ?? []).toEqual([]);
  });
});

describe('contents list of every article', () => {
  it('only links to sections that exist', () => {
    const code = files('src/components/blog/posts').map((p) => readFileSync(p, 'utf8'));
    const dead = blogPosts.flatMap((post) => {
      const wanted = post.tableOfContents.filter((t) => t.id !== 'faqs'); // the page itself adds that one
      if (!wanted.length) return [];
      const best = Math.max(...code.map((c) => wanted.filter((t) => c.includes(`id="${t.id}"`)).length));
      return best < wanted.length ? [`${post.slug}: ${best} of ${wanted.length}`] : [];
    });
    expect(dead).toEqual([]);
  });
});
