# Blog discovery checks

Run these checks on the combined Worker before promotion. For a local check,
run `npm run preview:worker` from the repo root. Run `npm run test:content`,
`npm run test:tools`, and `npm run validate:content` before a release. Check
product claims against owner-approved evidence before publishing. Keep private
review material outside the deployed assets.

1. Open `/blog`, page 2, a topic filter, and an existing guide. Check the archive
   links, styles, navigation, and canonical URLs. Topic pages carry
   `noindex, follow`.
2. In `/_emdash/admin/`, create a draft, save a revision, and verify its article
   URL returns HTTP 404. Publish it as Editor or Admin and check that the article
   text and its archive link appear in the raw HTML. Check that preview hosts
   return `X-Robots-Tag: noindex`.
3. Edit the post as a draft and verify that the previous approved version
   remains public. Publish the update and confirm the new text appears.
   Unpublish, check for HTTP 404, and confirm the archive link disappears.
4. On production, fetch `/robots.txt`, `/sitemap.xml`, `/rss.xml`, and
   `/blog/llms.txt`. Check that an indexable post appears after publishing and
   drops out after unpublishing. Confirm that staging feeds carry no indexable
   URLs and that canonical article links point to `https://venmail.io`.
5. Check that `www`, trailing-slash, and `.html` variants redirect to their
   canonical page, preserving query parameters. Check real 404s for missing
   paths. Review article metadata and JSON-LD in the initial response.

## Owner checks after an authorized deploy

- Verify the apex and www routes in Cloudflare. Confirm the CDN returns the
  expected HTML, canonicals, and status codes without unexpected challenges,
  cached drafts, or `noindex`. Keep CMS and API routes out of crawler exceptions.
  [Cloudflare verified bots](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/)
- Check Cloudflare WAF, bot challenges, rate limits, and AI Crawl Control.
  Verify search crawler identities and review 403, 429, and 5xx responses in the
  permitted logs. Record crawler permissions separately from delivery.
  [OpenAI crawlers](https://developers.openai.com/api/docs/bots) · [Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- Submit the production sitemap in Google Search Console and Bing Webmaster
  Tools. Use URL Inspection on the archive and a published article. Record
  observed indexing separately from sitemap submission.
  [Google sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Bing URL Inspection](https://blogs.bing.com/webmaster/2020/9/Introducing-the-Bing-Webmaster-Tools-URL-Inspection-Tool/)
- Measure mobile field performance at the 75th percentile after rollout. Use
  LCP ≤ 2.5 s, INP ≤ 200 ms, and CLS ≤ 0.1.
  [Google Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)

## Task handoff

| Tasks | Verification and remaining work |
| --- | --- |
| BLOG-00–05, BLOG-08–09 | Existing routes, public article HTML and JSON-LD, revision approval, preview exclusion, and discovery checked locally. Durable research import and product fact approval remain editorial work. |
| BLOG-06 | Consent and attribution policy still needs owner confirmation before analytics changes. |
| BLOG-07 | Combined build and local routing checks passed. The older landing export checker still expects the previous homepage copy. |
| BLOG-11 and BLOG-15 | Verify production crawler delivery and indexing using the checks above. |
| BLOG-10, BLOG-12–14, BLOG-16–19 | Template expansion, IndexNow, benchmarks, distribution, and product work remain later tasks. |

The legacy verification command `npm run verify:blog` checks the previous static
export. Combined Worker verification uses HTTP against the running Worker.
