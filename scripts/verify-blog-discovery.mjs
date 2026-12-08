import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { blogOrigin } from "../src/data/content/blog-archive.mjs";

const preview = process.argv.includes("--preview");
const root = resolve("out");
const source = await readFile(new URL("../worker.js", import.meta.url), "utf8");
const { default: worker } = await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);
const env = {
  BUCKET: { async get(key) {
    const path = resolve(root, key);
    assert.ok(path.startsWith(root + sep), `Invalid export key ${key}`);
    try {
      return { body: await readFile(path) };
    } catch (error) {
      if (error.code === "ENOENT") return null;
      throw error;
    }
  } },
};
const request = (path, origin = blogOrigin) => worker.fetch(new Request(origin + path), env);

async function get(path, mediaType) {
  const response = await request(path);
  assert.equal(response.status, 200, path);
  assert.ok(response.headers.get("content-type").startsWith(mediaType), `Content type for ${path}`);
  return response.text();
}

const routeList = JSON.parse(await get("/blog/routes.json", "application/json"));
const paths = ["/blog", ...routeList];
assert.equal(new Set(paths).size, paths.length, "Duplicate blog route");
const sitemap = await get("/sitemap.xml", "application/xml");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const sitemapSet = new Set(sitemapUrls);
assert.equal(sitemapSet.size, sitemapUrls.length, "Duplicate sitemap URL");
for (const url of sitemapSet) assert.equal(new URL(url).origin, blogOrigin, url);

const rss = await get("/rss.xml", "application/xml");
const rssUrls = new Set([...rss.matchAll(/<guid isPermaLink="true">([^<]+)<\/guid>/g)].map((match) => match[1]));
const llms = await get("/blog/llms.txt", "text/plain");
const llmsUrls = [...llms.matchAll(/\]\((https:\/\/venmail\.io\/[^)]+)\)/g)].map((match) => match[1]);
const robots = await get("/robots.txt", "text/plain");
assert.ok(robots.includes(`Sitemap: ${blogOrigin}/sitemap.xml`));
assert.ok(robots.includes("User-agent: GPTBot\nDisallow: /"));

if (preview) {
  assert.equal(sitemapSet.size, 0, "Preview sitemap must be empty");
  assert.equal(rssUrls.size, 0, "Preview RSS must be empty");
  assert.equal(llmsUrls.length, 0, "Preview discovery must list no public links");
}

assert.match(await get("/", "text/html"), /<a\b[^>]*href="\/blog"/, "Homepage links to the blog");
const titles = new Set();
const descriptions = new Set();
const expectedRss = new Set();
const archiveLinks = new Set();
const indexableArticles = new Set();
const archivePagination = new Set(["/blog"]);
const internalLinks = new Set();

for (const path of paths) {
  const html = await get(path, "text/html");
  const head = html.split("</head>")[0];
  const article = /^\/blog\/[a-z0-9-]+$/.test(path);
  const topic = path.startsWith("/blog/topic/");
  const noindex = /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/.test(head);
  const canonicals = [...head.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(canonicals, [blogOrigin + path], `Canonical for ${path}`);
  assert.match(html, /<html\b[^>]*lang="en"/, path);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `H1 for ${path}`);
  const title = head.match(/<title\b[^>]*>([^<]+)<\/title>/)?.[1];
  const description = head.match(/<meta\b[^>]*name="description"[^>]*content="([^"]+)"/)?.[1];
  assert.ok(title && description, `Title and description for ${path}`);
  if (topic || preview) assert.ok(noindex, `Expected noindex for ${path}`);
  assert.equal(sitemapSet.has(blogOrigin + path), !noindex, `Sitemap eligibility for ${path}`);
  if (!noindex) {
    assert.ok(!titles.has(title), `Duplicate title on ${path}`);
    titles.add(title);
    assert.ok(!descriptions.has(description), `Duplicate description on ${path}`);
    descriptions.add(description);
  }

  const anchorLinks = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1].replaceAll("&amp;", "&"));
  for (const href of anchorLinks) {
    if (href.startsWith("#")) continue;
    const target = new URL(href, blogOrigin + path);
    if (target.origin === blogOrigin) internalLinks.add(target.pathname);
  }
  if (article) {
    const content = html.match(/<article\b[^>]*>(.*?)<\/article>/s)?.[1];
    assert.ok(content?.replace(/<[^>]+>/g, "").trim().length > 100, `Readable article HTML for ${path}`);
    const schemas = [...head.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
      .map((match) => JSON.parse(match[1]));
    assert.equal(schemas.find((schema) => schema["@type"] === "Article")?.mainEntityOfPage, blogOrigin + path);
    assert.equal(schemas.find((schema) => schema["@type"] === "BreadcrumbList")?.itemListElement.at(-1).item, blogOrigin + path);
    if (!noindex) {
      indexableArticles.add(path);
      expectedRss.add(blogOrigin + path);
    }
  } else if (!topic) {
    assert.ok(archivePagination.has(path), `Archive pagination does not reach ${path}`);
    for (const link of anchorLinks) {
      if (link.startsWith("/blog/page/")) archivePagination.add(link);
      if (/^\/blog\/[a-z0-9-]+$/.test(link)) archiveLinks.add(link);
    }
  }
}

assert.deepEqual(rssUrls, expectedRss, "RSS and public article set disagree");
for (const path of indexableArticles) assert.ok(archiveLinks.has(path), `Orphan article ${path}`);
for (const url of llmsUrls) {
  assert.equal((await request(new URL(url).pathname)).status, 200, url);
  if (url !== `${blogOrigin}/rss.xml`) assert.ok(sitemapSet.has(url), url);
}
for (const url of sitemapSet) assert.equal((await request(new URL(url).pathname)).status, 200, url);
for (const path of internalLinks) {
  const response = await request(path);
  if (response.status === 301 || response.status === 308) {
    const target = new URL(response.headers.get("location"));
    assert.equal(target.origin, blogOrigin, path);
    assert.equal((await request(target.pathname)).status, 200, `Redirect target for ${path}`);
  } else {
    assert.equal(response.status, 200, `Blog internal link ${path}`);
  }
}

const missing = await request("/blog/this-article-does-not-exist");
assert.equal(missing.status, 404);
assert.equal(missing.headers.get("x-robots-tag"), "noindex");
const alias = await request("/blog.html?ref=test", "https://www.venmail.io");
assert.equal(alias.status, 301);
assert.equal(alias.headers.get("location"), `${blogOrigin}/blog?ref=test`);
assert.equal((await request("/blog", "https://preview.example.com")).headers.get("x-robots-tag"), "noindex");

console.log(`Verified ${paths.length} blog routes, ${indexableArticles.size} indexable articles, and ${internalLinks.size} internal links.`);
