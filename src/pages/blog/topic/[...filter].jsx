import BlogArchive from "@/components/blog/BlogArchive";
import { archivePages } from "@/data/content/blog-archive.mjs";
import { loadArchiveProps, loadBlogArticles } from "@/data/content/published-blog.mjs";

export default BlogArchive;

export async function getStaticPaths() {
  const { topicFilters } = archivePages(await loadBlogArticles());
  return { paths: topicFilters.map((filter) => ({ params: { filter } })), fallback: false };
}

export function getStaticProps({ params }) {
  const [topic, page, extra] = params.filter;
  if (extra || (page && !/^(?:[2-9]|[1-9][0-9]+)$/.test(page))) return { notFound: true };
  return loadArchiveProps(page ? Number(page) : 1, topic);
}
