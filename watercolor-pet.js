/* Approved HanAl watercolor characters, two eggs and seven stages per friend. */
(() => {
 'use strict';
 const cells = {"island0":[5,29,262,212],"island1":[277,27,262,214],"sea0":[574,5,211,236],"sea1":[847,5,210,236],"penguin2":[1127,33,194,208],"penguin3":[1411,52,170,189],"penguin4":[1668,19,200,222],"penguin5":[35,250,201,236],"penguin6":[308,250,200,236],"penguin7":[579,250,202,236],"penguin8":[851,250,201,236],"duck2":[1127,280,194,206],"duck3":[1405,300,181,186],"duck4":[1667,265,202,221],"duck5":[23,498,226,233],"duck6":[295,495,226,236],"duck7":[573,495,214,236],"duck8":[844,495,215,236],"turtle2":[1126,546,196,185],"turtle3":[1402,589,188,142],"turtle4":[1655,552,225,179],"turtle5":[22,787,228,189],"turtle6":[285,761,246,215],"turtle7":[562,752,236,224],"turtle8":[834,752,235,224],"shark2":[1129,794,190,182],"shark3":[1391,870,209,106],"shark4":[1655,849,226,127],"shark5":[16,1074,240,147],"shark6":[281,1047,253,174],"shark7":[549,1060,262,161],"shark8":[821,1059,262,162],"clownfish2":[1129,1038,190,183],"clownfish3":[1419,1110,154,111],"clownfish4":[1663,1069,209,152],"clownfish5":[24,1296,223,170],"clownfish6":[288,1280,240,186],"clownfish7":[549,1283,262,183],"clownfish8":[821,1281,262,185],"pufferfish2":[1130,1285,188,181],"pufferfish3":[1413,1342,165,124],"pufferfish4":[1667,1307,202,159],"pufferfish5":[26,1539,219,172],"pufferfish6":[290,1519,235,192],"pufferfish7":[549,1492,262,219],"pufferfish8":[822,1491,260,220]};
 const sheet=new Image();
 sheet.addEventListener('load',()=>globalThis.dispatchEvent(new Event('hanal-pet-art-ready')));
 sheet.addEventListener('error',()=>globalThis.dispatchEvent(new Event('hanal-pet-art-ready')));
 sheet.src=new URL('./watercolor-pets.webp?v=1',document.currentScript.src).href;
 function paint(ctx,species,stage,sea=false){
  if(!sheet.complete||!sheet.naturalWidth)return false;
  const level=Math.min(8,Math.max(0,Math.floor(stage)||0));
  const key=level<2?(sea?'sea':'island')+level:species&&cells[species+level]?species+level:sea?'sea1':'duck2';
  const [sx,sy,sw,sh]=cells[key];
  const wcap=[205,205,179,165,175,191,204,214,226][level];
  const hcap=[150,150,151,151,161,169,174,183,185][level];
  const zoom=Math.min(wcap/sw,hcap/sh);
  const w=sw*zoom,h=sh*zoom;
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.drawImage(sheet,sx,sy,sw,sh,144-w/2,105-h/2,w,h);
  return true;
 }
 globalThis.HanalWatercolor=Object.freeze({paint,get broken(){return sheet.complete&&!sheet.naturalWidth;}});
})();
