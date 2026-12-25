'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const read = file => fs.readFileSync(file, 'utf8');
const data = JSON.parse(read('site/tour-data.js').split(' = ')[1].trim().slice(0,-1));
assert.equal(Object.keys(data).length, 7);
for (const [id, entry] of Object.entries(data)) {
  const path = 'site/tours/' + id;
  assert.equal(fs.readFileSync(path+'.mp4').toString('ascii',4,8),'ftyp');
  assert.ok(fs.statSync(path+'.jpg').size);
  if (entry.demo) assert.ok(fs.existsSync('site/'+entry.demo+'.html'));
  for (const page of ['site/index.html','README.md','site/'+id+'.html']) {
    assert.ok(read(page).includes('walkthroughs.html?project='+id),page+' missing '+id);
  }
  for (const lang of ['en','fr']) {
    const [header,...cues] = read(path+'.'+lang+'.vtt').trim().split(/\n\n/);
    assert.equal(header,'WEBVTT');
    assert.equal(cues.length,4);
    const stamp = n => '00:00:'+String(n*6).padStart(2,'0')+'.000';
    cues.forEach((cue,i) => {
      const [timing,...lines] = cue.split('\n');
      assert.equal(timing,stamp(i)+' --> '+stamp(i+1));
      assert.equal(lines.join(' '),entry[lang].steps[i]);
    });
  }
}
console.log('Seven video packages and fourteen caption tracks verified.');
