export function normalizeContext(input = {}) {
  return {
    projectId: input.projectId ?? 'unknown-project', country: input.country ?? 'unknown-country', region: input.region ?? 'unknown-region',
    product: input.product ?? 'unknown-product', targetCustomer: input.targetCustomer ?? 'unknown-target', goToMarket: input.goToMarket ?? 'unknown-gtm',
    founderContext: input.founderContext ?? 'not-provided', missingInformation: input.missingInformation ?? [], assumptions: input.assumptions ?? [], confidence: input.confidence ?? 0.6
  };
}
