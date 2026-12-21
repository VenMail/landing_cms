import test from "node:test";
import assert from "node:assert/strict";
import { getArticleBySlug } from "../../src/data/content/catalog.mjs";
import { sourcesById } from "../../src/data/content/sources.mjs";

const slug = "migrate-from-google-zoho-superhuman-missive-to-venmail";

test("migrate to VenMail article is published in Email migration", () => {
  const article = getArticleBySlug(slug);
  assert.ok(article, "article is published");
  assert.equal(article.title, "How do I migrate from Google Workspace, Zoho, Superhuman or Missive to VenMail?");
  assert.equal(article.category, "Email migration");
  assert.equal(article.cluster, "Provider migration operations");
  assert.equal(article.image?.src, `/blog/${slug}/featured.png`);
  const text = JSON.stringify(article.body);
  assert.match(text, /Superhuman/);
  assert.match(text, /Missive/);
  assert.match(text, /Collaborative Inbox/);
  assert.match(text, /Frequently asked questions/);
  for (const block of article.body) {
    for (const id of block.sourceIds ?? []) assert.ok(sourcesById[id], `${id} resolves`);
  }
});
