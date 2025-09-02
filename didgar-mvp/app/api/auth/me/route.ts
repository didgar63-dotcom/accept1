import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const cookie = req.cookies.get('didgar_user')?.value;
  if (!cookie) return NextResponse.json({ user: null });
  try {
    const json = JSON.parse(Buffer.from(cookie, 'base64url').toString('utf8'));
    return NextResponse.json({ user: json });
  } catch {
    return NextResponse.json({ user: null });
  }
}