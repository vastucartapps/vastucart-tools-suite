/** What each form may send. The browser and the server use the same rules. */
export const FORM_RULES = {
  contact: {
    subject: 'Contact',
    fields: { type: 20, name: 100, email: 200, company: 150, topic: 40, message: 1000 },
    required: { name: 1, email: 5, message: 10 },
  },
  'report-error': {
    subject: 'Error report',
    fields: { page: 300, issue: 40, device: 20, email: 200, message: 2000 },
    required: { message: 10 },
  },
  feedback: {
    subject: 'Feedback',
    fields: { rating: 1, area: 40, message: 2000 },
    required: { rating: 1, message: 6 },
  },
  'request-tool': {
    subject: 'Tool request',
    fields: { tool: 150, category: 40, email: 200, message: 2000 },
    required: { tool: 2, message: 12 },
  },
} as const;

export type FormKind = keyof typeof FORM_RULES;
export const isFormKind = (kind: string): kind is FormKind => Object.hasOwn(FORM_RULES, kind);
export const isEmail = (text: string) => /^[^\s@<>,;:"()]+@[^\s@<>,;:"()]+\.[^\s@<>,;:"()]{2,}$/.test(text);

/** The cleaned values, or null when something required is missing, too long or not text. */
export function readForm(kind: FormKind, input: unknown): Record<string, string> | null {
  if (!input || typeof input !== 'object') return null;
  const given = input as Record<string, unknown>;
  const { fields, required } = FORM_RULES[kind];
  const clean: Record<string, string> = {};
  for (const [name, max] of Object.entries(fields)) {
    const value = given[name] ?? '';
    if (typeof value !== 'string' || value.length > max) return null;
    // A line break in a one-line field could add a header to the mail.
    clean[name] = (name === 'message' ? value : value.replace(/[\r\n\t]+/g, ' ')).trim();
  }
  for (const [name, min] of Object.entries(required)) if (clean[name].length < min) return null;
  return clean.email && !isEmail(clean.email) ? null : clean;
}
