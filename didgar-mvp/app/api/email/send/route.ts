import { NextRequest, NextResponse } from 'next/server';
import { config } from '@/lib/config';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const { to, subject, body } = await req.json();
  if (config.emailProvider !== 'sendgrid' || !config.sendgridKey) {
    return NextResponse.json({ ok: false, message: 'Email provider not configured' }, { status: 501 });
  }
  try {
    const r = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method:'POST',
      headers:{
        'Authorization': `Bearer ${config.sendgridKey}`,
        'Content-Type':'application/json'
      },
      body: JSON.stringify({
        personalizations:[{ to:[{email: to}] }],
        from:{ email:'noreply@didgar.net', name:'Didgar' },
        subject,
        content:[{ type:'text/plain', value: body }]
      })
    });
    if (!r.ok) throw new Error('SendGrid error: '+(await r.text()));
    return NextResponse.json({ ok: true });
  } catch (e:any) {
    return NextResponse.json({ ok: false, error: e?.message || 'send error' }, { status: 500 });
  }
}