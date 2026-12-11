/* Hanal sticker art: fixed source rectangles from the transparent sprite sheet. */
(function(root){
 'use strict';
 const egg=[[66,56,193,240],[368,54,212,240]];
 const animals={
  penguin:[[56,363,203,251],[363,363,200,248],[661,360,224,248],[967,338,245,273]],
  duck:[[65,675,193,248],[357,673,202,247],[657,679,247,235],[962,648,257,280]],
  turtle:[[60,1000,203,221],[354,1023,225,185],[652,986,252,226],[949,965,274,257]]
 };
 const gear={
  penguin:[[94,94,269,303],[472,72,292,338],[850,34,347,383]],
  duck:[[100,463,258,344],[470,453,312,370],[855,438,350,389]],
  turtle:[[63,897,297,282],[431,891,347,302],[829,859,378,343]]
 };
 const baseUrl=document.currentScript.src;
 function load(file){
  const img=new Image(),path=new URL(file,baseUrl);path.search='v=10';
  img.addEventListener('load',()=>root.dispatchEvent(new Event('hanal-pet-art-ready')));
  img.src=path.href;return img;
 }
 const base=load('./pet-stickers.png'),dressed=load('./pet-gear.png');
 const ready=img=>img.complete&&img.naturalWidth>0;
 function circle(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();}
 function blob(c,x,y,rx,ry,color){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();}
 function hill(c,mid,top,color){
  c.beginPath();c.moveTo(0,87);c.quadraticCurveTo(mid,top,320,85);c.lineTo(320,124);c.lineTo(0,124);c.closePath();c.fillStyle=color;c.fill();
 }
 function terrain(c,species,stage){
  const water=species==='penguin'||species==='duck';
  const sky=c.createLinearGradient(0,0,0,120);
  sky.addColorStop(0,species==='penguin'?'#cee5f2':'#cff0e4');sky.addColorStop(1,'#fff9df');
  c.fillStyle=sky;c.fillRect(0,0,320,124);
  circle(c,254,28,14,'#fff1b9');
  for(const [x,y,s] of [[42,24,1],[96,39,.72],[268,56,.6]]){
   blob(c,x,y,18*s,5*s,'#fffff2');circle(c,x-2*s,y-3*s,8*s,'#fffff2');circle(c,x+7*s,y-1*s,6*s,'#fffff2');
  }
  hill(c,103,54,species==='penguin'?'#cae3e6':'#c2dfb4');hill(c,242,61,species==='penguin'?'#e4f0e7':'#d6e8ac');
  c.beginPath();c.moveTo(0,107);c.bezierCurveTo(84,88,237,99,320,106);c.lineTo(320,124);c.lineTo(0,124);c.closePath();c.fillStyle='#eee2b8';c.fill();
  if(water&&stage>=5){blob(c,254,111,43,7,'#aedddd');blob(c,252,109,32,4,'#d2eeee');}
  for(const [x,y] of [[25,98],[47,109],[66,90],[277,97],[295,108]]){
   c.strokeStyle='#8aaf6d';c.lineWidth=1.2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-2,y-4,x+1,y-8);c.stroke();
   blob(c,x-1,y-5,3,1.4,'#a7c989');circle(c,x+1,y-9,2.4,'#f3b697');circle(c,x+1,y-9,1,'#fff5c2');
  }
  blob(c,158,113,34+Math.max(0,stage-2)*4,4,'#8a79522b');
 }
 function sticker(species,n){
  const withGear=n>=4&&(n!==5||species==='duck');
  const source=withGear?dressed:base;
  if(!ready(source))return null;
  const frame=n<2?egg[n]:withGear?gear[species]?.[n<=5?0:n<8?1:2]:animals[species]?.[n===5?2:n-2];
  return frame?{source,frame}:null;
 }
 function drawSticker(ctx,asset,cx,bottom,h){
  const [sx,sy,sw,sh]=asset.frame,w=h*sw/sh;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(asset.source,sx,sy,sw,sh,cx-w/2,bottom-h,w,h);
 }
 function paint(ctx,species,stage){
  if(!ctx)return false;
  const n=Math.max(0,Math.min(8,Math.floor(Number(stage)||0))),asset=sticker(species,n);
  if(!asset)return false;
  ctx.save();terrain(ctx,n<2?null:species,n);
  drawSticker(ctx,asset,159,111,[58,63,65,72,77,83,90,97,104][n]);
  ctx.restore();return true;
 }
 function paintBookPet(ctx,species,stage){
  const n=Math.max(0,Math.min(8,Math.floor(Number(stage)||0))),asset=sticker(species,n);
  if(!ctx||!asset)return false;
  drawSticker(ctx,asset,144,194,[135,142,145,151,155,165,172,180,185][n]);
  return true;
 }
 root.HanalPetArt=Object.freeze({paint,paintBookPet});
})(globalThis);

