import { generateConsumerAnalysis } from '../../../../../lib/analysis/consumer.js';
import { store } from '../../../../../lib/orientation/store.js';

export async function POST(req: Request) {
  const body = await req.json();
  const project = body.project ?? { id: 'p-unknown', target_country: 'unknown', industry: 'general' };
  const analysis = generateConsumerAnalysis(project, body.targetCustomer ?? '', store.local_insights ?? []);
  store.consumer_analyses = store.consumer_analyses.filter((m) => m.project_id !== project.id).concat(analysis);
  return Response.json({ ok: true, data: analysis });
}
