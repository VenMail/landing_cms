import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = path => readFile(new URL(`../../${path}`, import.meta.url), 'utf8');

test('product cards identify each business activity without repeated example labels', async () => {
  for (const path of ['src/components/PageSections/FeatureCard.jsx', 'src/components/PageSections/CompactFeatureCard.jsx']) {
    const component = await source(path);
    assert.match(component, /<ProductVisual\b/);
    assert.doesNotMatch(component, /src=\{image\}/);
  }
  const visual = await source('src/components/PageSections/ProductVisual.jsx');
  assert.match(visual, /<figure aria-label=\{title \|\|/);
  assert.doesNotMatch(visual, /Illustration:|Illustration ·|>Example(?: data)?</);
});

test('unverified agent extension does not claim an install listing', async () => {
  const page = await source('src/pages/venmail-agent.jsx');
  assert.doesNotMatch(page, /chrome\.google\.com\/webstore\/detail\/venmail-agent/);
  assert.doesNotMatch(page, /Install Extension/);
  assert.match(page, /Ask about access/);
});

test('mail hero uses the example Meza flow and meeting page omits old screenshot', async () => {
  assert.match(await source('src/components/PageSections/ProductHero.jsx'), /WorkflowReplay/);
  assert.doesNotMatch(await source('src/pages/product/meeting.jsx'), /src="\/meeting-room\.png"/);
});
