export type AIContext = {
  projectId: string; country: string; region: string; product: string; targetCustomer: string; goToMarket: string;
  founderContext: string; missingInformation: string[]; assumptions: string[]; confidence: number;
};

export type AIOutput = {
  summary: string; insights: string[]; risks: string[]; recommendations: string[]; confidence: number;
  rationale: string; assumptions: string[]; limitations: string[]; sources: string[]; nextActions: string[];
};
