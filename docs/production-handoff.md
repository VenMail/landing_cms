# Venmail production handoff

Use the [VenMail/landing_cms repository](https://github.com/VenMail/landing_cms).
The landing site and EmDash deploy together. The repo owner needs zero CMS
environment variables. Cloudflare connects the Worker to D1 for posts, R2 for
uploads, and KV for sessions. Staging and production use separate resources.

GitHub Actions currently publishes the static R2 export on pushes to `main`.
Complete the Cloudflare staging rehearsal, confirm first-admin protection, and
switch off that legacy workflow before the combined Worker takes over the
production routes. Both workflows target the production Worker.

## Connect the repository in Cloudflare

| Target | Worker | Git branch | Deploy command |
| --- | --- | --- | --- |
| Staging | `venmail-worker-staging` | `staging` | `npm run deploy:worker:staging` |
| Production | `venmail-worker` | The approved production branch | `npm run deploy:worker` |

1. In Cloudflare Workers Builds, authorize the GitHub repo and connect the target
   branch to its Worker. Use the repo root and Node 24. Set the build command to
   `npm ci --prefix apps/emdash`; let Cloudflare install the root dependencies
   from the root lockfile. If automatic dependency installation is disabled, use
   `npm ci && npm ci --prefix apps/emdash` as the build command.
2. Activate R2 on the account. Confirm that the build identity can create or bind
   the named D1 databases, R2 buckets, and Worker-specific session KV namespaces.
   Wrangler can provision these on first deploy. The production identity also
   needs access to the `venmail.io` zone and its existing Worker routes.
3. Protect the first EmDash setup with Cloudflare Access. On the staging
   `workers.dev` subdomain, use its Access setting. For production, set Access
   rules for `/_emdash/admin/setup*` and `/_emdash/api/setup*` before activation.
   The first person to complete setup becomes Admin. Open the CMS on its final
   hostname, register the first passkey, and invite the editors from EmDash.
4. Rehearse the staging release before connecting production. Use the
   [crawl and publish checks](blog-discovery.md). Production also runs the
   existing live pricing preflight before the upload.

Cloudflare's first-time setup requires GitHub and Cloudflare account access.
R2 activation, provisioning permissions, and live plan limits need confirmation
in the owner’s account. See [Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
and [Wrangler provisioning](https://developers.cloudflare.com/changelog/post/2025-10-24-automatic-resource-provisioning/).

## Publish an article

Contributors write drafts. An Editor or Admin reviews the post, saves a draft
revision, then chooses **Publish** or **Schedule**. The Worker records the
reviewer's approval for that exact revision. After publishing, the post
appears on `/blog` and its own URL. Production also includes indexable posts in
the sitemap and RSS feed. Subsequent draft edits leave the approved article
visible until a reviewer publishes the new revision. Unpublishing removes the
post from discovery and returns HTTP 404 at its URL.

The CMS starts with an empty posts collection. Posts, accounts, and media
created in the former standalone CMS stay in its storage until explicitly
migrated. The 82 existing guides remain in the landing repo and ship as static
HTML. Keep the current Worker release available for rollback. A Worker rollback
does not roll back CMS data.
