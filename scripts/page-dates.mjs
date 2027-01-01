#!/usr/bin/env node
/**
 * Keeps src/config/page-dates.json true to the words on the finished pages.
 *
 *   node scripts/page-dates.mjs --check [--base http://localhost:3000]
 *   node scripts/page-dates.mjs --write [--date YYYY-MM-DD]
 *   node scripts/page-dates.mjs --write --minor      accept small corrections without a new date
 *   node scripts/page-dates.mjs --add /contact,/hi/contact       give new pages a first record, so they can be built
 *   node scripts/page-dates.mjs --write --only /tools/kundli     only pages whose address contains this
 *
 * Reads every page of a running build and takes a fingerprint of the words inside <main>, leaving out the
 * date itself and markup. --check exits 1 when a page's words and its recorded fingerprint differ, when a
 * page has no record, or when a record has no page. --write gives changed and new pages the date (today in
 * India unless --date is given) and leaves every other page's date alone. Use --minor for typing errors and
 * other changes a reader would not call an update: Google treats fresh dates on unchanged pages as a warning
 * sign. A corrected
 * fact is an update however short it is. The first record was made from the project's history by those rules:
 * 20 words or more, or any corrected claim; not menu labels, spellings, bylines or reading times.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const FILE = fileURLToPath(new URL('../src/config/page-dates.json', import.meta.url));
const arg = (name) => { const i = process.argv.indexOf(name); return i < 0 ? undefined : process.argv[i + 1]; };
const base = arg('--base') ?? 'http://localhost:3000';
const write = process.argv.includes('--write');
const minor = process.argv.includes('--minor');
const today = arg('--date') ?? new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) throw new Error(`Not a date: ${today}`);

/** The words a visitor can read in <main>, with nothing that changes when they do not. */
export function wordsOf(html) {
  const main = html.match(/<main\b[\s\S]*<\/main>/)?.[0];
  if (!main) return null;
  return main
    .replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<(p|span|time)\b[^>]*\bdata-page-date\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
const fingerprint = (words) => createHash('sha256').update(words).digest('hex').slice(0, 16);

async function main() {
  // A page without a record stops the build, and --write needs a finished build. This is the way in.
  const adding = arg('--add');
  if (adding) {
    const record = JSON.parse(readFileSync(FILE, 'utf8'));
    for (const p of adding.split(',')) record.pages[p] ??= { published: today, modified: today, words: '' };
    writeFileSync(FILE, `${JSON.stringify(record, null, 1)}\n`);
    console.log(`First record written for ${adding}. Build, then run --write.`);
    return;
  }
  const map = await (await fetch(`${base}/sitemap.xml`)).text();
  const paths = [...new Set([...map.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname))].sort();
  if (paths.length < 100) throw new Error(`Only ${paths.length} pages in the sitemap at ${base}; refusing to go on.`);

  const record = JSON.parse(readFileSync(FILE, 'utf8'));
  const seen = {};
  const queue = [...paths];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let p; (p = queue.pop()); ) {
      const res = await fetch(base + p, { redirect: 'manual' });
      const words = res.status === 200 ? wordsOf(await res.text()) : null;
      if (!words) throw new Error(`${p} answered ${res.status} or has no text`);
      seen[p] = fingerprint(words);
    }
  }));

  const only = arg('--only');
  const changed = paths.filter((p) => record.pages[p] && record.pages[p].words !== seen[p] && (!only || p.includes(only)));
  const added = paths.filter((p) => !record.pages[p]);
  const gone = Object.keys(record.pages).filter((p) => !(p in seen));

  if (write) {
    for (const p of changed) record.pages[p] = { ...record.pages[p], ...(minor ? {} : { modified: today }), words: seen[p] };
    for (const p of added) record.pages[p] = { published: today, modified: today, words: seen[p] };
    record.pages = Object.fromEntries(Object.entries(record.pages).filter(([p]) => p in seen).sort(([a], [b]) => (a < b ? -1 : 1)));
    writeFileSync(FILE, `${JSON.stringify(record, null, 1)}\n`);
    console.log(`${minor ? 'Small changes accepted, dates kept' : `Dated ${today}`}: ${changed.length} changed, ${added.length} new. Removed ${gone.length}. ${paths.length} pages in all.`);
    return;
  }
  // A date that moved while the words stayed is the other way to be untrue.
  let before = {};
  try { before = JSON.parse(execFileSync('git', ['show', 'HEAD:src/config/page-dates.json'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })).pages; } catch { /* no history here, as in the image build */ }
  const moved = paths.filter((p) => before[p] && record.pages[p] && before[p].words === record.pages[p].words && before[p].modified !== record.pages[p].modified);
  const future = paths.filter((p) => record.pages[p]?.modified > today || record.pages[p]?.published > record.pages[p]?.modified);

  for (const [why, list] of [['date moved, words did not', moved], ['date in the future, or changed before it was published', future], ['words changed, date did not', changed], ['no date recorded', added], ['recorded but not in the sitemap', gone]])
    for (const p of list) console.error(`${p}: ${why}`);
  if (changed.length + added.length + gone.length + moved.length + future.length) process.exit(1);
  console.log(`${paths.length} pages: every date matches the words on the page.`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
