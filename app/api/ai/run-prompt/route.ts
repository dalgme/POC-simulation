import { normalizeContext } from '../../../../lib/ai/context-builder.js';
import { runPrompt } from '../../../../lib/ai/prompt-runner.js';

export async function POST(req: Request) {
  const body = await req.json();
  const context = normalizeContext(body.context ?? {});
  const data = await runPrompt(body.promptName ?? 'market-analysis', context, body.provider ?? 'mock');
  return Response.json({ ok: true, data });
}
