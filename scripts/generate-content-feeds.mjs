import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import nextEnv from "@next/env";
import { getBlogArticles } from "../src/data/content/published-blog.mjs";
import { archivePages, archivePath, blogOrigin } from "../src/data/content/blog-archive.mjs";
import { isBlogPreview, verifyCmsApprovals } from "../src/data/content/blog-release.mjs";

const siteUrl = blogOrigin;
const staticRoutes = [
  "/",
  "/about-us",
  "/ai-inbox-agents",
  "/blog",
  "/career",
  "/compare/apollo",
  "/compare/front",
  "/compare/gmail",
  "/compare/outlook",
  "/compare/superhuman",
  "/compare/webmail",
  "/compare/zoho",
  "/contact-us",
  "/email-automation",
  "/healthcare-legal",
  "/integrations",
  "/pricing",
  "/product/booking",
  "/product/calendar",
  "/product/contacts",
  "/product/email-automation",
  "/product/email-to-action",
  "/product/mail",
  "/product/meeting",
  "/product/meeting-vs-google-meet",
  "/product/meeting-vs-zoom",
  "/request-quote",
  "/resources/ai-principles",
  "/resources/cookie-policy",
  "/resources/cookie_ccpa-policy",
  "/resources/dpa",
  "/resources/faqs",
  "/resources/help",
  "/resources/partner",
  "/resources/privacy-policy",
  "/resources/terms-of-service",
  "/security-whitepaper",
  "/solutions",
  "/solutions/agency",
  "/solutions/deliverability",
  "/solutions/education",
  "/solutions/finance",
  "/solutions/founders",
  "/solutions/freelancers",
  "/solutions/healthcare",
  "/solutions/hr",
  "/solutions/legal",
  "/solutions/marketing",
  "/solutions/nonprofit",
  "/tools/email-header-analyzer",
  "/venmail-agent",
  "/why-venmail",
];

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function buildSitemap(articles, { preview = false } = {}) {
  const xml = (entries) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;
  if (preview) return xml([]);
  const { pages } = archivePages(articles);
  const routes = [...staticRoutes, ...pages.slice(1).map((page) => archivePath(Number(page)))];
  const staticEntries = routes.map((route) => `  <url>\n    <loc>${siteUrl}${route}</loc>\n  </url>`);
  const articleEntries = articles.filter((article) => !article.noIndex).map((article) => {
    const lastmod = article.sitemapLastmod === null ? "" : `\n    <lastmod>${article.updatedAt}</lastmod>`;
    return `  <url>\n    <loc>${escapeXml(article.canonicalUrl)}</loc>${lastmod}\n  </url>`;
  });
  return xml([...staticEntries, ...articleEntries]);
}

export function buildRss(articles, { preview = false } = {}) {
  if (preview) articles = [];
  const ordered = articles.filter((article) => !article.noIndex).sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));
  const items = ordered.map((article) => `    <item>\n      <title>${escapeXml(article.title)}</title>\n      <link>${escapeXml(article.canonicalUrl)}</link>\n      <guid isPermaLink="true">${escapeXml(article.canonicalUrl)}</guid>\n      <description>${escapeXml(article.excerpt)}</description>\n      <category>${escapeXml(article.category)}</category>\n      <pubDate>${new Date(`${article.publishedAt}T00:00:00Z`).toUTCString()}</pubDate>\n    </item>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>Venmail Email &amp; Free Tool Guides</title>\n    <link>${siteUrl}/blog</link>\n    <description>Practical guides for business email, free tools, marketing, developer workflows and migration.</description>\n    <language>en</language>\n${items.join("\n")}\n  </channel>\n</rss>\n`;
}

const selectedGuides = [
  "google-workspace-alternatives-email-only",
  "switch-email-provider-keep-same-address",
  "cloudflare-email-hosting-vs-email-routing",
  "wordpress-not-sending-email",
];

export function buildBlogLlms(articles, { preview = false } = {}) {
  const lines = ["# Venmail Guides", "", "> Practical guides to business email, migration, and deliverability.", ""];
  if (preview) return lines.join("\n");
  lines.push("## Browse", "", `- [Blog archive](${siteUrl}/blog): Browse publicly available Venmail guides.`,
    `- [RSS feed](${siteUrl}/rss.xml): Follow published guides.`, "", "## Selected guides", "");
  const markdownText = (value) => value.replace(/\s+/g, " ").replace(/[[\]<>]/g, "");
  for (const slug of selectedGuides) {
    const article = articles.find((item) => item.slug === slug && !item.noIndex);
    if (article) lines.push(`- [${markdownText(article.title)}](${article.canonicalUrl}): ${markdownText(article.excerpt)}`);
  }
  return [...lines, ""].join("\n");
}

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
