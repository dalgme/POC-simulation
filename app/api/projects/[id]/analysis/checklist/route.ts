import { store } from '../../../../../../lib/orientation/store.js';
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const data = store.checklists.find((c) => c.project_id === params.id) ?? null;
  return Response.json({ ok: true, data });
}
