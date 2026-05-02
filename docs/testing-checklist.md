# Testing Checklist

## Stage validation
1. npm run lint
2. npm run typecheck
3. npm run test
4. npm run build
5. npm run test:migration
6. npm run test:smoke
7. npm run report:stage

## Sample flows (A/B/C)
- 프로젝트 생성 → 오리엔테이션 → 시장/소비자 분석
- paid 전환 → 전략/네트워크/체크리스트 → 액션보드
- 리포트 프리뷰 → HTML export

## Final gates
- confidence/rationale/assumptions/limitations 확인
- free/paid gating 확인
- failure pattern + local knowledge 연결 확인
- 실제/가상 사례 구분 및 network 출처/생성일/부정확 안내 확인
