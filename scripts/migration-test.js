import fs from 'node:fs';

const schema = fs.readFileSync('supabase/migrations/20260502_stage2_schema.sql', 'utf8').toLowerCase();
const seed = fs.readFileSync('supabase/seeds/stage2_seed.sql', 'utf8').toLowerCase();

const tables = ['users','projects','project_contexts','orientation_agents','agent_messages','market_analyses','consumer_analyses','strategy_reports','network_entities','project_network_recommendations','checklists','action_items','failure_patterns','local_insights','partner_applications'];
for (const t of tables) {
  if (!schema.includes(`create table if not exists ${t}`)) throw new Error(`Missing table: ${t}`);
}
const requiredFields = ['confidence_score','assumptions_json','limitations_json'];
for (const f of requiredFields) {
  if (!schema.includes(f)) throw new Error(`Missing field family: ${f}`);
}
for (const keyword of ['usa','beauty','japan','b2b saas','vietnam','f&b']) {
  if (!seed.includes(keyword)) throw new Error(`Missing seed keyword: ${keyword}`);
}
console.log('Migration test pass: schema + seed contracts satisfied');
