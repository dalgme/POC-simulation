'use client';
import { useEffect, useState } from 'react';
import { PaywallGate } from '../../../../components/PaywallGate';
import { isPaidLike } from '../../../../../lib/billing/plan.js';

export default function NetworkPage({ params }: { params: { id: string } }) {
  const [plan, setPlan] = useState('free');
  const [d, setD] = useState<any>(null);
  useEffect(() => {
    if (!isPaidLike(plan)) return;
    const project = { id: params.id, target_country: 'Japan', industry: 'Beauty' };
    fetch('/api/analysis/network/generate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ project }) })
      .then(() => fetch(`/api/projects/${params.id}/analysis/network`))
      .then((r) => r.json()).then((j) => setD(j.data));
  }, [params.id, plan]);

  return <main className='grid' style={{gap:16}}>
    <section className='card'><h2>Network Strategy</h2><button onClick={()=>setPlan(plan==='free'?'paid':'free')}>Dev Plan Toggle: {plan}</button></section>
    <PaywallGate plan={plan} title='네트워크 전략'>
      {!d ? <section className='card'>Loading...</section> : <>
        <section className='card'><h3>리스크 기반 네트워크 필요도</h3><pre>{JSON.stringify(d.needs,null,2)}</pre></section>
        <section className='card'><h3>네트워크 유형</h3><p>{d.networkTypes.join(', ')}</p></section>
        <section className='card'><h3>네트워크 추천 카드</h3>{d.recommendations.map((r:any)=><article key={r.name}><p><b>{r.name}</b> ({r.country_region}) - {r.specialty}</p><p>추천 이유: {r.reason}</p><p>줄이는 리스크: {r.reducedRisk}</p><p>추천 활동: {r.activities.join(', ')}</p><p>연락처: {r.contacts.email} / {r.contacts.website}</p><p>출처: {r.source} | 생성일: {r.data_generated_at} | 검증: {r.verification_status}</p><p className='small'>부정확 가능성: {r.inaccuracy_notice}</p></article>)}</section>
        <section className='card'><h3>대안 접근법</h3><pre>{JSON.stringify(d.alternatives,null,2)}</pre></section>
      </>}
    </PaywallGate>
  </main>;
}
