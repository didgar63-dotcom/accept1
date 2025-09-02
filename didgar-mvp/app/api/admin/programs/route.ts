import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const csv = await req.text();
  const rows = csv.trim().split(/\r?\n/).map(l => l.split(','));
  const headers = rows.shift() || [];
  const items = rows.map(r => Object.fromEntries(r.map((v,i)=>[headers[i], v])));
  return NextResponse.json({ received: items.length, sample: items.slice(0,3) });
}