import { generateMarketAnalysis } from '../../../../../lib/analysis/market.js';
import { store } from '../../../../../lib/orientation/store.js';

export async function POST(req: Request) {
  const body = await req.json();
  const project = body.project ?? { id: 'p-unknown', target_country: 'unknown', industry: 'general' };
  const analysis = generateMarketAnalysis({ id: project.id, target_country: project.target_country, industry: project.industry });
  store.market_analyses = store.market_analyses.filter((m) => m.project_id !== project.id).concat(analysis);
  return Response.json({ ok: true, data: analysis });
}
