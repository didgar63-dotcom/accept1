import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  // MVP stub: Implement Google Admin SDK provisioning out-of-band script in /backend
  return NextResponse.json({ ok: false, message: 'Not configured in API. Use backend/provision_workspace_user.js with Google credentials.' }, { status: 501 });
}