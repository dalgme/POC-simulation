import { MockProvider } from './mock-provider.js';
import { OpenAIProvider } from './openai-provider.js';
import { parseOutput, fallbackOutput } from './validators.js';

export async function runPrompt(promptName, context, providerName = 'mock') {
  const provider = providerName === 'openai' ? new OpenAIProvider() : new MockProvider();
  const raw = await provider.run(promptName, context);
  return parseOutput(raw) ?? fallbackOutput('json_parse_failed');
}
