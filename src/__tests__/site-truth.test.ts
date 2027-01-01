import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { allow } from '@/lib/forms/limit';
import { FORM_RULES, readForm } from '@/lib/forms/rules';
import { POST } from '@/app/api/forms/[kind]/route';

/** Every source file a live page can use. Old calculator.tsx files and the old footer are no longer imported by any page. */
const files = (execFileSync('git', ['ls-files', '-co', '--exclude-standard', 'src'], { encoding: 'utf8' }).trim().split('\n'))
  .filter((f) => /\.(tsx?|json)$/.test(f) && !f.includes('__tests__') && !f.endsWith('/calculator.tsx') && f !== 'src/components/layout/footer.tsx');
const text = Object.fromEntries(files.flatMap((f) => { try { return [[f, readFileSync(f, 'utf8')]]; } catch { return []; } }));
const where = (pattern: RegExp, only = (_: string) => true) => Object.keys(text).filter((f) => only(f) && pattern.test(text[f]));

const HELD = ['government-job', 'antardasha-pratyantar-dates', 'future-partner', 'love-or-arranged-marriage', 'mulank-bhagyank-namank', 'personal-year', 'all-dosha-check', 'navamsa-chart', 'ishta-devata', 'atmakaraka-darakaraka', 'foreign-settlement', 'rudraksha-finder', 'children-timing', 'own-house-property', 'gochar-transits', 'soul-urge-personality', 'home-vastu-score', 'vastu-compass', 'birth-panchang', 'naam-rashi', 'divisional-charts', 'special-lagnas', 'ashtakavarga', 'shadbala', 'varshphal', 'kp-chart', 'prashna', 'lal-kitab', 'plot-shape-vastu', 'floor-plan-check'];

describe('what the site says and links to', () => {
  it('never links to a site that is closed', () => {
    expect(where(/https?:\/\/(kundali|wedding|tarot)\.vastucart\.in/)).toEqual([]);
  });
  it('keeps the thirty waiting tools out of the site', () => {
    const open = readdirSync('src/app/[locale]/tools');
    expect(HELD.filter((slug) => open.includes(slug))).toEqual([]);
    expect(where(new RegExp(`(?<!dynamic)/tools/(${HELD.join('|')})(?![\\w-])`))).toEqual([]);
  });
  it('never shows a private mail address', () => {
    expect(where(/[\w.+-]+@gmail\.com/i, (f) => !/FormPage|form/i.test(f) || /vastucart/i.test(text[f].match(/[\w.+-]+@gmail\.com/i)?.[0] ?? ''))).toEqual([]);
  });
  it('makes no claim of review or certification on the tool pages', () => {
    const page = (f: string) => /src\/(app\/\[locale\]\/(tools|page)|components\/heritage|i18n)/.test(f);
    expect(where(/lab-certified|astrologer[- ]reviewed|reviewed quarterly|ज्योतिषी-समीक्षित|प्रयोगशाला[- ]प्रमाणित|ancient (Vedic )?traditions?\b/i, page)).toEqual([]);
  });
  it('cuts no text short', () => {
    expect(where(/line-clamp-\d/, (f) => f.startsWith('src/app/'))).toEqual([]);
    const css = execFileSync('git', ['ls-files', 'src/**/*.css'], { encoding: 'utf8' }).trim().split('\n');
    expect(css.filter((f) => /-webkit-line-clamp:\s*\d/.test(readFileSync(f, 'utf8')))).toEqual([]);
  });
});

describe('the four forms', () => {
  const good = { name: 'Asha', email: 'asha@example.com', message: 'A message that is long enough.', rating: '5', tool: 'Panchang', page: '/tools/kundli' };
  it('accept a complete message and refuse an incomplete one', () => {
    for (const kind of Object.keys(FORM_RULES) as (keyof typeof FORM_RULES)[]) {
      expect(readForm(kind, good), kind).toBeTruthy();
      expect(readForm(kind, { ...good, message: '' }), kind).toBeNull();
    }
    expect(readForm('contact', { ...good, email: 'a@b' })).toBeNull();
    expect(readForm('contact', { ...good, message: 'x'.repeat(1001) })).toBeNull();
  });
  it('keep line breaks out of one-line fields', () => {
    expect(readForm('contact', { ...good, name: 'A\r\nBcc: x@example.com' })?.name).toBe('A Bcc: x@example.com');
  });
  it('stop the sixth message in ten minutes', () => {
    const now = 1_000_000;
    expect(Array.from({ length: 6 }, () => allow('visitor', now))).toEqual([true, true, true, true, true, false]);
    expect(allow('visitor', now + 11 * 60_000)).toBe(true);
  });
  const send = (kind: string, body: unknown, origin = 'https://www.vastucart.in') => POST(
    new Request('https://www.vastucart.in/api/forms/x', { method: 'POST', headers: { origin, host: 'www.vastucart.in' }, body: JSON.stringify(body) }), { params: Promise.resolve({ kind }) });
  it('answer only our own pages, and quietly drop what a program filled in', async () => {
    expect((await send('contact', good, 'https://elsewhere.example')).status).toBe(403);
    expect((await send('nothing', good)).status).toBe(404);
    expect((await send('contact', {})).status).toBe(400);
    expect(await (await send('contact', { ...good, website: 'spam' })).json()).toEqual({ sent: true });
  });
});
