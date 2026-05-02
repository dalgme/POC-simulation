export const PLANS = ['free', 'paid', 'trial'];
export function isPaidLike(plan) { return plan === 'paid' || plan === 'trial'; }
export function getPlanFromQuery(v) { return PLANS.includes(v) ? v : 'free'; }
