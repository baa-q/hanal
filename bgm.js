(() => {
  'use strict';
  const button = document.getElementById('hanal-bgm');
  if(!button)return;
  const key = 'hanal:background-music:v1';
  function preference(){try{return localStorage.getItem(key)!=='off';}catch{return true;}}
  let enabled=preference(), narration=false, pending=null, resume;
  const track = new Audio();
  track.src = new URL('./hanal-forest.mp3', document.baseURI).href;
  track.loop = true;
  track.preload = 'none';
  function label(){
    if(button){
      button.setAttribute('aria-pressed',String(enabled));
      button.setAttribute('aria-label',enabled?'배경음악 끄기':'배경음악 켜기');
      button.title=enabled?'배경음악 끄기':'배경음악 켜기';
      button.textContent=enabled?'♪':'♫̸';
    }
  }
  function allowed(){return enabled&&!narration&&!document.body.hasAttribute('data-entry')&&document.visibilityState!=='hidden';}
  function sync(gesture=false){
    if(!allowed()){track.pause();return;}
    // If an initial autoplay attempt is pending, a trusted tap can still retry it.
    if(!track.paused||(pending&&(!gesture||pending.gesture)))return;
    const attempt={gesture};pending=attempt;
    track.play().then(()=>{if(!allowed())track.pause();},()=>{}).finally(()=>{
      if(pending===attempt)pending=null;
    });
  }
  function say(on){
    on=Boolean(on);
    clearTimeout(resume);
    if(on){narration=true;sync();}
    else {
      // Keep short gaps between queued syllables silent too.
      resume=setTimeout(()=>{narration=false;sync();},180);
    }
  }
  function setEnabled(value){
    enabled=value;
    try{localStorage.setItem(key,enabled?'on':'off');}catch{}
    label();sync(true);
  }
  window.HanalBgm=Object.freeze({narration:say,start:()=>sync(true)});
  function fromGesture(e){
    if(!e.isTrusted||e.target.closest?.('#hanal-bgm,#child-start'))return;
    sync(true);
  }
  // The first tap can be anywhere, including the illustration or open space.
  document.addEventListener('pointerup',e=>{if(e.pointerType==='touch'||e.pointerType==='pen')fromGesture(e);},true);
  document.addEventListener('click',fromGesture,true);
  button?.addEventListener('click',()=>setEnabled(!enabled));
  window.addEventListener('storage',e=>{
    if(e.key===key||e.key===null){enabled=preference();label();sync();}
  });
  document.addEventListener('visibilitychange',()=>sync());
  window.addEventListener('pagehide',()=>track.pause());
  window.addEventListener('pageshow',()=>{enabled=preference();label();sync();});
  label();sync();
})();
