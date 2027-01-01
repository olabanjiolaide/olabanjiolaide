/* View navigation for separately authored public walkthroughs.
   Moves existing DOM nodes, never clones inputs or reinitializes simulation state. */
(() => {
  'use strict';
  const main = document.querySelector('main');
  const page = location.pathname.split('/').pop();
  const fr = main?.lang === 'fr';
  const t = (en, french) => fr ? french : en;
  const by = s => document.querySelector(s);
  const node = (tag, text, cls) => {
    const e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };
  // Select ranges of adjacent existing nodes, preserving event handlers.
  const range = (start, end) => {
    const first=by(start), last=by(end);
    if (!first || !last || first.parentNode !== last.parentNode) throw Error('Invalid view range: '+start);
    const items=[];
    for(let e=first;e;e=e.nextElementSibling){items.push(e);if(e===last)return items;}
    throw Error('Invalid end of view: '+end);
  };
  let root, shared=[], views=[];
  const view = (key,label,heading,nodes) => ({key,label,heading,nodes});
  if(page==='ml-production-demo.html'){
    root=by('#ml-panel');
    shared=[by('.walkthrough-states'),by('#ml-status'),by('.walkthrough-controls')?.children[1],by('#ml-reset')];
    views=[
      view('deployment','Deployment','Validation & promotion',[by('.walkthrough-controls'),by('.walkthrough-help'),by('#promote-model')]),
      view('inference','Inference','Versioned response',[by('#show-response'),...range('#fixture-response','#fixture-response + p')]),
      view('recovery','Monitoring & recovery','Monitoring & rollback',[by('#inject-alert'),by('#rollback-model')]),
      view('activity','Activity','Session activity',[by('#ml-events')])];
  }else if(page==='network-scheduler-demo.html'){
    root=by('#network-panel');
    shared=[by('#network-status'),by('.walkthrough-controls'),by('.walkthrough-help'),...range('#replay-label','#cursor')];
    views=[
      view('compare','Comparison','Full-run comparison',[by('#comparison-body').closest('.walkthrough-table')]),
      view('replay','Queue replay','Queue history',[by('#network-panel figure')]),
      view('users','Per-user queues','Queues at the selected replay slot',[by('#queue-body').closest('.walkthrough-table')])];
  }else if(page==='edge-sensor-demo.html'||page==='wearable-twin-demo.html'){
    const edge=page.startsWith('edge');
    root=by('#lab-panel');
    shared=[...range('.lab-controls','.lab-metrics'),by('#status')];
    const review=by('.lab-review');
    views=[
      view('replay','Replay','Synthetic replay',[by('#chart').closest('figure')]),
      view('review',edge?'Incident review':'Confidence review',edge?'Incident review':'Confidence review',[review.children[0]]),
      view('evidence','Evidence','Replay evidence',[review.children[1]])];
  }else if(page==='release-demo.html'){
    root=by('#release .comparison');
    const policy=by('#release .policy');
    shared=[by('#model').previousElementSibling,by('#model'),by('#reset')];
    views=[
      view('predictions',t('Predictions','Prédictions'),t('Recorded prediction inspection','Inspection des prédictions enregistrées'),[by('#release .samples')]),
      view('gate',t('Release gate','Critères de mise en service'),t('Simulated release decision','Décision de mise en service simulée'),[...range('#release .policy .line','#release .policy [role=status]')])];
  }else if(page==='stream-demo.html'){
    root=by('#fleet .panel');
    shared=[by('#fleet .panel > .row'),by('#fleet .metrics'),by('#note')];
    // All metrics stay visible; views separate the plot from record reconciliation.
    const audit=node('div','','dv-audit');
    audit.innerHTML='<h3>'+t('Delivery reconciliation','Rapprochement des livraisons')+'</h3><dl><div><dt>'+t('Unique readings','Relevés uniques')+'</dt><dd id="audit-total"></dd></div><div><dt>'+t('Duplicate deliveries','Livraisons en double')+'</dt><dd id="audit-dupes"></dd></div><div><dt>'+t('Total deliveries','Livraisons totales')+'</dt><dd id="audit-deliveries"></dd></div></dl><p>'+t('Replay the last batch to verify that duplicate deliveries change the duplicate count but not the number of unique readings or alerts. This is in-memory simulated deduplication, not a broker restart.','Renvoyez le dernier lot pour vérifier que les doublons changent leur compteur, sans modifier le nombre de relevés uniques ni les alertes. Déduplication simulée en mémoire, sans redémarrage du serveur de messages.')+'</p>';
    views=[
      view('fleet',t('Fleet telemetry','Télémétrie'),t('Temperature history','Historique des températures'),[by('#fleet .plot')]),
      view('audit',t('Delivery audit','Audit des livraisons'),t('Delivery ledger','Registre des livraisons'),[audit])];
    const refresh=()=>{
      for(const key of ['total','dupes'])by('#audit-'+key).textContent=by('#'+key).textContent;
      const n=id=>Number(by('#'+id).textContent.replace(/[^0-9]/g,''));
      by('#audit-deliveries').textContent=(n('total')+n('dupes')).toLocaleString(fr?'fr-CA':'en-CA');
    };
    new MutationObserver(refresh).observe(by('#fleet .metrics'),{childList:true,subtree:true,characterData:true});
    root.addEventListener('dv-change',()=>{refresh();window.dispatchEvent(new Event('resize'));});
  } else return;
  if(!root||views.some(v=>v.nodes.some(n=>!n))||shared.some(n=>!n))return;
  const shell=node('div','','dv-shell');
  const nav=node('nav','','dv-nav');
  nav.setAttribute('aria-label',t('Walkthrough views','Vues de la démonstration'));
  const body=node('div','','dv-body'), common=node('div','','dv-common'), panes=node('div','','dv-panes');
  const status=node('p',t('State is shared across views. Reset clears this browser session.','L’état est partagé entre les vues. Réinitialiser efface cette session.'),'dv-hint');
  const title=node('p',t('Workspace','Espace de travail'),'dv-nav-title');
  nav.append(title);
  shell.append(nav,body);body.append(common,panes,status);
  // Move nodes before replacing the old staging markup. Labels always travel with inputs.
  if(page==='ml-production-demo.html'){
    const reason=shared[2]; reason.classList.add('dv-reason'); 
  }
  shared.forEach(e=>common.append(e));
  if(page==='release-demo.html'){
    const model=common.querySelector('#model');model.parentElement.classList.add('dv-release-common');
  }
  const buttons=[], panels=[];
  views.forEach((v,i)=>{
    const button=node('button',v.label,'dv-nav-button');button.type='button';
    button.dataset.demoView=v.key;button.setAttribute('aria-controls','dv-'+v.key);
    nav.append(button);buttons.push(button);
    const panel=node('section','','dv-view');panel.id='dv-'+v.key;panel.dataset.demoPane=v.key;
    const h=node('h2',v.heading);h.id='dv-heading-'+v.key;panel.setAttribute('aria-labelledby',h.id);
    panel.append(h,...v.nodes);panes.append(panel);panels.push(panel);
    button.addEventListener('click',()=>activate(i,true));
  });
  function activate(i,update){
    buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
    panels.forEach((p,k)=>{p.hidden=i!==k;});
    if(update){const url=new URL(location.href);url.searchParams.set('view',views[i].key);history.replaceState(history.state,'',url);}
    root.dispatchEvent(new Event('dv-change'));
  }
  root.replaceChildren(shell);
  root.classList.add('dv-root');
  const requested=new URLSearchParams(location.search).get('view');
  activate(Math.max(0,views.findIndex(v=>v.key===requested)),false);
})();
