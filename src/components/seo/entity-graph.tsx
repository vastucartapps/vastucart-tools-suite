/**
 * Entity Graph — single-script JSON-LD system.
 *
 * Every page emits one <script type="application/ld+json"> containing an
 * `@context` + `@graph` array with all relevant nodes cross-referenced by
 * `@id`. This is the same pattern blog.vastucart.in uses to hit 27+ valid
 * entities per page in Google's Rich Results Test.
 *
 * Usage:
 *   <EntityGraph nodes={[
 *     buildOrganizationNode(),
 *     buildWebSiteNode(),
 *     buildWebPageNode({...}),
 *     buildBreadcrumbListNode({...}),
 *     buildImageObjectNode({...}),
 *     buildWebApplicationNode({...}),
 *     buildFaqPageNode({...}),
 *     buildSpeakableNode({...}),
 *   ]} />
 *
 * Higher-level wrappers (ToolPageEntityGraph, BlogPostEntityGraph) are
 * provided below for the two most-used shapes.
 */

import { getTranslations } from 'next-intl/server';
import { getSources } from '@/lib/tools/sources';
import { getTakeaway } from '@/lib/tools/takeaway';
import { getToolBySlug } from '@/config/tools';
import { pageDates, type PageDates } from '@/lib/seo/page-dates';
import { BRAND_CONFIG, getToolSEOConfig } from '@/config/seo';
import { PRIMARY_AUTHOR, type Author } from '@/config/authors';

// =============================================================================
// Utilities
// =============================================================================

type JsonNode = Record<string, unknown>;

const ORG_ID = `${BRAND_CONFIG.url}/#organization`;
const WEBSITE_ID = `${BRAND_CONFIG.url}/#website`;
const LOGO_ID = `${BRAND_CONFIG.url}/#logo`;

/** Recursively strip `undefined` values so JSON output is tight. */
function prune<T>(input: T): T {
  if (Array.isArray(input)) {
    return input
      .map((v) => prune(v))
      .filter((v) => v !== undefined) as unknown as T;
  }
  if (input && typeof input === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
      if (v === undefined) continue;
      const pruned = prune(v);
      if (pruned === undefined) continue;
      out[k] = pruned;
    }
    return out as unknown as T;
  }
  return input;
}

/**
 * Build a locale-aware absolute URL that matches the `as-needed` prefix policy.
 * English has no prefix (/tools); Hindi keeps /hi (/hi/tools).
 */
export function localeUrl(locale: string, path: string = ''): string {
  const base = BRAND_CONFIG.url;
  const normalized = path && !path.startsWith('/') ? `/${path}` : path;
  if (!normalized) return locale === 'hi' ? `${base}/hi` : base;
  return locale === 'hi' ? `${base}/hi${normalized}` : `${base}${normalized}`;
}

// =============================================================================
// Global node builders (Organization, Brand, WebSite)
// =============================================================================

export function buildOrganizationNode(): JsonNode {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BRAND_CONFIG.name,
    alternateName: BRAND_CONFIG.alternateName,
    url: BRAND_CONFIG.url,
    logo: {
      '@type': 'ImageObject',
      '@id': LOGO_ID,
      url: BRAND_CONFIG.logo,
      contentUrl: BRAND_CONFIG.logo,
      width: 240,
      height: 240,
      caption: BRAND_CONFIG.name,
    },
    image: { '@id': LOGO_ID },
    publishingPrinciples: `${BRAND_CONFIG.url}/authors/vastucart-editorial`,
    correctionsPolicy: `${BRAND_CONFIG.url}/report-error`,
    description: BRAND_CONFIG.description,
    slogan: BRAND_CONFIG.slogan,
    foundingDate: BRAND_CONFIG.foundingDate,
    sameAs: BRAND_CONFIG.sameAs,
    address: {
      '@type': 'PostalAddress',
      ...BRAND_CONFIG.address,
    },
    areaServed: { '@type': 'Country', name: 'India' },
    knowsLanguage: BRAND_CONFIG.knowsLanguage,
    knowsAbout: BRAND_CONFIG.knowsAbout,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: BRAND_CONFIG.emails.support,
        availableLanguage: ['English', 'Hindi'],
        areaServed: 'IN',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: BRAND_CONFIG.emails.business,
        availableLanguage: ['English', 'Hindi'],
        areaServed: 'IN',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'HR',
        email: BRAND_CONFIG.emails.careers,
        availableLanguage: ['English', 'Hindi'],
        areaServed: 'IN',
      },
    ],
    // Sister sites are websites this company publishes, not companies it owns, so they are not listed as
    // sub-organisations. Each names this @id as its publisher.
  };
}

// (Removed buildBrandNode — the parent VastuCart brand is the Organization
// itself, not a separate Brand entity. Emitting both fragmented the
// Knowledge Graph as two nodes for one real-world entity. The 9 sub-brand
// entities under sister subdomains are canonically owned and declared by
// their own subdomain repos; this root project only references them by
// @id via Organization.subOrganization.)

export function buildWebSiteNode(): JsonNode {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: BRAND_CONFIG.name,
    alternateName: BRAND_CONFIG.alternateName,
    url: BRAND_CONFIG.url,
    description: BRAND_CONFIG.description,
    publisher: { '@id': ORG_ID },
    inLanguage: BRAND_CONFIG.knowsLanguage,
    // No SearchAction: the site has no working search, and markup must not promise a function that is not there.
  };
}

// =============================================================================
// Page-type node builders
// =============================================================================

export function buildWebPageNode(params: {
  pageUrl: string;
  name: string;
  description: string;
  locale: string;
  pageType?: 'WebPage' | 'CollectionPage' | 'ItemPage' | 'AboutPage' | 'ContactPage';
  primaryImageId?: string;
  breadcrumbId?: string;
  speakableId?: string;
  mainEntityId?: string;
  /** Parts of the page worth addressing on their own, such as the short answer block. */
  hasPartIds?: string[];
  datePublished?: string;
  dateModified?: string;
  /** What the page is about. Only the company's own pages are about the company. */
  aboutId?: string;
  /** The short answer shown on the page, word for word. */
  abstract?: string;
  authorId?: string;
  /** The sources listed on the page. */
  citation?: JsonNode[];
}): JsonNode {
  const pageId = `${params.pageUrl}#webpage`;
  return prune({
    '@type': params.pageType ?? 'WebPage',
    '@id': pageId,
    url: params.pageUrl,
    name: params.name,
    description: params.description,
    inLanguage: params.locale === 'hi' ? 'hi' : 'en',
    isPartOf: { '@id': WEBSITE_ID },
    primaryImageOfPage: params.primaryImageId ? { '@id': params.primaryImageId } : undefined,
    breadcrumb: params.breadcrumbId ? { '@id': params.breadcrumbId } : undefined,
    speakable: params.speakableId ? { '@id': params.speakableId } : undefined,
    mainEntity: params.mainEntityId ? { '@id': params.mainEntityId } : undefined,
    hasPart: params.hasPartIds?.length ? params.hasPartIds.map((id) => ({ '@id': id })) : undefined,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    abstract: params.abstract,
    citation: params.citation,
    about: params.aboutId ? { '@id': params.aboutId } : undefined,
    author: params.authorId ? { '@id': params.authorId } : undefined,
    publisher: { '@id': ORG_ID },
  });
}

export function buildBreadcrumbListNode(params: {
  id: string;
  items: Array<{ name: string; url: string }>;
}): JsonNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': params.id,
    itemListElement: params.items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Measured sizes of the picture families the site uses. */
function measuredSize(url: string): [number, number] {
  if (url.endsWith('/logo-heritage.png')) return [240, 240];
  if (url.endsWith('/og-default-heritage.png') || url.includes('/images/share/')) return [1200, 630];
  return url.endsWith('/hero-wide.webp') ? [1344, 756] : [1200, 800];
}

export function buildImageObjectNode(params: {
  id: string;
  url: string;
  width?: number;
  height?: number;
  caption?: string;
  representativeOfPage?: boolean;
}): JsonNode {
  return prune({
    '@type': 'ImageObject',
    '@id': params.id,
    url: params.url,
    contentUrl: params.url,
    width: params.width ?? measuredSize(params.url)[0],
    height: params.height ?? measuredSize(params.url)[1],
    caption: params.caption,
    representativeOfPage: params.representativeOfPage,
  });
}

/**
 * The short answer, as a thing in the graph rather than only as text on the page.
 *
 * The block is headed "The short answer" where a reader sees it, because that is what it is in plain
 * language. Here, where only machines read, it carries the name they index under. The two describe the
 * same words: `text` is exactly the sentence on the page and `cssSelector` points at the element holding
 * it, so an extractor can check one against the other. Text that existed only here would be the kind of
 * thing search engines penalise, so there is none.
 */
export function buildTldrNode(params: {
  pageUrl: string;
  text: string;
  locale: string;
  aboutId?: string;
}): JsonNode {
  return prune({
    '@type': 'WebPageElement',
    '@id': `${params.pageUrl}#tldr`,
    name: 'TL;DR',
    alternateName: params.locale === 'hi' ? 'सीधा जवाब' : 'Quick Answer',
    text: params.text,
    cssSelector: '#tldr',
    inLanguage: params.locale === 'hi' ? 'hi' : 'en',
    isPartOf: { '@id': `${params.pageUrl}#webpage` },
    about: params.aboutId ? { '@id': params.aboutId } : undefined,
  });
}

/**
 * Every selector MUST match an element on the page that emits it. The 42 number and planet pages once named
 * `.prose > p:first-of-type`, which matched nothing there, and validators reported each of them.
 */
export function buildSpeakableNode(params: {
  id: string;
  cssSelectors: string[];
}): JsonNode {
  return {
    '@type': 'SpeakableSpecification',
    '@id': params.id,
    cssSelector: params.cssSelectors,
  };
}

// =============================================================================
// Content-type node builders
// =============================================================================

/** The @id of an author. A team is an organisation; only a named human being may be a Person. */
export function authorId(author: Author = PRIMARY_AUTHOR): string {
  return `${author.profileUrl}#${author.kind === 'person' ? 'person' : 'team'}`;
}

export function buildAuthorNode(author: Author = PRIMARY_AUTHOR): JsonNode {
  const shared = {
    '@id': authorId(author),
    name: author.name,
    url: author.profileUrl,
    description: author.bio,
    knowsAbout: author.knowsAbout,
  };
  return author.kind === 'person'
    ? { '@type': 'Person', ...shared, image: author.image, jobTitle: author.jobTitle, worksFor: { '@id': ORG_ID } }
    : { '@type': 'Organization', ...shared, parentOrganization: { '@id': ORG_ID } };
}

export function buildWebApplicationNode(params: {
  pageUrl: string;
  toolSlug: string;
  name: string;
  description: string;
  locale: string;
  primaryImageId?: string;
}): JsonNode {
  const toolConfig = getToolSEOConfig(params.toolSlug);
  const lang = params.locale === 'hi' ? 'hi' : 'en';
  return prune({
    '@type': ['WebApplication', 'SoftwareApplication'],
    '@id': `${params.pageUrl}#application`,
    name: params.name,
    description: params.description,
    url: params.pageUrl,
    applicationCategory: 'LifestyleApplication',
    applicationSubCategory:
      toolConfig?.applicationSubCategory || ['Astrology Tool', 'Numerology Calculator'],
    operatingSystem: 'All (web browser)',
    browserRequirements: 'Requires JavaScript. Works on Chrome, Firefox, Safari, Edge.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
    },
    inLanguage: lang,
    isAccessibleForFree: true,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    creator: { '@id': ORG_ID },
    featureList:
      toolConfig?.featureList[lang as 'en' | 'hi'] || toolConfig?.featureList.en || [],
    keywords: toolConfig?.keywords[lang as 'en' | 'hi']?.join(', ') || '',
    image: params.primaryImageId ? { '@id': params.primaryImageId } : undefined,
  });
}

/**
 * FAQPage node with provenance fields.
 *
 * Google Search Console's "Q&A structured data" report is a combined report
 * that validates FAQPage items against QAPage's recommended field set —
 * author, datePublished, upvoteCount. Google's own FAQPage spec requires
 * only name + acceptedAnswer.text, and GSC flags the rest as "non-critical"
 * (they don't block the FAQ rich result). Populating them anyway clears
 * the GSC warnings site-wide and is semantically correct: our FAQs ARE
 * authored (by the Organization, or by a named Person on blog posts) and
 * DO have a publication date.
 *
 * We deliberately omit `upvoteCount` — it's a QAPage-exclusive community-
 * voting concept. The site has no voting system; fabricating a value (even
 * 0) would be misleading and risks nudging Google to reclassify the page
 * as a QAPage-style entity. This is the one warning that will remain in
 * GSC and it can safely be marked "validated" there.
 *
 * Fields added beyond the prior version:
 *   - FAQPage:         author, datePublished, dateModified
 *   - Question:        author, datePublished, text (mirror of name for
 *                      QAPage validators that expect the body text),
 *                      answerCount (1 — exactly one accepted answer)
 *   - acceptedAnswer:  author, datePublished
 */
export function buildFaqPageNode(params: {
  pageUrl: string;
  faqs: Array<{ question: string; answer: string }>;
  /** @id of the author entity — Organization for most pages, Person for
   *  blog posts / number-meaning pages. Defaults to the Organization. */
  authorId?: string;
  /** The page's own dates. Left out where the page shows no date. */
  datePublished?: string;
  dateModified?: string;
}): JsonNode | null {
  if (!params.faqs || params.faqs.length === 0) return null;
  const authorId = params.authorId ?? ORG_ID;
  const { datePublished, dateModified } = params;
  const authorRef = { '@id': authorId };
  return prune({
    '@type': 'FAQPage',
    '@id': `${params.pageUrl}#faq`,
    datePublished,
    dateModified,
    author: authorRef,
    mainEntity: params.faqs.map((faq, i) => ({
      '@type': 'Question',
      '@id': `${params.pageUrl}#faq-${i}`,
      name: faq.question,
      text: faq.question,
      answerCount: 1,
      datePublished,
      author: authorRef,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
        datePublished,
        author: authorRef,
      },
    })),
  });
}

export function buildBlogPostingNode(params: {
  pageUrl: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  primaryImageId: string;
  authorId: string;
  locale: string;
  articleSection?: string;
  keywords?: string | string[];
  wordCount?: number;
  readingTimeMinutes?: number;
}): JsonNode {
  const pageId = `${params.pageUrl}#webpage`;
  return prune({
    '@type': 'BlogPosting',
    '@id': `${params.pageUrl}#article`,
    isPartOf: { '@id': pageId },
    mainEntityOfPage: { '@id': pageId },
    headline: params.headline,
    description: params.description,
    image: { '@id': params.primaryImageId },
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: { '@id': params.authorId },
    publisher: { '@id': ORG_ID },
    inLanguage: params.locale === 'hi' ? 'hi' : 'en',
    articleSection: params.articleSection,
    keywords: Array.isArray(params.keywords) ? params.keywords.join(', ') : params.keywords,
    wordCount: params.wordCount,
    timeRequired: params.readingTimeMinutes
      ? `PT${params.readingTimeMinutes}M`
      : undefined,
  });
}

/**
 * Evergreen `Article` node — used by tool-adjacent content pages like
 * /tools/life-path-number/[number] where the content explains a concept
 * rather than a blog post. Same shape as BlogPosting but with `@type: Article`.
 */
export function buildArticleNode(params: {
  pageUrl: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  primaryImageId: string;
  authorId: string;
  locale: string;
  articleSection?: string;
  keywords?: string | string[];
  wordCount?: number;
  readingTimeMinutes?: number;
  aboutTerm?: string;
}): JsonNode {
  const pageId = `${params.pageUrl}#webpage`;
  return prune({
    '@type': 'Article',
    '@id': `${params.pageUrl}#article`,
    isPartOf: { '@id': pageId },
    mainEntityOfPage: { '@id': pageId },
    headline: params.headline,
    description: params.description,
    image: { '@id': params.primaryImageId },
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: { '@id': params.authorId },
    publisher: { '@id': ORG_ID },
    inLanguage: params.locale === 'hi' ? 'hi' : 'en',
    articleSection: params.articleSection,
    keywords: Array.isArray(params.keywords) ? params.keywords.join(', ') : params.keywords,
    wordCount: params.wordCount,
    timeRequired: params.readingTimeMinutes
      ? `PT${params.readingTimeMinutes}M`
      : undefined,
    about: params.aboutTerm
      ? {
          '@type': 'DefinedTerm',
          '@id': `${params.pageUrl}#defined-term`,
          name: params.aboutTerm,
          inDefinedTermSet: 'https://en.wikipedia.org/wiki/Numerology',
        }
      : undefined,
  });
}

export function buildItemListNode(params: {
  id: string;
  items: Array<{ name: string; url: string; description?: string }>;
}): JsonNode {
  return {
    '@type': 'ItemList',
    '@id': params.id,
    numberOfItems: params.items.length,
    itemListElement: params.items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: item.url,
      description: item.description,
    })),
  };
}

/**
 * ItemList whose elements carry full SoftwareApplication entities. Used on
 * category hub pages so each tool card is a rankable software entity with a
 * stable @id shared with the tool's detail page (`${toolUrl}#application`).
 * The SoftwareApplication fields here are deliberately lean — the detail
 * page emits the rich version with featureList, offers, etc. Google merges
 * the two by @id.
 */
export function buildApplicationItemListNode(params: {
  id: string;
  locale: string;
  apps: Array<{
    name: string;
    url: string;
    description?: string;
    applicationSubCategory?: string;
  }>;
}): JsonNode {
  const lang = params.locale === 'hi' ? 'hi' : 'en';
  return {
    '@type': 'ItemList',
    '@id': params.id,
    numberOfItems: params.apps.length,
    itemListElement: params.apps.map((app, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: app.url,
      item: prune({
        '@type': ['WebApplication', 'SoftwareApplication'],
        '@id': `${app.url}#application`,
        name: app.name,
        url: app.url,
        description: app.description,
        applicationCategory: 'LifestyleApplication',
        applicationSubCategory: app.applicationSubCategory,
        operatingSystem: 'All (web browser)',
        inLanguage: lang,
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        },
        publisher: { '@id': ORG_ID },
      }),
    })),
  };
}

// =============================================================================
// Rendering component
// =============================================================================

function sanitizeJsonLd(payload: JsonNode): string {
  return JSON.stringify(payload)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

export function EntityGraph({ nodes }: { nodes: Array<JsonNode | null | undefined> }) {
  const clean = nodes.filter((n): n is JsonNode => Boolean(n));
  const payload = {
    '@context': 'https://schema.org',
    '@graph': clean,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(payload) }}
    />
  );
}

// =============================================================================
// High-level convenience wrappers — the two most common page shapes
// =============================================================================

/**
 * One-line drop-in for a tool/calculator page.
 *
 * Emits: Org, Brand, WebSite, WebPage, BreadcrumbList, primary ImageObject,
 * OG ImageObject, WebApplication+SoftwareApplication, FAQPage (if faqs > 0),
 * SpeakableSpecification.
 */
export async function ToolPageEntityGraph(props: {
  locale: string;
  toolSlug: string;
  toolName: string;
  toolDescription: string;
  /** For a tool that is not in src/config/tools.ts: the page heading and the subject. */
  heading?: string;
  topic?: string;
  categoryName: string;
  categorySlug: string;
  faqs: Array<{ question: string; answer: string }>;
  heroImageUrl: string;
}) {
  const pageUrl = localeUrl(props.locale, `/tools/${props.toolSlug}`);
  const primaryImageId = `${props.heroImageUrl}#primary`;
  const ogImageId = `${props.heroImageUrl}#og`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const speakableId = `${pageUrl}#speakable`;
  const applicationId = `${pageUrl}#application`;
  const tldrId = `${pageUrl}#tldr`;
  // The same object the page renders, so the two can never drift apart.
  const takeaway = getTakeaway(props.toolSlug, props.locale);
  const sources = getSources(props.toolSlug);
  const dates: PageDates = pageDates(props.locale, `/tools/${props.toolSlug}`);
  // The names a visitor sees: the page heading, and the subject without the word "calculator". The search
  // title carries the brand and a promise, so it belongs in neither the breadcrumb nor the tool's name.
  const tool = getToolBySlug(props.toolSlug);
  const t = tool && (await getTranslations({ locale: props.locale, namespace: `tools.${tool.category}.${tool.translationKey}` }));
  const heading = props.heading ?? t?.('title');
  const topic = props.topic ?? t?.('shortTitle');
  if (!heading || !topic) throw new Error(`${props.toolSlug} has no heading or subject for its structured data`);
  const topicId = `${pageUrl}#topic`;

  const nodes: Array<JsonNode | null> = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      pageUrl,
      name: props.toolName,
      description: props.toolDescription,
      locale: props.locale,
      primaryImageId,
      breadcrumbId,
      speakableId,
      mainEntityId: applicationId,
      hasPartIds: takeaway ? [tldrId] : undefined,
      aboutId: topicId,
      abstract: takeaway?.lead,
      citation: sources.length ? sources.map((x) => ({ '@type': 'CreativeWork', name: x.title, author: { '@type': x.byOrganisation ? 'Organization' : 'Person', name: x.by }, datePublished: String(x.year), url: x.url })) : undefined,
      datePublished: dates.published,
      dateModified: dates.modified,
    }),
    buildBreadcrumbListNode({
      id: breadcrumbId,
      items: [
        { name: props.locale === 'hi' ? 'होम' : 'Home', url: localeUrl(props.locale) },
        { name: props.locale === 'hi' ? 'टूल्स' : 'Tools', url: localeUrl(props.locale, '/tools') },
        {
          name: props.categoryName,
          // Points at the static category hub route. The legacy anchor-only
          // form (/tools#categoryId) was a same-page scroll target, not a
          // distinct URL — BreadcrumbList rich results never treated it as
          // a parent page. The /tools/category/{id} hub is its own rankable
          // page with its own canonical, title, and ItemList.
          url: localeUrl(props.locale, `/tools/category/${props.categorySlug}`),
        },
        { name: heading, url: pageUrl },
      ],
    }),
    { '@type': 'DefinedTerm', '@id': topicId, name: topic },
    buildImageObjectNode({
      id: primaryImageId,
      url: props.heroImageUrl,
      caption: heading,
      representativeOfPage: true,
    }),
    buildImageObjectNode({ id: ogImageId, url: props.heroImageUrl }),
    buildWebApplicationNode({
      pageUrl,
      toolSlug: props.toolSlug,
      name: heading,
      description: props.toolDescription,
      locale: props.locale,
      primaryImageId,
    }),
    buildFaqPageNode({ pageUrl, faqs: props.faqs, datePublished: dates.published, dateModified: dates.modified }),
    takeaway
      ? buildTldrNode({ pageUrl, text: takeaway.lead, locale: props.locale, aboutId: topicId })
      : null,
    buildSpeakableNode({
      id: speakableId,
      // Tool pages always render <h1>; they do NOT render `data-speakable`
      // attributes. Including `[data-speakable]` here previously caused
      // Google Search Console to report "No matches found for expression
      // [data-speakable]" because the selector resolved to zero elements.
      // Only selectors whose target elements are known to exist on the
      // emission page belong in this array. #tldr qualifies now: every tool
      // page renders the short-answer block with that id, and the node above
      // carries the same text, so the selector resolves to exactly one element.
      cssSelectors: takeaway ? ['h1', '#tldr'] : ['h1'],
    }),
  ];

  return <EntityGraph nodes={nodes} />;
}

/**
 * Mahadasha planet page graph — for the programmatic per-planet pages at
 * /tools/mahadasha/[planet]. Each is a long-form Article
 * with its own breadcrumb (Home > Tools > Mahadasha Calculator > Shani
 * Mahadasha) and FAQ. Author is the VastuCart Editorial Team (Person → Organization).
 *
 * Emits: Org, WebSite, WebPage, BreadcrumbList (4), primary ImageObject,
 * OG ImageObject, Article, Person, FAQPage, SpeakableSpecification.
 */
export function MahadashaPlanetEntityGraph(props: {
  locale: string;
  planetSlug: string;
  planetName: string;
  parentToolSlug: string;
  parentToolName: string;
  title: string;
  /** The heading a visitor sees, without the search-title ending. */
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  heroImageUrl: string;
  faqs: Array<{ question: string; answer: string }>;
  articleSection?: string;
  keywords?: string | string[];
  wordCount?: number;
  readingTimeMinutes?: number;
  definedTerm: string;
  author?: Author;
}) {
  const author = props.author ?? PRIMARY_AUTHOR;
  const byId = authorId(author);
  const pagePath = `/tools/${props.parentToolSlug}/${props.planetSlug}`;
  const pageUrl = localeUrl(props.locale, pagePath);
  const primaryImageId = `${props.heroImageUrl}#primary`;
  const ogImageId = `${props.heroImageUrl}#og`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const speakableId = `${pageUrl}#speakable`;
  const articleId = `${pageUrl}#article`;

  const nodes: Array<JsonNode | null> = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      pageUrl,
      name: props.title,
      description: props.description,
      locale: props.locale,
      primaryImageId,
      breadcrumbId,
      speakableId,
      mainEntityId: articleId,
      datePublished: props.datePublished,
      dateModified: props.dateModified,
    }),
    buildBreadcrumbListNode({
      id: breadcrumbId,
      items: [
        { name: props.locale === 'hi' ? 'होम' : 'Home', url: localeUrl(props.locale) },
        { name: props.locale === 'hi' ? 'टूल्स' : 'Tools', url: localeUrl(props.locale, '/tools') },
        {
          name: props.parentToolName,
          url: localeUrl(props.locale, `/tools/${props.parentToolSlug}`),
        },
        { name: props.planetName, url: pageUrl },
      ],
    }),
    buildImageObjectNode({
      id: primaryImageId,
      url: props.heroImageUrl,
      caption: props.title,
      representativeOfPage: true,
    }),
    buildImageObjectNode({ id: ogImageId, url: props.heroImageUrl }),
    buildArticleNode({
      pageUrl,
      headline: props.headline,
      description: props.description,
      datePublished: props.datePublished,
      dateModified: props.dateModified,
      primaryImageId,
      authorId: byId,
      locale: props.locale,
      articleSection: props.articleSection,
      keywords: props.keywords,
      wordCount: props.wordCount,
      readingTimeMinutes: props.readingTimeMinutes,
      aboutTerm: props.definedTerm,
    }),
    buildAuthorNode(author),
    buildFaqPageNode({
      pageUrl,
      faqs: props.faqs,
      authorId: byId,
      datePublished: props.datePublished,
      dateModified: props.dateModified,
    }),
    buildSpeakableNode({
      id: speakableId,
      cssSelectors: ['h1', 'p[data-speakable]'],
    }),
  ];

  return <EntityGraph nodes={nodes} />;
}

/**
 * One-line drop-in for a blog post page.
 *
 * Emits: Org, Brand, WebSite, WebPage, BreadcrumbList, primary ImageObject,
 * OG ImageObject, BlogPosting, Person (author), FAQPage, SpeakableSpecification.
 */
export function BlogPostEntityGraph(props: {
  locale: string;
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  heroImageUrl: string;
  faqs: Array<{ question: string; answer: string }>;
  articleSection?: string;
  keywords?: string | string[];
  wordCount?: number;
  readingTimeMinutes?: number;
  author?: Author;
}) {
  const author = props.author ?? PRIMARY_AUTHOR;
  const byId = authorId(author);
  const pageUrl = localeUrl(props.locale, `/blog/${props.slug}`);
  const primaryImageId = `${props.heroImageUrl}#primary`;
  const ogImageId = `${props.heroImageUrl}#og`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const speakableId = `${pageUrl}#speakable`;
  const articleId = `${pageUrl}#article`;

  const nodes: Array<JsonNode | null> = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      pageUrl,
      name: props.title,
      description: props.description,
      locale: props.locale,
      primaryImageId,
      breadcrumbId,
      speakableId,
      mainEntityId: articleId,
      datePublished: props.datePublished,
      dateModified: props.dateModified,
    }),
    buildBreadcrumbListNode({
      id: breadcrumbId,
      items: [
        { name: props.locale === 'hi' ? 'होम' : 'Home', url: localeUrl(props.locale) },
        { name: props.locale === 'hi' ? 'ब्लॉग' : 'Blog', url: localeUrl(props.locale, '/blog') },
        { name: props.title, url: pageUrl },
      ],
    }),
    buildImageObjectNode({
      id: primaryImageId,
      url: props.heroImageUrl,
      caption: props.title,
      representativeOfPage: true,
    }),
    buildImageObjectNode({ id: ogImageId, url: props.heroImageUrl }),
    buildBlogPostingNode({
      pageUrl,
      headline: props.title,
      description: props.description,
      datePublished: props.datePublished,
      dateModified: props.dateModified,
      primaryImageId,
      authorId: byId,
      locale: props.locale,
      articleSection: props.articleSection,
      keywords: props.keywords,
      wordCount: props.wordCount,
      readingTimeMinutes: props.readingTimeMinutes,
    }),
    buildAuthorNode(author),
    buildFaqPageNode({
      pageUrl,
      faqs: props.faqs,
      authorId: byId,
      datePublished: props.datePublished,
      dateModified: props.dateModified,
    }),
    buildSpeakableNode({
      id: speakableId,
      cssSelectors: ['h1', '.hn-hero-sub', '.rd-article h2'],
    }),
  ];

  return <EntityGraph nodes={nodes} />;
}

/**
 * Number-meaning page graph — for programmatic pages like
 * /tools/life-path-number/[number]. Evergreen Article content that links
 * back to the parent calculator tool.
 *
 * Emits: Org, Brand, WebSite, WebPage, BreadcrumbList (4 items), primary
 * ImageObject, OG ImageObject, Article, Person (author), FAQPage,
 * SpeakableSpecification.
 */
export function NumberMeaningEntityGraph(props: {
  locale: string;
  parentToolSlug: string;
  parentToolName: string;
  categoryName: string;
  numberLabel: string;
  pagePath: string;
  title: string;
  /** The heading a visitor sees, without the search-title ending. */
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  heroImageUrl: string;
  faqs: Array<{ question: string; answer: string }>;
  articleSection?: string;
  keywords?: string | string[];
  wordCount?: number;
  readingTimeMinutes?: number;
  definedTerm: string;
  author?: Author;
}) {
  const author = props.author ?? PRIMARY_AUTHOR;
  const byId = authorId(author);
  const pageUrl = localeUrl(props.locale, props.pagePath);
  const primaryImageId = `${props.heroImageUrl}#primary`;
  const ogImageId = `${props.heroImageUrl}#og`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const speakableId = `${pageUrl}#speakable`;
  const articleId = `${pageUrl}#article`;

  const nodes: Array<JsonNode | null> = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      pageUrl,
      name: props.title,
      description: props.description,
      locale: props.locale,
      primaryImageId,
      breadcrumbId,
      speakableId,
      mainEntityId: articleId,
      datePublished: props.datePublished,
      dateModified: props.dateModified,
    }),
    buildBreadcrumbListNode({
      id: breadcrumbId,
      items: [
        { name: props.locale === 'hi' ? 'होम' : 'Home', url: localeUrl(props.locale) },
        { name: props.locale === 'hi' ? 'टूल्स' : 'Tools', url: localeUrl(props.locale, '/tools') },
        {
          name: props.parentToolName,
          url: localeUrl(props.locale, `/tools/${props.parentToolSlug}`),
        },
        { name: props.numberLabel, url: pageUrl },
      ],
    }),
    buildImageObjectNode({
      id: primaryImageId,
      url: props.heroImageUrl,
      caption: props.title,
      representativeOfPage: true,
    }),
    buildImageObjectNode({ id: ogImageId, url: props.heroImageUrl }),
    buildArticleNode({
      pageUrl,
      headline: props.headline,
      description: props.description,
      datePublished: props.datePublished,
      dateModified: props.dateModified,
      primaryImageId,
      authorId: byId,
      locale: props.locale,
      articleSection: props.articleSection,
      keywords: props.keywords,
      wordCount: props.wordCount,
      readingTimeMinutes: props.readingTimeMinutes,
      aboutTerm: props.definedTerm,
    }),
    buildAuthorNode(author),
    buildFaqPageNode({
      pageUrl,
      faqs: props.faqs,
      authorId: byId,
      datePublished: props.datePublished,
      dateModified: props.dateModified,
    }),
    buildSpeakableNode({
      id: speakableId,
      cssSelectors: ['h1', 'p[data-speakable]'],
    }),
  ];

  return <EntityGraph nodes={nodes} />;
}

/**
 * Lean graph for the homepage: Org, Brand, WebSite, WebPage, ImageObject,
 * SpeakableSpecification. No breadcrumb (home has no parent).
 */
export function HomePageEntityGraph(props: {
  locale: string;
  title: string;
  description: string;
  heroImageUrl?: string;
  tools?: Array<{
    name: string;
    slug: string;
    description?: string;
    applicationSubCategory?: string;
  }>;
  faqs?: Array<{ question: string; answer: string }>;
}) {
  const pageUrl = localeUrl(props.locale);
  const primaryImageUrl = props.heroImageUrl ?? BRAND_CONFIG.logo;
  const primaryImageId = `${primaryImageUrl}#home-primary`;
  const speakableId = `${pageUrl}#speakable`;
  const itemListId = `${pageUrl}#tools-itemlist`;

  const nodes: Array<JsonNode | null> = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      pageUrl,
      name: props.title,
      description: props.description,
      locale: props.locale,
      primaryImageId,
      speakableId,
      mainEntityId: props.tools && props.tools.length > 0 ? itemListId : undefined,
    }),
    buildImageObjectNode({
      id: primaryImageId,
      url: primaryImageUrl,
      caption: props.title,
      representativeOfPage: true,
    }),
    props.tools && props.tools.length > 0
      ? buildApplicationItemListNode({
          id: itemListId,
          locale: props.locale,
          apps: props.tools.map((t) => ({
            name: t.name,
            url: `${BRAND_CONFIG.url}${props.locale === 'hi' ? '/hi' : ''}/tools/${t.slug}`,
            description: t.description,
            applicationSubCategory: t.applicationSubCategory,
          })),
        })
      : null,
    buildFaqPageNode({ pageUrl, faqs: props.faqs ?? [] }),
    buildSpeakableNode({
      id: speakableId,
      cssSelectors: ['h1', 'h2'],
    }),
  ];

  return <EntityGraph nodes={nodes} />;
}

/**
 * Tools index graph: Org, Brand, WebSite, WebPage, BreadcrumbList, ItemList.
 */
export function ToolsIndexEntityGraph(props: {
  locale: string;
  title: string;
  description: string;
  heroImageUrl?: string;
  faqs?: Array<{ question: string; answer: string }>;
  tools: Array<{ name: string; slug: string; description?: string }>;
}) {
  const pageUrl = localeUrl(props.locale, '/tools');
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const itemListId = `${pageUrl}#itemlist`;
  const speakableId = `${pageUrl}#speakable`;
  const primaryImageId = props.heroImageUrl ? `${props.heroImageUrl}#primary` : undefined;

  const nodes: Array<JsonNode | null> = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      pageUrl,
      name: props.title,
      description: props.description,
      locale: props.locale,
      pageType: 'CollectionPage',
      primaryImageId,
      breadcrumbId,
      speakableId,
      mainEntityId: itemListId,
    }),
    props.heroImageUrl && primaryImageId
      ? buildImageObjectNode({
          id: primaryImageId,
          url: props.heroImageUrl,
          caption: props.title,
          representativeOfPage: true,
        })
      : null,
    buildBreadcrumbListNode({
      id: breadcrumbId,
      items: [
        { name: props.locale === 'hi' ? 'होम' : 'Home', url: localeUrl(props.locale) },
        { name: props.locale === 'hi' ? 'टूल्स' : 'Tools', url: pageUrl },
      ],
    }),
    buildItemListNode({
      id: itemListId,
      items: props.tools.map((t) => ({
        name: t.name,
        url: localeUrl(props.locale, `/tools/${t.slug}`),
        description: t.description,
      })),
    }),
    buildFaqPageNode({ pageUrl, faqs: props.faqs ?? [] }),
    buildSpeakableNode({
      id: speakableId,
      cssSelectors: ['h1', 'h2'],
    }),
  ];

  return <EntityGraph nodes={nodes} />;
}

/**
 * Category hub graph — /tools/category/{category}.
 *
 * Emits: Org, WebSite, CollectionPage (not plain WebPage — the page's
 * primary purpose is to list a filtered collection of software apps),
 * BreadcrumbList (Home > Tools > Category), ItemList whose elements are
 * full SoftwareApplication entities sharing @ids with the per-tool detail
 * pages, optional FAQPage when FAQs supplied, and Speakable.
 *
 * The @id sharing between this ItemList's SoftwareApplications and the
 * canonical tool-page SoftwareApplication lets Google treat the hub and
 * the detail page as referencing the same entity — strengthening the
 * knowledge-graph signal for each calculator without duplicating nodes.
 */
export function ToolsCategoryEntityGraph(props: {
  locale: string;
  categoryId: string;
  categoryName: string;
  title: string;
  description: string;
  heroImageUrl?: string;
  tools: Array<{
    name: string;
    slug: string;
    description?: string;
    applicationSubCategory?: string;
  }>;
  faqs?: Array<{ question: string; answer: string }>;
}) {
  const pageUrl = localeUrl(props.locale, `/tools/category/${props.categoryId}`);
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const itemListId = `${pageUrl}#itemlist`;
  const speakableId = `${pageUrl}#speakable`;
  const primaryImageId = props.heroImageUrl ? `${props.heroImageUrl}#primary` : undefined;

  const nodes: Array<JsonNode | null> = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      pageUrl,
      name: props.title,
      description: props.description,
      locale: props.locale,
      pageType: 'CollectionPage',
      primaryImageId,
      breadcrumbId,
      speakableId,
      mainEntityId: itemListId,
    }),
    props.heroImageUrl && primaryImageId
      ? buildImageObjectNode({
          id: primaryImageId,
          url: props.heroImageUrl,
          caption: props.categoryName,
          representativeOfPage: true,
        })
      : null,
    buildBreadcrumbListNode({
      id: breadcrumbId,
      items: [
        { name: props.locale === 'hi' ? 'होम' : 'Home', url: localeUrl(props.locale) },
        { name: props.locale === 'hi' ? 'टूल्स' : 'Tools', url: localeUrl(props.locale, '/tools') },
        { name: props.categoryName, url: pageUrl },
      ],
    }),
    buildApplicationItemListNode({
      id: itemListId,
      locale: props.locale,
      apps: props.tools.map((t) => ({
        name: t.name,
        url: localeUrl(props.locale, `/tools/${t.slug}`),
        description: t.description,
        applicationSubCategory: t.applicationSubCategory,
      })),
    }),
    buildFaqPageNode({ pageUrl, faqs: props.faqs ?? [] }),
    buildSpeakableNode({
      id: speakableId,
      cssSelectors: ['h1', 'h2'],
    }),
  ];

  return <EntityGraph nodes={nodes} />;
}

/**
 * Lean graph for static informational pages — /about, /privacy, /terms.
 * Emits Org, WebSite, WebPage (with optional `AboutPage` typing), and
 * BreadcrumbList. Use `pageType='AboutPage'` only on /about; the others
 * are plain `WebPage`. Without this, those pages emit zero JSON-LD and
 * fail the basic E-E-A-T crawler signal.
 */
export function StaticPageEntityGraph(props: {
  locale: string;
  pagePath: string;
  title: string;
  description: string;
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage';
  heroImageUrl?: string;
  faqs?: Array<{ question: string; answer: string }>;
  breadcrumb: Array<{ name: string; url: string }>;
}) {
  const pageUrl = localeUrl(props.locale, props.pagePath);
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const speakableId = `${pageUrl}#speakable`;
  const primaryImageId = props.heroImageUrl ? `${props.heroImageUrl}#primary` : undefined;

  const nodes: Array<JsonNode | null> = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      pageUrl,
      name: props.title,
      description: props.description,
      locale: props.locale,
      pageType: props.pageType ?? 'WebPage',
      primaryImageId,
      aboutId: props.pageType === 'AboutPage' ? ORG_ID : undefined,
      breadcrumbId,
      speakableId,
    }),
    props.heroImageUrl && primaryImageId
      ? buildImageObjectNode({
          id: primaryImageId,
          url: props.heroImageUrl,
          caption: props.title,
          representativeOfPage: true,
        })
      : null,
    buildBreadcrumbListNode({
      id: breadcrumbId,
      items: props.breadcrumb,
    }),
    buildFaqPageNode({ pageUrl, faqs: props.faqs ?? [] }),
    buildSpeakableNode({
      id: speakableId,
      cssSelectors: ['h1', 'h2'],
    }),
  ];

  return <EntityGraph nodes={nodes} />;
}

/**
 * Blog index hub — /blog and /hi/blog.
 *
 * Emits Org, WebSite, CollectionPage (the page lists posts so it is a
 * collection, not a plain WebPage), BreadcrumbList, and an ItemList of
 * recent BlogPostings (URLs only — the per-post detail pages emit full
 * BlogPosting nodes that share their @id by URL).
 */
export function BlogIndexEntityGraph(props: {
  locale: string;
  title: string;
  description: string;
  posts: Array<{ slug: string; title: string; description?: string }>;
}) {
  const pageUrl = localeUrl(props.locale, '/blog');
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const itemListId = `${pageUrl}#itemlist`;
  const speakableId = `${pageUrl}#speakable`;

  const nodes: Array<JsonNode | null> = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      pageUrl,
      name: props.title,
      description: props.description,
      locale: props.locale,
      pageType: 'CollectionPage',
      breadcrumbId,
      speakableId,
      mainEntityId: itemListId,
    }),
    buildBreadcrumbListNode({
      id: breadcrumbId,
      items: [
        { name: props.locale === 'hi' ? 'होम' : 'Home', url: localeUrl(props.locale) },
        { name: props.locale === 'hi' ? 'ब्लॉग' : 'Blog', url: pageUrl },
      ],
    }),
    buildItemListNode({
      id: itemListId,
      items: props.posts.map((p) => ({
        name: p.title,
        url: localeUrl(props.locale, `/blog/${p.slug}`),
        description: p.description,
      })),
    }),
    buildSpeakableNode({
      id: speakableId,
      cssSelectors: ['h1', 'h2'],
    }),
  ];

  return <EntityGraph nodes={nodes} />;
}
