import { DirectoryGuideBlock } from '@/components/tools/tool-guide';
import { categoryGuide } from '@/content/tool-guides/directory';
import { loadConcept, conceptPath } from '@/lib/concepts';
import { getPostBySlug } from '@/content/blog/posts';
import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  TOOL_CATEGORIES,
  CATEGORY_NAMES,
  CATEGORY_DESCRIPTIONS,
  CATEGORY_SEO,
  getCategoryById,
  type ToolCategory,
} from '@/config/tools';
import { toolCategoryPath } from '@/config/routes';
import { getToolTranslation, formatSlugToTitle, validateLocale } from '@/lib/utils/translations';
import { ToolsCategoryEntityGraph } from '@/components/seo/entity-graph';
import { buildSocialMetadata, pageUrl, pickTitle, clampDescription } from '@/lib/seo/social-metadata';
import { CATEGORY_HERO_ART, getToolArt } from '@/lib/tools/tool-art';
import { ToolsDirectoryGrid, type DirectoryToolItem } from '@/components/heritage/ToolsDirectoryGrid';
import { ToolFaqGuide } from '@/components/heritage';
import { getCategoryFaqs } from '@/lib/seo/site-page-faqs';
import { HnBreadcrumbs, HnLotusMark, HnRibbon } from '@/components/heritage/StotraPrimitives';
import '@/components/heritage/batch1-tools.css';
import '@/components/heritage/heritage-pages.css';

export const revalidate = 3600;

interface Props { params: Promise<{ locale: string; category: string }>; }

const CATEGORY_IDS: ToolCategory[] = ['numerology', 'astrology', 'vastu', 'muhurat'];
function isValidCategory(value: string): value is ToolCategory {
  return (CATEGORY_IDS as string[]).includes(value);
}

export function generateStaticParams() {
  return ['en', 'hi'].flatMap((locale) => CATEGORY_IDS.map((category) => ({ locale, category })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, category } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  if (!isValidCategory(category)) return { title: 'Category Not Found' };
  const seo = CATEGORY_SEO[category];
  const canonical = `/tools/category/${category}`;
  const rawTitle = seo.title[locale];
  const title = pickTitle([rawTitle, rawTitle.replace(/\s*\|\s*VastuCart\s*$/, '').trim()]);
  const description = clampDescription(seo.description[locale], 160);
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: locale === 'en' ? canonical : `/${locale}${canonical}`,
      languages: { en: canonical, hi: `/hi${canonical}`, 'x-default': canonical },
    },
    ...buildSocialMetadata({ title, description, url: pageUrl(locale, canonical), locale, type: 'website' }),
  };
}

export default async function ToolsCategoryPage({ params }: Props) {
  const { locale: rawLocale, category } = await params;
  const locale = validateLocale(rawLocale) as 'en' | 'hi';
  setRequestLocale(locale);
  if (!isValidCategory(category)) notFound();
  const isHi = locale === 'hi';

  const tTools = await getTranslations({ locale, namespace: 'tools' });
  const categoryDef = getCategoryById(category);
  if (!categoryDef) notFound();
  const seo = CATEGORY_SEO[category];

  const items: DirectoryToolItem[] = categoryDef.tools
    .filter((t) => t.isActive)
    .map((t) => ({
      slug: t.slug,
      category,
      categoryLabel: CATEGORY_NAMES[category][locale],
      title: getToolTranslation(tTools, categoryDef.translationKey, t.translationKey, 'shortTitle', formatSlugToTitle(t.slug)),
      description: getToolTranslation(tTools, categoryDef.translationKey, t.translationKey, 'description', ''),
      inputLabel: category === 'numerology' ? (isHi ? 'नाम / जन्म तिथि' : 'Name / DOB') : category === 'vastu' ? (isHi ? 'दिशा / अंक' : 'Room / Door') : category === 'muhurat' ? (isHi ? 'शहर व प्रकार' : 'Event & City') : (isHi ? 'जन्म विवरण' : 'Birth Details'),
      imageSrc: getToolArt(t.slug),
    }));

  if (category === 'astrology' && !items.some((x) => x.slug === 'yoga-calculator')) {
    items.push({
      slug: 'yoga-calculator',
      category: 'astrology',
      categoryLabel: CATEGORY_NAMES.astrology[locale],
      title: isHi ? 'संपूर्ण योग कैलकुलेटर' : 'All Yogas Calculator',
      description: isHi ? 'राजयोग, धनयोग, गजकेसरी, बुधादित्य व पंच महापुरुष योगों की संपूर्ण जाँच।' : 'Detect Raj, Dhana, Gaja Kesari, Budhaditya & Pancha Mahapurusha yogas.',
      inputLabel: isHi ? 'जन्म विवरण' : 'Birth Details',
      imageSrc: getToolArt('yoga-calculator'),
    });
  }

  const faqs = getCategoryFaqs(category, locale);
  // A term or an article that is not published is left out, so the list never leads to a missing page.
  const concepts = seo.relatedConceptSlugs.flatMap((slug) => { const c = loadConcept(slug); return c ? [{ text: c.ascii || c.name, href: conceptPath(c), note: c.description }] : []; });
  const articles = seo.relatedBlogSlugs.flatMap((slug) => { const post = getPostBySlug(slug); return post ? [{ text: post.title, href: `/blog/${post.slug}` }] : []; });

  return (
    <div className="b1-stage">
      <ToolsCategoryEntityGraph
        locale={locale}
        categoryId={category}
        categoryName={CATEGORY_NAMES[category][locale]}
        title={seo.title[locale]}
        description={seo.description[locale]}
        heroImageUrl={`https://www.vastucart.in${CATEGORY_HERO_ART[category]}`}
        faqs={faqs.map((f) => ({ question: f.question, answer: f.answer }))}
        tools={items.map((d) => ({ name: d.title, slug: d.slug, description: d.description }))}
      />

      <section className="hn-hero hn-hero--inner">
        <img className="hn-hero-bg" src={CATEGORY_HERO_ART[category]} alt="" aria-hidden="true" fetchPriority="high" />
        <div className="hn-hero-scrim" aria-hidden="true" />
        <div className="hn-hero-in">
          <div className="hn-hero-copy">
            <HnBreadcrumbs
              items={[
                { label: isHi ? 'होम' : 'Home', href: '/' },
                { label: isHi ? 'सभी टूल्स' : 'All Tools', href: '/tools' },
                { label: CATEGORY_NAMES[category][locale] },
              ]}
            />
            <p className="hn-pill-eye">{isHi ? `${items.length} सक्रिय टूल्स` : `${items.length} Live Calculators`}</p>
            <h1 className="hn-hero-h1">{seo.heading[locale]}</h1>
            <p className="hn-hero-sub">{CATEGORY_DESCRIPTIONS[category][locale]}</p>
          </div>
        </div>
      </section>

      <HnRibbon
        ariaLabel={isHi ? 'श्रेणियाँ' : 'Categories'}
        stats={TOOL_CATEGORIES.map((c) => {
          const cnt = c.tools.filter((t) => t.isActive).length + (c.id === 'astrology' ? 1 : 0);
          return {
            value: String(cnt),
            label: CATEGORY_NAMES[c.id][locale],
            href: toolCategoryPath(c.id),
            active: c.id === category,
            icon:
              c.id === 'astrology' ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="8" /><path d="M12 4v16M4 12h16" /></svg>
              : c.id === 'numerology' ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" /></svg>
              : c.id === 'vastu' ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z" /></svg>
              : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
          };
        })}
      />

      <div className="hn-wrap hn-wrap--end">
        <section className="hn-panel" aria-labelledby="cat-dir-h">
          <div className="hn-panel-h">
            <h2 id="cat-dir-h">
              <span style={{ color: '#b08d57', display: 'inline-flex' }}><HnLotusMark size={20} /></span>
              <span>{isHi ? `${CATEGORY_NAMES[category][locale]} कैलकुलेटर` : `Explore ${CATEGORY_NAMES[category][locale]} Calculators`}</span>
            </h2>
          </div>
          <Suspense fallback={null}>
            <ToolsDirectoryGrid locale={locale} tools={items} showCategoryFilters={false} initialCategory={category} />
          </Suspense>
        </section>
      </div>

      <DirectoryGuideBlock
        guide={categoryGuide(category, locale)}
        links={[{ heading: isHi ? 'इस विषय के शब्द (अंग्रेज़ी में)' : 'Terms worth knowing', items: concepts }, { heading: isHi ? 'आगे पढ़ें (अंग्रेज़ी में)' : 'Further reading', items: articles }]}
      />

      <ToolFaqGuide
        eyebrow={isHi ? `${CATEGORY_NAMES[category][locale]} प्रश्नोत्तरी` : `${CATEGORY_NAMES[category][locale]} FAQ`}
        heading={isHi ? `${CATEGORY_NAMES[category][locale]} से जुड़े सामान्य प्रश्न` : `Common ${CATEGORY_NAMES[category][locale]} Questions`}
        intro={isHi ? 'सिद्धांत, गणना पद्धति और व्यावहारिक उपयोग पर त्वरित एवं संतुलित उत्तर।' : 'Clear, balanced answers covering methodology, accuracy, and everyday usage.'}
        items={faqs}
        helpCard={{
          title: isHi ? 'व्यक्तिगत मार्गदर्शन चाहिए?' : 'Need Personal Guidance?',
          description: isHi ? 'ऑटोमेटेड टूल्स से आगे विशेषज्ञ के साथ शांत 1-ऑन-1 सत्र बुक करें।' : 'Speak privately with an experienced specialist for tailored chart or floor-plan insight.',
          ctaLabel: isHi ? 'परामर्श देखें' : 'Consult Experts',
          ctaHref: 'https://consultations.vastucart.in',
        }}
      />
    </div>
  );
}
