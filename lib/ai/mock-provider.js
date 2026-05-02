export class MockProvider {
  name = 'mock';
  async run(promptName, context) {
    return JSON.stringify({
      summary: `[MOCK:${promptName}] ${context.country} 진출 전략 요약`, insights: ['현지 신뢰 신호가 초기 전환에 중요','채널 적합성 실험 필요'],
      risks: ['규제 해석 편차 가능성','유통 파트너 확보 지연 가능성'], recommendations: ['2주 Quick Win 인터뷰 10건','채널별 CAC 가설 검증'],
      confidence: context.confidence ?? 0.72, rationale: '입력된 컨텍스트와 기본 가정 기반의 모의 분석', assumptions: context.assumptions ?? [],
      limitations: context.missingInformation?.length ? [`missing:${context.missingInformation.join(',')}`] : ['실데이터 미연동'], sources: ['mock://marketshield/stage4'], nextActions: ['orientation 브리핑 확인','analysis 단계 실행']
    });
  }
}
