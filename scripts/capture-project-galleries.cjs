'use strict';
// Captures public browser-only teaching workspaces using deterministic synthetic examples.
const { chromium } = require('playwright');
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const root = path.resolve('site'), out = path.resolve(process.argv[2] || 'gallery-captures');
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff':'font/woff','.woff2':'font/woff2','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png'};
const server = http.createServer((req,res)=>{
  const f = path.resolve(root, '.'+new URL(req.url,'http://localhost').pathname);
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.statusCode=404;res.end();return;}
  res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f));
});
const demos = {
 'tridecept-marl': ['tridecept-marl', async(p,view,shot)=>{
   // Read-only, previously published research evidence only; no policy or simulation execution.
   await shot('status','.project-status');await shot('limitations','#results-and-limits');
 }],
 'ml-production-lab': ['ml-production-demo', async (p, view, shot)=>{
   await view('deployment');await p.locator('#deployment-reason').fill('Synthetic release validation');await p.locator('#promote-model').click();await shot('deployment');
   await view('inference');await p.locator('#show-response').click();await shot('inference');
   await view('recovery');await p.locator('#inject-alert').click();await p.locator('#rollback-model').click();await shot('recovery');
 }],
 'network-scheduler-lab': ['network-scheduler-demo', async (p,view,shot)=>{
   await p.locator('#traffic').selectOption('bursty');await p.locator('#run-comparison').click();await shot('compare');
   await view('replay');await p.locator('#cursor').fill('30');await shot('replay');
   await view('users');await shot('users');
 }],
 'edge-sensor-monitor': ['edge-sensor-demo', async(p,view,shot)=>{
   await p.locator('#cursor').fill('4');await shot('replay');
   await view('review');await p.locator('#ack').click();await shot('review');
   await view('evidence');await shot('evidence');
 }],
 'wearable-twin-lab': ['wearable-twin-demo', async(p,view,shot)=>{
   await p.locator('#cursor').fill('7');await shot('replay');await p.locator('#scenario').selectOption('gap');await p.locator('#cursor').fill('3');
   await view('review');await shot('review');await view('evidence');await shot('evidence');
 }],
 'real-time-data-platform': ['stream-demo', async(p,view,shot)=>{
   await shot('fleet');await view('audit');await p.locator('#retry').click();await shot('audit');
   await view('fleet');await p.locator('#mode').selectOption('heat');
   for(let i=0;i<5;i++)await p.locator('#step').click();await shot('heat');
 }],
 'cloud-native-ml-platform': ['release-demo', async(p,view,shot)=>{
   await shot('predictions');await view('gate');await shot('gate');
   await p.locator('#model').selectOption('2');await shot('blocked');
 }],
 'research-evidence-assistant': ['research-evidence-demo', async(p,view,shot)=>{
   await p.locator('#load-example').click();await p.locator('#review-notes').fill('Checked the quoted page and matching cohort.');await shot('new');
   await p.locator('#review-form button[type=submit]').click();await p.locator('[data-rw-view="records"]').click();
   await p.locator('#rw-list-container .rw-row').first().click();await shot('records');
   await p.locator('[data-rw-view="overview"]').click();await shot('overview');
 }]
};
(async()=>{
 fs.mkdirSync(out,{recursive:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port+'/';
 let browser;
 try{
   browser=await chromium.launch({headless:true});
   for(const [id,[demo,run]] of Object.entries(demos)){
     if(process.argv[3]&&process.argv[3]!==id)continue;
     const p=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1,reducedMotion:'reduce'});
     const errors=[];p.on('pageerror',e=>errors.push(e.message));
     await p.goto(base+demo+'.html?lang=en');await p.evaluate(()=>document.fonts.ready);
     // Keep the outer site navigation outside the workspace capture (no alteration of application controls).
     if(demo==='research-evidence-demo')await p.addStyleTag({content:'.portfolio-header{position:static!important}.skip{visibility:hidden!important}'});
     const shell=p.locator(demo==='tridecept-marl'?'.project-status':demo==='research-evidence-demo'?'.rw-shell':'.dv-shell');
     await shell.waitFor();
     const view=async name=>{await p.locator('[data-demo-view="'+name+'"]').click();};
     const shot=async (name,selector)=>{
       await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
       await (selector?p.locator(selector):shell).screenshot({path:path.join(out,id+'-'+name+'.png'),animations:'disabled'});
       console.log(id,name,'captured');
     };
     await run(p,view,shot);
     if(errors.length)throw new Error(errors.join('\n'));await p.close();
   }
 }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
