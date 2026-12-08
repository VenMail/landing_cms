import { getLiveCollection, getLiveEntry } from "astro:content";
import { env } from "cloudflare:workers";
import { getEmDashEntry, getRequestContext, getSeoMeta } from "emdash";
import { blogOrigin } from "../../../../src/data/content/blog-archive.mjs";
import type { Post } from "../../emdash-env";
import { approvedLiveEntries, legacyGuides, validPostSlug } from "./publication.mjs";

type LivePost = { id: string; data: Post & { liveRevisionId?: string } };

function toGuide(post: LivePost) {
  const { data, id: slug } = post;
  const canonicalUrl = `${blogOrigin}/blog/${slug}`;
  const seo = getSeoMeta(post, { siteUrl: blogOrigin, path: `/blog/${slug}`, siteTitle: "Venmail" });
  const image = data.featured_image;
  const storageKey = typeof image?.meta?.storageKey === "string" ? image.meta.storageKey : image?.id;
  const imageSrc = image?.src || (storageKey && `/_emdash/api/media/file/${encodeURIComponent(storageKey)}`);
  const categories = data.terms?.category?.map(({ label }) => label) ?? [];
  const publishedAt = (data.publishedAt ?? data.createdAt).toISOString().slice(0, 10);
  return {
    slug, title: data.title, canonicalUrl,
    excerpt: data.excerpt ?? "",
    category: categories[0] ?? "Guides",
    topicLabels: categories,
    author: data.byline?.displayName ?? "Venmail",
    publishedAt,
    updatedAt: data.updatedAt.toISOString().slice(0, 10),
    noIndex: Boolean(seo.robots),
    metaTitle: seo.title ?? data.title,
    metaDescription: seo.description ?? data.excerpt ?? "",
    socialImage: seo.ogImage,
    image: imageSrc ? { src: imageSrc, alt: image?.alt ?? "" } : null,
    portableText: data.content ?? [],
    sources: [],
  };
}

async function publishedPosts(entries: LivePost[]) {
  const eligible = entries.filter(({ id, data }) => validPostSlug(id) && data.status === "published"
    && data.publishedAt && data.liveRevisionId && data.content?.length);
  const approvals = await approvedLiveEntries(env.DB, eligible.map(({ data }) => ({ id: data.id })));
  return eligible.filter(({ data }) => approvals.has(`${data.id}:${data.liveRevisionId}`)).map(toGuide);
}

export async function loadArchive() {
  const result = await getLiveCollection("_emdash", { type: "posts", status: "published" });
  if (result.error) throw result.error;
  return [...(await publishedPosts(result.entries as unknown as LivePost[])).filter(({ noIndex }) => !noIndex), ...legacyGuides];
}

export async function loadPost(slug: string) {
  const result = await getLiveEntry("_emdash", { type: "posts", id: slug, publishedOnly: true });
  if (result.error?.name === "LiveEntryNotFoundError") return null;
  if (result.error) throw result.error;
  if (!result.entry || result.entry.id !== slug) return null;
  return (await publishedPosts([result.entry as unknown as LivePost]))[0] ?? null;
}

export async function loadPostPreview(slug: string) {
  const preview = getRequestContext()?.preview;
  if (preview?.collection !== "posts") return null;

  const { entry, error, isPreview } = await getEmDashEntry("posts", slug);
  if (error) throw error;
  if (!entry || !isPreview || entry.data.id !== preview.id) return null;
  return { ...toGuide({ ...entry, id: slug }), noIndex: true };
}

export function loadRelated(article: ReturnType<typeof toGuide>) {
  const related = ({ topicLabels }: { topicLabels: string[] }) =>
    Number(topicLabels.some((topic) => article.topicLabels.includes(topic)));
  return legacyGuides.toSorted((left, right) => related(right) - related(left)).slice(0, 2);
}

export function unavailable(error: unknown) {
  console.error("Unable to serve the Venmail blog", error);
  return new Response("The blog is temporarily unavailable.", {
    status: 503,
    headers: { "Cache-Control": "no-store", "Retry-After": "60", "X-Robots-Tag": "noindex" },
  });
}
