import { store } from '../../../../../../lib/orientation/store.js';
import { composeProjectReport, toHtmlReport } from '../../../../../../lib/report/compose.js';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const url = new URL(req.url);
  const format = url.searchParams.get('format') ?? 'html';
  const plan = url.searchParams.get('plan') ?? 'free';
  if (plan === 'free') return Response.json({ ok: false, error: 'preview_only_for_free' }, { status: 403 });

  const data = composeProjectReport(params.id, store);
  if (format === 'html') {
    const html = toHtmlReport(data);
    return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'content-disposition': `attachment; filename="marketshield-${params.id}.html"` } });
  }
  return Response.json({ ok: false, error: 'pdf_not_enabled_todo' }, { status: 501 });
}
