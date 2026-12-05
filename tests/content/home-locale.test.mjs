import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { homeLocale, suggestHomeLocale, validHomeLocale } from '../../src/components/home/homeLocale.mjs';

test('market choices include English, Hindi and Brazilian Portuguese with localized actions', () => {
  for (const key of ['en', 'en-IN', 'hi-IN', 'pt-BR']) {
    assert.ok(homeLocale[key]?.headline);
    assert.ok(homeLocale[key]?.description);
    assert.ok(homeLocale[key]?.demo);
    assert.ok(homeLocale[key]?.plans);
    for (const field of ['pricingNote', 'trustHeading', 'migrationTitle', 'migrationBody', 'deliveryTitle', 'deliveryBody', 'storageTitle', 'storageBody', 'supportTitle', 'supportBody']) assert.ok(homeLocale[key]?.[field], `${key}.${field}`);
  }
  assert.notEqual(homeLocale['pt-BR'].demo, homeLocale.en.demo);
  assert.notEqual(homeLocale['hi-IN'].demo, homeLocale.en.demo);
});

test('browser language maps supported regional preferences', () => {
  assert.equal(suggestHomeLocale(['pt-BR', 'en-US']), 'pt-BR');
  assert.equal(suggestHomeLocale(['hi-IN', 'en-US']), 'hi-IN');
  assert.equal(suggestHomeLocale(['en-IN', 'en']), 'en-IN');
  assert.equal(suggestHomeLocale(['pt-PT', 'en-US']), null);
  assert.equal(suggestHomeLocale(['en-US', 'pt-BR']), null);
  assert.equal(suggestHomeLocale([]), null);
});

test('saved preference takes precedence over browser language and the selector lives in the header', async () => {
  const page = await readFile(new URL('../../src/pages/index.jsx', import.meta.url), 'utf8');
  const header = await readFile(new URL('../../src/components/home/MailFirstHeader.jsx', import.meta.url), 'utf8');
  assert.match(page, /saved \|\| suggestHomeLocale\(Array\.from\(navigator\.languages \|\| \[navigator\.language\]\)\) \|\| 'en'/);
  assert.match(page, /localStorage\.setItem\('venmail\.home\.market-language', selected\)/);
  assert.match(page, /<MailFirstHeader languageControl=\{languageControl\}/);
  assert.match(header, /\{languageControl\}/);
});

test('untrusted preferences are limited to supported locales', () => {
  assert.equal(validHomeLocale('pt-BR'), 'pt-BR');
  assert.equal(validHomeLocale('unknown'), null);
  assert.equal(validHomeLocale('__proto__'), null);
});
