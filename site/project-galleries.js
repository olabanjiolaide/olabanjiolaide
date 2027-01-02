/* Static screenshot galleries: public browser-only teaching demos, never private backends. */
(() => {
  'use strict';
  const fr = document.documentElement.lang === 'fr';
  const t = (en, french) => fr ? french : en;
  const projects = {
    'ml-production-lab': [
      ['deployment','Deployment','Déploiement','Promote a validated synthetic model fixture.','Promotion d’un modèle de démonstration validé.'],
      ['inference','Inference','Inférence','Inspect the versioned fixture response.','Inspection de la réponse du modèle de démonstration.'],
      ['recovery','Recovery','Reprise','Review an alert and the recorded rollback.','Examen d’une alerte et du retour à la version précédente.']
    ],
    'network-scheduler-lab': [
      ['compare','Policy comparison','Comparaison','Compare scheduling policies on a matched bursty trace.','Comparaison des politiques sur une même trace de trafic en rafales.'],
      ['replay','Queue replay','Relecture','Inspect queue and service changes at a selected slot.','Inspection des files et du service à un créneau donné.'],
      ['users','Per-user queues','Files par utilisateur','Inspect the per-user queue snapshot.','Inspection des files par utilisateur.']
    ],
    'edge-sensor-monitor': [
      ['replay','Sensor replay','Relecture','Inspect a simulated temperature incident.','Inspection d’un incident de température simulé.'],
      ['review','Incident review','Examen','Review and acknowledge the simulated incident.','Examen et acquittement de l’incident simulé.'],
      ['evidence','Evidence','Éléments de preuve','Review the recording and acknowledgement trail.','Examen de l’enregistrement et de la trace d’acquittement.']
    ],
    'wearable-twin-lab': [
      ['replay','Signal replay','Relecture','Inspect a synthetic wearable replay.','Inspection d’une relecture synthétique de signaux portables.'],
      ['review','Confidence review','Confiance','Inspect uncertainty when a window is missing.','Inspection de l’incertitude lorsqu’une fenêtre manque.'],
      ['evidence','Evidence','Éléments de preuve','Review the missing-window evidence and events.','Examen des données manquantes et des événements.']
    ],
    'real-time-data-platform': [
      ['fleet','Fleet telemetry','Télémétrie','Observe synthetic fleet telemetry and detector summaries.','Observation de la télémétrie synthétique et des indicateurs.'],
      ['audit','Delivery audit','Audit des livraisons','Inspect replay-safe duplicate-delivery accounting.','Inspection des doublons lors de la relecture.'],
      ['heat','Heat-burst scenario','Pic de chaleur','Inspect fleet telemetry under a synthetic heat burst.','Inspection de la télémétrie lors d’un pic de chaleur simulé.']
    ],
    'cloud-native-ml-platform': [
      ['predictions','Predictions','Prédictions','Compare recorded model prediction fixtures.','Comparaison des prédictions de démonstration.'],
      ['gate','Release eligible','Mise en service admissible','Inspect a passing release-gate example.','Inspection d’un exemple admissible à la mise en service.'],
      ['blocked','Release blocked','Mise en service bloquée','Inspect a candidate that fails the release gate.','Inspection d’un candidat rejeté par les critères.']
    ],
    'research-evidence-assistant': [
      ['new','Claim review','Examen','Review a synthetic claim and its supporting excerpts.','Examen d’une affirmation synthétique et des extraits associés.'],
      ['records','Review records','Dossiers','Inspect the saved review record.','Inspection du dossier de révision enregistré.'],
      ['overview','Review overview','Vue d’ensemble','Inspect session-level review totals.','Inspection des totaux de la séance de révision.']
    ],
    'tridecept-marl': [
      ['viewer','Recorded results','Résultats enregistrés','Previously published read-only historical results viewer.','Visualiseur de résultats historiques publié précédemment.'],
      ['status','Research status','État de la recherche','Published project status and remaining validation.','État publié du projet et validation restante.'],
      ['limitations','Evaluation & limits','Évaluation et limites','Published aggregate evaluation and its limitations.','Évaluation agrégée publiée et ses limites.']
    ],
    'support-ticket-ai': [
      ['workspace-modern-light','Workspace','Espace de travail','Review a model suggestion before confirming a category.','Examiner une suggestion avant de confirmer une catégorie.'],
      ['requests-overview','All requests','Toutes les demandes','Browse saved requests and review statuses.','Parcourir les demandes enregistrées et leur statut.'],
      ['requests-resolved','Resolved','Résolues','Review requests marked as resolved.','Consulter les demandes résolues.']
    ]
  };
  const make = (tag, cls, txt) => { const node=document.createElement(tag);if(cls)node.className=cls;if(txt)node.textContent=txt;return node; };
  const sizes = '(max-width: 600px) calc(100vw - 64px), (max-width: 1164px) calc(100vw - 100px), 1060px';
  function attach(article, id) {
    const support = id === 'support-ticket-ai', research = id === 'tridecept-marl';
    if(!projects[id] || (support && !fr)) return; // Keep the original English Support Ticket AI gallery untouched.
    const views = projects[id], name = window.portfolioTours[id].name;
    const figure = make('figure','project-preview interactive-preview project-gallery');
    figure.dataset.galleryProject=id;figure.setAttribute('aria-label', name + ' — ' + t('interface screenshots','captures d’écran'));
    const top = make('div','preview-topbar');
    top.append(make('span','',name), make('span','gallery-kind',research?t('Research evidence','Éléments de recherche'):t('Interface screenshots','Captures d’écran')));
    const controls=make('div','preview-controls');controls.setAttribute('role','group');
    controls.setAttribute('aria-label', name + ' — ' + t('choose a screenshot','choisir une capture'));
    const stage=make('div','preview-stage'), link=make('a','gallery-image-link');
    const img=make('img','gallery-image');img.id='gallery-screen-'+id;img.loading='lazy';img.decoding='async';img.sizes=sizes;
    const caption=make('figcaption','gallery-caption');caption.setAttribute('aria-live','polite');
    const disclosure=make('p','preview-disclosure'), full=make('a','',t('View full-size screenshot','Voir la capture en taille réelle'));
    const description=make('span','gallery-scope',research?t('Read-only published results and case-study excerpts · No live simulation or private source.','Résultats publiés et extraits de l’étude de cas en anglais · Aucune simulation en direct ni source privée.'):support?t('Screenshots from the public project.','Captures du projet public (interface en anglais).'):t('Public browser demo · Synthetic or recorded examples · Not the private application.','Démo publique dans le navigateur · Exemples synthétiques ou enregistrés · Interface en anglais, distincte de l’application privée.'));
    disclosure.append(full,description);stage.append(link);link.append(img);figure.append(top,controls,stage,caption,disclosure);
    const source=(view,width)=>support?'images/'+view[0]+'-'+width+'.webp':research&&view[0]==='viewer'?'images/tridecept-results-viewer-'+width+'.webp':'images/galleries/'+id+'-'+view[0]+'-'+width+'.webp';
    const widths=view=>support?[480,800,1440]:research&&view[0]==='viewer'?[480,800,1348]:[560,1120];
    const srcset=view=>widths(view).map(w=>source(view,w)+' '+w+'w').join(', ');
    const maximum=view=>widths(view).at(-1);
    const label=view=>t(view[1],view[2]), detail=view=>t(view[3],view[4]);
    let selected=0, request=0;
    function display(index) {
      const view=views[index];selected=index;figure.dataset.activeView=view[0];img.srcset=srcset(view);img.src=source(view,maximum(view));
      img.alt=name+' — '+label(view)+'. '+detail(view);link.href=img.src;full.href=img.src;link.setAttribute('aria-label',t('View full-size screenshot: ','Voir la capture en taille réelle : ')+label(view));
      caption.textContent=label(view)+' · '+detail(view);img.removeAttribute('aria-busy');
      buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    }
    const buttons=views.map((view,index)=>{
      const button=make('button','',label(view));button.type='button';button.dataset.galleryView=view[0];button.setAttribute('aria-controls',img.id);
      button.addEventListener('click',()=>{
        const token=++request;
        if(index===selected){display(index);return;}
        caption.textContent=t('Loading screenshot…','Chargement de la capture…');img.setAttribute('aria-busy','true');
        const preload=new Image();preload.sizes=sizes;
        preload.onload=()=>{if(token===request)display(index);};
        preload.onerror=()=>{if(token===request){img.removeAttribute('aria-busy');caption.textContent=t('Unable to load this screenshot. The current screenshot is still available.','Impossible de charger cette capture. La capture actuelle reste disponible.');}};
        preload.srcset=srcset(view);preload.src=source(view,maximum(view));
      });
      controls.append(button);return button;
    });
    display(0);
    // Keep the approved local-app screenshots on their case studies, without duplicate landing-page visuals.
    const previous=article.querySelector(':scope > .edge-project-preview, :scope > .wearable-project-preview, :scope > .tri-project-preview');
    if(previous)previous.replaceWith(figure);
    else {
      const meta=article.querySelector(':scope > .project-meta'), heading=article.querySelector(':scope > h4');
      if(meta)meta.after(figure);else if(heading)heading.after(figure);else article.prepend(figure);
    }
  }
  document.querySelectorAll('#work .specialization article').forEach(article=>{
    const video=article.querySelector('.card-video');
    if(video)attach(article,new URL(video.href).searchParams.get('project'));
  });
})();
