import { createOrientation } from '../lib/orientation/generator.js';
import { generateMarketAnalysis } from '../lib/analysis/market.js';
import { generateConsumerAnalysis } from '../lib/analysis/consumer.js';
import { generateStrategyReport } from '../lib/analysis/strategy.js';
import { generateNetworkAnalysis } from '../lib/analysis/network.js';
import { generateChecklist, calcProgress } from '../lib/analysis/checklist.js';
import { matchFailurePatterns } from '../lib/failure/pattern-engine.js';
import { importLocalInsights } from '../lib/data/local-insight-pipeline.js';
import { composeProjectReport, toHtmlReport } from '../lib/report/compose.js';
import { store } from '../lib/orientation/store.js';
import { isPaidLike } from '../lib/billing/plan.js';

importLocalInsights('data/local-insights.sample.json', store);

const samples = [
  { id:'A', country:'USA', region:'California', industry:'Beauty', product_type:'consumer', price_range:'premium', distribution_plan:'D2C', target_customer:'', risk_signals:['low trust'] },
  { id:'B', country:'Japan', region:'metro', industry:'B2B SaaS', product_type:'software', price_range:'mid', distribution_plan:'online', target_customer:'SME ops', risk_signals:['workflow mismatch'] },
  { id:'C', country:'Vietnam', region:'urban', industry:'F&B', product_type:'food', price_range:'mid', distribution_plan:'offline', target_customer:'20-30 urban', risk_signals:['logistics gap'] }
];

for (const s of samples) {
  const pid = `p-${s.id}`;
  const o = createOrientation({ id: pid, target_country: s.country, industry: s.industry, distribution: s.distribution_plan });
  store.orientation_agents.push(...o.agents); store.agent_messages.push(...o.messages);

  const m = generateMarketAnalysis({ id: pid, target_country: s.country, industry: s.industry });
  const c = generateConsumerAnalysis({ id: pid }, s.target_customer, store.local_insights);
  store.market_analyses.push(m); store.consumer_analyses.push(c);

  if (!isPaidLike('paid')) throw new Error('paid gating failed');
  const st = generateStrategyReport({ id: pid, target_country: s.country, industry: s.industry });
  const n = generateNetworkAnalysis({ id: pid, target_country: s.country, industry: s.industry });
  const ch = generateChecklist({ id: pid });
  store.strategy_reports.push(st); store.project_network_recommendations.push(n); store.checklists.push(ch); store.action_items.push(...ch.actionItems);

  const fp = matchFailurePatterns(s);
  if (!fp.length || typeof fp[0].similarity_score !== 'number') throw new Error(`failure matching failed: ${s.id}`);

  const progress = calcProgress(ch.actionItems);
  if (progress < 0 || progress > 100) throw new Error(`action board invalid progress: ${s.id}`);

  const report = composeProjectReport(pid, store);
  const html = toHtmlReport(report);
  if (!html.includes('MarketShield AI Report')) throw new Error(`html export failed: ${s.id}`);
}

console.log('Smoke pass: sample projects A/B/C full flow verified (semi-automated)');
