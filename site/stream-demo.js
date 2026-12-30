(() => {
  'use strict';
  const fr = document.documentElement.lang === 'fr';
  const t = (en, french) => fr ? french : en;
  const el = id => document.getElementById(id);
  const root = el('fleet');
  root.lang = document.documentElement.lang;
  document.title = t('Fleet replay','Simulation de la flotte') + ' | Real-Time Data Platform';
  root.innerHTML = `
    <div class="overline">REAL-TIME DATA PLATFORM &nbsp; / &nbsp; ${t('INTERACTIVE DEMO','DÉMO INTERACTIVE')}</div>
    <h1>${t('Can a restart change the count?', 'Un redémarrage change-t-il le total ?')}</h1>
    <p>${t('Choose a fleet, follow its temperature and resend the latest batch. Each reading has a unique ID.', 'Choisissez une flotte, suivez sa température et renvoyez le dernier lot. Chaque relevé possède un identifiant unique.')}</p>
    <div class="panel">
      <div class="row"><div class="options">
        <label>${t('Devices','Appareils')}<select id="size">${[8,32,128,512].map(n=>'<option '+(n===32?'selected':'')+'>'+n+'</option>').join('')}</select></label>
        <label>${t('Scenario','Scénario')}<select id="mode"><option value="normal">${t('Stable','Stable')}</option><option value="warm" selected>${t('Gradual warming','Hausse progressive')}</option><option value="heat">${t('Heat burst','Pic de chaleur')}</option></select></label>
      </div>
      <div class="tools">
        <button id="play"></button><button id="step">${t('Step','Avancer')}</button>
        <button id="retry">${t('Replay last batch','Renvoyer le lot')}</button>
        <button id="reset">${t('Reset','Réinitialiser')}</button>
      </div></div>
      <div class="metrics">
        <div>${t('Accepted','Relevés acceptés')}<strong id="total"></strong></div>
        <div>${t('Duplicates','Doublons')}<strong id="dupes"></strong></div>
        <div>${t('Heat alerts','Alertes chaleur')}<strong id="high"></strong></div>
        <div>${t('Warming now','En hausse')}<strong id="warm"></strong></div>
      </div>
      <div class="plot"><div class="row"><b>${t('Fleet temperature','Température de la flotte')} · °C</b>
        <div class="legend"><span style="color:#ac431d">${t('Peak','Maximum')}</span><span style="color:#007356">${t('Mean','Moyenne')}</span></div>
        <span id="frame"></span></div><canvas id="graph" role="img"></canvas>
        <small id="levels"></small></div>
      <p id="note" role="status"></p>
    </div>
    <p>${t('This browser simulation counts a device as warming when it rises 2 °C above its synthetic baseline. The dashed line marks 35 °C. Changing settings resets the run.', 'La simulation signale une hausse de 2 °C par rapport à la référence simulée. La ligne pointillée marque 35 °C. Tout changement de réglage relance la simulation.')}</p>
    <p>${t('Illustrative rules only. No live devices, machine learning or broker connection.', 'Règles illustratives uniquement. Aucun appareil connecté, modèle actif ou serveur de messages.')}</p>
    <a href="real-time-data-platform.html">${t('Read case study','Étude de cas')}</a>`;
  let timer, seen, history, duplicate, high, warm, batch;
  const fmt = n => n.toLocaleString(fr?'fr-CA':'en-CA');
  function draw() {
    const c=el('graph'), w=c.clientWidth, h=c.clientHeight, scale=devicePixelRatio||1;
    c.width=w*scale; c.height=h*scale;
    const ctx=c.getContext('2d');
    ctx.scale(scale,scale);
    const x=i=>34+(w-47)*i/Math.max(11,history.length-1);
    const y=n=>h-14-(n-18)*(h-28)/24;
    ctx.font='13px system-ui';
    for (const n of [20,25,30,35,40]) {
      ctx.fillStyle='#436065';ctx.fillText(n,0,y(n)+4);
      ctx.strokeStyle=n===35?'#ac431d':'#dce6e3';
      ctx.setLineDash(n===35?[5,5]:[]);
      ctx.beginPath();ctx.moveTo(34,y(n));ctx.lineTo(w,y(n));ctx.stroke();
    }
    ctx.setLineDash([]);
    for(const [key,color] of [['peak','#ac431d'],['mean','#007356']]){
      ctx.strokeStyle=ctx.fillStyle=color;ctx.lineWidth=3;ctx.beginPath();
      history.forEach((v,i)=>ctx.lineTo(x(i),y(v[key])));
      ctx.stroke();ctx.beginPath();ctx.arc(x(history.length-1),y(history.at(-1)[key]),4,0,7);ctx.fill();
    }
  }
  function stop(){
    clearInterval(timer); timer=null;
    el('play').textContent=history.length===60?t('Run again','Relancer'):t('Play','Lecture');
  }
  function deliver(rows){
    const fresh=[];
    for (const row of rows){
      if (seen.has(row.id)){ duplicate++;continue; }
      seen.add(row.id);fresh.push(row);
    }
    if(fresh.length){
      high+=fresh.filter(r=>r.v>=35).length;
      warm=fresh.filter(r=>r.v-r.base>=2).length;
      history.push({mean:fresh.reduce((s,r)=>s+r.v,0)/fresh.length,peak:Math.max(...fresh.map(r=>r.v))});
    }
  }
  function step(){
    const i=history.length;
    if(i===60)return stop();
    batch=Array.from({length:+el('size').value},(_,d)=>{
      const base=22+(d%7)*.65;
      let v=base+.48*Math.sin(i*.82+d*3.2);
      if(d%4===0){
        if(el('mode').value==='warm')v+=Math.min(8,Math.max(0,(i-11)*.45));
        if(el('mode').value==='heat' && i%24>=12 && i%24<17)v+=15;
      }
      return {id:d+'-'+i,base,v};
    });
    deliver(batch);
    if(history.length===60)stop();
  }
  function show(replay=false){
    for(const [key,v] of Object.entries({total:seen.size,dupes:duplicate,high,warm}))el(key).textContent=fmt(v);
    el('frame').textContent=t('Batch ','Lot ')+history.length+' / 60';
    const last=history.at(-1);
    const text=t('Peak ','Maximum ')+fmt(+last.peak.toFixed(1))+' °C · '+t('Mean ','Moyenne ')+fmt(+last.mean.toFixed(1))+' °C';
    el('levels').textContent=text;el('graph').setAttribute('aria-label',text);
    el('note').textContent=replay?t('Replay ignored. Accepted readings and alerts are unchanged.', 'Doublons ignorés. Le total et les alertes restent inchangés.'):
      high?t('Heat threshold crossed during this run.', 'Le seuil de chaleur a été atteint pendant cette simulation.'):
      warm?t('Warming detected below the heat threshold.', 'Hausse détectée sous le seuil de chaleur.'):
      t('No rise above baseline yet.', 'Aucune hausse significative pour le moment.');
    el('step').disabled=history.length===60;
    draw();
  }
  function reset(){
    seen=new Set();history=[];duplicate=high=warm=0;stop();
    for(let i=0;i<12;i++)step();
    show();
  }
  el('play').onclick=()=>{
    if(timer)return stop();
    if(history.length===60)reset();
    el('play').textContent='Pause';
    timer=setInterval(()=>{step();show()},450);
  };
  el('step').onclick=()=>{stop();step();show()};
  el('retry').onclick=()=>{stop();deliver(batch);show(true)};
  el('mode').onchange=el('size').onchange=el('reset').onclick=reset;
  window.addEventListener('resize',draw);
  reset();
})();
