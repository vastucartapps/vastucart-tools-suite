import fs from 'node:fs';
import path from 'node:path';
import { MetadataRoute } from 'next';
import { getActiveTools } from '@/config/tools';
import { getAllPosts } from '@/content/blog/posts';
import { LIFE_PATH_NUMBERS } from '@/lib/numerology/life-path-pages';
import { getAllConceptSlugs } from '@/lib/concepts';
import { getAllPlanetSlugs } from '@/lib/astrology/mahadasha';
import { CATEGORY_HERO_ART, getToolArt } from '@/lib/tools/tool-art';

const BASE_URL = 'https://www.vastucart.in';
const SITE_LAST_MODIFIED = new Date('2027-01-01T00:00:00Z');
const PUBLIC_DIR = path.join(process.cwd(), 'public');

function verifiedAsset(relPath: string | undefined): string | undefined {
  if (!relPath) return undefined;
  const full = path.join(PUBLIC_DIR, relPath.replace(/^\//, ''));
  return fs.existsSync(full) ? `${BASE_URL}${relPath.startsWith('/') ? '' : '/'}${relPath}` : undefined;
}

function toolSitemapImage(slug: string): string | undefined {
  return (
    verifiedAsset(getToolArt(slug)) ??
    verifiedAsset(`/images/blog/${slug}/hero.webp`)
  );
}

function blogOrConceptImage(slug: string): string | undefined {
  return verifiedAsset(`/images/blog/${slug}/hero.webp`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = getActiveTools();
  const posts = getAllPosts();

  function pair(
    urlPath: string,
    changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly',
    priority: number,
    lastModified: Date = SITE_LAST_MODIFIED,
    image?: string,
  ): MetadataRoute.Sitemap {
    const enUrl = urlPath ? `${BASE_URL}${urlPath}` : BASE_URL;
    const hiUrl = `${BASE_URL}/hi${urlPath}`;
    const alternates = { languages: { en: enUrl, hi: hiUrl, 'x-default': enUrl } };
    const images = image ? [image] : undefined;
    return [
      { url: enUrl, changeFrequency, priority, lastModified, alternates, images },
      { url: hiUrl, changeFrequency, priority, lastModified, alternates, images },
    ];
  }

  function single(
    urlPath: string,
    changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly',
    priority: number,
    lastModified: Date = SITE_LAST_MODIFIED,
    image?: string,
  ): MetadataRoute.Sitemap {
    const enUrl = urlPath ? `${BASE_URL}${urlPath}` : BASE_URL;
    const images = image ? [image] : undefined;
    return [{ url: enUrl, changeFrequency, priority, lastModified, images }];
  }

  const staticImages: Record<string, string | undefined> = {
    about: verifiedAsset('/images/dynamic/tools/ishta-devata/hero-wide.webp'),
    contact: verifiedAsset('/images/dynamic/tools/name-correction/hero-wide.webp'),
    'report-error': verifiedAsset('/images/dynamic/tools/all-dosha-check/hero-wide.webp'),
    feedback: verifiedAsset('/images/dynamic/tools/soul-urge-personality/hero-wide.webp'),
    disclaimer: verifiedAsset('/images/dynamic/reusable/art/legal-scales.webp'),
    'request-tool': verifiedAsset('/images/dynamic/accents/astrolabe-books.webp'),
    privacy: verifiedAsset('/images/dynamic/reusable/art/legal-scales.webp'),
    terms: verifiedAsset('/images/dynamic/reusable/art/legal-scales.webp'),
  };

  return [
    ...pair('', 'daily', 1.0, SITE_LAST_MODIFIED, verifiedAsset('/images/dynamic/tools/divisional-charts/hero-wide.webp')),
    ...pair('/tools', 'daily', 1.0, SITE_LAST_MODIFIED, verifiedAsset('/images/dynamic/tools/ashtakavarga/hero-wide.webp')),
    ...pair('/tools/category/numerology', 'weekly', 0.9, SITE_LAST_MODIFIED, verifiedAsset(CATEGORY_HERO_ART.numerology)),
    ...pair('/tools/category/astrology', 'weekly', 0.9, SITE_LAST_MODIFIED, verifiedAsset(CATEGORY_HERO_ART.astrology)),
    ...pair('/tools/category/vastu', 'weekly', 0.9, SITE_LAST_MODIFIED, verifiedAsset(CATEGORY_HERO_ART.vastu)),
    ...pair('/tools/category/muhurat', 'weekly', 0.9, SITE_LAST_MODIFIED, verifiedAsset(CATEGORY_HERO_ART.muhurat)),
    ...tools.flatMap((tool) =>
      pair(`/tools/${tool.slug}`, 'weekly', 0.9, SITE_LAST_MODIFIED, toolSitemapImage(tool.slug)),
    ),
    ...pair('/tools/yoga-calculator', 'weekly', 0.9, SITE_LAST_MODIFIED, toolSitemapImage('yoga-calculator')),
    ...LIFE_PATH_NUMBERS.flatMap((n) =>
      pair(`/tools/life-path-number/${n}`, 'monthly', 0.8, SITE_LAST_MODIFIED, toolSitemapImage('life-path-number')),
    ),
    ...getAllPlanetSlugs().flatMap((slug) =>
      pair(`/tools/mahadasha/${slug}`, 'monthly', 0.8, SITE_LAST_MODIFIED, toolSitemapImage('mahadasha')),
    ),
    ...single('/blog', 'daily', 0.8, SITE_LAST_MODIFIED, verifiedAsset('/images/dynamic/reusable/art/editorial-book.webp')),
    ...posts.flatMap((post) =>
      single(`/blog/${post.slug}`, 'monthly', 0.7, new Date(post.updatedAt), blogOrConceptImage(post.slug)),
    ),
    ...pair('/concepts', 'monthly', 0.8, SITE_LAST_MODIFIED, verifiedAsset('/images/dynamic/accents/astrolabe-books.webp')),
    ...getAllConceptSlugs().flatMap(({ slug, category }) => {
      const urlPath = category === 'tithi' ? `/concepts/tithi/${slug}` : `/concepts/${slug}`;
      return pair(urlPath, 'monthly', 0.8, SITE_LAST_MODIFIED, blogOrConceptImage(slug));
    }),
    ...['about', 'contact', 'privacy', 'terms', 'disclaimer', 'request-tool', 'report-error', 'feedback'].flatMap((page) =>
      pair(`/${page}`, 'monthly', page === 'about' || page === 'contact' ? 0.5 : 0.3, SITE_LAST_MODIFIED, staticImages[page]),
    ),
    ...pair('/authors/vastucart-editorial', 'monthly', 0.5, SITE_LAST_MODIFIED, verifiedAsset('/logo-heritage.png')),
  ];
}
