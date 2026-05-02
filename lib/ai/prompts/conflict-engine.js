import { SYSTEM_CONSTITUTION } from './system-constitution.js';
export const conflict_engine_PROMPT = (context) => ({ system: SYSTEM_CONSTITUTION, user: 'Prompt: conflict-engine\nContext:' + JSON.stringify(context) });
