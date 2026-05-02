'use client';
import { useEffect, useState } from 'react';

export default function ConsumerPage({ params }: { params: { id: string } }) {
  const [d, setD] = useState<any>(null);
  useEffect(() => {
    const project = { id: params.id, target_country: 'Japan', industry: 'Beauty' };
    fetch('/api/analysis/consumer/generate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ project, targetCustomer: '' }) })
      .then(() => fetch(`/api/projects/${params.id}/analysis/consumer`))
      .then((r) => r.json()).then((j) => setD(j.data));
  }, [params.id]);
  if (!d) return <main className="card">Loading consumer analysis...</main>;

  return <main className="grid" style={{ gap: 16 }}>
    <section className="grid two">
      <article className="card"><h3>타깃 세그먼트</h3><pre>{JSON.stringify(d.targetProvided ?? d.targetInferred, null, 2)}</pre></article>
      <article className="card"><h3>2차/3차 타깃</h3>{d.extendedTargets.map((x:string)=><p key={x}>• {x}</p>)}</article>
    </section>
    <section className="card"><p className='small'>기본 버전(무료)입니다. 상세 세그먼트 확장은 유료에서 제공됩니다.</p><h3>현지 사고방식 번역</h3><pre>{JSON.stringify(d.behaviorTranslation, null, 2)}</pre></section>
    <section className="grid two">
      <article className="card"><h3>구매 트리거 vs 이탈 이유</h3><pre>{JSON.stringify(d.triggerVsChurn, null, 2)}</pre></article>
      <article className="card"><h3>가격 전략</h3><pre>{JSON.stringify(d.pricingStrategy, null, 2)}</pre></article>
    </section>
    <section className="card"><h3>한국식 해석 vs 현지식 해석</h3><pre>{JSON.stringify(d.koreanVsLocal, null, 2)}</pre></section>
    <section className="card"><p>confidence: {d.confidence_score}</p><p>rationale: {d.rationale}</p><p>assumptions: {JSON.stringify(d.assumptions_json)}</p><p>limitations: {JSON.stringify(d.limitations_json)}</p></section>
  </main>;
}
