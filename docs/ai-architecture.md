# AI Architecture (Planned)

## Layered Structure
1. **Presentation Layer**: Next.js App Router + shadcn/ui 기반 브리핑룸 UX.
2. **Application Layer**: Use-case orchestrator (시장 분석, 리스크, 전략, 네트워크).
3. **AI Service Layer**: OpenAI API abstraction (prompt policy, guardrails, JSON schema output).
4. **Knowledge & Retrieval Layer (future)**: RAG 인덱스, 크롤링 파이프라인, 파트너 매칭 DB.
5. **Data Layer**: Supabase PostgreSQL (사용자 입력, 분석 결과, 보고서 메타데이터).

## Design Constraints
- 모든 AI 산출물은 confidence/rationale/assumptions/limitations 필드 강제.
- 이해관계 충돌은 실제 탐지 시에만 출력.
- 리스크 문구는 조건 기반으로 표현.
