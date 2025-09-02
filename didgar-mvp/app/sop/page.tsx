'use client';

import { useState } from 'react';

export default function SOPPage() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: 'علی رضایی',
    degree_goal: 'MSc',
    field: 'Computer Vision',
    gpa: '13.5',
    achievements: 'پروژه X؛ مسابقه Y',
    language_scores: 'IELTS: -, TOEFL: 65',
    program_id: 'sample-program',
    language: 'fa',
  });
  const [result, setResult] = useState<{sop?: string, sources?: any[], draft_id?: string, error?: string}>({});

  async function submit() {
    setLoading(true);
    setResult({});
    try {
      const res = await fetch('/api/generate-sop', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ user_id: 'demo', profile: form, program_id: form.program_id, language: form.language }),
      });
      const data = await res.json();
      setResult(data);
    } catch (e:any) {
      setResult({ error: e?.message || 'خطا' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card p-6 space-y-4">
      <h1 className="text-2xl font-bold">تولید SOP</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {Object.entries(form).map(([k,v]) => (
          <div key={k}>
            <label>{k}</label>
            <input className="input mt-1" value={v as any} onChange={e=>setForm({...form,[k]:e.target.value})} />
          </div>
        ))}
      </div>
      <button disabled={loading} onClick={submit} className="btn">{loading ? 'در حال تولید...' : 'تولید'}</button>
      {result.sop && (
        <div className="mt-4 card p-4 whitespace-pre-wrap">{result.sop}</div>
      )}
      {result.error && <div className="text-red-400">{result.error}</div>}
    </div>
  );
}