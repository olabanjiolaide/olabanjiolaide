/* Same-origin, view-only messages; no access to user notes or fixture content. */
(() => {
  'use strict';
  if(window.parent===window||new URLSearchParams(location.search).get('embed')!=='1')return;
  const dv=[...document.querySelectorAll('[data-demo-view]')],rw=[...document.querySelectorAll('[data-rw-view]')];
  if(!dv.length&&!rw.length)return;
  document.documentElement.classList.add('portfolio-embedded');
  const main=document.querySelector('main');
  // Follow case studies outside the preview rather than replacing its session.
  main.querySelectorAll('a[href]').forEach(a=>{if(!a.getAttribute('href').startsWith('#')){a.target='_blank';a.rel='noopener';}});
  const post=data=>window.parent.postMessage(data,location.origin);
  const active=()=>dv.find(b=>b.getAttribute('aria-pressed')==='true')?.dataset.demoView||rw.find(b=>b.getAttribute('aria-current')==='page')?.dataset.rwView;
  const sendView=()=>{const view=active();if(view)post({type:'portfolio-preview-view',view});};
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin||event.source!==window.parent||event.data?.type!=='portfolio-select-view')return;
    const key=event.data.view;
    if(typeof key!=='string')return;
    const button=dv.find(b=>b.dataset.demoView===key)||rw.find(b=>b.dataset.rwView===key);
    if(button&&active()!==key)button.click();
    else sendView();
  });
  const observer=new MutationObserver(sendView);
  [...dv,...rw].forEach(el=>observer.observe(el,{attributes:true,attributeFilter:['aria-pressed','aria-current']}));
  const resize=()=>post({type:'portfolio-preview-height',height:main.getBoundingClientRect().height+24});
  new ResizeObserver(resize).observe(main);
  post({type:'portfolio-preview-ready'});sendView();resize();
})();
