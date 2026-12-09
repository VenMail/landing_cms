import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { homeLocale } from '../../src/components/home/homeLocale.mjs';

const readSource = path => readFile(new URL(path, import.meta.url), 'utf8');

test('the homepage follows the agreed experience-led flow', async () => {
  const homepage = await readSource('../../src/pages/index.jsx');
  const names = ['<MailAndMoreHero ', '<CustomerTrustStrip', '<TrustStrip />', '<MezaExperience ', '<MailAndMoreStory />', 'id="opportunities"', '<AgentConnectivity />', '<WorkAnywhere />', 'id="migration"', 'id="pricing"'];
  let cursor = -1;
  for (const name of names) {
    const position = homepage.indexOf(name);
    assert.ok(position > cursor, `${name} follows the preceding section`);
    cursor = position;
  }
  assert.match(homepage, /<MailFirstHeader \/>/);
  assert.match(homepage, /<MailFirstFooter \/>/);
});

test('header uses shared locale hook so language persists across pages', async () => {
  const header = await readSource('../../src/components/home/MailFirstHeader.jsx');
  assert.match(header, /useLocale/);
  assert.match(header, /<select/);
  assert.match(header, /option value="hi-IN">हिन्दी/);
  assert.match(header, /option value="pt-BR">PT-BR/);
});

test('the hero is concise and the Meza demonstration follows trust', async () => {
  const source = await readSource('../../src/components/home/MailAndMoreStory.jsx');
  const hero = source.slice(source.indexOf('export function MailAndMoreHero'), source.indexOf('export function MezaExperience'));
  const localizedHero = await readSource('../../src/components/home/LocalizedHero.jsx');
  assert.match(hero, /<LocalizedHero/);
  for (const field of ['headline', 'accent', 'description', 'plans', 'signup']) {
    assert.match(localizedHero, new RegExp(`copy\\.${field}`));
    assert.ok(homeLocale.en[field]);
  }
  assert.doesNotMatch(hero, /<WorkflowReplay/);
  const experience = source.slice(source.indexOf('export function MezaExperience'), source.indexOf('export function MailAndMoreStory'));
  assert.match(experience, /copy\.mezaHeading/);
  assert.equal(homeLocale.en.mezaHeading, 'Email, AI and your work.');
  assert.match(await readSource('../../src/pages/index.jsx'), /<MezaExperience copy=\{copy\}/);
  assert.match(experience, /<WorkflowReplay \/>/);
  assert.match(experience, /Example data/);
});

test('agent and Telegram capabilities each have one dedicated section', async () => {
  const [homepage, sections, story] = await Promise.all([
    readSource('../../src/pages/index.jsx'), readSource('../../src/components/home/HomepageSections.jsx'),
    readSource('../../src/components/home/MailAndMoreStory.jsx'),
  ]);
  assert.match(sections, /Built for people\./);
  assert.match(sections, /Ready for agents\./);
  assert.match(sections, /compatible connection, account and scoped permissions/);
  assert.match(sections, /Telegram connection required/);
  assert.equal((homepage.match(/<WorkAnywhere \/>/g) || []).length, 1);
  assert.doesNotMatch(story, /TelegramScene/);
  assert.doesNotMatch(homepage, /Prospect lookups and sending are subject to plan limits and permissions\./);
});

test('pricing teaser uses the configured plans and activation condition', async () => {
  const homepage = await readSource('../../src/pages/index.jsx');
  assert.match(homepage, /PLANS\.filter/);
  assert.match(homepage, /formatUsd\(plan\.monthly\)/);
  assert.match(homepage, /businessSignupUrl\(plan\.id\)/);
  assert.match(homepage, /href="\/pricing"/);
  assert.match(homepage, /copy\.planCondition/);
  assert.equal(homeLocale.en.planCondition, 'Account creation is free. Custom-domain activation requires a verified domain and a paid plan.');
});

test('trust proof is gated and service links remain available', async () => {
  const [data, trust, sections] = await Promise.all([
    readSource('../../src/data/customerTrust.mjs'), readSource('../../src/components/home/CustomerTrustStrip.jsx'),
    readSource('../../src/components/home/HomepageSections.jsx'),
  ]);
  assert.match(data, /count: 8000, metric: 'email_accounts', verifiedAt: '2026-11-30'/);
  assert.match(data, /metric: 'outgoing_submissions'/);
  assert.match(data, /brand\.approved === true/);
  assert.match(data, /brand\.relationship === 'customer'/);
  assert.match(trust, /if \(!verified\) return null/);
  assert.match(trust, /aria-hidden="true"/);
  assert.match(trust, /prefers-reduced-motion: reduce/);
  assert.match(trust, /Pause logos/);
  for (const text of ['Service status', 'Security & trust', 'Migration']) assert.ok(sections.includes(text));
});

test('homepage navigation and accessibility safeguards remain available', async () => {
  const [header, footer, homepage, story] = await Promise.all([
    readSource('../../src/components/home/MailFirstHeader.jsx'), readSource('../../src/components/home/MailFirstFooter.jsx'),
    readSource('../../src/pages/index.jsx'), readSource('../../src/components/home/MailAndMoreStory.jsx'),
  ]);
  assert.match(header, /aria-label="Primary"/);
  assert.match(header, /Skip to content/);
  assert.match(header, /focus-visible:outline/);
  for (const href of ['/product/mail', '/ai-inbox-agents', '/trust', '/migration', '/#pricing']) assert.ok((header + footer).includes(href), href);
  assert.doesNotMatch(homepage + story, /guaranteed inbox|99\.\d+% uptime|certified/i);
  assert.doesNotMatch(homepage + story, /what you(?:'|’)ve created|keep what you create|return to|in one place|this screen|this page|\bhere\b|use this to|you can find/i);
});
