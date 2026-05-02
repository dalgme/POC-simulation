'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { buildMockContext, InterviewInput } from '../../lib/mockContextBuilder';
import { createProjectWithContext } from '../../lib/mockDb';

const steps = ['국가/지역','아이템 설명','타깃소비자','가격/유통','네트워크/애로사항','확인'];

const initial: InterviewInput = {
  country: '', region: '', itemType: '', itemDescription: '', hasTarget: 'unknown', targetDescription: '',
  priceRange: '', distribution: '', reasonCountry: '', hasLocalNetwork: 'unknown', painPoints: '', outputPriority: ''
};

export default function NewProjectPage() {
  const [form, setForm] = useState(initial);
  const [step, setStep] = useState(1);
  const router = useRouter();
  const progress = useMemo(() => Math.round((step / steps.length) * 100), [step]);

  const requiredMissing = !form.country || !form.region || !form.itemType || !form.itemDescription || !form.targetDescription || !form.priceRange || !form.distribution || !form.reasonCountry || !form.painPoints || !form.outputPriority;

  const save = () => {
    const built = buildMockContext(form);
    const id = createProjectWithContext(built.project, built.context as never);
    router.push(`/project/${id}/orientation`);
  };

  return <main className="grid" style={{ gap: 16 }}>
    <section className="card">
      <h2 style={{ marginTop: 0 }}>AI 글로벌 진출 전략 인터뷰</h2>
      <p className="small">진행률 {progress}% · 단계 {step}/{steps.length} ({steps[step-1]})</p>
      <div style={{height:8, background:'#1e3561', borderRadius:8}}><div style={{height:8,width:`${progress}%`,background:'#69a6ff',borderRadius:8}} /></div>
      <p className="small" style={{marginTop:10}}>💡 AI 도움말: “아직 모름 / AI가 제안”을 선택하면 orientation에서 가설 추천을 제공합니다.</p>
    </section>

    <section className="card grid">
      <label>진출 희망 국가*<input value={form.country} onChange={e=>setForm({...form,country:e.target.value})} /></label>
      <label>특정 지역*<input value={form.region} onChange={e=>setForm({...form,region:e.target.value})} /></label>
      <label>제품/서비스 유형*<input value={form.itemType} onChange={e=>setForm({...form,itemType:e.target.value})} /></label>
      <label>제품/서비스 설명*<textarea value={form.itemDescription} onChange={e=>setForm({...form,itemDescription:e.target.value})} /></label>
      <label>타깃소비자 선정 여부*<select value={form.hasTarget} onChange={e=>setForm({...form,hasTarget:e.target.value})}><option value="unknown">아직 모름 / AI가 제안</option><option value="yes">선정됨</option></select></label>
      <label>타깃소비자 설명*<textarea value={form.targetDescription} onChange={e=>setForm({...form,targetDescription:e.target.value})} /></label>
      <label>예상 가격대*<input value={form.priceRange} onChange={e=>setForm({...form,priceRange:e.target.value})} /></label>
      <label>유통 방식*<input value={form.distribution} onChange={e=>setForm({...form,distribution:e.target.value})} /></label>
      <label>해당 국가 선택 이유*<textarea value={form.reasonCountry} onChange={e=>setForm({...form,reasonCountry:e.target.value})} /></label>
      <label>현지 네트워크 보유 여부*<select value={form.hasLocalNetwork} onChange={e=>setForm({...form,hasLocalNetwork:e.target.value})}><option value="unknown">아직 모름 / AI가 제안</option><option value="yes">보유</option><option value="no">없음</option></select></label>
      <label>현재 애로사항*<textarea value={form.painPoints} onChange={e=>setForm({...form,painPoints:e.target.value})} /></label>
      <label>원하는 결과물 우선순위*<input value={form.outputPriority} onChange={e=>setForm({...form,outputPriority:e.target.value})} /></label>

      <div style={{display:'flex',justifyContent:'space-between'}}>
        <button onClick={()=>setStep(Math.max(1,step-1))}>이전</button>
        {step < steps.length ? <button onClick={()=>setStep(step+1)}>다음</button> : <button disabled={requiredMissing} onClick={save}>저장 후 프로젝트 생성</button>}
      </div>
      <p className="small">* 필수 항목 · 선택 항목은 Stage 4에서 확장 예정</p>
    </section>
  </main>;
}
