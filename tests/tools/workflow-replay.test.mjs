import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const readSource = path => readFile(new URL(path, import.meta.url), 'utf8');

test('homepage replaces the repeated AI screenshot with one interactive workflow replay', async () => {
  const story = await readSource('../../src/components/home/MailAndMoreStory.jsx');
  assert.doesNotMatch(story, /ai-overview-staging\.png/);
  assert.match(story, /WorkflowReplay/);
  assert.equal((story.match(/<WorkflowReplay\b/g) || []).length, 1);
});

test('workflow steps follow an incoming message through reviewed follow-up', async () => {
  const { workflowSteps, workflowStepAt } = await import('../../src/components/home/replaySteps.mjs');
  assert.deepEqual(workflowSteps.map(step => step.id), ['incoming', 'reply', 'leads', 'follow-up']);
  assert.ok(workflowSteps.every(step => step.title && !('detail' in step)));
  assert.equal(workflowStepAt(-1), workflowSteps[0]);
  assert.equal(workflowStepAt(999), workflowSteps.at(-1));
  assert.equal(workflowStepAt(1), workflowSteps[1]);
  const replay = await readSource('../../src/components/home/WorkflowReplay.jsx');
  assert.match(replay, /you@yourdomain\.com/i);
  assert.match(replay, /className="sr-only" aria-live="polite">\{step\.title\}/);
});

test('draft examples identify the work and retain the actual review action', async () => {
  const scenes = await readSource('../../src/components/home/FeatureScenes.jsx');
  const mail = await readSource('../../src/pages/product/mail.jsx');
  const automation = await readSource('../../src/pages/product/email-automation.jsx');
  assert.match(scenes, /3 follow-up drafts/);
  assert.match(scenes, /Review drafts/);
  assert.doesNotMatch(scenes, /review before sending|mailbox context reviewed|prepared.*?for your review/i);
  assert.doesNotMatch(mail + automation, /review (it|each message) before sending/i);
});

test('replay exposes mailbox controls and reduced-motion handling', async () => {
  const replay = await readSource('../../src/components/home/WorkflowReplay.jsx');
  assert.match(replay, /<button\b/);
  assert.match(replay, /aria-pressed/);
  assert.match(replay, /focus-visible/);
  assert.match(replay, /prefers-reduced-motion/);
  assert.match(replay, /aria-label="Mailbox views"/);
  assert.doesNotMatch(replay, /ai-overview-staging\.png/);
});


test('reply and follow-up present the real send flow without demo narration', async () => {
  const replay = await readSource('../../src/components/home/WorkflowReplay.jsx');
  assert.match(replay, /Edit reply/);
  assert.match(replay, /Message sent\./);
  assert.doesNotMatch(replay, /No email (?:will be|was) sent\.|aria-describedby=\{sendNote\}/);
  assert.doesNotMatch(replay, /Illustration only|Example only|Example sent|> Example data</);
  assert.match(replay, /Restart workflow replay/);
});

test('message reader and reply demo preserve editable reviewed example flow', async () => {
  const replay = await readSource('../../src/components/home/WorkflowReplay.jsx');
  assert.match(replay, /aria-label="Message reader"/);
  assert.match(replay, /Suggested replies/);
  assert.match(replay, /<textarea[\s\S]*?onChange=/);
  assert.match(replay, /Review reply/);
  assert.match(replay, /Send reply/);
  assert.match(replay, /Message sent\./);
  assert.doesNotMatch(replay, /No email (?:will be|was) sent/);
  assert.match(replay, /focus-visible/);
  assert.match(replay, /prefers-reduced-motion/);
});

test('automatic replay visits review and simulated send for both messages before restarting', async () => {
  const { replayNext } = await import('../../src/components/home/replaySteps.mjs');
  const expected = [
    { index: 0, phase: 'draft' }, { index: 1, phase: 'draft' },
    { index: 1, phase: 'compose' }, { index: 1, phase: 'sending' },
    { index: 1, phase: 'sent' }, { index: 2, phase: 'draft' },
    { index: 3, phase: 'draft' }, { index: 3, phase: 'compose' },
    { index: 3, phase: 'sending' }, { index: 3, phase: 'sent' },
    { index: 0, phase: 'draft' },
  ];
  let state = expected[0];
  for (const next of expected.slice(1)) {
    state = replayNext(state);
    assert.deepEqual(state, next);
  }
});
