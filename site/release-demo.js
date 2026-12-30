(() => {
  const rows = [["virginica", "virginica", "virginica"], ["versicolor", "versicolor", "versicolor"], ["virginica", "virginica", "versicolor"], ["versicolor", "versicolor", "versicolor"], ["virginica", "versicolor", "versicolor"], ["virginica", "virginica", "virginica"], ["versicolor", "versicolor", "versicolor"], ["versicolor", "versicolor", "versicolor"], ["setosa", "setosa", "setosa"], ["virginica", "virginica", "virginica"], ["setosa", "setosa", "versicolor"], ["setosa", "setosa", "setosa"], ["virginica", "virginica", "virginica"], ["virginica", "virginica", "virginica"], ["setosa", "setosa", "setosa"], ["virginica", "virginica", "versicolor"], ["versicolor", "versicolor", "setosa"], ["setosa", "setosa", "setosa"], ["setosa", "setosa", "setosa"], ["setosa", "setosa", "versicolor"], ["versicolor", "versicolor", "versicolor"], ["setosa", "setosa", "setosa"], ["versicolor", "versicolor", "virginica"], ["virginica", "virginica", "virginica"], ["virginica", "versicolor", "versicolor"], ["versicolor", "versicolor", "virginica"], ["versicolor", "versicolor", "setosa"], ["versicolor", "versicolor", "setosa"], ["versicolor", "versicolor", "versicolor"], ["setosa", "setosa", "setosa"], ["virginica", "virginica", "versicolor"], ["virginica", "virginica", "virginica"], ["versicolor", "versicolor", "versicolor"], ["setosa", "setosa", "setosa"], ["virginica", "virginica", "virginica"], ["setosa", "setosa", "setosa"], ["setosa", "setosa", "setosa"], ["setosa", "setosa", "setosa"], ["setosa", "setosa", "setosa"], ["versicolor", "virginica", "virginica"], ["versicolor", "versicolor", "versicolor"], ["setosa", "setosa", "setosa"], ["virginica", "versicolor", "setosa"], ["virginica", "virginica", "virginica"], ["versicolor", "versicolor", "virginica"]];
  const fr = document.documentElement.lang === 'fr';
  const t = (en, french) => fr ? french : en;
  const el = id => document.getElementById(id);
  const title = t('Should this model ship?', 'Faut-il déployer ce modèle ?');
  document.title = title + ' | Cloud-Native ML Platform';
  el('release').innerHTML = `
    <p class="section-kicker">Cloud-Native ML Platform · UCI Iris</p>
    <h1>${title}</h1>
    <p>${t('Explore 45 recorded predictions. Select a flower to check its classification.',
      'Explorez 45 prédictions enregistrées. Sélectionnez une fleur pour vérifier sa classe.')}</p>
    <div class="comparison">
      <div class="samples"><div class="line"><b>${t('Candidate accuracy','Taux de réussite')}</b><strong id="score"></strong></div>
        <div id="flowers"></div><div class="line"><span id="right"></span><span id="wrong"></span></div>
        <p id="detail" role="status"></p>
      </div>
      <div class="policy"><label for="model">${t('Model inputs','Mesures utilisées')}</label>
        <select id="model"><option value="1">${t('All four measurements','Les quatre mesures')}</option>
        <option value="2">${t('Sepal length only','Longueur du sépale uniquement')}</option></select>
        <div class="line"><label for="delay">${t('Simulated p95','Latence p95 simulée')}</label><b id="ms"></b></div>
        <input id="delay" type="range" min="0" max="500" step="10" value="40">
        <div role="status"><h2 id="decision"></h2><p id="reason"></p></div>
        <button id="reset">${t('Reset scenario','Réinitialiser')}</button>
      </div>
    </div>
    <p>${t('Accuracy must reach 90% and stay within two percentage points of the 91.1% baseline. At least 95% of requests must finish within 250 ms.',
    'Il faut au moins 90 % de bonnes réponses et une perte maximale de deux points par rapport aux 91,1 % de référence. Au moins 95 % des requêtes doivent aboutir en 250 ms ou moins.')}</p>
    <a href="cloud-native-ml-platform.html">${t('Read case study','Étude de cas')}</a>`;
  let selected = 0;
  const buttons = rows.map((row,i) => {
    const button = document.createElement('button');
    button.textContent = i+1;
    button.onclick = () => { selected=i; render(); };
    el('flowers').append(button);
    return button;
  });
  function render() {
    const model = Number(el('model').value);
    const delay = Number(el('delay').value);
    const correct = rows.filter(row => row[0]===row[model]).length;
    buttons.forEach((button,i) => {
      const miss = rows[i][0] !== rows[i][model];
      button.classList.toggle('miss',miss);
      button.setAttribute('aria-pressed',selected===i);
      button.setAttribute('aria-label',t('Flower ','Fleur ')+(i+1)+(miss?t(', missed',', erreur'):t(', correct',', succès')));
    });
    el('score').textContent = (correct/rows.length).toLocaleString(fr?'fr-CA':'en-CA',{style:'percent',maximumFractionDigits:1});
    el('right').textContent = correct+t(' correct',' réussites');
    el('wrong').textContent = rows.length-correct+t(' missed',' erreurs');
    el('detail').textContent = t('Flower ','Fleur ')+(selected+1)+t(' · Expected ',' · Espèce réelle ')+rows[selected][0]+t(' · Predicted ',' · Prédiction ')+rows[selected][model];
    el('ms').textContent = delay+' ms';
    el('delay').setAttribute('aria-valuetext',delay+' ms');
    const errors=[];
    if (correct/rows.length < Math.max(.90,41/45-.02)) errors.push(t('Accuracy is below 90%.','Le taux est inférieur à 90 %.'));
    if (delay>250) errors.push(t('Latency exceeds 250 ms.','La latence dépasse 250 ms.'));
    el('decision').textContent = errors.length?t('Remove candidate','Écarter le modèle'):t('Eligible for review','Prêt pour examen');
    el('decision').style.color = errors.length?'#9c4216':'#235d4f';
    el('reason').textContent = errors.join(' ') || t('Both checks pass. Promotion requires review.','Les deux critères sont satisfaits. La décision reste à valider.');
  }
  el('model').onchange = el('delay').oninput = render;
  el('reset').onclick = () => { selected=0; el('model').value='1'; el('delay').value=40; render(); };
  render();
})();
