# Database Schema (Supabase PostgreSQL)

## Overview
- 목적: MarketShield AI의 프로젝트/분석/네트워크/실행 관리 데이터 저장.
- 구현 위치: `supabase/migrations/20260502_stage2_schema.sql`
- seed 위치: `supabase/seeds/stage2_seed.sql`

## Core Tables
- users
- projects
- project_contexts
- orientation_agents
- agent_messages
- market_analyses
- consumer_analyses
- strategy_reports
- network_entities
- project_network_recommendations
- checklists
- action_items
- failure_patterns
- local_insights
- partner_applications

## AI Result Governance
AI 결과 테이블(`market_analyses`, `consumer_analyses`, `strategy_reports`, `project_network_recommendations`, `checklists`, `failure_patterns`, `local_insights`)은 다음을 포함:
- `confidence_score`
- `rationale` 또는 `rationale_json`
- `assumptions_json`
- `limitations_json`
- `sources_json` 또는 `source_url`

## Network Data Governance
`network_entities`는 다음 필드를 반드시 포함:
- `source_url`
- `data_generated_at`
- `verification_status`
- `reliability_score`

또한 `is_real_case`로 실제/가상 사례를 구분.

## Seed Coverage
- USA / Beauty 샘플 프로젝트
- Japan / B2B SaaS 샘플 프로젝트
- Vietnam / F&B 샘플 프로젝트
- failure pattern 3개
- network entity 3개
- local insight 3개
