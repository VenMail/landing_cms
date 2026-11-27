# Developer and Security Experience Design

## Goal

Restore the complete security whitepaper and make Venmail's developer entry points feel deliberate, technical, and trustworthy.

## Chosen approach

Use a restrained, code-first developer gateway rather than a decorative marketing section.

- The home-page developer section becomes a compact preview with one accurate request example and a link to a dedicated `/developers` page.
- The dedicated page separates Platform provisioning from the signed-in Agent API so authentication expectations are unambiguous.
- The public Platform API reference becomes a focused documentation surface: fixed brand header, searchable-looking hierarchy, an explicit quickstart, endpoint navigation, and legible request and response blocks.
- `/security-whitepaper` restores the February 2026 long-form document and its browser-native PDF print action. The footer link remains canonical at that route.

## Alternatives considered

1. Refresh only the current home-page section. This is fast but leaves no full developer destination and does not improve the API reference.
2. Publish a generic marketing page with unverified SDK, webhook, and delivery claims. This is visually simple but conflicts with the current contract.
3. Build the two-path developer gateway and refresh the reference experience. This is the selected option because it makes the distinction between public provisioning and account-scoped Agent operations clear.

## Information architecture

`/developers` has a concise hero, the primary send-message example, and two destination cards:

- Platform Email API: public documentation for partner provisioning with platform credentials.
- Agent API: sign-in-required documentation for account-scoped agents.

The landing preview links to `/developers` and the Platform Email API reference. It does not advertise SDKs, webhooks, read receipts, delivery events, or endpoints that the checked-in backend contract does not provide.

## Safety and recovery

The restored whitepaper is a browser-printable document, not a static PDF download. It stays on the existing canonical route, preserving every current footer and sitemap link. Developer links use the established public Platform API route and the established signed-in Agent API route.

## Verification

- Content tests assert the restored whitepaper provides the print action and that developer pages only link to approved API destinations.
- A Laravel feature test asserts the public Platform API docs route renders and its specification contains only platform-provisioning paths.
- Run the landing content suite, the targeted Laravel test, and production builds in both repositories.
