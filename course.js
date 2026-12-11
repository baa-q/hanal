'use strict';
(function(root){
 const library=()=>root.HangulLibrary;
 const symbol=w=>library().find(x=>x.word===w)?.icon||'⭐';
 const specs={
  read:{n:5,title:'선물 가게',sub:'글자만 보고 그림 찾아요',icon:'🎁'},
  simple:{n:6,title:'한알의 방',sub:'기본 받침 하나를 붙여요',icon:'🛋️'},
  hard:{n:7,title:'한알의 마당',sub:'다른 받침과 겹받침을 만나요',icon:'🏡'},
  vowel:{n:7,title:'모음 마을',sub:'복잡한 모음으로 글자를 만들어요',icon:'🏘️'},
  sentence:{n:4,title:'쪽지함',sub:'문장을 읽고 행동하거나 만들어요',icon:'💌'},
  diary:{n:0,title:'한알의 그림책',sub:'그림으로 내 이야기를 만들어요',icon:'📔'}
 };
 const order=['read','simple','hard','vowel','sentence'];
 const starts=[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
 const vowels=[...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
 const ends=['',...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
 const basicCoda=[...'ㄱㄴㄹㅁㅂㅇ'];
 const basicVowel=[...'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ'];
 const similarVowels=['ㅐㅔ','ㅒㅖ','ㅙㅚㅞ','ㅢㅣㅡ'];
 const doubleCoda=[...'ㄳㄵㄶㄺㄻㄼㄽㄾㄿㅀㅄ'];
 const hangul=(a,b,c='')=>String.fromCodePoint(44032+(starts.indexOf(a)*21+vowels.indexOf(b))*28+ends.indexOf(c));
 function split(char){const n=char.codePointAt(0)-44032;return [starts[Math.floor(n/588)],vowels[Math.floor(n%588/28)],ends[n%28]];}
 const swap=(word,i,value)=>[...word].map((c,p)=>p===i?value:c).join('');
 const advanced=(word,i)=>({word,i,id:word+':'+i});
 const extraListening='해바라기 사슴벌레 무당벌레 초코우유 종이접기 무지개 눈사람 손가락 코끼리 펭귄 거북이 강아지 병아리 달 구름 별 눈 비 손 발 코 귀 집 공 책 꽃 빵 밥 곰 개 차 말 배 귤 사탕 풍선 도토리'.split(' ');
 const listen=[...new Set([...library().map(x=>x.word),...extraListening])].filter(w=>w.length>=1&&w.length<=4);
 const open=library().filter(x=>x.level==='open').map(x=>x.word);
 const basic=library().filter(x=>x.level==='simple').flatMap(({word})=>[...word].flatMap((c,i)=>basicCoda.includes(split(c)[2])?[advanced(word,i)]:[]));
 const hard=library().filter(x=>x.level==='hard').flatMap(({word})=>[...word].flatMap((c,i)=>{const end=split(c)[2];return end&&!basicCoda.includes(end)?[{...advanced(word,i),double:doubleCoda.includes(end)}]:[];}));
 const complex=library().filter(x=>x.level==='vowel'&&x.word!=='왜').flatMap(({word})=>[...word].flatMap((c,i)=>!basicVowel.includes(split(c)[1])?[advanced(word,i)]:[]));
 const links=[
  ['꽃','이','꼬치'],['옷','을','오슬'],['잎','이','이피'],['닭','이','달기'],['밭','에','바테'],
  ['책','을','채글'],['밥','을','바블'],['컵','에','커페'],['빗','이','비시'],['국','이','구기']
 ];
 const reading=[
  ['문을 열어요.','🚪'],['아기가 자요.','🛏️'],['빵을 먹어요.','🍞'],['공을 차요.','⚽'],
  ['신발을 신어요.','👟'],['책을 읽어요.','📖'],['모자를 써요.','🧢'],['손을 씻어요.','🧼'],
  ['우유를 마셔요.','🥛'],['그림을 그려요.','🎨'],['우산을 펴요.','☂️'],['꽃을 봐요.','🌸'],
  ['피아노를 쳐요.','🎹'],['자전거를 타요.','🚲'],['전화를 해요.','☎️'],['이를 닦아요.','🪥']
 ];
 const building=[
  ['오리가','물에서','놀아요.'],['고양이가','의자에서','자요.'],['내가','사과를','먹어요.'],
  ['동생이','가방을','메요.'],['우리가','책을','읽어요.'],['친구가','노래를','불러요.'],
  ['아기가','우유를','마셔요.'],['엄마가','빵을','구워요.'],['아빠가','공을','차요.'],
  ['내가','바다에서','헤엄쳐요.'],['친구가','자전거를','타요.'],['우리가','그림을','그려요.']
 ];
 const stories=[
  [['비가 와요','🌧️'],['우산을 펴요','☂️']], [['공이 굴러가요','⚽'],['아이가 공을 주워요','🙋']],
  [['신발을 신어요','👟'],['공원으로 가요','🌳']], [['씨를 심어요','🌱'],['꽃이 피어요','🌸']],
  [['손을 씻어요','🧼'],['빵을 먹어요','🍞']], [['달이 떠요','🌙'],['아이가 자요','🛏️']],
  [['물감을 꺼내요','🎨'],['그림을 벽에 걸어요','🖼️']], [['눈이 와요','❄️'],['눈사람을 만들어요','⛄']],
  [['우유를 따라요','🥛'],['아기가 우유를 마셔요','🍼']], [['편지를 써요','✍️'],['편지를 보내요','📮']]
 ];
 const groups={
  read:[open], simple:[basic], hard:[hard.filter(x=>!x.double),hard.filter(x=>x.double),links],
  vowel:[complex], sentence:[reading,building,stories]
 };
 // Keep the main adventure checkpoints and difficulty progression compatible with existing saves.
 const layout={hard:[0,0,0,1,1,1,2],sentence:[0,0,1,2]};
 const prompts={
  read:'글자를 보고, 내가 받을 선물 그림을 골라 줄래?',
  simple:'받침 하나를 붙여서, 내가 찾는 낱말을 만들어 줄래?',
  hard1:'글자 맨 아래를 잘 봐. 내가 말한 낱말은 어느 카드일까?',
  hard2:'받침 두 개가 나란히 들어 있어. 내가 말한 낱말을 찾아 줄래?',
  vowel:'내가 부르는 낱말을 잘 들어 봐. 어떤 모음이 들어 있을까?',
  sentenceRead:'쪽지를 읽어 봐. 무슨 뜻인지 맞는 그림을 골라 줄래?',
  sentenceBuild:'단어 카드를 순서대로 눌러서 내 쪽지를 만들어 줄래?',
  story:'두 문장을 잘 읽고, 먼저 일어난 장면부터 골라 줄래?'
 };
 const key=row=>typeof row==='string'?row:Array.isArray(row)?JSON.stringify(row):row.id;
 function question(id,group,row,shuffle){
  const step='0'+(order.indexOf(id)+5)+' · '+specs[id].title;
  const base={step,id:key(row)};
  if(id==='read'){
   const word=row,seen=new Set([symbol(word)]);
   const others=shuffle(open.filter(w=>w!==word)).filter(w=>{const i=symbol(w);if(seen.has(i))return false;seen.add(i);return true;}).slice(0,2);
   const opts=shuffle([word,...others]);
   return {...base,title:'어떤 그림일까?',prompt:prompts.read,card:word,opts,answer:word,visual:Object.fromEntries(opts.map(w=>[w,symbol(w)])),hint:'library:'+word,narration:'lesson:read',learn:word};
  }
  if(id==='simple'){
   const {word,i}=row,[a,b,answer]=split(word[i]),stem=hangul(a,b),seed=swap(word,i,stem);
   return {...base,title:'받침을 붙여요',prompt:prompts.simple,picture:symbol(word),
    codaSlot:{before:word.slice(0,i),stem,after:word.slice(i+1)},seed,
    opts:shuffle([answer,...shuffle(basicCoda.filter(x=>x!==answer)).slice(0,2)]),
    answer,word,assembly:'coda',narration:'lesson:simple',tail:['library:'+word],learn:word};
  }
  if(id==='vowel'){
   const {word,i}=row,[,answer]=split(word[i]);
   const avoid=similarVowels.find(group=>group.includes(answer))||answer;
   const present=new Set([...word].map(c=>split(c)[1]));
   const options=shuffle(vowels.filter(x=>!present.has(x)&&!avoid.includes(x))).slice(0,2);
   return {...base,title:'어떤 모음이 들릴까?',prompt:prompts.vowel,picture:symbol(word),answerSlot:'모음',
    opts:shuffle([answer,...options]),answer,word,
    narration:'listen-only:vowel',tail:['library:'+word],learn:word};
  }
  if(id==='hard'){
   if(group===2){
    const [word,suffix,heard]=row,joined=word+suffix;
    return {...base,title:'소리가 이어져요',prompt:'두 글자를 붙였을 때의 글자를 골라 줘. 이어지는 소리도 들어 봐!',card:word+'　'+suffix,
     opts:shuffle([joined,word,heard]),answer:joined,narration:'quiz:link',tail:['quiz:text:'+joined],learn:word,growthKey:'link:'+joined};
   }
   const {word,i}=row,[a,b,c]=split(word[i]),double=group===1;
   const sound=end=>[...'ㄱㄲㄳㄺㅋ'].includes(end)?'ㄱ':[...'ㄴㄵㄶ'].includes(end)?'ㄴ':[...'ㄷㅅㅆㅈㅊㅌㅎ'].includes(end)?'ㄷ':[...'ㄹㄼㄽㄾㅀ'].includes(end)?'ㄹ':[...'ㄻㅁ'].includes(end)?'ㅁ':[...'ㄿㅂㅄㅍ'].includes(end)?'ㅂ':end;
   const distinct=x=>x&&x!==c&&sound(x)!==sound(c);
   const wrongEnds=double?[shuffle(doubleCoda.filter(distinct))[0],shuffle(basicCoda.filter(distinct))[0]]:shuffle(ends.filter(x=>!doubleCoda.includes(x)&&distinct(x))).slice(0,2);
   const wrong=wrongEnds.map(x=>swap(word,i,hangul(a,b,x)));
   return {...base,title:double?'겹받침을 찾아요':'받침을 자세히 봐요',prompt:double?prompts.hard2:prompts.hard1,card:symbol(word),
    opts:shuffle([word,...wrong]),answer:word,narration:double?'lesson:hard-double':'lesson:hard-single',tail:['library:'+word],learn:word};
  }
  if(group===0){
   const [card,icon]=row,opts=shuffle([row,...shuffle(reading.filter(x=>x!==row)).slice(0,2)]);
   return {...base,title:'쪽지를 읽고 움직여요',prompt:prompts.sentenceRead,card,opts:opts.map(x=>x[0]),answer:card,
    visual:Object.fromEntries(opts.map(x=>[x[0],x[1]])),narration:'lesson:sentence-read',hint:'quiz:text:'+card};
  }
  if(group===1){
   const seq=row,card=seq.join(' '),decoy=shuffle(building.map(x=>x[2]).filter(x=>!seq.includes(x)))[0];
   return {...base,title:'문장 카드를 이어요',prompt:prompts.sentenceBuild,card,opts:shuffle([...seq,decoy]),seq,word:card,
    narration:'lesson:sentence-build',hint:'quiz:text:'+card};
  }
  const seq=row.map(x=>x[0]),card=seq.join('. ')+'.',icons=new Set(row.map(x=>x[1]));
  const other=shuffle(reading).find(([text,icon])=>!icons.has(icon)&&!seq.includes(text.slice(0,-1)));
  const distractor=other[0].slice(0,-1),opts=shuffle([...seq,distractor]);
  return {...base,title:'장면을 순서대로 골라요',prompt:prompts.story,card,opts,seq,
   visual:Object.fromEntries([...row,[distractor,other[1]]]),narration:'lesson:story-two',hint:'quiz:text:'+card};
 }
 function linear(index){
  for(const id of order){
   if(index<specs[id].n)return [id,index,specs[id]];
   index-=specs[id].n;
  }
  return null;
 }
 const total=order.reduce((n,id)=>n+specs[id].n,0);
 const spoken=[...links.map(([w,s])=>w+s),...reading.map(x=>x[0]),...building.map(x=>x.join(' ')),...stories.map(x=>x.map(y=>y[0]).join('. ')+'.')];
 root.HangulCourse=Object.freeze({specs,order,groups,layout,question,key,linear,total,library,symbol,listen,open,hangul,basicVowel,spoken});
})(globalThis);
