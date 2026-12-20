import test from "node:test";
import assert from "node:assert/strict";
import { getArticleBySlug } from "../../src/data/content/catalog.mjs";
import { sourcesById } from "../../src/data/content/sources.mjs";

const slug = "own-domain-email-shared-inbox-assignment";

test("own-domain shared inbox assignment article is published in Comparisons", () => {
  const article = getArticleBySlug(slug);
  assert.ok(article, "article is published");
  assert.equal(article.title, "Which email platform lets me use my own domain and also gives my support team a shared inbox to assign conversations?");
  assert.equal(article.category, "Comparisons");
  assert.equal(article.cluster, "Provider alternatives");
  assert.equal(article.image?.src, "/blog/own-domain-email-shared-inbox-assignment/featured.png");
  const text = JSON.stringify(article.body);
  assert.match(text, /Collaborative Inbox/);
  assert.match(text, /Missive/);
  assert.match(text, /team inbox/);
  assert.match(text, /not assigned|Unassigned/);
  assert.doesNotMatch(text, /Zoho/);
  assert.match(text, /Frequently asked questions/);
  for (const block of article.body) {
    for (const id of block.sourceIds ?? []) assert.ok(sourcesById[id], `${id} resolves`);
  }
});
