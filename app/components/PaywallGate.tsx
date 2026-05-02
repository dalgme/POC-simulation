'use client';
import Link from 'next/link';
import { isPaidLike } from '../../lib/billing/plan.js';

export function PaywallGate({ plan, title, children }: { plan: string; title: string; children: React.ReactNode }) {
  if (isPaidLike(plan)) return <>{children}</>;
  return (
    <section className="card">
      <h3>{title} (유료 기능)</h3>
      <p className="small">미리보기: 핵심 아웃라인만 표시됩니다. 전체 결과는 업그레이드 후 확인 가능합니다.</p>
      <ul>
        <li>진출 전략 전체 보기</li>
        <li>네트워크 추천 열기</li>
        <li>실행 체크리스트 생성</li>
        <li>리포트 다운로드</li>
      </ul>
      <Link href="/pricing"><button>업그레이드하기</button></Link>
    </section>
  );
}
