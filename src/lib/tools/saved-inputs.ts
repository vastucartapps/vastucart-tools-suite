'use client';

import { useEffect, useState } from 'react';

/**
 * What a visitor typed into a tool, carried from the form to the result page.
 *
 * It stays in the visitor's own browser tab and is gone when the tab closes. It is never put in the address,
 * so a birth date cannot end up in history, in analytics, in a server log or in a link somebody shares.
 * Only the entries are kept, never the result: the result page works it out again, so a result can never be
 * older than the calculation.
 */
const memory = new Map<string, string>(); // for browsers that refuse storage
const key = (tool: string) => `vastucart:${tool}`;

export function saveInputs(tool: string, inputs: object): void {
  const text = JSON.stringify(inputs);
  memory.set(tool, text);
  try { sessionStorage.setItem(key(tool), text); } catch { /* storage is off: memory still carries it to the next page */ }
}

export function readInputs<T>(tool: string): T | null {
  let text = memory.get(tool) ?? null;
  try { text = sessionStorage.getItem(key(tool)) ?? text; } catch { /* as above */ }
  if (!text) return null;
  try { return JSON.parse(text) as T; } catch { return null; }
}

export function clearInputs(tool: string): void {
  memory.delete(tool);
  try { sessionStorage.removeItem(key(tool)); } catch { /* nothing was stored */ }
}

/** undefined until the browser has been asked, null when there is nothing. The server always renders undefined. */
export function useSavedInputs<T>(tool: string): T | null | undefined {
  const [inputs, setInputs] = useState<T | null>();
  useEffect(() => setInputs(readInputs<T>(tool)), [tool]);
  return inputs;
}

/** A calendar date with no clock and no time zone in it, so it is the same day everywhere. */
export const dateToText = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export function textToDate(text: unknown): Date | null {
  const m = typeof text === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(text) : null;
  if (!m) return null;
  const date = new Date(+m[1], +m[2] - 1, +m[3]);
  return dateToText(date) === text ? date : null;
}
