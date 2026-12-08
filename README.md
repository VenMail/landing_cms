## Venmail Landing

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy to Cloudflare

Pushes to `main` run `.github/workflows/deploy.yml`. GitHub Actions tests and builds the static export, syncs `out/` to Cloudflare R2, and deploys the Worker.

Configure these GitHub Actions secrets before deployment:

- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`
- `R2_ACCOUNT_ID`
- `R2_BUCKET`
- `CF_API_TOKEN`

Set `R2_ENDPOINT` only when the account requires a jurisdiction-specific endpoint. Run the workflow manually with `workflow_dispatch` when needed.

## EmDash blog

Set these server-side build variables to connect the separate EmDash app.

| Variable | Value |
| --- | --- |
| `EMDASH_BLOG_URL` | EmDash Worker origin, or `http://localhost:4321` during local development |
| `EMDASH_BLOG_TOKEN` | Same secret as the CMS Worker's `VENMAIL_BLOG_EXPORT_TOKEN` |

Use `.env.local` for local development and environment secrets in CI. Keep
both values unset to build only the existing guides. When configured, a CMS
error or duplicate slug fails the build so an incomplete archive cannot ship.

`npm run build` fetches published posts once and uses that snapshot for the
archive, article routes, sitemap, and RSS. Publish or unpublish in EmDash, then
run the landing deploy for the corresponding environment to update the public
site. Apply production and staging configuration separately. The checked-in
deploy job is disabled. Before enabling CMS unpublishing in production, verify
that the active R2 upload process removes HTML for routes absent from the new
export.

For a private review build, set `NEXT_PUBLIC_VENMAIL_NOINDEX=1`. Serve private
reviews behind authentication. This flag adds page-level noindex and keeps the
sitemap, RSS and blog discovery file empty of indexable entries.

An indexable build with EmDash content also requires
`EMDASH_BLOG_APPROVALS_PATH`, the path to a private JSON file mapping approved
post slugs to their SHA-256 content hashes. Keep it outside public assets.
After reviewing the live revision and verifying its product claims, use the
hash reported by the build to record approval. A changed post needs a new
review. Check the [blog discovery runbook](docs/blog-discovery.md) before deploy.
