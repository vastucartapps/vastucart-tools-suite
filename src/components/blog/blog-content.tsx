import type { ReactNode } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { LastUpdated } from '@/components/seo/last-updated';
import { ReadingBody, ReadingByline, ReadingCta, ReadingFaq, ReadingHero, ReadingPanel } from '@/components/heritage/Reading';
import { HnLotusMark } from '@/components/heritage/StotraPrimitives';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { getArticleArt } from '@/lib/tools/tool-art';
import { BLOG_CATEGORIES, type BlogPost } from '@/content/blog/posts';

/** The parts an article is written with. Their look lives in heritage/reading.css. */
export function InfoCard({ title, children, icon }: { title: string; children: ReactNode; icon?: ReactNode }) {
  return (
    <div className="rd-card">
      {title && <h3 className="flex items-center gap-2">{icon}<span>{title}</span></h3>}
      <div>{children}</div>
    </div>
  );
}

const BOX = { tip: 'Pro Tip', important: 'Important', note: 'Note', warning: 'Warning' } as const;
export function HighlightBox({ children, type = 'tip' }: { children: ReactNode; type?: keyof typeof BOX }) {
  return <div className={`rd-card${type === 'warning' ? ' rd-card--warn' : ''}`}><p className="rd-eye">{BOX[type]}</p><div>{children}</div></div>;
}

export function FeatureList({ items, variant = 'check' }: { items: string[]; variant?: 'check' | 'star' | 'arrow' | 'number' }) {
  const List = variant === 'number' ? 'ol' : 'ul';
  return <List className={`rd-list${variant === 'number' ? ' rd-list--n' : ''}`}>{items.map((item) => <li key={item}><span>{item}</span></li>)}</List>;
}

export const SectionDivider = () => <div className="rd-orn" aria-hidden="true"><HnLotusMark size={24} /></div>;

export function RelatedToolCard({ title, description, href }: { title: string; description: string; href: string; icon?: ReactNode }) {
  return <div className="rd-links"><Link href={href}><strong>{title}</strong><span>{description}</span></Link></div>;
}

export const StatsCard = ({ stats }: { stats: { label: string; value: string }[] }) => (
  <div className="rd-stats">{stats.map((s) => <div key={s.label} className="rd-card"><div className="rd-big">{s.value}</div><div className="rd-small">{s.label}</div></div>)}</div>
);

export function ComparisonTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <ReadingTable>
      <thead><tr>{headers.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
    </ReadingTable>
  );
}

const TableOfContents = ({ items }: { items: BlogPost['tableOfContents'] }) => (
  <ReadingPanel title="Table of Contents">
    <nav className="rd-toc" aria-label="Table of Contents">
      <ol>{items.map((item) => <li key={item.id} className={item.level === 3 ? 'sub' : undefined}><a href={`#${item.id}`}>{item.title}</a></li>)}</ol>
    </nav>
  </ReadingPanel>
);

/** One article. Its structured data comes from BlogPostEntityGraph on the page. */
export default function BlogContent({ post, locale, relatedPosts = [], children }: { post: BlogPost; locale: string; relatedPosts?: BlogPost[]; children: ReactNode }) {
  const category = BLOG_CATEGORIES[post.category as keyof typeof BLOG_CATEGORIES]?.label ?? post.category;
  return (
    <article>
      <ReadingHero
        image={getArticleArt(post.images.hero)}
        crumbs={[{ label: locale === 'hi' ? 'होम' : 'Home', href: '/' }, { label: locale === 'hi' ? 'ब्लॉग' : 'Blog', href: '/blog' }, { label: post.title }]}
        eyebrow={category}
        title={post.title}
        lead={post.description}
      >
        <LastUpdated locale="en" path={`/blog/${post.slug}`} className="" />
        <span>{post.readingTime} min read</span>
      </ReadingHero>

      <ReadingBody>
        <ReadingByline locale={locale} />
        <TableOfContents items={post.tableOfContents} />
        <div className="rd-article">{children}</div>
        <ReadingFaq id="faqs" locale={locale} faqs={post.faqs} />
        {relatedPosts.length > 0 && (
          <ReadingPanel title="Related Articles">
            <div className="rd-posts">
              {relatedPosts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="rd-post">
                  <Image src={getArticleArt(p.images.hero)} alt={p.title} width={640} height={360} />
                  <div><h3>{p.title}</h3><p>{p.description}</p><span className="rd-small">{p.readingTime} min read</span></div>
                </Link>
              ))}
            </div>
          </ReadingPanel>
        )}
        <ReadingCta title="Try it on your own details" text={`Use our free ${category.toLowerCase()} calculator that goes with this article. No sign-up is needed.`} href={`/tools/${post.toolSlug}`} label="Use Free Calculator" />
      </ReadingBody>
    </article>
  );
}
