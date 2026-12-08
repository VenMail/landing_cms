import ArticlePage from "@/components/blog/ArticlePage";
import { articleCardProps, articleDetailProps, loadBlogArticles } from "@/data/content/published-blog.mjs";

export default ArticlePage;

export async function getStaticPaths() {
  const articles = await loadBlogArticles();
  return {
    paths: articles.map((article) => ({ params: { slug: article.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const articles = await loadBlogArticles();
  const article = articles.find((item) => item.slug === params.slug);
  if (!article) return { notFound: true };
  const candidates = articles.filter((item) => item.slug !== article.slug);
  const related = candidates
    .sort((left, right) => Number(right.topicLabels.some(topic => article.topicLabels.includes(topic))) - Number(left.topicLabels.some(topic => article.topicLabels.includes(topic))))
    .slice(0, 2)
    .map(articleCardProps);
  return { props: { article: articleDetailProps(article), related } };
}
