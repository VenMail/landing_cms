import test from 'node:test';
import assert from 'node:assert/strict';
import { workspaceEvent } from '../../src/utils/workspaceEvents.mjs';

test('accepts only allowlisted workspace events from the actual frame and origin', () => {
  const frame = {};
  const base = { origin: 'https://m.venmail.io', source: frame, data: { type: 'venmail.workspace.event', action: 'message_search', query: 'private input' } };
  assert.equal(workspaceEvent(base, frame), 'message_search');
  assert.equal(workspaceEvent({ ...base, origin: 'https://other.example' }, frame), null);
  assert.equal(workspaceEvent({ ...base, source: {} }, frame), null);
  assert.equal(workspaceEvent({ ...base, data: { ...base.data, action: 'private input' } }, frame), null);
  assert.equal(workspaceEvent({ ...base, data: null }, frame), null);
  assert.equal(workspaceEvent(base, null), null);
});
