import { SYSTEM_CONSTITUTION } from './system-constitution.js';
export const agent_generator_PROMPT = (context) => ({ system: SYSTEM_CONSTITUTION, user: 'Prompt: agent-generator\nContext:' + JSON.stringify(context) });
