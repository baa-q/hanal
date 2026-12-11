'use strict';
const $=id=>document.getElementById(id);
const KEY='hangul-al-friend.v1';
const cons=[...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㄲㄸㅃㅆㅉ'];
const names='기역 니은 디귿 리을 미음 비읍 시옷 이응 지읒 치읓 키읔 티읕 피읖 히읗 쌍기역 쌍디귿 쌍비읍 쌍시옷 쌍지읒'.split(' ');
const vowels=[...'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ'];
const voices='아 야 어 여 오 요 우 유 으 이 애 얘 에 예 와 왜 외 워 웨 위 의'.split(' ');
const sounds=[...names,...voices], all=[...cons,...vowels], label=c=>sounds[all.indexOf(c)];
const words=[['바나나','🍌'],['나비','🦋'],['나무','🌳'],['바다','🌊'],['고구마','🍠']];
const fresh=()=>({at:0,word:0,fed:0,marks:{},muted:false});
let canSave=true;
function load(){
 try{const raw=JSON.parse(localStorage.getItem(KEY)||'null');
  if(!raw||!Number.isInteger(raw.at)||raw.at<0||raw.at>8||!Number.isInteger(raw.word)||raw.word<0||
     !Number.isInteger(raw.fed)||raw.fed<0)return fresh();
  return {at:raw.at,word:raw.word,fed:raw.fed,marks:raw.marks&&typeof raw.marks==='object'?raw.marks:{},muted:raw.muted===true};
 }catch{canSave=false;return fresh();}
}
let state=load(), tab='play', set='consonants', mode='story', quiz=null, assembled=[];
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(state));canSave=true;}catch{canSave=false;}
 $('storage-note').textContent=canSave?'이어하기는 이 브라우저에 저장돼요. 다른 기기와는 공유되지 않아요.':'브라우저가 저장을 막고 있어요. 이 창을 닫으면 진도가 사라질 수 있어요.';
}
function mark(c,m){if(!all.includes(c))return;state.marks[c]=Math.max(state.marks[c]||0,m);save();}
let selectedVoice;
function voice(){
 if(!('speechSynthesis' in window))return null;
 return selectedVoice=speechSynthesis.getVoices().find(v=>v.localService&&/^ko(?:-|_|$)/i.test(v.lang))||null;
}
function speak(t){
 if(state.muted||!('SpeechSynthesisUtterance' in window))return false;
 const v=selectedVoice||voice();if(!v)return false;
 const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.voice=v;u.rate=.82;
 speechSynthesis.cancel();speechSynthesis.speak(u);return true;
}
function soundButton(){
 $('sound').setAttribute('aria-pressed',String(!state.muted));
 $('sound').textContent=state.muted?'소리 꺼짐':'소리 켜짐';
}
$('sound').onclick=()=>{state.muted=!state.muted;if(state.muted&&'speechSynthesis'in window)speechSynthesis.cancel();soundButton();save();};
const rect=(c,color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
function garden(){
 const c=$('scene').getContext('2d'),r=(...a)=>rect(c,...a);
 r('#b9e3e4',0,0,320,124);r('#cae9d5',0,58,320,32);
 r('#fff0b4',244,14,19,19);r('#fff0b4',248,10,11,27);
 for(const [x,y]of [[30,19],[105,34],[267,47]]){r('#eff8e3',x,y,32,7);r('#eff8e3',x+6,y-4,20,6);}
 r('#99bd83',0,73,320,17);r('#bdd69c',0,89,320,35);r('#d4c08e',85,112,150,12);
 for(const [x,y]of [[16,96],[36,104],[54,92],[248,107],[276,96],[291,109]]){r('#6b9b62',x,y+4,3,5);r('#fff3b0',x-2,y,7,4);r('#eba66e',x,y,3,3);}
 r('#a6b881',126,110,68,5);
 const art=state.at>=8?[
 '..oo...oo..','..oa...ao..','..oa...ao..','..owooowo..','.owwwwwwwo.','owowwwwowo.','owwwaawwwo.','owwwwwwwwo.','.owwwwwwo..','..oowwoo...'
 ]:['....oooo...','..oowwwwo..','..owwwawwo.','.owwawwwwo.','.owwwwawwo.','.owawwwwwo.','.owwwwawwo.','..owwwwwo..','...ooooo...'];
 const colors={o:'#526451',w:state.at>=8?'#fff6d6':'#fff0c2',a:'#e893a0'};
 art.forEach((row,y)=>[...row].forEach((cell,x)=>{if(colors[cell])r(colors[cell],132+5*x,58+5*y,5,5);}));
 for(let i=0;i<Math.min(5,state.fed);i++)r('#e49161',141+8*i,48-(i%2)*5,4,4);
 $('pet-name').textContent=state.at>=8?'토끼 알친구':'나의 작은 알';
 $('pet-mood').textContent=state.at>=8?'먹이·선물 '+state.fed+'개 · 오늘도 반가워!':'알 돌보기 '+Math.min(state.at,8)+' / 8';
}
const missions=[
 {title:'몇 번 들릴까요?',prompt:'“나–비”를 말하면서 몇 번인지 세어봐요.',say:'나, 비',opts:['한 번','두 번','세 번'],answer:'두 번',step:'01 · 소리 놀이'},
 {title:'이번에는 몇 번?',prompt:'“바–나–나”를 톡톡 나눠봐요.',say:'바, 나, 나',opts:['두 번','세 번','네 번'],answer:'세 번',step:'01 · 소리 놀이'},
 {title:'니은을 찾아요',prompt:'알이 찾는 카드는 니은이에요.',say:'니은',opts:['ㄴ','ㅁ','ㄱ'],answer:'ㄴ',step:'02 · 글자 조각',mark:'ㄴ'},
 {title:'미음을 찾아요',prompt:'알이 찾는 카드는 미음이에요.',say:'미음',opts:['ㅂ','ㄴ','ㅁ'],answer:'ㅁ',step:'02 · 글자 조각',mark:'ㅁ'},
 {title:'아 소리를 찾아요',prompt:'“아” 소리가 나는 카드를 골라요.',say:'아',opts:['ㅏ','ㅗ','ㅣ'],answer:'ㅏ',step:'02 · 글자 조각',mark:'ㅏ'},
 {title:'오 소리를 찾아요',prompt:'“오” 소리가 나는 카드를 골라요.',say:'오',opts:['ㅜ','ㅏ','ㅗ'],answer:'ㅗ',step:'02 · 글자 조각',mark:'ㅗ'},
 {title:'나를 만들어요',prompt:'ㄴ과 ㅏ를 차례대로 눌러서 “나”를 만들어요.',say:'나',opts:['ㄴ','ㅏ','ㅗ'],seq:['ㄴ','ㅏ'],word:'나',step:'03 · 알 깨우기'},
 {title:'모를 만들어요',prompt:'ㅁ과 ㅗ를 차례대로 눌러서 “모”를 만들어요.',say:'모',opts:['ㅏ','ㅁ','ㅗ'],seq:['ㅁ','ㅗ'],word:'모',step:'03 · 알 깨우기'}
];
function random(n){return Math.floor(Math.random()*n);}
function shuffled(options){const a=[...options];for(let i=a.length-1;i>0;i--){const j=random(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function wordMission(){
 const [w,icon]=words[state.word%words.length];const cards=[...w];
 return {title:'펫에게 선물해요',prompt:icon+' '+cards.join(' · ')+' 카드를 차례대로 눌러요.',say:w,opts:shuffled([...new Set([...cards,cards.includes('모')?'나':'모'])]),seq:cards,word:w,step:'04 · 단어 놀이'};
}
function practiceMission(){
 const group=set==='vowels'?vowels:cons;
 const min=Math.min(...group.map(c=>state.marks[c]||0));
 const pool=group.filter(c=>(state.marks[c]||0)===min);
 const answer=pool[random(pool.length)];
 const match=set==='vowels';
 const rest=shuffled(group.filter(c=>c!==answer)).slice(0,2);
 return {title:match?'같은 모음을 찾아요':'자음 카드를 찾아요',
  prompt:match?'이 모음과 같은 모양을 고르세요: '+answer:label(answer)+' 카드를 골라요.',
  say:label(answer),opts:shuffled([answer,...rest]),answer,step:'도감 미니게임',mark:answer};
}
function openTab(next){
 tab=next;$('play').hidden=next!=='play';$('dex').hidden=next!=='dex';
 $('play-tab').setAttribute('aria-pressed',String(next==='play'));$('dex-tab').setAttribute('aria-pressed',String(next==='dex'));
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
let done=false;
function showMission(q){quiz=q;done=false;assembled=[];
 $('step').textContent=q.step;$('play-title').textContent=q.title;$('prompt').textContent=q.prompt;
 $('feedback').textContent='';$('continue').hidden=true;
 $('choices').replaceChildren(...q.opts.map(value=>{const b=document.createElement('button');b.type='button';b.textContent=value;b.onclick=()=>choose(b,value);return b;}));
 garden();
}
function nextStory(){showMission(missions[state.at]||wordMission());}
function choose(btn,value){
 if(done)return;const right=quiz.seq?quiz.seq[assembled.length]:quiz.answer;
 if(value!==right){
  if(quiz.mark)mark(quiz.mark,1);
  btn.classList.add('try-again');$('feedback').textContent=(assembled.length?assembled.join(' · ')+' · …  ':'')+'한 번 더 해봐요. 천천히 해도 괜찮아요.';return;
 }
 if(quiz.seq){
  assembled.push(value);
  if(assembled.length<quiz.seq.length){$('feedback').textContent=assembled.join(' · ')+' · …';return;}
 }
 done=true;btn.classList.add('correct');
 if(quiz.mark)mark(quiz.mark,1);
 if(quiz.mark&&!$('choices').querySelector('.try-again'))mark(quiz.mark,2);
 if(mode==='story'){
  if(state.at<8){state.at++;}else{state.word++;state.fed++;}
 }
 save();garden();
 $('feedback').textContent=quiz.word?(state.at===8&&quiz.word==='모'?'모! 알이 깨어났어요! 🐣':quiz.word+' 완성! 잘했어요.'):'찾았어요! 잘했어요.';
 speak(quiz.word||quiz.say);
 $('continue').hidden=false;$('continue').focus();
}
$('continue').onclick=()=>{if(mode==='practice'){showMission(practiceMission());}else{nextStory();}$('choices').querySelector('button')?.focus();};
$('listen').onclick=()=>{if(!speak(quiz.say))$('feedback').textContent='눈으로 함께 읽어요: '+quiz.say;};
$('play-tab').onclick=()=>{openTab('play');if(mode==='practice'){mode='story';nextStory();}};
$('dex-tab').onclick=()=>openTab('dex');
for(const k of ['consonants','vowels'])$(k).onclick=()=>{set=k;$('letter-info').textContent='';renderDex();};
$('practice').onclick=()=>{mode='practice';openTab('play');showMission(practiceMission());$('play-title').setAttribute('tabindex','-1');$('play-title').focus();};
$('reset').onclick=()=>{if(!confirm('알친구와 글자 도감의 진도를 모두 지우고 처음부터 할까요?'))return;state=fresh();mode='story';save();soundButton();openTab('play');nextStory();};
soundButton();save();nextStory();
