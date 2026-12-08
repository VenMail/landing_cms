import { getPublishedArticles } from "../../../../src/data/content/catalog.mjs";

export const legacyGuides = getPublishedArticles();
const legacySlugs = new Set(legacyGuides.map(({ slug }) => slug));

export function isLegacyGuide(slug) {
  return legacySlugs.has(slug);
}

export function validPostSlug(slug) {
  return typeof slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
    && !["page", "topic"].includes(slug) && !isLegacyGuide(slug);
}

const createApprovals = `CREATE TABLE IF NOT EXISTS venmail_blog_approvals (
  article_id TEXT NOT NULL,
  revision_id TEXT NOT NULL,
  reviewer TEXT NOT NULL,
  PRIMARY KEY (article_id, revision_id)
)`;

export async function recordApproval(db, articleId, revisionId, reviewer) {
  await db.prepare(createApprovals).run();
  await db.prepare("INSERT OR IGNORE INTO venmail_blog_approvals VALUES (?, ?, ?)")
    .bind(articleId, revisionId, reviewer).run();
}

export async function hasApproval(db, articleId, revisionId) {
  return Boolean(await db.prepare(
    "SELECT 1 FROM venmail_blog_approvals WHERE article_id = ? AND revision_id = ?",
  ).bind(articleId, revisionId).first());
}

export async function approvedLiveEntries(db, entries) {
  if (!entries.length) return new Set();
  // The live revision is immutable. Match it against the marker returned by
  // EmDash's loader so concurrent publishing can't approve a stale read.
  const approved = new Set();
  for (let offset = 0; offset < entries.length; offset += 80) {
    const batch = entries.slice(offset, offset + 80);
    const placeholders = batch.map(() => "?").join(", ");
    try {
      const { results } = await db.prepare(`
        SELECT post.id, post.live_revision_id AS revision
        FROM ec_posts AS post
        JOIN venmail_blog_approvals AS approval
          ON approval.article_id = post.id AND approval.revision_id = post.live_revision_id
        WHERE post.id IN (${placeholders}) AND post.status = 'published'
      `).bind(...batch.map(({ id }) => id)).all();
      for (const row of results) approved.add(`${row.id}:${row.revision}`);
    } catch (error) {
      if (!String(error).includes("no such table: venmail_blog_approvals")) throw error;
      return new Set();
    }
  }
  return approved;
}
