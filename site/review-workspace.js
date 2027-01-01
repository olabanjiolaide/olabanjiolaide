(() => {
  'use strict';
  const cfg = window.REVIEW_WORKSPACE_CONFIG;
  const fixtures = cfg && (cfg.fixtures || cfg.scenarios); if (!fixtures) return;

  const get = (id) => document.getElementById(id);
  const idPrefix = cfg.idPrefix || 'REV';
  let staged = null;
  let records = [];
  let nextId = 1;

  const setFeedback = (msg) => {
    const el = get('demo-feedback');
    if (el) el.textContent = msg;
  };

  function setStep(active) {
    ['example', 'review', 'save'].forEach((name) => {
      const el = get('step-' + name);
      if (!el) return;
      if (name === active) el.setAttribute('aria-current', 'step');
      else el.removeAttribute('aria-current');
    });
  }

  function resetSelection() {
    const sel = get('scenario');
    const fixture = fixtures[sel.value];
    if (!fixture) return;
    get('request-message').textContent = fixture.text || fixture.request || '';
    staged = null;
    get('review-form').hidden = true;
    get('review-placeholder').hidden = false;
    get('review-form').reset();
    setStep('example');
  }

  function renderDetail(record) {
    const wrap = get('record-detail');
    const list = get('record-detail-list');
    if (!wrap || !list) return;
    list.replaceChildren();
    const pairs = [
      ['Record ID', record.id],
      ['Scenario', record.scenarioLabel],
      ['Input snapshot', record.inputText],
      ['Original suggestion', record.originalSuggestion || 'Withheld'],
      ['Reviewer decision', record.reviewerCategory || 'Not confirmed'],
      ['Status', record.status],
      ['Notes', record.notes || 'None recorded'],
    ];
    pairs.forEach(([label, value]) => {
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = value;
      list.append(dt, dd);
    });
    wrap.hidden = false;
  }

  function renderRecords() {
    const body = get('records-body');
    body.replaceChildren();
    records.forEach((record) => {
      const row = document.createElement('tr');
      [
        record.id,
        record.originalSuggestion || 'Withheld',
        record.reviewerCategory || 'Not confirmed',
        record.status,
      ].forEach((val) => {
        const td = document.createElement('td');
        td.textContent = val;
        row.append(td);
      });
      const actionTd = document.createElement('td');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'demo-secondary';
      btn.textContent = 'Inspect';
      btn.setAttribute('aria-label', 'Inspect ' + record.id);
      btn.addEventListener('click', () => renderDetail(record));
      actionTd.append(btn);
      row.append(actionTd);
      body.append(row);
    });
    get('record-count').textContent = records.length + ' saved';
    get('empty-records').hidden = records.length > 0;
    get('records-table-wrap').hidden = records.length === 0;
  }

  get('scenario').addEventListener('change', () => {
    resetSelection();
    setFeedback('Example changed. Previously saved reviews remain in this page until reset or reload.');
  });

  get('load-example').addEventListener('click', () => {
    const sel = get('scenario');
    const fixture = fixtures[sel.value];
    if (!fixture) return;
    staged = {
      scenarioLabel: sel.options[sel.selectedIndex].textContent,
      text: fixture.text || fixture.request || '',
      suggestion: fixture.suggestion,
      reason: fixture.reason,
    };
    get('original-suggestion').textContent = fixture.suggestion || 'Withheld (needs human review)';
    get('suggestion-reason').textContent = fixture.reason;
    const cat = get('confirmed-category');
    if (fixture.defaultCategory) cat.value = fixture.defaultCategory;
    get('review-placeholder').hidden = true;
    get('review-form').hidden = false;
    setStep('review');
    setFeedback('Synthetic example loaded. Adjust the decision or notes, then save.');
  });

  get('review-form').addEventListener('submit', (event) => {
    event.preventDefault();
    if (!staged) return;
    const id = idPrefix + '-' + String(nextId++).padStart(3, '0');
    const record = {
      id,
      scenarioLabel: staged.scenarioLabel,
      inputText: staged.text,
      originalSuggestion: staged.suggestion,
      reviewerCategory: get('confirmed-category').value,
      status: get('review-status').value,
      notes: get('review-notes').value.trim(),
    };
    records.unshift(record);
    renderRecords();
    renderDetail(record);
    setStep('save');
    setFeedback('Saved ' + id + ' in browser memory. Original suggestion preserved alongside reviewer decision.');
  });

  get('reset-demo').addEventListener('click', () => {
    records = [];
    nextId = 1;
    renderRecords();
    const wrap = get('record-detail');
    if (wrap) wrap.hidden = true;
    resetSelection();
    setFeedback('Workspace reset. All browser-session records cleared.');
  });

  get('demo-workspace').hidden = false;
  resetSelection();
  renderRecords();
})();
