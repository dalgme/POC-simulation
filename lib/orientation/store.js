const g = globalThis;
if (!g.__ms_store) g.__ms_store = { orientation_agents: [], agent_messages: [], market_analyses: [], consumer_analyses: [], strategy_reports: [], network_entities: [], project_network_recommendations: [], checklists: [], action_items: [], failure_pattern_matches: {}, local_insights: [] };
if (!g.__ms_store.market_analyses) g.__ms_store.market_analyses = [];
if (!g.__ms_store.consumer_analyses) g.__ms_store.consumer_analyses = [];
if (!g.__ms_store.strategy_reports) g.__ms_store.strategy_reports = [];
if (!g.__ms_store.network_entities) g.__ms_store.network_entities = [];
if (!g.__ms_store.project_network_recommendations) g.__ms_store.project_network_recommendations = [];
if (!g.__ms_store.checklists) g.__ms_store.checklists = [];
if (!g.__ms_store.action_items) g.__ms_store.action_items = [];
if (!g.__ms_store.failure_pattern_matches) g.__ms_store.failure_pattern_matches = {};
export const store = g.__ms_store;

if (!g.__ms_store.local_insights) g.__ms_store.local_insights = [];
