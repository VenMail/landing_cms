import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { workspaceEvent } from '../../src/utils/workspaceEvents.mjs';
const source = await readFile(new URL('../../src/components/home/WorkspaceExperience.jsx', import.meta.url), 'utf8');
test('beta and production accept only the selected origin and exact frame', () => {
 const frame = {}; const msg = { type:'venmail.workspace.event', action:'ready' };
 const beta = { source:frame, origin:'https://beta.venmail.io', data:msg };
 const prod = { source:frame, origin:'https://m.venmail.io', data:msg };
 assert.equal(workspaceEvent(beta,frame,'https://beta.venmail.io'),'ready');
 assert.equal(workspaceEvent(prod,frame,'https://beta.venmail.io'),null);
 assert.equal(workspaceEvent({...beta,source:{}},frame,'https://beta.venmail.io'),null);
 assert.equal(workspaceEvent({...beta,data:{...msg,action:'unrecognized'}},frame,'https://beta.venmail.io'),null);
 assert.equal(workspaceEvent(prod,frame),'ready');
 assert.equal(workspaceEvent(beta,frame),null);
});
test('preview uses local demo and returns before any follow-up fetch', () => {
 assert.match(source,/PRICING_PREVIEW \? '\/try-meza\/' : 'https:\/\/m\.venmail\.io\/try-meza'/);
 assert.match(source,/PRICING_PREVIEW \? 'https:\/\/beta\.venmail\.io' : undefined/);
 assert.match(source,/if \(PRICING_PREVIEW\) \{[\s\S]*?setSent\(true\)[\s\S]*?return;[\s\S]*?\}\s*try\s*\{\s*const response = await fetch/);
 assert.match(source,/Thank you for your feedback\./);
 assert.doesNotMatch(source,/Example only\. No request (?:will be )?sent\./);
});
