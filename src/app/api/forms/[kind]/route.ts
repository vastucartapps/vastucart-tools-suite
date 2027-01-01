import { NextResponse } from 'next/server';
import { deliverForm } from '@/lib/forms/deliver';
import { isFormKind, readForm } from '@/lib/forms/rules';
import { allow } from '@/lib/forms/limit';

export const dynamic = 'force-dynamic';

const reply = (status: number, sent = false) =>
  NextResponse.json({ sent }, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!isFormKind(kind)) return reply(404);

  // Only our own pages may use this.
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  const origin = request.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return reply(403);

  const raw = await request.text();
  if (raw.length > 12_000) return reply(413);
  let input: Record<string, unknown>;
  try {
    input = JSON.parse(raw);
  } catch {
    return reply(400);
  }
  const values = readForm(kind, input);
  if (!values) return reply(400);
  // A field people cannot see. A program that fills it in is told it worked, and nothing is sent.
  if (input.website) return reply(200, true);

  const visitor = request.headers.get('cf-connecting-ip') ?? request.headers.get('x-real-ip') ?? 'unknown';
  if (!allow(visitor)) return reply(429);
  try {
    await deliverForm(kind, values, input.locale === 'hi' ? 'hi' : 'en');
    return reply(200, true);
  } catch (error) {
    console.error(`[forms] ${kind} was not delivered:`, error instanceof Error ? error.message : 'unknown error');
    return reply(502);
  }
}
