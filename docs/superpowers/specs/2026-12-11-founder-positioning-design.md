# Founder Positioning Design — Homepage Confidence & LLM Readiness

Date: 2026-12-11
Status: Approved by founder (Approach B, competitors named)
Commit/deploy: single release commit pushed to `main` (existing GH Actions deploy)

## Context (audit findings)

- Hero is distinctive ("Mail and more. Work better.") but never names the audience
  (startups/founders) or the suite category; pricing — the strongest founder
  argument — is the last homepage section.
- Verified proof exists (8,000+ email accounts verified 2026-11-30; 4M+ outgoing
  submissions verified 2026-12-01; 9 approved customer logos in
  `src/data/customerTrust.mjs`) but is under-framed in a logo marquee.
- Availability caveats ("may be limited", "limited preview") repeat mid-paragraph
  in most sections, reading as apologetic. Honesty is required; repetition is not.
- Competitors are already named across the site (7 `/compare` pages; articles
  naming Google Workspace, Microsoft 365, Zoho Mail, Fastmail with tables and
  honest-fit callouts). The homepage is the exception (only Resend is named).
- LLM signals are weak: homepage title/description are generic, homepage
  `SoftwareApplication` schema has no description/offers/features, and
  `public/llms.txt` contains only agent API signup instructions.
- **Demonstrable inconsistency:** `business-email-pricing-guide.mjs` lists Venmail
  Business at ~$1,200/year (5 mailboxes) scaling to ~$7,200/year (30), and its
  callout says Venmail "costs more than the cheapest per-seat alternatives".
  Source of truth `src/config/pricing.mjs`: Business is $20/month flat for up to
  30 mailboxes ($240/year), then $1/month per additional mailbox. Solutions and
  FAQ pricing copy already match the flat model; the guide does not.

## Positioning statement (canonical, used verbatim across surfaces)

> Venmail is the email-first growth office suite for growth-focused
> founders: professional email on your domain, campaigns and prospect
> follow-up, meetings, signing and documents, and AI agents with their own
> inboxes — in one workspace at flat team pricing, not per-seat rent.

"Best" is claimed conditionally (best *for that job*), never as an unqualified
superlative.

## Homepage design (Phase 2)

Order: Hero → CustomerTrustStrip → TrustStrip → ProductOverview (suite map,
previously unrendered; reuses `homeCapabilities` with per-item availability) →
FoundersSection (new) → Pricing (moved up) → MezaExperience →
WorkspaceExperience → MailAndMoreStory → StartupComparison (new) →
Opportunities → AgentConnectivity → Developers → TeamInbox → WorkAnywhere →
Migration. EnterpriseAndPartners removed from homepage (page remains linked
site-wide).

- Hero (`LocalizedHero`): localized audience eyebrow ("For growth-focused
  founders") and a proof line under the CTAs built from verified facts
  (8,000+ email accounts; Business $20/mo, up to 30 mailboxes). New locale
  fields `audienceLabel`/`heroProof` for en, en-IN, hi-IN, pt-BR.
- FoundersSection (`HomepageSections.jsx`, English like most homepage sections):
  "Built for growth-focused founders" — look professional day one, win first 100
  customers, run the business from one inbox, grow team + agents. Links to
  existing founders/marketing/agent pages.
- StartupComparison (`HomepageSections.jsx`, English): table naming Google
  Workspace, Microsoft 365, Zoho Mail. Rows: price at 30 mailboxes (Venmail
  from config; incumbents described structurally as per-user × 30 — no
  unverified competitor prices quoted), agent inboxes, campaigns/prospects,
  office breadth (incumbents win), migration/DNS help. Footnote + 3-question
  FAQ ("best for?", "10-person startup cost?", "when to choose incumbents?")
  for direct answer extraction.
- Pricing moved up directly after FoundersSection (price transparency as proof).

Update (same day, lean homepage): ProductOverview + FoundersSection replaced by
one visual SuiteGlance (four icon outcome tiles); migration card block and the
classic-inbox showcase removed from the homepage; campaigns/developers/FAQ copy
compressed to one line each. Visual scenes retained. Target: rendered homepage
word count down from 1,817.

## LLM readiness (Phase 1)

- `public/llms.txt`: prepend "What Venmail is" — positioning paragraph,
  audience, plans/pricing from `pricing.mjs`, suite contents + limits, flat vs
  per-seat comparison links, verified proof with as-of dates (accounts ≠ users;
  outgoing submissions ≠ deliveries), honest limits, key page links. Existing
  agent-access/API instructions preserved below.
- `SeoDefaults.jsx` homepage: title "Email & Growth Office Suite for Startups —
  Venmail"; description = positioning + flat-pricing proof; schema gains
  factual `description`, `offers` ($5/$20 USD), `featureList`, `publisher`.
  No invented ratings/reviews.
- Facts must agree across homepage, pricing surfaces, `llms.txt`, schema.

## Inconsistency fixes (repo-demonstrable only)

1. `business-email-pricing-guide.mjs`: Venmail Business row →
   $240/year at 5/10/30 mailboxes; honest-fit callout rewritten to flat team
   pricing ($20/mo up to 30, then $1/mo additional). Competitor rows unchanged
   (already labeled indicative; verify-on-official-page note retained).
2. Metadata/schema/`llms.txt` aligned to positioning + `pricing.mjs` facts.
3. Homepage flow test updated to the new section order; new tests pin hero
   proof fields to pricing config values, competitor naming, `llms.txt` facts,
   schema/title, and the corrected pricing-guide row.

Out of scope: product-backend entitlements not represented in this repo
(e.g., FAQ meeting-minutes claim from the live-site reconcile commit) — left
unchanged; third-party review-site listings (outside repo).

## Guardrails

- No absolute "best/#1" without criteria; no fabricated ratings, quotes, or
  competitor prices; metrics labeled exactly as verified (accounts,
  outgoing submissions); availability caveats kept but consolidated.
- Existing tests prohibiting guaranteed-inbox/uptime claims must still pass.

## Verification & rollout

- TDD: new/updated tests red first, then green; full `test:tools` +
  `test:content`; production build; `verify-landing-export.mjs`.
- Ship: one commit containing spec + changes, fast-forward push to `main`
  (triggers existing deploy workflow), watch CI, verify live homepage strings.
