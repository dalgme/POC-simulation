import { store } from '../../../../../lib/orientation/store.js';
import { calcProgress } from '../../../../../lib/analysis/checklist.js';
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const items = store.action_items.filter((a) => a.project_id === params.id);
  return Response.json({ ok: true, data: { items, progress: calcProgress(items) } });
}
