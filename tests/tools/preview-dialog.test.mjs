import assert from 'node:assert/strict';
import test from 'node:test';
import { keepPreviewFocus } from '../../src/components/home/previewDialog.mjs';

test('tab and shift-tab keep focus on the preview close control', () => {
  for (const shiftKey of [false, true]) {
    let prevented = false;
    let focused = false;
    keepPreviewFocus({ key: 'Tab', shiftKey, preventDefault() { prevented = true; } }, { focus() { focused = true; } });
    assert.equal(prevented, true);
    assert.equal(focused, true);
  }
});

test('other keys and a missing close control do not intercept input', () => {
  let prevented = false;
  const event = { key: 'Escape', preventDefault() { prevented = true; } };
  keepPreviewFocus(event, { focus() { throw new Error('Unexpected focus'); } });
  keepPreviewFocus({ ...event, key: 'Tab' }, null);
  assert.equal(prevented, false);
});
