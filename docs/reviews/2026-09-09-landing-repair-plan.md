# Landing acquisition repairs

The user authorized implementing the growth review recommendations. This plan is limited to truthful offers, working signup intent, discovery metadata and the observed animation defect; no redesign, new testimonial, publication or deployment.

Root causes: page metadata was placed in `_document` and omitted a title; static hosting's Worker normalized paths but not hostnames; independent pricing arrays diverged from backend quotes; signup URLs discarded selections; the growth animation extrapolated before its start; placeholder quotes and broad privacy/security assertions were rendered as verified facts.

- [x] Reproduce hostname redirect and metadata/animation defects; add behavior tests for URL intent and authoritative quote selection.
- [x] Add shared safe SEO defaults with page-level overrides and apex Worker redirect retaining query/path semantics.
- [x] Consolidate pricing amounts and pass validated plan/billing/region intent; consume public regional quotes, distinguish personal/demo from paid domains, preserve existing hosting-region wording.
- [x] Clamp pre-start animation values; remove placeholder social proof and retired rewrite claims.
- [x] Replace unsupported blanket encryption/certification assertions with scoped service-processing information, including Groq mail analysis; retain contractual obligations outside corrected claims.
- [ ] Run existing content/tools tests, new behavior tests, production static build and preview exported pages. Document deployment through existing main-branch R2/Worker CI only. Do not commit/push/deploy.

19 tools tests and 14 content tests pass; all 143 source modules parse/transform with installed Next SWC. Local build reached webpack compilation, then failed with ENOSPC on C:. Automatic approval review rejected generated cache cleanup; no bypass attempted. CI now verifies exported titles, canonical URLs, descriptions, signup plan links, and Groq disclosure before upload. Full build/export and visual preview remain pending; see implementation handoff.
