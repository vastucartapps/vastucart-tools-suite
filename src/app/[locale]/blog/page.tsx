import { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { getArticleArt } from '@/lib/tools/tool-art';
import { ReadingBody, ReadingCta, ReadingHero, ReadingPanel } from '@/components/heritage/Reading';
import { getAllPosts, getPostsByCategory, BLOG_CATEGORIES, type BlogPost } from '@/content/blog/posts';
import { buildSocialMetadata, pickTitle, clampDescription } from '@/lib/seo/social-metadata';
import { BlogIndexEntityGraph } from '@/components/seo/entity-graph';

interface BlogPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  const rawTitle = locale === 'hi'
    ? 'ज्योतिष, अंक ज्योतिष और वास्तु ब्लॉग | VastuCart'
    : 'Astrology, Numerology & Vastu Blog | VastuCart';
  const title = pickTitle([
    rawTitle,
    rawTitle.replace(/\s*\|\s*VastuCart\s*$/, '').trim(),
  ]);
  const rawDescription = locale === 'hi'
    ? 'कुंडली, अंक ज्योतिष, वास्तु और मुहूर्त पर विस्तृत हिन्दी मार्गदर्शिकाएँ। जन्म तिथि से व्यक्तित्व, दोष, रत्न और उपाय।'
    : 'In-depth guides on kundli, numerology, vastu and muhurat. Free articles on life paths, doshas, gemstones, remedies.';
  const description = clampDescription(rawDescription, 160);

  return {
    title: { absolute: title },
    description,
    keywords: locale === 'hi'
      ? ['ज्योतिष ब्लॉग', 'कुंडली गाइड हिंदी', 'अंक ज्योतिष लेख', 'वास्तु टिप्स', 'मूलांक भाग्यांक गाइड', 'मांगलिक दोष लेख']
      : ['astrology blog india', 'free kundli guides', 'numerology articles', 'vastu tips for home', 'life path number meaning', 'kundli matching guide'],
    alternates: {
      // /hi/blog still responds but lists the same English posts as /blog.
      // Canonical the Hindi hub to the English hub so Google consolidates
      // signals; restore the en/hi pair once Hindi blog content exists.
      canonical: '/blog',
      languages: {
        'x-default': '/blog',
        en: '/blog',
      },
    },
    ...buildSocialMetadata({
      title,
      description,
      url: locale === 'en' ? 'https://www.vastucart.in/blog' : `https://www.vastucart.in/${locale}/blog`,
      locale,
    }),
  };
}


function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="rd-post">
      <Image src={getArticleArt(post.images.hero)} alt={post.title} width={640} height={360} />
      <div>
        <h3>{post.title}</h3>
        <p>{post.description}</p>
        <span className="rd-small">{BLOG_CATEGORIES[post.category as keyof typeof BLOG_CATEGORIES]?.label} · {post.readingTime} min read</span>
      </div>
    </Link>
  );
}

function CategoryFilter({ active, locale }: { active: string | null; locale: string }) {
  const categories = [
    { key: null as string | null, label: 'All', count: getAllPosts().length },
    ...Object.entries(BLOG_CATEGORIES).map(([key, value]) => ({ key, label: value.label, count: getPostsByCategory(key as BlogPost['category']).length })),
  ].filter((c) => c.count > 0);
  return (
    <nav className="rd-filter" aria-label={locale === 'hi' ? 'विषय चुनें' : 'Choose a subject'}>
      {categories.map((c) => (
        <Link key={c.key ?? 'all'} href={c.key ? `/blog?category=${c.key}` : '/blog'} aria-current={active === c.key ? 'page' : undefined}>{c.label} ({c.count})</Link>
      ))}
    </nav>
  );
}

export default async function BlogPage({ params, searchParams }: BlogPageProps) {
  const { locale } = await params;
  const { category } = await searchParams;

  // Get posts based on filter
  const posts = category
    ? getPostsByCategory(category as BlogPost['category'])
    : getAllPosts();

  const featuredPosts = posts.filter(p => p.featured).slice(0, 3);
  // A filtered list has no featured row, so it must show every post of the subject.
  const listed = category ? posts : posts.filter(p => !featuredPosts.includes(p));

  const localeKey = (locale === 'hi' ? 'hi' : 'en') as 'en' | 'hi';
  const allPosts = getAllPosts();
  const blogIndexTitle = localeKey === 'hi'
    ? 'ज्योतिष, अंक ज्योतिष और वास्तु ब्लॉग — हिंदी में | VastuCart'
    : 'Astrology, Numerology & Vastu Blog — Free Guides | VastuCart';
  const blogIndexDesc = localeKey === 'hi'
    ? 'कुंडली, अंक ज्योतिष, वास्तु और मुहूर्त पर विस्तृत गाइड।'
    : 'In-depth guides on kundli, numerology, vastu and muhurat. Hindi & English.';

  return (
    <div className="b1-stage">
      <BlogIndexEntityGraph
        locale={localeKey}
        title={blogIndexTitle}
        description={blogIndexDesc}
        posts={allPosts.map((p) => ({
          slug: p.slug,
          title: p.title,
          description: p.description,
        }))}
      />
      <ReadingHero
        image="/images/dynamic/tools/gochar-transits/hero-wide.webp"
        crumbs={[{ label: locale === 'hi' ? 'होम' : 'Home', href: '/' }, { label: locale === 'hi' ? 'ब्लॉग' : 'Blog' }]}
        eyebrow={locale === 'hi' ? 'लेख' : 'Articles'}
        title={locale === 'hi' ? 'ज्ञान का भंडार' : 'Knowledge Hub'}
        lead={locale === 'hi'
          ? 'वैदिक ज्योतिष, अंकशास्त्र और वास्तु शास्त्र पर विस्तृत लेख'
          : 'In-depth guides on Vedic astrology, numerology, and Vastu shastra, each with a free calculator to try on your own details.'}
      />
      <ReadingBody wide>
        <CategoryFilter active={category ?? null} locale={locale} />
        {featuredPosts.length > 0 && !category && (
          <ReadingPanel title="Featured Articles"><div className="rd-posts">{featuredPosts.map((post) => <PostCard key={post.slug} post={post} />)}</div></ReadingPanel>
        )}
        <ReadingPanel title={`${category ? BLOG_CATEGORIES[category as keyof typeof BLOG_CATEGORIES]?.label ?? '' : 'All'} Articles`.trim()}>
          {listed.length > 0
            ? <div className="rd-posts">{listed.map((post) => <PostCard key={post.slug} post={post} />)}</div>
            : <p>There are no articles on this subject yet. <Link href="/blog">See all articles</Link></p>}
        </ReadingPanel>
        <ReadingCta title="Check it on your own details" text="Every article goes with a free calculator. No sign-up is needed." href="/tools" label="See all tools" />
      </ReadingBody>
    </div>
  );
}
