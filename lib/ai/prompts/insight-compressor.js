import { SYSTEM_CONSTITUTION } from './system-constitution.js';
export const insight_compressor_PROMPT = (context) => ({ system: SYSTEM_CONSTITUTION, user: 'Prompt: insight-compressor\nContext:' + JSON.stringify(context) });
