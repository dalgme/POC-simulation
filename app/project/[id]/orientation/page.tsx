'use client';
import { useEffect, useState } from 'react';

export default function OrientationPage({ params }: { params: { id: string } }) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const project = { id: params.id, target_country: 'Japan', industry: 'Beauty', distribution: 'retail logistics' };
    fetch('/api/orientation/generate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ project }) })
      .then(() => fetch(`/api/projects/${params.id}/orientation`))
      .then((r) => r.json())
      .then((j) => setData(j.data));
  }, [params.id]);

  if (!data) return <main className="card">Loading briefing room...</main>;

  return <main className="grid" style={{ gridTemplateColumns: '280px 1fr 320px' }}>
    <aside className="card"><h3>에이전트</h3>{data.agents.map((a: any) => <p key={a.id}>• {a.persona_name} {a.is_custom ? '(맞춤)' : '(공통)'}</p>)}</aside>
    <section className="card"><h3>브리핑룸 대화</h3>{data.messages.map((m: any) => <article key={m.id} style={{marginBottom:12}}><p>{m.message_text}</p><button>confidence/rationale 보기</button> <button>왜 이런 말을 하나요?</button></article>)}</section>
    <aside className="card"><h3>핵심 인사이트/충돌</h3>{data.conflicts.length===0?<p className="small">명시적 충돌 없음</p>:data.conflicts.map((c:any,i:number)=><p key={i}>⚠ {c.dimension}: {c.note}</p>)}</aside>
  </main>;
}
