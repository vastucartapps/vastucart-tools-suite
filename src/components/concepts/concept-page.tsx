import { Link } from '@/i18n/navigation';
import { LastUpdated } from '@/components/seo/last-updated';
import type { Concept } from '@/lib/concepts';
import { categoryDisplayName, conceptPath, getAdjacentConcepts } from '@/lib/concepts';
import { ReadingBody, ReadingFaq, ReadingHero } from '@/components/heritage/Reading';
import { tablesAsCards } from '@/components/heritage/ReadingTable';
import { ConceptToolCTA } from './concept-tool-cta';
import { getConceptFaqs } from '@/lib/concepts/concept-faqs';

/** The header picture of each subject. */
export const CATEGORY_ART: Record<Concept['category'], string> = {
  graha: '/images/dynamic/tools/gochar-transits/hero-wide.webp',
  rashi: '/images/dynamic/tools/moon-sign/hero.webp',
  nakshatra: '/images/dynamic/tools/nakshatra/hero.webp',
  tithi: '/images/dynamic/tools/birth-panchang/hero-wide.webp',
  bhava: '/images/dynamic/tools/divisional-charts/hero-wide.webp',
  dosha: '/images/dynamic/tools/all-dosha-check/hero-wide.webp',
  yoga: '/images/dynamic/tools/yoga-calculator/hero-wide.webp',
  kuta: '/images/dynamic/tools/marriage-matching/hero-wide.webp',
  varga: '/images/dynamic/tools/divisional-charts/hero-wide.webp',
  numerology: '/images/dynamic/tools/lo-shu-grid/hero-wide.webp',
  vastu: '/images/dynamic/tools/home-vastu-score/hero-wide.webp',
  tarot: '/images/dynamic/reusable/art/editorial-book.webp',
};

export function ConceptPageContent({
  concept,
  locale,
}: {
  concept: Concept;
  locale: 'en' | 'hi';
}) {
  const hi = locale === 'hi';
  const { prev, next } = getAdjacentConcepts(concept.category, concept.slug);
  const categoryLabel = categoryDisplayName(concept.category);
  const ascii = concept.ascii;
  const showAscii = Boolean(ascii) && ascii !== concept.name;

  // Reading-time estimate from the rendered markdown body. Whitespace-split
  // is a stable approximation for both English and Hindi.
  const bodyWordCount = concept.body
    .replace(/[#*_`>\[\]]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  const readingTimeMinutes = Math.max(2, Math.round(bodyWordCount / 200));

  // Programmatic FAQs for rashi + nakshatra (other categories return []).
  const faqs = getConceptFaqs(concept.slug, concept.category, locale);

  return (
    <article className="b1-stage">
      <ReadingHero
        image={CATEGORY_ART[concept.category]}
        crumbs={[{ label: hi ? 'होम' : 'Home', href: '/' }, { label: hi ? 'ज्योतिष शब्दावली' : 'Concepts', href: '/concepts' }, { label: categoryLabel, href: `/concepts#${concept.category}` }, { label: concept.name }]}
        eyebrow={categoryLabel}
        title={<>{concept.name}{concept.devanagari && <> <span lang="sa" className="rd-alt">{concept.devanagari}</span></>}{showAscii && <> <span className="rd-alt">({ascii})</span></>}</>}
        lead={concept.description}
      >
        <span>{hi ? `${readingTimeMinutes} मिनट का पाठ` : `${readingTimeMinutes} min read`}</span>
        <LastUpdated locale={locale} path={conceptPath(concept)} className="" />
      </ReadingHero>

      <ReadingBody>
        <section className="hn-panel rd-panel">
          <div className="concept-body rd-prose" dangerouslySetInnerHTML={{ __html: tablesAsCards(concept.bodyHtml) }} />
        </section>

        <ConceptToolCTA concept={concept} locale={locale} />

        <ReadingFaq locale={locale} faqs={faqs} id="faqs" />

        <nav className="rd-nav" aria-label={hi ? 'इसी विषय के अन्य पेज' : 'More in this subject'}>
          {prev ? <Link href={conceptPath(prev)}>← {hi ? 'पिछला' : 'Previous'}: {prev.name}</Link> : <span />}
          <Link href="/concepts">{hi ? 'सभी विषय' : 'All Concepts'}</Link>
          {next ? <Link href={conceptPath(next)}>{hi ? 'अगला' : 'Next'}: {next.name} →</Link> : <span />}
        </nav>
      </ReadingBody>
    </article>
  );
}
