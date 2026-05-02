# Data Pipeline MVP

## Goal
합법적/안전한 로컬 인사이트 수집/검증 구조를 제공하고, Behavior Translation에 연결한다.

## Components
1. Sample source ingestion (`data/local-insights.sample.json`)
2. Import script (`scripts/import-local-insights.js`)
3. Validation/Scoring (`lib/data/local-insight-pipeline.js`)
4. Consumer analysis behavior translation linkage

## Safety
- 무단 크롤링 미구현
- source policy 기준의 허용 데이터만 ingest
