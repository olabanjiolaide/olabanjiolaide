'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve('site');
const MIME={'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.woff':'font/woff','.woff2':'font/woff2','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
 if(f.startsWith(root+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile()){
   res.setHeader('Content-Type',MIME[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f));
 }else{res.statusCode=404;res.end();}
});
const projects=['ml-production-lab','network-scheduler-lab','edge-sensor-monitor','wearable-twin-lab','real-time-data-platform','cloud-native-ml-platform','research-evidence-assistant','tridecept-marl'];
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
  browser=await chromium.launch({headless:true});
  for(const lang of ['en','fr'])for(const width of [390,1440]){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:'+server.address().port+'/index.html?lang='+lang);
   await page.locator('[data-gallery-project]').first().waitFor();
   const expected=lang==='fr'?[...projects,'support-ticket-ai']:projects;
   assert.equal(await page.locator('[data-gallery-project]').count(),expected.length);
   for(const id of expected){
    const gallery=page.locator('[data-gallery-project="'+id+'"]');
    const buttons=gallery.locator('button[data-gallery-view]'),image=gallery.locator('img');
    await gallery.scrollIntoViewIfNeeded();
    assert.equal(await buttons.count(),3,id);
    await page.waitForFunction(el=>el.complete&&el.naturalWidth>0,await image.elementHandle());
    const sources=[];
    for(let i=0;i<3;i++){
     const button=buttons.nth(i);await button.focus();await button.press('Enter');
     await button.locator('xpath=self::*[@aria-pressed="true"]').waitFor();
     await page.waitForFunction(el=>el.complete&&el.naturalWidth>0&&!el.hasAttribute('aria-busy'),await image.elementHandle());
     assert.equal(await gallery.locator('button[aria-pressed="true"]').count(),1);
     const src=await image.getAttribute('src');sources.push(src);
     assert.ok(await image.getAttribute('alt'));
     assert.equal(await gallery.locator('.preview-disclosure a').getAttribute('href'),await image.evaluate(el=>el.src));
     assert.ok(fs.existsSync(path.resolve(root,src)),src);
     assert.ok((await gallery.locator('figcaption').textContent()).length>30);
    }
    assert.equal(new Set(sources).size,3,id+' unique screenshots');
   }
   if(lang==='en'){
    const original=page.locator('.project-showcase .interactive-preview');
    const buttons=original.locator('button[data-view]'),image=original.locator('img');
    assert.equal(await buttons.count(),3);
    const sources=[];
    for(let i=0;i<3;i++){
      const button=buttons.nth(i);await button.focus();await button.press('Enter');
      await button.locator('xpath=self::*[@aria-pressed="true"]').waitFor();
      await page.waitForFunction(el=>el.complete&&el.naturalWidth>0&&!el.hasAttribute('aria-busy'),await image.elementHandle());
      sources.push(await image.getAttribute('src'));
    }
    assert.equal(new Set(sources).size,3,'original Support Ticket AI gallery');
   }
   assert.equal(await page.locator('iframe.pi-frame').count(),0);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   assert.deepEqual(errors,[]);
   console.log(lang,width,'nine three-view galleries passed');await page.close();
  }
 }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
