'use strict';
const $=id=>document.getElementById(id);
const KEY='hangul-al-friend.v1';
const bookData=globalThis.HanalStorybook, routes=globalThis.HanalTrail;
const pets={penguin:{name:'펭귄',icon:'🐧'},duck:{name:'오리',icon:'🦆'},turtle:{name:'거북이',icon:'🐢'},
 shark:{name:'두툽상어',icon:'🦈'},clownfish:{name:'흰동가리',icon:'🐠'},pufferfish:{name:'복어',icon:'🐡'}};
const islandKinds=['penguin','duck','turtle'],seaKinds=['shark','clownfish','pufferfish'];
const cleanName=value=>typeof value==='string'?Array.from(value.normalize('NFC').replace(/[\p{Cc}\p{Cf}]/gu,'').trim()).slice(0,16).join(''):'';
function petName(species){return state.petNames[species]||'한알';}
function subject(name){
 const last=Array.from(name).at(-1),code=last?.codePointAt(0);
 return name+((code>=0xac00&&code<=0xd7a3?(code-0xac00)%28!==0:/[bcdfghjklmnpqrstvxz]/i.test(last||''))?'이':'가');
}
function cleanBookPet(p){return p&&Object.hasOwn(pets,p.species)?{species:p.species,name:cleanName(p.name)||'한알',stage:Number.isInteger(p.stage)?Math.min(8,Math.max(2,p.stage)):2}:null;}
function currentBookPet(){
 const view=petView();
 return view.species?{species:view.species,name:petName(view.species),stage:view.stage}:null;
}
const petKinds=Object.keys(pets),growthStages=['알','금이 간 알','갓 태어난 친구','작은 아기','스카프를 두른 어린 친구','첫 모험','장비를 얻은 탐험가','다 자란 친구','별 배지를 단 모험 대장'];
const growthGoals=[3,7,12,18,25,35];
const cons=[...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㄲㄸㅃㅆㅉ'];
const names='기역 니은 디귿 리을 미음 비읍 시옷 이응 지읒 치읓 키읔 티읕 피읖 히읗 쌍기역 쌍디귿 쌍비읍 쌍시옷 쌍지읒'.split(' ');
const vowels=[...'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ'];
const voices='아 야 어 여 오 요 우 유 으 이 애 얘 에 예 와 왜 외 워 웨 위 의'.split(' ');
const sounds=[...names,...voices], all=[...cons,...vowels], label=c=>sounds[all.indexOf(c)];
const jamoVoice=c=>'jamo:'+c;
const words=[['바나나','🍌'],['나비','🦋'],['나무','🌳'],['바다','🌊'],['고구마','🍠']];
const newEarly=()=>({version:4,position:0,main:null,history:[],trail:null,open:false,recent:[],checks:{},tries:{}});
const fresh=(epoch='')=>({epoch,at:0,word:0,fed:0,course:0,marks:{},vocab:{},diary:[],muted:false,species:null,growth:null,habitat:'island',seaSpecies:null,seaStart:0,islandChoice:null,seaChoice:null,petNames:{},early:newEarly()});
const validNew=id=>Object.hasOwn(routes.newPacks,id);
const validPack=id=>validNew(id)||Object.hasOwn(routes.packs,id);
function loadEarly(raw,at){
 const base=newEarly();
 if(!raw||typeof raw!=='object')return {...base,version:at===0?4:0};
 const cleanTrail=validPack(raw.trail?.pack)&&typeof raw.trail?.cycle==='string'&&Number.isInteger(raw.trail?.position)&&raw.trail.position>=0 ?
  {pack:raw.trail.pack,cycle:raw.trail.cycle.slice(0,60),position:raw.trail.position,rev:validNew(raw.trail.pack)?(raw.trail.rev===4?4:3):(raw.trail.rev===2?2:1)}:null;
 const checks={};
 for(const id of [...Object.keys(routes.packs),...Object.keys(routes.newPacks)]){
  const check=raw.checks?.[id];
  if(check&&/^\d{4}-\d{2}-\d{2}$/.test(check.day))checks[id]=check;
 }
 const tries=Object.fromEntries(Object.entries(raw.tries||{}).filter(([key,value])=>key.length<130&&(value==='alone'||value==='retry')).slice(-100));
 return {version:at===0&&!raw.position?4:([1,2,3,4].includes(raw.version)?raw.version:0),main:validNew(raw.main)?raw.main:null,
  history:Array.isArray(raw.history)?[...new Set(raw.history.filter(validNew))].slice(-Object.keys(routes.newPacks).length):[],position:Number.isInteger(raw.position)&&raw.position>=0?raw.position:0,
  trail:cleanTrail,open:!!cleanTrail&&raw.open===true,checks,tries,
  recent:Array.isArray(raw.recent)?[...new Set(raw.recent.filter(validPack))].slice(-Object.keys(routes.newPacks).length):[]};
}
let canSave=true;
function load(){
 try{const raw=JSON.parse(localStorage.getItem(KEY)||'null');
  if(!raw||!Number.isInteger(raw.at)||raw.at<0||raw.at>8||!Number.isInteger(raw.word)||raw.word<0||
     !Number.isInteger(raw.fed)||raw.fed<0)return fresh();
  return {early:loadEarly(raw.early,raw.at),epoch:typeof raw.epoch==='string'?raw.epoch:'',at:raw.at,word:raw.word,fed:raw.fed,course:Number.isInteger(raw.course)&&raw.course>=0?Math.min(raw.course,HangulCourse.total):0,marks:raw.marks&&typeof raw.marks==='object'?raw.marks:{},vocab:raw.vocab&&typeof raw.vocab==='object'?raw.vocab:{},diary:Array.isArray(raw.diary)?raw.diary.filter(it=>it&&typeof it.text==='string'&&it.text.length<=120&&Number.isFinite(it.date)&&Math.abs(it.date)<=8640000000000000).slice(0,30):[],muted:raw.muted===true,
   species:raw.at>=8&&islandKinds.includes(raw.species)?raw.species:null,
   habitat:raw.habitat==='sea'?'sea':'island',
   seaSpecies:raw.at>=8&&seaKinds.includes(raw.seaSpecies)?raw.seaSpecies:null,
   seaStart:Number.isInteger(raw.seaStart)?Math.min(500,Math.max(0,raw.seaStart)):0,
   islandChoice:islandKinds.includes(raw.islandChoice)?raw.islandChoice:null,
   seaChoice:seaKinds.includes(raw.seaChoice)?raw.seaChoice:null,
   petNames:Object.fromEntries(petKinds.map(k=>[k,cleanName(raw.petNames?.[k])]).filter(([,name])=>name)),
   growth:raw.growth&&typeof raw.growth==='object'&&!Array.isArray(raw.growth)?Object.fromEntries(Object.entries(raw.growth).filter(([id,val])=>val===true&&/^(gift|lesson|letters|words|diary):.{1,110}$/u.test(id)).slice(0,500)):null};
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
let voiceBusy=false;
function stopSound(){
 voiceBusy=false;
 player.pause();
 window.HanalBgm?.narration(false);
 if('speechSynthesis' in window)speechSynthesis.cancel();
}
let audioRequest=0;
let countIntroQuestion=null;
const commonWord=k=>{
 if(typeof k!=='string')return;
 const word=k.replace(/^(?:library|trail:word|quiz:text|pick):/,'').trim().replace(/[.!?。！？]+$/,'').trim();
 return globalThis.HanalWordQwen?.['library:'+word];
};
const commonSound=k=>commonWord(k)||globalThis.HanalJamoQwen?.[k]||globalThis.HanalCombineQwen?.[k]||(typeof k==='string'&&k.startsWith('quiz:beat:')?globalThis.HanalStageOneQwen?.[k]:undefined);
const audioClip=k=>commonSound(k)||globalThis.HanalBookVoice?.[k]||globalThis.HanalShortQuizClips?.[k]||globalThis.HanalSentenceChoiceClips?.[k]||globalThis.HanalRouteClips?.[k]||globalThis.HanalChoiceClips?.[k]||globalThis.HanalWordPicturesClips?.[k]||globalThis.HanalTrailClips?.[k]||globalThis.HanalStorybookClips?.[k]||globalThis.HangulListeningClips?.[k]||globalThis.HangulQuizClips?.[k]||globalThis.HangulCurriculumClips?.[k]||globalThis.HangulClips?.[k];
// The approved character performs the directions and reactions. Quiz targets have their own child-tone recordings.
const characterAudio=Object.freeze({
 "emotion:hello": "./hanal-hello.mp3",
 "quiz:count": "./hanal-voice-quiz-count.mp3",
 "quiz:consonant": "./hanal-voice-quiz-consonant.mp3",
 "quiz:vowel": "./hanal-voice-quiz-vowel.mp3",
 "lesson:gift-extended:0": "./hanal-voice-lesson-gift-extended.mp3",
 "lesson:gift-extended:1": "./hanal-voice-lesson-gift-extended.mp3",
 "lesson:gift-extended:2": "./hanal-voice-lesson-gift-extended.mp3",
 "lesson:gift-extended:3": "./hanal-voice-lesson-gift-extended.mp3",
 "lesson:read": "./hanal-voice-pick-picture.mp3",
 "lesson:sentence-read": "./hanal-voice-pick-picture.mp3",
 "trail:check": "./hanal-voice-trail-check.mp3",
 "trail:review": "./hanal-voice-trail-review.mp3",
 "lesson:simple": "./hanal-voice-lesson-simple.mp3",
 "lesson:hard-single": "./hanal-voice-lesson-hard-single.mp3",
 "lesson:hard-double": "./hanal-voice-lesson-hard-double.mp3",
 "quiz:link": "./hanal-voice-quiz-link.mp3",
 "listen-only:vowel": "./hanal-voice-listen-only-vowel.mp3",
 "lesson:sentence-build": "./hanal-voice-lesson-sentence-build.mp3",
 "lesson:story-two": "./hanal-voice-lesson-story-two.mp3",
 "feedback:found": "./hanal-correct.mp3",
 "feedback:found2": "./hanal-correct.mp3",
 "feedback:found3": "./hanal-correct.mp3",
 "feedback:found4": "./hanal-correct.mp3",
 "feedback:heard": "./hanal-voice-feedback-heard.mp3",
 "feedback:heard2": "./hanal-voice-feedback-heard2.mp3",
 "feedback:heard3": "./hanal-voice-feedback-heard3.mp3",
 "feedback:joined": "./hanal-voice-feedback-joined.mp3",
 "feedback:joined2": "./hanal-voice-feedback-joined2.mp3",
 "feedback:joined3": "./hanal-voice-feedback-joined3.mp3",
 "feedback:hatch": "./hanal-hatch.mp3",
 "feedback:gift": "./hanal-voice-feedback-gift.mp3",
 "feedback:gift2": "./hanal-voice-feedback-gift2.mp3",
 "feedback:gift3": "./hanal-voice-feedback-gift3.mp3",
 "feedback:retry": "./hanal-voice-feedback-retry.mp3"
});
function speak(t, announce=false, more=[], callbacks={}){
 if(state.muted)return false;
 const request=++audioRequest;stopSound();player.onended=null;player.onerror=null;
 const queue=[t,...more],quizSpeech=tab==='play'||tab==='word-quiz',stageOne=tab==='play'&&quiz?.dots===true;
 function part(){
  if(request!==audioRequest)return false;
  if(state.muted||!queue.length){voiceBusy=false;window.HanalBgm?.narration(false);if(!state.muted)callbacks.complete?.();return false;}
  const next=queue.shift(),sharedReaction=tab==='play'&&(quiz?.combine||quiz?.letterCards)&&(next==='feedback:retry'||next==='feedback:heard2');
  const stageClip=commonSound(next)||((stageOne||sharedReaction)&&globalThis.HanalStageOneQwen?.[next]),clip=stageClip||(quizSpeech&&globalThis.HanalQuizKidVoice?.[next])||audioClip(next);
  const failure=()=>{if(request!==audioRequest)return;voiceBusy=false;window.HanalBgm?.narration(false);if(announce&&!done)setFeedbackLine('feedback',canUseVisualMain()?'소리가 안 나면 다시 듣거나 글자로 풀어 봐요.':'소리가 안 나면 다시 듣기를 눌러 봐요.');callbacks.failed?.();};
  const character=Object.hasOwn(characterAudio,next)&&!stageClip?characterAudio[next]:null;
  if(character){
   voiceBusy=true;
   const fallback=()=>{
    if(request!==audioRequest||player.onerror!==fallback)return;
    player.onerror=clip?failure:null;
    if(!clip){part();return;}
    player.src='data:audio/mpeg;base64,'+clip;
    player.play().catch(failure);
   };
   player.onerror=fallback;
   player.onended=()=>{if(request===audioRequest)part();};
   player.src=character;
   window.HanalBgm?.narration(true);
   player.play().catch(fallback);
   return true;
  }
  if(clip){
   voiceBusy=true;
   player.onerror=failure;
   player.src='data:audio/mpeg;base64,'+clip;
   player.onended=()=>{if(request===audioRequest)part();};
   window.HanalBgm?.narration(true);
   player.play().catch(failure);return true;
  }
  if(next.startsWith('jamo:')||next.startsWith('combine:')){failure();return false;}
  const engine=window.speechSynthesis, voice=engine?.getVoices().find(v=>v.localService&&/^ko(?:[-_]|$)/i.test(v.lang));
  if(!voice||!('SpeechSynthesisUtterance' in window)||next.startsWith('lesson:')){failure();return false;}
  const spoken=next.replace(/^(library|sentence|quiz:text|quiz:beat):/,'');
  const u=new SpeechSynthesisUtterance(spoken);u.lang='ko-KR';u.voice=voice;u.rate=.82;
  u.onend=()=>{if(request===audioRequest)part();};u.onerror=failure;
  voiceBusy=true;
  window.HanalBgm?.narration(true);
  try{engine.speak(u);}catch{failure();return false;}return true;
 }
 return part();
}
function choiceVoice(value){
 if(all.includes(value))return [jamoVoice(value)];
 const word=value.trim(),beat='quiz:beat:'+word;
 if(tab==='play'&&quiz?.gift&&globalThis.HanalStageOneQwen?.[beat])return [beat];
 const key=[word,'library:'+word,'trail:word:'+word,'quiz:text:'+word,'quiz:text:'+word+'.','quiz:beat:'+word,'pick:'+word].find(k=>audioClip(k));
 if(key)return [key];
 const letters=[...word].map(c=>'quiz:beat:'+c);
 if(letters.length&&letters.every(k=>audioClip(k)))return letters;
 // Custom text, if any, can use a local Korean voice. Do not send it to a network voice.
 if(window.speechSynthesis?.getVoices().some(v=>v.localService&&/^ko(?:[-_]|$)/i.test(v.lang)))return [word];
 return [];
}
function sayChoice(value,after=[]){
 const [first,...rest]=[...choiceVoice(value),...after];
 return first?speak(first,false,rest):false;
}
function soundButton(){
 $('sound').setAttribute('aria-pressed',String(!state.muted));
 $('sound').textContent=state.muted?'🔇':'🔊';
 $('sound').setAttribute('aria-label',state.muted?'읽어주는 소리 켜기':'읽어주는 소리 끄기');
 $('sound').title=state.muted?'읽어주는 소리 켜기':'읽어주는 소리 끄기';
 mainListenControls();
 if(tab==='word-quiz'&&wordRound)wordQuizSoundButton();
}
function unmuteReading(){
 if(!state.muted)return true;
 if(!change(s=>{s.muted=false;}))return false;
 soundButton();return true;
}
$('sound').onclick=()=>{
 if(!change(s=>{s.muted=!s.muted;}))return;
 if(state.muted){audioRequest++;stopSound();}
 soundButton();
 if(!state.muted&&tab==='play')playQuestion();
 else if(!state.muted&&tab==='word-quiz')playWordQuiz();
};

const rect=(c,color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
function pickSpecies(group){
 try{const raw=new Uint32Array(1);let n;do{crypto.getRandomValues(raw);n=raw[0];}while(n===0xffffffff);return group[n%group.length];}
 catch{return group[Math.floor(Math.random()*group.length)];}
}
function lessonGrowth(id,q){
 return 'lesson:'+id+':'+(q.growthKey||q.learn||q.word||q.card||q.title);
}
function baselineGrowth(s){
 const records={};
 for(let i=0;i<Math.min(s.word,words.length);i++)records['gift:'+words[i][0]]=true;
 const legacy=[
  ['read','나비','나무','바다','바나나','고구마'],
  ['simple','달','밤','문','콩','밥','공'],
  ['hard','옷','꽃','밖','닭','앉다','없다','link:꽃이'],
  ['vowel','새','네모','과자','귀','의자','왜','외투'],
  ['sentence','문을 열어요.','토끼가 자요.','토끼가 바나나를 먹어요.','비가 와요. 토끼가 우산을 펴요.']
 ];
 const keys=legacy.flatMap(([id,...targets])=>targets.map(t=>'lesson:'+id+':'+t));
 for(const key of keys.slice(0,s.course))records[key]=true;
 if(s.diary.length)records['diary:first']=true;
 return records;
}
function ensureHatched(s){
 if(s.at<8)return;
 if(!s.species)s.species=s.islandChoice||pickSpecies(islandKinds);
 if(!s.growth)s.growth=baselineGrowth(s);
}
function hatchSea(s){
 if(s.at<8||s.seaSpecies)return;
 ensureHatched(s);
 s.seaSpecies=s.seaChoice||pickSpecies(seaKinds);
 s.seaStart=Object.keys(s.growth).length;
}
function finishHatching(s){
 ensureHatched(s);
 if(s.habitat==='sea')hatchSea(s);
}
function earnGrowth(s,id){
 if(s.at<8||!id)return;
 ensureHatched(s);s.growth[id]=true;
}
function petView(){
 const sea=state.habitat==='sea',species=sea?state.seaSpecies:state.species;
 if(state.at>=8&&species){
  const count=Math.max(0,Object.keys(state.growth||{}).length-(sea?state.seaStart:0));
  const stage=2+growthGoals.filter(goal=>count>=goal).length;
  return {species,stage,count,preview:false,sea};
 }
 if(sea)return {species:null,stage:state.at>=5?1:0,count:0,preview:false,sea};
 const preview=tab==='diary'||(tab==='play'&&(mode==='review'||mode==='trail'&&quiz?.unit>=4||mode==='chapter'&&(chapter.kind==='gift'||chapter.advanced||chapter.hatched)));
 return {species:null,stage:preview?2:state.at>=5?1:0,count:0,preview};
}
function petSpeaker(){
 const view=petView(),pet=pets[view.species];
 return pet?pet.icon+' '+subject(petName(view.species))+' 말해요':view.preview?'✨ 연습 친구가 말해요':view.sea?'🫧 바닷속 알이 말해요':'🥚 알이 말해요';
}
function fallbackPet(c,view){
 c.save();
 if(view.species){
  c.textAlign='center';c.textBaseline='middle';c.font='48px system-ui, sans-serif';
  c.fillText(pets[view.species].icon,160,82);
 }else if(view.preview){
  c.fillStyle='#d0a0d2';c.strokeStyle='#634465';c.lineWidth=2;
  c.beginPath();c.ellipse(160,83,22,21,0,0,2*Math.PI);c.fill();c.stroke();
  c.fillStyle='#634465';c.font='bold 26px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('?',160,84);
 }else{
  c.fillStyle='#fff2c9';c.strokeStyle='#685437';c.lineWidth=2;
  c.beginPath();c.moveTo(160,53);c.bezierCurveTo(149,53,135,73,135,88);c.bezierCurveTo(135,116,185,116,185,88);c.bezierCurveTo(185,73,171,53,160,53);c.fill();c.stroke();
  if(view.stage===1){c.beginPath();c.moveTo(148,71);c.lineTo(154,79);c.lineTo(161,75);c.lineTo(164,84);c.lineTo(174,80);c.stroke();}
 }
 c.restore();
}
function garden(){
 const canvas=$('scene'),c=canvas.getContext('2d');
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);
 const view=petView(),pet=pets[view.species];
 const art=globalThis.HanalWatercolor;
 c.setTransform(canvas.width/288,0,0,canvas.height/208,0,0);
 const painted=art?.paint(c,view.species,view.stage,view.sea);
 if(!painted&&art?.broken){
  c.setTransform(canvas.width/320,0,0,canvas.height/124,0,0);
  fallbackPet(c,view);
 }
 $('habitat').dataset.habitat=view.sea?'sea':'island';
 document.body.dataset.world=view.sea?'sea':'island';
 const homeLabel=view.sea?'한알의 바닷속':'한알의 숲';
 $('child-home-title').textContent=homeLabel;
 $('world-menu').setAttribute('aria-label',homeLabel+'으로');
 $('adult-book-world').textContent=homeLabel+' · 도움책';
 document.body.dataset.egg=String(!painted&&!view.sea&&!view.preview&&!view.species&&view.stage===0);
 $('pet-name').textContent=pet?petName(view.species)+' · '+pet.name:view.preview?'연습 친구':view.sea?'바닷속 신비한 알':'나의 작은 알';
 renderPetControls(view);
 if(tab==='play'&&quiz)paintQuizStep(quiz);
 if(tab==='word-quiz'&&wordRound)renderWordQuizPrompt();
 $('pet-mood').textContent=view.preview?'미리 보기 · 본편 알은 그대로':view.stage>=2?growthStages[view.stage]:(view.stage===1?'부화 준비 ':'알 돌보기 ')+(state.early.version>0?'':Math.min(state.at,8)+' / 8');
 const row=$('pet-growth');
 row.hidden=view.stage<2||view.preview;
 if(!row.hidden){
  const goal=growthGoals[view.stage-2],max=goal||growthGoals.at(-1);
  $('pet-growth-label').textContent=goal?'다음: '+growthStages[view.stage+1]+' · '+view.count+' / '+goal+'개':'성장 완료 · 처음 맞힌 문제 '+view.count+'개';
  const bar=$('pet-growth-bar');
  bar.max=max;bar.value=Math.min(view.count,max);
  bar.setAttribute('aria-valuetext',goal?'처음 맞힌 문제 '+view.count+'개, 다음 단계까지 '+(goal-view.count)+'개':'모든 성장 단계 완료');
 }
 $('diary-speaker').textContent='10 · 그림책 · '+petSpeaker();
 $('diary-title').textContent=(view.species?petName(view.species):'한알')+'의 그림책';
 if(tab==='diary'){
  paintBookPet();
  refreshBookCaption();
 }
}
function renderPetControls(view){
 const sea=view.sea,choice=$('pet-choice'),habitat=sea?'sea':'island';
 for(const id of ['island','sea'])$('pet-'+id).setAttribute('aria-pressed',String(id===habitat));
 $('pet-choice-wrap').hidden=!!view.species||view.preview;
 if(choice.dataset.habitat!==habitat){
  choice.dataset.habitat=habitat;
  choice.replaceChildren(...[...(sea?seaKinds:islandKinds),''].map(kind=>{
   const b=document.createElement('button'),art=document.createElement('span'),label=document.createElement('span');
   b.type='button';b.dataset.friend=kind;art.className='friend-paint';art.setAttribute('aria-hidden','true');
   label.textContent=kind?pets[kind].name:'비밀로 할래';
   b.setAttribute('aria-label',label.textContent);
   b.append(art,label);
   b.onclick=()=>{
    if(!change(s=>{
     if(!(sea?s.seaSpecies:s.species))s[sea?'seaChoice':'islandChoice']=kind||null;
    }))return;
    garden();
   };
   return b;
  }));
 }
 const selected=(sea?state.seaChoice:state.islandChoice)||'';
 for(const card of choice.children)card.setAttribute('aria-pressed',String(card.dataset.friend===selected));
 $('hatch-sea').hidden=!sea||!!view.species||state.at<8;
 $('pet-name-button').hidden=!view.species;
 $('pet-name-button').textContent=view.species&&state.petNames[view.species]?'이름 바꾸기':'이름 지어 주기';
 const form=$('pet-name-form');
 if(!view.species||form.dataset.species!==view.species)form.hidden=true;
}
function editPetName(){
 const species=petView().species;if(!species)return;
 const form=$('pet-name-form'),input=$('pet-name-input');
 form.dataset.species=species;form.hidden=false;
 input.value=state.petNames[species]||'';input.focus();
}
function offerChildName(){
 const species=petView().species,dialog=$('child-name-dialog');
 if(!species||state.petNames[species]||dialog.open)return false;
 cancelAutoNext();
 dialog.dataset.species=species;
 $('child-name-input').value='';$('child-name-save').disabled=true;
 dialog.showModal();$('child-name-title').focus({preventScroll:true});
 return true;
}
$('child-name-input').oninput=()=>{$('child-name-save').disabled=!cleanName($('child-name-input').value);};
$('child-name-later').onclick=()=>$('child-name-dialog').close();
$('child-name-dialog').addEventListener('close',()=>{
 delete $('child-name-dialog').dataset.species;
 if($('world-drawer').open)$('pet-name-button').focus({preventScroll:true});
 else if(!$('continue').hidden)$('continue').focus({preventScroll:true});
 else $('world-menu').focus({preventScroll:true});
});
$('child-name-form').onsubmit=e=>{
 e.preventDefault();
 const dialog=$('child-name-dialog'),species=dialog.dataset.species,name=cleanName($('child-name-input').value);
 if(!name||species!==petView().species)return;
 if(!change(s=>{s.petNames[species]=name;}))return;
 garden();$('pet-name-status').textContent=name+' 이름을 지어 줬어요.';
 dialog.close();
};
for(const habitat of ['island','sea'])$('pet-'+habitat).onclick=()=>{
 if(state.habitat===habitat)return;
 if(!change(s=>{s.habitat=habitat;}))return;
 audioRequest++;stopSound();
 $('pet-name-status').textContent='';garden();
};
$('hatch-sea').onclick=()=>{
 if(!change(hatchSea))return;
 garden();offerChildName();speak('feedback:hatch');
};
$('pet-name-button').onclick=editPetName;
function doneNaming(){$('pet-name-button').focus();}
$('pet-name-cancel').onclick=()=>{$('pet-name-form').hidden=true;doneNaming();};
$('pet-name-form').onsubmit=e=>{
 e.preventDefault();
 const species=petView().species;
 if(!species||species!==e.currentTarget.dataset.species)return;
 const name=cleanName($('pet-name-input').value);
 if(!change(s=>{if(name)s.petNames[species]=name;else delete s.petNames[species];}))return;
 e.currentTarget.hidden=true;garden();
 $('pet-name-status').textContent=name?name+' 이름을 지어 줬어요.':'기본 이름 한알로 돌아갔어요.';
 doneNaming();
};
function shuffleWith(options,rng){
 const out=[...options];
 for(let i=out.length-1;i>0;i--){
  const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];
 }
 return out;
}
const shuffled=xs=>shuffleWith(xs,Math.random);
const quizKey='hanal.quiz-decks.v1';
const memoryDecks={};
function getDecks(){
 try{return JSON.parse(localStorage.getItem(quizKey))||{};}catch{return memoryDecks;}
}
function saveDecks(next){
 Object.assign(memoryDecks,next);
 try{localStorage.setItem(quizKey,JSON.stringify(next));}catch{}
}
function initialSeed(){
 const decks=getDecks();
 if(typeof decks.seed==='string')return decks.seed;
 decks.seed=Date.now().toString(36)+Math.random().toString(36).slice(2);
 saveDecks(decks);
 return decks.seed;
}
const storySeed=initialSeed();
function seededShuffle(xs,tag){
 let seed=2166136261;
 for(const c of storySeed+':'+state.epoch+':'+tag)seed=Math.imul(seed^c.charCodeAt(0),16777619);
 return shuffleWith(xs,()=>{
  seed=(seed+0x6D2B79F5)|0;
  let x=Math.imul(seed^(seed>>>15),1|seed);
  x^=x+Math.imul(x^(x>>>7),61|x);
  return ((x^(x>>>14))>>>0)/4294967296;
 });
}
function nextFromDeck(tag,items){
 const byId=new Map(items.map(item=>[HangulCourse.key(item),item]));
 const saved=getDecks(), decks=saved.epoch===state.epoch?saved.practice||{}:{};
 const previous=decks[tag];
 let remaining=Array.isArray(previous?.remaining)?previous.remaining.filter(k=>byId.has(k)):[];
 if(!remaining.length){
  remaining=shuffled([...byId.keys()]);
  if(remaining.length>1&&remaining[0]===previous?.last)[remaining[0],remaining[1]]=[remaining[1],remaining[0]];
 }
 const id=remaining.shift();
 decks[tag]={last:id,remaining};
 saveDecks({seed:storySeed,epoch:state.epoch,practice:decks});
 return byId.get(id);
}
const counts=['한 번','두 번','세 번','네 번'];
const beats=w=>[...w].map(c=>'quiz:beat:'+c);
function countQuestion(word){
 return {id:word,title:'몇 번 들릴까요?',prompt:'듣고, 소리가 난 만큼 골라 봐.',
  narration:'quiz:count',tail:beats(word),dots:true,opts:counts,answer:counts[word.length-1],step:'01 · 소리 놀이'};
}
const introCons=cons.slice(0,14);
const introVowels=HangulCourse.basicVowel;
const down=new Set([...'ㅗㅛㅜㅠㅡ']);
const introAcross=introVowels.filter(v=>!down.has(v)),introDown=introVowels.filter(v=>down.has(v));
const sameVowel=['ㅐㅔ','ㅒㅖ','ㅙㅚㅞ'];
function cardQuestion(answer,group){
 const consonant=cons.includes(answer),similar=consonant?'':(sameVowel.find(x=>x.includes(answer))||'');
 return {id:answer,title:consonant?'자음을 찾아요':'모음을 찾아요',prompt:consonant?'부르는 자음을 골라 봐.':'어떤 모음이 들려?',
  narration:consonant?'quiz:consonant':'quiz:vowel',tail:[jamoVoice(answer)],letterCards:true,
  opts:shuffled([answer,...shuffled(group.filter(x=>x!==answer&&!similar.includes(x))).slice(0,2)]),answer,mark:answer,step:'02 · 글자 조각'};
}
const pairs=(letters,shapes)=>letters.flatMap(c=>shapes.map(v=>c+v));
function combineQuestion(pair,consonants=introCons,shapes=introVowels){
 const [c,v]=pair,word=HangulCourse.hangul(c,v);
 return {id:word,title:'소리를 글자로 만들어요',prompt:'소리를 듣고 자음, 모음 순서로 골라 봐.',
  narration:'combine:guide',tail:beats(word),seq:[c,v],word,combine:down.has(v)?'down':'across',step:'03 · 알 깨우기',
  opts:shuffled([c,v,...shuffled(consonants.filter(x=>x!==c)).slice(0,1),...shuffled(shapes.filter(x=>x!==v)).slice(0,1)])};
}
const giftIntros=['글자를 차례로 골라 봐.','잘 듣고 글자를 이어 봐.','단어를 만들어 봐.','글자 카드를 순서대로 눌러 봐.'];
function wordMission(w,turn){
 const icon=routes.extra[w]?.icon||routes.legacy[w]?.icon||HangulCourse.symbol(w),cards=[...w],variant=turn%giftIntros.length;
 const distractors=shuffled(HangulCourse.open.flatMap(x=>[...x]).filter(x=>!cards.includes(x)));
 return {id:w,title:'펫에게 선물해요',prompt:giftIntros[variant],picture:icon,
  narration:'lesson:gift-extended:'+variant,tail:beats(w),
  opts:shuffled([...new Set(cards),...new Set(distractors.slice(0,1))]),seq:cards,word:w,gift:true,step:'04 · 단어 놀이'};
}
const oldRouteKeys=Object.keys(routes.packs),routeKeys=Object.keys(routes.newPacks);
function assignMain(s){
 if(s.early.version<3||s.early.main)return false;
 const {id,history}=routes.draw(routeKeys,s.early.history,shuffled);
 s.early.main=id;s.early.history=history;
 return true;
}
function mainPack(){return state.early.version>=3?(state.early.main||routeKeys[0]):seededShuffle(oldRouteKeys,'route:main')[0];}
function routeItems(id,cycle,rev=2){
 return routes.lesson(routes.get(id,rev),(xs,part)=>seededShuffle(xs,'route:'+id+':'+cycle+':'+part),cycle!=='main');
}
function dayStamp(){
 const d=new Date();
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
function pendingReview(){
 const TODAY=dayStamp();
 return Object.keys(state.early.checks).filter(k=>state.early.checks[k].day<TODAY&&!state.early.checks[k].reviewed)
   .sort((a,b)=>state.early.checks[b].day.localeCompare(state.early.checks[a].day))[0]||null;
}
const routeLibrary=()=>[...Object.entries(routes.extra).map(([word,meta])=>({word,...meta,level:'open'})),...HangulCourse.library().filter(r=>!routes.extra[r.word])];
function readRouteWord(item,pack,isReview=false){
 const word=item.value,novel=item.kind==='check',lib=routeLibrary();
 const right=lib.find(x=>x.word===word)||{word,...routes.legacy[word]},forbidden=novel?[...pack.train,...pack.check]:[word];
 const candidates=lib.filter(x=>x.level==='open'&&!forbidden.includes(x.word));
 const used=new Set([right.icon]),choices=[right];
 const ranked=novel?[...shuffled(candidates.filter(x=>x.category===right.category)),...shuffled(candidates)]:[...shuffled(candidates.filter(x=>pack.train.includes(x.word))),...shuffled(candidates)];
 for(const e of ranked){if(used.has(e.icon))continue;used.add(e.icon);choices.push(e);if(choices.length===3)break;}
 const opts=shuffled(choices);
 return {id:word,title:novel?'처음 보는 낱말':'어떤 그림일까?',prompt:novel?'새 낱말을 혼자 읽고, 어울리는 그림을 골라 줄래?':'글자를 보고, 어울리는 그림을 골라 줄래?',
  card:word,opts:opts.map(e=>e.word),answer:word,visual:Object.fromEntries(opts.map(e=>[e.word,e.icon])),
  narration:novel?(isReview?'trail:review':'trail:check'):'lesson:read',
  hint:(routes.extra[word]?'trail:word:':'library:')+word,check:novel?(isReview?'review':'now'):null,
  step:novel?'05 · 혼자 읽어 보기':'05 · 선물 가게',learn:word};
}
function routeQuestion(desc,pack,index,isReview=false){
 let q;
 if(desc.kind==='sound')q=countQuestion(desc.value);
 else if(desc.kind==='cards'){
  const consonant=cons.includes(desc.value),group=consonant?(pack.rev>=3?pack.initials:introCons):(pack.rev===4?desc.shapes:pack.rev===3?pack.focus.filter(x=>vowels.includes(x)):introVowels);
  q=cardQuestion(desc.value,group);
 }else if(desc.kind==='combine'){
  const bits=routes.parts(desc.value).join('');
  const taught=pack.rev===4?pack.letters:pack.focus.filter(c=>cons.includes(c));
  const shapes=pack.rev===4?desc.shapes:pack.focus.filter(c=>vowels.includes(c));
  q=combineQuestion(bits,[...new Set([...taught,bits[0]])],[...new Set([...shapes,bits[1]])]);
 }else if(desc.kind==='gift')q=wordMission(desc.value,index);
 else if(desc.kind==='sentence')q=routes.sentenceQuestion(pack,desc.value,shuffled);
 else if(desc.kind==='advanced')q=storyLesson(desc.value[0],desc.value[1],pack,state.early.trail?.cycle);
 else q=readRouteWord(desc,pack,isReview);
 return {...q,route:pack.id,routeRev:pack.rev,unit:desc.unit,routeFocus:pack.rev>=3&&desc.unit<=2?pack.initials:null,step:['sentence','advanced'].includes(desc.kind)?q.step:q.step+' · '+pack.icon+' '+pack.title};
}
function showTrail(){
 const active=state.early.trail;
 if(!active){stageMenu();return;}
 const rows=routeItems(active.pack,active.cycle,active.rev),desc=rows[active.position];
 if(!desc){stageMenu();return;}
 showMission(routeQuestion(desc,routes.get(active.pack,active.rev),active.position));
}
function startTrail(resume=false,fromHome=false){
 const freshStart=!resume||!state.early.trail;
 if(!change(s=>{
  if(freshStart){
   const history=s.early.recent.length?s.early.recent:[mainPack()].filter(validNew);
   const {id:pack,history:seen}=routes.draw(routeKeys,history,shuffled);
   s.early.recent=seen;
   s.early.trail={pack,cycle:Date.now().toString(36)+Math.random().toString(36).slice(2),position:0,rev:4};
  }
  s.early.open=true;
 }))return;
 mode='trail';chapter=null;openTab('play');showTrail();playQuestion(false,fromHome);$('play-title').setAttribute('tabindex','-1');$('play-title').focus();
}
function startReview(){
 const id=pendingReview();if(!id)return;
 if(state.early.open)change(s=>{s.early.open=false;});
 mode='review';chapter=null;openTab('play');
 const pack=routes.get(id,state.early.checks[id].rev||(validNew(id)?3:1));
 showMission(routeQuestion({kind:'check',unit:5,value:pack.check[1]},pack,0,true));playQuestion();
 $('play-title').setAttribute('tabindex','-1');$('play-title').focus();
}
function updateTrailControls(){
 const active=state.early.trail;
 $('trail-resume').hidden=!active||active.position>=routeItems(active.pack,active.cycle,active.rev).length;
 const id=pendingReview();
 $('trail-review').hidden=!id;
 if(id)$('trail-review').textContent='🌱 새 낱말 다시 읽기 · '+(routes.newPacks[id]||routes.packs[id]).title;
}
function attemptKey(q){
 if(q.check==='review')return 'review:'+q.route+':'+state.early.checks[q.route]?.day;
 return mode==='trail'?'trail:'+q.route+':'+state.early.trail?.cycle:'story:'+q.route;
}
function updateEarlyAnswer(s,q,first){
 const e=s.early;
 if(q.check==='now'){const previous=e.checks[q.route];if(!previous||previous.reviewed||previous.day===dayStamp())e.checks[q.route]={day:dayStamp(),first,rev:q.routeRev};}
 if(mode==='review'){
  if(e.checks[q.route]){e.checks[q.route].reviewed=dayStamp();e.checks[q.route].reviewFirst=first;}
  return false;
 }
 if(mode==='trail'){
  e.trail.position++;
  if(e.trail.position>=routeItems(e.trail.pack,e.trail.cycle,e.trail.rev).length)e.open=false;
  return false;
 }
 const rows=routeItems(q.route,'main',q.routeRev),following=rows[++e.position];
 if(q.unit===1)s.at=Math.min(2,s.at+1);
 if(q.unit===2)s.at=Math.min(6,s.at+1);
 if(q.unit===3){
  if(following?.unit!==3){s.at=8;finishHatching(s);return true;}
  s.at=7;
 }
 if(q.unit===4){s.word++;s.fed++;earnGrowth(s,'gift:'+q.word);}
 if(q.unit===5&&!q.check){s.course++;earnGrowth(s,lessonGrowth('read',q));}
 return false;
}
function storyIntro(index){
 if(index<2){
  const pool=HangulCourse.listen.filter(w=>index===0?w.length<=2:w.length>=3);
  return countQuestion(seededShuffle(pool,'listen:'+index)[0]);
 }
 // Use the same examples introduced in stage 2 when combining in stage 3.
 const letters=seededShuffle(introCons,'intro-c').slice(0,2);
 const shapes=[seededShuffle(introAcross,'intro-wide')[0],seededShuffle(introDown,'intro-down')[0]];
 if(index<6){
  const consonant=index<4;
  return cardQuestion(consonant?letters[index-2]:shapes[index-4],consonant?introCons:introVowels);
 }
 return combineQuestion(letters[index-6]+shapes[index-6],introCons,introVowels);
}
const chapterSize={sound:6,cards:8,combine:6,gift:6,read:6,simple:6,hard:7,vowel:7,sentence:6};
const chapterLayout={sound:[1,2,3,4,2,3],cards:[0,0,0,0,1,1,1,1],combine:[0,1,0,1,0,1],sentence:[0,1,2,0,1,2]};
function showChapter(){
 const {kind,index,advanced}=chapter;
 const group=chapter.layout[index]??0;
 const draw=(xs)=>nextFromDeck(kind+':'+group,xs);
 if(kind==='sound')return showMission(countQuestion(draw(HangulCourse.listen.filter(w=>w.length===group))));
 if(kind==='cards'){const chars=group?vowels:cons;return showMission(cardQuestion(draw(chars),chars));}
 if(kind==='combine'){
  const options=pairs(introCons,group?introDown:introAcross),bank=globalThis.HanalStageOneQwen;
  const playable=options.filter(([c,v])=>{const key='quiz:beat:'+HangulCourse.hangul(c,v);return bank?.[key]||globalThis.HanalQuizKidVoice?.[key]||audioClip(key);});
  return showMission(combineQuestion(draw(playable.length?playable:options)));
 }
 if(kind==='gift')return showMission(wordMission(draw(HangulCourse.open),index));
 if(advanced)return showMission(HangulCourse.question(kind,group,draw(HangulCourse.groups[kind][group]),shuffled));
}
function storyLesson(kind,index,alternate=null,cycle='main'){
 const groups=HangulCourse.layout[kind],group=groups?.[index]??0;
 const offset=groups?groups.slice(0,index).filter(x=>x===group).length:index;
 const linked=alternate||(state.early.version>=3?routes.get(mainPack(),state.early.version):null);
 if(linked&&kind==='sentence')return routes.sentenceQuestion(linked,index,shuffled);
 const pool=linked?routes.candidates(kind,group,linked.initials):HangulCourse.groups[kind][group];
 const shuffledPool=seededShuffle(pool,(alternate?'trail:'+alternate.id+':'+cycle+':':'')+kind+':'+group);
 const seen=new Set();
 const ordered=linked?shuffledPool.filter(row=>{
  const word=row.word||row[0];if(seen.has(word))return false;seen.add(word);return true;
 }):shuffledPool;
 const q=HangulCourse.question(kind,group,ordered[offset%ordered.length],shuffled);
 if(linked)q.step+=' · '+linked.icon+' '+linked.title;
 return q;
}
function startChapter(kind){
 if(kind==='sound'){startTrail();return;}
 if(kind==='diary'){openDiary(true,mainPack());return;}
 if(state.early.open)change(s=>{s.early.open=false;});
 const end=chapterSize[kind];if(!end)return;
 const baseLayout=chapterLayout[kind]||HangulCourse.layout[kind]||[];
 const layout=kind==='sound'||kind==='combine'?shuffled(baseLayout):baseLayout;
 mode='chapter';chapter={end,kind,index:0,hatched:false,advanced:Boolean(HangulCourse.specs[kind]),layout};
 openTab('play');showChapter();playQuestion();
 $('play-title').setAttribute('tabindex','-1');$('play-title').focus();
}
function practiceMission(){
 const group=set==='vowels'?vowels:cons;
 const answer=nextFromDeck('dex:'+set,group);
 return {...cardQuestion(answer,group),step:'도감 미니게임'};
}
function openTab(next){
 if(next!==tab){
  cancelAutoNext();
  if(next==='play')countIntroQuestion=null;
 }
 tab=next;
 document.body.dataset.tab=next;
 const playing=next==='play',wordQuiz=next==='word-quiz';
 $('pet-talk').hidden=!playing&&!wordQuiz;
 $('pet-story-talk').hidden=!playing;
 $('pet-word-talk').hidden=!wordQuiz;
 $('pet-scene').classList.toggle('speaking',playing||wordQuiz);
 (playing?$('pet-story-talk'):$('scene-art')).append($('pet-work'));
 for(const [panel,button] of [['play','play-tab'],['dex','dex-tab'],['stages','stage-tab'],['word-book','words-tab']]){
  $(panel).hidden=next!==panel;$(button).setAttribute('aria-pressed',String(next===panel||(panel==='stages'&&next==='diary')||(panel==='word-book'&&next==='word-quiz')));
 }
 $('diary').hidden=next!=='diary';
 $('habitat').hidden=next==='diary';
 $('word-quiz').hidden=next!=='word-quiz';
 if(next!=='play')clearPetWork();
 if(next==='stages')updateTrailControls();
 if(next==='dex')renderDex();
 if(next==='word-book')renderWords();
 garden();
}
function renderDex(){
 const stages=set==='stage-sounds';
 $('dex-help').textContent=stages?'소리 놀이, 글자 만들기, 단어 만들기에서 쓰는 소리예요. 글자를 누르면 들을 수 있어요.':'카드를 누르면 글자 이름을 볼 수 있어요.';
 $('practice').hidden=stages;
 if(stages){
  const list=Object.keys(globalThis.HanalStageOneQwen||{}).filter(k=>k.startsWith('quiz:beat:')).sort((a,b)=>a.localeCompare(b,'ko'));
  $('dex-grid').replaceChildren(...list.map(key=>{
   const b=document.createElement('button'),c=key.slice('quiz:beat:'.length);
   b.type='button';b.textContent=c;b.setAttribute('aria-label',c+' 소리 듣기');
   b.onclick=()=>{if(state.muted&&!unmuteReading())return;$('letter-info').textContent=c;speak(key);};
   return b;
  }));
  for(const k of ['consonants','vowels','stage-sounds'])$(k).setAttribute('aria-pressed',String(set===k));
  return;
 }

 const els=(set==='vowels'?vowels:cons).map(c=>{
  const b=document.createElement('button'),n=document.createElement('small');
  b.type='button';b.textContent=c;
  const value=state.marks[c]||0;
  if(value){b.className=value===2?'known':'seen';n.textContent=value===2?'혼자 찾음':'만나 봄';b.append(n);}
  b.setAttribute('aria-label',c+' '+label(c)+(value===2?', 혼자 찾음':value===1?', 만나 봄':''));
  b.onclick=()=>{mark(c,1);$('letter-info').textContent=c+' · '+label(c);speak(jamoVoice(c));renderDex();$('dex-grid').children[(set==='vowels'?vowels:cons).indexOf(c)].focus();};
  return b;
 });
 $('dex-grid').replaceChildren(...els);
 for(const k of ['consonants','vowels','stage-sounds'])$(k).setAttribute('aria-pressed',String(set===k));
}
const reactionLines={"feedback:found":"찾았어! 잘했어!","feedback:found2":"찾았어! 잘했어!","feedback:found3":"찾았어! 잘했어!","feedback:found4":"찾았어! 잘했어!","feedback:heard":"잘 들었어!","feedback:heard2":"맞았어!","feedback:heard3":"정답!","feedback:joined":"완성이야!","feedback:joined2":"글자가 됐어!","feedback:joined3":"잘 만들었어!","feedback:hatch":"어? 나 나왔어!","feedback:gift":"선물 고마워!","feedback:gift2":"마음에 들어!","feedback:gift3":"고마워!","feedback:retry":"한 번 더!"};
const reactionGroups={
 found:['found','found2','found3','found4'],
 heard:['heard','heard2','heard3'],
 joined:['joined','joined2','joined3'],
 gift:['gift','gift2','gift3']
};
const reactionTurns=Object.create(null);
function react(key,prefix='',read=true,more=[],choice=null){
 const group=reactionGroups[key];
 if(group){
  const count=reactionTurns[key]||0;
  reactionTurns[key]=count+1;
  key=group[count%group.length];
 }
 const id='feedback:'+key,line=reactionLines[id];
 setFeedbackLine('feedback',prefix.trim().endsWith('완성!')?prefix.trim():prefix+line,true);
 const combine=quiz?.combine&&['joined','joined2','joined3','hatch'].includes(key)?'combine:'+key:null;
 const voice=combine||((audioClip(id)||Object.hasOwn(characterAudio,id))?id:line);
 if(choice!==null)sayChoice(choice,read?[voice,...more]:[]);
 else if(read)speak(voice,false,more);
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
  const glyph=document.createElement('span');glyph.className='pet-glyph';glyph.textContent=text;node.append(glyph);
  if(!text)node.classList.add('pet-tile-empty');
  row.append(node);return node;
 };
 if(complete&&quiz.narration==='listen-only:vowel'){row.classList.add('pet-complete');tile(quiz.word,0,true);}
 else if(quiz.assembly){
   if(complete){row.classList.add('pet-complete');tile(quiz.word,0,true);}
   else{row.classList.add('pet-'+(quiz.assembly==='coda'?'down':'across'));tile(quiz.seed,0);tile(value,1,true);}
 }else if(quiz.combine&&complete){
   row.classList.add('pet-complete');tile(quiz.word,0,true);
 }else if(quiz.seq){
   if(quiz.combine)row.classList.add('pet-'+quiz.combine);
   if(quiz.visual||['lesson:sentence-build','lesson:story-two'].includes(quiz.narration)||quiz.seq.some(x=>x.length>3)){
    host.classList.add('pet-long','pet-sentence');row.classList.add('pet-vocab');
   }
   quiz.seq.forEach((_,i)=>{const val=assembled[i],el=tile(quiz.visual?.[val]??val??'',i,i===assembled.length-1);if(val&&val.length>3)el.classList.add('pet-phrase');});
   if(!correct){const wrong=tile(value,-1,true);wrong.classList.add('pet-wrong');}
 }else if(quiz.dots){
   row.classList.add('pet-count');
   const n=['한 번','두 번','세 번','네 번'].indexOf(value)+1;
   for(let i=0;i<n;i++)tile('●',i,false);
 }else { const selected=tile(quiz.visual?.[value]??value,0,true);if(value.length>3&&!quiz.visual)selected.classList.add('pet-phrase'); }
 host.replaceChildren(row);
}
function fillLessonCard(q){
 const card=$('lesson-card');
 card.replaceChildren();
 card.hidden=!q.card&&!q.picture;
 card.classList.toggle('picture-prompt',Boolean(q.picture));
 if(q.picture){
  const visual=document.createElement('span');visual.className='question-picture';
  visual.setAttribute('role','img');visual.setAttribute('aria-label','낱말 그림');
  visual.textContent=q.picture;card.append(visual);
 }
 const slot=(kind)=>{
  const blank=document.createElement('span');
  blank.className='answer-slot';blank.setAttribute('role','img');
  blank.setAttribute('aria-label',kind+' 빈칸');
  return blank;
 };
 if(q.codaSlot){
  const row=document.createElement('span'),stem=document.createElement('span');
  row.className='coda-row';stem.className='coda-stem';
  stem.append(q.codaSlot.stem,slot('받침'));
  row.append(q.codaSlot.before,stem,q.codaSlot.after);card.append(row);
 }else if(q.answerSlot)card.append(slot(q.answerSlot));
 if(q.card)card.append(q.card);
}
function fillAnswerSlot(value,right){
 const slot=$('lesson-card').querySelector('.answer-slot');if(!slot)return false;
 slot.textContent=value;
 slot.classList.toggle('correct-slot',right);
 slot.classList.toggle('wrong-slot',!right);
 slot.setAttribute('aria-label',value+(right?', 맞았어요':', 다시 골라요'));
 return true;
}
// A correct answer remains visible until its voice finishes plus five visible seconds.
let autoNextTimer=null,autoNextButton=null,autoNextLabel='',autoNextReset=null;
function cancelAutoNext(){
 clearInterval(autoNextTimer);
 autoNextTimer=null;autoNextReset=null;
 if(autoNextButton){autoNextButton.textContent=autoNextLabel;autoNextButton=null;}
}
window.addEventListener('pagehide',cancelAutoNext);
document.addEventListener('visibilitychange',()=>autoNextReset?.());
function queueAutoNext(button,stillCurrent){
 cancelAutoNext();
 autoNextButton=button;autoNextLabel=button.textContent;
 let readyAt=null;
 autoNextReset=()=>{readyAt=null;button.textContent=autoNextLabel;};
 const tick=()=>{
  if(!stillCurrent()||button.hidden){cancelAutoNext();return;}
  if(voiceBusy||document.hidden||document.querySelector('dialog[open]')){
   readyAt=null;button.textContent=autoNextLabel;return;
  }
  const now=performance.now();
  readyAt??=now+5000;
  const seconds=Math.ceil((readyAt-now)/1000);
  if(seconds<=0){cancelAutoNext();button.click();return;}
  const label=autoNextLabel+' ('+seconds+'초)';
  if(button.textContent!==label)button.textContent=label;
 };
 autoNextTimer=setInterval(tick,80);tick();
}
let done=false, stamp=null, startedAudio=false, mainHeard=false, mainVisual=false;
const hearingPrompts=new Set(['quiz:consonant','quiz:vowel','lesson:simple','lesson:hard-single','lesson:hard-double','listen-only:vowel']);
const needsHearing=q=>!!q&&(q.dots||q.gift||q.combine||hearingPrompts.has(q.narration));
const canUseVisualMain=()=>needsHearing(quiz)&&!quiz?.letterCards&&!mainHeard&&!mainVisual;
function mainListenControls(){
 const hasQuietOption=canUseVisualMain();
 $('listen').textContent=state.muted?'소리 켜고 듣기':hasQuietOption||!startedAudio?'들어 보기':'다시 듣기';
 $('listen-visual').hidden=!hasQuietOption||done;
}
function visualMainQuestion(){
 if(!canUseVisualMain()||done)return;
 audioRequest++;stopSound();mainVisual=true;
 const word=quiz.dots?[...quiz.id].join(' · '):quiz.mark||quiz.word||quiz.learn;
 fillLessonCard({...quiz,card:word});
 const prompt=quiz.dots?'글자 조각이 몇 개일까?':quiz.gift?'위 글자를 차례대로 골라요.':quiz.combine?'위 글자를 보고 자음과 모음을 골라요.':'위 글자를 보고 고르세요.';
 setFeedbackLine('feedback',prompt);
 $('lesson-card').tabIndex=-1;
 $('lesson-card').focus({preventScroll:true});
 mainListenControls();
}
function paintQuizStep(q,hatched=false){
 const el=$('step'),label=q.step.split(' · ').slice(0,2).join(' · ');
 const practice=mode==='chapter'||mode==='trail';
 el.textContent=hatched?'03 · 부화했어요!':(practice?'연습 · ':'')+label;
 el.title=q.step+' · '+petSpeaker();
}
function showMission(q){cancelAutoNext();quiz=q;mainHeard=false;mainVisual=false;
 document.body.classList.toggle('sentence-work',['lesson:sentence-build','lesson:story-two','lesson:sentence-read'].includes(q.narration));
 document.body.classList.toggle('short-listening',!!q.dots);stamp={epoch:state.epoch,at:state.at,word:state.word,course:state.course,early:state.early.position,trail:state.early.trail?.position,cycle:state.early.trail?.cycle};done=false;assembled=[];clearPetWork();
 paintQuizStep(q);$('play-title').textContent=q.title;$('prompt').textContent=q.prompt;
 fillLessonCard(q);
 $('route-focus').hidden=!q.routeFocus;
 $('route-focus').textContent=q.routeFocus?'이번 모험 자음 · '+q.routeFocus.join(' '):'';
 $('hint-audio').hidden=!q.hint||Boolean(q.check&&!state.early.tries[attemptKey(q)]);
 $('hint-audio').textContent=q.hint?.startsWith('quiz:text:')?'문장 읽어주기':'낱말 읽어주기';
 setFeedbackLine('feedback','');$('continue').hidden=true;$('continue').textContent='다음 놀이 →';
 $('choices').classList.toggle('dot-choices',Boolean(q.dots));
 $('choices').replaceChildren(...q.opts.map(value=>{const b=document.createElement('button');b.type='button';
  if(q.dots){
   const n=['한 번','두 번','세 번','네 번'].indexOf(value)+1;
   b.setAttribute('aria-label',value);
   const dots=document.createElement('span');dots.className='answer-dots';dots.setAttribute('aria-hidden','true');
   for(let i=0;i<n;i++)dots.append(document.createElement('i'));
   b.append(dots);
  }else if(q.visual?.[value]){b.className='picture-choice';b.setAttribute('aria-label',value);b.textContent=q.visual[value];}
  else b.textContent=value;
  b.onclick=()=>choose(b,value);return b;}));
 mainListenControls();garden();
}
function nextStory(){
 if(state.early.version>0){
  const rev=state.early.version,id=mainPack(),rows=routeItems(id,'main',rev),desc=rows[state.early.position];
  if(desc){showMission(routeQuestion(desc,routes.get(id,rev),state.early.position));return;}
 }
 if(state.at<8){showMission(storyIntro(state.at));return;}
 if(state.word<5){showMission(wordMission(seededShuffle(HangulCourse.open,'gift')[state.word],state.word));return;}
 const lesson=HangulCourse.linear(state.course);
 if(!lesson){openDiary(false);return;}
 showMission(storyLesson(lesson[0],lesson[1]));
}

function nextPractice(){
 showMission(practiceMission());
 // Entry and Next are user taps, so mobile autoplay restrictions are respected.
 playQuestion();
}
function adopt(latest){
 if(latest.epoch!==state.epoch)resetWordQuiz();
 const storyChanged=latest.epoch!==state.epoch||latest.at!==state.at||latest.word!==state.word||latest.course!==state.course||latest.early.position!==state.early.position;
 state=latest;
 if(state.at>=8&&(!state.species||!state.growth))change(ensureHatched);
 storageNote();soundButton();garden();
 if(state.muted){audioRequest++;stopSound();}
 if(storyChanged&&mode==='story'&&tab==='play')nextStory();
 if(tab==='dex')renderDex();
 if(tab==='word-book')renderWords();
 if(tab==='diary')renderDiary();
 if(tab==='word-quiz'){if(!wordRound)nextWordQuiz();else wordQuizSoundButton();}
}
window.addEventListener('storage',event=>{
 if(event.key===KEY){
  if(event.newValue===null){adopt(fresh());return;}
  adopt(current());
 }
});

function choose(btn,value){
 if(done){sayChoice(value);return;}
 const latest=current();
 if(stamp.epoch!==latest.epoch || (mode==='story' && (stamp.at!==latest.at || stamp.word!==latest.word||stamp.course!==latest.course||stamp.early!==latest.early.position))||
    (mode==='trail'&&(stamp.trail!==latest.early.trail?.position||stamp.cycle!==latest.early.trail?.cycle))){
  adopt(latest);
  if(mode==='practice')nextPractice();else if(mode==='chapter')showChapter();else if(mode==='trail')showTrail();else if(mode==='review')stageMenu();else nextStory();
  return;
 }
 // Answer taps take priority over question narration and invalidate any pending audio callbacks.
 audioRequest++;stopSound();
 const right=quiz.seq?quiz.seq[assembled.length]:quiz.answer;
 const key=quiz.check?attemptKey(quiz):null;
 if(key&&!state.early.tries[key]){
  if(!change(s=>{s.early.tries[key]??=value===right?'alone':'retry';}))return;
 }
 if(value!==right){
  if(quiz.check)$('hint-audio').hidden=false;
  if(quiz.mark)mark(quiz.mark,1);
  const firstMiss=!$('choices').querySelector('.try-again');
  btn.classList.add('try-again');
  if(!fillAnswerSlot(value,false))showPetWork(value,{correct:false});
  react('retry',assembled.length&&quiz.narration!=='lesson:sentence-build'?assembled.join(' · ')+' · …  ':'',firstMiss,[],value);
  return;
 }
 if(quiz.seq){
  assembled.push(value);
  if(assembled.length<quiz.seq.length){showPetWork(value);setFeedbackLine('feedback',quiz.narration==='lesson:sentence-build'?'':assembled.join(' · ')+' · …');sayChoice(value);return;}
 }
 const score=$('choices').querySelector('.try-again')?1:2;
 let advanced=false,hatchNow=false;
 const ok=change(s=>{
  if(mode==='story'&&(s.at!==stamp.at||s.word!==stamp.word||s.course!==stamp.course||s.early.position!==stamp.early))return;
  if(quiz.mark)s.marks[quiz.mark]=Math.max(s.marks[quiz.mark]||0,score);
  if(quiz.learn)s.vocab[quiz.learn]=true;
  if(quiz.gift)s.vocab[quiz.word]=true;
  if(quiz.route){hatchNow=updateEarlyAnswer(s,quiz,key?s.early.tries[key]:null);advanced=true;return;}
  const wasHatched=s.at>=8;
  if(wasHatched){
   if(quiz.gift)earnGrowth(s,'gift:'+quiz.word);
   else if(mode==='story'&&HangulCourse.linear(s.course))earnGrowth(s,lessonGrowth(HangulCourse.linear(s.course)[0],quiz));
   else if(mode==='chapter'&&chapter.advanced)earnGrowth(s,lessonGrowth(chapter.kind,quiz));
   else if(mode==='practice'&&quiz.mark)earnGrowth(s,'letters:'+quiz.mark);
  }
  if(mode==='story'){if(s.at<8)s.at++;else if(s.word<5){s.word++;s.fed++;}else s.course=routes.nextCourse(s.course,s.early.version);}
  if(!wasHatched&&mode==='story'&&s.at===8)finishHatching(s);
  advanced=true;
 });
 if(!ok||!advanced){if(mode==='story')nextStory();return;}
 done=true;btn.classList.add('correct');fillAnswerSlot(value,true);
 const hatch=hatchNow||!quiz.route&&mode==='story'&&stamp.at===7||mode==='chapter'&&chapter.kind==='combine'&&chapter.index===chapter.end-1;
 if(hatch&&mode==='chapter')chapter.hatched=true;
 garden();showPetWork(value,{complete:true});
 const reward=(kind,prefix='',tail=[])=>react(kind,prefix,true,tail,value);
 if(hatch&&mode==='story'){
  paintQuizStep(quiz,true);
  reward('hatch');
 }else if(hatch){
  paintQuizStep(quiz);
  reward('joined');
 }else if(quiz.letterCards)reward('heard2');
 else if(mode==='practice')reward('found');
 else if(quiz.gift)reward('gift',quiz.word+' 완성! ');
 else if(quiz.narration==='listen-only:vowel')reward('found','',['library:'+quiz.word]);
 else if(quiz.hint?.startsWith('quiz:text:'))react('found','',true,[quiz.hint]);
 else if(quiz.word&&!quiz.word.includes(' '))reward('joined',quiz.word+' 완성! ');
 else reward(quiz.dots?'heard':'found');
 if(quiz.check){
  const blind=state.early.tries[key]==='alone';
  setFeedbackLine('feedback',blind?'혼자 읽었네!':'다시 읽고 찾았네!',true);
  $('hint-audio').hidden=false;
 }
 if(mode==='review'||mode==='trail'&&!state.early.open||mode==='chapter'&&chapter.index+1>=chapter.end)$('continue').textContent=mode==='trail'&&quiz.routeRev===4?'그림책 열기 →':'단계 고르기 →';
 $('continue').hidden=false;const naming=hatch&&mode==='story'&&offerChildName();
 if(!naming)$('continue').focus();
 const solvedMission=quiz;
 queueAutoNext($('continue'),()=>tab==='play'&&done&&quiz===solvedMission);
}
function stageMenu(){
 audioRequest++;stopSound();openTab('stages');$('stages-title').focus();
}
$('continue').onclick=()=>{
 if($('continue').hidden||!done)return;
 cancelAutoNext();
 if(mode==='practice')nextPractice();
 else if(mode==='review'){stageMenu();return;}
 else if(mode==='trail'){if(!state.early.open){if(quiz.routeRev===4){openDiary(false,quiz.route);narrateBook();$('diary-title').focus();}else stageMenu();return;}showTrail();playQuestion();}
 else if(mode==='chapter'){
  if(++chapter.index>=chapter.end){stageMenu();return;}
  showChapter();playQuestion();
 }else{nextStory();if(tab==='diary'){narrateBook();$('diary-title').focus();}else playQuestion();}
 $('choices').querySelector('button')?.focus();
};
let greetedThisVisit=false;
function playQuestion(fromButton=false,fromHome=false){
 if(tab!=='play'||!quiz||(done&&!fromButton))return;
 if(state.muted&&(!fromButton||!unmuteReading()))return;
 const q=quiz,narration=q.narration,visual=mainVisual;
 const narrationKey=Object.hasOwn(characterAudio,narration)||audioClip(narration)?narration:q.prompt;
 const countAsk=q.dots&&globalThis.HanalStageOneQwen?.['quiz:count:ask'];
 if(!q.dots)countIntroQuestion=null;
 else if(countIntroQuestion===null)countIntroQuestion=q;
 const fullPrompt=!countAsk||countIntroQuestion===q;
 const speech=[...(fullPrompt?[narrationKey]:[]),...(countAsk?['quiz:count:ask']:[]),...(q.tail||[])];
 if(fromHome&&!greetedThisVisit){
  greetedThisVisit=true;
  speech.unshift('emotion:hello');
 }
 const [first,...rest]=speech;
 if(!speak(first,true,rest,{
  complete:()=>{if(tab!=='play'||quiz!==q||mainVisual!==visual||done)return;mainHeard=true;mainListenControls();},
  failed:()=>{if(tab==='play'&&quiz===q&&canUseVisualMain())setFeedbackLine('feedback','소리가 안 나면 글자로 풀어 봐요.');}
 }))return;
 startedAudio=true;mainListenControls();
}
$('listen').onclick=()=>playQuestion(true);
$('listen-visual').onclick=visualMainQuestion;
$('hint-audio').onclick=()=>{if(quiz.hint)speak(quiz.hint);};
function resumeStory(fromHome=false){
 if(state.early.open)change(s=>{s.early.open=false;});
 const refresh=mode!=='story'||tab!=='play';
 mode='story';chapter=null;openTab('play');if(refresh)nextStory();
 if(tab==='diary')narrateBook();else playQuestion(false,fromHome);
}
$('play-tab').onclick=()=>resumeStory();
$('resume-story').onclick=()=>resumeStory();
$('stage-tab').onclick=stageMenu;
$('trail-resume').onclick=()=>startTrail(true);
$('trail-review').onclick=startReview;
for(const [key,meta] of Object.entries(HangulCourse.specs)){
 const button=document.createElement('button');button.type='button';button.dataset.chapter=key;
 const rank=document.createElement('span');rank.textContent=key==='diary'?'10':String(HangulCourse.order.indexOf(key)+5).padStart(2,'0');
 const name=document.createElement('strong');name.textContent=meta.icon+' '+meta.title;
 const detail=document.createElement('small');detail.textContent=meta.sub;
 button.append(rank,name,detail);$('advanced-stage-grid').append(button);
}
for(const b of $('stages').querySelectorAll('[data-chapter]'))b.onclick=()=>startChapter(b.dataset.chapter);
$('dex-tab').onclick=()=>{audioRequest++;stopSound();$('letter-info').textContent='';openTab('dex');};
for(const k of ['consonants','vowels','stage-sounds'])$(k).onclick=()=>{audioRequest++;stopSound();set=k;$('letter-info').textContent='';renderDex();};
$('practice').onclick=()=>{mode='practice';chapter=null;openTab('play');nextPractice();$('play-title').setAttribute('tabindex','-1');$('play-title').focus();};
function resetForest(){resetWordQuiz();const history=[...state.early.history],previous=state.early.main;state=fresh(Date.now()+'-'+Math.random().toString(36).slice(2));state.early.history=history.length?history:(previous?[previous]:[]);assignMain(state);mode='story';chapter=null;audioRequest++;stopSound();write();soundButton();openTab('play');nextStory();}
const forestResetDialog=$('world-reset-confirm');
$('reset').onclick=()=>{
 if(typeof forestResetDialog.showModal==='function'){
  forestResetDialog.returnValue='keep';forestResetDialog.showModal();
 }else if(confirm('한알의 놀이 기록을 지우고 처음부터 할까요?'))resetForest();
};
forestResetDialog.addEventListener('close',()=>{if(forestResetDialog.returnValue==='reset')resetForest();});

const labelsByLevel={open:'받침 없음',simple:'기본 받침',hard:'어려운 받침',vowel:'복잡한 모음'};
const allWords=HangulCourse.library();
const routeWordSet=new Set(Object.values(routes.newPacks).flatMap(p=>[...p.train,...p.check]));
const dexWords=new Map(allWords.map(row=>[row.word,row]));
for(const word of routeWordSet){
 const meta=routes.extra[word];
 if(!meta)continue;
 const stock=dexWords.get(word);
 dexWords.set(word,{word,icon:meta.icon,category:meta.category,level:stock?.level||'open'});
}
const wordBookWords=[...dexWords.values()];
const libraryVoice=word=>['library:'+word,'trail:word:'+word].find(audioClip);
for(const name of [...new Set(wordBookWords.map(x=>x.category))])$('word-category').add(new Option(name,name));

function renderWords(){
 const c=$('word-category').value,l=$('word-level').value,q=$('word-search').value.trim();
 const seen=$('word-learned').checked;
 const records=wordBookWords.filter(w=>(!c||w.category===c)&&(!l||w.level===l)&&(!q||w.word.includes(q))&&(!seen||state.vocab[w.word]));
 $('word-count').textContent='전체 '+wordBookWords.length+'개 · 지금 '+records.length+'개. 카드를 누르면 소리가 나요.';
 const cards=records.map(w=>{
  const button=document.createElement('button');button.type='button';button.className=state.vocab[w.word]?'seen':'';
  const icon=document.createElement('span');icon.textContent=w.icon;icon.setAttribute('aria-hidden','true');
  const name=document.createElement('strong');name.textContent=w.word;
  const lv=document.createElement('small');lv.textContent=labelsByLevel[w.level]||w.category;
  button.append(icon,name,lv);
  button.onclick=()=>{change(s=>{s.vocab[w.word]=true;});button.classList.add('seen');$('word-picked').textContent=w.icon+' '+w.word;const voice=libraryVoice(w.word);if(voice)speak(voice);};
  return button;
 });
 $('word-grid').replaceChildren(...cards);
 if(!cards.length){const p=document.createElement('p');p.textContent='찾은 단어가 없어요.';$('word-grid').append(p);}
}
$('words-tab').onclick=()=>{audioRequest++;stopSound();$('word-picked').textContent='';openTab('word-book');$('word-book-title').focus();};
for(const field of ['word-category','word-level','word-search','word-learned'])$(field).addEventListener('input',renderWords);

let wordDeck=[],wordRound=null,wordPass=0,wordNumber=0;
const wordPicture=entry=>entry.icon.replace(/[\uFE0E\uFE0F]/g,'');
const quizLevels=['open','simple','hard','vowel'];
function resetWordQuiz(){
 wordDeck=[];wordRound=null;wordPass=0;wordNumber=0;
}
function newWordDeck(previous){
 // Place each shuffled level across the whole pass so bigger groups cannot crowd out smaller ones.
 const groups=quizLevels.map(level=>shuffled(allWords.filter(word=>word.level===level)));
 const ordered=groups.flatMap(group=>group.map((word,i)=>({word,rank:(i+Math.random())/group.length}))).sort((a,b)=>a.rank-b.rank).map(item=>item.word);
 if(ordered.length>1&&ordered[0]===previous)[ordered[0],ordered[1]]=[ordered[1],ordered[0]];
 return ordered;
}
function canUseVisualWord(){return wordRound&&!wordRound.reading&&!wordRound.heard&&!wordRound.solved;}
function wordQuizSoundButton(){
 $('word-quiz-listen').textContent=state.muted?'소리 켜고 듣기':canUseVisualWord()?'들어 보기':'다시 듣기';
 $('word-quiz-visual').hidden=!canUseVisualWord();
}
function playWordQuiz(fromButton=false){
 if(!wordRound||tab!=='word-quiz'||state.muted&&(!fromButton||!unmuteReading()))return;
 const current=wordRound;
 speak('library:'+current.entry.word,false,[],{
  complete:()=>{if(tab==='word-quiz'&&wordRound===current){current.heard=true;wordQuizSoundButton();}},
  failed:()=>{if(tab==='word-quiz'&&wordRound===current&&canUseVisualWord())setFeedbackLine('word-quiz-feedback','소리가 안 나면 그림으로 풀어 봐요.');}
 });
}
function visualWordQuestion(){
 if(!canUseVisualWord())return;
 audioRequest++;stopSound();wordRound.reading=true;wordRound.options=wordOptions(wordRound.entry,true);
 renderWordQuiz();$('word-quiz-title').focus({preventScroll:true});
}
function setFeedbackLine(id,line,voice=false){
 const out=$(id);out.textContent=line;out.toggleAttribute('data-voice',voice);
}
function renderWordQuizPrompt(){
 const speaker=petView().species?subject(petName(petView().species)):'한알이';
 $('word-quiz-prompt').textContent=speaker+(wordRound.reading?' 보여 준 낱말과 어울리는 그림을 골라 줄래?':' 부른 낱말 카드를 찾아 줄래?');
}
function renderWordQuiz(){
 const {entry,reading,options,solved,selected,feedback}=wordRound;
 $('word-quiz-count').textContent=wordPass+'바퀴 · '+wordNumber+' / '+allWords.length;
 $('word-quiz-title').textContent=reading?'단어를 보고 그림을 골라요':'소리를 듣고 단어를 골라요';
 renderWordQuizPrompt();
 $('word-quiz-target').textContent=reading?entry.word:'🎧 무슨 단어일까?';
 setFeedbackLine('word-quiz-feedback',feedback,Boolean(feedback&&selected));
 $('word-quiz-next').hidden=!solved;
 $('word-quiz-choices').replaceChildren(...options.map(option=>{
  const button=document.createElement('button');button.type='button';
  button.textContent=reading?option.icon:option.word;
  button.setAttribute('aria-label',option.word);
  if(reading)button.classList.add('picture-choice');
  if(solved&&option===entry)button.classList.add('correct');
  else if(selected===option)button.classList.add('try-again');
  button.onclick=()=>selectWordQuiz(option);
  return button;
 }));
 wordQuizSoundButton();
}
function nextWordQuiz(){
 cancelAutoNext();
 const previous=wordRound?.entry;
 if(!wordDeck.length){wordDeck=newWordDeck(previous);wordPass++;wordNumber=0;}
 const entry=wordDeck.shift();
 if(!entry)return;
 wordNumber++;
 // An odd-sized pass flips the mode on every word in the next pass.
 const reading=(wordNumber+(wordPass-1)*allWords.length)%2===1;
 wordRound={entry,reading,options:wordOptions(entry,reading),heard:false,solved:false,selected:null,feedback:''};
 renderWordQuiz();
}
function wordOptions(entry,reading){
 const sameLevel=shuffled(allWords.filter(item=>item.level===entry.level&&item!==entry));
 const fallback=shuffled(allWords.filter(item=>item.level!==entry.level));
 const seenPictures=new Set([wordPicture(entry)]),others=[];
 for(const item of [...sameLevel,...fallback]){
  if(reading&&seenPictures.has(wordPicture(item)))continue;
  seenPictures.add(wordPicture(item));others.push(item);
  if(others.length===2)break;
 }
 return shuffled([entry,...others]);
}

function selectWordQuiz(option){
 if(!wordRound)return;
 if(wordRound.solved){sayChoice(option.word);return;}
 audioRequest++;stopSound();
 const firstTry=!wordRound.selected;
 wordRound.selected=option;
 const right=option===wordRound.entry;
 if(right&&state.at>=8){
  if(!change(s=>earnGrowth(s,'words:'+option.word)))return;
  garden();
 }
 wordRound.solved=right;
 const replies=['found','found2','found3','found4'];
 const response=right?'feedback:'+replies[(wordNumber-1)%replies.length]:'feedback:retry';
 wordRound.feedback=reactionLines[response]+(right?' '+wordRound.entry.icon+' '+wordRound.entry.word:'');
 renderWordQuiz();
 if(right)$('word-quiz-next').focus();
 else $('word-quiz-choices').querySelector('.try-again').focus();
 sayChoice(option.word,right||firstTry?[response]:[]);
 if(right){const solvedRound=wordRound;queueAutoNext($('word-quiz-next'),()=>tab==='word-quiz'&&wordRound===solvedRound&&solvedRound.solved);}
}
function openWordQuiz(){
 audioRequest++;stopSound();openTab('word-quiz');
 if(!wordRound)nextWordQuiz();else renderWordQuiz();
 $('word-quiz-title').focus();
 playWordQuiz();
}
$('word-quiz-start').onclick=openWordQuiz;
$('word-quiz-next').onclick=()=>{if(!wordRound?.solved)return;nextWordQuiz();$('word-quiz-title').focus();playWordQuiz();};
$('word-quiz-back').onclick=()=>$('words-tab').click();
$('word-quiz-listen').onclick=()=>playWordQuiz(true);
$('word-quiz-visual').onclick=visualWordQuestion;
let bookPage={place:null,action:null,saved:false,pet:null};
const bookActionLabels={
 meadow:['나비 보기','개미 따라가기','뿌리 찾기','거미 보기','나비 따라가기'],
 wetlands:['오리 헤엄치기','하마 구경','사자 만나기','따오기 보기','따오기 지나기'],
 family:['우유 마시기','피아노 치기','뽀뽀하기','아기 재우기','우유 따르기'],
 market:['포도 씻기','고구마 굽기','바나나 까기','채소 썰기','과일 담기'],
 craft:['지도 펴기','모자 쓰기','나비 오리기','가위 내려놓기','이름 쓰기'],
 forest:['깡충 뛰기','코 들기','토끼 만나기','귀 쫑긋하기','꼬리 보기'],
 coast:['모래 밟기','물 뿜기','바다 보기','소라 줍기','고래 헤엄치기'],
 travel:['기차 보기','버스 구경','카누 타기','마차 끌기','기차역 가기'],
 kitchen:['카레 젓기','오이 씻기','치즈 올리기','피자 굽기','치즈 맛보기'],
 basket:['우유 담기','파스타 먹기','바나나 넣기','모자 챙기기','소풍 가기'],
 shore:['물에서 놀기','조개 찾기','모래 살펴보기','파도 보기','소라 모으기'],
 room:['손 씻기','머리 빗기','의자에 앉기','종이 자르기','모자 벗기']
};
function getPlace(id){
 const route=typeof id==='string'&&id.startsWith('story-')?routes.newPacks[id.slice(6)]:null;
 if(route)return {label:route.title,icon:route.icon,deco:route.icon+' ✨',question:'배운 낱말이 들어간 이야기를 골라 줄래?',actions:route.lines.map((x,i)=>[bookActionLabels[route.id]?.[i]||x.text,x.icon,x.text,''])};
 return Object.hasOwn(bookData,id)?bookData[id]:null;
}
function currentBookAction(place,index){
 return place&&Number.isInteger(index)?place.actions[index]||null:null;
}
function storyText(place,action){if(bookPage.saved&&bookPage.recorded)return bookPage.recorded;if(bookPage.place?.startsWith('story-'))return action[2];const pet=bookPage.saved?bookPage.pet:currentBookPet();return subject(pet?.name||'한알')+' '+place.label+'에서 '+action[2];}
function refreshBookCaption(){
 const place=getPlace(bookPage.place),action=currentBookAction(place,bookPage.action);
 $('book-caption').textContent=action?storyText(place,action):'';
}

function paintBookPet(){
 const canvas=$('book-pet'),c=canvas.getContext('2d');
 c.clearRect(0,0,canvas.width,canvas.height);
 const now=petView(),view=bookPage.saved?bookPage.pet||{species:null,stage:0}:now,stage=view.species?view.stage:state.at>=5?1:0;
 const sea=view.species?seaKinds.includes(view.species):now.sea;
 const art=globalThis.HanalWatercolor;
 if(!art?.paint(c,view.species,stage,sea)&&art?.broken){
  c.font='126px system-ui,sans-serif';c.textAlign='center';c.fillText(pets[view.species]?.icon||'🥚',144,164);
 }
}
// Keep book voices separate from quiz words even when the written line is the same.
const bookVoice=(key,fallback)=>audioClip('bookvoice:'+key)?'bookvoice:'+key:fallback;
function linkedBookLine(place,index,text){
 const exact=place.actions[index]?.[2]===text;
 return exact?bookVoice('route:'+bookPage.place.slice(6)+':'+index,'quiz:text:'+text):'quiz:text:'+text;
}
function narrateBook(allChoices=false){
 const place=getPlace(bookPage.place),action=currentBookAction(place,bookPage.action);
 const note=$('book-audio-note');
 note.textContent='';
 if(state.muted||document.visibilityState==='hidden')return;
 const read=(key,rest=[],fallback='소리가 안 나면 다시 듣기를 눌러 주세요.')=>
  speak(key,false,rest,{failed:()=>{note.textContent=fallback;}});
 if(bookPage.place?.startsWith('story-')){
  if(action)read(linkedBookLine(place,bookPage.action,storyText(place,action)));
  else if(allChoices===true){
   const start=(bookPage.spread||0)*routeSpreadSize;
   const keys=place.actions.slice(start,start+routeSpreadSize).map((line,i)=>linkedBookLine(place,start+i,line[2]));
   if(keys.length)read(keys[0],keys.slice(1));
  }else if(audioClip('bookvoice:linked-where'))read('bookvoice:linked-where');
 }else if(action){
  const pet=bookPage.saved?bookPage.pet:currentBookPet();
  const text=storyText(place,action),known='한알이 '+place.label+'에서 '+action[2];
  const baked=bookVoice('read:'+bookPage.place+':'+bookPage.action,'book:read:'+bookPage.place+':'+bookPage.action);
  if(text!==known||(pet&&pet.name!=='한알')){
   // A custom name may use a local Korean system voice. Keep the recorded
   // adult narration available instead of staying silent if that voice is absent.
   speak(text,false,[],{failed:()=>{
    if(!audioClip(baked)){note.textContent='이름을 넣은 문장은 기기의 한국어 음성이 있으면 들을 수 있어요.';return;}
    read(baked);
    note.textContent='기기에 한국어 음성이 없으면 녹음된 이야기의 이름으로 읽어요.';
   }});
  }else read(baked);
 }else if(place)read(bookVoice('action:'+bookPage.place,'book:action:'+bookPage.place));
 else read(bookVoice('where','book:where'));
}
function bookChoice(icon,label,click){
 const button=document.createElement('button'),img=document.createElement('span'),text=document.createElement('strong');
 button.type='button';button.className='book-choice';img.textContent=icon;img.setAttribute('aria-hidden','true');
 text.textContent=label;button.append(img,text);button.onclick=click;return button;
}
const bookEnvironments={meadow:'garden',wetlands:'wetlands',family:'cottage',market:'market',craft:'cottage',forest:'forest',coast:'sea',travel:'rail',kitchen:'kitchen',basket:'garden',shore:'sea',room:'cottage'};
const routeSpreadSize=3;
const storyShelf=$('book-shelf');
function goBookFocus(action){
 (action?$('book-caption'):$('book-prompt')).focus({preventScroll:true});
}
function renderBook(animate=false){
 const place=getPlace(bookPage.place),action=currentBookAction(place,bookPage.action),linked=bookPage.place?.startsWith('story-');
 const scene=$('book-scene');
 scene.dataset.place=linked?(bookEnvironments[bookPage.place.slice(6)]||'forest'):bookPage.place||'forest';
 scene.dataset.step=action?'finished':place?'action':'place';
 scene.dataset.move=action?.[3]||(linked?'look':'');
 scene.classList.remove('acting');
 if(animate&&action){void scene.offsetWidth;scene.classList.add('acting');}
 $('book-back').classList.toggle('book-back-step',Boolean(place));
 $('book-back').setAttribute('aria-label',place?'이전 장면':(state.habitat==='sea'?'한알의 바닷속으로':'한알의 숲으로'));
 $('book-prop').textContent=action?.[1]||'';
 $('book-prop').hidden=!action;
 refreshBookCaption();
 $('book-caption').hidden=!action;
 $('book-audio-note').textContent='';
 $('book-prompt').hidden=!!action;
 $('book-prompt').textContent=place?(linked?'뭘 해 볼까?':place.question):'우리 어디로 갈까?';
 const start=linked?(bookPage.spread||0)*routeSpreadSize:0;
 const lesson=bookPage.lesson&&getPlace('story-'+bookPage.lesson);
 const destinations=Object.entries(bookData);
 const picks=lesson?[[`story-${bookPage.lesson}`,lesson],...destinations.filter(([id])=>id!==(bookEnvironments[bookPage.lesson]||'forest')).slice(0,3)]:destinations;
 const chooseAction=([label,icon],index)=>bookChoice(icon,label,()=>{
   bookPage.action=index+start;renderBook(true);narrateBook();goBookFocus(true);
 });
 const cards=action?[]:place?
  place.actions.slice(start,linked?start+routeSpreadSize:undefined).map(chooseAction):
  picks.map(([id,opt])=>bookChoice(opt.icon,opt.label,()=>{
   bookPage={place:id,action:null,saved:false,lesson:bookPage.lesson};renderBook();narrateBook();goBookFocus(false);
  }));
 $('book-options').replaceChildren(...cards);
 $('book-options').hidden=!!action;
 $('book-options').dataset.layout=linked?'learned-actions':place?'actions':'places';
 const spreads=linked?Math.ceil(place.actions.length/routeSpreadSize):0;
 $('book-turns').hidden=!linked||!!action||spreads<2;
 $('book-page-count').textContent=linked?String((bookPage.spread||0)+1)+' / '+spreads:'';
 $('book-prev').disabled=!bookPage.spread;
 $('book-next').disabled=!linked||(bookPage.spread||0)+1>=spreads;
 $('diary-save').hidden=!action||bookPage.saved;
 $('book-new').hidden=!bookPage.saved;
 paintBookPet();
}
function renderDiary(){
 const rows=state.diary.map(entry=>{
  const li=document.createElement('li'),date=document.createElement('time');
  date.dateTime=new Date(entry.date).toISOString();date.textContent=new Date(entry.date).toLocaleDateString('ko-KR');
  const place=getPlace(entry.place),action=currentBookAction(place,entry.action);
  if(action){
   const button=bookChoice(place.icon+' '+action[1],entry.text,()=>{
    bookPage={place:entry.place,action:entry.action,saved:true,recorded:entry.text,pet:cleanBookPet(entry.pet)};$('diary-status').textContent='';
    storyShelf.close();renderBook(true);narrateBook();goBookFocus(true);
   });
   li.append(button,date);
  }else{
   li.className='book-legacy';
   const sentence=document.createElement('span');sentence.textContent=entry.text;li.append(sentence,date);
  }
  return li;
 });
 if(!rows.length){const li=document.createElement('li');li.className='book-empty';li.textContent='아직 이야기가 없어요.';rows.push(li);}
 $('diary-entries').replaceChildren(...rows);
}
function openDiary(narrate,trailPack=null,free=false){
 audioRequest++;stopSound();mode='story';chapter=null;
 const linked=free?null:trailPack||(!narrate&&state.early.version>=3&&state.course>=HangulCourse.total?mainPack():null);
 bookPage={place:null,action:null,saved:false,lesson:linked};
 openTab('diary');$('diary-status').textContent='';renderBook();renderDiary();
 if(narrate){$('diary-title').focus({preventScroll:true});narrateBook();}
}
$('diary-audio').onclick=()=>narrateBook(true);
function stopBookOnExit(){if(tab==='diary'){audioRequest++;stopSound();}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')stopBookOnExit();});
window.addEventListener('pagehide',stopBookOnExit);
$('book-back').onclick=()=>{
 $('diary-status').textContent='';
 const linked=bookPage.place?.startsWith('story-');
 if(!bookPage.place){showChildHome();return;}
 if(bookPage.saved&&!linked){openDiary(true,bookPage.lesson,!bookPage.lesson);goBookFocus(false);return;}
 if(bookPage.action!==null){bookPage.action=null;bookPage.saved=false;bookPage.pet=null;}else bookPage.place=null;
 renderBook();narrateBook();goBookFocus(false);
};
function turnBook(direction){
 bookPage.spread=(bookPage.spread||0)+direction;
 renderBook();narrateBook(true);
 (direction>0?$('book-prev'):$('book-next')).focus({preventScroll:true});
}
$('book-prev').onclick=()=>turnBook(-1);
$('book-next').onclick=()=>turnBook(1);
$('book-new').onclick=()=>{openDiary(true,bookPage.lesson||(bookPage.place?.startsWith('story-')?bookPage.place.slice(6):null),!bookPage.lesson&&!bookPage.place?.startsWith('story-'));goBookFocus(false);};
$('book-shelf-open').onclick=()=>{
 audioRequest++;stopSound();renderDiary();storyShelf.showModal();$('book-shelf-title').focus({preventScroll:true});
};
storyShelf.addEventListener('click',e=>{
 if(e.target!==storyShelf)return;
 const b=storyShelf.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)storyShelf.close();
});
$('diary-save').onclick=()=>{
 const place=getPlace(bookPage.place),action=currentBookAction(place,bookPage.action);
 if(!action||bookPage.saved)return;
 const text=storyText(place,action),pet=currentBookPet();
 if(!change(s=>{
  s.diary=[{date:Date.now(),text,place:bookPage.place,action:bookPage.action,pet},...s.diary].slice(0,30);
  earnGrowth(s,'diary:first');
 }))return;
 bookPage.saved=true;bookPage.pet=pet;garden();renderBook();renderDiary();
 $('diary-status').textContent=canSave?'우리 이야기를 그림책에 붙였어!':'이 브라우저에서는 지금 창에서만 볼 수 있어요.';
 speak(bookVoice('saved','book:saved'));$('book-new').focus();
};
if(state.at>=8&&(!state.species||!state.growth))change(ensureHatched);
window.addEventListener('hanal-pet-art-ready',garden);
soundButton();storageNote();
if(assignMain(state))write();
if(state.early.open&&state.early.trail){
 mode='trail';openTab('play');showTrail();
}else nextStory();

const drawer=$('world-drawer');
$('drawer-pet').append(document.querySelector('.pet-caption'),$('pet-growth'),document.querySelector('.pet-controls'),$('pet-name-form'),$('pet-name-status'));
$('drawer-footer').append(document.querySelector('main footer'));
const childHome=$('child-home');
function enterHanal(){
 if(!document.body.hasAttribute('data-entry'))return;
 document.body.removeAttribute('data-entry');
 window.HanalBgm?.start();
 $('child-home-title').focus({preventScroll:true});
}
$('child-start').addEventListener('click',enterHanal);
childHome.addEventListener('cancel',e=>{if(document.body.hasAttribute('data-entry'))e.preventDefault();});
if(new URLSearchParams(location.search).get('home')==='1')enterHanal();

function showChildHome(){
 if(childHome.open)return;
 audioRequest++;stopSound();
 childHome.showModal();$('child-home-title').focus({preventScroll:true});
}
const settingsReturn=$('settings-return');
const settingsLearning=drawer.querySelector('.adult-learning');
const settingsDestinations=new Set(['play-tab','stage-tab','dex-tab','words-tab']);
$('world-menu').addEventListener('click',()=>{settingsReturn.hidden=true;showChildHome();});
settingsReturn.addEventListener('click',()=>{
 settingsReturn.hidden=true;
 showChildHome();
 settingsLearning.open=true;
 if(!drawer.open)drawer.showModal();
 settingsLearning.querySelector('summary').focus({preventScroll:true});
});
$('child-play').addEventListener('click',()=>{
 settingsReturn.hidden=true;
 childHome.close();
 if(tab==='play'){playQuestion(false,true);return;}
 if(state.course>=HangulCourse.total&&state.at>=8){startTrail(Boolean(state.early.open&&state.early.trail),true);return;}
 resumeStory(true);
});
$('child-book').addEventListener('click',()=>{settingsReturn.hidden=true;childHome.close();openDiary(true,null,true);});
// Keep the forest home behind settings. Close both layers only when entering a different activity.
$('child-grown').addEventListener('click',()=>{drawer.showModal();$('world-drawer-title').focus({preventScroll:true});});
drawer.querySelector('nav').addEventListener('click',e=>{
 const target=e.target.closest('button');
 if(!target)return;
 settingsReturn.hidden=!settingsDestinations.has(target.id);
 drawer.close();
 if(childHome.open)childHome.close();
},true);
drawer.addEventListener('close',()=>{$('pet-name-form').hidden=true;});
drawer.addEventListener('click',e=>{if(e.target===drawer){const b=drawer.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)drawer.close();}});
// Render the forest immediately on entry, then make it the active dialog
// after the saved lesson is hydrated behind it. The cover button starts audio.
if(childHome.open)childHome.close();
showChildHome();
