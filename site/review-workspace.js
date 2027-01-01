(() => {
  'use strict';
  const cfg = window.REVIEW_WORKSPACE_CONFIG;
  const fixtures = cfg && (cfg.fixtures || cfg.scenarios);
  if (!cfg || !fixtures) return;

  const get = (id) => document.getElementById(id);
  const ws = get('demo-workspace');
  if (!ws) return;

  const idPrefix = cfg.idPrefix || 'REV';
  const VIEW_LABELS = {
    new: 'Workspace',
    records: 'All records',
    resolved: 'Resolved',
    overview: 'Overview',
  };
  const RESOLVED_TERMS = new Set(['confirmed', 'resolved', 'approved']);
  const ESCALATED_TERMS = new Set(['overridden', 'escalated', 'needs escalation']);

  let staged = null;
  let records = [];
  let nextId = 1;
  let activeView = 'new';

  const fixtureText = (f) => (f && (f.text || f.request)) || '';
  const pillClass = (status) => {
    const slug = String(status || 'review').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return 'rw-status-pill rw-status-pill--' + slug;
  };
  const isResolved = (r) => RESOLVED_TERMS.has(String(r.status || '').toLowerCase());
  const isEscalated = (r) => ESCALATED_TERMS.has(String(r.status || '').toLowerCase());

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
    if (!sel) return;
    const fixture = fixtures[sel.value];
    if (!fixture) return;
    const reqEl = get('request-message');
    if (reqEl) reqEl.textContent = fixtureText(fixture);
    staged = null;
    if (get('review-form')) get('review-form').hidden = true;
    if (get('review-placeholder')) get('review-placeholder').hidden = false;
    if (get('review-form')) get('review-form').reset();
    setStep('example');
  }

  function fillDetail(container, dl, record, readOnlyLabel) {
    if (!container || !dl) return;
    dl.replaceChildren();
    const pairs = [
      ['Record ID', record.id],
      ['Scenario', record.scenarioLabel],
      ['Input snapshot', record.inputText],
      ['Original suggestion', record.originalSuggestion || 'Withheld'],
      ['Reviewer decision', record.reviewerCategory || 'Not confirmed'],
      ['Status', record.status + (readOnlyLabel ? ' (read-only audit)' : '')],
      ['Notes', record.notes || 'None recorded'],
    ];
    pairs.forEach(([label, value]) => {
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = value;
      dl.append(dt, dd);
    });
    container.hidden = false;
  }

  function renderInlineRecords() {
    const body = get('records-body');
    if (!body) return;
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
      btn.addEventListener('click', () => fillDetail(get('record-detail'), get('record-detail-list'), record, false));
      actionTd.append(btn);
      row.append(actionTd);
      body.append(row);
    });
    if (get('record-count')) get('record-count').textContent = records.length + ' saved';
    if (get('empty-records')) get('empty-records').hidden = records.length > 0;
    if (get('records-table-wrap')) get('records-table-wrap').hidden = records.length === 0;
  }

  // Build multi-view shell around existing #demo-workspace
  const shell = document.createElement('div');
  shell.className = 'rw-shell';

  const sidebar = document.createElement('aside');
  sidebar.className = 'rw-sidebar';
  sidebar.setAttribute('aria-label', 'Workspace navigation');
  const kicker = document.createElement('p');
  kicker.className = 'rw-sidebar-kicker';
  kicker.textContent = 'YOUR WORKSPACE';
  sidebar.append(kicker);

  const navButtons = {};
  [
    ['new', '+ Workspace'],
    ['records', 'All records'],
    ['resolved', 'Resolved'],
    ['overview', 'Overview'],
  ].forEach(([key, label]) => {
    const a = document.createElement('a');
    a.href = '#' + key;
    a.className = 'rw-nav-item';
    a.dataset.rwView = key;
    a.textContent = label;
    sidebar.append(a);
    navButtons[key] = a;
  });

  const sideNote = document.createElement('div');
  sideNote.className = 'rw-sidebar-note';
  sideNote.textContent = 'Browser-memory preview only. Synthetic examples reset when reloaded.';
  sidebar.append(sideNote);

  const main = document.createElement('div');
  main.className = 'rw-main';

  const topbar = document.createElement('div');
  topbar.className = 'rw-topbar';
  const crumb = document.createElement('span');
  crumb.className = 'rw-breadcrumb';
  crumb.innerHTML = 'Workspace / <strong id="rw-crumb-label">Workspace</strong>';
  const badge = document.createElement('span');
  badge.className = 'rw-badge';
  badge.textContent = 'Local demo';
  topbar.append(crumb, badge);

  const mobileNav = document.createElement('div');
  mobileNav.className = 'rw-mobile-nav';
  const mobileSel = document.createElement('select');
  mobileSel.setAttribute('aria-label', 'Select workspace view');
  Object.entries(VIEW_LABELS).forEach(([key, label]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = label;
    mobileSel.append(opt);
  });
  mobileSel.addEventListener('change', () => {
    window.location.hash = '#' + mobileSel.value;
  });
  mobileNav.append(mobileSel);

  const newPane = document.createElement('div');
  newPane.className = 'rw-view';
  newPane.id = 'rw-view-new';

  const listPane = document.createElement('div');
  listPane.className = 'rw-view';
  listPane.id = 'rw-view-list';
  listPane.hidden = true;
  listPane.innerHTML = [
    '<div class="rw-view-head"><h2 id="rw-list-title">All records</h2><p id="rw-list-sub">Saved synthetic inputs, original suggestions, and reviewer decisions.</p></div>',
    '<div class="rw-filter-bar">',
    '  <input type="search" id="rw-search" placeholder="Search ID, decision, or notes..." aria-label="Search records">',
    '  <select id="rw-status-filter" aria-label="Filter by status"><option value="">Any status</option></select>',
    '</div>',
    '<div id="rw-list-container" class="rw-list"></div>',
    '<div id="rw-list-drawer" class="rw-drawer" hidden><h3 id="rw-drawer-title">Record detail</h3><dl id="rw-drawer-dl" class="rw-detail-dl"></dl></div>',
  ].join('\n');

  const overviewPane = document.createElement('div');
  overviewPane.className = 'rw-view';
  overviewPane.id = 'rw-view-overview';
  overviewPane.hidden = true;
  overviewPane.innerHTML = [
    '<div class="rw-view-head"><h2>Overview</h2><p>Session totals across saved synthetic decisions. Select a card to inspect filtered records.</p></div>',
    '<div class="rw-kpi-grid" id="rw-kpi-grid"></div>',
    '<p id="rw-overview-note" style="color:#475569;font-size:0.9rem;margin:0;"></p>',
  ].join('\n');

  ws.parentNode.insertBefore(shell, ws);
  newPane.append(ws);
  main.append(topbar, mobileNav, newPane, listPane, overviewPane);
  shell.append(sidebar, main);
  ws.hidden = false;

  // Populate status filter options from existing form dropdown if available
  const statusFilter = get('rw-status-filter');
  const formStatus = get('review-status');
  if (statusFilter && formStatus) {
    Array.from(formStatus.options).forEach((opt) => {
      const clone = document.createElement('option');
      clone.value = opt.value;
      clone.textContent = opt.textContent;
      statusFilter.append(clone);
    });
  }

  function renderListView() {
    const isResolvedRoute = activeView === 'resolved';
    get('rw-list-title').textContent = isResolvedRoute ? 'Resolved' : 'All records';
    get('rw-list-sub').textContent = isResolvedRoute
      ? 'Completed records with original suggestions preserved in read-only audit view.'
      : 'Saved synthetic inputs, original suggestions, and reviewer decisions.';
    if (statusFilter) statusFilter.hidden = isResolvedRoute;

    const query = (get('rw-search').value || '').trim().toLowerCase();
    const statusVal = isResolvedRoute ? '' : (statusFilter ? statusFilter.value : '');

    const filtered = records.filter((r) => {
      if (isResolvedRoute && !isResolved(r)) return false;
      if (statusVal && r.status !== statusVal) return false;
      if (query) {
        const hay = [r.id, r.inputText, r.originalSuggestion, r.reviewerCategory, r.status, r.notes]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const container = get('rw-list-container');
    container.replaceChildren();
    get('rw-list-drawer').hidden = true;

    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'rw-empty';
      empty.textContent = records.length
        ? 'No saved records match this view or filter.'
        : 'No reviews saved yet. Open Workspace to load a synthetic example and save a decision.';
      container.append(empty);
      return;
    }

    filtered.forEach((record) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rw-row';

      const left = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'rw-row-title';
      title.textContent = record.id + ' · ' + (record.reviewerCategory || 'Not confirmed');
      const meta = document.createElement('div');
      meta.className = 'rw-row-meta';
      meta.textContent = record.inputText;
      left.append(title, meta);

      const pill = document.createElement('span');
      pill.className = pillClass(record.status);
      pill.textContent = record.status;

      btn.append(left, pill);
      btn.addEventListener('click', () => {
        get('rw-drawer-title').textContent = isResolvedRoute
          ? 'Resolved record audit'
          : 'Record detail';
        fillDetail(get('rw-list-drawer'), get('rw-drawer-dl'), record, isResolvedRoute);
      });
      container.append(btn);
    });
  }

  function renderOverview() {
    const total = records.length;
    const resolved = records.filter(isResolved).length;
    const escalated = records.filter(isEscalated).length;
    const pending = Math.max(0, total - resolved - escalated);

    const grid = get('rw-kpi-grid');
    grid.replaceChildren();
    [
      ['Saved', total, 'records'],
      ['Pending / Review', pending, 'records'],
      ['Resolved', resolved, 'resolved'],
      ['Overridden / Escalated', escalated, 'records'],
    ].forEach(([label, count, target]) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'rw-kpi-card';
      const lbl = document.createElement('span');
      lbl.className = 'rw-kpi-label';
      lbl.textContent = label;
      const val = document.createElement('span');
      val.className = 'rw-kpi-value';
      val.textContent = String(count);
      card.append(lbl, val);
      card.addEventListener('click', () => {
        window.location.hash = '#' + target;
      });
      grid.append(card);
    });
    get('rw-overview-note').textContent = total
      ? 'Original suggestions remain paired with reviewer decisions in browser memory.'
      : 'Save one or more synthetic examples from Workspace to populate live session totals.';
  }

  function setView(view) {
    const next = VIEW_LABELS[view] ? view : 'new';
    activeView = next;
    Object.entries(navButtons).forEach(([key, el]) => {
      const active = key === next;
      el.classList.toggle('active', active);
      if (active) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    });
    mobileSel.value = next;
    get('rw-crumb-label').textContent = VIEW_LABELS[next];

    newPane.hidden = next !== 'new';
    listPane.hidden = !(next === 'records' || next === 'resolved');
    overviewPane.hidden = next !== 'overview';

    if (next === 'records' || next === 'resolved') renderListView();
    if (next === 'overview') renderOverview();
  }

  get('rw-search').addEventListener('input', renderListView);
  if (statusFilter) statusFilter.addEventListener('change', renderListView);

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace(/^#/, '');
    if (VIEW_LABELS[hash]) {
      get('rw-search').value = '';
      if (statusFilter) statusFilter.value = '';
      setView(hash);
    }
  });

  if (get('scenario')) {
    get('scenario').addEventListener('change', () => {
      resetSelection();
      setFeedback('Example changed. Previously saved reviews remain in this session until reset or reload.');
    });
  }
  if (get('load-example')) {
    get('load-example').addEventListener('click', () => {
      const sel = get('scenario');
      const fixture = fixtures[sel.value];
      if (!fixture) return;
      staged = {
        scenarioLabel: sel.options[sel.selectedIndex].textContent,
        text: fixtureText(fixture),
        suggestion: fixture.suggestion,
        reason: fixture.reason,
      };
      get('original-suggestion').textContent = fixture.suggestion || 'Withheld (needs human review)';
      get('suggestion-reason').textContent = fixture.reason;
      const cat = get('confirmed-category');
      if (cat && fixture.defaultCategory) cat.value = fixture.defaultCategory;
      get('review-placeholder').hidden = true;
      get('review-form').hidden = false;
      setStep('review');
      setFeedback('Synthetic example loaded. Adjust the decision or notes, then save.');
    });
  }
  if (get('review-form')) {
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
      renderInlineRecords();
      fillDetail(get('record-detail'), get('record-detail-list'), record, false);
      setStep('save');
      setFeedback('Saved ' + id + '. View it under All records, Resolved, or Overview.');
    });
  }
  if (get('reset-demo')) {
    get('reset-demo').addEventListener('click', () => {
      records = [];
      nextId = 1;
      renderInlineRecords();
      if (get('record-detail')) get('record-detail').hidden = true;
      resetSelection();
      if (activeView === 'records' || activeView === 'resolved') renderListView();
      if (activeView === 'overview') renderOverview();
      setFeedback('Workspace reset. All browser-session records cleared.');
    });
  }

  resetSelection();
  renderInlineRecords();
  const initialHash = window.location.hash.replace(/^#/, '');
  setView(VIEW_LABELS[initialHash] ? initialHash : 'new');
})();
