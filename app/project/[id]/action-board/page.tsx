'use client';
import { useEffect, useState } from 'react';
import { PaywallGate } from '../../../components/PaywallGate';
import { isPaidLike } from '../../../../lib/billing/plan.js';

export default function ActionBoardPage({ params }: { params: { id: string } }) {
  const [plan, setPlan] = useState('free');
  const [d, setD] = useState<any>(null);
  const [fp, setFp] = useState<any[]>([]);
  useEffect(() => {
    if (!isPaidLike(plan)) return;
    fetch(`/api/projects/${params.id}/action-board`).then(r=>r.json()).then(j=>setD(j.data));
    fetch(`/api/projects/${params.id}/failure-patterns`).then(r=>r.json()).then(j=>setFp(j.data));
  }, [params.id, plan]);

  return <main className='grid' style={{gap:16}}>
    <section className='card'><h2>Action Board</h2><button onClick={()=>setPlan(plan==='free'?'paid':'free')}>Dev Plan Toggle: {plan}</button></section>
    <PaywallGate plan={plan} title='Action Board'>
      {!d ? <section className='card'>Loading...</section> : <section className='card'><h3>진행률 {d.progress}%</h3><p className='small'>Failure warning count: {fp.length}</p>{d.items.map((i:any)=><article key={i.id}><p>{i.title} | 우선순위:{i.priority} | 상태:{i.status} | 시간:{i.eta_band}</p><p>리스크:{i.risk} / 네트워크:{i.network}</p><p>완료:{i.done?'✅':'⬜'}</p></article>)}</section>}
    </PaywallGate>
  </main>;
}
