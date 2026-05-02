import fs from 'node:fs';

export const SOURCE_TYPES = ['official','review','community','news','industry_report','partner_input','expert_input'];

export function scoreInsight(item) {
  const recency_score = item.created_at ? 0.8 : 0.4;
  const signal_strength = Math.min(1, (item.signals?.length || 0) / 3);
  const sentiment = item.insight_text.includes('리스크') ? 'caution' : 'neutral_positive';
  const confidence_score = Number((0.4 + recency_score * 0.2 + signal_strength * 0.4).toFixed(2));
  const validation_status = (item.signals?.length || 0) >= 2 ? 'supported' : 'weak';
  return { recency_score, signal_strength, sentiment, confidence_score, validation_status };
}

export function importLocalInsights(path, store) {
  const raw = JSON.parse(fs.readFileSync(path, 'utf8'));
  const records = raw.map((r, i) => {
    if (!SOURCE_TYPES.includes(r.source_type)) throw new Error(`invalid source_type at ${i}`);
    const scored = scoreInsight(r);
    const limitations = [];
    if (!r.source_refs?.length) limitations.push('출처 없는 정보는 추정으로 표시');
    if ((r.signals?.length || 0) < 2) limitations.push('단일 신호 일반화 금지');
    return { ...r, ...scored, limitations };
  });
  store.local_insights = records;
  return records;
}

export function deriveBehaviorHints(localInsights) {
  const strong = localInsights.filter((x) => x.signal_strength >= 0.66);
  return {
    canGeneralize: strong.length >= 1,
    officialVsUnofficial: {
      official: localInsights.filter((x) => x.source_type === 'official').map((x) => x.insight_text),
      unofficial: localInsights.filter((x) => x.source_type !== 'official').map((x) => x.insight_text)
    },
    uncertainty: localInsights.flatMap((x) => x.limitations)
  };
}
