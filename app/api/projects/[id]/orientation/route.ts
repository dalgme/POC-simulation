import { store } from '../../../../../lib/orientation/store.js';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const id = params.id;
  const agents = store.orientation_agents.filter((a) => a.project_id === id);
  const messages = store.agent_messages.filter((m) => m.project_id === id);
  const conflicts = messages.filter((m) => m.conflict_detected).map((m) => ({ dimension: '가격/유통/규제/신뢰', note: m.message_text }));
  return Response.json({ ok: true, data: { agents, messages, conflicts } });
}
