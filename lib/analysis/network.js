export function generateNetworkAnalysis(project) {
  const needs = {
    precheck: 'high', research: 'high', planning: 'medium', certification_regulation: 'high', market_entry: 'high',
    distribution: 'high', marketing: 'medium', revenue_ops: 'medium', local_operations: 'high'
  };
  const types = ['법률 전문가','인증 컨설턴트','현지 마케터','유통 파트너','물류 파트너','회계/세무 전문가','정부/공공기관','산업 협회','한인 네트워크','테스트 판매 채널'];

  const recommendations = [
    {
      name: 'Tokyo Compliance Bridge', country_region: 'Japan/Tokyo', specialty: '인증/규제',
      reason: '초기 인증 리스크를 단축하기 위해 필요', reducedRisk: '규제 해석 오류', activities: ['사전 인증 요건 맵핑','서류 갭 점검'],
      contacts: { email: 'hello@tokyobridge.example', website: 'https://tokyobridge.example', linkedin: 'https://linkedin.com/company/tokyobridge', sns: '@tokyobridge' },
      source: 'seed+mock synthesis', data_generated_at: '2026-05-02', verification_status: 'pending', inaccuracy_notice: '연락처는 변경될 수 있어 사전 검증 필요'
    },
    {
      name: 'Osaka Retail Pilot Hub', country_region: 'Japan/Osaka', specialty: '테스트 판매 채널',
      reason: '오프라인 반응을 저비용으로 검증 가능', reducedRisk: '채널 부적합', activities: ['파일럿 팝업','고객 피드백 수집'],
      contacts: { email: 'ops@orpilot.example', website: 'https://orpilot.example', linkedin: 'https://linkedin.com/company/orpilot', sns: '@orpilot' },
      source: 'seed+mock synthesis', data_generated_at: '2026-05-02', verification_status: 'verified', inaccuracy_notice: '담당자 변경 가능'
    }
  ];

  const alternatives = {
    linkedinKeywords: ['Japan retail distribution partner', 'Japan certification consultant beauty', 'Tokyo GTM partner'],
    localEventsAssociations: ['산업 전시회 참가', '현지 협회 가입 문의'],
    governmentInquiryPath: ['JETRO 문의', '지자체 상공지원 창구 연락'],
    coldEmailTemplate: '안녕하세요. [문제/카테고리] 관련 파일럿 파트너십 가능성을 검토하고 싶습니다...',
    partnerValidationQuestions: ['유사 해외 브랜드 성공 사례?', '평균 온보딩 기간?', '성과 측정 방식?']
  };

  return { id:`nr-${project.id}`, project_id:project.id, needs, networkTypes: types, recommendations, alternatives, confidence_score:0.77, rationale:'시장 진입 리스크 축 기준 네트워크 매칭', assumptions_json:['일본 도시권 중심 진입'], limitations_json:['실시간 인물/연락처 변동'], sources_json:['mock://network-analysis/stage10'] };
}
