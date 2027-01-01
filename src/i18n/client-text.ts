import type { AbstractIntlMessages } from 'next-intl';

/** The groups of text that components running in the browser read. Everything else stays on the server. */
export const CLIENT_TEXT = ['vcShell'] as const;

export const clientText = (all: AbstractIntlMessages): AbstractIntlMessages =>
  Object.fromEntries(CLIENT_TEXT.map((group) => [group, all[group]]));
