'use client';
import { useEffect, useState } from 'react';
import { PaywallGate } from '../../../../components/PaywallGate';
import { isPaidLike } from '../../../../../lib/billing/plan.js';

export default function ChecklistPage({ params }: { params: { id: string } }) {
  const [plan, setPlan] = useState('free');
  const [d, setD] = useState<any>(null);
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    if (!isPaidLike(plan)) return;
    const project = { id: params.id };
    fetch('/api/analysis/checklist/generate', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ project }) })
      .then(()=>fetch(`/api/projects/${params.id}/analysis/checklist`)).then(r=>r.json()).then(j=>setD(j.data));
  }, [params.id, plan]);

  return <main className='grid' style={{gap:16}}>
    <section className='card'><h2>Checklist</h2><button onClick={()=>setPlan(plan==='free'?'paid':'free')}>Dev Plan Toggle: {plan}</button></section>
    <PaywallGate plan={plan} title='실행 체크리스트'>
      {!d ? <section className='card'>Loading...</section> : <section className='card'><h3>3단계 보기 + Quick Win</h3>{d.items.map((it:any)=><details key={it.id} open={open===it.id} onClick={()=>setOpen(open===it.id?null:it.id)}><summary>[{it.view}] {it.task} {it.quickWin?'⚡Quick Win':''} ({it.timeBand})</summary><p>리스크: {it.relatedRisk}</p><p>네트워크: {it.relatedNetwork}</p><p className='small'>{it.motivation}</p></details>)}</section>}
    </PaywallGate>
  </main>;
}
