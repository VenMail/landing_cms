import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const source = await readFile(new URL('../../src/components/home/WorkspaceExperience.jsx', import.meta.url), 'utf8');
const workflow = await readFile(new URL('../../.github/workflows/deploy.yml', import.meta.url), 'utf8');
test('parent dialog exposes a large close control and handles native Escape', () => {
  assert.match(source, /<dialog ref=\{workspaceDialog\}[^>]*onCancel=\{\(event\) => \{ event\.preventDefault\(\); exitWorkspace\(\); \}\}/);
  assert.match(source, /<button[^>]*onClick=\{exitWorkspace\}[^>]*aria-label="Close workspace"[^>]*min-h-11/);
  assert.match(source, /const exitWorkspace = useCallback\(\(\) => \{[\s\S]*?workspaceDialog\.current\.close\(\)[\s\S]*?setWorkspaceOpen\(false\)[\s\S]*?launchOpener\.current\.focus\(\)/);
});
test('deployment workflow cannot publish on push or manual dispatch', () => {
  const trigger = workflow.slice(workflow.indexOf('\non:'), workflow.indexOf('\npermissions:'));
  assert.doesNotMatch(trigger, /\bpush\s*:/);
  assert.match(workflow, /build-and-deploy:[\s\S]*?if:\s*\$\{\{\s*false\s*\}\}/);
});
