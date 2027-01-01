/** What made people wait for a result, and what keeps it from coming back. */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { AbstractIntlMessages } from 'next-intl';
import { CLIENT_TEXT, clientText } from '@/i18n/client-text';
import en from '@/i18n/messages/en.json';
import hi from '@/i18n/messages/hi.json';

const walk = (dir: string): string[] => readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const read = (p: string) => readFileSync(p, 'utf8');

/** Every file that a page really uses, found by following the imports. */
function used(): Set<string> {
  const seen = new Set<string>();
  const queue = walk('src/app').filter((p) => /\/(page|layout|not-found|error|loading|template|default)\.tsx$/.test(p));
  while (queue.length) {
    const file = queue.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);
    for (const [, to] of read(file).matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)) {
      const base = to.startsWith('@/') ? join('src', to.slice(2)) : to.startsWith('.') ? join(dirname(file), to) : null;
      const hit = base && [base, `${base}.tsx`, `${base}.ts`, `${base}/index.ts`, `${base}/index.tsx`].find((p) => existsSync(p) && statSync(p).isFile());
      if (hit && /\.tsx?$/.test(hit)) queue.push(hit);
    }
  }
  return seen;
}
const files = [...used()];
const tools = 'src/app/[locale]/tools';
const forms = files.filter((p) => (p.startsWith(tools) && /Form\.tsx$/.test(p)) || p.endsWith('/BirthAstroForm.tsx'));

describe('a calculation opens at once', () => {
  it('fetches the result page ahead and shows the press, on every form', () => {
    expect(forms.length).toBeGreaterThanOrEqual(20);
    for (const file of forms) {
      const code = read(file);
      expect(code, file).toMatch(/useResultPage\(/);
      expect(code, file).toMatch(/<CalculateButton[^>]*busy=\{\w+\}[^>]*warm=\{warm\}/);
      expect(code, file).not.toMatch(/router\.push|<button[^>]*type="submit"/);
    }
  });
  it('never holds a result back with a pause', () => {
    for (const file of files.filter((p) => p.startsWith(tools))) {
      for (const [line] of read(file).matchAll(/setTimeout\([^\n]*\n?[^\n]*/g)) expect(line, file).toMatch(/setCopied|clearTimeout|setShow|setSaved/);
    }
  });
});

describe('a page carries only its own text', () => {
  it('sends the browser the groups its components read, and no others', () => {
    const groups = new Set<string>();
    for (const file of files) {
      const code = read(file).replace(/\/\*[\s\S]*?\*\//g, '');
      for (const [, group] of code.matchAll(/useTranslations\(\s*['"]?([\w-]*)/g)) groups.add(group || `everything, from ${file}`);
      expect(code, file).not.toContain('useMessages(');
    }
    expect([...groups].sort()).toEqual([...CLIENT_TEXT].sort());
  });
  it('stays small in both languages', () => {
    for (const all of [en, hi] as unknown as AbstractIntlMessages[]) expect(Buffer.byteLength(JSON.stringify(clientText(all)))).toBeLessThan(8_000);
  });
});
