/* Original hand-painted underwater sticker atlas and Canvas habitat. */
((root)=>{
 'use strict';
 const outline='#29596c';
 const sprites=new Image();
 sprites.addEventListener('load',()=>root.dispatchEvent(new Event('hanal-pet-art-ready')));
 sprites.src=new URL('./sea-stickers.webp?v=18',document.currentScript.src).href;
 const rows=Object.freeze({shark:0,clownfish:1,pufferfish:2});
 const frames=[0,0,0,1,2,2,3,3,3];
 const ready=()=>sprites.complete&&sprites.naturalWidth===1536&&sprites.naturalHeight===1008;
 function ellipse(c,x,y,rx,ry,fill,stroke=null,w=2){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke();}
 }
 function shape(c,fill,fn,stroke=outline,w=2){
  c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();
  if(stroke){c.lineJoin='round';c.lineCap='round';c.lineWidth=w;c.strokeStyle=stroke;c.stroke();}
 }
 function shine(c,x,y,r){
  c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x+1,y-1,x+r,y);c.quadraticCurveTo(x+1,y+1,x,y+r);c.quadraticCurveTo(x-1,y+1,x-r,y);c.quadraticCurveTo(x-1,y-1,x,y-r);c.fillStyle='#fff7c0';c.fill();
 }
 function terrain(c){
  const blue=c.createLinearGradient(0,0,0,124);blue.addColorStop(0,'#b7f0ed');blue.addColorStop(.48,'#78d4dc');blue.addColorStop(1,'#46a1b7');c.fillStyle=blue;c.fillRect(0,0,320,124);
  for(const [x,w] of [[13,35],[91,22],[219,40],[286,18]])shape(c,'#f0fffa2e',p=>{p.moveTo(x,0);p.lineTo(x+w,0);p.lineTo(x+w+34,93);p.lineTo(x+18,88);},null);
  for(const [x,y,r] of [[23,30,4],[31,18,2.3],[72,58,2],[96,25,5],[104,16,2.5],[245,51,4],[252,35,2.6],[278,19,4],[291,61,3],[304,44,5]])ellipse(c,x,y,r,r,'#cefffc44','#e4fffbab',1);
  shape(c,'#569bb2',p=>{p.moveTo(0,93);p.quadraticCurveTo(73,72,139,96);p.quadraticCurveTo(245,68,320,95);p.lineTo(320,124);p.lineTo(0,124);},null);
  shape(c,'#f5d49e',p=>{p.moveTo(0,109);p.quadraticCurveTo(65,93,150,110);p.quadraticCurveTo(247,94,320,105);p.lineTo(320,124);p.lineTo(0,124);},null);
  for(const [x,y,s,clr] of [[23,112,.85,'#4c927d'],[42,106,.65,'#5bb494'],[277,112,1,'#dc8a92'],[299,111,.68,'#669b89']]){
   c.save();c.translate(x,y);c.scale(s,s);
   shape(c,clr,p=>{p.moveTo(-4,3);p.quadraticCurveTo(-3,-14,-9,-26);p.quadraticCurveTo(-15,-47,-7,-45);p.quadraticCurveTo(1,-44,2,-14);p.quadraticCurveTo(11,-23,9,-35);p.quadraticCurveTo(12,-44,16,-34);p.quadraticCurveTo(15,-17,5,1);},null);c.restore();
  }
  for(const [x,y,w] of [[55,112,5],[69,118,3],[86,111,3],[213,119,4],[245,111,5],[261,117,3]])ellipse(c,x,y,w,1.7,'#d39771');
  ellipse(c,157,105,42,4,'#41737a39');
 }
 function egg(c,stage){
  shape(c,'#9b75ae',p=>{p.moveTo(-20,-16);p.lineTo(-31,-28);p.quadraticCurveTo(-36,-31,-35,-27);p.quadraticCurveTo(-29,-15,-24,-11);p.lineTo(-23,11);p.quadraticCurveTo(-27,21,-31,27);p.quadraticCurveTo(-35,33,-27,30);p.lineTo(-17,19);p.quadraticCurveTo(2,27,18,17);p.lineTo(27,27);p.quadraticCurveTo(31,30,30,25);p.lineTo(22,12);p.lineTo(23,-12);p.lineTo(31,-29);p.quadraticCurveTo(33,-33,27,-31);p.lineTo(16,-19);p.quadraticCurveTo(0,-27,-20,-16);},'#584169',2.5);
  ellipse(c,0,0,20,23,'#e7bbdf','#584169',2.6);
  ellipse(c,-7,-9,6,8,'#fae1f1');
  for(const [x,y] of [[9,-10],[10,7],[-8,12]])ellipse(c,x,y,2.1,2.1,'#bf87bd');
  if(stage===1){
   c.strokeStyle='#815387';c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(-2,-23);c.lineTo(-4,-11);c.lineTo(3,-6);c.lineTo(-3,1);c.lineTo(5,7);c.stroke();
   shine(c,-28,-11,5);shine(c,30,-19,5);
  }
 }
 function draw(c,species,n,x,y,h){
  if(n<2||!(species in rows)){
   c.save();c.translate(x,y);c.scale(h/72,h/72);egg(c,n);c.restore();
   return;
  }
  const h2=h*336/318,w=h2*384/336;
  c.imageSmoothingEnabled=true;
  c.drawImage(sprites,frames[n]*384,rows[species]*336,384,336,x-w/2,y-h2/2,w,h2);
  if(n>=7){
   c.save();c.translate(x,y);c.scale(h/98,h/98);
   shine(c,58,-35,5);if(n===8)shine(c,-61,-27,4);c.restore();
  }
 }
 const stageIndex=stage=>Math.min(8,Math.max(0,Math.floor(Number(stage)||0)));
 function paint(c,species,stage){
  const n=stageIndex(stage);
  if(!c)return false;
  c.save();terrain(c);
  const available=n<2||ready();
  if(available)draw(c,species,n,160,n<2?79:69,[60,65,69,79,83,89,94,100,107][n]);
  c.restore();return available;
 }
 function paintBookPet(c,species,stage){
  const n=stageIndex(stage);
  if(!c||!(n<2||ready()))return false;
  draw(c,species,n,144,108,[109,116,129,141,150,159,169,177,187][n]);
  return true;
 }
 root.HanalSeaArt=Object.freeze({paint,paintBookPet});
})(globalThis);
