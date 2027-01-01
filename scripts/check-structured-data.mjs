#!/usr/bin/env node
/**
 * Reads every page of a running build and checks that its structured data is true of that page.
 *
 *   node scripts/check-structured-data.mjs [--base http://localhost:3000]
 *
 * The older `validate:schema` tests the builders with sample input. This one tests what visitors and search
 * engines receive, which is where the faults were: 152 pages dated 1 January 2022, 42 pages with a selector
 * that matched nothing, a site search that does not exist, closed sites, and picture sizes nobody measured.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const i = process.argv.indexOf('--base');
const base = i < 0 ? 'http://localhost:3000' : process.argv[i + 1];
const SITE = 'https://www.vastucart.in';
const { pages: dates } = JSON.parse(readFileSync(`${root}src/config/page-dates.json`, 'utf8'));
const CLOSED = /(kundali|tarot|wedding|panchang)\.vastucart\.in/;

const decode = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const squash = (s) => decode(String(s).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, '').trim();

/** Width and height read from the file itself (PNG, and the three WebP forms). */
function imageSize(file) {
  const b = readFileSync(file);
  if (b.toString('latin1', 1, 4) === 'PNG') return [b.readUInt32BE(16), b.readUInt32BE(20)];
  const kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return null;
}

/** The few selector shapes the site uses. An unknown shape is an error, so nothing passes unchecked. */
function matches(html, selector) {
  if (/^h[1-6]$/.test(selector)) return new RegExp(`<${selector}[\\s>]`).test(html);
  if (/^#[\w-]+$/.test(selector)) return html.includes(`id="${selector.slice(1)}"`);
  if (selector === 'p[data-speakable]') return /<p\b[^>]*\bdata-speakable/.test(html);
  const alone = selector.match(/^\.([\w-]+)$/);
  if (alone) return new RegExp(`class="(?:[^"]* )?${alone[1]}[ "]`).test(html);
  const inside = selector.match(/^\.([\w-]+) (?:> )?(h2|p)(:first-of-type)?$/);
  if (!inside) return null;
  const at = html.search(new RegExp(`class="(?:[^"]* )?${inside[1]}[ "]`));
  return at >= 0 && new RegExp(`<${inside[2]}[\\s>]`).test(html.slice(at));
}

function check(path, page) {
  const wrong = [];
  const html = page.replace(/<(script|style|template)\b[\s\S]*?<\/\1>/g, ' ');
  const text = squash(html);
  const graphs = [...page.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (!graphs.length) return ['no structured data'];
  const nodes = [], defined = new Set(), referenced = new Set();
  const visit = (o) => {
    if (Array.isArray(o)) return o.forEach(visit);
    if (!o || typeof o !== 'object') return;
    if (o['@type']) { nodes.push(o); if (o['@id']) defined.add(o['@id']); }
    else if (o['@id'] && Object.keys(o).length === 1) referenced.add(o['@id']);
    Object.values(o).forEach(visit);
  };
  for (const g of graphs) { try { visit(JSON.parse(g)); } catch (e) { wrong.push(`does not parse: ${e.message}`); } }
  const raw = graphs.join('\n');
  const is = (n, t) => [n['@type']].flat().includes(t);

  for (const id of referenced) if (id.startsWith(SITE) && !defined.has(id) && !(path.endsWith('/concepts') && id.includes('/concepts/'))) wrong.push(`points to ${id}, which this page does not describe`);
  if (CLOSED.test(raw)) wrong.push('names a closed site');
  if (/SearchAction/.test(raw)) wrong.push('promises a site search');
  if (/AggregateRating|"Review"/.test(raw)) wrong.push('carries a rating');

  const own = dates[path];
  const shown = [...html.matchAll(/data-page-date[\s\S]*?dateTime="([^"]+)"/gi)].map((m) => m[1]);
  const cited = new Set(nodes.flatMap((n) => [n.citation ?? []].flat()).flatMap((c) => [c, c.author]));
  for (const n of nodes) {
    if (cited.has(n)) {
      if (n.url && !html.includes(n.url)) wrong.push(`source not linked on the page: ${n.name}`);
      if (!text.includes(squash(n.name))) wrong.push(`source not named on the page: ${n.name}`);
      continue;
    }
    for (const key of ['datePublished', 'dateModified']) {
      if (!n[key]) continue;
      if (n[key] !== own?.[key === 'datePublished' ? 'published' : 'modified']) wrong.push(`${[n['@type']].flat()[0]} ${key} ${n[key]} is not the recorded date`);
      if (key === 'dateModified' && !shown.includes(n[key])) wrong.push(`${key} ${n[key]} is not shown on the page`);
    }
    if (is(n, 'Question')) {
      if (!text.includes(squash(n.name))) wrong.push(`question not on the page: ${n.name}`);
      if (!text.includes(squash(n.acceptedAnswer.text))) wrong.push(`answer not on the page: ${n.name}`);
    }
    if (is(n, 'WebPageElement') && !text.includes(squash(n.text))) wrong.push('short answer differs from the page');
    if (n.abstract && !text.includes(squash(n.abstract))) wrong.push('abstract is not on the page');
    if (is(n, 'HowToStep') && !text.includes(squash(n.text))) wrong.push(`step not on the page: ${n.name}`);
    if (n.headline && !squash(html.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? '').includes(squash(n.headline))) wrong.push(`headline is not the page heading: ${n.headline}`);
    if (is(n, 'Person') && !n.url) wrong.push('a person without a page');
    for (const s of [n.cssSelector ?? []].flat()) {
      const hit = matches(html, s);
      if (!hit) wrong.push(`${hit === null ? 'cannot check' : 'nothing matches'} selector ${s}`);
    }
    if (is(n, 'BreadcrumbList')) for (const c of n.itemListElement) if (/\|/.test(c.name)) wrong.push(`breadcrumb is a search title: ${c.name}`);
    if (is(n, 'WebApplication') && /\|/.test(n.name)) wrong.push(`tool name is a search title: ${n.name}`);
    if (is(n, 'ImageObject') && n.url?.startsWith(SITE)) {
      const file = `${root}public${new URL(n.url).pathname}`;
      if (!existsSync(file)) wrong.push(`picture does not exist: ${n.url}`);
      else { const size = imageSize(file); if (size && n.width && (size[0] !== n.width || size[1] !== n.height)) wrong.push(`picture ${n.url} is ${size.join('x')}, said ${n.width}x${n.height}`); }
    }
  }
  const og = page.match(/property="og:image" content="([^"]+)"/)?.[1];
  if (og?.startsWith(SITE) && !existsSync(`${root}public${new URL(og).pathname}`)) wrong.push(`shared picture does not exist: ${og}`);
  return [...new Set(wrong)];
}

const map = await (await fetch(`${base}/sitemap.xml`)).text();
const entries = [...map.matchAll(/<loc>(.*?)<\/loc>[\s\S]*?<lastmod>(.*?)<\/lastmod>/g)].map((m) => [new URL(m[1]).pathname, m[2]]);
if (entries.length < 100) throw new Error(`Only ${entries.length} pages in the sitemap at ${base}`);
const found = {};
const queue = [...entries];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let e; (e = queue.pop()); ) {
    const wrong = check(e[0], await (await fetch(base + e[0])).text());
    if (e[1] < (dates[e[0]]?.modified ?? '9')) wrong.push('sitemap date is older than the page');
    for (const w of wrong) (found[w.replace(/: .*/, '')] ??= []).push(`${e[0]}  ${w}`);
  }
}));
// Result pages hold one visitor's reading: never in search, never in the sitemap, and no claims for a crawler.
const results = readdirSync(`${root}src/app/[locale]/tools`, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(`${root}src/app/[locale]/tools/${d.name}/result/page.tsx`))
  .flatMap((d) => ['', '/hi'].map((l) => `${l}/tools/${d.name}/result`));
for (const path of results) {
  const response = await fetch(base + path);
  const page = await response.text();
  const say = (w) => (found[w] ??= []).push(`${path}  ${w}`);
  if (response.status !== 200) say(`answers ${response.status}`);
  if (!/<meta name="robots" content="noindex, follow"/.test(page)) say('result page is open to search');
  if (/rel="canonical"|hrefLang=/i.test(page)) say('result page names a canonical or a language pair');
  if (/ld\+json/.test(page)) say('result page carries structured data');
  if (map.includes(`${path}<`)) say('result page is in the sitemap');
}
for (const [kind, list] of Object.entries(found)) console.error(`${list.length} x ${kind}\n   ${list.slice(0, 3).join('\n   ')}`);
if (Object.keys(found).length) process.exit(1);
console.log(`${entries.length} pages: structured data parses, resolves and is true of the page. ${results.length} result pages stay out of search.`);
