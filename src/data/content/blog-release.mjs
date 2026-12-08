import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { articleDetailProps } from "./published-blog.mjs";

export function isBlogPreview() {
  return process.env.NEXT_PUBLIC_VENMAIL_NOINDEX === "1" ||
    process.env.NEXT_PUBLIC_VENMAIL_PRICING_PREVIEW === "1";
}

function stableJson(value) {
  if (Array.isArray(value)) return value.map(stableJson);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stableJson(value[key])]));
}

export function cmsArticleDigest(article) {
  const { updatedAt, mediaOrigin, ...content } = articleDetailProps(article);
  return createHash("sha256").update(JSON.stringify(stableJson(content))).digest("hex");
}

export async function verifyCmsApprovals(articles, filename = process.env.EMDASH_BLOG_APPROVALS_PATH) {
  const cmsArticles = articles.filter((article) => article.portableText);
  if (!cmsArticles.length) return;
  if (!filename) throw new Error("Set EMDASH_BLOG_APPROVALS_PATH before exporting EmDash posts in an indexable build.");

  const approvals = JSON.parse(await readFile(filename, "utf8"));
  if (!approvals || typeof approvals !== "object" || Array.isArray(approvals)) {
    throw new Error("CMS approvals must be an object keyed by article slug.");
  }

  const pending = [];
  for (const article of cmsArticles) {
    const digest = cmsArticleDigest(article);
    if (approvals[article.slug] !== digest) pending.push(`${article.slug}: ${digest}`);
  }
  if (pending.length) throw new Error(`EmDash posts need approval for these content hashes:\n${pending.join("\n")}`);
}
