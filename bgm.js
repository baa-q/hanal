(() => {
  'use strict';
  const button = document.getElementById('hanal-bgm');
  const home = document.getElementById('child-bgm');
  if (!button&&!home) return;
  const key = 'hanal:background-music:v1';
  function preference(){try{return localStorage.getItem(key)!=='off';}catch{return true;}}
  let enabled=preference(), started=false, played=false, narration=false, pending=false, resume;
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
    if(home){
      // Saved 'on' has not made sound yet on a browser requiring a tap.
      const active=enabled&&played;
      home.setAttribute('aria-pressed',String(active));
      home.setAttribute('aria-label',active?'배경음악 끄기':'배경음악 켜기');
      home.textContent=active?'♪ 음악 끄기':'♪ 음악 켜기';
    }
  }
  function allowed(){return started&&enabled&&!narration&&document.visibilityState!=='hidden';}
  function sync(){
    if(!allowed()){track.pause();return;}
    if(!track.paused||pending)return;
    pending=true;
    track.play().then(()=>{
      played=true;label();
      if(!allowed())track.pause();
    },()=>{}).finally(()=>{pending=false;});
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
    started=true;enabled=value;
    try{localStorage.setItem(key,enabled?'on':'off');}catch{}
    label();sync();
  }
  window.HanalBgm=Object.freeze({narration:say});
  document.addEventListener('click',e=>{
    if(!e.isTrusted||e.target.closest('#hanal-bgm,#child-bgm'))return;
    started=true;sync();
  },true);
  button?.addEventListener('click',()=>setEnabled(!enabled));
  // This click plays the music directly without leaving the forest for narration.
  home?.addEventListener('click',()=>setEnabled(!enabled||!played));
  window.addEventListener('storage',e=>{
    if(e.key===key||e.key===null){enabled=preference();label();sync();}
  });
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',()=>track.pause());
  window.addEventListener('pageshow',()=>{enabled=preference();label();sync();});
  label();
})();
