'use client';
import { useEffect, useState } from 'react';
import { PaywallGate } from '../../../../components/PaywallGate';
import { isPaidLike } from '../../../../../lib/billing/plan.js';

export default function StrategyPage({ params }: { params: { id: string } }) {
  const [plan, setPlan] = useState('free');
  const [d, setD] = useState<any>(null);
  const [fp, setFp] = useState<any[]>([]);

  useEffect(() => {
    if (!isPaidLike(plan)) return;
    const project = { id: params.id, target_country: 'Japan', industry: 'Beauty' };
    fetch('/api/analysis/strategy/generate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ project }) })
      .then(() => fetch(`/api/projects/${params.id}/analysis/strategy`))
      .then((r) => r.json()).then((j) => { setD(j.data); return fetch(`/api/projects/${params.id}/failure-patterns`); }).then(r=>r.json()).then(j=>setFp(j.data));
  }, [params.id, plan]);

  return <main className='grid' style={{gap:16}}>
    <section className='card'><h2>Strategy Analysis</h2><button onClick={()=>setPlan(plan==='free'?'paid':'free')}>Dev Plan Toggle: {plan}</button></section>
    <PaywallGate plan={plan} title='진출 전략'>
      {!d ? <section className='card'>Loading strategy...</section> : <>
        <section className='card'><h3>Decision Card</h3><p>{d.summary.canEnter}</p><p>{d.summary.realisticApproach}</p><p>{d.summary.firstValidation}</p><p>Options: {d.decisionCard.join(' / ')}</p></section>
        <section className='card'><h3>Entry Strategy Matrix</h3><p>{d.entryTypes.join(', ')}</p></section>
        <section className='grid two'><article className='card'><h3>Do Now</h3>{d.execution.doNow.map((x:string)=><p key={x}>• {x}</p>)}</article><article className='card'><h3>Do Later / Do Not</h3>{d.execution.do3Months.map((x:string)=><p key={x}>• {x}</p>)}{d.execution.doNotYet.map((x:string)=><p key={x}>⛔ {x}</p>)}</article></section>
        <section className='card'><h3>Localization Playbook</h3><pre>{JSON.stringify(d.localization,null,2)}</pre></section>
        <section className='card'><h3>Risk Bypass</h3>{d.riskBypass.map((x:string)=><p key={x}>• {x}</p>)}<h4>Failure Pattern Linked Warnings</h4>{fp.slice(0,2).map((m:any)=><p key={m.pattern_name}>⚠ {m.project_warning}</p>)}</section>
        <section className='card'><h3>Case Study</h3>{d.cases.map((c:any)=><p key={c.title}>[{c.type==='real'?'실제 사례':'가상 시나리오'}] {c.title} {c.source?`(source: ${c.source})`:''}</p>)}</section>
      </>}
    </PaywallGate>
  </main>;
}
