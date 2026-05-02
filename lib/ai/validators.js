export function parseOutput(raw) {
  try {
    const parsed = JSON.parse(raw);
    const required = ['summary','insights','risks','recommendations','confidence','rationale','assumptions','limitations','sources','nextActions'];
    for (const k of required) if (!(k in parsed)) return null;
    return parsed;
  } catch { return null; }
}
export function fallbackOutput(reason) {
  return { summary:'Fallback output due to parsing/validation failure', insights:[], risks:[], recommendations:[], confidence:0, rationale:reason, assumptions:[], limitations:['fallback activated'], sources:[], nextActions:['retry'] };
}
