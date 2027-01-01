import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';

type Any = ReactElement<{ children?: ReactNode }>;
const textOf = (node: ReactNode): string =>
  typeof node === 'string' || typeof node === 'number' ? String(node)
    : Array.isArray(node) ? node.map(textOf).join('')
      : isValidElement(node) ? textOf((node as Any).props.children) : '';
const elements = (node: ReactNode): Any[] => Children.toArray(node).filter(isValidElement) as Any[];

/** A table that a phone shows as cards: each cell carries the name of its column, so nothing is cut and nothing scrolls sideways. */
export function ReadingTable({ children }: { children: ReactNode }) {
  const parts = elements(children);
  const headRow = elements(parts.find((p) => p.type === 'thead')?.props.children)[0];
  const names = elements(headRow?.props.children).map((c) => textOf(c).trim());
  const cards = names.length > 2;
  return (
    <table className={`rd-table${cards ? ' rd-table--cards' : ''}`}>
      {!cards ? children : parts.map((part) => part.type !== 'tbody' ? part : cloneElement(part, undefined,
        elements(part.props.children).map((row) => cloneElement(row, undefined,
          elements(row.props.children).map((cell, i) => cloneElement(cell as ReactElement<Record<string, unknown>>, { 'data-label': names[i] }))))))}
    </table>
  );
}

/** The same for a table that arrives as ready HTML. */
export const tablesAsCards = (html: string) => html.replace(/<table[^>]*>([\s\S]*?)<\/table>/g, (_, inner: string) => {
  const names = [...(inner.match(/<thead>[\s\S]*?<\/thead>/)?.[0] ?? '').matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/"/g, '&quot;').trim());
  if (names.length < 3) return `<table class="rd-table">${inner}</table>`;
  const body = inner.replace(/<tbody>[\s\S]*<\/tbody>/, (tbody) => tbody.replace(/<tr[^>]*>[\s\S]*?<\/tr>/g, (row) => {
    let i = 0;
    return row.replace(/<td/g, () => `<td data-label="${names[i++] ?? ''}"`);
  }));
  return `<table class="rd-table rd-table--cards">${body}</table>`;
});
