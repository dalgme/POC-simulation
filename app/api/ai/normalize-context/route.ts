import { normalizeContext } from '../../../../lib/ai/context-builder.js';

export async function POST(req: Request) {
  const body = await req.json();
  const normalized = normalizeContext(body);
  return Response.json({ ok: true, data: normalized });
}
