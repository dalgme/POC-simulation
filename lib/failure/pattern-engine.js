const seedPatterns = [
  { id:'fp1', name:'Premium mispricing at launch', country:'USA', region:'urban', industry:'Beauty', product_type:'consumer', price_range:'premium', distribution_plan:'D2C', target_customer:'Gen Z', risk_signals:['low trust','high cac'], type:'real', source_basis:'seed:source1' },
  { id:'fp2', name:'Localization gap in enterprise onboarding', country:'Japan', region:'metro', industry:'B2B SaaS', product_type:'software', price_range:'mid', distribution_plan:'partner', target_customer:'SME', risk_signals:['workflow mismatch'], type:'real', source_basis:'seed:source2' },
  { id:'fp3', name:'Cold-chain planning miss', country:'Vietnam', region:'urban', industry:'F&B', product_type:'food', price_range:'mid', distribution_plan:'offline', target_customer:'mass', risk_signals:['logistics gap'], type:'virtual', source_basis:'seed:source3' }
];

function score(project, p) {
  let s = 0;
  const keys = ['country','region','industry','product_type','price_range','distribution_plan','target_customer'];
  for (const k of keys) if ((project[k]||'').toLowerCase().includes((p[k]||'').toLowerCase()) || (p[k]||'').toLowerCase().includes((project[k]||'').toLowerCase())) s += 1;
  const sharedSignals = (project.risk_signals||[]).filter((x) => (p.risk_signals||[]).includes(x)).length;
  s += sharedSignals;
  return s / (keys.length + 2);
}

export function matchFailurePatterns(project) {
  const matched = seedPatterns.map((p) => {
    const sim = score(project, p);
    return {
      pattern_name: p.name,
      why_similar: `${project.industry} / ${project.country} 조건과 리스크 신호가 유사`,
      occurrence_conditions: p.risk_signals,
      early_signals: ['CAC 급등', '반복 이탈', '파트너 응답 지연'],
      avoidance: ['가격/신뢰 신호 재설계', '채널별 파일럿', '온보딩 현지화'],
      project_warning: `${p.name} 패턴 재현 가능성 모니터링 필요`,
      confidence: Number((0.5 + sim/2).toFixed(2)),
      similarity_score: Number(sim.toFixed(2)),
      source_basis: p.source_basis,
      pattern_type: p.type
    };
  }).sort((a,b)=>b.similarity_score-a.similarity_score);
  return matched;
}
