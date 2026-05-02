const COMMON = ['한국 스타트업 대표','현지 마케터','현지 소비자','규제 담당자','경쟁사 관점'];

export function createOrientation(project) {
  const custom = [];
  if ((project.industry || '').toLowerCase().includes('beauty')) custom.push('환경단체');
  if ((project.target_country || '').toLowerCase().includes('japan')) custom.push('인증 컨설턴트');
  if ((project.distribution || '').toLowerCase().includes('logistics')) custom.push('물류업자');
  custom.push('비공식 리스크 관찰자');

  const allAgents = [...COMMON, ...custom].map((name, i) => ({
    id: `a-${project.id}-${i + 1}`,
    project_id: project.id,
    persona_name: name,
    agent_type: i < COMMON.length ? 'common' : 'custom',
    is_custom: i >= COMMON.length
  }));

  const messages = allAgents.map((a, i) => ({
    id: `m-${project.id}-${i + 1}`,
    project_id: project.id,
    agent_id: a.id,
    message_role: 'advisor',
    message_text: `${a.persona_name}: 조건 기반으로 ${project.target_country} 진출 리스크와 실행 포인트를 제안합니다.`,
    confidence: 0.65 + (i % 3) * 0.1,
    rationale: '프로젝트 입력 컨텍스트 + 시장 관행 가정 기반',
    conflict_detected: ['규제 담당자','현지 마케터','현지 소비자'].includes(a.persona_name)
  }));

  const conflicts = messages.filter((m) => m.conflict_detected).map((m) => ({
    dimension: '가격/유통/신뢰',
    note: `${m.message_text} (의견 차이 가능)`
  }));

  return { agents: allAgents, messages, conflicts };
}
