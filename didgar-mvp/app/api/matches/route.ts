import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

const SAMPLE: any[] = [
  { id:'prog-1', name:'MSc Computer Vision', university:'Tech U Munich', country:'Germany', level:'MSc', tuition_estimate:'~€0-3k/yr', conditional_flag:true, confidence:0.78, apply_url:'https://example.edu/apply', deadline:'2025-12-01' },
  { id:'prog-2', name:'MEng AI Systems', university:'Ontario Tech', country:'Canada', level:'MEng', tuition_estimate:'C$18k/yr', conditional_flag:true, confidence:0.71, apply_url:'https://example.ca/apply', deadline:'2025-11-15' },
  { id:'prog-3', name:'MS Data Science', university:'Aalto University', country:'Finland', level:'MSc', tuition_estimate:'€15k/yr', conditional_flag:false, confidence:0.63, apply_url:'https://example.fi/apply', deadline:'2025-12-31' },
];

export async function POST(req: NextRequest) {
  const body = await req.json();
  const profile = body?.profile || {};
  // MVP: return sample with slightly adjusted confidence
  const matches = SAMPLE.map(p => ({
    ...p,
    confidence: Math.min(0.95, (p.confidence || 0.6) + (profile.gpa ? Math.max(0, (profile.gpa-12))/30 : 0)),
  }));
  return NextResponse.json({ matches });
}