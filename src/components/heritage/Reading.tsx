import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { HnBreadcrumbs, HnLotusMark } from './StotraPrimitives';
import './reading.css';

/**
 * The parts every page made for reading is built from: articles, planets, numbers, terms and the editorial team.
 * They share the header picture, the panel and the type of the rest of the site, so no page has a look of its own.
 */
export function ReadingHero({ crumbs, eyebrow, title, lead, image, children }: {
  crumbs: { label: string; href?: string }[]; eyebrow?: ReactNode; title: ReactNode; lead?: ReactNode; image: string; children?: ReactNode;
}) {
  return (
    <section className="hn-hero hn-hero--inner rd-hero">
      <img className={`hn-hero-bg${image.includes('-wide') ? '' : ' rd-side'}`} src={image} alt="" aria-hidden="true" fetchPriority="high" />
      <div className="hn-hero-scrim" aria-hidden="true" />
      <div className="hn-hero-in">
        <div className="hn-hero-copy">
          <HnBreadcrumbs items={crumbs} />
          {eyebrow && <p className="hn-pill-eye">{eyebrow}</p>}
          <h1 className="hn-hero-h1" data-speakable>{title}</h1>
          {lead && <p className="hn-hero-sub" data-speakable>{lead}</p>}
          {children && <div className="rd-meta">{children}</div>}
        </div>
      </div>
    </section>
  );
}

/** A page of reading. `wide` is for lists of cards. */
export const ReadingBody = ({ wide, children }: { wide?: boolean; children: ReactNode }) => (
  <div className={`hn-wrap hn-wrap--end rd${wide ? ' rd--wide' : ''}`}>{children}</div>
);

export function ReadingPanel({ title, id, children }: { title?: ReactNode; id?: string; children: ReactNode }) {
  return (
    <section className="hn-panel rd-panel" id={id}>
      {title && <div className="hn-panel-h"><h2><span className="rd-mark"><HnLotusMark size={20} /></span><span>{title}</span></h2></div>}
      {children}
    </section>
  );
}

export function ReadingByline({ locale, note }: { locale: string; note?: string }) {
  const hi = locale === 'hi';
  return (
    <div className="rd-byline">
      <img src="/logo-heritage.png" alt="" width={48} height={48} />
      <div>
        <span className="rd-small">{hi ? 'लेखन' : 'Written by'}</span>{' '}
        <Link href="/authors/vastucart-editorial" rel="author">{hi ? 'VastuCart सम्पादकीय टीम' : 'VastuCart Editorial Team'}</Link>
        {note && <p className="rd-small">{note}</p>}
      </div>
    </div>
  );
}

export const ReadingFacts = ({ facts }: { facts: { label: string; value: string }[] }) => (
  <dl className="rd-facts">{facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
);

export const ReadingChips = ({ items }: { items: string[] }) => <ul className="rd-chips">{items.map((x) => <li key={x} className="rd-chip">{x}</li>)}</ul>;

/** Opens without script, so every answer is in the page for readers and for search. */
export function ReadingFaq({ faqs, locale, id }: { faqs: { question: string; answer: string }[]; locale: string; id?: string }) {
  if (!faqs.length) return null;
  return (
    <ReadingPanel id={id} title={locale === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}>
      <div className="rd-faq">
        {faqs.map((f, i) => <details key={f.question} open={i === 0}><summary>{f.question}</summary><p>{f.answer}</p></details>)}
      </div>
    </ReadingPanel>
  );
}

export function ReadingCta({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <section className="hn-cta-band rd-cta">
      <div><h2>{title}</h2><p>{text}</p></div>
      <div className="hn-cta-acts"><Link href={href} className="hn-btn-gold">{label} <span aria-hidden="true">→</span></Link></div>
    </section>
  );
}
