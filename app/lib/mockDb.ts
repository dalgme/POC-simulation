export type MockProject = { id: string; title: string; target_country: string; industry: string };
export type MockContext = { project_id: string; [k: string]: string };
const KEY = 'marketshield_mock_db';

function read() {
  if (typeof window === 'undefined') return { projects: [], project_contexts: [] };
  const raw = window.localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : { projects: [], project_contexts: [] };
}
function write(data: { projects: MockProject[]; project_contexts: MockContext[] }) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(KEY, JSON.stringify(data));
}

export function createProjectWithContext(project: Omit<MockProject, 'id'>, context: Omit<MockContext, 'project_id'>) {
  const db = read();
  const id = `p-${Date.now()}`;
  db.projects.push({ id, ...project });
  db.project_contexts.push({ project_id: id, ...context });
  write(db);
  return id;
}
