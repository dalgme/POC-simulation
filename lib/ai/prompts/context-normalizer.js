import { SYSTEM_CONSTITUTION } from './system-constitution.js';
export const context_normalizer_PROMPT = (context) => ({ system: SYSTEM_CONSTITUTION, user: 'Prompt: context-normalizer\nContext:' + JSON.stringify(context) });
