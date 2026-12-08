import type { APIRoute } from "astro";
import { buildBlogLlms, buildRss, buildSitemap } from "../../../../src/data/content/blog-discovery.mjs";
import { loadArchive, unavailable } from "./content";

export function discoveryResponse(format: "sitemap" | "rss" | "llms"): APIRoute {
  const render = { sitemap: buildSitemap, rss: buildRss, llms: buildBlogLlms }[format];
  return async ({ url }) => {
    const preview = url.hostname !== "venmail.io";
    try {
      return new Response(render(preview ? [] : await loadArchive(), { preview }), {
        headers: {
          "Content-Type": format === "llms" ? "text/plain; charset=utf-8" : "application/xml; charset=utf-8",
          "Cache-Control": "no-store",
          ...(preview && { "X-Robots-Tag": "noindex" }),
        },
      });
    } catch (error) {
      return unavailable(error);
    }
  };
}
