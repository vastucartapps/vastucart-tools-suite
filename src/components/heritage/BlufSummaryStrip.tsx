import React from 'react';

export interface BlufSummaryStripProps {
  /** Direct label, e.g. "At a Glance" / "संक्षिप्त सार" */
  eyebrow: string;
  /** 40–60 word BLUF / TL;DR summary rendered verbatim in SSR HTML for AEO/GEO crawlers */
  summary: string;
  /** Exactly 3 concise, scannable facts */
  facts: [string, string, string] | string[];
}

export function BlufSummaryStrip({ eyebrow, summary, facts }: BlufSummaryStripProps) {
  return (
    <section className="ts-section ts-section--tight" aria-label={eyebrow}>
      <div className="ts-wrap">
        <div className="ts-bluf" data-aeo-bluf="true">
          <div>
            <p className="ts-eyebrow">{eyebrow}</p>
            <p className="ts-bluf-text">{summary}</p>
          </div>
          <ul className="ts-bluf-facts">
            {facts.slice(0, 3).map((fact) => (
              <li key={fact}>
                <span className="ts-bluf-dot" aria-hidden="true" />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
