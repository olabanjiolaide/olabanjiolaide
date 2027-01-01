/* On-demand public browser previews. No private source or data is embedded. */
(() => {
  'use strict';
  const fr=document.documentElement.lang==='fr';
  const t=(en,french)=>fr?french:en;
  const configs={
    'ml-production-lab':{demo:'ml-production-demo',views:[['deployment','Deployment','Déploiement'],['inference','Inference','Inférence'],['recovery','Monitoring & recovery','Suivi et reprise'],['activity','Activity','Activité']]},
    'network-scheduler-lab':{demo:'network-scheduler-demo',views:[['compare','Comparison','Comparaison'],['replay','Queue replay','Relecture des files'],['users','Per-user queues','Files par utilisateur']]},
    'edge-sensor-monitor':{demo:'edge-sensor-demo',views:[['replay','Replay','Relecture'],['review','Incident review','Examen des incidents'],['evidence','Evidence','Éléments de preuve']]},
    'wearable-twin-lab':{demo:'wearable-twin-demo',views:[['replay','Replay','Relecture'],['review','Confidence review','Examen de la confiance'],['evidence','Evidence','Éléments de preuve']]},
    'real-time-data-platform':{demo:'stream-demo',bilingual:true,views:[['fleet','Fleet telemetry','Télémétrie'],['audit','Delivery audit','Audit des livraisons']]},
    'cloud-native-ml-platform':{demo:'release-demo',bilingual:true,views:[['predictions','Predictions','Prédictions'],['gate','Release gate','Critères de mise en service']]},
    'research-evidence-assistant':{demo:'research-evidence-demo',hash:true,views:[['new','Claim review','Examen des affirmations'],['records','All records','Tous les dossiers'],['resolved','Resolved','Dossiers confirmés'],['overview','Overview','Vue d’ensemble']]}
  };
  const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;};
  function attach(article,id){
    const cfg=configs[id];
    if(!cfg)return;
    const project=window.portfolioTours[id];
    const panel=make('section','project-interface');
    panel.dataset.interfaceProject=id;
    const heading=make('h5','pi-title',t('Explore the interface','Explorer l’interface'));
    heading.id='interface-'+id;panel.setAttribute('aria-labelledby',heading.id);
    const scope=make('p','pi-scope',t('Interactive browser preview · no private backend or live inference','Aperçu interactif dans le navigateur · aucun service privé ni inférence en direct')+(fr&&!cfg.bilingual?' · Démo en anglais':''));
    const controls=make('div','pi-controls');controls.setAttribute('role','group');controls.setAttribute('aria-label',t('Choose an interface view','Choisir une vue'));
    const slot=make('div','pi-frame-slot');slot.hidden=true;
    const status=make('p','pi-status');status.setAttribute('role','status');status.hidden=true;
    const bottom=make('div','pi-bottom');bottom.hidden=true;
    const full=make('a','text-link',t('Open full walkthrough','Ouvrir la démo complète'));
    const close=make('button','pi-close',t('Close preview (reset)','Fermer l’aperçu (réinitialiser)'));close.type='button';
    bottom.append(full,close);
    panel.append(heading,scope,controls,slot,status,bottom);
    const urls=(key,embedded=false)=>{
      const url=new URL(cfg.demo+'.html',location.href);url.searchParams.set('lang',fr?'fr':'en');
      if(cfg.hash)url.hash=key;else url.searchParams.set('view',key);
      if(embedded)url.searchParams.set('embed','1');return url;
    };
    let frame=null,selected=null,ready=false;
    const links=cfg.views.map(([key,en,french])=>{
      const a=make('a','pi-view-link',t(en,french));a.href=urls(key).href;a.dataset.interfaceView=key;
      a.addEventListener('click',event=>{
        if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
        event.preventDefault();choose(key);
      });controls.append(a);return a;
    });
    const mark=key=>{
      selected=key;links.forEach(a=>{if(a.dataset.interfaceView===key)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
      full.href=urls(key).href;
    };
    const send=()=>frame?.contentWindow?.postMessage({type:'portfolio-select-view',view:selected},location.origin);
    function choose(key){
      mark(key);
      if(!frame){
        frame=make('iframe','pi-frame');frame.title=project.name+' — '+t('interactive preview','aperçu interactif');
        frame.src=urls(key,true).href;frame.loading='eager';frame.referrerPolicy='same-origin';
        slot.append(frame);slot.hidden=false;bottom.hidden=false;status.hidden=false;
        status.textContent=t('Loading browser preview…','Chargement de l’aperçu…');
      }else if(ready)send();
    }
    window.addEventListener('message',event=>{
      if(event.origin!==location.origin||!frame||event.source!==frame.contentWindow)return;
      const data=event.data;
      if(!data||typeof data!=='object')return;
      if(data.type==='portfolio-preview-ready'){ready=true;send();status.textContent=t('Preview loaded. State stays in this preview while it is open.','Aperçu chargé. L’état est conservé tant que cet aperçu reste ouvert.');}
      if(data.type==='portfolio-preview-view'&&cfg.views.some(v=>v[0]===data.view))mark(data.view);
      if(data.type==='portfolio-preview-height'&&Number.isFinite(data.height))frame.style.height=Math.min(1600,Math.max(500,Math.ceil(data.height)))+'px';
    });
    close.addEventListener('click',()=>{const last=links.find(a=>a.dataset.interfaceView===selected);frame?.remove();frame=null;ready=false;selected=null;slot.hidden=true;bottom.hidden=true;status.hidden=true;links.forEach(a=>a.removeAttribute('aria-current'));last?.focus();});
    article.append(panel);
  }
  document.querySelectorAll('#work .specialization article').forEach(article=>{
    const video=article.querySelector('.card-video');
    if(video)attach(article,new URL(video.href).searchParams.get('project'));
  });
})();
