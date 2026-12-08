# Venmail Landing

The combined Worker serves the Next.js landing export, the existing guides, and
EmDash from this repository. Editors publish through `/_emdash/admin/`. CMS
articles appear on `/blog` without a site rebuild.

With Node 24 installed, start the complete local site:

```bash
npm ci
npm ci --prefix apps/emdash
npm run preview:worker
```

Open [the site](http://localhost:8788), [the blog](http://localhost:8788/blog),
or [EmDash setup](http://localhost:8788/_emdash/admin/setup). Setup creates a
local passkey account. Wrangler emulates D1, R2, KV, and Durable Objects locally.

See the [production handoff](docs/production-handoff.md) for the Cloudflare
connection, first-admin setup, and release commands. GitHub Actions continues to publish the static R2 export from `main` until the
Cloudflare Worker cutover.

Run `npm run dev` to work on Next.js pages alone at [localhost:3001](http://localhost:3001).
