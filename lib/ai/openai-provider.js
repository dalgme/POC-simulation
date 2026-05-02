export class OpenAIProvider {
  name = 'openai';
  async run(promptName, context) {
    return JSON.stringify({ summary: `[OPENAI-STUB:${promptName}] ${context.country} / ${context.product}`, insights:['stub response'], risks:[], recommendations:[], confidence:0.5, rationale:'OpenAI provider stub', assumptions:context.assumptions, limitations:['API call not enabled in Stage 4'], sources:['stub://openai'], nextActions:['Enable API key and transport in next stage'] });
  }
}
