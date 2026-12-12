/* Original Hanal underwater stickers, drawn with Canvas so they work offline. */
((root)=>{
 'use strict';
 const outline='#29596c', white='#fff9e9';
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
 function speciesArt(c,s,n){
  const body=s==='clownfish'?'#ff9b59':s==='pufferfish'?'#f7cf68':'#9bc6de';
  const accent=s==='clownfish'?'#e88153':s==='pufferfish'?'#e7aa54':'#78a8c8';
  const small=n===2;
  if(s!=='pufferfish')shape(c,body,p=>{p.moveTo(-25,0);p.quadraticCurveTo(-40,-17,-51,-16);p.quadraticCurveTo(-57,-12,-48,-3);p.quadraticCurveTo(-50,7,-52,13);p.quadraticCurveTo(-42,16,-25,6);});
  else{
   shape(c,accent,p=>{p.moveTo(-20,-3);p.quadraticCurveTo(-34,-20,-43,-12);p.quadraticCurveTo(-46,0,-37,3);p.quadraticCurveTo(-45,15,-34,14);p.lineTo(-20,4);});
   for(let i=0;i<10;i++){const a=i*Math.PI/5,x=Math.cos(a)*26,y=Math.sin(a)*25;shape(c,accent,p=>{p.moveTo(x-4,y+4);p.lineTo(x*1.16,y*1.2);p.lineTo(x+5,y-3);});}
  }
  if(s==='shark')shape(c,accent,p=>{p.moveTo(-14,-15);p.quadraticCurveTo(-12,-34,1,-38);p.quadraticCurveTo(-4,-27,13,-16);});
  else shape(c,accent,p=>{p.moveTo(-24,-13);p.quadraticCurveTo(-18,-27,-6,-26);p.quadraticCurveTo(10,-27,14,-14);});
  const rx=small?33:37,ry=s==='pufferfish'?29:small?25:24;
  ellipse(c,1,0,rx,ry,body,outline,2.7);
  if(s==='clownfish'){
   c.save();c.beginPath();c.ellipse(1,0,rx-1.7,ry-1.7,0,0,Math.PI*2);c.clip();
   for(const x of [-20,2])shape(c,'#fff4dc',p=>{p.moveTo(x-5,-30);p.quadraticCurveTo(x+5,-7,x-2,29);p.lineTo(x+6,29);p.quadraticCurveTo(x+18,-7,x+5,-30);},outline,2);c.restore();
  }else{
   ellipse(c,8,10,s==='pufferfish'?26:27,12,white);
   if(s==='pufferfish')for(const [x,y] of [[-20,-10],[-14,-17],[-9,-8],[7,-15],[-18,7],[-6,5]])ellipse(c,x,y,1.8,1.8,'#af8050');
   else for(const [x,y] of [[-20,-8],[-12,-12],[-5,-8],[-18,1],[-11,4]])ellipse(c,x,y,2.2,2,'#6796b5');
  }
  shape(c,accent,p=>{p.moveTo(-8,4);p.quadraticCurveTo(-24,6,-19,22);p.quadraticCurveTo(-14,26,-2,15);},outline,1.8);
  const ex=small?17:20,ey=small?-8:-7;
  ellipse(c,ex,ey,small?7.2:6.5,small?8.4:7.3,'#274659');
  ellipse(c,ex+1.6,ey-2.4,2.25,2.25,'#fffefa');
  ellipse(c,ex+4,ey+11,5.6,2.6,'#f39d9e');
  c.beginPath();c.moveTo(ex+8,ey+4);c.quadraticCurveTo(ex+13,ey+8,ex+16,ey+3);c.strokeStyle='#35586b';c.lineWidth=1.7;c.lineCap='round';c.stroke();
  if(n>=4){
   const scarf=n>=6?'#9a83c1':'#ec857e';
   shape(c,scarf,p=>{p.moveTo(-27,12);p.quadraticCurveTo(-21,25,1,25);p.lineTo(-2,29);p.quadraticCurveTo(-25,29,-32,18);},'#735269',1.7);
   shape(c,scarf,p=>{p.moveTo(-25,24);p.quadraticCurveTo(-30,33,-46,31);p.lineTo(-42,26);p.lineTo(-46,22);p.quadraticCurveTo(-34,24,-28,18);},'#735269',1.6);
  }
  if(n>=5){ellipse(c,-38,-23,4.2,4.2,'#d4fbf5','#78bdc9',1.2);ellipse(c,-47,-32,2.7,2.7,'#e6fcf4','#78bdc9',1);}
  if(n>=6){ellipse(c,ex,ey,11,9,'#a9e9ec38','#638faf',2.1);shape(c,'#8ec7dc',p=>{p.moveTo(ex+8,ey-2);p.lineTo(ex+13,ey-4);p.lineTo(ex+15,ey-1);p.lineTo(ex+10,ey+2);},'#638faf',1);}
  if(n>=7)shine(c,-5,-27,6);
  if(n>=8){ellipse(c,-19,24,7.2,7.2,'#6184b1','#eff7ff',1.6);shine(c,-19,24,4.6);shine(c,34,-26,6);}
  ellipse(c,-7,-19,6,1.7,'#fffefa80');
 }
 function draw(c,species,n,x,y,scale){
  c.save();c.translate(x,y);c.scale(scale,scale);
  if(n<2||!species)egg(c,n);
  else speciesArt(c,species,n);
  c.restore();
 }
 function paint(c,species,stage){
  if(!c)return false;
  c.save();terrain(c);draw(c,species,stage,162,stage<2?79:71,[.86,.92,.74,.84,.91,.99,1.06,1.12,1.18][stage]);c.restore();return true;
 }
 function paintBookPet(c,species,stage){
  if(!c)return false;
  draw(c,species,stage,144,107,(stage<2?1.42:1.34+(stage-2)*.088));return true;
 }
 root.HanalSeaArt=Object.freeze({paint,paintBookPet});
})(globalThis);
