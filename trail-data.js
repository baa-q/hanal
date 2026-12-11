'use strict';
(function(root){
 const rows=[
  ['garden','꽃밭 길','🌼',['나비','나무','바나나','고구마','거미'],['바구니','비누'],['ㄴ','ㅂ','ㅏ','ㅣ']],
  ['animals','동물 길','🦆',['하마','오리','여우','타조','고라니'],['오이','모자'],['ㅇ','ㄹ','ㅗ','ㅣ']],
  ['picnic','간식 길','🍇',['포도','두부','피자','토마토','우유'],['자두','바다'],['ㅍ','ㄷ','ㅗ','ㅜ']],
  ['outing','나들이 길','🎒',['바다','모자','나무','오이','파스타'],['지도','나비'],['ㅂ','ㄷ','ㅏ','ㅗ']],
  ['woods','숲속 길','🌲',['거미','오소리','기러기','여우','하마'],['머리','고구마'],['ㄱ','ㅁ','ㅓ','ㅣ']]
 ];
 const extra={바구니:{icon:'🧺',category:'사물'},비누:{icon:'🧼',category:'사물'},지도:{icon:'🗺️',category:'사물'},머리:{icon:'👦',category:'사물'}};
 const starts=[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
 const vowels=[...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
 function parts(c){const x=c.codePointAt(0)-44032;return [starts[Math.floor(x/588)],vowels[Math.floor(x%588/28)]];}
 const oldPacks=Object.fromEntries(rows.map(([id,title,icon,train,check,focus])=>[id,{id,title,icon,train,check,focus,rev:1}]));
 const packs=Object.fromEntries(Object.entries(oldPacks).map(([id,old])=>[id,{...old,rev:2,
  train:old.train.map(w=>({두부:'기차',타조:'사자'})[w]||w),
  check:id==='picnic'?['모자','오이']:[...old.check]
 }]));
 const legacy={두부:{icon:'⬜',category:'음식'},자두:{icon:'🟣',category:'음식'},타조:{icon:'🐦',category:'동물'}};
 const get=(id,rev)=>rev===1?oldPacks[id]:packs[id];
 function lesson(pack,shuffle){
  const words=shuffle(pack.train,'gift'),max=Math.max(...words.map(w=>w.length)),min=Math.min(...words.map(w=>w.length));
  const short=words.find(w=>w.length===min),long=words.find(w=>w!==short&&w.length===max);
  const grid=[...new Set(words.flatMap(w=>[...w]))];
  const easier=grid.filter(c=>parts(c).every(x=>pack.focus.includes(x)));
  const joins=[...shuffle(easier,'join-intro'),...shuffle(grid.filter(c=>!easier.includes(c)),'join-rest')];
  return [
   ...[short,long].map(word=>({kind:'sound',unit:1,value:word})),
   ...pack.focus.map(c=>({kind:'cards',unit:2,value:c})),
   ...joins.map(c=>({kind:'combine',unit:3,value:c})),
   ...words.map(word=>({kind:'gift',unit:4,value:word})),
   ...shuffle(pack.train,'read').map(word=>({kind:'read',unit:5,value:word})),
   {kind:'check',unit:5,value:pack.check[0]}
  ];
 }
 root.HanalTrail=Object.freeze({packs,extra,legacy,get,parts,lesson});
})(globalThis);
