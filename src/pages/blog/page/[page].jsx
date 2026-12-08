import BlogArchive from "@/components/blog/BlogArchive";
import { archivePages } from "@/data/content/blog-archive.mjs";
import { loadArchiveProps, loadBlogArticles } from "@/data/content/published-blog.mjs";

export default BlogArchive;

export async function getStaticPaths() {
  const { pages } = archivePages(await loadBlogArticles());
  return { paths: pages.slice(1).map((page) => ({ params: { page } })), fallback: false };
}

export function getStaticProps({ params }) {
  if (!/^(?:[2-9]|[1-9][0-9]+)$/.test(params.page)) return { notFound: true };
  return loadArchiveProps(Number(params.page));
}
