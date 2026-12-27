/**
 * Crawl a running build and fail on faults a visitor or a search engine would meet.
 *
 *   npm run build && npx next start -p 3210
 *   npm run check:site -- http://localhost:3210 [report.json]
 *
 * It starts from the sitemap and the two home pages, follows every internal link, and checks that:
 *   1. no page shows the same question twice, or carries two FAQ sections;
 *   2. every page has exactly one <main>;
 *   3. every internal link answers 200 itself: no 404, no redirect.
 *
 * The optional report holds title, description, canonical and hreflang for each page, so two builds can be
 * compared to prove that a change left them alone.
 */
import { writeFileSync } from 'node:fs';

const base = (process.argv[2] || 'http://localhost:3210').replace(/\/$/, '');
const reportPath = process.argv[3];
const SITE = 'https://www.vastucart.in';
const FAQ_HEADINGS = new Set(['Frequently Asked Questions', 'अक्सर पूछे जाने वाले प्रश्न']);
// Not pages: assets, feeds and the API.
const SKIP = /^\/(_next|api)\/|\.(webp|png|jpe?g|svg|ico|xml|txt|pdf|woff2?|css|js)$/;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&(\w+);/g, (m, n) => ENTITIES[n] ?? m);
const text = (html) => decode(html.replace(/<!--.*?-->/gs, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const norm = (s) => s.toLowerCase().replace(/['"‘’“”]/g, '').replace(/\s+/g, ' ').trim();
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'));
  return m ? decode(m[1]) : null;
};

function toPath(href, from) {
  let url;
  try {
    url = new URL(href, base + from);
  } catch {
    return null;
  }
  if (url.origin !== base && url.origin !== SITE) return null;
  return SKIP.test(url.pathname) ? null : url.pathname + url.search;
}

function questionsInSchema(html) {
  const out = [];
  const walk = (node) => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!node || typeof node !== 'object') return;
    if (node['@type'] === 'FAQPage') out.push((node.mainEntity || []).map((q) => q.name));
    Object.values(node).forEach(walk);
  };
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>(.*?)<\/script>/gs)) walk(JSON.parse(m[1]));
  return out;
}

function inspect(path, html) {
  const visible = html.replace(/<(script|style|template|noscript)\b.*?<\/\1>/gs, '');
  const labels = [...visible.matchAll(/<(button|h[2-6]|summary|dt)\b[^>]*>(.*?)<\/\1>/gs)].map((m) => ({
    tag: m[1],
    text: text(m[2]),
  }));
  const schema = questionsInSchema(html);
  const asked = new Set(schema.flat().map(norm));
  // An <h2> titles a whole section of the article. When a question in the FAQ has the same words, that is
  // two different texts, not a repeated list, so it is reported as a note and does not fail the check.
  const counts = new Map();
  const sectionTitles = new Set();
  for (const l of labels) {
    const key = norm(l.text);
    if (!l.text.endsWith('?') && !asked.has(key)) continue;
    if (l.tag === 'h2') sectionTitles.add(key);
    else counts.set(key, (counts.get(key) || 0) + 1);
  }
  const tags = [...html.matchAll(/<(link|meta)\b[^>]*>/g)].map((m) => m[0]);
  return {
    path,
    title: text(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? ''),
    description: attr(tags.find((t) => attr(t, 'name') === 'description') ?? '', 'content'),
    robots: attr(tags.find((t) => attr(t, 'name') === 'robots') ?? '', 'content'),
    canonical: attr(tags.find((t) => attr(t, 'rel') === 'canonical') ?? '', 'href'),
    hreflang: tags.filter((t) => attr(t, 'hrefLang')).map((t) => `${attr(t, 'hrefLang')} ${attr(t, 'href')}`).sort(),
    h1: [...visible.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)].map((m) => text(m[1])),
    mains: (visible.match(/<main\b/g) || []).length,
    faqHeadings: labels.filter((l) => l.tag !== 'button' && FAQ_HEADINGS.has(l.text.replace(/^\?\s*/, ''))).length,
    questions: [...counts.keys()],
    repeated: [...counts].filter(([, n]) => n > 1).map(([q]) => q),
    alsoSectionTitle: [...counts.keys()].filter((q) => sectionTitles.has(q)),
    schemaBlocks: schema.length,
    schemaQuestions: schema.flat(),
    schemaNotShown: schema.flat().filter((q) => !norm(text(visible)).includes(norm(q))),
    words: text(visible).split(' ').length,
    links: [
      ...new Set([...visible.matchAll(/<a\b[^>]*>/g)].map((m) => attr(m[0], 'href')).filter(Boolean).map((h) => toPath(h, path)).filter(Boolean)),
    ],
  };
}

const answers = new Map(); // path -> { status, location }
const linkedFrom = new Map(); // path -> Set of pages
const pages = [];
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const queue = [...new Set(['/', '/hi', ...[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => toPath(decode(m[1]), '/')).filter(Boolean)])];
const seen = new Set(queue);

async function worker() {
  for (let path = queue.shift(); path; path = queue.shift()) {
    const res = await fetch(base + path, { redirect: 'manual' });
    answers.set(path, { status: res.status, location: res.headers.get('location') });
    if (res.status !== 200 || !(res.headers.get('content-type') || '').includes('text/html')) continue;
    const page = inspect(path, await res.text());
    pages.push(page);
    for (const link of page.links) {
      if (!linkedFrom.has(link)) linkedFrom.set(link, new Set());
      linkedFrom.get(link).add(path);
      if (!seen.has(link)) {
        seen.add(link);
        queue.push(link);
      }
    }
  }
}
// A worker that finds the queue empty stops, so keep starting them until nothing is left to fetch.
while (queue.length) await Promise.all(Array.from({ length: 8 }, worker));

pages.sort((a, b) => (a.path < b.path ? -1 : 1));
const badLinks = [...linkedFrom]
  .map(([link, from]) => ({ link, ...answers.get(link), from: [...from].sort() }))
  .filter((l) => l.status !== 200)
  .sort((a, b) => b.from.length - a.from.length);
const faults = {
  'pages that repeat a question': pages.filter((p) => p.repeated.length).map((p) => `${p.path} (${p.repeated.length})`),
  'pages with more than one FAQ section': pages.filter((p) => p.faqHeadings > 1).map((p) => p.path),
  'pages with more than one FAQ data block': pages.filter((p) => p.schemaBlocks > 1).map((p) => p.path),
  'pages without exactly one <main>': pages.filter((p) => p.mains !== 1).map((p) => `${p.path} (${p.mains})`),
  'internal links that are broken or redirect': badLinks.map((l) => `${l.link} ${l.status} ${l.location ?? ''} from ${l.from.length} page(s), e.g. ${l.from[0]}`),
};

if (reportPath) writeFileSync(reportPath, JSON.stringify({ pages, badLinks }, null, 1));
console.log(`${pages.length} pages crawled, ${linkedFrom.size} different internal links`);
for (const [name, list] of Object.entries(faults)) {
  console.log(`${list.length ? 'FAIL' : 'ok  '} ${name}: ${list.length}`);
  list.slice(0, 60).forEach((x) => console.log(`       ${x}`));
}
const titled = pages.filter((p) => p.alsoSectionTitle.length);
console.log(`note pages where a FAQ question is also a section title: ${titled.length}`);
titled.forEach((p) => console.log(`       ${p.path}: ${p.alsoSectionTitle.join(' | ')}`));
if (!pages.length || Object.values(faults).some((l) => l.length)) process.exitCode = 1;
