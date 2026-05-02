'use client';
import { useEffect, useState } from 'react';

export default function MarketPage({ params }: { params: { id: string } }) {
  const [d, setD] = useState<any>(null);
  const [fp, setFp] = useState<any[]>([]);
  useEffect(() => {
    const project = { id: params.id, target_country: 'Japan', industry: 'Beauty' };
    fetch('/api/analysis/market/generate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ project }) })
      .then(() => fetch(`/api/projects/${params.id}/analysis/market`))
      .then((r) => r.json()).then((j) => { setD(j.data); return fetch('/api/failure-patterns/match', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ project: { id: params.id, country:'Japan', region:'metro', industry:'Beauty', product_type:'consumer', price_range:'premium', distribution_plan:'D2C', target_customer:'Gen Z', risk_signals:['low trust'] } }) }); }).then(()=>fetch(`/api/projects/${params.id}/failure-patterns`)).then(r=>r.json()).then(j=>setFp(j.data));
  }, [params.id]);
  if (!d) return <main className="card">Loading market analysis...<section className="card"><h3>Failure Pattern Match</h3>{fp.slice(0,3).map((m:any)=><p key={m.pattern_name}>{m.pattern_name} (score {m.similarity_score}) - {m.project_warning}</p>)}</section></main>;

  return <main className="grid" style={{ gap: 16 }}>
    <section className="grid two">
      {Object.entries(d.difficulty).map(([k,v]) => <article key={k} className="card"><h4>{k}</h4><p>{String(v)}</p></article>)}
    </section>
    <section className="card"><h3>국가 공통 사업 환경</h3><pre>{JSON.stringify(d.countryCommon, null, 2)}</pre></section>
    <section className="card"><h3>해당 산업 분석</h3><pre>{JSON.stringify(d.industry, null, 2)}</pre></section>
    <section className="card"><h3>망하는 대표 패턴 TOP 5</h3>{d.failureTop5.map((x:string)=><p key={x}>• {x}</p>)}</section>
    <section className="card"><h3>공식 정보 vs 비공식 인사이트</h3><pre>{JSON.stringify(d.officialVsUnofficial, null, 2)}</pre></section>
    <section className="card"><h3>근거</h3><p>confidence: {d.confidence_score}</p><p>rationale: {d.rationale}</p><p>assumptions: {JSON.stringify(d.assumptions_json)}</p><p>limitations: {JSON.stringify(d.limitations_json)}</p></section>
  <section className="card"><h3>Failure Pattern Match</h3>{fp.slice(0,3).map((m:any)=><p key={m.pattern_name}>{m.pattern_name} (score {m.similarity_score}) - {m.project_warning}</p>)}</section></main>;
}
