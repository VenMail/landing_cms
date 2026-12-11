import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getSolution } from '../../src/data/solutions.js';

const founders = getSolution('founders');

test('founder playbook page targets growth-focused founders', () => {
  assert.equal(founders.category, 'For Growth-Focused Founders');
  assert.match(founders.description, /domain prospects trust/i);
  assert.match(founders.description, /score campaigns before they land in spam/i);
});

test('founder capabilities highlight deliverability, scheduling and signing', () => {
  const titles = founders.capabilities.map(item => item.title);
  assert.deepEqual(titles, [
    'Know your domain rank',
    'DKIM, SPF & DMARC setup',
    'Spam scoring before you send',
    'Scheduling & follow-ups',
    'Sign agreements with confidence',
    'Campaigns & prospect follow-up',
  ]);
  const text = founders.capabilities.map(item => item.description).join(' ');
  assert.match(text, /domain reputation score/i);
  assert.match(text, /sending IP score/i);
  assert.match(text, /DKIM, SPF and DMARC/i);
  assert.match(text, /scores your email.*spam/i);
  assert.match(text, /cryptographic trace/i);
});

test('founder playbook steps are actionable and cover signing trace', () => {
  assert.equal(founders.playbook.steps.length, 5);
  const text = founders.playbook.steps.map(step => `${step.title} ${step.text}`).join(' ');
  assert.match(text, /domain reputation score/i);
  assert.match(text, /sending IP score/i);
  assert.match(text, /spam/i);
  assert.match(text, /scheduling/i);
  assert.match(text, /follow-up/i);
  assert.match(text, /cryptographic trace/i);
  for (const step of founders.playbook.steps) assert.ok(step.href && step.action, step.title);
});

test('solution template renders an optional playbook section', async () => {
  const template = await readFile(new URL('../../src/components/templates/SolutionPage.jsx', import.meta.url), 'utf8');
  assert.match(template, /solution\.playbook/);
  assert.match(template, /playbook\.steps\.map/);
  assert.match(template, /solution\.capabilitiesTitle/);
});
