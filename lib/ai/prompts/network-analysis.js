import { SYSTEM_CONSTITUTION } from './system-constitution.js';
export const network_analysis_PROMPT = (context) => ({ system: SYSTEM_CONSTITUTION, user: 'Prompt: network-analysis\nContext:' + JSON.stringify(context) });
