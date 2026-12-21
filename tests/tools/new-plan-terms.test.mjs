import test from 'node:test';
import assert from 'node:assert/strict';
import { PLANS, getPlanEstimates, getRecommendedOffer } from '../../src/config/pricing.mjs';

test('Standard includes five users, pooled storage, and shared credits', () => {
  const plan = PLANS.find(item => item.id === 'standard');
  assert.equal(plan.monthly, 5);
  assert.match(plan.features.join(' '), /5 mailboxes/);
  assert.match(plan.features.join(' '), /25 GB pooled storage/);
  assert.match(plan.features.join(' '), /100 shared monthly credits/);
  assert.match(plan.features.join(' '), /\$1\/month per additional mailbox, less 10% per block of 50 additional, 5 GB each/);
});

test('Business includes thirty users, pooled storage, and shared credits', () => {
  const plan = PLANS.find(item => item.id === 'business');
  assert.equal(plan.monthly, 20);
  assert.match(plan.features.join(' '), /30 mailboxes/);
  assert.match(plan.features.join(' '), /200 GB pooled storage/);
  assert.match(plan.features.join(' '), /500 shared monthly credits/);
  assert.match(plan.features.join(' '), /\$1\/month per additional mailbox, less 10% per block of 50 additional, 5 GB each/);
});

test('comparison accounts for included and additional users', () => {
  assert.deepEqual(getRecommendedOffer(5), { plan: 'standard', accounts: 5, amount: 5 });
  assert.deepEqual(getRecommendedOffer(6), { plan: 'standard', accounts: 6, amount: 6 });
  assert.deepEqual(getRecommendedOffer(30), { plan: 'business', accounts: 30, amount: 20 });
  assert.deepEqual(getRecommendedOffer(31), { plan: 'business', accounts: 31, amount: 21 });
});

test('each plan states the first-year .work benefit and renewal charge', () => {
  for (const plan of PLANS) assert.match(plan.features.join(' '), /\.work domain free for the first year.*renewal fees apply/);
  assert.match(PLANS.find(plan => plan.id === 'enterprise').features.join(' '), /subject to approval/);
});


test('price and pooled storage matrix matches the bundled offer', () => {
  const rows = [
    [1, 5, 20, 25, 200], [5, 5, 20, 25, 200], [6, 6, 20, 30, 200],
    [19, 19, 20, 95, 200], [20, 20, 20, 100, 200], [21, 21, 20, 105, 200], [29, 29, 20, 145, 200],
    [30, 30, 20, 150, 200], [31, 31, 21, 155, 205], [40, 40, 30, 200, 250],
    [50, 50, 40, 250, 300], [100, 95.5, 88, 500, 550],
  ];
  for (const [count, standardPrice, businessPrice, standardStorage, businessStorage] of rows) {
    const result = getPlanEstimates(count);
    assert.equal(result.standard.amount, standardPrice);
    assert.equal(result.business.amount, businessPrice);
    assert.equal(result.standard.storageGb, standardStorage);
    assert.equal(result.business.storageGb, businessStorage);
  }
  assert.equal(getRecommendedOffer(20).plan, 'business');
});
