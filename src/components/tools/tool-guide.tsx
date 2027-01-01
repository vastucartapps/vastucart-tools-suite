import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ToolSources } from '@/components/tools/tool-sources';
import { ARTICLE, EXPLANATION, getGuide, type Cell, type GuideTable, type Locale } from '@/content/tool-guides';
import type { DirectoryGuide } from '@/content/tool-guides/directory';
import './tool-guide.css';

interface Explanation { title: string; content?: string | string[]; sections?: { heading: string; paragraphs: string[] }[] }

const YOGAS: Record<Locale, Explanation> = {
  en: {
    title: 'Understanding yogas in Vedic astrology',
    content: [
      'A yoga is a named combination of planets in a birth chart. Some are read as support, some as a challenge, and some join two houses by an exchange of signs.',
      'This page checks all of them together. If you only want the combinations for position and success, the Raj Yoga tool goes deeper into those.',
    ],
  },
  hi: {
    title: 'वैदिक ज्योतिष में योगों को समझना',
    content: [
      'योग जन्म कुंडली में ग्रहों का एक नाम वाला संयोजन है। कुछ को सहायक माना जाता है, कुछ को चुनौती, और कुछ राशि परिवर्तन से दो भावों को जोड़ते हैं।',
      'यह पृष्ठ इन सबकी एक साथ जाँच करता है। केवल पद और सफलता वाले योग देखने हों तो राजयोग टूल उन्हें अधिक विस्तार से बताता है।',
    ],
  },
};

const inside = (cell: Cell) => (typeof cell === 'string' ? cell : <Link href={cell.href}>{cell.text}</Link>);

function Table({ table, id }: { table: GuideTable; id: string }) {
  // Short signs in many columns keep their grid. Words in many columns turn into one card for each row on a phone.
  const kind = table.head.length > 6 ? 'tg-grid' : table.head.length > 2 ? 'tg-cards' : '';
  return (
    <section className="tg-block" aria-labelledby={id}>
      <h3 id={id}>{table.caption}</h3>
      {table.intro && <p>{table.intro}</p>}
      <table className={`tg-table ${kind}`} aria-labelledby={id}>
        <thead><tr>{table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (c === 0 ? <th key={c} scope="row">{inside(cell)}</th> : <td key={c} data-label={table.head[c]}>{inside(cell)}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
      {table.note && <p className="tg-note">{table.note}</p>}
    </section>
  );
}

/**
 * The part of a tool page that is there to be read: what the subject is, one example worked out by hand, the whole
 * reference table, how to use the answer, and the books behind the rules. It is rendered on the server, and the
 * examples and tables come from the same engine as the tool, so the page cannot say one thing and the tool another.
 */
export async function ToolGuide({ slug, locale }: { slug: string; locale: Locale }) {
  let about: Explanation | undefined;
  if (slug === 'yoga-calculator') about = YOGAS[locale];
  else if (EXPLANATION[slug]) {
    const t = await getTranslations({ locale, namespace: EXPLANATION[slug] });
    about = t.raw('educational') as Explanation;
  }
  const guide = getGuide(slug, locale);
  const article = ARTICLE[slug];
  const hi = locale === 'hi';
  const intro = !about?.content || about.sections?.length ? [] : [about.content].flat();
  const sections = [...(about?.sections ?? []), ...guide.sections];
  const title = about?.title ?? (hi ? 'भाग्योदय को समझें' : 'Understanding Bhagyodaya');

  return (
    <section className="b1-band tg" aria-labelledby="guide-title">
      <div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2 id="guide-title">{title}</h2><span className="ln r" /></div>
        <div className="tg-body">
          {intro.length > 0 && <div className="tg-block">{intro.map((text) => <p key={text}>{text}</p>)}</div>}
          {guide.example && (
            <section className="tg-block tg-example" aria-labelledby="guide-example">
              <h3 id="guide-example">{guide.example.heading}</h3>
              <ol>{guide.example.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            </section>
          )}
          {guide.tables.map((table, i) => <Table key={table.caption} table={table} id={`guide-table-${i + 1}`} />)}
          {sections.map((section) => (
            <section key={section.heading} className="tg-block">
              <h3>{section.heading}</h3>
              {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
            </section>
          ))}
          {article && (
            <p className="tg-more">
              <a href={`/blog/${article}`} hrefLang="en">{hi ? 'इस विषय पर हमारा विस्तृत लेख पढ़ें (अंग्रेज़ी में)' : 'Read our longer article on this subject'} <span aria-hidden="true">→</span></a>
            </p>
          )}
          <ToolSources slug={slug} locale={locale} />
        </div>
      </div>
    </section>
  );
}

/** The same reading block for the pages that list tools. */
export function DirectoryGuideBlock({ guide, links }: { guide: DirectoryGuide; links?: { heading: string; items: { text: string; href: string; note?: string }[] }[] }) {
  return (
    <section className="b1-band tg" aria-labelledby="guide-title">
      <div className="b1-in">
        <div className="b1-sec-head"><span className="ln" /><h2 id="guide-title">{guide.title}</h2><span className="ln r" /></div>
        <div className="tg-body">
          {guide.tables.map((table, i) => <Table key={table.caption} table={table} id={`guide-table-${i + 1}`} />)}
          {guide.sections.map((section) => (
            <section key={section.heading} className="tg-block">
              <h3>{section.heading}</h3>
              {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
            </section>
          ))}
          {links?.filter((l) => l.items.length).map((l) => (
            <section key={l.heading} className="tg-block">
              <h3>{l.heading}</h3>
              <ul className="tg-links">{l.items.map((x) => <li key={x.href}><Link href={x.href}>{x.text}</Link>{x.note && <span> {x.note}</span>}</li>)}</ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
