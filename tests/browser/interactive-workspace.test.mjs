import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.VENMAIL_PREVIEW_BASE_URL || 'http://127.0.0.1:3001';
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined;

for (const width of [1440, 390]) {
  test(`workspace actions stay in the visitor's page (${width}px)`, async () => {
    const browser = await chromium.launch({ headless: true, executablePath, args: ['--no-sandbox'] });
    try {
      const visitor = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await visitor.newPage();
      const unexpectedWrites = [];
      page.on('request', request => {
        const url = new URL(request.url());
        const analytics = url.hostname === 'www.google-analytics.com' || url.hostname.endsWith('.google-analytics.com');
        if (request.method() !== 'GET' && !analytics) unexpectedWrites.push(`${url.origin}${url.pathname}`);
      });
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      const workspace = page.locator('#workspace-preview');
      await workspace.getByRole('button', { name: 'Use suggestion' }).click();
      await workspace.getByRole('button', { name: 'Insert a snippet' }).click();
      assert.match(await workspace.locator('textarea').inputValue(), /Thank you for getting in touch/);
      await workspace.locator('textarea').fill('Private note for this visitor');
      await workspace.getByRole('button', { name: 'Save reply' }).click();
      await workspace.getByText('Your reply is saved here.').waitFor();
      assert.match(await workspace.innerText(), /Private note for this visitor/);

      const second = await browser.newContext({ viewport: { width, height: 900 } });
      const secondPage = await second.newPage();
      await secondPage.goto(base, { waitUntil: 'domcontentloaded' });
      assert.doesNotMatch(await secondPage.locator('#workspace-preview').innerText(), /Private note for this visitor/);
      await second.close();

      await workspace.getByRole('button', { name: 'Start over' }).click();
      if (width < 760) await workspace.getByRole('button', { name: 'Open mailbox navigation' }).click();
      await workspace.getByRole('button', { name: 'Sent', exact: true }).click();
      await workspace.getByRole('button', { name: /Your proposal is ready/ }).click();
      await workspace.getByText('2 recorded opens').waitFor();
      if (width < 760) await workspace.getByRole('button', { name: 'Open mailbox navigation' }).click();
      await workspace.getByRole('button', { name: 'Inbox', exact: true }).click();
      await workspace.getByLabel('Country').selectOption('ng');
      await workspace.getByRole('button', { name: /Invoice for this month/ }).click();
      assert.match(await workspace.innerText(), /75,000/);
      await workspace.getByLabel('Language').selectOption('fr');
      assert.match(await workspace.innerText(), /Facture de ce mois/);
      await page.reload({ waitUntil: 'domcontentloaded' });
      assert.equal(await workspace.getByLabel('Language').inputValue(), 'en');
      assert.doesNotMatch(await workspace.innerText(), /Private note for this visitor/);
      assert.deepEqual(unexpectedWrites, []);
      await visitor.close();
    } finally {
      await browser.close();
    }
  });
}
