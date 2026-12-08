import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import nextEnv from "@next/env";
import { getBlogArticles } from "../src/data/content/published-blog.mjs";
import { archivePages, archivePath } from "../src/data/content/blog-archive.mjs";
import { isBlogPreview, verifyCmsApprovals } from "../src/data/content/blog-release.mjs";

import { buildBlogLlms, buildRss, buildSitemap } from "../src/data/content/blog-discovery.mjs";

export { buildBlogLlms, buildRss, buildSitemap };

export async function writeFeeds(articles, { preview = false } = {}) {
  const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const publicRoot = path.join(repositoryRoot, "public");
  await mkdir(path.join(publicRoot, "blog"), { recursive: true });
  const { pages, topicFilters } = archivePages(articles);
  const blogRoutes = [
    ...articles.map(({ slug }) => `/blog/${slug}`),
    ...pages.slice(1).map((page) => archivePath(Number(page))),
    ...topicFilters.map(([topic, page = "1"]) => archivePath(Number(page), topic)),
  ];
  await Promise.all([
    writeFile(path.join(publicRoot, "sitemap.xml"), buildSitemap(articles, { preview }), "utf8"),
    writeFile(path.join(publicRoot, "rss.xml"), buildRss(articles, { preview }), "utf8"),
    writeFile(path.join(publicRoot, "blog", "llms.txt"), buildBlogLlms(articles, { preview }), "utf8"),
    writeFile(path.join(publicRoot, "blog", "routes.json"), JSON.stringify(blogRoutes), "utf8"),
  ]);
  process.stdout.write(`Generated blog discovery files for ${articles.length} published articles.\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  nextEnv.loadEnvConfig(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."));
  const articles = await getBlogArticles();
  const preview = isBlogPreview();
  if (!preview) await verifyCmsApprovals(articles);
  await writeFeeds(articles, { preview });
}
