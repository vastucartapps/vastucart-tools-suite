import { LastUpdated } from '@/components/seo/last-updated';
import { getTakeaway } from '@/lib/tools/takeaway';

/**
 * The short answer, at the top of a calculator's explanatory content.
 *
 * A calculator page is mostly a form, and a form answers nobody until they have found their birth
 * certificate. Someone who arrived from "what is a mahadasha" should not have to. This block answers the
 * page's own question in two or three sentences, before anything asks them for anything.
 *
 * It is a server component on purpose. The text is in the HTML that every visitor and every crawler
 * receives, there is no client bundle, nothing to hydrate and so nothing that can disagree with itself.
 *
 * The heading a reader sees is plain language. The machine-facing name lives in the element id and in the
 * structured data, where that vocabulary belongs; nothing is shown to a crawler that is not shown to a
 * reader, which is the line between being quotable and being penalised.
 */

const LABEL = {
  en: { heading: 'Quick Answer' },
  hi: { heading: 'सीधा जवाब' },
} as const;

export function ToolTakeaway({ slug, locale }: { slug: string; locale: 'en' | 'hi' }) {
  const takeaway = getTakeaway(slug, locale);
  if (!takeaway) return null;

  const strings = LABEL[locale] ?? LABEL.en;

  // Letter-spaced small capitals are a Latin device. Devanagari has no capitals to set, and spacing it
  // out pulls apart conjuncts that are meant to touch, so the Hindi labels are set plainly instead.
  const labelType =
    locale === 'hi'
      ? 'text-caption font-semibold text-deepteal-500'
      : 'text-caption font-semibold uppercase tracking-[0.14em] text-deepteal-500';
  const factLabelType =
    locale === 'hi'
      ? 'text-caption font-semibold text-earth-400'
      : 'text-caption font-semibold uppercase tracking-[0.1em] text-earth-400';

  return (
    <section
      id="tldr"
      aria-labelledby="tldr-title"
      className="relative mx-auto my-6 rounded-[20px] border border-[#b08d57]/60 bg-gradient-to-b from-[#fcf5e7] to-[#f4e6ce] p-6 shadow-[0_0_0_4px_rgba(249,243,233,0.78),0_0_0_5px_rgba(176,141,87,0.24),0_18px_40px_rgba(42,22,12,0.09)] sm:p-8 lg:px-10 lg:py-9"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_1px_minmax(0,1fr)] lg:items-center lg:gap-10">
        <div>
          <h2
            id="tldr-title"
            className={labelType}
          >
            {strings.heading}
          </h2>
          <p className="mt-3 text-[1.0625rem] font-medium leading-[1.62] text-[#201817] sm:text-[1.1875rem] sm:leading-[1.65]">
            {takeaway.lead}
          </p>
        </div>

        <div className="hidden h-full min-h-[116px] w-px bg-gradient-to-b from-transparent via-[#b08d57]/45 to-transparent lg:block" aria-hidden="true" />

        <dl className="grid gap-4 border-t border-[#b08d57]/30 pt-5 lg:grid-cols-1 lg:gap-3.5 lg:border-t-0 lg:pt-0">
          {takeaway.facts.map((fact) => (
            <div key={fact.label}>
              <dt className={factLabelType}>
                {fact.label}
              </dt>
              <dd className="mt-1 text-[0.9375rem] leading-[1.5] text-[#3a2c27]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <LastUpdated locale={locale} path={`/tools/${slug}`} className="mt-5 text-sm text-[#5b4038]" />
    </section>
  );
}
