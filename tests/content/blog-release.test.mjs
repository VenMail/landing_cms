import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { archivePages, getArchivePage } from "../../src/data/content/blog-archive.mjs";
import { cmsArticleDigest, verifyCmsApprovals } from "../../src/data/content/blog-release.mjs";
import { articleDetailProps } from "../../src/data/content/published-blog.mjs";
import { buildBlogLlms, buildRss, buildSitemap } from "../../scripts/generate-content-feeds.mjs";
import { getPublishedArticles } from "../../src/data/content/catalog.mjs";

test("every guide appears once in crawlable archive pages and topic navigation still reaches older guides", () => {
  const articles = getPublishedArticles();
  const { pages, topicFilters } = archivePages(articles);
  const shown = pages.flatMap((page) => getArchivePage(articles, Number(page)).articles);
  assert.ok(pages.length > 1);
  assert.equal(shown.length, articles.length);
  assert.deepEqual(new Set(shown.map(({ slug }) => slug)), new Set(articles.map(({ slug }) => slug)));
  assert.ok(topicFilters.length > 1);
  assert.equal(getArchivePage(articles, 1, "a-topic-that-does-not-exist"), null);
  assert.equal(getArchivePage(articles, pages.length + 1), null);
  assert.match(buildSitemap(articles), /<loc>https:\/\/venmail\.io\/blog\/page\/2<\/loc>/);
  assert.doesNotMatch(buildSitemap(articles), /\/blog\/topic\//);
});

test("nonindexable builds leave discovery files without publishable entries", () => {
  const articles = getPublishedArticles();
  assert.doesNotMatch(buildSitemap(articles, { preview: true }), /<loc>/);
  assert.doesNotMatch(buildRss(articles, { preview: true }), /<item>/);
  assert.doesNotMatch(buildBlogLlms(articles, { preview: true }), /https:\/\//);
  assert.match(buildBlogLlms(articles), /\/blog\/switch-email-provider-keep-same-address/);
});

test("new CMS live content requires approval that expires when public content changes", async () => {
  const post = {
    slug: "example", title: "Example", updatedAt: "2026-12-08",
    portableText: [{ _type: "block", children: [{ _type: "span", text: "First draft" }] }],
    sources: [], proofRefs: ["private-proof"],
  };
  assert.ok(!JSON.stringify(articleDetailProps(post)).includes("private-proof"));
  await assert.rejects(verifyCmsApprovals([post], ""), /EMDASH_BLOG_APPROVALS_PATH/);
  const directory = await mkdtemp(join(tmpdir(), "blog-approval-test-"));
  try {
    const file = join(directory, "approvals.json");
    await writeFile(file, JSON.stringify({ example: cmsArticleDigest(post) }));
    await verifyCmsApprovals([{ ...post, updatedAt: "2026-12-09" }], file);
    await assert.rejects(verifyCmsApprovals([{ ...post, title: "Changed" }], file), /example:/);
  } finally {
    await rm(directory, { recursive: true });
  }
});

test("search crawler groups expose the blog but retain the site's private path exclusions", async () => {
  const { readFile } = await import("node:fs/promises");
  const robots = await readFile(new URL("../../public/robots.txt", import.meta.url), "utf8");
  const groups = robots.split(/\n\s*\n/).map((group) => ({
    agents: [...group.matchAll(/^User-agent: (.+)$/gm)].map((match) => match[1]),
    paths: [...group.matchAll(/^Disallow: (.+)$/gm)].map((match) => match[1]),
  }));
  for (const agent of ["Googlebot", "Bingbot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"]) {
    const selected = groups.find((group) => group.agents.includes(agent)) ??
      groups.find((group) => group.agents.includes("*"));
    assert.ok(!selected.paths.some((path) => "/blog/example".startsWith(path)), agent);
    for (const path of ["/admin/", "/api/", "/private/", "/preview/", "/internal/"]) {
      assert.ok(selected.paths.includes(path), `${agent} excludes ${path}`);
    }
  }
  assert.deepEqual(groups.find((group) => group.agents.includes("GPTBot")).paths, ["/"]);
});
