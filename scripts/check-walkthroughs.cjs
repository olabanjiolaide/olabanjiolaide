'use strict';
// Checks for the separately authored public walkthroughs, not private applications.
const assert=require('node:assert/strict');
const {trace,simulate}=require('../site/network-scheduler-demo.js');
const {initial,transition}=require('../site/ml-production-demo.js');
for(let n=1;n<=16;n++)for(const scenario of ['steady','bursty','constrained']){
 const input=trace(n,scenario),before=JSON.stringify(input);
 for(const policy of ['rr','lq']){
  const r=simulate(input,policy);
  assert.equal(r.done+r.frames.at(-1).backlog,r.total,'All generated packets are served or queued');
  assert(r.meanDelay===null||r.meanDelay>=1);
  assert(r.completion===null||(r.completion>=0&&r.completion<=1));
  assert(r.fairness===null||(r.fairness>=0&&r.fairness<=1+1e-12));
  r.frames.forEach((f,i)=>{assert(f.queues.every(q=>q>=0));assert(f.delivered<=input[i].tokens);assert(f.energyUsed<=input[i].energy+1e-9);});
  assert.deepEqual(r,simulate(trace(n,scenario),policy),'Repeating seed and settings reproduces output');
 }
 assert.equal(JSON.stringify(input),before,'Both policies preserve the shared input trace');
}
assert.throws(()=>trace(0,'steady'));assert.throws(()=>trace(17,'steady'));
const zero=simulate([{arrivals:[0],caps:[2],tokens:4,energy:6}],'rr');
assert.equal(zero.completion,null);assert.equal(zero.fairness,null);assert.equal(zero.meanDelay,null);
const one=simulate([{arrivals:[1],caps:[1],tokens:1,energy:1}],'rr');assert.equal(one.meanDelay,1);assert.equal(one.done,1);
let s=initial();const saved=JSON.stringify(s);
const denied=transition(s,'promote','blocked','Below gate');assert.equal(denied.active,'A');assert.equal(denied.previous,null);assert.equal(JSON.stringify(s),saved);
assert.equal(transition(s,'promote','B','').active,'A','A reason is required');
s=transition(s,'predict');assert.equal(s.response.predicted_class,0);
s=transition(s,'promote','B','Fixture passed validation');assert.equal(s.active,'B');assert.equal(s.previous,'A');assert.equal(s.response,null);
s=transition(s,'predict');assert.equal(s.response.model_version,'fixture-B');assert.equal(s.response.predicted_class,1);
s=transition(s,'alert');assert.equal(s.active,'B','An alert must not automatically roll back');assert.equal(s.alert,true);
assert.equal(transition(s,'rollback',null,'').active,'B','Rollback requires a reason');
s=transition(s,'rollback',null,'Restore preceding fixture');assert.equal(s.active,'A');assert.equal(s.previous,'B');assert.equal(s.alert,false);
s=transition(s,'predict');assert.equal(s.response.predicted_class,0);assert.equal(s.response.model_version,'fixture-A');
assert.equal(initial().previous,null);assert.equal(initial().events.length,1);
console.log('Passed: 96 scheduling combinations, conservation/resource/replay checks, undefined metrics, blocked promotion and explicit rollback/version attribution.');
