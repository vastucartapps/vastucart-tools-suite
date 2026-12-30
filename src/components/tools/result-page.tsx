'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import { ArrowLeft, Pencil, Printer, RotateCcw } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { LegalDisclaimer } from './legal-disclaimer';
import { NetworkRelated } from './network-related';
import { ShareResult } from './share-result';
import { clearInputs } from '@/lib/tools/saved-inputs';

const TEXT = {
  en: {
    back: 'Back to the calculator', edit: 'Edit details', again: 'Check another', pdf: 'Save as PDF', share: 'Share', copied: 'Copied!',
    actions: 'What you can do with this result', emptyTitle: 'No result to show yet',
    empty: 'Your details are kept only in the browser tab where you entered them, so this page is empty in a new tab or on another device.',
    start: 'Open the calculator', loading: 'Working out your result…',
  },
  hi: {
    back: 'कैलकुलेटर पर वापस', edit: 'विवरण बदलें', again: 'दूसरा जाँचें', pdf: 'PDF सहेजें', share: 'साझा करें', copied: 'कॉपी हो गया!',
    actions: 'इस परिणाम के साथ आप क्या कर सकते हैं', emptyTitle: 'अभी दिखाने के लिए कोई परिणाम नहीं',
    empty: 'आपके विवरण केवल उसी ब्राउज़र टैब में रहते हैं जहाँ आपने उन्हें भरा था, इसलिए नए टैब या दूसरे उपकरण पर यह पेज खाली रहता है।',
    start: 'कैलकुलेटर खोलें', loading: 'आपका परिणाम तैयार हो रहा है…',
  },
} as const;

const linkButton =
  'inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-deepteal-200 bg-white px-3 py-1.5 text-sm font-medium text-deepteal-700 transition-colors hover:border-deepteal-400 hover:bg-deepteal-50 focus:outline-none focus:ring-2 focus:ring-deepteal-500 focus:ring-offset-2 min-h-[44px]';

/**
 * The second screen of every tool: one visitor's result.
 *
 * `state` is 'loading' until the browser has been asked for the saved entries, 'empty' when there are none
 * (a new tab, a shared address), and 'ready' with a result in `children`.
 */
export function ResultPage({ tool, locale, state, heading, about, share, topic, children }: {
  tool: string;
  locale: 'en' | 'hi';
  state: 'loading' | 'empty' | 'ready';
  /** The page heading, for example "Your vehicle number result". */
  heading: string;
  /** One line that says what the result is for, for example the number plate. */
  about?: string;
  share?: { title: string; text: string };
  topic: 'numerology' | 'astrology' | 'vastu' | 'muhurat';
  children?: ReactNode;
}) {
  const t = TEXT[locale];
  const h1 = useRef<HTMLHeadingElement>(null);
  const toolPath = `/tools/${tool}`;

  // A page change in the browser says nothing to a screen reader. Moving focus to the heading does.
  useEffect(() => { if (state !== 'loading') h1.current?.focus({ preventScroll: true }); }, [state]);

  return (
    <div className="min-h-screen bg-cream-50 pattern-zodiac px-4 py-8 print:bg-white print:p-0">
      <div className="mx-auto max-w-4xl">
        <Link href={toolPath} className="no-print inline-flex min-h-[44px] items-center gap-2 text-sm text-deepteal-700 hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.back}
        </Link>

        <header className="mb-6 mt-4 text-center">
          <h1 ref={h1} tabIndex={-1} className="text-heading-1 font-bold tracking-tight text-gray-900 outline-none">
            {state === 'empty' ? t.emptyTitle : heading}
          </h1>
          {state === 'ready' && about && <p className="mt-2 text-gray-700">{about}</p>}
        </header>

        {state === 'loading' && <p role="status" className="py-16 text-center text-gray-600">{t.loading}</p>}

        {state === 'empty' && (
          <div className="mx-auto max-w-xl rounded-2xl border border-deepteal-100 bg-cream-50 p-6 text-center shadow-sm">
            <p className="text-gray-700">{t.empty}</p>
            <Link href={toolPath} className={`${linkButton} mt-5 px-5`}>{t.start}</Link>
          </div>
        )}

        {state === 'ready' && (
          <>
            {children}
            <div role="group" aria-label={t.actions} className="no-print my-8 flex flex-wrap items-center justify-center gap-3">
              <Link href={toolPath} className={linkButton}><Pencil className="h-4 w-4" aria-hidden="true" />{t.edit}</Link>
              <Link href={toolPath} onClick={() => clearInputs(tool)} className={linkButton}><RotateCcw className="h-4 w-4" aria-hidden="true" />{t.again}</Link>
              <Button variant="secondary" size="sm" className="min-h-[44px]" onClick={() => window.print()} leftIcon={<Printer className="h-4 w-4" aria-hidden="true" />}>{t.pdf}</Button>
              {share && (
                <ShareResult
                  title={share.title}
                  text={share.text}
                  url={`https://www.vastucart.in${locale === 'en' ? '' : `/${locale}`}${toolPath}`}
                  shareLabel={t.share}
                  copiedLabel={t.copied}
                />
              )}
            </div>
            <div className="no-print"><NetworkRelated placement="tool-result-related" topic={topic} context={`${heading} ${topic}`} /></div>
            <LegalDisclaimer locale={locale} />
            <p className="mt-6 hidden text-center text-sm print:block">www.vastucart.in{toolPath}</p>
          </>
        )}
      </div>
    </div>
  );
}
