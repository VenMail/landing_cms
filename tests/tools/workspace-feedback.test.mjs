import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../../src/components/home/WorkspaceExperience.jsx', import.meta.url), 'utf8');

test('feedback requires a rating and offers optional comment and follow-up email', () => {
  assert.match(source, /\[1,2,3,4,5\]\.map/);
  assert.match(source, /name="workspace-rating"[^>]*required/);
  assert.match(source, /disabled=\{sending \|\| !rating\}/);
  assert.match(source, /Comment <span[^>]*>\(optional\)/);
  assert.match(source, /Email for follow-up <span[^>]*>\(optional\)/);
  assert.doesNotMatch(source, /name="(?:reason|workspace-reason)"|interested_later|looking_elsewhere|speak_to_us/);
});

test('feedback submission sends rating with optional fields', () => {
  assert.match(source, /JSON\.stringify\(\{ request_key: requestKey\.current, email: email\.trim\(\) \|\| null, reason: 'rating_feedback', rating, details: details\.trim\(\) \|\| null \}\)/);
});
