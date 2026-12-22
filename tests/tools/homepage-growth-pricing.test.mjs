import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getPlanEstimates } from '../../src/config/pricing.mjs';
import { homeLocale } from '../../src/components/home/homeLocale.mjs';

test('Business pricing examples at 50, 100 and 200 mailboxes follow the $20 plus discounted additional rule', () => {
  assert.deepEqual(getPlanEstimates(50).business, { amount: 40, storageGb: 300 });
  assert.deepEqual(getPlanEstimates(100).business, { amount: 88, storageGb: 550 });
  assert.deepEqual(getPlanEstimates(200).business, { amount: 169, storageGb: 1050 });
  assert.deepEqual(getPlanEstimates(30).business, { amount: 20, storageGb: 200 });
  assert.equal(getPlanEstimates(31).business.amount, 21);
  assert.ok(getPlanEstimates(200).business.amount < getPlanEstimates(199).business.amount + 1);
});

test('homepage pricing section shows worked examples past 30 mailboxes in every locale', async () => {
  const page = await readFile(new URL('../../src/pages/index.jsx', import.meta.url), 'utf8');
  assert.match(page, /getPlanEstimates/);
  assert.match(page, /\[50, 100\]/);
  assert.match(page, /growthMoreHeading/);
  assert.match(page, /growthTalk/);
  assert.match(page, /copy\.growthHeading/);
  assert.match(page, /copy\.growthFormula/);
  for (const key of Object.keys(homeLocale)) {
    assert.ok(homeLocale[key].growthHeading, `${key}.growthHeading`);
    assert.ok(homeLocale[key].growthFormula, `${key}.growthFormula`);
    assert.ok(homeLocale[key].growthEnterprise, `${key}.growthEnterprise`);
    assert.ok(homeLocale[key].growthMoreHeading, `${key}.growthMoreHeading`);
    assert.ok(homeLocale[key].growthTalk, `${key}.growthTalk`);
  }
  assert.match(homeLocale.en.growthFormula, /dropping 10% for every block of 50 additional mailboxes/);
  assert.match(homeLocale.en.growthFormula, /\$40\/month at 50 mailboxes, \$88 at 100/);
  assert.equal(homeLocale.en.growthMoreHeading, 'Need more than 100 mailboxes?');
});
