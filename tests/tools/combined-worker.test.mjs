import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequestHandler } from '../../apps/emdash/src/routing.mjs';

const recorded = [];
const handle = createRequestHandler({
  landing: async (request) => { recorded.push('landing'); return new Response(new URL(request.url).pathname); },
  cms: async () => { recorded.push('cms'); return new Response('cms'); },
  isLegacyGuide: (slug) => slug === 'existing-guide',
});
const request = (url, method = 'GET') => new Request('https://' + url, { method });

test('marketing and legacy articles stay with the static landing handler', async () => {
  for (const path of ['/pricing', '/__market', '/blog/existing-guide', '/blog/existing-guide.html']) {
    await handle(request('venmail.io' + path));
    assert.equal(recorded.pop(), 'landing');
  }
});

test('new blog pages, discovery, and admin writes go to EmDash', async () => {
  for (const path of ['/blog', '/blog/page/2', '/blog/topic/email', '/blog/new-post', '/sitemap.xml', '/rss.xml', '/blog/llms.txt']) {
    assert.equal(await (await handle(request('venmail.io' + path))).text(), 'cms');
    assert.equal(recorded.pop(), 'cms');
  }
  await handle(request('venmail.io/_emdash/api/content/posts', 'POST'));
  assert.equal(recorded.pop(), 'cms');
});

test('dynamic aliases redirect to the public canonical path and keep attribution', async () => {
  const response = await handle(request('www.venmail.io/blog//new-post.html/?ref=feed'));
  assert.equal(response.status, 301);
  assert.equal(response.headers.get('location'), 'https://venmail.io/blog/new-post?ref=feed');
});
