(() => {
'use strict';
if (window.parent && window.parent !== window && new URLSearchParams(location.search).get('embed') === '1') return;
const ID = 'G-G1K783TYM0', KEY = 'ola-portfolio-analytics-v1';
if (location.hostname !== 'olabanjiolaide.github.io' || !location.pathname.startsWith('/olabanjiolaide/')) return;
let choice = null, enabled = false;
try { choice = localStorage.getItem(KEY); } catch (_) {}
const footer = document.querySelector('.site-footer');
const panel = document.createElement('section');
panel.className = 'analytics-choice wrap';
panel.setAttribute('aria-labelledby', 'analytics-choice-title');
panel.innerHTML = '<div><h2 id="analytics-choice-title">Optional visitor statistics</h2><p>Allow Google Analytics to measure page visits and demo, CV, and profile-link clicks? Demo text is never included. Your choice is saved on this browser. <a href="privacy.html">Privacy details</a></p></div><div class="analytics-actions"><button type="button" data-choice="accepted">Accept analytics</button><button type="button" data-choice="declined">Decline analytics</button></div>';
panel.hidden = choice === 'accepted' || choice === 'declined';
if (footer) footer.before(panel); else document.body.append(panel);
const controls = document.createElement('div');
controls.className = 'analytics-controls wrap';
controls.innerHTML = '<button type="button">Analytics preferences</button><span role="status" aria-live="polite"></span>';
(footer || document.body).append(controls);
const status = controls.querySelector('[role="status"]');
controls.querySelector('button').addEventListener('click', () => {
  panel.hidden = false;
  panel.querySelector('button').focus();
  panel.scrollIntoView({block: 'center', behavior: 'auto'});
});
function safeReferrer() {
  try { return document.referrer ? new URL(document.referrer).origin : ''; } catch (_) { return ''; }
}
function start() {
  if (enabled) return;
  enabled = true;
  window['ga-disable-' + ID] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'});
  window.gtag('js', new Date());
  window.gtag('config', ID, {
    send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
    cookie_domain: 'none', cookie_path: '/olabanjiolaide/',
    page_location: location.origin + location.pathname,
    page_referrer: safeReferrer(), page_title: document.title
  });
  window.gtag('event', 'page_view', {page_location: location.origin + location.pathname, page_referrer: safeReferrer(), page_title: document.title});
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  script.onerror = () => { status.textContent = 'Analytics could not load. The website remains fully usable.'; };
  document.head.append(script);
}
function clearCookies() {
  for (const item of document.cookie.split(';')) {
    const name = item.trim().split('=')[0];
    if (!/^_ga(?:_|$)/.test(name)) continue;
    for (const path of ['/olabanjiolaide/', '/']) document.cookie = name + '=; Max-Age=0; path=' + path + '; SameSite=Lax; Secure';
  }
}
panel.addEventListener('click', event => {
  const button = event.target.closest('[data-choice]');
  if (!button) return;
  choice = button.dataset.choice;
  try { localStorage.setItem(KEY, choice); } catch (_) {}
  panel.hidden = true;
  status.textContent = choice === 'accepted' ? 'Analytics accepted.' : 'Analytics declined.';
  controls.querySelector('button').focus({preventScroll: true});
  if (choice === 'accepted') start();
  else {
    window['ga-disable-' + ID] = true;
    if (enabled) {
      window.gtag('consent', 'update', {analytics_storage: 'denied'});
      clearCookies();
      window.location.reload();
    }
  }
});
document.addEventListener('click', event => {
  if (choice !== 'accepted' || !enabled) return;
  const link = event.target.closest('a[href]');
  if (!link) return;
  let url; try { url = new URL(link.href, location.href); } catch (_) { return; }
  let kind = '', target = '';
  if (url.origin === location.origin && /-demo[.]html$/.test(url.pathname)) {
    kind = 'demo_click'; target = url.pathname.split('/').pop();
  } else if (url.origin === location.origin && /[.]pdf$/i.test(url.pathname)) {
    kind = 'cv_click'; target = 'cv';
  } else if (url.hostname === 'github.com' || url.hostname === 'www.linkedin.com') {
    kind = 'profile_click'; target = url.hostname === 'github.com' ? 'github' : 'linkedin';
  }
  if (kind) window.gtag('event', kind, {destination: target, transport_type: 'beacon'});
});
if (choice === 'accepted') start();
})();