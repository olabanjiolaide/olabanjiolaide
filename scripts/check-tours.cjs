'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const read = file => fs.readFileSync(file, 'utf8');
const data = JSON.parse(read('site/tour-data.js').split(' = ')[1].trim().slice(0,-1));
assert.equal(Object.keys(data).length, 9);
for (const [id, entry] of Object.entries(data)) {
  const path = 'site/tours/' + id;
  assert.equal(fs.readFileSync(path+'.mp4').toString('ascii',4,8),'ftyp');
  assert.ok(fs.statSync(path+'.jpg').size);
  if(entry.bilingual){
    assert.equal(fs.readFileSync(path+'-fr.mp4').toString('ascii',4,8),'ftyp');
    assert.ok(fs.statSync(path+'-fr.jpg').size);
  }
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
console.log('Nine video packages and eighteen caption tracks verified.');
const home = read('site/index.html');
assert.ok(!home.includes('class="project-directory"'));
assert.ok(!home.includes('Watch all seven project videos'));
const cards = home.match(/<article class="project[^>]*>[\s\S]*?<\/article>/g);
assert.equal(cards.length, Object.keys(data).length);
for (const id of Object.keys(data)) {
  const card = cards.find(html => html.includes('walkthroughs.html?project='+id+'"'));
  assert.ok(card && card.includes('class="project-case-link" href="'+id+'.html"'), id);
  assert.equal(card.match(/class="card-video"/g).length, 1);
}

assert.match(home, /id="research-output"/);
for (const skill of ['Streamlit','NumPy','pandas','Docker','Git','Linux','CI/CD']) {
  assert.ok(home.split('id="skills"')[1].split('</section>')[0].includes(skill),skill);
}
for (const id of Object.keys(data)) {
  const card = cards.find(html => html.includes('walkthroughs.html?project='+id+'"'));
  assert.match(card, /class="project-lead">[^<]*\d/,id+' needs a measured result');
  assert.ok(card.includes(id+'.html#architecture'),id);
  const diagram = read('site/'+id+'.html').match(/<figure [^>]*id="architecture"[^>]*>([\s\S]*?)<\/figure>/);
  assert.equal(diagram?.[1].match(/<li>/g)?.length,3,id);
}
