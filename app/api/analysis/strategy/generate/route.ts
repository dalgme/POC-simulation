import { generateStrategyReport } from '../../../../../lib/analysis/strategy.js';
import { store } from '../../../../../lib/orientation/store.js';

export async function POST(req: Request) {
  const body = await req.json();
  const project = body.project ?? { id: 'p-unknown', target_country: 'unknown', industry: 'general' };
  const report = generateStrategyReport(project);
  store.strategy_reports = store.strategy_reports.filter((r) => r.project_id !== project.id).concat(report);
  return Response.json({ ok: true, data: report });
}
