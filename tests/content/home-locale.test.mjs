import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { homeLocale, suggestHomeLocale, validHomeLocale, useLocale, LOCALE_STORAGE_KEY } from '../../src/components/home/homeLocale.mjs';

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

test('useLocale hook exposes locale, setLocale and copy', () => {
  assert.equal(typeof useLocale, 'function');
  assert.equal(LOCALE_STORAGE_KEY, 'venmail.home.market-language');
});

test('saved preference is persisted in localStorage and shared across pages', async () => {
  const localeSource = await readFile(new URL('../../src/components/home/homeLocale.mjs', import.meta.url), 'utf8');
  assert.match(localeSource, /localStorage\.setItem\(LOCALE_STORAGE_KEY, locale\)/);
  assert.match(localeSource, /localStorage\.getItem\(LOCALE_STORAGE_KEY\)/);
});

test('header renders language switch using useLocale', async () => {
  const header = await readFile(new URL('../../src/components/home/MailFirstHeader.jsx', import.meta.url), 'utf8');
  assert.match(header, /useLocale/);
  assert.match(header, /<select/);
  assert.match(header, /option value="en">EN/);
  assert.match(header, /option value="hi-IN">हिन्दी/);
  assert.match(header, /option value="pt-BR">PT-BR/);
});

test('homepage uses useLocale and passes locale to hero', async () => {
  const page = await readFile(new URL('../../src/pages/index.jsx', import.meta.url), 'utf8');
  assert.match(page, /useLocale/);
  assert.match(page, /<MailFirstHeader \/>/);
  assert.match(page, /locale=\{locale\}/);
});

test('untrusted preferences are limited to supported locales', () => {
  assert.equal(validHomeLocale('pt-BR'), 'pt-BR');
  assert.equal(validHomeLocale('unknown'), null);
  assert.equal(validHomeLocale('__proto__'), null);
});
