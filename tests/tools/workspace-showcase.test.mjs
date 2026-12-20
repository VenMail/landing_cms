import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');

test('the signing illustration and replay actions use the square marketing control shape', async () => {
  const art = await read('src/components/home/FeatureScenes.jsx');
  const signing = art.slice(art.indexOf('export function SigningScene'), art.indexOf('export function CampaignScene'));
  assert.match(signing, /data-showcase-action[^>]+bg-\[#a34127\][^>]*>[\s\S]*?Review &amp; Sign Document/);
  const styles = await read('src/styles/globals.css');
  assert.match(styles, /\[data-showcase-action\][^{]*\{[^}]*border-radius:\s*0/);
  assert.doesNotMatch(styles, /:not\(\.product-workflow-demo \*\)/);
});

test('the shared inbox example is mounted at the team inbox section with customer case history', async () => {
  const home = await read('src/pages/index.jsx');
  assert.match(home, /id="team-inbox"[\s\S]*?<SharedInboxScene\s*\/>/);
  const art = await read('src/components/home/SharedInboxScene.jsx');
  assert.match(art, /export function SharedInboxScene/);
  assert.match(art, /Last rating/);
  assert.match(art, /Recent cases/);
  assert.match(art, /Rated \{item\.rating\.score\}\/5/);
  assert.match(art, /UserRound/);
  assert.match(art, /Support inbox/);
  assert.doesNotMatch(art, /Sample support inbox/);
  assert.doesNotMatch(art, />Example (?:data|summary|invitation|workflow)|Example (?:responses|conversation) ·/);
});

test('the shared conversation requests a summary and keeps team triage local to the demo', async () => {
  const scene = await read('src/components/home/SharedInboxScene.jsx');
  const data = await import('../../src/components/home/sharedInboxCases.mjs');
  const fixtures = data.supportCases;
  assert.equal(data.queueCases(fixtures, 'all').length, 2);
  assert.deepEqual(data.queueCases(fixtures, 'unclaimed').map(row => row.id), ['delivery']);
  const claimed = data.updateCase(fixtures, 'delivery', 'claim');
  assert.equal(data.queueCases(claimed, 'mine').length, 2);
  const resolved = data.updateCase(claimed, 'delivery', 'resolve');
  assert.deepEqual(data.queueCases(resolved, 'all').map(row => row.id), ['invoice']);
  assert.equal(fixtures[0].status, 'Open');
  assert.match(scene, /Summarize/);
  assert.match(scene, /Refresh/);
  assert.match(scene, /Mine and unclaimed/);
  assert.match(scene, /Assigned to you/);
  assert.doesNotMatch(scene, /fetch\s*\(|axios\./);
});

test('the personal workspace replay shows the agenda alongside recent mail and Ask Meza', async () => {
  const replay = await read('src/components/home/WorkflowReplay.jsx');
  for (const label of ['Today’s meetings','Open calendar','Recent mail','New mail','Ask Meza']) assert.ok(replay.includes(label), label);
});

test('the mailbox replay depicts the current searchable workspace and its views', async () => {
  const art = await read('src/components/home/WorkflowReplay.jsx');
  for (const label of ['Inbox', 'Changes', 'Tracked', 'Search mail and files', 'Recent mail']) assert.ok(art.includes(label), label);
  assert.match(art, /type="search"/);
  assert.ok((art.match(/bg-\[#292b25\]/g) || []).length >= 3, 'personal mail primary actions use charcoal');
  assert.doesNotMatch(art, /bg-\[#a34127\][^"']*text-white/, 'rust is reserved for the signing invitation');
  assert.doesNotMatch(art, /grid-cols-\[46px_1fr_1\.05fr\]/);
});

test('New mail matches the classic compose colors at wide and narrow sizes', async () => {
  const art = await read('src/components/home/WorkflowReplay.jsx');
  const styles = await read('src/styles/globals.css');
  assert.match(art, /<button[^>]*[\s\S]*?className="replay-compose [^"]*text-white[^"]*"[^>]*>[\s\S]*?New mail<\/button>/);
  assert.match(styles, /\.replay-compose\s*\{[^}]*linear-gradient\(135deg,\s*#f05a28,\s*#ff7849\)/i);
  assert.match(styles, /@container mailbox-example[^{}]*\{[\s\S]*?\.replay-compose\s*\{[^}]*background:\s*#b84018/i);
  assert.match(styles, /\.replay-compose:hover\s*\{[^}]*background:\s*#963412/i);
});

test('narrow mailbox examples show the selected conversation before the inbox', async () => {
  const art = await read('src/components/home/WorkflowReplay.jsx');
  const styles = await read('src/styles/globals.css');
  assert.match(art, /data-detail-open/);
  assert.match(art, /Back to mail/);
  assert.match(styles, /@container[^{}]*\(max-width:[^)]+\)[\s\S]*?\[data-detail-open\][^{}]*[^{]+\{[^}]*display:\s*none/);
});
