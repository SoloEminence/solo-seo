// Run: node --test scripts/check-site.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./check-site.mjs', import.meta.url));
const words = (prefix, count) => Array.from({ length: count }, (_, i) => `${prefix}${i}`).join(' ');
const html = (body, robots = 'index') =>
  `<!doctype html><html lang="en"><head><meta name="robots" content="${robots}"></head><body><header>${words('menu', 50)}</header><main>${body}</main></body></html>`;

test('flags pages that share most of their text, and only those', () => {
  const dir = mkdtempSync(join(tmpdir(), 'check-site-'));
  try {
    const shared = words('same', 90);
    writeFileSync(join(dir, 'copy-a.html'), html(`${shared} ${words('a', 10)}`));
    writeFileSync(join(dir, 'copy-b.html'), html(`${shared} ${words('b', 10)}`));
    writeFileSync(join(dir, 'own.html'), html(words('own', 100)));
    writeFileSync(join(dir, 'hidden.html'), html(words('own', 100), 'noindex'));
    writeFileSync(join(dir, 'empty.html'), html(''));
    const flagged = spawnSync(process.execPath, [script, dir], { encoding: 'utf8' })
      .stdout.split('\n').filter((line) => line.includes('of the text is unique'));
    assert.equal(flagged.length, 2);
    // 96 five-word phrases per copy: 86 shared, 10 of its own.
    assert.match(flagged[0], /copy-a\.html: only 10% .*closest is \/copy-b\.html \(90% shared\)/);
    assert.match(flagged[1], /copy-b\.html: only 10% .*closest is \/copy-a\.html \(90% shared\)/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
