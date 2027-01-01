/**
 * Makes the 1200 × 630 picture shown when a page is shared, from the page's own artwork.
 * Run `npx tsx scripts/share-images.ts` after adding a tool, an article or new artwork.
 */
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { getActiveTools } from '../src/config/tools';
import { getAllPosts } from '../src/content/blog/posts';
import { getArticleArt } from '../src/lib/tools/tool-art';

const [W, H] = [1200, 630];
const names = new Set([...getActiveTools().map((t) => t.slug), ...getAllPosts().map((p) => p.images.hero.replace(/^.*\/|\.jpg$/g, ''))]);
mkdirSync('public/images/share', { recursive: true });

async function make(name: string) {
  const art = `public${getArticleArt(name)}`;
  const logo = await sharp('public/logo-heritage.png').resize(150, 150, { fit: 'inside' }).toBuffer();
  const badge = Buffer.from('<svg width="190" height="190"><circle cx="95" cy="95" r="93" fill="#fbf3e4" stroke="#c9a15a" stroke-width="3"/></svg>');
  const wide = art.includes('-wide');
  const side = wide ? W : 760;
  const picture = await sharp(art).resize(side, H, { fit: 'cover' }).toBuffer();
  const shade = Buffer.from(`<svg width="${W}" height="${H}"><defs><linearGradient id="g"><stop offset="${wide ? 0 : 0.36}" stop-color="#2b0f13" stop-opacity="${wide ? 0.75 : 1}"/><stop offset="${wide ? 0.5 : 0.62}" stop-color="#2b0f13" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/><rect x="18" y="18" width="${W - 36}" height="${H - 36}" rx="14" fill="none" stroke="#c9a15a" stroke-width="2"/></svg>`);
  await sharp({ create: { width: W, height: H, channels: 3, background: '#2b0f13' } })
    .composite([{ input: picture, left: W - side, top: 0 }, { input: shade }, { input: badge, left: 130, top: 220 }, { input: logo, left: 150, top: 240 }])
    .jpeg({ quality: 82, mozjpeg: true }).toFile(`public/images/share/${name}.jpg`);
}
Promise.all([...names].map(make)).then(() => console.log(`${names.size} pictures written`));
