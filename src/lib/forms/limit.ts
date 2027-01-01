/** At most 5 messages in 10 minutes from one visitor, and 60 an hour in all. Kept in memory: one server runs the site. */
const MINUTE = 60_000;
const perVisitor = new Map<string, number[]>();
let all: number[] = [];

export function allow(visitor: string, now = Date.now()): boolean {
  all = all.filter((t) => now - t < 60 * MINUTE);
  for (const [key, times] of perVisitor) if (times.every((t) => now - t >= 10 * MINUTE)) perVisitor.delete(key);
  const mine = (perVisitor.get(visitor) ?? []).filter((t) => now - t < 10 * MINUTE);
  if (mine.length >= 5 || all.length >= 60) return false;
  perVisitor.set(visitor, [...mine, now]);
  all.push(now);
  return true;
}
