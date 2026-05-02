import { createOrientation } from '../../../../lib/orientation/generator.js';
import { store } from '../../../../lib/orientation/store.js';

export async function POST(req: Request) {
  const body = await req.json();
  const project = body.project ?? { id: 'p-unknown', target_country: 'unknown', industry: 'general' };
  const generated = createOrientation(project);
  store.orientation_agents = store.orientation_agents.filter((a) => a.project_id !== project.id).concat(generated.agents);
  store.agent_messages = store.agent_messages.filter((m) => m.project_id !== project.id).concat(generated.messages);
  return Response.json({ ok: true, data: generated });
}
