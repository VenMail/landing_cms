import { readFile } from "node:fs/promises";
import { getPublishedArticles } from "./catalog.mjs";
import { blogOrigin, getArchivePage } from "./blog-archive.mjs";

const blogUrl = `${blogOrigin}/blog`;

function text(value) {
  return typeof value === "string" ? value.trim() : "";
}

function date(value, slug) {
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp)) throw new Error(`Invalid EmDash date for ${slug}`);
  return new Date(timestamp).toISOString().slice(0, 10);
}

function normalizePost(post, origin) {
  const { slug } = post;
  if (typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 200) {
    throw new Error("EmDash returned an invalid post slug");
  }
  const title = text(post.title);
  if (!title || !Array.isArray(post.body) || !post.body.length) {
    throw new Error(`EmDash post ${slug} requires a title and body`);
  }

  const publishedAt = date(post.publishedAt, slug);
  const topicLabels = [...new Set((Array.isArray(post.categories) ? post.categories : []).map(text).filter(Boolean))];
  if (!topicLabels.length) topicLabels.push("Blog");
  const excerpt = text(post.excerpt);
  return {
    slug,
    title,
    excerpt,
    author: text(post.author) || "Venmail",
    category: topicLabels[0],
    topicLabels,
    publishedAt,
    updatedAt: post.updatedAt ? date(post.updatedAt, slug) : publishedAt,
    // EmDash’s record update can include draft edits. Omit unsupported sitemap dates.
    sitemapLastmod: null,
    metaTitle: text(post.metaTitle) || title,
    metaDescription: text(post.metaDescription) || excerpt || title,
    noIndex: post.noIndex === true,
    canonicalUrl: `${blogUrl}/${slug}`,
    portableText: post.body,
    image: post.image,
    socialImage: post.socialImage,
    mediaOrigin: origin,
    sources: [],
  };
}

export async function getBlogArticles({
  baseUrl = process.env.EMDASH_BLOG_URL,
  token = process.env.EMDASH_BLOG_TOKEN,
  fetchPage = fetch,
} = {}) {
  const articles = getPublishedArticles();
  if (!baseUrl && !token) return articles;
  if (!baseUrl || !token) throw new Error("Set both EMDASH_BLOG_URL and EMDASH_BLOG_TOKEN");

  const endpoint = new URL("/api/venmail-posts", baseUrl);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(endpoint.hostname);
  if (endpoint.protocol !== "https:" && !(local && endpoint.protocol === "http:")) {
    throw new Error("EMDASH_BLOG_URL must use HTTPS outside localhost");
  }
  if (endpoint.username || endpoint.password) throw new Error("EMDASH_BLOG_URL must not contain credentials");

  const slugs = new Set(articles.map((article) => article.slug));
  const cursors = new Set();
  for (;;) {
    const response = await fetchPage(endpoint.href, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      redirect: "error",
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) throw new Error(`EmDash post export returned HTTP ${response.status}`);
    const { posts, nextCursor } = await response.json();
    if (!Array.isArray(posts) || (nextCursor !== null && (typeof nextCursor !== "string" || !nextCursor))) {
      throw new Error("Invalid EmDash post export response");
    }
    for (const post of posts) {
      const article = normalizePost(post, endpoint.origin);
      if (slugs.has(article.slug)) throw new Error(`Duplicate blog slug: ${article.slug}`);
      slugs.add(article.slug);
      articles.push(article);
    }
    if (nextCursor === null) return articles;
    if (cursors.has(nextCursor)) throw new Error("EmDash post export repeated a pagination cursor");
    cursors.add(nextCursor);
    endpoint.searchParams.set("cursor", nextCursor);
  }
}

let snapshot;
export function loadBlogArticles() {
  const filename = process.env.VENMAIL_BLOG_SNAPSHOT;
  if (!filename) return getBlogArticles();
  snapshot ??= readFile(filename, "utf8").then(JSON.parse);
  return snapshot;
}

export function articleCardProps({ slug, title, excerpt, category, topicLabels }) {
  return { slug, title, excerpt, category, topicLabels };
}

const publicDetailFields = [
  "slug", "title", "excerpt", "author", "category", "cluster", "publishedAt", "updatedAt",
  "metaTitle", "metaDescription", "canonicalUrl", "noIndex", "body", "portableText",
  "image", "socialImage", "mediaOrigin", "reader", "nonFit", "cta",
];

export function articleDetailProps(article) {
  return {
    ...Object.fromEntries(publicDetailFields.filter((key) => article[key] !== undefined).map((key) => [key, article[key]])),
    sources: article.sources.map(({ id, url, publisher, title }) => ({ id, url, publisher, title })),
  };
}

export async function loadArchiveProps(page = 1, topic = "") {
  const archive = getArchivePage(await loadBlogArticles(), page, topic);
  if (!archive) return { notFound: true };
  return { props: { ...archive, articles: archive.articles.map(articleCardProps) } };
}
