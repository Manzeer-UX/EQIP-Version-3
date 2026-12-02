import { NextResponse } from 'next/server';

/**
 * Receives "Request a Demo" submissions.
 * TODO before launch: forward each request somewhere the team will see it
 * (CRM, email service or a Slack webhook). For now it is validated and logged only.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot filled in: pretend success, drop it.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const lead = {
    name: str(body.name, 120),
    email: str(body.email, 200),
    company: str(body.company, 160),
    phone: str(body.phone, 40),
    message: str(body.message, 4000),
  };

  if (!lead.name || !lead.company) return NextResponse.json({ error: 'Please fill in your name and company.' }, { status: 422 });
  if (!EMAIL.test(lead.email)) return NextResponse.json({ error: 'Please enter a valid work email.' }, { status: 422 });

  console.log('[demo-request]', JSON.stringify({ ...lead, at: new Date().toISOString() }));
  return NextResponse.json({ ok: true });
}
