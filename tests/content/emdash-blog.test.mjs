import assert from "node:assert/strict";
import { test } from "node:test";
import { getBlogArticles } from "../../src/data/content/published-blog.mjs";
import { buildRss, buildSitemap } from "../../scripts/generate-content-feeds.mjs";

const baseUrl = "https://cms.example.test";
const token = "local-test-token";
const post = {
  slug: "from-emdash",
  title: "A post from EmDash",
  categories: ["Email", "Email"],
  publishedAt: "2026-12-08T12:30:00Z",
  body: [{ _type: "block", children: [{ _type: "span", text: "Published text." }] }],
};

test("CMS pagination preserves existing guides and feeds use the same canonical URLs", async () => {
  const cursors = [];
  const articles = await getBlogArticles({
    baseUrl,
    token,
    fetchPage: async (url, options) => {
      assert.equal(options.headers.Authorization, `Bearer ${token}`);
      assert.equal(options.redirect, "error");
      const { origin, pathname, searchParams } = new URL(url);
      assert.equal(origin, baseUrl);
      assert.equal(pathname, "/api/venmail-posts");
      const cursor = searchParams.get("cursor");
      cursors.push(cursor);
      return Response.json(cursor
        ? { posts: [{ ...post, slug: "hidden-from-search", noIndex: true }], nextCursor: null }
        : { posts: [post], nextCursor: "next" });
    },
  });

  assert.deepEqual(cursors, [null, "next"]);
  assert.ok(articles.some((article) => article.slug === "cloudflare-email-hosting-vs-email-routing"));
  const imported = articles.find((article) => article.slug === post.slug);
  assert.deepEqual(imported.topicLabels, ["Email"]);
  assert.equal(imported.canonicalUrl, "https://venmail.io/blog/from-emdash");
  for (const output of [buildSitemap(articles), buildRss(articles)]) {
    assert.ok(output.includes(imported.canonicalUrl));
    assert.ok(!output.includes("hidden-from-search"));
  }
});

test("a misconfigured or interrupted CMS export fails instead of shipping partial content", async () => {
  await assert.rejects(getBlogArticles({ baseUrl, token: "" }), /Set both/);
  await assert.rejects(getBlogArticles({
    baseUrl, token, fetchPage: async () => new Response(null, { status: 503 }),
  }), /503/);
  await assert.rejects(getBlogArticles({
    baseUrl, token, fetchPage: async () => Response.json({ posts: [], nextCursor: "repeated" }),
  }), /repeated a pagination cursor/);
  await assert.rejects(getBlogArticles({
    baseUrl, token, fetchPage: async () => Response.json({
      posts: [{ ...post, slug: "cloudflare-email-hosting-vs-email-routing" }], nextCursor: null,
    }),
  }), /Duplicate blog slug/);
});
