'use client';

import { useEffect, useState } from 'react';

type Program = {
  id: string; name: string; university: string; country: string;
  level: string; tuition_estimate?: string; conditional_flag?: boolean;
  confidence?: number; deadline?: string; apply_url?: string;
}

export default function MatchesPage(){
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(()=>{
    (async()=>{
      const res = await fetch('/api/matches', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ profile: { gpa: 13.5, level:'MSc', interest:'Computer Vision', preferred_countries:['Germany','Canada'] } }) });
      const data = await res.json();
      setPrograms(data.matches || []);
    })();
  },[]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">پیشنهادهای شما</h1>
      <div className="grid gap-3">
        {programs.map(p=>(
          <div key={p.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{p.name} — {p.university}</div>
                <div className="text-sm text-slate-400">{p.country} • {p.level} • {p.tuition_estimate ?? 'N/A'}</div>
              </div>
              <div className="text-sm text-slate-400">Conf: {(p.confidence ?? 0).toFixed(2)}</div>
            </div>
            {p.apply_url && <a className="btn mt-3 inline-block" href={p.apply_url} target="_blank">صفحه برنامه</a>}
          </div>
        ))}
      </div>
    </div>
  )
}