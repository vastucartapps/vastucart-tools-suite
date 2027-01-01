/**
 * Versioned tab-scoped sessionStorage helper for the VastuCart two-page tool architecture.
 * Rule (09-tools-suite.md A6 & BINDING.md):
 * - Inputs live ONLY in sessionStorage (this tab) — never in the URL, never on the server.
 * - Result pages recalculate LIVE from the saved inputs so fixed formulas never serve stale results.
 */

const PREFIX = 'vc_tool_input_v1:';
const SHARED_DOB_KEY = 'vc_shared_dob_v1';

export function saveToolInputs<T>(toolSlug: string, inputs: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(`${PREFIX}${toolSlug}`, JSON.stringify(inputs));
  } catch {
    // Storage quota or private mode — fail quietly
  }
}

export function loadToolInputs<T>(toolSlug: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(`${PREFIX}${toolSlug}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function clearToolInputs(toolSlug: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(`${PREFIX}${toolSlug}`);
  } catch {
    // ignore
  }
}

export function saveSharedBirthDate(isoDate: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(SHARED_DOB_KEY, isoDate);
  } catch {
    // ignore
  }
}

export function loadSharedBirthDate(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem(SHARED_DOB_KEY);
  } catch {
    return null;
  }
}
