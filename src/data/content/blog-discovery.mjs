import { archivePages, archivePath, blogOrigin } from "./blog-archive.mjs";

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
  "business-email-ai-replies-follow-up-reminders",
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
  const recent = articles.filter((article) => article.portableText && !article.noIndex)
    .sort((left, right) => right.publishedAt.localeCompare(left.publishedAt))
    .slice(0, 12);
  if (recent.length) {
    lines.push("", "## Recent posts", "");
    for (const article of recent) {
      lines.push(`- [${markdownText(article.title)}](${article.canonicalUrl}): ${markdownText(article.excerpt)}`);
    }
  }
  return [...lines, ""].join("\n");
}
