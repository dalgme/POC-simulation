import { SYSTEM_CONSTITUTION } from './system-constitution.js';
export const market_analysis_PROMPT = (context) => ({ system: SYSTEM_CONSTITUTION, user: 'Prompt: market-analysis\nContext:' + JSON.stringify(context) });
