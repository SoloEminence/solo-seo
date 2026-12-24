#!/usr/bin/env node
// Lists what Google has published since the playbook was last checked: ranking updates,
// documentation changes and Search Central blog posts. No dependencies.
// Usage: node google-updates.mjs [--since YYYY-MM-DD]
// The default date is "Last checked" in references/playbook-google-updates.md.
import { readFileSync } from 'node:fs';

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const index = process.argv.indexOf('--since');
const since = index === -1
  ? readFileSync(new URL('../references/playbook-google-updates.md', import.meta.url), 'utf8').match(/Last checked: (\S{10})/)?.[1]
  : process.argv[index + 1];
if (!DAY.test(since ?? '')) {
  console.error('Need a date like 2026-12-25, from --since or "Last checked" in the playbook.');
  process.exit(2);
}

// Topics that can change the playbook. Everything else is listed without the READ mark.
const IMPORTANT = /\b(spam|abuse|polic(y|ies)|ranking|core update|quality|helpful|generative|AI|manual actions?|hijacking|doorway|cloaking|deprecat\w*|removed|no longer)\b/i;

const get = async (url) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
};
const plain = (xml) => xml
  .replace(/<!\[CDATA\[|\]\]>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
  .replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
const tag = (item, name) => plain(item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? '');

async function updates() {
  return JSON.parse(await get('https://status.search.google.com/incidents.json'))
    .filter((item) => /\bupdate\b/i.test(item.external_desc))
    // Anything unfinished matters whatever its start date.
    .filter((item) => !item.end || item.end.slice(0, 10) >= since)
    .map((item) => `READ  ${item.begin.slice(0, 10)} to ${item.end ? item.end.slice(0, 10) : 'not finished'}  ${item.external_desc}\n      ${item.most_recent_update?.text?.replace(/\s+/g, ' ').trim() ?? ''}`);
}

async function feed(url) {
  const items = (await get(url)).match(/<item>[\s\S]*?<\/item>/g);
  if (!items) throw new Error('no items in the feed, its format may have changed');
  const parsed = items
    .map((item) => ({ date: new Date(tag(item, 'pubDate')), title: tag(item, 'title'), text: tag(item, 'description'), link: tag(item, 'link') }));
  const oldest = parsed.map((item) => item.date.toISOString().slice(0, 10)).sort()[0];
  if (oldest > since) console.log(`Note: ${url} only goes back to ${oldest}. Check its web page for anything older.`);
  return parsed
    .filter((item) => !(item.date.toISOString().slice(0, 10) < since))
    .map(({ date, title, text, link }) =>
      `${IMPORTANT.test(`${title} ${text}`) ? 'READ' : '    '}  ${date.toISOString().slice(0, 10)}  ${title}\n      ${text.slice(0, 240)}\n      ${link}`);
}

const sources = [
  ['Ranking updates', updates, 'https://status.search.google.com/'],
  ['Documentation changes', () => feed('https://developers.google.com/search/updates/search_docs_updates.rss'), 'https://developers.google.com/search/updates'],
  ['Search Central blog', () => feed('https://feeds.feedburner.com/blogspot/amDG'), 'https://developers.google.com/search/blog'],
];
console.log(`Google Search news since ${since}. Open every item marked READ.`);
const results = await Promise.allSettled(sources.map(([, load]) => load()));
results.forEach((result, i) => {
  const [name, , page] = sources[i];
  console.log(`\n## ${name}`);
  if (result.status === 'fulfilled') console.log(result.value.join('\n') || 'Nothing new.');
  else {
    console.log(`COULD NOT CHECK (${result.reason.message}). Open ${page} instead.`);
    process.exitCode = 1;
  }
});
