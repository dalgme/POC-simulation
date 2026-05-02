import { SYSTEM_CONSTITUTION } from './system-constitution.js';
export const consumer_analysis_PROMPT = (context) => ({ system: SYSTEM_CONSTITUTION, user: 'Prompt: consumer-analysis\nContext:' + JSON.stringify(context) });
