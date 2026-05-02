import { SYSTEM_CONSTITUTION } from './system-constitution.js';
export const failure_matcher_PROMPT = (context) => ({ system: SYSTEM_CONSTITUTION, user: 'Prompt: failure-matcher\nContext:' + JSON.stringify(context) });
