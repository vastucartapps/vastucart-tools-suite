'use client';

import { useCallback, useEffect, useTransition } from 'react';
import { useRouter } from '@/i18n/navigation';

/**
 * Opens the result page of a tool.
 *
 * The sums take a few thousandths of a second. What people waited for was the result page, which was only asked for
 * after the button was pressed. It holds nothing personal, so it is fetched while the form is being filled in, and
 * `opening` stays true from the press until the result is on the screen.
 */
export function useResultPage(slug: string) {
  const router = useRouter();
  const [opening, start] = useTransition();
  const path = `/tools/${slug}/result`;

  /** Fetch the page ahead of time. Asking again costs nothing while the copy is fresh. */
  const warm = useCallback(() => router.prefetch(path), [router, path]);
  const open = useCallback(() => start(() => router.push(path)), [router, path]);

  useEffect(() => {
    // Wait for the form itself to finish loading first.
    if (document.readyState === 'complete') { warm(); return; }
    window.addEventListener('load', warm, { once: true });
    return () => window.removeEventListener('load', warm);
  }, [warm]);

  return { open, opening, warm };
}
