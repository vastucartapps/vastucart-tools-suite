import { ReadingBody, ReadingChips, ReadingCta, ReadingHero, ReadingPanel } from '@/components/heritage/Reading';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { VASTUCART_EDITORIAL, type Author } from '@/config/authors';
import { validateLocale } from '@/lib/utils/translations';
import {
  EntityGraph,
  buildOrganizationNode,
  buildWebSiteNode,
  authorId,
  buildAuthorNode,
  buildWebPageNode,
  buildBreadcrumbListNode,
  buildSpeakableNode,
  localeUrl,
} from '@/components/seo/entity-graph';
import {
  pickTitle,
  clampDescription,
  OG_IMAGE_DEFAULT,
} from '@/lib/seo/social-metadata';

const KNOWN_AUTHORS: Record<string, Author> = {
  'vastucart-editorial': VASTUCART_EDITORIAL,
};

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  const locales = ['en', 'hi'] as const;
  return locales.flatMap((locale) =>
    Object.keys(KNOWN_AUTHORS).map((slug) => ({ locale, slug })),
  );
}

export const revalidate = 86400;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  const author = KNOWN_AUTHORS[slug];
  if (!author) return { title: 'Not Found' };

  const fullTitle =
    locale === 'hi'
      ? `${author.name} — सम्पादकीय प्रक्रिया एवं प्राधिकार | VastuCart`
      : `${author.name} — Editorial Process & Authority | VastuCart`;
  const shortTitle =
    locale === 'hi'
      ? `${author.name} — सम्पादकीय | VastuCart`
      : `${author.name} — Editorial | VastuCart`;
  const tightTitle =
    locale === 'hi'
      ? `${author.name} | VastuCart`
      : `${author.name} | VastuCart`;
  const title = pickTitle([fullTitle, shortTitle, tightTitle, author.name]);

  const fullDescription =
    locale === 'hi'
      ? 'VastuCart की सम्पादकीय टीम कौन है, हम सामग्री को शास्त्रीय स्रोतों के विरुद्ध कैसे समीक्षित करते हैं।'
      : "Who reviews VastuCart's content and how we fact-check against classical sources for astrology, numerology, and vāstu articles.";
  const description = clampDescription(fullDescription, 160);

  const url = locale === 'en'
    ? `https://www.vastucart.in/authors/${slug}`
    : `https://www.vastucart.in/${locale}/authors/${slug}`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: locale === 'en' ? `/authors/${slug}` : `/${locale}/authors/${slug}`,
      languages: {
        en: `/authors/${slug}`,
        hi: `/hi/authors/${slug}`,
        'x-default': `/authors/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      url,
      siteName: 'VastuCart',
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      images: [{ url: OG_IMAGE_DEFAULT, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@vastucart',
      creator: '@vastucart',
      title,
      description,
      images: [OG_IMAGE_DEFAULT],
    },
  };
}

export default async function AuthorProfilePage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  const author = KNOWN_AUTHORS[slug];
  if (!author) notFound();
  const hi = locale === 'hi';

  const pageUrl = localeUrl(locale, `/authors/${slug}`);
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const speakableId = `${pageUrl}#speakable`;
  const personId = authorId(author);

  const authorNode = buildAuthorNode(author);

  const sources = [
    {
      en: 'Brihat Parashara Hora Shastra',
      hi: 'बृहत् पाराशर होरा शास्त्र',
      author: 'Maharishi Parashara',
    },
    { en: 'Saravali', hi: 'सारावली', author: 'Kalyana Varma' },
    { en: 'Phaladeepika', hi: 'फलदीपिका', author: 'Mantreswara' },
    {
      en: 'Brihat Samhita / Brihat Jataka',
      hi: 'बृहत् संहिता / बृहत् जातक',
      author: 'Varahamihira',
    },
    {
      en: 'Uttara Kalamrita',
      hi: 'उत्तर कालामृत',
      author: 'Kalidasa (the Jyotishi)',
    },
    {
      en: 'Jaimini Sutras',
      hi: 'जैमिनी सूत्र',
      author: 'Jaimini',
    },
    {
      en: 'Pythagorean & Chaldean numerology canon',
      hi: 'पाइथागोरियन एवं काल्डियन अंकशास्त्र सन्दर्भ',
      author: 'Cheiro and classical compilations',
    },
    {
      en: 'Mayamatam',
      hi: 'मायमतम्',
      author: 'Maya — vāstu treatise',
    },
  ];

  const editorialPrinciples = [
    {
      en: 'Sources by name: where we have read a rule in its original text, we name the book and link to it. Where a rule is only a modern custom, we say that too.',
      hi: 'स्रोत नाम सहित: जहाँ हमने नियम मूल ग्रंथ में पढ़ा है, वहाँ ग्रंथ का नाम और लिंक देते हैं। जहाँ नियम केवल आधुनिक प्रथा है, वह भी बताते हैं।',
    },
    {
      en: 'Two languages, one rule: every calculator gives the same result in English and Hindi, because both pages use the same calculation.',
      hi: 'दो भाषाएँ, एक नियम: हर कैलकुलेटर हिंदी और अंग्रेज़ी में एक ही परिणाम देता है, क्योंकि दोनों पेज एक ही गणना पर चलते हैं।',
    },
    {
      en: 'Health and hard times: astrology does not replace a doctor, a lawyer or a counsellor. Where a page touches such a matter, we say so.',
      hi: 'स्वास्थ्य और कठिन समय: ज्योतिष डॉक्टर, वकील या परामर्शदाता का स्थान नहीं लेता। जहाँ पेज ऐसे विषय को छूता है, हम यह बताते हैं।',
    },
    {
      en: 'True dates: the date on a tool page is the day its words last changed. It does not move unless the words do.',
      hi: 'सच्ची तारीख़ें: टूल पेज पर लिखी तारीख़ वह दिन है जब उसके शब्द आख़िरी बार बदले। शब्द बदले बिना तारीख़ नहीं बदलती।',
    },
    {
      en: 'Reader corrections: tell us about a mistake on the Report an Error page. We check it and correct the page.',
      hi: 'पाठकों के सुधार: त्रुटि रिपोर्ट पेज पर गलती बताएँ। हम उसे जाँचकर पेज ठीक करते हैं।',
    },
    {
      en: 'Our own services: links to a store or a consultation lead to VastuCart’s own paid services. You never need them to see a result.',
      hi: 'हमारी अपनी सेवाएँ: स्टोर और परामर्श के लिंक वास्तुकार्ट की अपनी सशुल्क सेवाओं पर जाते हैं। परिणाम देखने के लिए उनकी ज़रूरत नहीं।',
    },
  ];

  return (
    <div className="b1-stage">
      <EntityGraph
        nodes={[
          buildOrganizationNode(),
          buildWebSiteNode(),
          buildWebPageNode({
            pageUrl,
            name: author.name,
            description: author.bio,
            locale,
            pageType: 'AboutPage',
            breadcrumbId,
            speakableId,
            mainEntityId: personId,
          }),
          buildBreadcrumbListNode({
            id: breadcrumbId,
            items: [
              { name: locale === 'hi' ? 'होम' : 'Home', url: localeUrl(locale) },
              {
                name: locale === 'hi' ? 'लेखक' : 'Authors',
                url: localeUrl(locale, '/authors/vastucart-editorial'),
              },
              { name: author.name, url: pageUrl },
            ],
          }),
          authorNode,
          buildSpeakableNode({
            id: speakableId,
            cssSelectors: ['h1', '#about-the-team'],
          }),
        ]}
      />

      <ReadingHero
        image="/images/dynamic/reusable/art/editorial-book.webp"
        crumbs={[{ label: hi ? 'होम' : 'Home', href: '/' }, { label: author.name }]}
        eyebrow={hi ? 'लेखक' : 'Authors'}
        title={author.name}
        lead={author.jobTitle}
      />

      <ReadingBody>
        <ReadingPanel id="about-the-team" title={hi ? 'सम्पादकीय प्रक्रिया' : 'Editorial Process'}>
          <p>{author.bio}</p>
          <p><a href="mailto:support@vastucart.in" className="rd-btn">{hi ? 'सुधार भेजें' : 'Send a correction'}</a></p>
        </ReadingPanel>

        <ReadingPanel title={hi ? 'हमारे विषय' : 'Subjects We Cover'}><ReadingChips items={[...author.knowsAbout]} /></ReadingPanel>

        <ReadingPanel title={hi ? 'सम्पादकीय सिद्धान्त' : 'Editorial Principles'}>
          <ol className="rd-list rd-list--n">{editorialPrinciples.map((p) => <li key={p.en}><span>{p[locale]}</span></li>)}</ol>
        </ReadingPanel>

        <ReadingPanel title={hi ? 'परंपरा की मुख्य पुस्तकें' : 'Books Behind the Tradition'}>
          <p>
            {hi
              ? 'हमारे टूल जिस परंपरा पर चलते हैं, उसकी मुख्य पुस्तकें ये हैं। जिस पेज पर हमने नियम मूल पुस्तक में जाँचा है, वहाँ उसका लिंक दिया है।'
              : 'These are the main books of the traditions our tools follow. Where we have checked a rule in the original book, the page links to it.'}
          </p>
          <div className="rd-two">{sources.map((s) => <div key={s.en}><h3>{s[locale]}</h3><p className="rd-small">{s.author}</p></div>)}</div>
        </ReadingPanel>

        <ReadingCta
          title={hi ? 'सामग्री देखें' : 'Explore Our Content'}
          text={hi
            ? 'हमारी सम्पादकीय टीम द्वारा लिखित: 33 निःशुल्क उपकरण, 9 महादशा ग्रह मार्गदर्शिकाएँ, 39 राशि एवं नक्षत्र सन्दर्भ, और बहुत कुछ।'
            : 'Written and maintained by our editorial team: 33 free calculators, 9 Mahadasha planet guides, 39 rashi and nakshatra references, and more.'}
          href="/tools"
          label={hi ? 'सभी उपकरण देखें' : 'Browse All Tools'}
        />
      </ReadingBody>
    </div>
  );
}
