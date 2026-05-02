export function composeProjectReport(projectId, store) {
  const orientation = {
    agents: store.orientation_agents.filter((a) => a.project_id === projectId).length,
    messages: store.agent_messages.filter((m) => m.project_id === projectId).length
  };
  const market = store.market_analyses.find((x) => x.project_id === projectId) ?? null;
  const consumer = store.consumer_analyses.find((x) => x.project_id === projectId) ?? null;
  const strategy = store.strategy_reports.find((x) => x.project_id === projectId) ?? null;
  const network = store.project_network_recommendations.find((x) => x.project_id === projectId) ?? null;
  const checklist = store.checklists.find((x) => x.project_id === projectId) ?? null;
  const actionItems = store.action_items.filter((x) => x.project_id === projectId);

  return {
    generated_at: new Date().toISOString(),
    orientation,
    market,
    consumer,
    strategy,
    network,
    checklist,
    actionBoard: { total: actionItems.length, done: actionItems.filter((x)=>x.done).length },
    disclaimers: [
      '실제/가상 사례를 구분해 표시합니다.',
      '네트워크 정보는 부정확 가능성이 있어 재검증이 필요합니다.'
    ]
  };
}

export function toHtmlReport(data) {
  return `<!doctype html><html><head><meta charset='utf-8'><title>MarketShield Report</title></head><body>
<h1>MarketShield AI Report</h1><p>generated_at: ${data.generated_at}</p>
<h2>Orientation Summary</h2><p>agents: ${data.orientation.agents}, messages: ${data.orientation.messages}</p>
<h2>Market Analysis</h2><pre>${escapeHtml(JSON.stringify(data.market, null, 2))}</pre>
<h2>Consumer Analysis</h2><pre>${escapeHtml(JSON.stringify(data.consumer, null, 2))}</pre>
<h2>Strategy</h2><pre>${escapeHtml(JSON.stringify(data.strategy, null, 2))}</pre>
<h2>Network</h2><pre>${escapeHtml(JSON.stringify(data.network, null, 2))}</pre>
<h2>Checklist</h2><pre>${escapeHtml(JSON.stringify(data.checklist, null, 2))}</pre>
<h2>Action Board Summary</h2><pre>${escapeHtml(JSON.stringify(data.actionBoard, null, 2))}</pre>
<h3>Principles</h3><ul><li>confidence 표시</li><li>assumptions 표시</li><li>limitations 표시</li><li>source 표시</li><li>실제/가상 구분</li></ul>
<h3>Notices</h3><ul>${data.disclaimers.map((d)=>`<li>${d}</li>`).join('')}</ul>
</body></html>`;
}

function escapeHtml(s){ return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }
