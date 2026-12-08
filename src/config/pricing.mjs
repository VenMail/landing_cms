export const USD_TO_NGN = 1500;
export const PRICING_PREVIEW = process.env.NEXT_PUBLIC_VENMAIL_PRICING_PREVIEW === '1';
export const SIGNUP_ORIGIN = PRICING_PREVIEW ? 'https://app.venmail.io' : 'https://m.venmail.io';
export const QUOTE_ENDPOINT = `${SIGNUP_ORIGIN}/api/public/quote-requests`;
export const LANDING_SIGNUP_SOURCE = 'cloudflare_landing';
export const PERSONAL_SIGNUP_URL = signupUrl('personal');
export const STANDARD_MONTHLY_USD = 5;
export const STANDARD_INCLUDED_ACCOUNTS = 5;
export const ADDITIONAL_USER_MONTHLY_USD = 1;
export const BUSINESS_MONTHLY_USD = 20;
export const BUSINESS_INCLUDED_ACCOUNTS = 30;
export const BUSINESS_INCLUDED_EMAILS = 25000;
export const EMAILS_PER_CREDIT = 50;
export const BUSINESS_INCLUDED_CREDITS = Math.floor(BUSINESS_INCLUDED_EMAILS / EMAILS_PER_CREDIT);

export const PLANS = [
  { id: 'standard', name: 'Standard', monthly: 5, checkout: 'self_serve', description: 'Professional email for small teams. $5/month for up to 5 mailboxes.', features: ['Up to 5 mailboxes', '25 GB pooled storage', '$1/month and 5 GB per additional mailbox', '100 shared monthly credits', 'One .work domain free for the first year; renewal fees apply', 'Calendar and contacts', 'Basic AI assistance, metered; availability varies'] },
  { id: 'business', name: 'Business', monthly: 20, checkout: 'self_serve', featured: true, description: 'Everything your growing team needs. $20/month for up to 30 mailboxes.', features: ['Up to 30 mailboxes', '200 GB pooled storage', '$1/month and 5 GB per additional mailbox', '500 shared monthly credits', 'One .work domain free for the first year; renewal fees apply', 'Campaigns and automation', 'Advanced AI assistance, metered; availability varies'] },
  { id: 'enterprise', name: 'Enterprise / White-label', checkout: 'quote', description: 'Tailored email infrastructure for your organization.', features: ['One .work domain free for the first year, subject to approval; renewal fees apply', 'White-label requirements', 'Migration and onboarding', 'Storage and security design', 'Priority support and SLAs'] },
];

export function businessSignupUrl(plan) {
  if (!PLANS.some(item => item.id === plan && item.checkout === 'self_serve')) throw new Error('Unsupported self-service business plan');
  return signupUrl('business', plan);
}

export function signupUrl(type, plan) {
  const url = new URL(`${SIGNUP_ORIGIN}/register`);
  url.searchParams.set('type', type);
  if (plan) {
    url.searchParams.set('plan', plan);
    // Backend preselects from `plan`; `business_plan` mirrors it for flows that key off that name.
    if (type === 'business') url.searchParams.set('business_plan', plan);
  }
  url.searchParams.set('signup_source', LANDING_SIGNUP_SOURCE);
  return url.href;
}

export const DEFAULT_BUSINESS_PLAN = 'business';
export const BUSINESS_REGISTER_URL = signupUrl('business', DEFAULT_BUSINESS_PLAN);

export function getOffer(plan, billing = 'monthly') {
  const reference = PLANS.find(item => item.id === plan);
  if (!reference || reference.checkout !== 'self_serve' || billing !== 'monthly') throw new Error('Unsupported self-service offer');
  return { amount: reference.monthly, isQuote: false };
}

export function getPlanEstimates(accountCount) {
  const accounts = Math.max(1, Math.trunc(Number(accountCount) || 1));
  const businessAmount = BUSINESS_MONTHLY_USD + Math.max(0, accounts - BUSINESS_INCLUDED_ACCOUNTS) * ADDITIONAL_USER_MONTHLY_USD;
  const standardAmount = STANDARD_MONTHLY_USD + Math.max(0, accounts - STANDARD_INCLUDED_ACCOUNTS) * ADDITIONAL_USER_MONTHLY_USD;
  return {
    accounts,
    standard: { amount: standardAmount, storageGb: 25 + Math.max(0, accounts - 5) * 5 },
    business: { amount: businessAmount, storageGb: 200 + Math.max(0, accounts - 30) * 5 },
  };
}

export function getRecommendedOffer(accountCount) {
  const estimates = getPlanEstimates(accountCount);
  const { accounts } = estimates;
  const standardAmount = estimates.standard.amount;
  const businessAmount = estimates.business.amount;
  if (standardAmount >= businessAmount) {
    return { plan: 'business', accounts, amount: businessAmount };
  }

  return { plan: 'standard', accounts, amount: standardAmount };
}

export const formatUsd = amount => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(amount);
export const formatNgn = amount => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(amount);
