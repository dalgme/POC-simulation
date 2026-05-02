-- Stage 2: MarketShield AI PostgreSQL schema
create table if not exists users (
  id uuid primary key,
  email text not null unique,
  full_name text,
  role text default 'founder',
  created_at timestamptz default now()
);

create table if not exists projects (
  id uuid primary key,
  user_id uuid references users(id),
  title text not null,
  target_country text not null,
  industry text not null,
  is_paid boolean default false,
  created_at timestamptz default now()
);

create table if not exists project_contexts (
  id uuid primary key,
  project_id uuid references projects(id),
  region text,
  target_consumer text,
  item_name text,
  price_positioning text,
  distribution_model text,
  network_condition text,
  created_at timestamptz default now()
);

create table if not exists orientation_agents (
  id uuid primary key,
  project_id uuid references projects(id),
  agent_type text not null,
  persona_name text not null,
  is_custom boolean default false,
  created_at timestamptz default now()
);

create table if not exists agent_messages (
  id uuid primary key,
  project_id uuid references projects(id),
  agent_id uuid references orientation_agents(id),
  message_role text not null,
  message_text text not null,
  conflict_detected boolean default false,
  created_at timestamptz default now()
);

create table if not exists market_analyses (
  id uuid primary key,
  project_id uuid references projects(id),
  summary text,
  confidence_score numeric(4,3) not null,
  rationale text,
  assumptions_json jsonb not null,
  limitations_json jsonb not null,
  sources_json jsonb,
  created_at timestamptz default now()
);

create table if not exists consumer_analyses (
  id uuid primary key,
  project_id uuid references projects(id),
  summary text,
  confidence_score numeric(4,3) not null,
  rationale_json jsonb,
  assumptions_json jsonb not null,
  limitations_json jsonb not null,
  sources_json jsonb,
  created_at timestamptz default now()
);

create table if not exists strategy_reports (
  id uuid primary key,
  project_id uuid references projects(id),
  strategy_text text,
  confidence_score numeric(4,3) not null,
  rationale text,
  assumptions_json jsonb not null,
  limitations_json jsonb not null,
  source_url text,
  created_at timestamptz default now()
);

create table if not exists network_entities (
  id uuid primary key,
  name text not null,
  country text not null,
  category text not null,
  source_url text not null,
  data_generated_at timestamptz not null,
  verification_status text not null,
  reliability_score numeric(4,3) not null,
  is_real_case boolean default true,
  created_at timestamptz default now()
);

create table if not exists project_network_recommendations (
  id uuid primary key,
  project_id uuid references projects(id),
  network_entity_id uuid references network_entities(id),
  objective text not null,
  confidence_score numeric(4,3) not null,
  rationale text,
  assumptions_json jsonb not null,
  limitations_json jsonb not null,
  source_url text,
  created_at timestamptz default now()
);

create table if not exists checklists (
  id uuid primary key,
  project_id uuid references projects(id),
  view_level text check (view_level in ('simple','medium','detailed')),
  checklist_json jsonb not null,
  confidence_score numeric(4,3) not null,
  rationale_json jsonb,
  assumptions_json jsonb not null,
  limitations_json jsonb not null,
  sources_json jsonb,
  created_at timestamptz default now()
);

create table if not exists action_items (
  id uuid primary key,
  project_id uuid references projects(id),
  checklist_id uuid references checklists(id),
  title text not null,
  status text default 'todo',
  quick_win boolean default false,
  progress_pct int default 0,
  created_at timestamptz default now()
);

create table if not exists failure_patterns (
  id uuid primary key,
  title text not null,
  industry text,
  country text,
  pattern_text text not null,
  is_real_case boolean default true,
  confidence_score numeric(4,3) not null,
  rationale text,
  assumptions_json jsonb not null,
  limitations_json jsonb not null,
  sources_json jsonb,
  created_at timestamptz default now()
);

create table if not exists local_insights (
  id uuid primary key,
  country text not null,
  industry text not null,
  insight_text text not null,
  is_real_case boolean default true,
  confidence_score numeric(4,3) not null,
  rationale_json jsonb,
  assumptions_json jsonb not null,
  limitations_json jsonb not null,
  source_url text,
  created_at timestamptz default now()
);

create table if not exists partner_applications (
  id uuid primary key,
  project_id uuid references projects(id),
  network_entity_id uuid references network_entities(id),
  applicant_name text not null,
  status text default 'submitted',
  notes text,
  created_at timestamptz default now()
);
