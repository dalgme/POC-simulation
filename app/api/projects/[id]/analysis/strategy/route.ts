import { store } from '../../../../../../lib/orientation/store.js';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const data = store.strategy_reports.find((r) => r.project_id === params.id) ?? null;
  return Response.json({ ok: true, data });
}
