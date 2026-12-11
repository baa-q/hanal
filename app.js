'use strict';
const $=id=>document.getElementById(id);
const KEY='hangul-al-friend.v1';
const cons=[...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㄲㄸㅃㅆㅉ'];
const names='기역 니은 디귿 리을 미음 비읍 시옷 이응 지읒 치읓 키읔 티읕 피읖 히읗 쌍기역 쌍디귿 쌍비읍 쌍시옷 쌍지읒'.split(' ');
const vowels=[...'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ'];
const voices='아 야 어 여 오 요 우 유 으 이 애 얘 에 예 와 왜 외 워 웨 위 의'.split(' ');
const sounds=[...names,...voices], all=[...cons,...vowels], label=c=>sounds[all.indexOf(c)];
const words=[['바나나','🍌'],['나비','🦋'],['나무','🌳'],['바다','🌊'],['고구마','🍠']];
const fresh=(epoch='')=>({epoch,at:0,word:0,fed:0,marks:{},muted:false});
let canSave=true;
function load(){
 try{const raw=JSON.parse(localStorage.getItem(KEY)||'null');
  if(!raw||!Number.isInteger(raw.at)||raw.at<0||raw.at>8||!Number.isInteger(raw.word)||raw.word<0||
     !Number.isInteger(raw.fed)||raw.fed<0)return fresh();
  return {epoch:typeof raw.epoch==='string'?raw.epoch:'',at:raw.at,word:raw.word,fed:raw.fed,marks:raw.marks&&typeof raw.marks==='object'?raw.marks:{},muted:raw.muted===true};
 }catch{canSave=false;return fresh();}
}
let state=load(), tab='play', set='consonants', mode='story', quiz=null, assembled=[], chapter=null;
function storageNote(){
 $('storage-note').textContent=canSave?'이어하기는 이 브라우저에 저장돼요. 다른 기기와는 공유되지 않아요.':'브라우저가 저장을 막고 있어요. 이 창을 닫으면 진도가 사라질 수 있어요.';
}
function write(){
 try{localStorage.setItem(KEY,JSON.stringify(state));canSave=true;}catch{canSave=false;}
 storageNote();
}
function current(){
 if(!canSave)return state;
 try{const raw=localStorage.getItem(KEY);return raw===null ? state : load();}catch{return state;}
}
function change(update){
 // Update only what the action changed, on top of the latest shared state.
 const latest=current();
 if(latest.epoch!==state.epoch){adopt(latest);return false;}
 state=latest;
 update(state);
 write();return true;
}
function mark(c,m){if(all.includes(c))change(s=>{s.marks[c]=Math.max(s.marks[c]||0,m);});}
const player=new Audio();
player.preload='auto';
function stopSound(){
 player.pause();
 if('speechSynthesis' in window)speechSynthesis.cancel();
}
let audioRequest=0;
function speak(t, announce=false){
 if(state.muted)return false;
 const request=++audioRequest;stopSound();
 const clip=globalThis.HangulClips?.[t];
 if(clip){
  player.src='data:audio/mpeg;base64,'+clip;
  player.play().catch(()=>{if(request===audioRequest&&announce&&!done)$('feedback').textContent='소리가 나지 않으면 다시 듣기를 눌러주세요.';});
  return true;
 }
 const engine=window.speechSynthesis;
 const voice=engine?.getVoices().find(v=>v.localService&&/^ko(?:[-_]|$)/i.test(v.lang));
 if(!voice||!('SpeechSynthesisUtterance' in window))return false;
 const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.voice=voice;u.rate=.82;engine.speak(u);return true;
}
function soundButton(){
 $('sound').setAttribute('aria-pressed',String(!state.muted));
 $('sound').textContent=state.muted?'소리 꺼짐':'소리 켜짐';
}
$('sound').onclick=()=>{change(s=>{s.muted=!s.muted;});if(state.muted){audioRequest++;stopSound();}soundButton();if(!state.muted&&tab==='play')playQuestion();};
const rect=(c,color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
function petIsRabbit(){return mode==='chapter'?(chapter.kind==='gift'||chapter.hatched):state.at>=8;}
function garden(){
 const c=$('scene').getContext('2d'),r=(...a)=>rect(c,...a);
 r('#b9e3e4',0,0,320,124);r('#cae9d5',0,58,320,32);
 r('#fff0b4',244,14,19,19);r('#fff0b4',248,10,11,27);
 for(const [x,y]of [[30,19],[105,34],[267,47]]){r('#eff8e3',x,y,32,7);r('#eff8e3',x+6,y-4,20,6);}
 r('#99bd83',0,73,320,17);r('#bdd69c',0,89,320,35);r('#d4c08e',85,112,150,12);
 for(const [x,y]of [[16,96],[36,104],[54,92],[248,107],[276,96],[291,109]]){r('#6b9b62',x,y+4,3,5);r('#fff3b0',x-2,y,7,4);r('#eba66e',x,y,3,3);}
 r('#a6b881',126,110,68,5);
 const rabbit=petIsRabbit();
 const art=rabbit?[
 '..oo...oo..','..oa...ao..','..oa...ao..','..owooowo..','.owwwwwwwo.','owowwwwowo.','owwwaawwwo.','owwwwwwwwo.','.owwwwwwo..','..oowwoo...'
 ]:['....oooo...','..oowwwwo..','..owwwawwo.','.owwawwwwo.','.owwwwawwo.','.owawwwwwo.','.owwwwawwo.','..owwwwwo..','...ooooo...'];
 const colors={o:'#526451',w:rabbit?'#fff6d6':'#fff0c2',a:'#e893a0'};
 art.forEach((row,y)=>[...row].forEach((cell,x)=>{if(colors[cell])r(colors[cell],132+5*x,58+5*y,5,5);}));
 for(let i=0;i<Math.min(5,state.fed);i++)r('#e49161',141+8*i,48-(i%2)*5,4,4);
 $('pet-name').textContent=rabbit?'토끼 알친구':'나의 작은 알';
 $('pet-mood').textContent=mode==='chapter'?'골라서 연습 중':rabbit?'먹이·선물 '+state.fed+'개 · 오늘도 반가워!':'알 돌보기 '+Math.min(state.at,8)+' / 8';
}
const missions=[
 {title:'몇 번 들릴까요?',prompt:'내가 내는 소리를 들어 봐. 들린 만큼 점이 있는 카드를 눌러 줄래?',say:'나, 비',narration:'question:count1',dots:true,opts:['한 번','두 번','세 번'],answer:'두 번',step:'01 · 소리 놀이'},
 {title:'이번에는 몇 번?',prompt:'이번엔 내가 몇 번 소리를 낼까? 잘 들어 봐!',say:'바, 나, 나',narration:'question:count2',dots:true,opts:['두 번','세 번','네 번'],answer:'세 번',step:'01 · 소리 놀이'},
 {title:'니은을 찾아요',prompt:'내가 찾는 자음이야. 니은 카드를 골라 줄래?',say:'니은',narration:'question:egg:ㄴ',opts:['ㄴ','ㅁ','ㄱ'],answer:'ㄴ',step:'02 · 글자 조각',mark:'ㄴ'},
 {title:'미음을 찾아요',prompt:'내가 찾는 자음이야. 미음 카드를 골라 줄래?',say:'미음',narration:'question:egg:ㅁ',opts:['ㅂ','ㄴ','ㅁ'],answer:'ㅁ',step:'02 · 글자 조각',mark:'ㅁ'},
 {title:'아 소리를 찾아요',prompt:'내가 내는 소리를 들어 봐. 아, 이 모음 카드를 골라 줄래?',say:'아',narration:'question:egg:ㅏ',opts:['ㅏ','ㅗ','ㅣ'],answer:'ㅏ',step:'02 · 글자 조각',mark:'ㅏ'},
 {title:'오 소리를 찾아요',prompt:'내가 내는 소리를 들어 봐. 오, 이 모음 카드를 골라 줄래?',say:'오',narration:'question:egg:ㅗ',opts:['ㅜ','ㅏ','ㅗ'],answer:'ㅗ',step:'02 · 글자 조각',mark:'ㅗ'},
 {title:'나를 만들어요',prompt:'니은이랑 아를 차례로 눌러서, 나를 만들어 줄래?',say:'나',narration:'question:join:나',opts:['ㄴ','ㅏ','ㅗ'],seq:['ㄴ','ㅏ'],word:'나',combine:'across',step:'03 · 알 깨우기'},
 {title:'모를 만들어요',prompt:'미음이랑 오를 차례로 눌러 줘. 모를 만들면 내가 태어날 거야!',say:'모',narration:'question:join:모',opts:['ㅏ','ㅁ','ㅗ'],seq:['ㅁ','ㅗ'],word:'모',combine:'down',step:'03 · 알 깨우기'}
];
function random(n){return Math.floor(Math.random()*n);}
function shuffled(options){const a=[...options];for(let i=a.length-1;i>0;i--){const j=random(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const giftIntros=["나한테 선물 줄래? 내가 말하는 글자 카드를 차례대로 눌러 줘.","이번엔 어떤 선물일까? 내가 부르는 글자를 차례대로 찾아 줘.","우리 같이 단어를 만들어 볼까? 들리는 글자부터 하나씩 눌러 줘.","내가 말하는 선물을 만들어 줘! 잘 듣고 글자 카드를 차례대로 골라 봐."];
const chapters={sound:{start:0,end:2},cards:{start:2,end:6},combine:{start:6,end:8},gift:{start:0,end:5}};
function wordMission(index=state.word){
 const [w,icon]=words[index%words.length],cards=[...w],variant=index%giftIntros.length;
 return {title:'펫에게 선물해요',prompt:icon+' '+giftIntros[variant]+' ('+cards.join(' · ')+')',say:w,
   narration:'question:word:'+(variant?variant+':':'')+w,
   opts:shuffled([...new Set([...cards,cards.includes('모')?'나':'모'])]),seq:cards,word:w,gift:true,step:'04 · 단어 놀이'};
}
function showChapter(){showMission(chapter.kind==='gift'?wordMission(chapter.index):missions[chapter.index]);}
function startChapter(kind){
 const range=chapters[kind];if(!range)return;
 mode='chapter';chapter={...range,kind,index:range.start,hatched:false};
 openTab('play');showChapter();playQuestion();
 $('play-title').setAttribute('tabindex','-1');$('play-title').focus();
}
function practiceMission(){
 const group=set==='vowels'?vowels:cons;
 const min=Math.min(...group.map(c=>state.marks[c]||0));
 const pool=group.filter(c=>(state.marks[c]||0)===min);
 const answer=pool[random(pool.length)];
 const match=set==='vowels';
 const rest=shuffled(group.filter(c=>c!==answer)).slice(0,2);
 return {title:match?'같은 모음을 찾아요':'자음 카드를 찾아요',
  prompt:match?'내가 보여 주는 모음과 같은 모양을 찾아 줄래? '+answer:'내가 찾는 자음이야. '+label(answer)+' 카드를 골라 줄래?',
  say:label(answer),narration:'question:dex:'+answer,opts:shuffled([answer,...rest]),answer,step:'도감 미니게임',mark:answer};
}
function openTab(next){
 tab=next;
 for(const [panel,button] of [['play','play-tab'],['dex','dex-tab'],['stages','stage-tab']]){
  $(panel).hidden=next!==panel;$(button).setAttribute('aria-pressed',String(next===panel));
 }
 if(next!=='play')clearPetWork();
 if(next==='dex')renderDex();
}
function renderDex(){
 const els=(set==='vowels'?vowels:cons).map(c=>{
  const b=document.createElement('button'),n=document.createElement('small');
  b.type='button';b.textContent=c;
  const value=state.marks[c]||0;
  if(value){b.className=value===2?'known':'seen';n.textContent=value===2?'혼자 찾음':'만나 봄';b.append(n);}
  b.setAttribute('aria-label',c+' '+label(c)+(value===2?', 혼자 찾음':value===1?', 만나 봄':''));
  b.onclick=()=>{mark(c,1);$('letter-info').textContent=c+' · '+label(c);speak(label(c));renderDex();$('dex-grid').children[(set==='vowels'?vowels:cons).indexOf(c)].focus();};
  return b;
 });
 $('dex-grid').replaceChildren(...els);
 for(const k of ['consonants','vowels'])$(k).setAttribute('aria-pressed',String(set===k));
}
const reactionLines={"feedback:found":"찾았다! 잘했어!","feedback:heard":"맞았어! 내 소리를 잘 들었네!","feedback:joined":"우와, 네가 글자를 만들어 줬어!","feedback:hatch":"짜잔! 나 태어났어. 만나서 반가워!","feedback:gift":"우와! 나한테 선물 준 거야? 고마워!","feedback:retry":"괜찮아. 나랑 한 번 더 해 볼까?","feedback:found2":"오, 바로 그거야! 잘 골랐어.","feedback:found3":"맞아! 내가 찾던 카드야. 찾아 줘서 고마워!","feedback:found4":"우와, 찾았네! 너랑 하니까 재밌어.","feedback:heard2":"그래, 그만큼 들렸어! 귀 기울여 줘서 고마워.","feedback:heard3":"맞아! 내 소리를 놓치지 않았네.","feedback:joined2":"짜잔! 조각들이 만나서 한 글자가 됐어.","feedback:joined3":"우와, 두 조각이 딱 맞았네! 같이 만들었어.","feedback:gift2":"이거 내 선물이야? 마음에 쏙 들어!","feedback:gift3":"네가 만들어 준 거라서 더 좋아. 고마워!"};
const reactionGroups={
 found:['found','found2','found3','found4'],
 heard:['heard','heard2','heard3'],
 joined:['joined','joined2','joined3'],
 gift:['gift','gift2','gift3']
};
const reactionTurns=Object.create(null);
function react(key,prefix='',read=true){
 const group=reactionGroups[key];
 if(group){
  const count=reactionTurns[key]||0;
  reactionTurns[key]=count+1;
  key=group[count%group.length];
 }
 const id='feedback:'+key,line=reactionLines[id];
 $('feedback').textContent=prefix+line;
 if(read)speak(globalThis.HangulClips?.[id]?id:line);
}
function clearPetWork(){
 const host=$('pet-work');host.replaceChildren();host.hidden=true;host.className='pet-work';
}
function showPetWork(value,{correct=true,complete=false}={}){
 const host=$('pet-work');
 host.hidden=false;
 host.className='pet-work '+(correct?'':'pet-work-miss')+(complete?' pet-work-done':'');
 const row=document.createElement('div');row.className='pet-tiles';
 const tile=(text,index,highlight=false)=>{
  const node=document.createElement('span');node.className='pet-tile'+(highlight?' newest':'');
  node.textContent=text;row.append(node);return node;
 };
 if(quiz.combine&&complete){
   row.classList.add('pet-complete');tile(quiz.word,0,true);
 }else if(quiz.seq){
   if(quiz.combine)row.classList.add('pet-'+quiz.combine);
   quiz.seq.forEach((_,i)=>tile(assembled[i]??'',i,i===assembled.length-1));
   if(!correct){const wrong=tile(value,-1,true);wrong.classList.add('pet-wrong');}
 }else if(quiz.dots){
   row.classList.add('pet-count');
   const n=['한 번','두 번','세 번','네 번'].indexOf(value)+1;
   for(let i=0;i<n;i++)tile('●',i,false);
 }else tile(value,0,true);
 host.replaceChildren(row);
}
let done=false, stamp=null, startedAudio=false;
function showMission(q){quiz=q;stamp={epoch:state.epoch,at:state.at,word:state.word};done=false;assembled=[];clearPetWork();
 $('step').textContent=(mode==='chapter'?'연습 · ':'')+q.step+' · '+(petIsRabbit()?'🐰 토끼가 말해요':'🥚 알이 말해요');$('play-title').textContent=q.title;$('prompt').textContent=q.prompt;
 $('feedback').textContent='';$('continue').hidden=true;$('continue').textContent='다음 놀이 →';
 $('choices').classList.toggle('dot-choices',Boolean(q.dots));
 $('listen').textContent=startedAudio?'↻ 문제 다시 듣기':'🔊 시작하며 문제 듣기';
 $('choices').replaceChildren(...q.opts.map(value=>{const b=document.createElement('button');b.type='button';
  if(q.dots){
   const n=['한 번','두 번','세 번','네 번'].indexOf(value)+1;
   b.setAttribute('aria-label',value);
   const dots=document.createElement('span');dots.className='answer-dots';dots.setAttribute('aria-hidden','true');
   for(let i=0;i<n;i++)dots.append(document.createElement('i'));
   b.append(dots);
  }else b.textContent=value;
  b.onclick=()=>choose(b,value);return b;}));
 garden();
}
function nextStory(){showMission(missions[state.at]||wordMission());}
function nextPractice(){
 showMission(practiceMission());
 // Entry and Next are user taps, so mobile autoplay restrictions are respected.
 playQuestion();
}
function adopt(latest){
 const storyChanged=latest.epoch!==state.epoch||latest.at!==state.at||latest.word!==state.word;
 state=latest;storageNote();soundButton();garden();
 if(state.muted){audioRequest++;stopSound();}
 if(storyChanged&&mode==='story')nextStory();
 if(tab==='dex')renderDex();
}
window.addEventListener('storage',event=>{
 if(event.key===KEY){
  if(event.newValue===null){adopt(fresh());return;}
  adopt(current());
 }
});

function choose(btn,value){
 if(done)return;
 const latest=current();
 if(stamp.epoch!==latest.epoch || (mode==='story' && (stamp.at!==latest.at || stamp.word!==latest.word))){
  adopt(latest);if(mode==='practice')nextPractice();else if(mode==='chapter')showChapter();else nextStory();return;
 }
 const right=quiz.seq?quiz.seq[assembled.length]:quiz.answer;
 if(value!==right){
  if(quiz.mark)mark(quiz.mark,1);
  const firstMiss=!$('choices').querySelector('.try-again');
  btn.classList.add('try-again');
  showPetWork(value,{correct:false});
  react('retry',assembled.length?assembled.join(' · ')+' · …  ':'',firstMiss&&player.paused);
  return;
 }
 if(quiz.seq){
  assembled.push(value);
  if(assembled.length<quiz.seq.length){showPetWork(value);$('feedback').textContent=assembled.join(' · ')+' · …';return;}
 }
 const score=$('choices').querySelector('.try-again')?1:2;
 let advanced=false;
 const ok=change(s=>{
  if(mode==='story'&&(s.at!==stamp.at||s.word!==stamp.word))return;
  if(quiz.mark)s.marks[quiz.mark]=Math.max(s.marks[quiz.mark]||0,score);
  if(mode==='story'){if(s.at<8)s.at++;else{s.word++;s.fed++;}}
  advanced=true;
 });
 if(!ok||!advanced){if(mode==='story')nextStory();return;}
 done=true;btn.classList.add('correct');
 const hatch=quiz.word==='모'&&(mode==='story'&&stamp.at===7||mode==='chapter'&&chapter.kind==='combine'&&chapter.index===7);
 if(hatch&&mode==='chapter')chapter.hatched=true;
 garden();showPetWork(value,{complete:true});
 if(mode==='practice')react('found');
 else if(hatch)react('hatch');
 else if(quiz.gift)react('gift',quiz.word+' 완성! ');
 else if(quiz.word)react('joined',quiz.word+' 완성! ');
 else react(quiz.dots?'heard':'found');
 if(mode==='chapter'&&chapter.index+1>=chapter.end)$('continue').textContent='연습 끝 · 단계 고르기 →';
 $('continue').hidden=false;$('continue').focus();
}
function stageMenu(){
 audioRequest++;stopSound();openTab('stages');$('stages-title').focus();
}
$('continue').onclick=()=>{
 if(mode==='practice')nextPractice();
 else if(mode==='chapter'){
  if(++chapter.index>=chapter.end){stageMenu();return;}
  showChapter();playQuestion();
 }else{nextStory();playQuestion();}
 $('choices').querySelector('button')?.focus();
};
function playQuestion(showMuted=false){
 if(!quiz||(done&&!showMuted))return;
 if(state.muted){if(showMuted)$('feedback').textContent='소리가 꺼져 있어요. 위에서 소리를 켜주세요.';return;}
 const narration=quiz.narration;
 if(!speak(globalThis.HangulClips?.[narration]?narration:quiz.prompt,true))return;
 startedAudio=true;$('listen').textContent='↻ 문제 다시 듣기';
}
$('listen').onclick=()=>playQuestion(true);
function resumeStory(){
 const refresh=mode!=='story'||tab!=='play';
 mode='story';chapter=null;openTab('play');if(refresh)nextStory();
 playQuestion();
}
$('play-tab').onclick=resumeStory;
$('resume-story').onclick=resumeStory;
$('stage-tab').onclick=stageMenu;
for(const b of $('stage-grid').querySelectorAll('[data-chapter]'))b.onclick=()=>startChapter(b.dataset.chapter);
$('dex-tab').onclick=()=>{audioRequest++;stopSound();openTab('dex');};
for(const k of ['consonants','vowels'])$(k).onclick=()=>{set=k;$('letter-info').textContent='';renderDex();};
$('practice').onclick=()=>{mode='practice';chapter=null;openTab('play');nextPractice();$('play-title').setAttribute('tabindex','-1');$('play-title').focus();};
$('reset').onclick=()=>{if(!confirm('알친구와 글자 도감의 진도를 모두 지우고 처음부터 할까요?'))return;state=fresh(Date.now()+'-'+Math.random().toString(36).slice(2));mode='story';chapter=null;audioRequest++;stopSound();write();soundButton();openTab('play');nextStory();};
soundButton();storageNote();nextStory();
