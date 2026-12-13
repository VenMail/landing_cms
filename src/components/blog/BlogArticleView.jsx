import ArticleCard from "./ArticleCard";
import ContentBlocks from "./ContentBlocks";
import EmDashArticleBody, { articleMediaUrl } from "./EmDashArticleBody";
import { trackConversion } from "../../utils/trackConversion.js";

function jsonLd(data) {
  return { __html: JSON.stringify(data).replaceAll("<", "\\u003c") };
}

function articleFaqs(article) {
  if (article.portableText || !Array.isArray(article.body)) return [];
  const start = article.body.findIndex((block) => block.type === "heading" && block.text === "Frequently asked questions");
  if (start === -1) return [];
  const faqs = [];
  for (let index = start + 1; index < article.body.length; index += 1) {
    const block = article.body[index];
    const answer = article.body[index + 1];
    if (block.type === "heading" && block.level === 3 && answer?.type === "paragraph") {
      faqs.push({ question: block.text, answer: answer.text });
      index += 1;
    }
  }
  return faqs;
}

export function blogArticleHead({ article }) {
  const featuredImage = articleMediaUrl(article.image?.src, article.mediaOrigin);
  const socialImage = articleMediaUrl(article.socialImage, article.mediaOrigin) || featuredImage;
  const faqs = articleFaqs(article);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    inLanguage: "en",
    ...(article.sources?.length && { citation: article.sources.map((source) => source.url) }),
    datePublished: article.publishedAt,
    ...(!article.portableText && { dateModified: article.updatedAt }),
    mainEntityOfPage: article.canonicalUrl,
    author: article.portableText && article.author !== "Venmail"
      ? { "@type": "Person", name: article.author }
      : { "@type": "Organization", name: article.author, url: "https://venmail.io/about-us" },
    ...(socialImage && { image: socialImage }),
    publisher: { "@type": "Organization", name: "Venmail", url: "https://venmail.io" },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://venmail.io" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://venmail.io/blog" },
      { "@type": "ListItem", position: 3, name: article.title, item: article.canonicalUrl },
    ],
  };

  return (
    <>
      <title>{article.metaTitle}</title>
      <meta name="description" key="description" content={article.metaDescription} />
      <link rel="canonical" key="canonical" href={article.canonicalUrl} />
      <meta property="og:type" key="og:type" content="article" />
      <meta property="og:title" key="og:title" content={article.title} />
      <meta property="og:description" key="og:description" content={article.metaDescription} />
      <meta property="og:url" key="og:url" content={article.canonicalUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={article.title} />
      <meta name="twitter:description" content={article.metaDescription} />
      {socialImage && <meta name="twitter:image" content={socialImage} />}
      {socialImage && <meta property="og:image" key="og:image" content={socialImage} />}
      {article.noIndex && <meta name="robots" key="article-robots" content="noindex" />}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd)} />
      {faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "en", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) })} />}
    </>
  );
}

export default function BlogArticleView(props) {
  const { article, related, Head } = props;
  const featuredImage = articleMediaUrl(article.image?.src, article.mediaOrigin);
  const hasSidebar = Boolean(article.reader || article.nonFit || article.cta?.href.startsWith("/tools/"));
  return (
    <>
      {Head && <Head>{blogArticleHead(props)}</Head>}

      <article>
        <header className="border-y border-slate-200 bg-[radial-gradient(circle_at_top_left,_#fff2e8,_white_52%)] py-14 md:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500"><a href="/blog" className="hover:text-primary-700">Guides</a><span aria-hidden="true"> / </span><span>{article.category}</span></nav>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-primary-700">{article.cluster || article.category}</p>
            <h1 className="max-w-4xl text-4xl font-black leading-[1.08] tracking-[-0.035em] text-slate-950 md:text-6xl">{article.title}</h1>
            <p className="mt-6 max-w-3xl text-xl leading-8 text-slate-600">{article.excerpt}</p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
              <span>By {article.author}</span>
            </div>
          </div>
        </header>

        <div className={`mx-auto grid gap-12 px-4 py-14 sm:px-6 lg:py-20 ${hasSidebar ? "max-w-6xl lg:grid-cols-[minmax(0,1fr)_17rem]" : "max-w-4xl"}`}>
          <div className="min-w-0">
            {featuredImage && <img src={featuredImage} alt={article.image.alt} className="mb-10 w-full rounded-2xl" />}
            {article.portableText
              ? <EmDashArticleBody value={article.portableText} origin={article.mediaOrigin} />
              : <ContentBlocks blocks={article.body} sources={article.sources} />}
          </div>
          {hasSidebar && <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {article.cta?.href.startsWith('/tools/') && <div className="rounded-2xl border border-primary-200 bg-orange-50 p-5"><h2 className="font-bold text-slate-950">Try the free tool</h2><p className="mt-2 text-sm leading-6 text-slate-600">{article.cta.description}</p><a href={article.cta.href} onClick={() => trackConversion('article_tool_clicked', { article_slug: article.slug, cta_location: 'sidebar', tool_id: 'email_header_analyzer' })} className="mt-3 block font-semibold text-primary-700 underline">{article.cta.label}</a></div>}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h2 className="font-bold text-slate-950">Who this is for</h2><p className="mt-2 text-sm leading-6 text-slate-600">{article.reader}</p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h2 className="font-bold text-slate-950">When to choose another route</h2><p className="mt-2 text-sm leading-6 text-slate-700">{article.nonFit}</p>
            </div>
          </aside>}
        </div>

        {article.cta && <section className="bg-slate-950 py-14 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6"><h2 className="text-3xl font-bold">Ready for the next practical step?</h2><p className="mx-auto mt-3 max-w-2xl text-slate-300">{article.cta.description || 'Explore Venmail for your email workflow. Check the free features, account limits and integrations that fit your next step.'}</p><a href={article.cta.href} onClick={() => trackConversion(article.cta.href.startsWith('/tools/') ? 'article_tool_clicked' : 'article_cta_clicked', { article_slug: article.slug, cta_location: 'footer', ...(article.cta.href.startsWith('/tools/') ? { tool_id: 'email_header_analyzer' } : {}) })} className="mt-7 inline-flex rounded-xl bg-primary-600 px-6 py-3 font-bold text-white hover:bg-primary-700">{article.cta.label}</a></div>
        </section>}

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="mb-7 text-3xl font-bold text-slate-950">Related practical guides</h2>
          <div className="grid gap-6 md:grid-cols-2">{related.map((item) => <ArticleCard key={item.slug} article={item} />)}</div>
        </section>

        {article.sources.length > 0 && <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-950">Sources and review method</h2>
          <p className="mt-3 leading-7 text-slate-600">Venmail publishes this guide and may be one of the products discussed. We compare providers on consistent dimensions, link to primary documentation and state non-fit cases. Product limits and pricing should be rechecked before purchase.</p>
          <ol className="mt-5 space-y-3 text-sm text-slate-600">{article.sources.map((source) => <li key={source.id}><a className="font-semibold text-primary-700 underline underline-offset-2" href={source.url} target="_blank" rel="noreferrer">{source.publisher}: {source.title}</a></li>)}</ol>
        </section>}
      </article>
    </>
  );
}
