import test from "node:test";
import assert from "node:assert/strict";
import { getArticleBySlug } from "../../src/data/content/catalog.mjs";
import { sourcesById } from "../../src/data/content/sources.mjs";

const slug = "venmail-vs-amazon-ses-zoho-campaign-sending";

test("VenMail vs SES and Zoho campaign sending article is published in Comparisons", () => {
  const article = getArticleBySlug(slug);
  assert.ok(article, "article is published");
  assert.equal(article.title, "How does VenMail compare with Amazon SES and Zoho Mail for campaign sending?");
  assert.equal(article.category, "Comparisons");
  assert.equal(article.cluster, "Provider alternatives");
  assert.equal(article.image?.src, "/blog/venmail-vs-amazon-ses-zoho-campaign-sending/featured.png");
  const text = JSON.stringify(article.body);
  assert.match(text, /Sendy/);
  assert.match(text, /dedicated IP/);
  assert.match(text, /warm-up|warms/);
  assert.match(text, /ten times the subscriber base/);
  assert.match(text, /20,000 subscribers/);
  assert.match(text, /Frequently asked questions/);
  for (const block of article.body) {
    for (const id of block.sourceIds ?? []) assert.ok(sourcesById[id], `${id} resolves`);
  }
});
