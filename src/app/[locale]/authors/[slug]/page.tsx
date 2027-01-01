import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Mail,
  ScrollText,
} from 'lucide-react';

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
    <div className="min-h-screen bg-cream-50 pattern-zodiac-subtle">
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

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm text-gray-600 mb-6">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-deepteal-700">
                {locale === 'hi' ? 'होम' : 'Home'}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-deepteal-700 font-medium">{author.name}</li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden border-2 border-[#c9a15a] bg-[#fffaf0] shadow-md">
            <img src="/logo-heritage.png" alt={author.name} width={80} height={80} className="w-full h-full object-contain" />
          </div>
          <h1
            data-speakable
            className="text-3xl md:text-5xl font-bold text-deepteal-900 leading-tight mb-3"
          >
            {author.name}
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">{author.jobTitle}</p>
        </header>

        {/* Bio */}
        <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-deepteal-100 mb-8" id="about-the-team">
          <h2 className="text-2xl font-bold text-deepteal-800 mb-4">
            {locale === 'hi' ? 'सम्पादकीय प्रक्रिया' : 'Editorial Process'}
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">{author.bio}</p>
          <a
            href="mailto:support@vastucart.in"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-deepteal-600 text-white rounded-lg hover:bg-deepteal-700 transition-colors text-sm font-medium"
          >
            <Mail className="w-4 h-4" />
            {locale === 'hi' ? 'सुधार भेजें' : 'Send a correction'}
          </a>
        </section>

        {/* Knowledge domains */}
        <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-deepteal-100 mb-8">
          <h2 className="text-2xl font-bold text-deepteal-800 mb-4">
            {locale === 'hi' ? 'हमारे विषय' : 'Subjects We Cover'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {author.knowsAbout.map((domain) => (
              <span
                key={domain}
                className="px-4 py-1.5 bg-deepteal-50 text-deepteal-800 rounded-full text-sm font-medium border border-deepteal-200"
              >
                {domain}
              </span>
            ))}
          </div>
        </section>

        {/* Editorial principles */}
        <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-deepteal-100 mb-8">
          <h2 className="text-2xl font-bold text-deepteal-800 mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-warmaccent-500" />
            {locale === 'hi' ? 'सम्पादकीय सिद्धान्त' : 'Editorial Principles'}
          </h2>
          <ul className="space-y-4">
            {editorialPrinciples.map((p, i) => (
              <li key={i} className="flex gap-3 text-gray-700 leading-relaxed">
                <span
                  className="flex-shrink-0 w-6 h-6 rounded-full bg-deepteal-100 text-deepteal-700 text-sm font-bold flex items-center justify-center mt-0.5"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span>{p[locale]}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Classical sources */}
        <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-deepteal-100 mb-8">
          <h2 className="text-2xl font-bold text-deepteal-800 mb-6 flex items-center gap-2">
            <ScrollText className="w-6 h-6 text-warmaccent-500" />
            {locale === 'hi' ? 'परंपरा की मुख्य पुस्तकें' : 'Books Behind the Tradition'}
          </h2>
          <p className="text-gray-600 mb-6">
            {locale === 'hi'
              ? 'हमारे टूल जिस परंपरा पर चलते हैं, उसकी मुख्य पुस्तकें ये हैं। जिस पेज पर हमने नियम मूल पुस्तक में जाँचा है, वहाँ उसका लिंक दिया है।'
              : 'These are the main books of the traditions our tools follow. Where we have checked a rule in the original book, the page links to it.'}
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sources.map((s, i) => (
              <li
                key={i}
                className="flex items-start gap-3 p-3 bg-cream-50 rounded-xl border border-deepteal-100"
              >
                <BookOpen className="w-5 h-5 text-deepteal-600 flex-shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="font-semibold text-deepteal-800">
                    {s[locale]}
                  </div>
                  <div className="text-sm text-gray-600">{s.author}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Back to home */}
        <section className="bg-gradient-to-br from-deepteal-600 to-deepteal-800 rounded-2xl p-8 md:p-10 text-white text-center shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            {locale === 'hi' ? 'सामग्री देखें' : 'Explore Our Content'}
          </h2>
          <p className="text-deepteal-100 mb-6 max-w-xl mx-auto">
            {locale === 'hi'
              ? 'हमारी सम्पादकीय टीम द्वारा समीक्षित — 32 निःशुल्क उपकरण, 9 महादशा ग्रह मार्गदर्शिकाएँ, 39 राशि एवं नक्षत्र सन्दर्भ, और बहुत कुछ।'
              : 'Reviewed by our editorial team — 32 free calculators, 9 Mahadasha planet guides, 39 rashi and nakshatra references, and more.'}
          </p>
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-deepteal-800 font-bold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          >
            {locale === 'hi' ? 'सभी उपकरण देखें' : 'Browse All Tools'}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </div>
    </div>
  );
}
