'use strict';
(function(root){
 const openFallback={
  바나나:'🍌',나비:'🦋',나무:'🌳',바다:'🌊',고구마:'🍠',모자:'🧢',토끼:'🐰',오이:'🥒',우유:'🥛',두부:'◻️',포도:'🍇',여우:'🦊'
 };
 const icons={...openFallback,달:'🌙',밤:'🌰',문:'🚪',콩:'🫘',밥:'🍚',공:'⚽',옷:'👕',꽃:'🌸',밖:'🏡',닭:'🐔',앉다:'🪑',없다:'🫙',새:'🐦',네모:'🟦',과자:'🍪',귀:'👂',의자:'🪑',왜:'❓',외투:'🧥',우산:'☂️',빗방울:'🌧️'};
 const library=()=>root.HangulLibrary||Object.entries(openFallback).map(([word,icon])=>({word,icon,category:'낱말',level:'open'}));
 const symbol=w=>library().find(x=>x.word===w)?.icon||icons[w]||'⭐';
 const texts={
  read:'글자를 보고, 내가 받을 선물 그림을 골라 줄래?',
  simple:'글자 아래에 받침 하나를 붙여서, 내가 찾는 낱말을 만들어 줄래?',
  hard1:'글자 맨 아래를 잘 봐. 내가 말한 낱말은 어느 카드일까?',
  hard2:'받침 두 개가 나란히 들어 있어. 내가 말한 낱말을 찾아 줄래?',
  vowel:'모음 조각을 눌러서 내가 찾는 낱말을 만들어 줄래?',
  sentenceRead:'쪽지를 읽어 봐. 무슨 뜻인지 맞는 그림을 골라 줄래?',
  sentenceBuild:'단어 카드를 순서대로 눌러서 내 쪽지를 만들어 줄래?',
  story:'두 문장을 잘 읽고, 먼저 일어난 장면부터 골라 줄래?',
  diary:'오늘 무엇을 했는지, 네가 고른 단어로 일기를 만들어 줄래?'
 };
 const specs={
  read:{n:5,title:'선물 가게',sub:'글자만 보고 그림 찾아요',icon:'🎁'},
  simple:{n:6,title:'한알의 방',sub:'기본 받침 하나를 붙여요',icon:'🛋️'},
  hard:{n:7,title:'한알의 마당',sub:'다른 받침과 겹받침을 만나요',icon:'🏡'},
  vowel:{n:7,title:'모음 마을',sub:'복잡한 모음으로 글자를 만들어요',icon:'🏘️'},
  sentence:{n:4,title:'쪽지함',sub:'문장을 읽고 행동하거나 만들어요',icon:'💌'},
  diary:{n:0,title:'모험 일기',sub:'내가 만든 문장을 남겨요',icon:'📔'}
 };
 const order=['read','simple','hard','vowel','sentence'];
 const readWords=['나비','모자','우유','토끼','나무','바다','오이','포도','여우','고구마','바나나'];
 const openingRead=['나비','나무','바다','바나나','고구마'];
 const simple=[
  ['다','ㄹ','달','ㄱ','ㅁ'],['바','ㅁ','밤','ㄴ','ㄹ'],['무','ㄴ','문','ㄱ','ㅁ'],
  ['코','ㅇ','콩','ㄹ','ㅁ'],['바','ㅂ','밥','ㄹ','ㅁ'],['고','ㅇ','공','ㄴ','ㄱ']
 ];
 const hardWords=[
  ['옷','온','옹'],['꽃','꼰','꼭'],['밖','박','밥'],
  ['닭','달','닥'],['앉다','안다','알다'],['없다','업다','입다']
 ];
 const vowels=[
  ['ㅅ','ㅐ','','새','ㅏ','ㅔ'],['ㄴ','ㅔ','모','네모','ㅏ','ㅐ'],
  ['ㄱ','ㅘ','자','과자','ㅏ','ㅗ'],['ㄱ','ㅟ','','귀','ㅜ','ㅚ'],
  ['ㅇ','ㅢ','자','의자','ㅣ','ㅔ'],['ㅇ','ㅙ','','왜','ㅚ','ㅏ'],
  ['ㅇ','ㅚ','투','외투','ㅘ','ㅣ']
 ];
 const sentenceEyes=[
  {text:'문을 열어요.',answers:['문 열기','잠자기','바나나 먹기'],illustrations:['🚪','🛏️','🍌'],solution:'문 열기'},
  {text:'토끼가 자요.',answers:['잠자기','문 열기','뛰어가기'],illustrations:['🛏️','🚪','🏃'],solution:'잠자기'}
 ];
 function items(id,mode='story'){
  if(id==='read')return mode==='chapter'?Math.max(readWords.length,library().filter(x=>x.level==='open').length):openingRead.length;
  return specs[id]?.n??0;
 }
 function advancedQuestion(id,num,shuffle,mode='story'){
  const step='0'+(order.indexOf(id)+5)+' · '+specs[id].title;
  if(id==='read'){
   const pool=mode==='chapter'?[...new Set([...readWords,...library().filter(x=>x.level==='open').map(x=>x.word)])]:openingRead;
   const word=pool[num%pool.length],used=new Set([symbol(word)]);
   const other=shuffle(pool.filter(w=>w!==word)).filter(w=>{const i=symbol(w);if(used.has(i))return false;used.add(i);return true;}).slice(0,2);
   const opts=shuffle([word,...other]);
   return {title:'어떤 그림일까?',prompt:texts.read,card:word,opts,answer:word,visual:Object.fromEntries(opts.map(w=>[w,symbol(w)])),hint:'library:'+word,narration:'lesson:read',step,learn:word};
  }
  if(id==='simple'){
   const [seed,end,word,...decoys]=simple[num%simple.length];
   return {title:word+'을 만들어 줘',prompt:texts.simple,card:seed+' → '+word+' '+symbol(word),seed,opts:shuffle([end,...decoys]),answer:end,word,assembly:'coda',narration:'lesson:simple',tail:['library:'+word],step,learn:word};
  }
  if(id==='hard'){
   if(num===6)return {title:'소리가 이어져요',prompt:'꽃에 ‘이’를 붙인 글자를 골라 줘. 소리도 같이 들어 봐!',card:'꽃 + 이',opts:shuffle(['꽃이','꽃','꼬치']),answer:'꽃이',narration:'lesson:link-sound',step,learn:'꽃'};
   const [word,...decoys]=hardWords[num%hardWords.length];
   return {title:num>=3?'겹받침을 찾아요':'받침을 자세히 봐요',prompt:num>=3?texts.hard2:texts.hard1,card:symbol(word),opts:shuffle([word,...decoys]),answer:word,narration:num>=3?'lesson:hard-double':'lesson:hard-single',tail:['library:'+word],step,learn:word};
  }
  if(id==='vowel'){
   const [initial,answer,suffix,word,...decoys]=vowels[num%vowels.length];
   return {title:'모음 조각을 찾아요',prompt:texts.vowel,card:symbol(word)+' '+word+' · '+initial+' + ＿'+(suffix?' + '+suffix:''),seed:initial,opts:shuffle([answer,...decoys]),answer,word,assembly:'vowel',narration:'lesson:vowel',tail:['library:'+word],step,learn:word};
  }
  if(id==='sentence'){
   if(num<2){
    const row=sentenceEyes[num];
    return {title:'쪽지를 읽고 움직여요',prompt:texts.sentenceRead,card:row.text,opts:shuffle(row.answers),answer:row.solution,visual:Object.fromEntries(row.answers.map((x,i)=>[x,row.illustrations[i]])),narration:'lesson:sentence-read',hint:'sentence:'+row.text,step};
   }
   if(num===2){
    const seq=['토끼가','바나나를','먹어요.'],card=seq.join(' ');
    return {title:'문장 카드를 이어요',prompt:texts.sentenceBuild,card,opts:shuffle([...seq,'자요.']),seq,word:card,narration:'lesson:sentence-build',hint:'sentence:'+card,step};
   }
   const card='비가 와요. 토끼가 우산을 펴요.';
   return {title:'장면을 순서대로 골라요',prompt:texts.story,card,opts:shuffle(['비가 와요','우산을 펴요','해가 떠요']),seq:['비가 와요','우산을 펴요'],visual:{'비가 와요':'🌧️','우산을 펴요':'☂️','해가 떠요':'☀️'},narration:'lesson:story-two',hint:'sentence:'+card,step};
  }
  return null;
 }
 function linear(index){
  let offset=0;
  for(const id of order){
   const n=items(id);
   if(index<offset+n)return [id,index-offset,specs[id]];
   offset+=n;
  }
  return null;
 }
 const total=order.reduce((n,id)=>n+items(id),0);
 root.HangulCourse=Object.freeze({specs,order,items,advancedQuestion,linear,total,library,symbol,texts});
})(globalThis);

