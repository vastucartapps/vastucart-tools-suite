import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { ReadingBody, ReadingHero, ReadingPanel } from '@/components/heritage/Reading';
import {
  CATEGORY_ORDER,
  categoryDisplayName,
  conceptPath,
  getConceptsByCategoryOrdered,
} from '@/lib/concepts';
import { ConceptsHubEntityGraph } from '@/components/seo/concept-graph';
import { buildSocialMetadata, pickTitle, clampDescription } from '@/lib/seo/social-metadata';

// ISR: concepts corpus updates infrequently; cache for a day.
export const revalidate = 86400;

interface HubPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HubPageProps): Promise<Metadata> {
  const { locale } = await params;
  const fullTitle =
    locale === 'hi'
      ? 'वैदिक ज्योतिष अवधारणाएं — कुंडली, नक्षत्र, राशि, दोष, योग | VastuCart'
      : 'Vedic Astrology Concepts — Nakshatras, Rashis, Doshas, Yogas | VastuCart';
  const shortTitle = fullTitle.replace(/\s*\|\s*VastuCart\s*$/, '').trim();
  const tightTitle = locale === 'hi'
    ? 'वैदिक ज्योतिष अवधारणाएं — VastuCart'
    : 'Vedic Astrology Concepts — VastuCart';
  const title = pickTitle([fullTitle, shortTitle, tightTitle]);

  const rawDescription =
    locale === 'hi'
      ? '138 वैदिक ज्योतिष, अंक ज्योतिष, वास्तु एवं तारोट अवधारणाएँ हिंदी में — ग्रह, राशि, नक्षत्र, तिथि, भाव, दोष, योग, कूट, वर्ग।'
      : '138 Vedic astrology, numerology, vastu and tarot concepts — grahas, rashis, nakshatras, tithis, bhavas, doshas, yogas, kootas, vargas.';
  const description = clampDescription(rawDescription, 160);

  return {
    title: { absolute: title },
    description,
    keywords:
      locale === 'hi'
        ? ['वैदिक ज्योतिष अवधारणाएं', 'ज्योतिष शब्दकोश', '27 नक्षत्र', '12 राशि', '9 ग्रह', 'दोष और योग', 'तिथि अर्थ', 'अंक ज्योतिष अवधारणाएं']
        : ['vedic astrology concepts', 'jyotish glossary', '27 nakshatras list', '12 rashis meaning', 'nine grahas astrology', 'doshas and yogas in kundli', 'tithi meaning', 'numerology concepts'],
    alternates: {
      canonical: locale === 'en' ? '/concepts' : `/${locale}/concepts`,
      languages: {
        en: '/concepts',
        hi: '/hi/concepts',
        'x-default': '/concepts',
      },
    },
    ...buildSocialMetadata({
      title,
      description,
      url: locale === 'en' ? 'https://www.vastucart.in/concepts' : `https://www.vastucart.in/${locale}/concepts`,
      locale,
    }),
  };
}

const CATEGORY_BLURB: Record<string, string> = {
  graha: 'The nine classical planets of Jyotiṣa — Sūrya through Ketu.',
  rashi: 'The twelve sidereal rāśis (zodiac signs), each 30° of the ecliptic.',
  nakshatra: 'The twenty-seven lunar mansions, each 13°20′ of the zodiac.',
  tithi: 'The sixteen tithis — fifteen lunar-phase days plus Pūrṇimā and Amāvāsyā.',
  bhava: 'The twelve houses, the classical domains of life.',
  dosha: 'Six classical afflictions read across Jyotiṣa and kūṭa registers.',
  yoga: 'Eleven classical yogas — Rāja, Dhana, Pañca-Mahāpuruṣa, and reversal-based configurations.',
  kuta: 'The Aṣṭa-kūṭa compatibility framework (thirty-six-point guṇa-milana).',
  varga: 'The sixteen classical Ṣoḍaśa-varga divisional charts (D-1 through D-60).',
  numerology: 'Nine numerology concepts — Indian Vedic aṅka-śāstra with Western Pythagorean and Chaldean references.',
  vastu: 'Four classical vāstu-śāstra concepts — from Vāstu-puruṣa-maṇḍala outward.',
  tarot: 'Eight Western tarot concepts — Major and Minor Arcana, suits, and the Rider–Waite–Smith deck.',
};

export default async function ConceptsHub({ params }: HubPageProps) {
  const { locale } = await params;

  // Assemble all 138 concepts in category-then-canonical-order for the ItemList.
  const orderedConcepts = CATEGORY_ORDER.flatMap((cat) => getConceptsByCategoryOrdered(cat));

  return (
    <>
      <ConceptsHubEntityGraph concepts={orderedConcepts} locale={locale} />
      <div className="b1-stage">
        <ReadingHero
          image="/images/dynamic/tools/gochar-transits/hero-wide.webp"
          crumbs={[{ label: locale === 'hi' ? 'होम' : 'Home', href: '/' }, { label: locale === 'hi' ? 'ज्योतिष शब्दावली' : 'Concepts' }]}
          eyebrow={locale === 'hi' ? '138 विषय' : '138 concepts'}
          title={locale === 'hi' ? 'ज्योतिष शब्दावली' : 'Concepts'}
          lead="The full reference corpus for VastuCart — 138 classical concepts across Jyotiṣa, numerology, vāstu, and tarot. Each page reports what the classical tradition says about the concept; interpretive decisions remain the reader’s."
        />
        <ReadingBody wide>
          <nav className="rd-filter" aria-label={locale === 'hi' ? 'विषय' : 'Subjects'}>
            {CATEGORY_ORDER.map((category) => <a key={category} href={`#${category}`}>{categoryDisplayName(category)}</a>)}
          </nav>
          {CATEGORY_ORDER.map((category) => {
            const concepts = getConceptsByCategoryOrdered(category);
            return (
              <ReadingPanel key={category} id={category} title={`${categoryDisplayName(category)} (${concepts.length})`}>
                <p>{CATEGORY_BLURB[category]}</p>
                <ul className="rd-links">
                  {concepts.map((c) => (
                    <li key={c.slug}>
                      <Link href={conceptPath(c)}>
                        <strong>{c.name}{c.devanagari && <> <span lang="sa" className="rd-alt">{c.devanagari}</span></>}</strong>
                        <span>{c.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </ReadingPanel>
            );
          })}
        </ReadingBody>
      </div>
    </>
  );
}
