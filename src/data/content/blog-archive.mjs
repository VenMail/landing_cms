const pageSize = 24;
export const blogOrigin = "https://venmail.io";

function topicKey(label) {
  return label.normalize("NFKD").toLowerCase().replace(/\p{Mark}/gu, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function archivePath(page = 1, topic = "") {
  if (topic) return `/blog/topic/${topic}${page === 1 ? "" : `/${page}`}`;
  return page === 1 ? "/blog" : `/blog/page/${page}`;
}

export function buildArchive(articles) {
  const sorted = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));
  const groups = new Map();
  for (const article of sorted) {
    const keys = new Set();
    for (const label of article.topicLabels) {
      const key = topicKey(label);
      if (!key || keys.has(key)) continue;
      keys.add(key);
      if (!groups.has(key)) groups.set(key, { key, label, articles: [] });
      groups.get(key).articles.push(article);
    }
  }
  const topics = [...groups.values()].sort((a, b) => a.label.localeCompare(b.label));
  const pageCount = (items) => Math.max(1, Math.ceil(items.length / pageSize));
  return { sorted, topics, pageCount };
}

export function archivePages(articles) {
  const { sorted, topics, pageCount } = buildArchive(articles);
  return {
    pages: Array.from({ length: pageCount(sorted) }, (_, index) => String(index + 1)),
    topicFilters: topics.flatMap(({ key, articles: items }) =>
      Array.from({ length: pageCount(items) }, (_, index) => index ? [key, String(index + 1)] : [key])),
  };
}

export function getArchivePage(articles, page, topic = "") {
  const { sorted, topics, pageCount } = buildArchive(articles);
  const group = topics.find(({ key }) => key === topic);
  const matches = group?.articles ?? sorted;
  const totalPages = pageCount(matches);
  if ((topic && !group) || !Number.isSafeInteger(page) || page < 1 || page > totalPages) return null;
  return {
    articles: matches.slice((page - 1) * pageSize, page * pageSize),
    total: matches.length,
    topics: topics.map(({ key, label }) => ({ key, label })),
    topic,
    topicLabel: group?.label ?? "",
    page,
    totalPages,
  };
}
