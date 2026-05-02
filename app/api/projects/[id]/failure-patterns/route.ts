import { store } from '../../../../../lib/orientation/store.js';
export async function GET(_: Request, { params }: { params: { id: string } }) {
  return Response.json({ ok: true, data: store.failure_pattern_matches[params.id] ?? [] });
}
