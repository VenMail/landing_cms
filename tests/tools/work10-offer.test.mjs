import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { work10SignupUrl, shouldShowWork10Offer, mobileExitDestination } from '../../src/config/work10Offer.mjs';

test('WORK10 requires explicit enablement and has a session limit', () => {
  assert.equal(shouldShowWork10Offer(undefined, false), false);
  assert.equal(shouldShowWork10Offer('false', false), false);
  assert.equal(shouldShowWork10Offer('true', true), false);
  assert.equal(shouldShowWork10Offer('true', false), true);
});

test('exit offer carries the Standard DISRUPTIVE offer', () => {
  const url = new URL(work10SignupUrl());
  assert.equal(url.origin, 'https://m.venmail.io');
  assert.equal(url.pathname, '/get-started');
  assert.equal(url.searchParams.get('promo'), 'DISRUPTIVE');
  assert.equal(url.searchParams.get('plan'), 'standard');
  assert.equal(url.searchParams.get('billing'), 'monthly');
});

test('alias disclosure includes the organization settings condition', async () => {
  const offer = await readFile(new URL('../../src/components/PricingExitOffer.jsx', import.meta.url), 'utf8');
  assert.match(offer, /Unlimited email aliases, subject to organization settings\./);
});


test('mobile exit ignores signup, same-page hashes, and modified or nonstandard navigation', () => {
  const current = 'https://www.venmail.io/pricing';
  const click = { button: 0, defaultPrevented: false, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false };
  assert.equal(mobileExitDestination(click, { href: 'https://www.venmail.io/about-us', target: '', download: false }, current), 'https://www.venmail.io/about-us');
  assert.equal(mobileExitDestination(click, { href: 'https://m.venmail.io/get-started?promo=WORK10', target: '', download: false }, current), null);
  assert.equal(mobileExitDestination(click, { href: 'https://www.venmail.io/pricing#plans', target: '', download: false }, current), null);
  assert.equal(mobileExitDestination({ ...click, ctrlKey: true }, { href: 'https://www.venmail.io/about-us', target: '', download: false }, current), null);
  assert.equal(mobileExitDestination(click, { href: 'https://www.venmail.io/about-us', target: '_blank', download: false }, current), null);
  assert.equal(mobileExitDestination(click, { href: 'https://www.venmail.io/about-us', target: '', download: true }, current), null);
});
