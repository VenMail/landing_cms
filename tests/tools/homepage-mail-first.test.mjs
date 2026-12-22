import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { homeLocale } from '../../src/components/home/homeLocale.mjs';
import { BUSINESS_INCLUDED_ACCOUNTS, BUSINESS_MONTHLY_USD } from '../../src/config/pricing.mjs';
import pricingGuide from '../../src/data/content/articles/business-email-pricing-guide.mjs';

const readSource = path => readFile(new URL(path, import.meta.url), 'utf8');

test('the homepage follows the agreed experience-led flow', async () => {
  const homepage = await readSource('../../src/pages/index.jsx');
  const names = ['<MailAndMoreHero ', '<CustomerTrustStrip', '<TrustStrip />', '<SuiteGlance />', 'id="pricing"', '<MezaExperience ', 'id="team-inbox"', '<MailAndMoreStory />', '<StartupComparison />', 'id="opportunities"', '<AgentConnectivity />', '<WorkAnywhere />'];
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
  assert.doesNotMatch(experience, /Example data/);
  assert.doesNotMatch(experience, /data-classic-inbox-showcase/);
});

test('hero uses Mail and more headline with humans and AI agents subline', async () => {
  assert.equal(homeLocale.en.headline, 'Mail and more.');
  assert.equal(homeLocale.en.accent, 'Work better.');
  assert.equal(homeLocale.en.description, 'Business email for humans and AI agents — you@yourteam.com, from first message to follow-up.');
  assert.equal(homeLocale['en-IN'].headline, homeLocale.en.headline);
  assert.equal(homeLocale['en-IN'].description, homeLocale.en.description);
  for (const key of ['hi-IN', 'pt-BR']) {
    assert.notEqual(homeLocale[key].headline, homeLocale.en.headline, `${key}.headline is localized`);
    assert.match(homeLocale[key].description, /you@yourteam\.com/, `${key}.description keeps the example address`);
  }
  const localizedHero = await readSource('../../src/components/home/LocalizedHero.jsx');
  assert.match(localizedHero, /you@yourteam\.com/);
  assert.match(localizedHero, /font-semibold/);
});

test('free email offer lives in the idle banner with a copyable agent prompt, not the hero', async () => {
  assert.equal(homeLocale.en.personalSignup, 'Get a free email for your agent @venia.cloud (offer ends Jan 12, 2027)');
  assert.equal(homeLocale['en-IN'].personalSignup, homeLocale.en.personalSignup);
  assert.match(homeLocale['hi-IN'].personalSignup, /@venia\.cloud/);
  assert.match(homeLocale['pt-BR'].personalSignup, /agente/);
  for (const key of ['en', 'en-IN', 'hi-IN', 'pt-BR']) {
    assert.ok(homeLocale[key]?.copyAgentPrompt, `${key}.copyAgentPrompt`);
    assert.ok(homeLocale[key]?.agentPromptCopied, `${key}.agentPromptCopied`);
  }
  const localizedHero = await readSource('../../src/components/home/LocalizedHero.jsx');
  assert.doesNotMatch(localizedHero, /personalSignup/);
  assert.doesNotMatch(localizedHero, /copyAgentPrompt/);
  const promptModule = await readSource('../../src/components/home/agentPrompt.mjs');
  assert.match(promptModule, /navigator\.clipboard\.writeText/);
  assert.match(promptModule, /llms\.txt/);
  assert.match(promptModule, /six-digit code/);
  const banner = await readSource('../../src/components/home/IdleOfferBanner.jsx');
  assert.match(banner, /from '\.\/agentPrompt\.mjs'/);
  assert.match(banner, /<Copy/);
  assert.match(banner, /aria-label=\{promptCopied \? copiedLabel : copyLabel\}/);
});

test('free email offer appears as an idle-triggered dismissible top banner', async () => {
  assert.equal(homeLocale.en.dismissOffer, 'Dismiss offer');
  assert.ok(homeLocale['hi-IN'].dismissOffer);
  assert.ok(homeLocale['pt-BR'].dismissOffer);
  const banner = await readSource('../../src/components/home/IdleOfferBanner.jsx');
  assert.match(banner, /12000/);
  assert.match(banner, /pointermove/);
  assert.match(banner, /keydown/);
  assert.match(banner, /sessionStorage/);
  assert.match(banner, /aria-label=\{dismissLabel\}/);
  assert.match(banner, /prefers-reduced-motion/);
  const homepage = await readSource('../../src/pages/index.jsx');
  assert.match(homepage, /<IdleOfferBanner/);
  assert.match(homepage, /signupUrl\('assistant'\)/);
});

test('hero names growth-focused founders with verified proof tied to pricing config', async () => {
  assert.equal(homeLocale.en.audienceLabel, 'For growth-focused founders');
  assert.equal(homeLocale['en-IN'].audienceLabel, homeLocale.en.audienceLabel);
  assert.notEqual(homeLocale['hi-IN'].audienceLabel, homeLocale.en.audienceLabel);
  assert.notEqual(homeLocale['pt-BR'].audienceLabel, homeLocale.en.audienceLabel);
  assert.ok(homeLocale.en.heroProof.includes('8,000+ email accounts'));
  assert.ok(homeLocale.en.heroProof.includes(`$${BUSINESS_MONTHLY_USD}`));
  assert.ok(homeLocale.en.heroProof.includes(`${BUSINESS_INCLUDED_ACCOUNTS}`));
  const localizedHero = await readSource('../../src/components/home/LocalizedHero.jsx');
  assert.match(localizedHero, /copy\.audienceLabel/);
  assert.match(localizedHero, /copy\.heroProof/);
});

test('homepage names competitors in comparison and enterprise section is off homepage', async () => {
  const sections = await readSource('../../src/components/home/HomepageSections.jsx');
  assert.match(sections, /export function SuiteGlance/);
  assert.match(sections, /One workspace\. Every outcome\./);
  assert.match(sections, /Send & be seen/);
  assert.match(sections, /Win customers/);
  assert.match(sections, /Meet & sign/);
  assert.doesNotMatch(sections, /Run the week/);
  assert.match(sections, /Google Workspace/);
  assert.match(sections, /Microsoft 365/);
  assert.match(sections, /Zoho Mail/);
  assert.match(sections, /What is Venmail best for\?/);
  assert.doesNotMatch(sections, /Included \(setup may apply\)/);
  assert.match(sections, /\$1 per mailbox or less/);
  assert.doesNotMatch(sections, /verify current plans on official provider pages/);
  assert.match(sections, /Connect Telegram to read and draft/);
  assert.doesNotMatch(sections, /Telegram connection required\./);
  const homepage = await readSource('../../src/pages/index.jsx');
  assert.doesNotMatch(homepage, /EnterpriseAndPartners/);
  assert.doesNotMatch(homepage, /<ProductOverview|<FoundersSection|id="migration"/);
  assert.doesNotMatch(homepage, /Shared inbox access may be limited/);
});

test('LLM surfaces carry the founder positioning consistently', async () => {
  const llms = await readSource('../../public/llms.txt');
  assert.match(llms, /growth office suite for growth-focused founders/i);
  assert.match(llms, /\$20\/month for up to 30 mailboxes/);
  assert.match(llms, /8,000\+ email accounts/);
  assert.match(llms, /Assistant Mail signup/);
  const seo = await readSource('../../src/components/SeoDefaults.jsx');
  assert.match(seo, /Email & Growth Office Suite for Growth-Focused Founders/);
  assert.match(seo, /growth office suite for growth-focused founders/i);
  assert.match(seo, /featureList/);
  assert.match(seo, /"@type": "Offer"/);
});

test('pricing guide Venmail row matches flat Business pricing', () => {
  const table = pricingGuide.find(item => item.type === 'table');
  const row = table.rows.find(item => item[0] === 'Venmail Business');
  assert.deepEqual(row, ['Venmail Business', '$240/year', '$240/year', '$240/year']);
  const callout = pricingGuide.find(item => item.type === 'callout');
  assert.match(callout.text, /flat team price/);
  assert.doesNotMatch(callout.text, /costs more than the cheapest/);
});

test('agent and Telegram capabilities each have one dedicated section', async () => {
  const [homepage, sections, story] = await Promise.all([
    readSource('../../src/pages/index.jsx'), readSource('../../src/components/home/HomepageSections.jsx'),
    readSource('../../src/components/home/MailAndMoreStory.jsx'),
  ]);
  assert.match(sections, /Built for people\./);
  assert.match(sections, /Ready for agents\./);
  assert.match(sections, /You choose exactly what each agent can access/);
  assert.match(sections, /Connect Telegram to read and draft/);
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
  assert.match(homepage, /copy\.pricingSubheading/);
  assert.equal(homeLocale.en.pricingSubheading, 'Plans start at $1 per mailbox — $5/month for 5 mailboxes, $20/month for 30, then $1/month for each extra, less 10% per block of 50 additional mailboxes.');
  assert.ok(homeLocale['hi-IN'].pricingSubheading);
  assert.ok(homeLocale['pt-BR'].pricingSubheading);
  assert.equal(homeLocale.en.mailboxesIncluded, 'mailboxes included');
  assert.match(homepage, /copy\.mailboxesIncluded/);
  assert.doesNotMatch(homepage, /copy\.upTo/);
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
