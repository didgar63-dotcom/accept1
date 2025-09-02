import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const { name, email } = await req.json();
  const payload = Buffer.from(JSON.stringify({ id: 'u_'+Date.now(), name, email }), 'utf8').toString('base64url');
  const res = NextResponse.json({ ok: true });
  res.cookies.set('didgar_user', payload, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60*60*24*30 });
  return res;
}