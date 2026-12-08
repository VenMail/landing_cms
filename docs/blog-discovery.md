# Blog discovery and release checks

The landing repo owns `https://venmail.io/blog` and `/blog/<slug>`. Next.js exports the archive, numbered pages, article HTML, and discovery files. The landing Worker serves them from R2. EmDash stays in its own repo and provides published revisions over its authenticated export. Topic filters remain available and use noindex to avoid indexing many versions of the same article list. Existing guide URLs stay stable.

## Validate before a release

1. Run `npm run test:content`, `npm run test:tools`, and `npm run validate:content`.
2. Run `npm run build`, then `npm run verify:blog`. The verifier reads the output through the Worker and checks the archive graph, canonical URLs, article schema, sitemap, feed, internal links, redirects, and missing pages. The build also checks the existing pricing gate.
3. For a preview, set `NEXT_PUBLIC_VENMAIL_NOINDEX=1` and run `npm run verify:blog -- --preview` after the build. Use hosting authentication if the preview contains private work. Search engine directives do not restrict access.
4. Review facts against product-owner proof before putting a CMS post in the private approval file. Never place the approval file, the research package, internal proofs, or credentials under `public/`. Confirm that EmDash sample posts have been removed from the production CMS.
5. Keep the public HTML, sitemap, RSS, `blog/llms.txt`, and `blog/routes.json` from the same release. The route file tells the Worker which article and archive routes it may serve, even if R2 still contains older objects. Retain the prior artifact and roll back the Worker and matching files together.

## Owner checks after an authorized deploy

- Fetch `/robots.txt`, `/sitemap.xml`, `/rss.xml`, `/blog/llms.txt`, `/blog`, `/blog/page/2`, a published guide, and a missing path. Inspect raw response headers and source with `curl -sS -D headers.txt -o page.html "$URL"`. Verify the first response and the final URL for the www, slash, and .html variants. Check missing and removed article URLs return 404.
- Confirm public pages receive complete HTML and a canonical on `venmail.io`. Compare a representative response from the CDN with the expected release output. Check for unexpected challenges, redirects, `noindex`, or cache entries. Exclude CMS/admin/API routes from any crawler exceptions. [Cloudflare verified bots](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/)
- Review Cloudflare WAF, bot challenges, rate limits, and AI Crawl Control. Verify actual provider identities using official methods and check real 403, 429, and 5xx responses in the permitted logs. Record crawler permissions separately from observed delivery. Keep training policy with the owner. [OpenAI crawlers](https://developers.openai.com/api/docs/bots) · [Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- With approved account access, verify the production property in Google Search Console and Bing Webmaster Tools, then submit `https://venmail.io/sitemap.xml`. Use URL Inspection on the archive and a published article. Record observed indexing separately from sitemap submission. [Google sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Bing URL Inspection](https://blogs.bing.com/webmaster/2020/9/Introducing-the-Bing-Webmaster-Tools-URL-Inspection-Tool/)
- Measure field performance once traffic is available. Use mobile p75 targets of LCP ≤ 2.5 s, INP ≤ 200 ms, and CLS ≤ 0.1. A local viewport check does not measure field performance. [Google Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)

## Task handoff

| Task | Status | Local evidence and remaining work |
| --- | --- | --- |
| BLOG-00 / BLOG-01 | Done locally | Existing Next.js and Worker routes retained. The export check covers public routes, aliases, and 404s. |
| BLOG-02 / BLOG-03 | Partial | Published data uses a public field projection. The supplied ZIP counts and joins were checked in place. The CMS content hash gate requires explicit review before an indexable build. Durable research import and product fact verification still need the editorial workflow and owner-approved evidence. |
| BLOG-04 / BLOG-05 | Done locally | Archive pagination, article markup, robots rules, discovery files, and preview exclusion verified. Root and CDN settings need owner confirmation. |
| BLOG-06 | Blocked on policy | Consent and attribution requirements need owner confirmation before changing the existing analytics. |
| BLOG-07 | Partial | The blog check is wired into existing CI. The wider export checker has a known homepage-copy assertion failure on the baseline. |
| BLOG-08 / BLOG-09 | Done for existing pages | Article and breadcrumb JSON-LD, RSS, and a scoped agent reading list verified. |
| BLOG-11 / BLOG-15 | Blocked on production access | Run the owner checks above after deployment. |
| BLOG-10 / BLOG-12–14 / BLOG-16–19 | Later | Template expansion, IndexNow, benchmarks, distribution, and product work are outside this crawl-readiness pass. |
