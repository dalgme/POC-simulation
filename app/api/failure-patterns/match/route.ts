import { matchFailurePatterns } from '../../../../lib/failure/pattern-engine.js';
import { store } from '../../../../lib/orientation/store.js';

export async function POST(req: Request) {
  const body = await req.json();
  const project = body.project ?? { id: 'p-unknown', country: 'unknown', industry: 'general', risk_signals: [] };
  const matched = matchFailurePatterns(project);
  store.failure_pattern_matches[project.id] = matched;
  return Response.json({ ok: true, data: matched });
}
