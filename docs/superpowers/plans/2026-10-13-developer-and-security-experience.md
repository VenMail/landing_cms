# Developer and Security Experience Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restore the complete security whitepaper, add an accurate developer gateway, and improve the public Platform API reference.

**Architecture:** The landing site owns the developer preview, developer gateway, and restored whitepaper. The application owns the rendered Platform API reference and exposes only `/api/v1/platform/` operations from its OpenAPI document. Static Node tests protect public claims and destinations; a Laravel feature test protects the public documentation boundary.

**Tech Stack:** Next.js pages router, React, Tailwind CSS, Node test runner, Laravel, Blade, PHPUnit.

---

### Task 1: Protect restored security and developer destinations

**Files:**
- Create: `tests/content/developer-experience.test.mjs`
- Modify: `src/pages/security-whitepaper.jsx`
- Modify: `src/components/PageSections/DevelopersSection.jsx`
- Create: `src/pages/developers.jsx`

- [ ] **Step 1: Write the failing test**

```js
test('security whitepaper remains printable and developer links use supported destinations', () => {
  const whitepaper = source('pages/security-whitepaper.jsx');
  const preview = source('components/PageSections/DevelopersSection.jsx');
  const developers = source('pages/developers.jsx');

  assert.match(whitepaper, /window\.print\(\)/);
  assert.match(whitepaper, /Security Whitepaper/);
  assert.match(preview, /href="\/developers"/);
  assert.match(developers, /https:\/\/m\.venmail\.io\/platform\/api\/docs/);
  assert.match(developers, /https:\/\/m\.venmail\.io\/docs\/agents/);
  assert.doesNotMatch(`${preview}\n${developers}`, /api\/v1\/send\/message|@venmail\/vsm|Real-time Webhooks/);
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test tests/content/developer-experience.test.mjs`

Expected: FAIL because the developer page does not exist and the current developer section still advertises obsolete endpoints and SDKs.

- [ ] **Step 3: Restore the long-form whitepaper and build the developer gateway**

Restore `src/pages/security-whitepaper.jsx` from Git revision `95bc4df1^` so the original long-form page, its responsive navigation, and `window.print()` PDF action return at `/security-whitepaper`.

Replace the home preview with a dark two-column section: an accurate `POST https://m.venmail.io/api/v1/agent/messages` request using bearer authentication, a direct `/developers` link, and a public Platform API link. Create `src/pages/developers.jsx` with the same code sample plus two cards linking to the public Platform and signed-in Agent API docs.

- [ ] **Step 4: Run the test to verify it passes**

Run: `node --test tests/content/developer-experience.test.mjs`

Expected: PASS with one passing test.

### Task 2: Make Platform API documentation easier to scan

**Files:**
- Create: `tests/Feature/PlatformApiDocsTest.php`
- Modify: `resources/views/platform/api-docs.blade.php`
- Modify: `app/Http/Controllers/PlatformApiDocsController.php`

- [ ] **Step 1: Write the failing test**

```php
public function test_platform_api_docs_only_exposes_platform_provisioning_operations(): void
{
    $this->get('/platform/api/docs')->assertOk()->assertSee('Platform Email API');

    $spec = $this->getJson('/platform/api/docs/spec')->assertOk()->json();

    foreach (array_keys($spec['paths']) as $path) {
        $this->assertStringStartsWith('/api/v1/platform/', $path);
    }
}
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `php artisan test tests/Feature/PlatformApiDocsTest.php`

Expected: FAIL because the route behavior is not currently covered.

- [ ] **Step 3: Refresh the Blade documentation shell without changing API behavior**

Keep native `href="#${id}"` sidebar anchors and the post-render hash handling required by the repository instructions. Improve the visual hierarchy with an introductory quickstart, a compact base URL/authentication card, resilient mobile navigation, endpoint method pills, and readable request/response code panels. Preserve the controller's platform-only filtering and explicit platform bearer scheme.

- [ ] **Step 4: Run the test to verify it passes**

Run: `php artisan test tests/Feature/PlatformApiDocsTest.php`

Expected: PASS with the response constrained to platform paths.

### Task 3: Verify the landing site and application documentation

**Files:**
- Modify: `tests/content/storage-disclosure.test.mjs` only if restoring the historic source removes current storage disclosures that remain required.

- [ ] **Step 1: Run landing content tests**

Run: `npm run test:content`

Expected: PASS with no content-policy regressions.

- [ ] **Step 2: Run the landing production build**

Run: `npm run build`

Expected: PASS after content validation, feed generation, and Next.js compilation.

- [ ] **Step 3: Run the targeted application test and production asset build**

Run: `php artisan test tests/Feature/PlatformApiDocsTest.php; yarn build`

Expected: PASS for the PHP test and TypeScript/Vite build.
