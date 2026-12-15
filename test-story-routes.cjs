'use strict';
const assert=require('node:assert/strict');
for(const f of ['curriculum-data','course','trail-data','story-routes'])require('./'+f);
const R=HanalTrail,C=HangulCourse,packs=Object.values(R.newPacks);
const rotations=(xs,by=1)=>[...xs.slice(by%xs.length),...xs.slice(0,by%xs.length)];
const allowedFor=(w,letters)=>R.initials(w).every(c=>letters.includes(c));
const cardinality=(xs)=>new Set(xs).size;
const groupSize=(kind,group,chars)=>cardinality(R.candidates(kind,group,chars).map(x=>x.word||x[0]));
const allReachable=chars=>R.requirements.every(([k,g,n])=>groupSize(k,g,chars)>=n);
assert.equal(packs.length,12);
assert.equal(cardinality(packs.map(p=>p.train.slice().sort().join(' '))),12);
assert.deepEqual([...new Set(packs.flatMap(p=>p.train.flatMap(R.initials)))].sort(),[...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㄲㄸㅃㅆㅉ'].sort());
let lessons=0,sentences=0,min=100,max=0;
for(const p of packs){
 assert.equal(p.train.length,5);
 assert.equal(p.check.length,2);
 assert.equal(cardinality([...p.train,...p.check]),7);
 for(const w of [...p.train,...p.check]){
  assert(allowedFor(w,p.initials),p.id+': '+w);
  assert(R.extra[w]||C.library().some(x=>x.word===w),w);
  assert([...w].every(R.openSyllable),'Cannot teach a final consonant before the coda unit: '+w);
 }
 assert.equal(cardinality(p.focus),p.focus.length);
 assert(p.initials.every(c=>p.focus.includes(c)));
 assert(allReachable(p.initials),p.id);
 const must=[...new Set([...p.train,...p.check].flatMap(R.initials))];
 const extras=[...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ'].filter(c=>!must.includes(c));
 function anyValidWith(n,from=0,added=[]){
  if(n===0)return allReachable([...must,...added]);
  for(let i=from;i<=extras.length-n;i++)if(anyValidWith(n-1,i+1,[...added,extras[i]]))return true;
  return false;
 }
 for(let count=0;count<p.initials.length-must.length;count++)assert(!anyValidWith(count),'Unnecessary letters in the prepared plan: '+p.id);
 for(const {text,targets,forms} of p.lines){
  assert(targets.length>0);
  for(const w of targets)assert(p.train.includes(w)&&text.includes(forms[w]||w),p.id+': Missing learned word '+w+' in '+text);
 }
 assert(p.lines.some(l=>l.targets.length>=2));
 assert(p.train.every(w=>p.lines.some(l=>l.targets.includes(w))),'Training word unused in final sentences: '+p.id);
 min=Math.min(min,p.initials.length);max=Math.max(max,p.initials.length);
 for(let perm=0;perm<12;perm++){
  const shuffle=xs=>rotations(xs,perm);
  const ms=R.lesson(p,shuffle),obs=ms.filter(q=>q.kind==='combine').map(q=>q.value);
  assert.deepEqual(ms.filter(q=>q.kind==='cards').map(q=>q.value),p.focus);
  assert(ms.filter(q=>q.kind==='sound').every(q=>p.train.includes(q.value)&&q.value.length<=4));
  assert.equal(cardinality(obs),obs.length);
  for(const w of [...p.train,...p.check])assert([...w].every(c=>obs.includes(c)),w);
  assert.deepEqual(ms.filter(q=>q.kind==='gift').map(q=>q.value).sort(),p.train.slice().sort());
  assert.deepEqual(ms.filter(q=>q.kind==='read').map(q=>q.value).sort(),p.train.slice().sort());
  assert.equal(ms.at(-1).value,p.check[0]);
  assert.deepEqual(R.lesson(p,shuffle,true).slice(-4).map(x=>x.kind),Array(4).fill('sentence'));
  lessons+=ms.length;
  for(let i=0;i<4;i++){
   const q=R.sentenceQuestion(p,i,shuffle);
   assert(q.opts.length>=3&&cardinality(q.opts)===q.opts.length,q.card);
   assert((q.seq||[q.answer]).every(x=>q.opts.includes(x)),q.card);
   if(q.visual)assert.equal(cardinality(Object.values(q.visual)),q.opts.length,q.card);
   if(i<3)assert.equal(q.card,p.lines[i].text);
   else assert.equal(q.card,p.lines.slice(3).map(x=>x.text).join(' '));
   sentences++;
  }
 }
}
const keys=packs.map(x=>x.id);
for(let seed=0;seed<12;seed++){
 let hist=[],prev;const sequence=[];
 for(let i=0;i<24;i++){
  const {id,history}=R.draw(keys,hist,x=>rotations(x,seed+i));
  assert.notEqual(id,prev);hist=history;prev=id;sequence.push(id);
 }
 assert.equal(cardinality(sequence.slice(0,12)),12);
 assert.equal(cardinality(sequence.slice(12,24)),12);
}
for(const p of Object.values(R.packs))for(const rev of [1,2]){
 const old=R.get(p.id,rev);assert.equal(old.rev,rev);
 assert.equal(R.lesson(old,x=>x).at(-1).value,old.check[0]);
}
console.log(`PASS: ${packs.length} computed routes, all 19 initials, ${min}–${max} initials per pack, ${lessons} route items and ${sentences} sentence question variants; no repeats in each 12-pack cycle; all legacy route versions resolve.`);
