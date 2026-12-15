'use strict';
(function(root){
 const legacy=root.HanalTrail,C=root.HangulCourse;
 const newWords={
  개미:['🐜','동물'], 뿌리:['🌱','자연'], 따오기:['🐦','동물'], 아기:['👶','사람'], 아이:['🧒','사람'],
  피아노:['🎹','사물'], 뽀뽀:['💋','행동'], 가위:['✂️','사물'], 쓰다:['✍️','행동'], 꼬리:['🐾','동물'],
  다리:['🌉','사물'], 모래:['🏖️','자연'], 소라:['🐚','동물'], 고래:['🐋','동물'], 카누:['🛶','탈것'],
  마차:['🐎','탈것'], 도로:['🛣️','사물'], 카레:['🍛','음식'], 짜다:['🧂','느낌'], 의자:['🪑','사물'],
  조개:['🦪','동물']
 };
 // Each route is an authored set, never a random grammar combination. The lines
 // and their declared target nouns are checked before release.
 const rows=[
  ['meadow','꽃밭 탐험','🌼','나비 나무 개미 뿌리 거미','바구니 비누',[
   ['나비가 날아요.','🦋','나비'],['개미가 기어가요.','🐜','개미'],['나무에 뿌리가 있어요.','🌳','나무 뿌리'],
   ['거미가 줄을 타요.','🕷️','거미'],['나비가 나무에 앉아요.','🌿','나비 나무']]],
  ['wetlands','동물 친구들','🦆','오리 하마 여우 사자 따오기','고라니 기러기',[
   ['오리가 헤엄쳐요.','🦆','오리'],['하마가 입을 벌려요.','🦛','하마'],['여우가 사자를 봐요.','🦊','여우 사자'],
   ['따오기가 물가에 와요.','🐦','따오기'],['오리가 따오기 옆을 지나가요.','💧','오리 따오기']]],
  ['family','우리 집','🏠','아기 아이 피아노 뽀뽀 우유','모자 오이',[
   ['아기가 우유를 마셔요.','🍼','아기 우유'],['아이가 피아노를 쳐요.','🎹','아이 피아노'],
   ['아이가 아기에게 뽀뽀해요.','💋','아이 아기 뽀뽀'],['아기가 잠들어요.','🛏️','아기'],['아이가 우유를 따라요.','🥛','아이 우유']]],
  ['market','과일 가게','🍇','포도 토마토 고구마 바나나 오이','피자 우유',[
   ['포도를 씻어요.','🍇','포도'],['고구마를 구워요.','🍠','고구마'],['바나나를 까요.','🍌','바나나'],
   ['토마토와 오이를 썰어요.','🥗','토마토 오이'],['포도와 바나나를 담아요.','🧺','포도 바나나']]],
  ['craft','만들기 방','✂️','지도 가위 쓰다 나비 모자','바다 나무',[
   ['지도를 펼쳐요.','🗺️','지도'],['모자를 써요.','🧢','모자'],['가위로 나비를 오려요.','🦋','가위 나비'],
   ['가위를 내려놓아요.','✂️','가위'],['종이에 내 이름을 써요.','🎨','쓰다:써요']]],
  ['forest','숲길 탐험','🌲','토끼 코끼리 오소리 고라니 꼬리','여우 나비',[
   ['토끼가 깡충 뛰어요.','🐇','토끼'],['코끼리가 코를 들어요.','🐘','코끼리'],['오소리가 토끼를 만나요.','🦡','오소리 토끼'],
   ['고라니가 귀를 쫑긋해요.','🦌','고라니'],['토끼의 꼬리가 보여요.','🐾','토끼 꼬리']]],
  ['coast','바닷가 산책','🌊','바다 다리 모래 소라 고래','오리 머리',[
   ['모래가 발에 묻어요.','🏖️','모래'],['고래가 물을 뿜어요.','🐋','고래'],['다리에서 바다를 봐요.','🌉','다리 바다'],
   ['소라를 주워요.','🐚','소라'],['고래가 바다를 헤엄쳐요.','🌊','고래 바다']]],
  ['travel','탈것 여행','🚆','기차 버스 카누 마차 도로','지도 바다',[
   ['기차가 달려와요.','🚆','기차'],['도로에 버스가 지나가요.','🚌','도로 버스'],['카누를 타고 가요.','🛶','카누'],
   ['말이 마차를 끌어요.','🐎','마차'],['버스를 타고 기차역에 가요.','🏫','버스']]],
  ['kitchen','부엌 놀이','🍕','피자 치즈 카레 짜다 오이','포도 파스타',[
   ['카레를 저어요.','🍛','카레'],['오이를 씻어요.','🥒','오이'],['피자에 치즈를 올려요.','🧀','피자 치즈'],
   ['피자를 구워요.','🍕','피자'],['이 치즈는 조금 짜요.','🧂','치즈 짜다:짜요']]],
  ['basket','소풍 준비','🧺','파스타 모자 바나나 우유 바구니','비누 토마토',[
   ['우유를 병에 담아요.','🥛','우유'],['파스타를 먹어요.','🍝','파스타'],['바구니에 바나나를 넣어요.','🧺','바구니 바나나'],
   ['모자를 챙겨요.','🧢','모자'],['바구니를 들고 소풍을 가요.','🎒','바구니']]],
  ['shore','조개 찾기','🐚','모래 조개 소라 오리 바다','고래 다리',[
   ['오리가 물에서 놀아요.','🦆','오리'],['조개를 찾아요.','🦪','조개'],['모래 위에 조개와 소라가 있어요.','🏖️','모래 조개 소라'],
   ['바다에서 파도가 와요.','🌊','바다'],['소라를 모아요.','🐚','소라']]],
  ['room','내 방 살피기','🛋️','비누 모자 머리 의자 가위','쓰다 아이',[
   ['비누로 손을 씻어요.','🧼','비누'],['머리를 빗어요.','🪮','머리'],['의자에 앉아 모자를 써요.','🪑','의자 모자'],
   ['가위로 종이를 잘라요.','✂️','가위'],['모자를 벗어요.','🧢','모자']]]
 ];
 const initials=w=>[...w].flatMap(c=>{const v=c.codePointAt(0);return v>=44032&&v<=55203?[legacy.parts(c)[0]]:[];});
 const openSyllable=c=>(c.codePointAt(0)-44032)%28===0;
 const requirements=[
  ['simple',0,6],['hard',0,3],['hard',1,3],['hard',2,1],['vowel',0,7]
 ];
 const advancedWord=(kind,group,r)=>kind==='hard'&&group===2?r[0]:r.word;
 const extra={...legacy.extra,...Object.fromEntries(Object.entries(newWords).map(([word,[icon,category]])=>[word,{icon,category}]))};
 function candidates(kind,group,chars){
  return C.groups[kind][group].filter(r=>initials(advancedWord(kind,group,r)).every(c=>chars.includes(c)));
 }
 const initialPlan={
  meadow:'ㄴㅂㅁㄱㅃㄹㄷㅅㅇ', wetlands:'ㅇㄹㅎㅁㅅㅈㄸㄱㄴㄷ', family:'ㅇㄱㅍㄴㅃㅁㅈㄷㅂ',
  market:'ㅍㄷㅌㅁㄱㅂㄴㅇㅈ', craft:'ㅈㄷㄱㅇㅆㄴㅂㅁ', forest:'ㅌㄲㅋㄹㅇㅅㄱㄴㅂㄷ',
  coast:'ㅂㄷㄹㅁㅅㄱㅇ', travel:'ㄱㅊㅂㅅㅋㄴㅁㄷㄹㅈㅇ', kitchen:'ㅍㅈㅊㅋㄹㅉㄷㅇㅅㅌㄱ',
  basket:'ㅍㅅㅌㅁㅈㅂㄴㅇㄱㄷ', shore:'ㅁㄹㅈㄱㅅㅇㅂㄷ', room:'ㅂㄴㅁㅈㄹㅇㄱㅆㄷ'
 };
 function prepare(id,title,icon,train,check,rawLines){
  train=train.split(' '); check=check.split(' ');
  const need=new Set([...train,...check].flatMap(initials));
  // Precomputed for the shipped sets; see tests/story-routes.cjs for an
  // independent exhaustive check of coverage, capacity and minimum extra count.
  const allowed=[...initialPlan[id]];
  if([...need].some(c=>!allowed.includes(c)))throw new Error('Unsupported route '+id);
  const focus=[...allowed,...new Set([...train,...check].flatMap(w=>[...w].map(c=>legacy.parts(c)[1])))];
  const lines=rawLines.map(([text,icon,targets])=>({text,icon,targets:targets.split(' ').map(x=>x.split(':')[0]), forms:Object.fromEntries(targets.split(' ').filter(x=>x.includes(':')).map(x=>x.split(':')))}));
  return {id,title,icon,train,check,focus,initials:allowed,lines,rev:3};
 }
 const newPacks=Object.fromEntries(rows.map(row=>{const p=prepare(...row);return [p.id,p];}));
 // These two explicitly tested initials per route are actual trained-word
 // onsets. Their union covers all nineteen onsets, including the tense five.
 const compactFocus={
  meadow:'ㄱㅃ',wetlands:'ㄸㅎ',family:'ㄴㅇ',market:'ㅁㅂ',craft:'ㄷㅆ',forest:'ㅌㄲ',
  coast:'ㅅㄹ',travel:'ㅋㅊ',kitchen:'ㅍㅉ',basket:'ㅈㅍ',shore:'ㅁㄹ',room:'ㅂㄴ'
 };
 const flatVowel=c=>'ㅗㅛㅜㅠㅡ'.includes(c);
 function shapesFor(syllables,letters){
  const vowels=[...new Set(syllables.map(c=>legacy.parts(c)[1]))], combos=[];
  for(let a=0;a<vowels.length;a++)for(let b=a+1;b<vowels.length;b++)for(let c=b+1;c<vowels.length;c++){
   const shapes=[vowels[a],vowels[b],vowels[c]],suitable=syllables.filter(x=>shapes.includes(legacy.parts(x)[1]));
   if(shapes.some(flatVowel)&&shapes.some(v=>!flatVowel(v))&&suitable.length>=4&&
      letters.every(l=>suitable.some(x=>legacy.parts(x)[0]===l)))combos.push(shapes);
  }
  return combos;
 }
 const compactPacks=Object.fromEntries(Object.values(newPacks).map(p=>{
  const letters=[...compactFocus[p.id]],syllables=[...new Set(p.train.flatMap(w=>[...w]))];
  const shapeOptions=shapesFor(syllables,letters);
  if(!shapeOptions.length)throw new Error('No short introduction for '+p.id);
  return [p.id,{...p,rev:4,letters,syllables,shapeOptions}];
 }));
 function get(id,rev){return rev===4?compactPacks[id]:rev===3?newPacks[id]:legacy.get(id,rev);}
 function compactLesson(pack,shuffle,forTrail){
  const words=shuffle(pack.train,'gift'),heard=shuffle(pack.train,'sound-pool');
  const short=heard.reduce((a,b)=>b.length<a.length?b:a),long=heard.reduce((a,b)=>b.length>a.length?b:a);
  const priority=[...new Set([short,long,...heard])];
  const sounds=shuffle(priority.slice(0,4),'sound-order');
  const shapes=shuffle(pack.shapeOptions,'shape-set')[0];
  const syllables=shuffle(pack.syllables.filter(c=>shapes.includes(legacy.parts(c)[1])),'compact-joins');
  const primary=pack.letters.map(c=>syllables.find(s=>legacy.parts(s)[0]===c));
  const joins=[...primary];
  for(const shape of shapes){
   if(!joins.some(c=>legacy.parts(c)[1]===shape))joins.push(syllables.find(c=>legacy.parts(c)[1]===shape));
  }
  joins.push(...syllables.filter(c=>!joins.includes(c)).slice(0,4-joins.length));
  return [
   ...sounds.map(value=>({kind:'sound',unit:1,value})),
   ...shuffle(pack.letters,'letter-cards').map(value=>({kind:'cards',unit:2,value,shapes})),
   ...shuffle(shapes,'vowel-cards').map(value=>({kind:'cards',unit:2,value,shapes})),
   ...shuffle(joins,'join-order').map(value=>({kind:'combine',unit:3,value,shapes})),
   ...words.map(value=>({kind:'gift',unit:4,value})),
   ...shuffle(pack.train,'read').map(value=>({kind:'read',unit:5,value})),
   {kind:'check',unit:5,value:pack.check[0]},
   ...(forTrail?compactEnd():[])
  ];
 }
 // Keep the saved course coordinate system from earlier versions; in v4 the
 // next pointer steps over one plain coda exercise and one vowel exercise.
 const omittedCourse=new Set([C.specs.read.n+C.specs.simple.n+2,C.total-C.specs.sentence.n-1]);
 function nextCourse(index,rev){
  const subsequent=Math.min(index+1,C.total);
  return rev===4&&omittedCourse.has(subsequent)?subsequent+1:subsequent;
 }
 function compactEnd(){
  const items=[];
  for(let cursor=C.specs.read.n;cursor<C.total;cursor=nextCourse(cursor,4)){
   const [kind,index]=C.linear(cursor);
   items.push(kind==='sentence'?{kind:'sentence',unit:9,value:index}:
    {kind:'advanced',unit:C.order.indexOf(kind)+5,value:[kind,index]});
  }
  return items;
 }
 function lesson(pack,shuffle,forTrail=false){
  if(pack.rev<3)return legacy.lesson(pack,shuffle);
  if(pack.rev===4)return compactLesson(pack,shuffle,forTrail);
  const words=shuffle(pack.train,'gift'),min=Math.min(...words.map(w=>w.length)),max=Math.max(...words.map(w=>w.length));
  const short=words.find(w=>w.length===min),long=words.find(w=>w!==short&&w.length===max);
  const syllables=[...new Set([...words,...pack.check].flatMap(w=>[...w]))];
  // The final transfer challenge stays unfamiliar as a whole word, but all its
  // letters were introduced alongside the other syllables.
  return [
   ...[short,long].map(value=>({kind:'sound',unit:1,value})),
   ...pack.focus.map(value=>({kind:'cards',unit:2,value})),
   ...shuffle(syllables,'joins').map(value=>({kind:'combine',unit:3,value})),
   ...words.map(value=>({kind:'gift',unit:4,value})),
   ...shuffle(pack.train,'read').map(value=>({kind:'read',unit:5,value})),
   {kind:'check',unit:5,value:pack.check[0]},
   ...(forTrail?[0,1,2,3].map(value=>({kind:'sentence',unit:9,value})):[])
  ];
 }
 function sentenceQuestion(pack,index,shuffle){
  const lines=pack.lines, step='09 · 쪽지함 · '+pack.icon+' '+pack.title;
  const alternatives=()=>shuffle(Object.values(newPacks).filter(p=>p.id!==pack.id).flatMap(p=>p.lines));
  const hint=t=>'quiz:text:'+t;
  if(index<2){
   const right=lines[index], used=new Set([right.icon]),chosen=[right];
   for(const row of alternatives()){if(used.has(row.icon))continue;used.add(row.icon);chosen.push(row);if(chosen.length===3)break;}
   const opts=shuffle(chosen);
   return {id:right.text,step,title:'배운 낱말로 쪽지를 읽어요',prompt:'쪽지를 읽고, 뜻에 맞는 그림을 골라 줄래?',card:right.text,
    opts:opts.map(x=>x.text), answer:right.text,visual:Object.fromEntries(opts.map(x=>[x.text,x.icon])),narration:'lesson:sentence-read',hint:hint(right.text)};
  }
  if(index===2){
   const {text}=lines[2],seq=text.split(' '),wrong=alternatives().flatMap(r=>r.text.split(' ')).find(t=>!seq.includes(t)&&t.endsWith('.'));
   return {id:text,step,title:'배운 낱말로 문장을 만들어요',prompt:'단어 카드를 순서대로 눌러서 내 쪽지를 만들어 줄래?',card:text,
    opts:shuffle([...new Set([...seq,wrong])]),seq,word:text,narration:'lesson:sentence-build',hint:hint(text)};
  }
  const selected=lines.slice(3,5),seq=selected.map(x=>x.text),card=seq.join(' ');
  const other=alternatives().find(x=>!selected.some(s=>s.icon===x.icon||s.text===x.text));
  return {id:card,step,title:'배운 낱말로 장면을 이어요',prompt:'두 문장을 잘 읽고, 먼저 나오는 장면부터 골라 줄래?',card,opts:shuffle([...seq,other.text]),seq,word:card,
   visual:Object.fromEntries([...selected,other].map(x=>[x.text,x.icon])),narration:'lesson:story-two',hint:hint(card)};
 }
 function draw(keys,history,shuffle){
  const seen=history.filter(k=>keys.includes(k)),last=seen.at(-1);
  const unused=keys.filter(k=>!seen.includes(k));
  const deck=unused.length?unused:keys.filter(k=>k!==last);
  const id=shuffle(deck.length?deck:keys)[0];
  return {id, history:[...(unused.length?seen:[]),id]};
 }
 root.HanalTrail=Object.freeze({...legacy,extra,newPacks,compactPacks,get,lesson,nextCourse,sentenceQuestion,initials,openSyllable,requirements,candidates,draw});
})(globalThis);
