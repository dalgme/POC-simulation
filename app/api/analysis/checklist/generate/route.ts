import { generateChecklist } from '../../../../../lib/analysis/checklist.js';
import { store } from '../../../../../lib/orientation/store.js';

export async function POST(req: Request) {
  const body = await req.json();
  const project = body.project ?? { id: 'p-unknown' };
  const data = generateChecklist(project);
  store.checklists = store.checklists.filter((c) => c.project_id !== project.id).concat(data);
  store.action_items = store.action_items.filter((a) => a.project_id !== project.id).concat(data.actionItems);
  return Response.json({ ok: true, data });
}
