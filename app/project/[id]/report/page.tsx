'use client';
import { useEffect, useState } from 'react';
import { PaywallGate } from '../../../components/PaywallGate';
import { isPaidLike } from '../../../../lib/billing/plan.js';

export default function ReportPage({ params }: { params: { id: string } }) {
  const [plan, setPlan] = useState('free');
  const [preview, setPreview] = useState<any>(null);

  useEffect(() => {
    Promise.all([
      fetch(`/api/projects/${params.id}/orientation`).then((r)=>r.json()),
      fetch(`/api/projects/${params.id}/analysis/market`).then((r)=>r.json()),
      fetch(`/api/projects/${params.id}/analysis/consumer`).then((r)=>r.json()),
      fetch(`/api/projects/${params.id}/analysis/strategy`).then((r)=>r.json()),
      fetch(`/api/projects/${params.id}/analysis/network`).then((r)=>r.json()),
      fetch(`/api/projects/${params.id}/analysis/checklist`).then((r)=>r.json()),
      fetch(`/api/projects/${params.id}/action-board`).then((r)=>r.json())
    ]).then(([o,m,c,s,n,ch,a]) => setPreview({ o:o.data,m:m.data,c:c.data,s:s.data,n:n.data,ch:ch.data,a:a.data }));
  }, [params.id]);

  async function downloadHtml() {
    const res = await fetch(`/api/projects/${params.id}/report/export?format=html&plan=${plan}`);
    if (!res.ok) return alert('무료 사용자는 preview만 가능합니다.');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `marketshield-${params.id}.html`; a.click();
    URL.revokeObjectURL(url);
  }

  return <main className='grid' style={{gap:16}}>
    <section className='card'><h2>Project Report</h2><button onClick={()=>setPlan(plan==='free'?'paid':'free')}>Dev Plan Toggle: {plan}</button></section>
    <section className='card'><h3>Preview (무료 허용)</h3><pre>{JSON.stringify(preview, null, 2)}</pre></section>
    <PaywallGate plan={plan} title='리포트 Export'>
      <section className='card'>
        <button onClick={downloadHtml}>HTML 다운로드</button>
        <button disabled title='TODO: PDF exporter not enabled'>PDF 다운로드 (TODO)</button>
        <p className='small'>네트워크 정보는 부정확 가능성이 있어 재검증 필요 · 데이터 생성일 및 source/confidence/assumptions/limitations 포함</p>
      </section>
    </PaywallGate>
  </main>;
}
