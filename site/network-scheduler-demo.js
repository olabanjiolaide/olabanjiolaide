/* Separately authored public teaching model. No private simulator code or results. */
(function(){
'use strict';
function trace(users,scenario,seed=7){
 if(!Number.isInteger(users)||users<1||users>16||!['steady','bursty','constrained'].includes(scenario))throw Error('Choose 1–16 users and a listed scenario.');
 let state=seed>>>0;const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
 return Array.from({length:120},(_,t)=>{const p=scenario==='bursty'&&t%40<12?.55:.16;return {arrivals:Array.from({length:users},(_,i)=>Number(random()<p*(.7+i%4*.2))+Number(random()<p*(.7+i%4*.2))),caps:Array.from({length:users},()=>Math.floor(random()*3)),tokens:scenario==='constrained'&&t>=40&&t<80?2:4,energy:scenario==='constrained'&&t>=40&&t<80?3:6};});
}
function simulate(input,policy){
 if(!['rr','lq'].includes(policy))throw Error('Unknown policy');
 const n=input[0].arrivals.length,queues=Array.from({length:n},()=>[]),arrived=Array(n).fill(0),served=Array(n).fill(0),frames=[];let pointer=0,delay=0,energy=0,area=0;
 input.forEach((slot,t)=>{
  slot.arrivals.forEach((a,i)=>{arrived[i]+=a;for(let k=0;k<a;k++)queues[i].push(t);});
  const used=Array(n).fill(0);let remaining=slot.energy,delivered=0;
  for(let token=0;token<slot.tokens;token++){
   const eligible=Array.from({length:n},(_,i)=>i).filter(i=>queues[i].length&&used[i]<slot.caps[i]&&1+(i%4)*.2<=remaining+1e-9);if(!eligible.length)break;
   const i=policy==='lq'?eligible.reduce((a,b)=>queues[b].length>queues[a].length?b:a):eligible.reduce((a,b)=>(b-pointer+n)%n<(a-pointer+n)%n?b:a);
   delay+=t-queues[i].shift()+1;served[i]++;used[i]++;delivered++;const cost=1+(i%4)*.2;remaining-=cost;energy+=cost;pointer=(i+1)%n;
  }
  const lengths=queues.map(q=>q.length),backlog=lengths.reduce((a,b)=>a+b,0);area+=backlog;
  frames.push({queues:lengths,backlog,delivered,energyUsed:slot.energy-remaining});
 });
 const total=arrived.reduce((a,b)=>a+b,0),done=served.reduce((a,b)=>a+b,0);
 const satisfaction=arrived.flatMap((a,i)=>a?[served[i]/a]:[]),sum=satisfaction.reduce((a,b)=>a+b,0),squares=satisfaction.reduce((a,b)=>a+b*b,0);
 return {frames,arrived,served,total,done,meanBacklog:area/input.length,meanDelay:done?delay/done:null,completion:total?done/total:null,fairness:squares?sum*sum/(satisfaction.length*squares):null,energyPerPacket:done?energy/done:null};
}
if(typeof module!=='undefined')module.exports={trace,simulate};
if(typeof document==='undefined')return;
const $=id=>document.getElementById(id),names={rr:'Round robin',lq:'Longest queue'};let results,cursor=119;
function svg(name,attrs,text){const e=document.createElementNS('http://www.w3.org/2000/svg',name);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(text!==undefined)e.textContent=text;return e;}
const number=v=>v===null?'Undefined':v.toFixed(2),percent=v=>v===null?'Undefined':(v*100).toFixed(1)+'%';
function draw(){
 const chart=$('queue-chart');chart.querySelectorAll('[data-drawn]').forEach(e=>e.remove());const max=Math.max(1,...results.rr.frames.map(f=>f.backlog),...results.lq.frames.map(f=>f.backlog));
 const group=svg('g',{'data-drawn':'true'});for(let k=0;k<=4;k++){const y=190-k*40;group.append(svg('line',{x1:48,y1:y,x2:688,y2:y,stroke:'#dce3dc'}),svg('text',{x:40,y:y+5,'text-anchor':'end',fill:'#53686d','font-size':13},String(Math.round(max*k/4))));}
 ['rr','lq'].forEach(key=>{group.append(svg('polyline',{points:results[key].frames.map((f,t)=>(48+t/119*640)+','+(190-f.backlog/max*160)).join(' '),fill:'none',stroke:key==='rr'?'#326351':'#8a6519','stroke-width':2.5}));});
 const x=48+cursor/119*640;group.append(svg('line',{x1:x,x2:x,y1:25,y2:190,stroke:'#123039','stroke-dasharray':'4 4'}),svg('text',{x:48,y:216,fill:'#53686d','font-size':13},'Slot 1'),svg('text',{x:688,y:216,'text-anchor':'end',fill:'#53686d','font-size':13},'Slot 120'));chart.append(group);
 $('replay-label').textContent='Slot '+(cursor+1)+' of 120 · queues after service';
 $('queue-body').replaceChildren();for(let i=0;i<results.rr.arrived.length;i++){const tr=document.createElement('tr');['User '+(i+1),results.rr.frames[cursor].queues[i],results.lq.frames[cursor].queues[i]].forEach((v,j)=>{const td=document.createElement(j?'td':'th');if(!j)td.scope='row';td.textContent=v;tr.append(td);});$('queue-body').append(tr);}
 $('chart-desc').textContent='Total queued packets for both policies across 120 synthetic slots. Selected slot '+(cursor+1)+': round robin '+results.rr.frames[cursor].backlog+', longest queue '+results.lq.frames[cursor].backlog+'. Numerical per-user queues are in the Per-user queues view.';
}
function run(){const n=Number($('users').value);try{const input=trace(n,$('traffic').value);results={rr:simulate(input,'rr'),lq:simulate(input,'lq')};cursor=119;$('cursor').value=119;$('users-value').textContent=n;$('comparison-body').replaceChildren();['rr','lq'].forEach(key=>{const r=results[key],row=document.createElement('tr');[names[key],number(r.meanBacklog),number(r.meanDelay),percent(r.completion),number(r.fairness),number(r.energyPerPacket)].forEach((v,j)=>{const e=document.createElement(j?'td':'th');if(!j)e.scope='row';e.textContent=v;row.append(e);});$('comparison-body').append(row);});draw();$('network-status').textContent='Computed a new synthetic comparison for '+n+' users on the same generated trace. Shared budgets stay fixed as users change.';}catch(e){$('network-status').textContent=e.message;}}
function dirty(){$('network-status').textContent='Settings changed. Select Run comparison to replace the previous results.';}
$('network-panel').hidden=false;$('run-comparison').addEventListener('click',run);$('users').addEventListener('input',()=>{$('users-value').textContent=$('users').value;dirty();});$('traffic').addEventListener('change',dirty);$('cursor').addEventListener('input',()=>{cursor=Number($('cursor').value);draw();});$('network-reset').addEventListener('click',()=>{$('users').value=8;$('traffic').value='steady';run();});run();
})();
