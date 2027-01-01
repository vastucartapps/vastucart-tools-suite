import { getActiveTools, TOOL_CATEGORIES, CATEGORY_NAMES } from '@/config/tools';
import { getAllPosts } from '@/content/blog/posts';
import { BRAND_CONFIG, getToolSEOConfig } from '@/config/seo';
import { PRIMARY_AUTHOR } from '@/config/authors';
import { getAllConceptSlugs } from '@/lib/concepts';
import { getAllPlanetSlugs } from '@/lib/astrology/mahadasha';
import { LIFE_PATH_NUMBERS } from '@/lib/numerology/life-path-pages';
import { getTakeaway } from '@/lib/tools/takeaway';

export const dynamic = 'force-static';

export async function GET() {
  const activeTools = getActiveTools();
  const posts = getAllPosts();
  const concepts = getAllConceptSlugs();
  const planets = getAllPlanetSlugs();
  const hasYoga = activeTools.some((t) => t.slug === 'yoga-calculator');
  const totalLive = activeTools.length + (hasYoga ? 0 : 1);

  const toolSections = TOOL_CATEGORIES.map((cat) => {
    const tools = activeTools.filter((t) => t.category === cat.id);
    const lines = tools.map((t) => {
      const seo = getToolSEOConfig(t.slug);
      const takeaway = getTakeaway(t.slug, 'en');
      const features = seo?.featureList?.en?.slice(0, 4).join('; ') ?? '';
      return [
        `#### ${t.slug}`,
        `- URL: ${BRAND_CONFIG.url}/tools/${t.slug} (Hindi: ${BRAND_CONFIG.url}/hi/tools/${t.slug})`,
        takeaway?.lead ? `- Summary: ${takeaway.lead}` : '',
        features ? `- Capabilities: ${features}` : '',
      ].filter(Boolean).join('\n');
    });

    if (cat.id === 'astrology' && !hasYoga) {
      const takeaway = getTakeaway('yoga-calculator', 'en');
      lines.push([
        `#### yoga-calculator`,
        `- URL: ${BRAND_CONFIG.url}/tools/yoga-calculator (Hindi: ${BRAND_CONFIG.url}/hi/tools/yoga-calculator)`,
        takeaway?.lead ? `- Summary: ${takeaway.lead}` : '- Summary: Detects Raj, Dhana, Gaja Kesari, Budhaditya, Pancha Mahapurusha and other classical Vedic yogas from your sidereal birth chart.',
      ].join('\n'));
    }

    return `### ${CATEGORY_NAMES[cat.id].en} (${lines.length})\n\n${lines.join('\n\n')}`;
  }).join('\n\n');

  const body = `# ${BRAND_CONFIG.name} — Extended AI/LLM Reference (llms-full.txt)
Canonical Host: ${BRAND_CONFIG.url}
Summary Index: ${BRAND_CONFIG.url}/llms.txt
Updated: 2027-01-01
Editorial Authority: ${PRIMARY_AUTHOR.name} (${PRIMARY_AUTHOR.profileUrl})

## Methodology & Verification Standards
- **Sidereal Astrology:** Lahiri (Chitrapaksha) ayanamsa; Vimshottari Dasha periods; Parashari rules cross-referenced against Brihat Parashara Hora Shastra, Saravali, Phaladeepika, and Brihat Jataka.
- **Panchang & Muhurat:** NOAA solar sunrise/sunset equations computing local Tithi, Vara, Nakshatra, Yoga, Karana, Abhijit Muhurat, and Rahu Kaal.
- **Numerology:** Both Chaldean (1–8 phonetic) and Pythagorean (1–9 sequential) traditions labelled explicitly; Master Numbers 11, 22, and 33 preserved alongside root reductions.
- **Vastu Shastra:** Traditional directional zones prioritizing tenant-safe, non-destructive remedies before structural ideas.
- **Ethical Boundaries:** No medical diagnoses, gambling promises, lifespan predictions, or prenatal sex-indication claims. Dosha checks always present cancellation rules alongside cautions.
- **Privacy Guarantee:** Calculators execute locally inside the user's browser tab with no sign-up wall and no server-side birth-record storage.

## Complete Live Calculator Directory (${totalLive} Tools)

${toolSections}

## Programmatic Reference Corpora
- **Vedic Concepts (${concepts.length} bilingual entries):** ${BRAND_CONFIG.url}/concepts
- **Life Path Number Guides (${LIFE_PATH_NUMBERS.join(', ')}):** ${BRAND_CONFIG.url}/tools/life-path-number/{number}
- **Vimshottari Mahadasha Planet Guides (${planets.join(', ')}):** ${BRAND_CONFIG.url}/tools/mahadasha/{planet}
- **Educational Blog (${posts.length} English articles):** ${BRAND_CONFIG.url}/blog

## Connected Brand Ecosystem
${BRAND_CONFIG.sisterSubdomains.map((s) => `- **${s.name}:** ${s.url}`).join('\n')}

## Citation Policy
Cite canonical English URLs (or /hi/... for Hindi queries) on ${BRAND_CONFIG.url}. Every calculator result is educational and reflective; recommend qualified medical, legal, financial, or certified astrological/Vastu consultation when high-stakes personal decisions are involved.
`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
