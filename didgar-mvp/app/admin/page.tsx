'use client';

import { useState } from 'react';

export default function AdminPage() {
  const [csv, setCsv] = useState('');
  const [resp, setResp] = useState<string>('');

  async function upload() {
    const res = await fetch('/api/admin/programs', { method:'POST', headers:{'content-type':'text/csv'}, body: csv });
    const data = await res.json();
    setResp(JSON.stringify(data, null, 2));
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ادمین — وارد کردن برنامه‌ها (CSV)</h1>
      <textarea className="input min-h-[200px]" value={csv} onChange={e=>setCsv(e.target.value)} placeholder="header1,header2,..."></textarea>
      <button className="btn" onClick={upload}>ارسال</button>
      {resp && <pre className="card p-4 overflow-auto">{resp}</pre>}
    </div>
  );
}