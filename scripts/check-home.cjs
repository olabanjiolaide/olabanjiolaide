'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync('site/index.html', 'utf8');
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate homepage id');
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert.match(html, /<main id="main"/);
assert.match(html, /class="brand"[^>]*aria-label="Olabanji Olaide"/);
const videos = [...html.matchAll(/<a class="card-video"[^>]*aria-label="([^"]+)"[^>]*>([^<]+)<\/a>/g)];
assert.equal(videos.length, 9);
for (const [, label, visible] of videos) assert.ok(label.startsWith(visible.trim()), label);
for (const width of [480, 800]) {
  const image = 'images/olabanji-olaide-' + width + '.webp';
  assert.ok(html.includes(image + ' ' + width + 'w'));
  const bytes = fs.readFileSync('site/' + image);
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  assert.ok(bytes.length <= width * 200, 'Check responsive portrait size');
}
assert.equal((html.match(/class="specialization-title"/g) || []).length, 4);
assert.deepEqual([...html.matchAll(/class="specialization" data-pillar="([^"]+)"/g)].map(m=>m[1]),
  ['trustworthy-ai','distributed-systems','digital-twins-research','additional']);
assert.equal((html.match(/class="project-title"/g) || []).length, 9);
assert.match(html, /Early development · Private source/);
assert.ok(!html.includes('class="project-directory"'));
console.log('Homepage landmarks, link names and responsive portrait budgets passed.');
