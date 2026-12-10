/* Fictional state-machine fixtures; no inference, API calls, or deployment writes. */
(function(){
'use strict';
const fixtures={A:{score:.94,prediction:0},B:{score:.96,prediction:1},blocked:{score:.82,prediction:2}};
function initial(){return {active:'A',previous:null,alert:false,events:['Started with fictional model A active.'],response:null};}
function transition(state,action,candidate,reason=''){
 const s={...state,events:[...state.events]};const note=text=>{s.events.push(text);return s;};
 if(action==='promote'){
  if(!fixtures[candidate])return note('Unknown fixture; deployment unchanged.');
  if(!reason.trim())return note('Promotion blocked: enter a reason. Deployment unchanged.');
  if(fixtures[candidate].score<.90)return note('Promotion blocked: fixture validation macro-F1 is below 0.90. Deployment unchanged.');
  if(candidate===s.active)return note('Selected fixture is already active.');
  s.previous=s.active;s.active=candidate;s.alert=false;s.response=null;return note('Promoted fictional model '+candidate+'. Reason: '+reason.trim());
 }
 if(action==='predict'){s.response={model_version:'fixture-'+s.active,predicted_class:fixtures[s.active].prediction};return note('Displayed authored response fixture for model '+s.active+'; no inference was run.');}
 if(action==='alert'){s.alert=true;return note('Injected a fictional labeled-batch regression alert. No automatic rollback occurred.');}
 if(action==='rollback'){
  if(!s.previous)return note('Rollback unavailable: no previous version.');
  if(!reason.trim())return note('Rollback blocked: enter a reason. Deployment unchanged.');
  [s.active,s.previous]=[s.previous,s.active];s.alert=false;s.response=null;return note('Restored fictional model '+s.active+'. Reason: '+reason.trim());
 }
 return s;
}
if(typeof module!=='undefined')module.exports={initial,transition};
if(typeof document==='undefined')return;
const $=id=>document.getElementById(id);let state=initial();
function render(){
 $('active-model').textContent='Model '+state.active;$('previous-model').textContent=state.previous?'Model '+state.previous:'None yet';$('monitor-state').textContent=state.alert?'Injected regression alert':'No injected alert';
 $('rollback-model').disabled=!state.previous;$('fixture-response').textContent=state.response?JSON.stringify(state.response,null,2):'Select “Show example response” to inspect an authored response for the active model.';
 $('ml-events').replaceChildren();state.events.forEach(text=>{const li=document.createElement('li');li.textContent=text;$('ml-events').append(li);});$('ml-status').textContent=state.events[state.events.length-1];
}
function act(type){state=transition(state,type,$('candidate').value,$('deployment-reason').value);render();}
$('ml-panel').hidden=false;[['promote-model','promote'],['show-response','predict'],['inject-alert','alert'],['rollback-model','rollback']].forEach(([id,type])=>$(id).addEventListener('click',()=>act(type)));
$('ml-reset').addEventListener('click',()=>{state=initial();$('candidate').value='B';$('deployment-reason').value='';render();});render();
})();
