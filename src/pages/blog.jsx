import BlogArchive from "@/components/blog/BlogArchive";
import { loadArchiveProps } from "@/data/content/published-blog.mjs";

export default BlogArchive;

export function getStaticProps() {
  return loadArchiveProps();
}
