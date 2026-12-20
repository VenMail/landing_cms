import test from "node:test";
import assert from "node:assert/strict";
import { getArticleBySlug } from "../../src/data/content/catalog.mjs";
import { sourcesById } from "../../src/data/content/sources.mjs";

const expected = [
  ["fastmail-with-missive-spark-google-workspace-alternative", "How does pairing Fastmail with Missive or Spark Mail work as a complete Google Workspace alternative?", /Missive/],
  ["google-workspace-mail-merge-collaborative-inbox-tiers", "Which Google Workspace pricing tiers include Gmail Mail Merge and Google Groups Collaborative Inbox?", /Business Starter/],
  ["best-email-hosts-for-ai-email-clients", "What are the best business email hosting providers to pair with standalone AI email clients?", /Superhuman/],
  ["fastmail-vs-google-workspace-shared-inbox-campaigns", "Is Fastmail or Google Workspace better for a team that needs a shared inbox and campaigns to customers?", /Collaborative Inbox/],
];

test("Fastmail, AI client and Workspace tier articles are published in Comparisons", () => {
  for (const [slug, title, needle] of expected) {
    const article = getArticleBySlug(slug);
    assert.ok(article, `${slug} is published`);
    assert.equal(article.title, title);
    assert.equal(article.category, "Comparisons");
    assert.equal(article.cluster, "Provider alternatives");
    assert.equal(article.image?.src, `/blog/${slug}/featured.png`);
    assert.match(JSON.stringify(article.body), needle);
    assert.match(JSON.stringify(article.body), /Frequently asked questions/);
    for (const block of article.body) {
      for (const id of block.sourceIds ?? []) assert.ok(sourcesById[id], `${slug}: ${id} resolves`);
    }
  }
});
