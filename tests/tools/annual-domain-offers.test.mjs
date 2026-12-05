import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PLANS, getOffer } from '../../src/config/pricing.mjs';

const pricingCopy = async () => (await Promise.all([
  readFile(new URL('../../src/config/pricing.mjs', import.meta.url), 'utf8'),
  readFile(new URL('../../src/components/PageSections/PricingPlans.jsx', import.meta.url), 'utf8'),
  readFile(new URL('../../src/pages/pricing.jsx', import.meta.url), 'utf8'),
])).join('\n');

test('plans disclose one free .work registration for the first year and renewal fees', async () => {
  for (const id of ['standard', 'business']) {
    const plan = PLANS.find(item => item.id === id);
    assert.ok(plan, `${id} is missing`);
    const features = plan.features.join(' ');
    assert.match(features, /(?:one|1).*\.work.*(?:first year|year one)/i, id);
    assert.match(features, /renew(?:al|s|ed).*?(?:paid|price|charge|fee|cost)/i, id);
  }
});

test('pricing copy excludes the retired discount promotion and unverified parking claims', async () => {
  const copy = await pricingCopy();
  assert.doesNotMatch(copy, /DISRUPTIVE/);
  assert.doesNotMatch(copy, /domain parking included/i);
  assert.equal(getOffer('standard', 'monthly').amount, 5);
});
