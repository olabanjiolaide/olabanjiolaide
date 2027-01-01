(() => {
  'use strict';
  const tours = window.portfolioTours;
  const keys = Object.keys(tours);
  const query = new URLSearchParams(location.search);
  const page = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  const find = selector => document.querySelector(selector);
  let lang = query.get('lang');
  try {
    if (['en','fr'].includes(lang)) localStorage.setItem('ola-language', lang);
    else lang = localStorage.getItem('ola-language');
  } catch (_) {}
  const fr = lang === 'fr';
  lang = fr ? 'fr' : 'en';
  const t = (en, french) => fr ? french : en;
  const film = id => 'walkthroughs.html?project=' + id;
  const main = find('main');
  document.documentElement.lang = lang;
  const select = document.createElement('select');
  select.className = 'language';
  select.setAttribute('aria-label', t('Language','Langue'));
  select.innerHTML = '<option value="en" lang="en">English</option><option value="fr" lang="fr">Français</option>';
  select.value = lang;
  find('.brand').after(select);
  select.addEventListener('change', () => {
    const url = new URL(location.href);
    url.searchParams.set('lang', select.value);
    if (find('video')) url.searchParams.set('at', Math.floor(find('video').currentTime));
    if (demo && find('#review-notes') && (find('#review-notes').value || find('.demo-records article')) &&
        !confirm(t('Changing language reloads the demo and clears session notes. Continue?', 'Changer de langue recharge la démo et efface les notes de la session. Continuer ?'))) {
      select.value = lang;
      return;
    }
    location.assign(url);
  });
  function links(id) {
    const entry = tours[id];
    return '<div class="tour-links"><a href="'+id+'.html">'+t('Case study','Étude de cas')+'</a>'+
      (entry.demo ? '<a href="'+entry.demo+'.html">'+t('Try demo',entry.bilingual?'Démo interactive':'Démo en anglais')+'</a>' : '')+'</div>';
  }
  function showFilm() {
    const id = keys.includes(query.get('project')) ? query.get('project') : keys[0];
    const entry = tours[id], info = entry[lang];
    const clip = id + (entry.bilingual && fr ? "-fr" : "");
    const next = keys[(keys.indexOf(id) + 1) % keys.length];
    const label = t('Project videos','Vidéos des projets');
    document.title = entry.name + ' | ' + label + ' · Olabanji Olaide';
    find('#screen').innerHTML = `
      <p class="section-kicker"><a href="index.html#work">${t('Projects','Projets')}</a> &nbsp; / &nbsp; ${label} &nbsp; · &nbsp; 0${keys.indexOf(id)+1} / ${String(keys.length).padStart(2,"0")}</p>
      <h1>${entry.name}</h1><p class="deck">${info.title}</p>
      <div class="theatre"><div>
      <video controls playsinline preload="metadata" poster="tours/${clip}.jpg" aria-label="${entry.name}" src="tours/${clip}.mp4">
      ${['en','fr'].map(code => `<track kind="captions" label="${code==='fr'?'Français':'English'}" srclang="${code}" src="tours/${id}.${code}.vtt" ${code===lang?'default':''}>`).join('')}
      </video>
      <p class="byline">24 s · ${t('Narrated with captions','Narré avec sous-titres')} · ${entry.demo?t('Simulated browser demo',entry.bilingual?'Démo simulée':'Démo simulée en anglais'):id==='tridecept-marl'?t('Pilot results','Résultats pilotes'):t('Fictional example','Exemple fictif')}</p>
      <div class="tour-tools">
        <button type="button" id="back-step">${t('Previous step','Étape précédente')}</button>
        <span id="step-count"></span>
        <button type="button" id="next-step">${t('Next step','Étape suivante')}</button>
      </div>
      <p class="active-line" id="current-caption"></p>
      ${links(id)}
      <a class="film-link" href="${film(next)}">${t('Next video','Vidéo suivante')} · ${tours[next].name} →</a></div><nav class="playlist" aria-label="${label}">${keys.map((k,i) => `<a href="${film(k)}" ${k===id?'aria-current="page"':''}><small>0${i+1}</small>${tours[k].name}</a>`).join('')}</nav></div>
      <section class="notes"><h2>${t('Transcript','Transcription')}</h2>
      ${info.steps.map((s,i)=>`<button type="button" data-at="${6*i}"><span>0:${String(i*6).padStart(2,'0')}</span>${s}</button>`).join('')}
      <h2>${t('What the project tests','Ce que le projet évalue')}</h2><p>${info.result}</p></section>`;
    const video = find('video');
    const at = Number(query.get('at'));
    if (at > 0 && at < 24) video.currentTime = at;
    for (const track of video.textTracks) track.mode = track.language === lang ? 'showing' : 'disabled';
    const steps = [...document.querySelectorAll('[data-at]')];
    const current = () => steps.reduce((index, b, i) => Number(b.dataset.at) <= video.currentTime ? i : index, 0);
    const previous = find('#back-step'), forward = find('#next-step');
    let last = -1;
    function highlight() {
      const index = current();
      if (last === index) return;
      last = index;
      steps.forEach((button, i) => {
        if (i === index) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
      });
      find('#step-count').textContent = (index + 1) + ' / ' + steps.length;
      find('#current-caption').textContent = info.steps[index];
      previous.disabled = index === 0;
      forward.disabled = index === steps.length - 1;
    }
    previous.onclick = () => steps[current() - 1]?.click();
    forward.onclick = () => steps[current() + 1]?.click();
    ['loadedmetadata', 'timeupdate', 'seeked'].forEach(event => video.addEventListener(event, highlight));
    highlight();
    steps.forEach(button => button.onclick = () => {
      video.currentTime = Number(button.dataset.at);
      video.scrollIntoView({block:'center'});
      video.play().catch(() => video.focus());
    });
  }
  if (page === 'walkthroughs') showFilm();
  const demo = keys.find(k => tours[k].demo === page);
  if (demo) {
    main.lang = tours[demo].bilingual ? lang : 'en';
    main.insertAdjacentHTML('afterbegin', '<p lang="'+lang+'"><a class="film-link" href="'+film(demo)+'">'+
      t('Watch video · 24 s','Voir la vidéo sous-titrée · 24 s')+'</a>'+
      (tours[demo].bilingual?'':t('',' · Démo interactive en anglais'))+'</p>');
  }
  if (!fr) return;
  const outcomes = {
  "real-time-data-platform": {
    "lead": "Après le redémarrage d’un consommateur Kafka, le registre a conservé 200 relevés uniques et écarté 100 doublons.",
    "flow": [
      "Messages Kafka",
      "Registre PostgreSQL",
      "Agrégats par minute"
    ]
  },
  "cloud-native-ml-platform": {
    "lead": "Sur un seul nœud, Kubernetes est passé de deux à quatre réplicas disponibles sous charge.",
    "flow": [
      "Jeu de test Iris",
      "Services isolés",
      "Décision de déploiement"
    ]
  },
  "ml-production-lab": {
    "lead": "Après une panne simulée, le modèle de secours a traité les 12 requêtes de test.",
    "flow": [
      "Entraînement",
      "Validation de version",
      "Surveillance et restauration"
    ]
  },
  "network-scheduler-lab": {
    "lead": "Avec 128 utilisateurs simulés et un trafic en rafales, le taux de livraison en ordonnancement circulaire est passé de 2,94 % à 87,92 % en augmentant la capacité.",
    "flow": [
      "Trafic simulé",
      "Ordonnancement",
      "Comparaison des files"
    ]
  },
  "support-ticket-ai": {
    "lead": "Sur 44 demandes de test, le modèle a trouvé la bonne catégorie pour 17 demandes sur 22 en anglais et 6 sur 22 en français.",
    "flow": [
      "Demande",
      "Catégorie proposée",
      "Validation humaine"
    ]
  },
  "tridecept-marl": {
    "lead": "Neuf des dix comparaisons se sont soldées par une égalité. Un seul essai explique tout le gain moyen.",
    "flow": [
      "Observation simulée",
      "Politique de défense",
      "Comparaison à graines identiques"
    ]
  },
  "edge-sensor-monitor": {
    "lead": "Sur 180 essais simulés, une interruption de 45 pas de temps pouvait masquer une panne entière.",
    "flow": [
      "Relevés simulés",
      "Détection statistique",
      "Examen des incidents"
    ]
  },
  "wearable-twin-lab": {
    "lead": "Sur 432 fenêtres simulées, l’erreur de calibration était de 6,34 % au total et de 14,55 % en moyenne par personne.",
    "flow": [
      "Signaux portables",
      "Estimation de l’état",
      "Évaluation par personne"
    ]
  },
  "research-evidence-assistant": {
    "lead": "Les 58 citations correspondaient au texte original dans un corpus de cinq articles.",
    "flow": [
      "Question",
      "Recherche de pages",
      "Vérification des citations"
    ]
  }
};
  // Keep French navigation working when the browser blocks preference storage.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || link.getAttribute('href').startsWith('#')) return;
    const next = new URL(link.href);
    if (next.origin !== location.origin || !next.pathname.endsWith('.html') || next.searchParams.has('lang')) return;
    next.searchParams.set('lang','fr');
    link.href = next.href;
  }, true);
  function translate(root, words) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode, key = node.data.trim();
      if (Object.hasOwn(words,key)) node.data = node.data.replace(key,words[key]);
    }
  }
  const common = {'About':'À propos','Research':'Recherche','Projects':'Projets','Experience':'Expérience','Download CV (PDF)':'CV en anglais (PDF)','Profiles':'Profils','Location':'Lieu','Open to relocation within Canada':'Mobilité partout au Canada','Copy email':'Copier le courriel','Privacy':'Confidentialité','Back to top':'Haut de page','Back to portfolio':'Retour au portfolio','Olabanji Olaide · Applied AI & ML engineering':'Olabanji Olaide · IA appliquée et apprentissage automatique','Skip to content':'Aller au contenu','Analytics preferences':'Préférences de mesure','Optional visitor statistics':'Statistiques de visite facultatives','Allow Google Analytics to measure page visits and demo, CV, and profile-link clicks? Demo text is never included. Your choice is saved on this browser.':'Autorisez-vous Google Analytics à mesurer les visites et les clics sur les démos, le CV et les profils ? Le texte des démos est exclu. Votre choix reste dans ce navigateur.','Privacy details':'Confidentialité','Accept analytics':'Accepter','Decline analytics':'Refuser'};
  ['.portfolio-header','.site-footer','.skip','.analytics-choice'].forEach(s => translate(find(s),common));
  find('.portfolio-header nav').ariaLabel = 'Navigation principale';
  const menu = find('.mobile-menu-toggle');
  new MutationObserver(() => menu.querySelector('.menu-label').textContent = menu.ariaExpanded==='true'?'Fermer':'Menu').observe(menu,{attributes:true,attributeFilter:['aria-expanded']});
  if (page === 'index') {
    document.title = 'Olabanji Olaide | IA appliquée et apprentissage automatique';
    translate(find('.hero'),{...common,'Open to applied AI & ML engineering opportunities':'Disponible pour un poste en IA appliquée ou en apprentissage automatique','Montréal · Open to relocation within Canada':'Montréal · Mobilité partout au Canada','AI research & machine learning engineering':'Recherche en IA et ingénierie de l’apprentissage automatique','Multimodal learning. Distributed systems. Practical tools.':'Apprentissage multimodal, systèmes distribués et outils pratiques.','I study multimodal and federated learning under privacy and resource constraints, and build Python tools for model evaluation and human review.':'J’étudie l’apprentissage multimodal et fédéré sous contraintes de confidentialité et de ressources. Je développe des outils Python pour évaluer les modèles et faciliter la révision humaine.','Network Intelligence and Innovation Lab (NI2Lab) · Concordia University':'Network Intelligence and Innovation Lab (NI2Lab) · Université Concordia','Explore my work':'Voir mes projets','Research areas':'Axes de recherche','Multimodal learning':'Apprentissage multimodal','Federated learning':'Apprentissage fédéré','Privacy-aware edge AI':'IA en périphérie et confidentialité','Engineering':'Ingénierie','Python · Machine learning':'Python · Apprentissage automatique','Evaluation · API services':'Évaluation · Services API','Opportunities':'Postes recherchés','Applied AI, ML engineering, and Python development in Canada':'IA appliquée et développement Python au Canada'});
    find('.portrait img').alt = 'Olabanji Olaide';
    find('.profile-panel').ariaLabel = 'Profil';
    const section = (id,title,html) => {
      const el = find('#'+id);
      el.className = 'wrap french';
      el.removeAttribute('aria-labelledby');
      el.innerHTML = '<h2>'+title+'</h2>'+html;
    };
    section('research','Recherche','<p>Au NI2Lab de l’Université Concordia, j’étudie la combinaison de plusieurs types de données réparties entre des appareils dont les capacités varient. Je mesure comment la qualité des données, la protection de la vie privée et les ressources de calcul influencent la performance des modèles.</p>');
    find('#research-output').innerHTML = `<p class="section-kicker">NI2Lab · Université Concordia</p><h2 id="output-title">Travaux de recherche</h2><div class="output-grid"><div><h3>Logiciels de recherche multimodale</h3><p>J’ai développé des outils en Python et PyTorch pour synchroniser le texte, le son et la vidéo, fusionner ces signaux et comparer les apprentissages des clients distribués.</p></div><div><h3>Évaluation reproductible</h3><p>J’ai comparé les configurations avec cinq graines aléatoires, choisi les modèles sur les données de validation et réservé un jeu de test distinct pour l’évaluation finale.</p></div></div><a class="text-link" href="documents/Olabanji_Olaide_CV.pdf">Expérience de recherche dans mon CV (PDF en anglais)</a>`;
    const frGroups = [
      ['trustworthy-ai','IA et apprentissage automatique fiables',['support-ticket-ai','ml-production-lab']],
      ['distributed-systems','Systèmes distribués intelligents',['network-scheduler-lab','edge-sensor-monitor','real-time-data-platform','cloud-native-ml-platform']],
      ['digital-twins-research','Jumeaux numériques humains et recherche appliquée',['wearable-twin-lab','research-evidence-assistant']]
    ];
    const frCard = id => `<article><h4>${tours[id].name}</h4><p>${outcomes[id].lead}</p><div class="card-resources"><a class="card-video" href="${film(id)}" aria-label="Voir la vidéo de ${tours[id].name}, 24 secondes">Vidéo · 24 s</a><a class="project-case-link" href="${id}.html">Étude de cas</a><a class="flow-link" href="${id}.html#architecture">Voir le fonctionnement</a></div>${tours[id].demo?'<div class="tour-links"><a href="'+tours[id].demo+'.html">'+(tours[id].bilingual?'Démo interactive':'Démo en anglais')+'</a></div>':''}</article>`;
    section('work','Projets d’ingénierie',frGroups.map(([key,title,ids])=>'<div class="specialization" data-pillar="'+key+'"><h3 class="specialization-title">'+title+'</h3><div class="collection">'+ids.map(frCard).join('')+'</div></div>').join('')+
      '<div class="specialization" data-pillar="additional"><h3 class="specialization-title">Autres prototypes de recherche</h3><div class="collection">'+frCard('tridecept-marl')+'</div><h4 class="development-note">Recherche initiale en défense et aérospatiale</h4><p class="development-note">Développement initial · Code privé · Données de recherche publiques ou synthétiques</p><div class="development-projects"><div><h4>DDIL Tactical Telemetry Lab</h4><p>Fiabilité de la télémétrie synthétique et révision humaine traçable. Aucune intégration sur le terrain.</p></div><div><h4>Predictive Maintenance RUL Lab</h4><p>Prévision de durée de vie restante et incertitude pour la recherche sur la maintenance.</p></div><div><h4>Doctrine Evidence Triage Lab</h4><p>Vérification des citations et désaccords dans les documents publics, avec révision humaine.</p></div></div><p class="development-note">Validation indépendante et présentations publiques à venir.</p></div>');
    section('skills','Compétences techniques','<p>Python, FastAPI, Streamlit et SQLite pour les services de prédiction. NumPy, pandas, PyTorch et scikit-learn pour les expériences et la comparaison des modèles. Git, Linux, Docker et GitHub Actions pour les tests et le déploiement continu (CI/CD). Kubernetes et Terraform pour le déploiement et la reprise.</p>');
    section('experience','Expérience et formation','<p>Depuis septembre 2022, je travaille comme assistant de recherche au NI2Lab. De 2023 à 2026, j’ai aussi été auxiliaire d’enseignement à Concordia pour les cours ENGR 411, ENCS 8011 et COEN 320.</p><p>Je poursuis une maîtrise en sciences appliquées en génie électrique et informatique à Concordia. J’ai obtenu une maîtrise en informatique à l’Université d’Ibadan et un diplôme en génie informatique à LAUTECH.</p><a href="about.html">Mon parcours</a>');
    section('connect','Me joindre','<p>Pour discuter d’un poste en IA appliquée ou d’une collaboration de recherche au Canada, écrivez-moi à <a href="mailto:olabanjiolaide@gmail.com">olabanjiolaide@gmail.com</a>.</p>');
  } else if (keys.includes(page)) {
    const decisions = {
  "real-time-data-platform": [
    "L’alerte est-elle arrivée à temps ?",
    "Si le refroidissement dure trois relevés, une alerte au quatrième arrive trop tard. Le rapport distingue les essais sans alerte de ceux où le premier signal survient après l’événement. Les 12 combinaisons conservent leurs résultats. Les essais de réchauffement se terminent avec l’événement et ne permettent donc pas de mesurer les alertes tardives."
  ],
  "cloud-native-ml-platform": [
    "Quel modèle a répondu ?",
    "Une requête mal acheminée peut donner au candidat les résultats du modèle de référence. Je vérifie la version et la classe de chaque réponse, puis la concordance des scores avec les 45 observations. Une erreur de routage interrompt le test. Le rapport distingue les échecs de précision et de latence."
  ],
  "ml-production-lab": [
    "Pourquoi interrompre le déploiement ?",
    "Le service indique la première étape en échec et le numéro de la tentative. Il distingue notamment le chargement, les probabilités invalides et la latence. Les informations restent en mémoire sans exposer le contenu des requêtes. Un changement de modèle de référence peut interrompre le déploiement avant le premier essai."
  ],
  "network-scheduler-lab": [
    "Quels essais sont comparables ?",
    "Quand aucun paquet n’arrive, le délai moyen est indéfini. Les essais les plus difficiles peuvent ainsi disparaître de la moyenne. Le tableau indique les valeurs disponibles seulement pour A, seulement pour B ou pour aucun des deux. Seules les paires complètes contribuent à l’écart apparié. Il faut au moins deux paires pour afficher un intervalle."
  ],
  "edge-sensor-monitor": [
    "La panne était-elle observable ?",
    "Un appareil silencieux peut donner l’impression que la panne est résolue. Je distingue les pannes masquées par une coupure, celles observées seulement pendant l’initialisation, celles manquées après cette étape et celles détectées. Le rappel sur les événements évaluables reste indéfini si aucun événement ne pouvait être évalué."
  ],
  "wearable-twin-lab": [
    "Quelles fenêtres ont reçu une décision ?",
    "Le tableau de bord et le fichier CSV distinguent, pour chaque personne, la couverture des fenêtres de stress et celle des périodes de référence. Au seuil de confiance de 0,65, zéro signifie que toutes les fenêtres de cette classe ont été écartées. Une case vide indique que la classe était absente. Ces résultats restent expérimentaux."
  ],
  "tridecept-marl": [
    "Un seul essai change-t-il la conclusion ?",
    "Dans le pilote à sélection aléatoire, neuf paires sont à égalité. Le seul gain de 88 points vient de la graine 11004. Sans cette paire, l’écart moyen passe de +8,8 à zéro. Le rapport signale les retraits qui annulent ou inversent le signe de la moyenne. Toutes les paires restent dans le résultat principal."
  ],
  "research-evidence-assistant": [
    "D’où vient le désaccord ?",
    "Deux personnes peuvent interpréter différemment le même extrait. L’assistant distingue ce cas des désaccords entre passages d’un même article ou entre articles. Il relie chaque doublon à l’avis conservé et signale les conflits et les abstentions pour examen. Une citation exacte ne suffit pas à prouver une affirmation."
  ]
};
    const info = tours[page].fr;
    document.title = tours[page].name + ' | Étude de cas';
    main.className = 'wrap cinema';
    main.innerHTML = `<p class="section-kicker">ÉTUDE DE CAS · ${page==='support-ticket-ai'?'CODE PUBLIC':'CODE PRIVÉ'}</p><h1>${tours[page].name}</h1><p class="deck">${outcomes[page].lead}</p>
      <a class="button" href="${film(page)}">Voir la vidéo · 24 s</a>
      <figure class="project-pipeline" id="architecture"><figcaption>Fonctionnement</figcaption><ol>${outcomes[page].flow.map((step,i)=>`<li><span class="pipeline-index">0${i+1}</span><strong>${step}</strong></li>`).join('')}</ol></figure>
      ${decisions[page] ? `<h2>${decisions[page][0]}</h2><p>${decisions[page][1]}</p>` : ''}
      ${page==='support-ticket-ai'?`<h2>Cas d’usage</h2><p>« Je ne peux pas me connecter et on m’a facturé deux fois. » Si le service client classe cette demande uniquement sous la facturation, le problème d’accès risque de rester sans réponse.</p><p>Dans la démonstration, le scénario à deux problèmes laisse la catégorie ouverte. Dans l’application locale, la personne responsable peut consigner le résultat de chaque démarche et transmettre la conversation à un collègue.</p>
      <h2>Fonctionnement technique</h2><p>Le <a href="https://github.com/olabanjiolaide/support-ticket-ai/blob/0dcdca17979b17f6dd6b74268ba8a48ce317d3f5/support_ticket_ai/train.py">modèle de référence</a> pondère les mots et les paires de mots consécutifs avec TF-IDF. Une régression logistique propose une catégorie parmi onze via FastAPI. La validation humaine reste obligatoire. SQLite conserve la prédiction initiale et les corrections sans réentraîner le modèle.</p>
      <h2>Résultats et limites</h2><p>Dans un <a href="https://github.com/olabanjiolaide/support-ticket-ai/blob/0dcdca17979b17f6dd6b74268ba8a48ce317d3f5/docs/74-container.md">essai local avec Docker</a>, 95 % des appels de prédiction après préchauffage ont pris au plus 1,65 ms. Cette mesure exclut le clavardage, les écritures en base et le réseau Internet.</p><p>Le modèle a proposé une catégorie pour chaque demande, y compris les 16 erreurs sur 22 en français. Le prototype ne communique avec aucun système de billetterie externe. Une étude sur le terrain devrait mesurer les problèmes oubliés et les délais de réponse et de résolution par rapport au tri manuel.</p>`:`<h2>Résultats et limites</h2><p>${info.result}</p>`}

      ${page==='research-evidence-assistant'?'<p>L’outil vérifie les citations sur la page physique du PDF et peut cibler certaines colonnes ou lignes. Sur 40 questions, 38 décisions de répondre ou de s’abstenir correspondaient aux attentes.</p>':''}
      ${page==='cloud-native-ml-platform'?'<h2>Décision de déploiement</h2><p>J’ai entraîné un classifieur sur 105 fleurs du jeu de données <a href="https://doi.org/10.24432/C56C76">Iris de l’UCI</a>. Le candidat a reçu les mêmes 45 exemples de test sur un service isolé. Il devait obtenir au moins 90 % de bonnes réponses, perdre au plus deux points par rapport au modèle de référence et répondre en 250 ms ou moins dans 95 % des cas. La promotion reste une décision distincte.</p><h2>Résilience et capacité</h2><p>J’ai configuré Kubernetes avec Terraform et suivi les réplicas avec Prometheus et Grafana. Une version incompatible a déclenché une erreur HTTP 503 lors du contrôle de disponibilité, puis un retour à la version précédente. Sous charge, le nombre de réplicas disponibles est passé de deux à quatre.</p><p>Un essai distinct de 450 requêtes séquentielles a atteint 754 requêtes par seconde dans un seul pod, sans routage réseau. Ces essais sur un seul nœud ne permettent pas de prédire la capacité en production.</p>':''}
      ${page==='real-time-data-platform'?'<h2>Reprise après interruption</h2><p>Deux lecteurs Kafka ont reçu chacun 100 messages. Après la reprise, le second a renvoyé 100 doublons. PostgreSQL a conservé exactement 200 relevés. Le navigateur illustre cette logique sans se connecter aux services privés.</p>':''}
      <h2>Étapes de la démonstration</h2><ol>${info.steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
      <div class="tour-links"><a href="index.html#work">Tous les projets</a>${tours[page].demo?'<a href="'+tours[page].demo+'.html">'+(tours[page].bilingual?'Démo interactive':'Démo en anglais')+'</a>':''}<a href="?lang=en">Dossier complet en anglais</a></div>`;
  } else if (page==='about' || page==='privacy') {
    main.className='wrap cinema';
    main.innerHTML = page==='about' ? `<h1>Mon parcours</h1><p>Je suis Olabanji Olaide, chercheur et développeur Python à Montréal. Au NI2Lab de l’Université Concordia, j’étudie l’apprentissage multimodal et fédéré, la confidentialité et les ressources des appareils en périphérie.</p><h2>Ma démarche</h2><p>Je commence par définir la question, les données disponibles et les contraintes. Je consigne la préparation des données, les paramètres des expériences et les limites observées. Dans mes outils de révision, je distingue les suggestions du modèle des décisions prises par une personne.</p><div class="tour-links"><a href="index.html#experience">Expérience et formation</a><a href="index.html#work">Mes projets</a><a href="documents/Olabanji_Olaide_CV.pdf">CV en anglais (PDF)</a></div>` :
      `<h1>Confidentialité</h1><p>Le site fonctionne sans Google Analytics. Avec votre accord, Google reçoit les pages consultées, les titres, l’origine du site référent, des informations techniques et les clics sur les démos, le CV et les profils. Les notes, courriels, messages et paramètres d’URL sont exclus des événements personnalisés.</p><h2>Vos préférences</h2><p>Le navigateur conserve votre langue (ola-language) et votre consentement (ola-portfolio-analytics-v1). Google Analytics utilise des témoins comme _ga. Vous pouvez retirer votre consentement au bas de la page. Les témoins de mesure sont alors supprimés et la page est rechargée. Les statistiques déjà recueillies sont conservées.</p><p>Les exemples interactifs sont simulés. Les notes disparaissent au rechargement. GitHub Pages héberge le site et les vidéos et peut traiter les requêtes indépendamment de Google Analytics.</p><div class="tour-links"><a href="https://policies.google.com/privacy?hl=fr">Confidentialité chez Google</a><a href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement">Confidentialité chez GitHub</a><a href="mailto:olabanjiolaide@gmail.com">Contact</a></div>`;
    document.title = find('h1').textContent + ' | Olabanji Olaide';
  }
})();
