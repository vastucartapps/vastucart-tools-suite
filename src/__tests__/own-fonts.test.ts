import { existsSync, readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { expect, it } from 'vitest';
it('keeps every font in the project, so no build or page asks Google for one', () => {
  const css = readFileSync('src/app/fonts.css', 'utf8');
  const layout = readFileSync('src/app/[locale]/layout.tsx', 'utf8');
  const files = [...(css + layout).matchAll(/\/fonts\/[\w-]+\.woff2/g)].map((m) => m[0]);
  expect(files.length).toBeGreaterThan(50);
  for (const f of files) expect(existsSync(`public${f}`), f).toBe(true);
  const asks = execSync("grep -rlE 'next/font/google|fonts\\.(googleapis|gstatic)' src next.config.ts || true").toString().split('\n').filter((f) => f && !f.includes('own-fonts.test'));
  expect(asks).toEqual([]);
});
