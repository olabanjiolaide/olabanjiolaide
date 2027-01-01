'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const fs = require('node:fs'), path = require('node:path'), http=require('node:http');
const root=path.resolve('site');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.woff':'font/woff','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
  const f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
  if(f.startsWith(root+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile()){
    res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f));
  }else{res.statusCode=404;res.end();}
});
const cases={
 'ml-production-demo':['deployment','inference','recovery','activity'],
 'network-scheduler-demo':['compare','replay','users'],
 'edge-sensor-demo':['replay','review','evidence'],
 'wearable-twin-demo':['replay','review','evidence'],
 'stream-demo':['fleet','audit'],
 'release-demo':['predictions','gate']
};
async function check(page,name,view){
 await page.locator('[data-demo-view="'+view+'"]').click();
 assert.equal(await page.locator('[data-demo-view][aria-pressed=true]').count(),1);
 assert.equal(await page.locator('[data-demo-pane]:visible').count(),1);
 assert.equal(await page.locator('[data-demo-pane="'+view+'"]').isVisible(),true);
 // Tab navigation maintains the selected view and doesn't recreate controls.
 assert.equal(new URL(page.url()).searchParams.get('view'),view);
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port+'/';
 let browser;
 try{
  browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
  for(const [name,views] of Object.entries(cases))for(const width of [320,390,768,1440]){
   const page=await browser.newPage({viewport:{width,height:960}});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base+name+'.html?lang=en');
   await page.locator('.dv-shell').waitFor();
   for(const view of views){
    await check(page,name,view);
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
    assert.equal(overflow,false,name+' '+view+' '+width);
   }
   if(name==='ml-production-demo'){
     await check(page,name,'deployment');await page.locator('#deployment-reason').fill('Synthetic verification');await page.locator('#promote-model').click();
     await check(page,name,'inference');await page.locator('#show-response').click();assert.match(await page.locator('#fixture-response').textContent(),/fixture-B/);
     await check(page,name,'recovery');await page.locator('#inject-alert').click();await page.locator('#rollback-model').click();
     assert.match(await page.locator('#active-model').textContent(),/Model A/);
     await check(page,name,'activity');assert.match(await page.locator('#ml-events').textContent(),/Restored fictional model A/);
   }else if(name==='network-scheduler-demo'){
     await page.locator('#traffic').selectOption('bursty');await page.locator('#run-comparison').click();
     await check(page,name,'replay');await page.locator('#cursor').fill('30');await check(page,name,'users');assert.equal(await page.locator('#queue-body tr').count(),8);assert.match(await page.locator('#replay-label').textContent(),/Slot 31/);
   }else if(name==='edge-sensor-demo'){
     await check(page,name,'replay');await page.locator('#cursor').fill('4');await check(page,name,'review');await page.locator('#ack').click();assert.equal(await page.locator('#metric-2').textContent(),'Acknowledged');await check(page,name,'evidence');assert.match(await page.locator('#events').textContent(),/Acknowledged/);
   }else if(name==='wearable-twin-demo'){
     await page.locator('#scenario').selectOption('gap');await page.locator('#cursor').fill('3');await check(page,name,'review');assert.match(await page.locator('#detail').textContent(),/missing window/);await check(page,name,'evidence');assert.match(await page.locator('#events').textContent(),/missing/);
   }else if(name==='stream-demo'){
     const total=await page.locator('#total').textContent();await check(page,name,'audit');await page.locator('#retry').click();assert.equal(await page.locator('#total').textContent(),total);assert.equal(await page.locator('#audit-dupes').textContent(),'32');
     await check(page,name,'fleet');await page.locator('#step').click();assert.notEqual(await page.locator('#total').textContent(),total);
   }else if(name==='release-demo'){
     await page.locator('#model').selectOption('2');await check(page,name,'gate');assert.match(await page.locator('#decision').textContent(),/Remove candidate/);
     await page.locator('#reset').click();assert.match(await page.locator('#decision').textContent(),/Eligible/);
   }
   assert.deepEqual(errors,[],name);await page.close();
   console.log(name,width,'views and state passed');
  }

  for(const lang of ['en','fr'])for(const width of [390,1440]){
   const page=await browser.newPage({viewport:{width,height:900}});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base+'index.html?lang='+lang);
   const panels=page.locator('[data-interface-project]');
   assert.equal(await panels.count(),7);
   assert.equal(await page.locator('iframe.pi-frame').count(),0,'No eager frames');
   const ml=page.locator('[data-interface-project="ml-production-lab"]');
   await ml.locator('[data-interface-view="deployment"]').click();
   const frame=ml.frameLocator('iframe');
   await frame.locator('#deployment-reason').fill('Synthetic preview test');
   await frame.locator('#promote-model').click();
   await ml.locator('[data-interface-view="inference"]').click();
   await frame.locator('#show-response').click();
   assert.match(await frame.locator('#fixture-response').textContent(),/fixture-B/);
   await frame.locator('[data-demo-view="activity"]').click();
   await ml.locator('[data-interface-view="activity"][aria-current="true"]').waitFor();
   assert.equal(await ml.locator('iframe').count(),1,'Views use one frame');
   await ml.locator('.pi-close').click();
   assert.equal(await ml.locator('iframe').count(),0);
   const rea=page.locator('[data-interface-project="research-evidence-assistant"]');
   await rea.locator('[data-interface-view="new"]').click();
   const evidence=rea.frameLocator('iframe');
   await evidence.locator('#load-example').click();
   await evidence.locator('#review-form button[type=submit]').click();
   await rea.locator('[data-interface-view="records"]').click();
   await evidence.locator('#rw-list-container .rw-row').waitFor();
   await rea.locator('[data-interface-view="overview"]').click();
   await evidence.locator('#rw-view-overview:visible').waitFor();
   assert.match(await evidence.locator('#rw-kpi-grid').textContent(),/Saved1/);
   await rea.locator('.pi-close').click();
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   assert.deepEqual(errors,[]);
   await page.close();
   console.log(lang,width,'on-demand embedded views and retained state passed');
  }
  for(const name of ['stream-demo','release-demo']){
    const page=await browser.newPage({viewport:{width:390,height:960}});await page.goto(base+name+'.html?lang=fr&view='+cases[name][1]);
    assert.equal(await page.locator('[data-demo-pane="'+cases[name][1]+'"]').isVisible(),true);
    assert.match(await page.locator('.dv-nav-title').textContent(),/Espace de travail/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    await page.close();
  }
 }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
