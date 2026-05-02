const categories = ['시장 검증','소비자 검증','가격 검증','규제/인증 확인','유통 검증','현지화','네트워크 구축','파트너 검증','파일럿 테스트','수익/정산 구조','법률/세무','런칭 준비'];
const timeBands = ['Quick Win: 오늘~2일','Short Sprint: 1~2주','Build Phase: 1~2개월','Strategic Phase: 3개월 이상'];

export function generateChecklist(project) {
  const items = categories.map((c, i) => ({
    id: `cl-${project.id}-${i+1}`,
    category: c,
    task: `${c} 핵심 가설 점검`,
    view: i < 4 ? 'simple' : i < 8 ? 'medium' : 'detailed',
    quickWin: i % 5 === 0,
    timeBand: timeBands[i % timeBands.length],
    relatedRisk: `${c} 미검증 리스크`,
    relatedNetwork: i % 2 === 0 ? '현지 파트너/전문가 필요' : '내부 실행 가능',
    motivation: '작은 검증 완료를 누적해 다음 단계로 전진'
  }));

  const actionItems = items.map((x, i) => ({
    id: `ai-${project.id}-${i+1}`,
    checklist_id: x.id,
    project_id: project.id,
    title: x.task,
    priority: i < 3 ? 'high' : i < 7 ? 'medium' : 'low',
    status: i < 2 ? 'done' : 'todo',
    eta_band: x.timeBand,
    risk: x.relatedRisk,
    network: x.relatedNetwork,
    done: i < 2
  }));

  return { checklistId: `check-${project.id}`, project_id: project.id, items, actionItems, confidence_score: 0.78, rationale: '시장 진입 실행 순서 템플릿 기반', assumptions_json: ['초기 MVP 팀 3~5인'], limitations_json: ['실제 리소스 편차 미반영'], sources_json: ['mock://checklist/stage11'] };
}

export function calcProgress(actionItems) {
  const done = actionItems.filter((x) => x.done).length;
  return Math.round((done / Math.max(actionItems.length,1)) * 100);
}
