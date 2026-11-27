# Landing repair handoff

Work is on `codex/landing-growth-repairs`, uncommitted. No push or deployment performed. All pre-existing untracked files are preserved, including `src/pages/enterprise-west-africa.jsx`. The user's existing pricing sentence about hosting region remains verbatim in `src/pages/pricing.jsx`.

## Root causes and changes

- SEO lived in `_document.js`, which cannot provide page-level Next head merging, and homepage/pricing omitted titles and canonicals. `SeoDefaults.jsx`, `_app.js`, `_document.js`, and metadata keys in existing pages now provide one default title/description/apex canonical with page overrides. Static Worker now redirects www to apex while retaining attribution parameters and existing path/404 behavior.
- Duplicated pricing arrays and a large hand-maintained feature matrix diverged from backend entitlements. `src/config/pricing.mjs` and `PageSections/PricingPlans.jsx` provide Startup 7/67.20, Business 23.50/225.60, Enterprise 99/950.40, and separate Custom Storage 20/200 USD monthly/yearly references. Available managed regions and valid selected regional amounts come from `https://m.venmail.io/api/public/pricing/data-regions`. Failure falls back to clearly labeled base amounts and checkout confirmation. Custom storage provider charges are separate.
- Pricing and comparison plan links now carry `type=business&plan=startup|business|enterprise|custom&billing=monthly|yearly` and optional `region=ng|za|eu`, coordinated with signup agent. Free personal venia.cloud and the 14-day individual demo are distinguished from paid custom-domain workspaces. Related CTA copy no longer promises free business provisioning. No per-seat comparison is claimed to be a live competitor quote; calculator values are labeled illustrative.
- Remotion interpolations clamped only the right boundary, allowing negative counts/progress before their animation start. Both sides are clamped; growth state is isolated and tested across frames 0–260. Rewrite advertising was present in comparison/feature copy and two animated demo scenes, now replaced with summaries/templates.
- Placeholder homepage social proof had broken images and unsupported identities, metrics and badges. The section is no longer rendered. The security whitepaper, Privacy Policy, AI Principles, DPA security declarations, and repeated footer/solution claims no longer assert blanket E2EE, audits, certifications or automatic regulatory compliance. They disclose server-readable email analysis and Groq processing of messages and extracted attachment text; mailbox storage placement is separate from application/AI processing.

## Verification

- `npm run test:tools`: 19 passed, including www redirects, genuine missing-page HTTP errors, attribution preservation, offer parameter validation, runtime quote acceptance/fallback, authoritative annual totals, and animation bounds.
- `npm run test:content`: 14 passed; content validator: 82 published articles, all seed coverage valid.
- `node scripts/verify-landing-syntax.cjs`: all 143 source modules parsed/transformed with installed Next SWC, no empty source files.
- `git diff --check`: no whitespace errors (Git emits existing LF/CRLF conversion warnings).
- `npm run build`: prebuild validation/feeds passed; webpack failed writing cache/output with ENOSPC. C: reached zero free space. Cache cleanup attempts were rejected by automatic approval review with only “blocked by policy”; no alternate deletion or bypass attempted. Partial new test file from that event was repaired and its tests then passed.
- CUA preview returned “No browser is available”. No claim of visual or completed export QA. Existing `out` files must not be treated as proof of this build.

## Release

Review the source changes together with the app signup parser. Then use the existing `.github/workflows/deploy.yml` main-branch push/dispatch flow: Node 20, content/tools tests, Next static build, export verification, R2 sync, Worker deploy. Added `node scripts/verify-landing-export.mjs` after build and before upload to assert homepage/pricing/trust titles, descriptions and canonicals, all paid signup links, personal signup distinction and Groq disclosure. Do not manually build on production. No production containers need restarting.

After CI succeeds, verify apex/www paths and query retention, metadata in raw served HTML, mobile/desktop pricing, monthly/yearly and region selection (including failed API fallback), then signup plan intent without completing payment. Full static export and visual review are still required before claiming release readiness.

Remaining scope notes: existing legal obligations for retention, notification and audits were preserved rather than silently removed; owner should establish their operational evidence. Existing other testimonial `Testimonial.jsx` (Stefan Riuki/Thia, separate from the confirmed placeholder narrative) was left unchanged because provenance was not established either way. Existing untracked enterprise page and its copy are owner work. Security certifications are not inferred from storage vendors.
