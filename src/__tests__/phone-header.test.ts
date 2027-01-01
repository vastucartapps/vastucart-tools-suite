import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
const css = readFileSync('src/components/heritage/heritage-approved.css', 'utf8');
it('keeps every breadcrumb on one line on a phone', () => {
  const block = css.slice(css.indexOf('/* Phones: one breadcrumb'));
  for (const name of ['.vc-crumb', '.hn-crumbs', '.lsh-breadcrumb', '.veh-breadcrumb']) expect(block.slice(0, 700)).toContain(name);
  expect(block).toMatch(/flex-wrap: nowrap/);
  expect(block).toMatch(/text-overflow: ellipsis/);
  expect(block, 'the photo behind header words is shaded across its whole width').toMatch(/-hero-scrim"\]:not/);
});
