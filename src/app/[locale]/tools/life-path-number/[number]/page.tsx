import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { ReadingBody, ReadingByline, ReadingChips, ReadingCta, ReadingFaq, ReadingHero, ReadingPanel } from '@/components/heritage/Reading';
import { TOOL_CARD_ART } from '@/lib/tools/tool-art';
import { notFound } from 'next/navigation';

import { NumberMeaningEntityGraph } from '@/components/seo/entity-graph';
import { PRIMARY_AUTHOR } from '@/config/authors';
import { validateLocale } from '@/lib/utils/translations';
import { pickTitle, clampDescription } from '@/lib/seo/social-metadata';
import {
  allNumberPageParams,
  buildFaqsFor,
  estimatedWordCount,
  getMeaning,
  isMasterNumber,
  keywordsFor,
  metaDescriptionFor,
  pageTitleFor,
  parseLifePathParam,
  LIFE_PATH_NUMBERS,
} from '@/lib/numerology/life-path-pages';
import { LastUpdated } from '@/components/seo/last-updated';
import { pageDates } from '@/lib/seo/page-dates';

const HERO_IMAGE = 'https://www.vastucart.in/images/share/life-path-number.jpg';

type Props = {
  params: Promise<{ locale: string; number: string }>;
};

export async function generateStaticParams() {
  const locales = ['en', 'hi'] as const;
  return locales.flatMap((locale) =>
    allNumberPageParams().map((p) => ({ locale, number: p.number })),
  );
}

// ISR: tool pages are deterministic shells — calculations run client-side
// and inputs aren't part of the URL, so the rendered HTML is stable.
export const revalidate = 3600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, number: rawNumber } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  const n = parseLifePathParam(rawNumber);
  if (n === null) {
    return { title: 'Not Found' };
  }
  const meaning = getMeaning(n);
  const rawTitle = pageTitleFor(n, meaning, locale);
  // Life-path titles run long (75–84 chars). Cascade through a few
  // brand-stripped forms so SERPs see a complete title.
  const title = pickTitle([
    rawTitle,
    rawTitle.replace(/\s*\|\s*VastuCart\s*$/, '').trim(),
    rawTitle.replace(/\s*\[\s*\d{4}\s*\]\s*/g, ' ').replace(/\s+/g, ' ').trim(),
  ]);
  const description = clampDescription(metaDescriptionFor(meaning, locale), 160);
  const keywords = keywordsFor(n, locale);
  const dates = pageDates(locale, `/tools/life-path-number/${n}`);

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
          ? `/tools/life-path-number/${n}`
          : `/${locale}/tools/life-path-number/${n}`,
      languages: {
        en: `/tools/life-path-number/${n}`,
        hi: `/hi/tools/life-path-number/${n}`,
        'x-default': `/tools/life-path-number/${n}`,
      },
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url:
        locale === 'en'
          ? `https://www.vastucart.in/tools/life-path-number/${n}`
          : `https://www.vastucart.in/${locale}/tools/life-path-number/${n}`,
      siteName: 'VastuCart',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      images: [{ url: HERO_IMAGE, width: 1200, height: 630, alt: title }],
      publishedTime: dates.published,
      modifiedTime: dates.modified,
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

export default async function LifePathNumberMeaningPage({ params }: Props) {
  const { locale: rawLocale, number: rawNumber } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  const n = parseLifePathParam(rawNumber);
  if (n === null) notFound();

  const hi = locale === 'hi';
  const meaning = getMeaning(n);
  const title = pageTitleFor(n, meaning, locale);
  const description = metaDescriptionFor(meaning, locale);
  const faqs = buildFaqsFor(n, meaning, locale);
  const heading = locale === 'hi' ? `मूलांक ${n}: ${meaning.title.hi}` : `Life Path Number ${n}: ${meaning.title.en}`;
  const dates = pageDates(locale, `/tools/life-path-number/${n}`);
  const wordCount = estimatedWordCount(meaning, locale);
  const calculatorHref =
    '/tools/life-path-number';

  const parentToolName = locale === 'hi' ? 'मूलांक कैलकुलेटर' : 'Life Path Number Calculator';
  const numberLabel = locale === 'hi' ? `मूलांक ${n}` : `Life Path ${n}`;

  const positives = meaning.positiveTraits.map((t) => t[locale]);
  const negatives = meaning.negativeTraits.map((t) => t[locale]);
  const careers = meaning.careers.map((c) => c[locale]);

  return (
    <div className="b1-stage">
      <NumberMeaningEntityGraph
        locale={locale}
        parentToolSlug="life-path-number"
        parentToolName={parentToolName}
        categoryName={locale === 'hi' ? 'अंकशास्त्र' : 'Numerology'}
        numberLabel={numberLabel}
        pagePath={`/tools/life-path-number/${n}`}
        title={title}
        headline={heading}
        description={description}
        datePublished={dates.published}
        dateModified={dates.modified}
        heroImageUrl={HERO_IMAGE}
        faqs={faqs}
        articleSection={locale === 'hi' ? 'अंकशास्त्र' : 'Numerology'}
        keywords={keywordsFor(n, locale)}
        wordCount={wordCount}
        readingTimeMinutes={Math.max(4, Math.round(wordCount / 200))}
        definedTerm={locale === 'hi' ? `मूलांक ${n}` : `Life Path Number ${n}`}
      />

      <ReadingHero
        image={TOOL_CARD_ART['life-path-number']}
        crumbs={[{ label: hi ? 'होम' : 'Home', href: '/' }, { label: hi ? 'टूल्स' : 'Tools', href: '/tools' }, { label: parentToolName, href: calculatorHref }, { label: numberLabel }]}
        eyebrow={isMasterNumber(n) ? (hi ? 'मास्टर नंबर' : 'Master Number') : hi ? 'अंकशास्त्र' : 'Numerology'}
        title={heading}
        lead={hi
          ? 'इस अंक का अर्थ, इसके गुण, उपयुक्त काम, संबंध और सावधानियाँ।'
          : 'What this number stands for, its strengths, the work and relationships it suits, and where to be careful.'}
      >
        <LastUpdated locale={locale} path={`/tools/life-path-number/${n}`} className="" />
      </ReadingHero>

      <ReadingBody>
        <ReadingByline
          locale={locale}
          note={hi
            ? 'ये अंकशास्त्र के पारंपरिक अर्थ हैं। यह एक मान्यता है, विज्ञान नहीं।'
            : 'These are the traditional meanings used in numerology. It is a belief system, not a science.'}
        />

        <ReadingPanel title={hi ? 'अवलोकन' : 'Overview'}><p>{meaning.overview[locale]}</p></ReadingPanel>

        <div className="rd-two rd-two--panels">
          <ReadingPanel title={hi ? 'सकारात्मक गुण' : 'Positive Traits'}><ul className="rd-list">{positives.map((t) => <li key={t}>{t}</li>)}</ul></ReadingPanel>
          <ReadingPanel title={hi ? 'सावधानी योग्य प्रवृत्तियाँ' : 'Shadow Tendencies'}><ul className="rd-list">{negatives.map((t) => <li key={t}>{t}</li>)}</ul></ReadingPanel>
        </div>

        <ReadingPanel title={hi ? 'उपयुक्त करियर' : 'Career Paths'}><ReadingChips items={careers} /></ReadingPanel>
        {meaning.loveRelationships && <ReadingPanel title={hi ? 'प्रेम और रिश्ते' : 'Love & Relationships'}><p>{meaning.loveRelationships[locale]}</p></ReadingPanel>}
        {meaning.moneyWork && <ReadingPanel title={hi ? 'करियर और धन' : 'Career & Money'}><p>{meaning.moneyWork[locale]}</p></ReadingPanel>}

        {meaning.lifePhases && (
          <ReadingPanel title={hi ? 'जीवन के चरण' : 'Life Phases Timeline'}>
            <h3>{hi ? 'युवावस्था (0–28 वर्ष)' : 'Youth (0–28 years)'}</h3>
            <p>{meaning.lifePhases.youth[locale]}</p>
            <h3>{hi ? 'प्रमुख वर्ष (29–56)' : 'Prime Years (29–56)'}</h3>
            <p>{meaning.lifePhases.adult[locale]}</p>
            <h3>{hi ? 'ज्ञान वर्ष (57+)' : 'Wisdom Years (57+)'}</h3>
            <p>{meaning.lifePhases.mature[locale]}</p>
          </ReadingPanel>
        )}

        {meaning.celebrities.length > 0 && (
          <ReadingPanel title={hi ? `मूलांक ${n} वाली प्रसिद्ध हस्तियाँ` : `Famous People with Life Path ${n}`}>
            <ul className="rd-list">{meaning.celebrities.map((c) => <li key={c.name}><span><strong>{c.name}</strong>, {c.profession}</span></li>)}</ul>
            <p className="rd-small">{hi ? 'सार्वजनिक जन्म तिथियों से, इसी साइट के कैलकुलेटर से निकाला गया।' : 'Worked out from public birth dates with the calculator on this site.'}</p>
          </ReadingPanel>
        )}

        <ReadingPanel title={hi ? `मूलांक ${n} के लिए संगत संख्याएँ` : `Compatible Numbers for Life Path ${n}`}>
          <p>{hi ? 'इन मूलांकों के साथ स्वाभाविक सामंजस्य है। अधिक जानने के लिए क्लिक करें।' : 'These Life Paths share natural harmony. Click through to explore each one in depth.'}</p>
          <ul className="rd-links">
            {meaning.compatibleNumbers.map((c) => <li key={c}><Link href={`/tools/life-path-number/${c}`}><strong>{hi ? 'मूलांक' : 'Life Path'} {c}</strong><span>{getMeaning(c as typeof n).title[locale]}</span></Link></li>)}
          </ul>
        </ReadingPanel>

        <ReadingCta
          title={hi ? 'अपना स्वयं का मूलांक ज्ञात करें' : 'Calculate Your Own Life Path Number'}
          text={hi
            ? 'अपनी जन्म तिथि से अपना मूलांक पता करें और अपनी जीवन यात्रा की पूरी तस्वीर देखें।'
            : 'Use our free calculator to discover your own Life Path Number from your date of birth and see what it reveals about your journey.'}
          href={calculatorHref}
          label={hi ? 'कैलकुलेटर खोलें' : 'Open the Calculator'}
        />

        <ReadingPanel title={hi ? 'हर मूलांक के बारे में जानें' : 'Explore Every Life Path Number'}>
          <ul className="rd-links rd-links--small">
            {LIFE_PATH_NUMBERS.map((num) => <li key={num}><Link href={`/tools/life-path-number/${num}`} aria-current={num === n ? 'page' : undefined}><strong>{num}</strong></Link></li>)}
          </ul>
        </ReadingPanel>

        <ReadingFaq locale={locale} faqs={faqs} />
      </ReadingBody>
    </div>
  );
}
