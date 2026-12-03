import assert from 'node:assert/strict';
import { PLANS, getPlanEstimates } from '../src/config/pricing.mjs';

// Preview builds are visibly watermarked and point signup to staging.
if (process.env.NEXT_PUBLIC_VENMAIL_PRICING_PREVIEW === '1') {
  console.log('Staging pricing preview: live checkout is not enabled.');
  process.exit(0);
}

const response = await fetch('https://m.venmail.io/api/public/pricing/data-regions', {
  signal: AbortSignal.timeout(15000),
  headers: { accept: 'application/json' },
});
assert.equal(response.ok, true, `Production pricing verification failed: HTTP ${response.status}`);
const data = await response.json();
assert.equal(data.success, true, 'Production pricing response is invalid');
assert.equal(data.offer_version, 'bundled_v1', 'Production bundled pricing is not enabled');
for (const [name, version, included, credits] of [['standard', 'standard_v4', 5, 100], ['business', 'business_v5', 30, 500]]) {
  const server = data.plans?.[name];
  const local = PLANS.find(plan => plan.id === name);
  const estimate = getPlanEstimates(included)[name];
  assert.ok(server && local, `${name}: missing pricing offer`);
  assert.equal(server.offer_version, version, `${name}: offer version mismatch`);
  assert.equal(server.monthly_usd, local.monthly, `${name}: monthly price mismatch`);
  assert.equal(server.included_users, included, `${name}: included mailboxes mismatch`);
  assert.equal(server.additional_mailbox_usd, 1, `${name}: additional mailbox price mismatch`);
  assert.equal(server.storage_limit_mb, estimate.storageGb * 1000, `${name}: storage mismatch`);
  assert.equal(server.additional_storage_per_mailbox_mb, 5000, `${name}: additional storage mismatch`);
  assert.equal(server.shared_monthly_credits, credits, `${name}: monthly credits mismatch`);
}
const domain = data.offer_policy?.first_year_work_domain;
assert.deepEqual(domain?.eligible_plans, ['standard', 'business', 'enterprise'], 'Domain plan eligibility mismatch');
assert.deepEqual(domain?.billing_periods, ['monthly', 'yearly'], 'Domain billing eligibility mismatch');
assert.equal(domain?.renewal_charged, true, 'Domain renewal policy mismatch');
assert.equal(domain?.enterprise_requires_approval, true, 'Enterprise domain approval policy mismatch');
const promo = data.offer_policy?.promotion;
assert.equal(promo?.percent, 20, 'Promotion mismatch');
assert.equal(promo?.billing_periods, 1, 'Promotion duration mismatch');
assert.equal(promo?.stacks_with_annual_discount, false, 'Promotion stacking mismatch');
assert.equal(promo?.stripe_promotional_seat_changes_available, true, 'Promotional seat changes are not enabled');
console.log('Production pricing catalog verified.');
