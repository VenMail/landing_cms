import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
const read = p => readFile(new URL(p,import.meta.url),'utf8');
test('homepage shows a concrete campaign and qualifies migration and reputation',async()=>{
 const home=await read('../../src/pages/index.jsx'),sections=await read('../../src/components/home/HomepageSections.jsx'),scenes=await read('../../src/components/home/FeatureScenes.jsx');
 const campaign=scenes.slice(scenes.indexOf('export function CampaignScene'),scenes.indexOf('export function OfficeScene'));
 assert.match(home,/Get your newsletter out\./);assert.match(home,/ChatGPT/);assert.match(home,/<CampaignScene \/>/);assert.match(home,/href="\/solutions\/marketing"/);
 assert.match(campaign,/Customers list/);assert.match(campaign,/Subject: Saturdays are here/);assert.match(campaign,/10% off/);
 assert.match(campaign,/Schedule it for Thursday at 10 AM\?[\s\S]*Yes, schedule it\.[\s\S]*Scheduled in Venmail for Thursday at 10 AM\./);
 assert.doesNotMatch(home+campaign,/connected account and campaign permissions are required|Confirm the content, recipients and timing before sending/i);
 assert.match(home,/Tired of Resend\? Try Venmail/);assert.match(home,/Scores are estimates/);assert.match(home,/decides final placement/);assert.match(home,/href="\/developers"/);
 assert.match(sections,/href="https:\/\/m\.venmail\.io\/email-migrations\/start"/);assert.match(sections,/href="\/contact-us"/);assert.match(sections,/DNS/i);assert.match(sections,/histor/i);
});
