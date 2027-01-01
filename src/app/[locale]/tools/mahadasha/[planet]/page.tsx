import { ordinalHi } from '@/lib/astrology/wording';
import { LastUpdated } from '@/components/seo/last-updated';
import { pageDates } from '@/lib/seo/page-dates';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { ReadingBody, ReadingByline, ReadingChips, ReadingCta, ReadingFacts, ReadingFaq, ReadingHero, ReadingPanel } from '@/components/heritage/Reading';
import { TOOL_CARD_ART } from '@/lib/tools/tool-art';

import { MahadashaPlanetEntityGraph } from '@/components/seo/entity-graph';
import { PRIMARY_AUTHOR } from '@/config/authors';
import { validateLocale } from '@/lib/utils/translations';
import { clampDescription } from '@/lib/seo/social-metadata';
import {
  getAllPlanetSlugs,
  getPlanet,
  isValidPlanetSlug,
  estimateWordCount,
  type PlanetSlug,
} from '@/lib/astrology/mahadasha';
import { PLANET_DISPLAY_ORDER } from '@/lib/astrology/mahadasha';

const HERO_IMAGE = 'https://www.vastucart.in/images/share/mahadasha.jpg';

type Props = {
  params: Promise<{ locale: string; planet: string }>;
};

export async function generateStaticParams() {
  const locales = ['en', 'hi'] as const;
  const planets = getAllPlanetSlugs();
  return locales.flatMap((locale) =>
    planets.map((planet) => ({ locale, planet })),
  );
}

// ISR: planet pages are deterministic editorial content; revalidate hourly
// in case the planet record file is updated and redeployed.
export const revalidate = 3600;

function pageTitleFor(name: string, locale: 'en' | 'hi'): string {
  // Locale-aware sentence — keep title under 60 chars while including the
  // exact GSC query phrasing pattern ("Shani Mahadasha effects ...").
  if (locale === 'hi') {
    return `${name} — प्रभाव, उपाय एवं अंतर्दशा`;
  }
  return `${name} — Effects, Remedies & Antardasha Guide`;
}

function metaDescriptionFor(name: string, periodYears: number, locale: 'en' | 'hi'): string {
  if (locale === 'hi') {
    return `${name} (${periodYears} वर्ष) के पूर्ण प्रभाव, अंतर्दशा-दर-अंतर्दशा विश्लेषण, बारह भावों में फल, मन्त्र-रत्न-दान-व्रत-जीवनशैली के शास्त्रीय उपाय एवं अनुभवी ज्योतिषी की दृष्टि।`;
  }
  return `Complete effects of ${name} across ${periodYears} years, full antardasha-by-antardasha analysis, twelve-house results, classical mantra/gemstone/donation/vrata/lifestyle remedies, and consulting-grade interpretation.`;
}

function keywordsFor(planetName: string, periodYears: number, locale: 'en' | 'hi'): string[] {
  if (locale === 'hi') {
    return [
      planetName,
      `${planetName} के प्रभाव`,
      `${planetName} के उपाय`,
      `${planetName} अंतर्दशा`,
      `${planetName} ${periodYears} वर्ष`,
      'विंशोत्तरी महादशा',
      'वैदिक ज्योतिष',
    ];
  }
  return [
    planetName.toLowerCase(),
    `${planetName} effects`,
    `${planetName} remedies`,
    `${planetName} antardasha`,
    `${planetName} ${periodYears} years`,
    `${planetName} period`,
    'vimshottari mahadasha',
    'vedic astrology',
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, planet: rawPlanet } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  if (!isValidPlanetSlug(rawPlanet)) {
    return { title: 'Not Found' };
  }
  const planet = getPlanet(rawPlanet as PlanetSlug);
  const planetName = planet.displayName[locale];
  const title = pageTitleFor(planetName, locale);
  // metaDescriptionFor produces ~210-char copy. Clamp to SERP-comfortable
  // 160 so SERP doesn't truncate mid-phrase. Body keeps the full version.
  const description = clampDescription(
    metaDescriptionFor(planetName, planet.periodYears, locale),
    160,
  );
  const keywords = keywordsFor(planetName, planet.periodYears, locale);

  return {
    title: { absolute: title },
    description,
    keywords,
    authors: [{ name: PRIMARY_AUTHOR.name, url: PRIMARY_AUTHOR.profileUrl }],
    creator: PRIMARY_AUTHOR.name,
    publisher: 'VastuCart',
    alternates: {
      canonical:
        locale === 'en'
          ? `/tools/mahadasha/${planet.slug}`
          : `/${locale}/tools/mahadasha/${planet.slug}`,
      languages: {
        en: `/tools/mahadasha/${planet.slug}`,
        hi: `/hi/tools/mahadasha/${planet.slug}`,
        'x-default': `/tools/mahadasha/${planet.slug}`,
      },
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url:
        locale === 'en'
          ? `https://www.vastucart.in/tools/mahadasha/${planet.slug}`
          : `https://www.vastucart.in/${locale}/tools/mahadasha/${planet.slug}`,
      siteName: 'VastuCart',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      images: [{ url: HERO_IMAGE, width: 1200, height: 630, alt: title }],
      publishedTime: pageDates(locale, `/tools/mahadasha/${planet.slug}`).published,
      modifiedTime: pageDates(locale, `/tools/mahadasha/${planet.slug}`).modified,
      authors: [PRIMARY_AUTHOR.profileUrl],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@vastucart',
      creator: '@vastucart',
      title,
      description,
      images: [HERO_IMAGE],
    },
  };
}

export default async function MahadashaPlanetPage({ params }: Props) {
  const { locale: rawLocale, planet: rawPlanet } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  if (!isValidPlanetSlug(rawPlanet)) notFound();

  const planet = getPlanet(rawPlanet as PlanetSlug);
  const planetName = planet.displayName[locale];
  const hi = locale === 'hi';
  const title = pageTitleFor(planetName, locale);
  const description = metaDescriptionFor(planetName, planet.periodYears, locale);
  const wordCount = estimateWordCount(planet, locale);
  const readingTimeMinutes = Math.max(8, Math.round(wordCount / 200));

  const calculatorHref = '/tools/mahadasha';
  const parentToolName = locale === 'hi' ? 'महादशा कैलकुलेटर' : 'Mahadasha Calculator';

  // Sibling planet rail — every planet except the current one, in display
  // order. Used both as internal link fan-out and as the user navigation
  // through the dasha sequence.
  const siblings = PLANET_DISPLAY_ORDER
    .filter((s) => s !== planet.slug)
    .map((s) => getPlanet(s));

  // FAQ for JSON-LD: locale-flatten now so the entity graph
  // receives a simple array shape it already expects.
  const faqsForGraph = planet.faqs.map((f) => ({
    question: f.question[locale],
    answer: f.answer[locale],
  }));

  // English-name label for the planet (Sanskrit slug → "Saturn (Shani)" style).
  const namePair =
    locale === 'hi'
      ? planetName
      : `${planetName} (${planet.westernName})`;

  return (
    <div className="b1-stage">
      <MahadashaPlanetEntityGraph
        locale={locale}
        planetSlug={planet.slug}
        planetName={planetName}
        parentToolSlug="mahadasha"
        parentToolName={parentToolName}
        title={title}
        headline={namePair}
        description={description}
        datePublished={pageDates(locale, `/tools/mahadasha/${planet.slug}`).published}
        dateModified={pageDates(locale, `/tools/mahadasha/${planet.slug}`).modified}
        heroImageUrl={HERO_IMAGE}
        faqs={faqsForGraph}
        articleSection={locale === 'hi' ? 'ज्योतिष' : 'Astrology'}
        keywords={keywordsFor(planetName, planet.periodYears, locale)}
        wordCount={wordCount}
        readingTimeMinutes={readingTimeMinutes}
        definedTerm={
          locale === 'hi'
            ? `${planetName} (विंशोत्तरी)`
            : `${planet.westernName} Vimshottari Mahadasha`
        }
      />

      <ReadingHero
        image={TOOL_CARD_ART.mahadasha}
        crumbs={[{ label: hi ? 'होम' : 'Home', href: '/' }, { label: hi ? 'टूल्स' : 'Tools', href: '/tools' }, { label: parentToolName, href: calculatorHref }, { label: planetName }]}
        eyebrow={`${hi ? 'विंशोत्तरी महादशा' : 'Vimshottari Mahadasha'} · ${planet.periodYears} ${hi ? 'वर्ष' : 'years'}`}
        title={namePair}
        lead={`${planet.intro[locale].split(hi ? '। ' : '. ')[0].replace(/[.।]$/, '')}${hi ? '।' : '.'}`}
      >
        <span>{hi ? `${readingTimeMinutes} मिनट का पाठ` : `${readingTimeMinutes} min read`}</span>
        <LastUpdated locale={locale} path={`/tools/mahadasha/${planet.slug}`} className="" />
      </ReadingHero>

      <ReadingBody>
        <ReadingByline
          locale={locale}
          note={hi
            ? 'अवधि और क्रम विंशोत्तरी पद्धति के अनुसार, जो बृहत् पाराशर होरा शास्त्र में दी गई है।'
            : 'Periods and their order follow the Vimshottari system, as given in Brihat Parashara Hora Shastra.'}
        />
        <ReadingFacts facts={[
          { label: hi ? 'अवधि' : 'Period', value: `${planet.periodYears} ${hi ? 'वर्ष' : 'yrs'}` },
          { label: hi ? 'दिवस' : 'Day', value: planet.weekday[locale] },
          { label: hi ? 'रत्न' : 'Gem', value: planet.gemstone[locale] },
          { label: hi ? 'देवता' : 'Deity', value: planet.deity[locale] },
        ]} />

        <ReadingPanel title={hi ? 'अवलोकन' : 'Overview'}>
          <p>{planet.intro[locale]}</p>
          <p>{planet.periodOverview[locale]}</p>
        </ReadingPanel>

        <ReadingPanel title={hi ? 'कारकत्व एवं स्थिति-बल' : 'Karaka & Positional Strength'}>
          <h3>{hi ? 'कारक' : 'Significations'}</h3>
          <ReadingChips items={planet.karaka[locale]} />
          <h3>{hi ? 'स्थिति विशेष' : 'Dignity Reference'}</h3>
          <ul className="rd-list">
            <li><span><strong>{hi ? 'स्वराशि' : 'Own Sign'}:</strong> {planet.ownSigns.join(', ')}</span></li>
            <li><span><strong>{hi ? 'उच्च' : 'Exalted'}:</strong> {planet.exaltation.sign} {planet.exaltation.degree}°</span></li>
            <li><span><strong>{hi ? 'नीच' : 'Debilitated'}:</strong> {planet.debilitation.sign} {planet.debilitation.degree}°</span></li>
          </ul>
        </ReadingPanel>

        <ReadingPanel title={hi ? 'बलवान स्थिति में फल' : 'When the Planet is Well-Placed'}><p>{planet.wellPlacedEffects[locale]}</p></ReadingPanel>
        <ReadingPanel title={hi ? 'पीड़ित स्थिति में फल' : 'When the Planet is Afflicted'}><p>{planet.afflictedEffects[locale]}</p></ReadingPanel>

        <ReadingPanel title={hi ? 'बारह भावों में फल' : 'Effects in Each of the Twelve Houses'}>
          <div className="rd-two">
            {planet.houseEffects.map((h) => (
              <div key={h.house}>
                <h3>{hi ? `${ordinalHi(h.house, 'direct')} भाव` : `House ${h.house}`}</h3>
                <p>{h.effect[locale]}</p>
              </div>
            ))}
          </div>
        </ReadingPanel>

        <ReadingPanel title={hi ? 'अंतर्दशा-दर-अंतर्दशा विश्लेषण' : 'Antardasha-by-Antardasha Analysis'}>
          <p>{hi ? 'महादशा के भीतर नौ उप-काल — प्रत्येक का अपना ग्रह-स्वामी और स्वर।' : 'Within the mahadasha there are nine sub-periods — each carries its own planetary lord and mood.'}</p>
          {planet.antardashas.map((a) => (
            <div key={a.subRuler} className="rd-card">
              <h3>{a.label[locale]}</h3>
              <p className="rd-small"><strong>{a.duration[locale]}</strong></p>
              <p>{a.effect[locale]}</p>
            </div>
          ))}
        </ReadingPanel>

        <ReadingPanel title={hi ? 'शास्त्रीय उपाय' : 'Classical Remedies'}>
          <p>{hi ? 'मन्त्र, रत्न, दान, व्रत, और जीवन-शैली — पाँच परस्पर मिश्रित परतें।' : 'Mantra, gemstone, donation, observance, and lifestyle — five layered practices.'}</p>
          {planet.remedies.map((r) => <div key={r.title.en}><h3>{r.title[locale]}</h3><p>{r.body[locale]}</p></div>)}
        </ReadingPanel>

        <ReadingPanel title={hi ? 'परंपरा में बताए गए स्वरूप' : 'Patterns Described in the Tradition'}><p>{planet.casePatterns[locale]}</p></ReadingPanel>

        <ReadingCta
          title={hi ? 'अपनी विंशोत्तरी समय-रेखा देखें' : 'See Your Own Vimshottari Timeline'}
          text={hi
            ? `अपनी जन्म तिथि से देखें कि आपकी ${planetName} कब आरम्भ होगी, कब समाप्त, और भीतर कौन-सी अंतर्दशाएँ चलेंगी।`
            : `Use your date, time, and place of birth to see exactly when your ${planetName} begins, ends, and which antardashas you will run within it.`}
          href={calculatorHref}
          label={hi ? 'कैलकुलेटर खोलें' : 'Open the Calculator'}
        />

        <ReadingPanel title={hi ? 'अन्य ग्रहों की महादशा' : 'Other Planet Mahadashas'}>
          <ul className="rd-links">
            {siblings.map((s) => (
              <li key={s.slug}><Link href={`/tools/mahadasha/${s.slug}`}><strong>{s.displayName[locale]}</strong><span>{s.periodYears} {hi ? 'वर्ष' : 'yrs'}</span></Link></li>
            ))}
          </ul>
        </ReadingPanel>

        <ReadingFaq locale={locale} faqs={faqsForGraph} />
      </ReadingBody>
    </div>
  );
}
