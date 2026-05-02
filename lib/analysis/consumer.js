import { deriveBehaviorHints } from '../data/local-insight-pipeline.js';

export function generateConsumerAnalysis(project, targetInput, localInsights = []) {
  const hasTarget = !!(targetInput && targetInput.trim());
  const hints = deriveBehaviorHints(localInsights);
  return {
    id: `ca-${project.id}`,
    project_id: project.id,
    hasTargetInput: hasTarget,
    targetProvided: hasTarget ? {
      status: '입력된 타깃은 초기 실험 가능한 수준입니다.',
      consumptionPattern: '리뷰/커뮤니티 기반 탐색 후 구매',
      purchaseTriggers: ['사회적 증거', '사후지원 명확성', '첫 구매 혜택'],
      churnReasons: ['기대 대비 효용 부족', '현지 UX 부적합'],
      priceSensitivity: '중간-높음',
      coreValue: '실사용 신뢰 + 위험회피',
      localizationInsight: '문구보다 맥락(신뢰/보증/반품)이 중요'
    } : null,
    targetInferred: hasTarget ? null : {
      validConsumerInference: '카테고리/국가/채널 기반 잠재 수요군 추론',
      primaryTarget: '문제 인식이 높은 조기수용층',
      secondaryTarget: '가격/편의성에 반응하는 실용층',
      hiddenTarget: '커뮤니티 영향력이 큰 추천 허브층'
    },
    extendedTargets: ['2차: 가격 민감 실용층', '3차: 추천 영향 허브층'],
    behaviorTranslation: {
      observedSignals: ['후기 체류시간 증가', '보증 정책 클릭률 높음'],
      repeatedPatterns: ['구매 전 비교검토 루프 반복'],
      realImportance: '가격 자체보다 리스크 회피 신호',
      founderMisread: '기능 강조만으로 설득 가능하다고 오해',
      messageTranslation: '혁신성 강조 → 신뢰/사후지원 중심 메시지로 변환',
      productPriceUxReflections: ['온보딩 간소화', '가격 앵커 제시', '반품/AS 가시화'],
      officialVsUnofficial: hints.officialVsUnofficial,
      uncertainty: hints.uncertainty
    },
    triggerVsChurn: {
      triggers: ['신뢰 신호', '주변 추천', '명확한 가치제안'],
      churn: ['과장 기대', '현지화 부족', '지원 응답 지연']
    },
    pricingStrategy: {
      low: '진입은 가능하나 품질 의심 리스크',
      mid: '가성비+신뢰 균형 포지션',
      premium: '브랜드 신뢰 전제 시 가능',
      localInterpretation: '현지 소비자는 가격을 위험 보증 수준과 함께 해석'
    },
    koreanVsLocal: {
      koreanInterpretation: '기능 중심 설명 선호',
      localInterpretation: '실사용 맥락/신뢰 근거 중심 판단'
    },
    confidence_score: 0.79,
    rationale: '시장별 소비자 행동 휴리스틱 + 입력 컨텍스트 기반',
    assumptions_json: ['도시권 디지털 채널 우선'],
    limitations_json: ['실측 인터뷰 미반영'],
    sources_json: ['mock://consumer-analysis/stage7']
  };
}
