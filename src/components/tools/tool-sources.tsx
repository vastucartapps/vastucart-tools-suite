import { getSources } from '@/lib/tools/sources';

const LABEL = {
  en: { heading: 'Where these rules come from', read: 'Read the original', newTab: 'opens in a new tab' },
  hi: { heading: 'ये नियम कहाँ से आए हैं', read: 'मूल पाठ पढ़ें', newTab: 'नए टैब में खुलेगा' },
} as const;

/** The books and rules behind a tool, each with what it says and a link to the original. */
export function ToolSources({ slug, locale }: { slug: string; locale: 'en' | 'hi' }) {
  const sources = getSources(slug);
  if (!sources.length) return null;
  const t = LABEL[locale];
  return (
    <section aria-labelledby="sources-title" className="mt-8 rounded-2xl border border-deepteal-100 bg-cream-50 p-5 sm:p-8">
      <h2 id="sources-title" className="text-xl font-bold text-gray-900">{t.heading}</h2>
      <ul className="mt-4 space-y-4">
        {sources.map((source) => (
          <li key={source.url + source.place.en} className="text-gray-700">
            <p>
              <cite className="font-semibold not-italic text-gray-900">{source.title}</cite>, {source.by}, {source.year}. {source.place[locale]}.
            </p>
            <p className="mt-1 text-[0.9375rem] leading-relaxed">{source.says[locale]}</p>
            <a href={source.url} rel="noopener" target="_blank" className="inline-flex min-h-[44px] items-center text-sm font-medium text-deepteal-700 underline underline-offset-4">
              {t.read}<span className="sr-only">: {source.title} ({t.newTab})</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
