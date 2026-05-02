import { SYSTEM_CONSTITUTION } from './system-constitution.js';
export const strategy_analysis_PROMPT = (context) => ({ system: SYSTEM_CONSTITUTION, user: 'Prompt: strategy-analysis\nContext:' + JSON.stringify(context) });
