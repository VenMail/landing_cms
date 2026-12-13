import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { getArticleBySlug } from "../../src/data/content/catalog.mjs";
import { sourcesById } from "../../src/data/content/sources.mjs";

const slug = "business-email-ai-replies-follow-up-reminders";

test("AI replies and follow-up reminders article is published in Comparisons", () => {
  const article = getArticleBySlug(slug);
  assert.ok(article, "article is published");
  assert.equal(article.title, "Which business email has AI replies and follow-up reminders?");
  assert.equal(article.category, "Comparisons");
  assert.equal(article.cluster, "Provider alternatives");
  assert.equal(article.image?.src, "/blog/business-email-ai-replies-follow-up-reminders/featured.png");
  const text = JSON.stringify(article.body);
  assert.match(text, /Suggested Replies/);
  assert.match(text, /no reply by a deadline/);
  assert.match(text, /cryptographic|Meza/);
  assert.match(text, /Frequently asked questions/);
  for (const block of article.body) {
    for (const id of block.sourceIds ?? []) assert.ok(sourcesById[id], `${id} resolves`);
  }
});

test("article template supports figure and quote blocks plus FAQ JSON-LD", async () => {
  const blocks = await readFile(new URL("../../src/components/blog/ContentBlocks.jsx", import.meta.url), "utf8");
  assert.match(blocks, /block\.type === "figure"/);
  assert.match(blocks, /block\.type === "quote"/);
  const page = await readFile(new URL("../../src/components/blog/BlogArticleView.jsx", import.meta.url), "utf8");
  assert.match(page, /FAQPage/);
  assert.match(page, /citation:/);
  const media = await readFile(new URL("../../src/components/blog/EmDashArticleBody.jsx", import.meta.url), "utf8");
  assert.match(media, /startsWith\("\/"\)/);
});
