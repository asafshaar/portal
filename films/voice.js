/* Narration for the films, off until the viewer turns it on. The voice is the one already in the viewer's phone or computer, so nothing is stored or downloaded.
   A film gives a button and one text for each scene, in the language of its page. With no voice in that language the button stays hidden.
   A film with no big words on the screen also gives captions, an empty element: each sentence is written there as it is said, and with the voice off, for as long as it takes to read.
   The film asks busy() before it leaves a scene, so a sentence is never cut. */
window.narrator=({button,lang,texts,captions,onturn})=>{
  const cut=n=>(texts[n]||'').match(/[^.?!]+[.?!]*/g)?.map(p=>p.trim()).filter(Boolean)||[],write=p=>{if(captions){captions.textContent=p;captions.hidden=!p}};
  const s=window.speechSynthesis,code=v=>v.lang.toLowerCase().replace('_','-').replace(/^iw/,'he');
  let voice=null,on=false,left=0,run=0,timer=0;
  const read=n=>{const my=run,parts=cut(n);left=parts.length;const next=()=>{if(my!==run)return;const p=parts.shift();if(!p){left=0;return}write(p);timer=setTimeout(()=>{left--;next()},900+p.length*60)};next()};
  if(!s||!window.SpeechSynthesisUtterance){const stop=()=>{run++;left=0;clearTimeout(timer)};button.hidden=true;return{on:()=>false,busy:()=>left>0,say(n){stop();write('');if(captions)read(n)},stop}}
  /* The better voices of each system come first. */
  const rank=v=>(/natural|premium|enhanced|neural/i.test(v.name)?4:0)+(/google|siri|carmit|samantha/i.test(v.name)?2:0)+(v.default?1:0);
  const look=()=>{voice=s.getVoices().filter(v=>code(v).split('-')[0]===lang).sort((a,b)=>rank(b)-rank(a))[0]||null;button.hidden=!voice};
  look();s.addEventListener?.('voiceschanged',look);
  const stop=()=>{run++;left=0;clearTimeout(timer);s.cancel()};
  /* Some systems never say that they have finished, so there is also a longest time for each scene. */
  const say=n=>{stop();write('');if(!on||!voice){if(captions)read(n);return}const my=run,parts=cut(n);left=parts.length;if(!left)return;
    timer=setTimeout(()=>{if(my===run)left=0},3000+texts[n].length*140);
    for(const p of parts){const u=new SpeechSynthesisUtterance(p);u.voice=voice;u.lang=voice.lang;u.rate=.95;u.onstart=()=>{if(my===run)write(p)};u.onend=()=>{if(my===run)left--};
      u.onerror=e=>{if(my!==run)return;left--;if(e.error==='not-allowed'){stop();turn(false)}};s.speak(u)}};
  const turn=v=>{on=v;button.setAttribute('aria-pressed',v);if(!v)stop()};
  button.setAttribute('aria-pressed','false');button.onclick=()=>{turn(!on);onturn(on)};addEventListener('pagehide',stop);
  return{on:()=>on,busy:()=>left>0,say,stop}};
