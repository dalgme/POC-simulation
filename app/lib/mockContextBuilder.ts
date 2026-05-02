export type InterviewInput = {
  country: string;
  region: string;
  itemType: string;
  itemDescription: string;
  hasTarget: string;
  targetDescription: string;
  priceRange: string;
  distribution: string;
  reasonCountry: string;
  hasLocalNetwork: string;
  painPoints: string;
  outputPriority: string;
};

export function buildMockContext(input: InterviewInput) {
  return {
    project: {
      title: `${input.country} ${input.itemType} Entry Project`,
      target_country: input.country,
      industry: input.itemType
    },
    context: {
      region: input.region,
      target_consumer: input.targetDescription,
      item_name: input.itemType,
      price_positioning: input.priceRange,
      distribution_model: input.distribution,
      network_condition: `${input.hasLocalNetwork}; pain=${input.painPoints}`,
      reason_country: input.reasonCountry,
      output_priority: input.outputPriority
    }
  };
}
