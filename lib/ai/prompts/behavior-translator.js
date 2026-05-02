import { SYSTEM_CONSTITUTION } from './system-constitution.js';
export const behavior_translator_PROMPT = (context) => ({ system: SYSTEM_CONSTITUTION, user: 'Prompt: behavior-translator\nContext:' + JSON.stringify(context) });
