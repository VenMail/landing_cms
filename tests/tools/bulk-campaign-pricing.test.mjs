import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  BULK_300K_DISCOUNTED_MONTHLY_USD,
  BULK_300K_STANDARD_MONTHLY_USD,
  campaignMonthlyCost,
  campaignSendCap,
} from '../../src/config/pricing.mjs';

test('campaign pricing at 300,000 subscribers follows the block model', () => {
  assert.equal(campaignMonthlyCost(20000), 20);
  assert.equal(campaignMonthlyCost(40000), 30);
  assert.equal(campaignMonthlyCost(100000), 60);
  assert.equal(campaignMonthlyCost(300000), 160);
  assert.equal(campaignSendCap(300000), 3000000);
  assert.equal(BULK_300K_STANDARD_MONTHLY_USD, 160);
  assert.equal(BULK_300K_DISCOUNTED_MONTHLY_USD, 128);
});

test('bulk campaign pricing section is published on campaign and pricing pages', async () => {
  const component = await readFile(new URL('../../src/components/PageSections/BulkCampaignPricing.jsx', import.meta.url), 'utf8');
  assert.match(component, /BULK_300K_STANDARD_MONTHLY_USD/);
  assert.match(component, /BULK_CAMPAIGN_DISCOUNT_MONTHS/);
  assert.match(component, /500,000–600,000 sends\/month/);
  assert.match(component, /Any other charges/);
  const solution = await readFile(new URL('../../src/components/templates/SolutionPage.jsx', import.meta.url), 'utf8');
  assert.match(solution, /solution\.slug === "marketing" && <BulkCampaignPricing \/>/);
  const automation = await readFile(new URL('../../src/pages/product/email-automation.jsx', import.meta.url), 'utf8');
  assert.match(automation, /<BulkCampaignPricing \/>/);
  const pricing = await readFile(new URL('../../src/pages/pricing.jsx', import.meta.url), 'utf8');
  assert.match(pricing, /<BulkCampaignPricing \/>/);
});
