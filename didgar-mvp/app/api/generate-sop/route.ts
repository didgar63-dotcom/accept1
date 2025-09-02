import { NextRequest, NextResponse } from 'next/server';
import { config } from '@/lib/config';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { user_id, profile, program_id, language = 'fa' } = body || {};
  const sources = [
    {title:'Sample Program Page', url:'https://example.edu/programs/cv-ms'},
  ];

  // If OPENAI is configured, call it, otherwise return a deterministic stub.
  if (config.openaiApiKey) {
    try {
      const prompt = [
        { role: 'system', content: `You are an admissions writing assistant. Draft a concise Statement of Purpose. Include: intro, academic background, research interests, fit, conclusion. Persian first, then an English academic version. Keep under 500 words each.`},
        { role: 'user', content: `USER PROFILE:\n${JSON.stringify(profile, null, 2)}\nTARGET PROGRAM: ${program_id}\nRetrieved evidence (snippets):\n- ${sources.map(s=>s.title).join('\n- ')}`}
      ];

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method:'POST',
        headers:{
          'Authorization': `Bearer ${config.openaiApiKey}`,
          'Content-Type':'application/json'
        },
        body: JSON.stringify({
          model: config.openaiModel,
          messages: prompt,
          temperature: 0.4,
          max_tokens: 1200
        })
      });
      const data = await res.json();
      const sop = data?.choices?.[0]?.message?.content || '—';
      return NextResponse.json({ sop, sources, draft_id: `draft_${Date.now()}` });
    } catch (e:any) {
      return NextResponse.json({ error: e?.message || 'OpenAI error' }, { status: 500 });
    }
  }

  const sop = `[نسخه فارسی]
سلام. این یک پیش‌نویس نمونه SOP برای ${profile?.name || 'کاربر'} است که هدف ${profile?.degree_goal || 'تحصیلی'} در حوزه ${profile?.field || '...'} را دنبال می‌کند. در این نسخه MVP، اگر کلید OpenAI تنظیم نشده باشد، متن نمایشی بازگردانده می‌شود.

[English Version]
Hello. This is a sample SOP draft for ${profile?.name || 'the user'} applying for ${profile?.degree_goal || 'a degree'} in ${profile?.field || '...'}.
`;

  return NextResponse.json({ sop, sources, draft_id: `draft_${Date.now()}` });
}