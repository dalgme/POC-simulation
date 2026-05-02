export function generateMarketAnalysis(project) {
  return {
    id: `ma-${project.id}`,
    project_id: project.id,
    countryCommon: {
      businessPractices: '관계 기반 의사결정과 레퍼런스 확인 절차가 중요합니다.',
      socialNorms: '공식 제안 전 신뢰 형성이 우선되는 경향이 있습니다.',
      generalRegulation: '카테고리별 일반 규정과 라벨링 준수가 필요합니다.',
      foreignCompanyNotes: '현지 파트너 없이 단독 진입 시 초기 채널 확보 지연 가능성이 큽니다.',
      languageCulture: '직역보다 맥락 기반 메시지 현지화가 필요합니다.'
    },
    industry: {
      status: `${project.industry} 산업은 로컬 플레이어 중심의 분절 시장 구조입니다.`,
      majorRegulations: '산업별 광고/표기/소비자보호 요건 확인 필요',
      certificationFeasibility: '인증/허가 가능성은 중간 수준이며 서류 일관성이 핵심',
      entryBarrier: '외국계는 초기 신뢰 및 유통 접점에서 장벽이 큼',
      localPractices: '로컬 레퍼런스와 파일럿 성과를 중시',
      distributionStructure: '도매/중간유통/온라인 병행 구조',
      realEstateListing: '매장/입점 조건은 지역별 편차가 큼',
      networkNeeds: '현지 네트워크 동반 시 진입 효율 증가'
    },
    difficulty: { regulation: 72, competition: 68, distribution: 75, consumer_trust: 78, localization: 70, network_dependency: 82 },
    failureTop5: [
      '이 조건이면 위험: 규제 해석을 본사 기준으로만 판단할 때',
      '이 조건이면 위험: 유통 파트너 검증 없이 빠른 확장을 시도할 때',
      '이 조건이면 위험: 소비자 신뢰 신호(리뷰/보증/사후지원) 부재 시',
      '이 조건이면 위험: 현지 커뮤니케이션 톤을 번역 수준으로만 처리할 때',
      '이 조건이면 위험: 네트워크 의존도를 과소평가할 때'
    ],
    officialVsUnofficial: {
      official: ['정부/기관 공고 기반 일반 규제 체크'],
      unofficial: ['현지 운영자 인터뷰 기반 유통 실무 관행']
    },
    confidence_score: 0.76,
    rationale: '입력 프로젝트 조건과 시장 진입 일반 패턴 기반 mock 분석',
    assumptions_json: ['초기 6개월 파일럿', '도시권 우선 진입'],
    limitations_json: ['실시간 정책 변동 미반영', '정량 지표 제한'],
    sources_json: ['mock://market-analysis/stage6']
  };
}
