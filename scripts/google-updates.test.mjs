// Run: node --test scripts/google-updates.test.mjs   (offline: fetch is replaced)
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./google-updates.mjs', import.meta.url));
const run = (blogStatus) => {
  const item = (date, title) => `<item><title>${title}</title><link>https://x.test</link><description>&lt;p&gt;Text&lt;/p&gt;</description><pubDate>${date}</pubDate></item>`;
  const feed = item('Fri, 11 Dec 2026 00:00:00 +0000', 'New spam policy') + item('Thu, 10 Dec 2026 00:00:00 +0000', 'Event photos') + item('Mon, 02 Nov 2026 00:00:00 +0000', 'Old spam policy');
  const incidents = JSON.stringify([
    { begin: '2026-12-08T00:00', end: '2026-12-09T00:00', external_desc: 'December spam update' },
    { begin: '2026-11-01T00:00', end: null, external_desc: 'Unfinished core update' },
    { begin: '2026-10-01T00:00', end: '2026-10-02T00:00', external_desc: 'Old spam update' },
  ]);
  const mock = `globalThis.fetch=async(u)=>u.includes('incidents')?new Response(${JSON.stringify(incidents)}):new Response(${JSON.stringify(feed)},{status:u.includes('feedburner')?${blogStatus}:200})`;
  return spawnSync(process.execPath, ['--import', `data:text/javascript,${encodeURIComponent(mock)}`, script, '--since', '2026-12-01'], { encoding: 'utf8' });
};

test('lists new items, marks the important ones and skips old ones', () => {
  const { stdout, status } = run(200);
  assert.equal(status, 0);
  assert.match(stdout, /READ {2}2026-12-11 {2}New spam policy\n {6}Text/);
  assert.match(stdout, /\n {6}2026-12-10 {2}Event photos/);
  assert.match(stdout, /December spam update/);
  assert.match(stdout, /not finished {2}Unfinished core update/);
  assert.doesNotMatch(stdout, /Old spam/);
});

test('says so when a source fails, and still shows the others', () => {
  const { stdout, status } = run(503);
  assert.equal(status, 1);
  assert.match(stdout, /COULD NOT CHECK \(HTTP 503\)/);
  assert.match(stdout, /New spam policy/);
});
