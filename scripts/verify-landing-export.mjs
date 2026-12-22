import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { getPublishedArticles } from '../src/data/content/catalog.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const exportRoot = path.join(repositoryRoot, 'out');
const legacyPageRoutes = fs.readFileSync(path.join(repositoryRoot, 'tests', 'fixtures', 'legacy-page-routes-2ce872d.txt'), 'utf8')
  .trim()
  .split(/\r?\n/);
const legacyArticleRoutes = fs.readFileSync(path.join(repositoryRoot, 'tests', 'fixtures', 'legacy-article-routes-2ce872d.txt'), 'utf8')
  .trim()
  .split(/\r?\n/);
const articleRoutes = getPublishedArticles().map((article) => new URL(article.canonicalUrl).pathname);
const preservedRoutes = [...new Set([...legacyPageRoutes, ...legacyArticleRoutes, ...articleRoutes])];
const alternateHomepageRoutes = new Set(['/cinematic', '/index-cinematic']);

const workerSource = fs.readFileSync(path.join(repositoryRoot, 'worker.js'), 'utf8');
const { default: worker } = await import(`data:text/javascript;base64,${Buffer.from(workerSource).toString('base64')}`);
const exportEnv = {
  BUCKET: {
    async get(key) {
      const target = path.resolve(exportRoot, key);
      assert.ok(target.startsWith(`${exportRoot}${path.sep}`), `export key stays inside out/: ${key}`);
      try {
        return { body: fs.readFileSync(target) };
      } catch (error) {
        if (error.code === 'ENOENT') return null;
        throw error;
      }
    },
  },
};
const exportedRequest = (url, method = 'GET') => worker.fetch(new Request(url, { method }), exportEnv);

for (const route of ['', 'pricing', 'resources/privacy-policy', 'resources/ai-principles', 'security-whitepaper']) {
  const html = fs.readFileSync(`out/${route || 'index'}.html`, 'utf8');
  const head = html.split('</head>')[0];
  assert.equal((head.match(/<title\b[^>]*>/g) || []).length, 1, `${route}: one title`);
  assert.match(head, /<title\b[^>]*>[^<]+<\/title>/, `${route}: nonempty title`);
  const canonical = head.match(/<link\b[^>]*rel="canonical"[^>]*>/g) || [];
  assert.equal(canonical.length, 1, `${route}: one canonical`);
  assert.ok(canonical[0].includes(`href="https://venmail.io${route ? '/' + route : ''}"`), `${route}: apex canonical`);
  assert.equal((head.match(/<meta\b[^>]*name="description"[^>]*>/g) || []).length, 1, `${route}: one description`);
}
const pricing = fs.readFileSync('out/pricing.html', 'utf8');
const homepage = fs.readFileSync('out/index.html', 'utf8');
for (const text of [
  'Mail and more.',
  'Work better.',
  'Business email for humans and AI agents —',
  'you@yourteam.com',
  'from first message to follow-up.',
  'Email, AI and your work.',
  'Sign documents and meet for up to two hours.',
  'Form payments need payment setup.',
  'Get your newsletter out.',
  'Built for people.',
  'Ready for agents.',
  '$1 per mailbox or less',
  'You choose exactly what each agent can access.',
  'Take your inbox anywhere.',
  'Connect Telegram to read and draft there too, or use the mobile apps on the go.',
  'More possibilities. Less cost.',
  'Plans start at $1 per mailbox',
  'Growing past 30 mailboxes?',
  'Need more than 100 mailboxes?',
  '$10/month per extra 20,000',
  'mailboxes included',
  'Account creation is free. Custom-domain activation requires a verified domain and a paid plan.',
  '/professional-address-art.webp',
]) assert.ok(homepage.includes(text), `homepage: ${text}`);
for (const plan of ['standard', 'business']) assert.ok(homepage.includes(`type=business&amp;plan=${plan}`), `homepage: ${plan} signup intent rendered`);
assert.ok(homepage.includes('/enterprise'), 'homepage: enterprise linked');
for (const route of ['/ai-inbox-agents', '/product/meeting', 'https://venia.cloud']) {
  assert.ok(homepage.includes(route), `homepage: ${route} linked`);
}
assert.ok(homepage.includes('Powering 8,000+ email accounts'), 'homepage: verified account metric rendered');
assert.ok(!/Trusted by 8,000\+ users/i.test(homepage), 'homepage: verified accounts are not described as unique users');
assert.ok(!/Customer inquiry|Server accepted|simulated only|Policy missing|No email (?:will be|was) sent|Example data|Sample support inbox|Example only\. No request|@[\w.-]+\.example\b|Synthetic example|demonstration values/i.test(homepage), 'homepage: simulated product and delivery states and demo narration absent');
for (const plan of ['standard', 'business']) {
  assert.ok(pricing.includes(`type=business&amp;plan=${plan}`), `${plan}: signup intent rendered`);
}
assert.ok(pricing.includes('/request-quote'), 'enterprise quote request rendered');
assert.ok(!pricing.includes('plan=enterprise'), 'enterprise remains quote-only');
assert.ok(pricing.includes('type=personal'), 'personal mailbox remains separate');
assert.ok(pricing.includes('Up to 30 mailboxes'), 'Business mailbox allowance rendered');
assert.ok(pricing.includes('$160.00'), 'bulk campaign standard price rendered');
assert.ok(pricing.includes('$80.00'), 'bulk campaign discounted price rendered');
assert.ok(pricing.includes('500 shared monthly credits'), 'Business monthly email allowance rendered');
assert.ok(!/unlimited email accounts/i.test(pricing), 'pricing does not claim unlimited email accounts');
assert.ok(!pricing.includes('AI Rewrite'), 'retired rewrite offer absent');
for (const route of ['security-whitepaper', 'resources/privacy-policy', 'resources/dpa']) {
  const html = fs.readFileSync(`out/${route}.html`, 'utf8');
  assert.ok(html.includes('same shared storage infrastructure'), `${route}: shared hosting is disclosed`);
  assert.match(html, /future region preference/i, `${route}: regional preference is not a residency claim`);
}
assert.ok(fs.readFileSync('out/resources/privacy-policy.html', 'utf8').includes('Groq'), 'AI processor disclosed');
const legal = fs.readFileSync('out/solutions/legal.html', 'utf8');
assert.ok(legal.includes('Managed plans use shared storage'), 'industry storage copy distinguishes managed plans');
assert.ok(!legal.includes('never on shared infrastructure'), 'industry pages do not promise dedicated infrastructure for every plan');

const exportedHtml = new Map();
for (const route of preservedRoutes) {
  const url = `https://venmail.io${route}`;
  const response = await exportedRequest(url);
  assert.equal(response.status, 200, `${route}: preserved route returns 200`);
  const body = await response.text();
  assert.ok(body.length > 0, `${route}: preserved route has a body`);
  exportedHtml.set(route, body);

  if (route === '/') {
    const alias = await exportedRequest('https://venmail.io/index.html?legacy=1');
    assert.equal(alias.status, 301, '/index.html: permanent canonical redirect');
    assert.equal(alias.headers.get('location'), 'https://venmail.io/?legacy=1', '/index.html: query retained');
  } else {
    for (const aliasPath of [`${route}/`, `${route}.html`]) {
      const alias = await exportedRequest(`https://venmail.io${aliasPath}?legacy=1`);
      assert.equal(alias.status, 301, `${aliasPath}: permanent canonical redirect`);
      assert.equal(alias.headers.get('location'), `${url}?legacy=1`, `${aliasPath}: query retained`);
    }
  }
}

for (const aliasPath of ['/careers', '/careers/', '/careers.html']) {
  const response = await exportedRequest(`https://www.venmail.io${aliasPath}?legacy=1`);
  assert.equal(response.status, 301, `${aliasPath}: verified moved route redirects permanently`);
  assert.equal(response.headers.get('location'), 'https://venmail.io/career?legacy=1', `${aliasPath}: redirects directly to canonical route`);
}

const sitemap = fs.readFileSync(path.join(exportRoot, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>(https:\/\/venmail\.io[^<]*)<\/loc>/g)].map((match) => match[1]);
const sitemapPaths = new Set(sitemapUrls.map((url) => new URL(url).pathname));
for (const route of preservedRoutes) {
  if (!alternateHomepageRoutes.has(route)) assert.ok(sitemapPaths.has(route), `${route}: preserved route remains in sitemap`);
}
for (const url of sitemapUrls) {
  const response = await exportedRequest(url, 'HEAD');
  assert.equal(response.status, 200, `${url}: sitemap URL resolves in the export`);
}

for (const [sourceRoute, html] of exportedHtml) {
  for (const match of html.matchAll(/<img\b[^>]*\ssrc=(["'])(.*?)\1/g)) {
    const src = match[2].replaceAll('&amp;', '&');
    let target;
    try {
      target = new URL(src, `https://venmail.io${sourceRoute}`);
    } catch {
      continue;
    }
    if (target.hostname !== 'venmail.io' || !['http:', 'https:'].includes(target.protocol)) continue;
    const response = await exportedRequest(target.href, 'HEAD');
    assert.equal(response.status, 200, `${sourceRoute}: image ${target.pathname} exists in the export`);
  }

  for (const match of html.matchAll(/\shref=(["'])(.*?)\1/g)) {
    const href = match[2].replaceAll('&amp;', '&');
    if (!href || href.startsWith('#')) continue;
    let target;
    try {
      target = new URL(href, `https://venmail.io${sourceRoute}`);
    } catch {
      continue;
    }
    if (target.hostname !== 'venmail.io' || !['http:', 'https:'].includes(target.protocol)) continue;
    const response = await exportedRequest(target.href, 'HEAD');
    assert.ok(response.status < 400, `${sourceRoute}: internal link ${href} resolves`);
    if (response.status >= 300) {
      const redirected = await exportedRequest(response.headers.get('location'), 'HEAD');
      assert.equal(redirected.status, 200, `${sourceRoute}: internal link ${href} resolves after one redirect`);
    }
  }
}

console.log(`Exported metadata, offers, and ${preservedRoutes.length} preserved routes verified.`);
