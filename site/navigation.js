(() => {
'use strict';
const header=document.querySelector('.portfolio-header');
if(!header)return;
const button=header.querySelector('.mobile-menu-toggle');
const panel=header.querySelector('.header-navigation');
if(!button||!panel)return;
const mobile=window.matchMedia('(max-width: 600px)');
function setOpen(open,restoreFocus=false){
 button.setAttribute('aria-expanded',String(open));
 header.classList.toggle('menu-open',open);
 button.querySelector('.menu-label').textContent=open?'Close':'Menu';
 if(restoreFocus)button.focus({preventScroll:true});
}
button.hidden=false;
header.classList.add('menu-ready');
setOpen(false);
button.addEventListener('click',()=>setOpen(button.getAttribute('aria-expanded')!=='true'));
header.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&mobile.matches&&button.getAttribute('aria-expanded')==='true'){
  event.preventDefault();setOpen(false,true);
 }
});
panel.addEventListener('click',event=>{
 if(mobile.matches&&event.target.closest('a'))setOpen(false,true);
});
document.addEventListener('click',event=>{
 if(mobile.matches&&!header.contains(event.target))setOpen(false);
});
document.addEventListener('focusin',event=>{
 if(mobile.matches&&!header.contains(event.target))setOpen(false);
});
mobile.addEventListener('change',()=>{
 const active=document.activeElement;
 if(mobile.matches&&panel.contains(active))setOpen(false,true);
 else {setOpen(false);if(!mobile.matches&&active===button)header.querySelector('.brand').focus();}
});
})();