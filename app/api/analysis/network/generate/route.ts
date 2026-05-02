import { generateNetworkAnalysis } from '../../../../../lib/analysis/network.js';
import { store } from '../../../../../lib/orientation/store.js';

export async function POST(req: Request) {
  const body = await req.json();
  const project = body.project ?? { id: 'p-unknown', target_country: 'unknown', industry: 'general' };
  const data = generateNetworkAnalysis(project);
  store.network_entities = data.recommendations;
  store.project_network_recommendations = store.project_network_recommendations.filter((r) => r.project_id !== project.id).concat(data);
  return Response.json({ ok: true, data });
}
