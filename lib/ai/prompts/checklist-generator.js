import { SYSTEM_CONSTITUTION } from './system-constitution.js';
export const checklist_generator_PROMPT = (context) => ({ system: SYSTEM_CONSTITUTION, user: 'Prompt: checklist-generator\nContext:' + JSON.stringify(context) });
