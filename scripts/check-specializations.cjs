'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve('site');
const MIME={'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
  const f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
  if(f.startsWith(root+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile()){
    res.setHeader('Content-Type',MIME[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f));
  }else{res.statusCode=404;res.end();}
});
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{
    browser=await chromium.launch({headless:true});
    for(const lang of ['en','fr'])for(const width of [320,390,768,1440]){
      const page=await browser.newPage({viewport:{width,height:900}});
      await page.goto('http://127.0.0.1:'+server.address().port+'/index.html?lang='+lang);
      await page.locator('#work .specialization-title').last().waitFor();
      await page.evaluate(()=>document.fonts.ready);
      const data=await page.evaluate(()=>({lang:document.documentElement.lang,
        overflow:document.documentElement.scrollWidth>innerWidth,
        groups:document.querySelectorAll('#work .specialization').length,
        videos:document.querySelectorAll('#work .card-video').length,
        development:document.querySelectorAll('#work .development-projects>div').length}));
      assert.deepEqual(data,{lang,overflow:false,groups:4,videos:9,development:3},width+' '+lang);
      const mapping=await page.locator('#work .specialization').evaluateAll(groups=>Object.fromEntries(groups.map(group=>[
        group.dataset.pillar,
        [...group.querySelectorAll('.card-video')].map(a=>new URL(a.href).searchParams.get('project'))
      ])));
      assert.deepEqual(mapping, {
        'trustworthy-ai':['support-ticket-ai','ml-production-lab'],
        'distributed-systems':['network-scheduler-lab','edge-sensor-monitor','real-time-data-platform','cloud-native-ml-platform'],
        'digital-twins-research':['wearable-twin-lab','research-evidence-assistant'],
        'additional':['tridecept-marl']
      },width+' '+lang+' project mapping');
      await page.close();
      console.log(width,lang,'specializations passed');
    }
  }finally{await browser?.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
