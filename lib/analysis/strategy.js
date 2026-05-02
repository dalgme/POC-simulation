export function generateStrategyReport(project) {
  return {
    id: `sr-${project.id}`,
    project_id: project.id,
    summary: {
      canEnter: '조건부 가능 (Conditional Go)',
      realisticApproach: '현지 파트너십 + 제한적 D2C 테스트 병행',
      firstValidation: '신뢰 신호 기반 초기 전환율 검증'
    },
    entryTypes: ['D2C','플랫폼 입점','현지 파트너십','유통사 제휴','오프라인 테스트','B2B 우회 진입'],
    execution: {
      doNow: ['파일럿 고객 인터뷰 10건', '로컬 파트너 shortlist 3곳', '메시지 현지화 A/B 테스트'],
      do3Months: ['채널별 CAC/LTV 추정', '규제/인증 체크 완료', '초기 리퍼런스 확보'],
      doNotYet: ['대규모 재고 선투입', '전국 단위 마케팅 집행', '복수 채널 동시 확장']
    },
    localization: {
      product: '로컬 사용맥락 반영한 핵심 기능 단순화',
      price: '리스크 완화 신호를 포함한 가격 앵커',
      message: '혁신성보다 신뢰/사후지원 중심',
      ux: '의사결정 피로 감소형 온보딩',
      distribution: '검증 채널 우선 집중',
      support: '초기 응답 SLA 명시',
      trust: '현지 레퍼런스와 후기 자산화'
    },
    riskBypass: ['규제 리스크: 사전 컨설턴트 리뷰', '유통 리스크: 단계별 파트너 계약', '신뢰 리스크: 보증정책 가시화'],
    localTips: ['관계 형성 후 제안', '초기 할인보다 신뢰 약속', '커뮤니티 레퍼런스 우선'],
    cases: [
      { type: 'real', title: 'Real case: phased entry', note: '도시권 파일럿 후 확장', source: 'https://example.org/real-case' },
      { type: 'virtual', title: '가상 시나리오', note: '파트너 미검증 상태에서 급확장 시 실패 가능', source: null }
    ],
    decisionCard: ['Go','Conditional Go','Hold','No-Go'],
    confidence_score: 0.74,
    rationale: '시장/소비자/네트워크 가정 통합 기반 전략 초안',
    assumptions_json: ['현지 파트너 접점 확보 가능'],
    limitations_json: ['실제 재무 데이터 미연동'],
    source_url: 'mock://strategy-analysis/stage9'
  };
}
