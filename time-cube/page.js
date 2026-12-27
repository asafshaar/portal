/* The time cube's page: draws the cubes, lets the big one be turned, and runs a ten-second taste of the timer. */
{
const $=i=>document.getElementById(i),COL=['#ffcf33','#ff9db0','#7cc4ff','#ff8552','#b9a7ff','#4fcfa5'],MIN=[5,10,15,30,45,60];
const calm=matchMedia('(prefers-reduced-motion:reduce)'),he=document.documentElement.lang==='he';
const NAMES=he?['נשימה','תה','קריאה','ציור','הליכה','ניתוק']:['Breathe','Tea','Read','Draw','Walk','Unplug'];
const SAY=he?{run:'הצבע יורד, והברווז איתו.',five:'הזמן נגמר. תנו לקובייה כיף!',done:'עכשיו עם עשר דקות משלכם.',turn:i=>`${MIN[i]} דקות: ${NAMES[i]}`}:{run:'The colour goes down, and the duck with it.',five:'Time’s up. Give the cube a high five!',done:'Now try it with ten minutes of your own.',turn:i=>`${MIN[i]} minutes: ${NAMES[i]}`};
/* quaternions [w,x,y,z] in CSS axes: x right, y down, z to the viewer */
const ax=(x,y,z,d)=>{const a=d*Math.PI/360,s=Math.sin(a);return[Math.cos(a),x*s,y*s,z*s]};
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([w,x,y,z])=>[w,-x,-y,-z];
const rot=(q,v)=>mul(mul(q,[0,...v]),inv(q)).slice(1);
const slerp=(a,b,t)=>{let d=a.reduce((s,v,i)=>s+v*b[i],0);if(d<0){b=b.map(v=>-v);d=-d}if(d>.9995)return b;const o=Math.acos(d),s=Math.sin(o);return a.map((v,i)=>(v*Math.sin((1-t)*o)+b[i]*Math.sin(t*o))/s)};
const NORM=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0],[0,-1,0],[0,1,0]];
const HOME=[ax(0,1,0,0),ax(0,1,0,-90),ax(0,1,0,-180),ax(0,1,0,90),ax(1,0,0,-90),ax(1,0,0,90)];
const V=mul(ax(1,0,0,-22),ax(0,1,0,-28));
const HAND='<svg class="hand" viewBox="8 2 78 94"><path fill="currentColor" d="M26 58V28a6 6 0 0 1 12 0v18h2V16a6 6 0 0 1 12 0v30h2V20a6 6 0 0 1 12 0v28h2V32a6 6 0 0 1 12 0v32c0 18-11 30-27 30-12 0-19-5-25-15L12 63c-4-7 5-12 10-6Z"/></svg>';
const flower=(c,m)=>{const y=86-Math.min(m,60);return `<svg viewBox="0 0 44 104" aria-hidden="true"><path d="M22 104Q19 ${(104+y)/2} 22 ${y}M22 98q9-9 16-6-6 9-16 6" stroke="#fff" stroke-width="6" stroke-linejoin="round" fill="none"/><path d="M22 104Q19 ${(104+y)/2} 22 ${y}" stroke="#2f7d3b" stroke-width="3.5" fill="none"/><path d="M22 98q9-9 16-6-6 9-16 6" fill="#2f7d3b"/>${[0,60,120,180,240,300].map(a=>`<ellipse cx="22" cy="${y-11}" rx="7" ry="10.5" fill="${c}" stroke="#fff" stroke-width="2" transform="rotate(${a} 22 ${y})"/>`).join('')}<circle cx="22" cy="${y}" r="6" fill="#fff"/></svg>`};
const CAP='<svg class="cap" viewBox="0 0 120 90"><path fill="#4456c7" d="M12 74C16 30 50 4 82 14c20 6 28 24 26 42-8-12-16-16-24-14 10 8 14 20 14 32Z"/><path fill="#6f80ea" d="M34 40c6-12 16-20 28-24l8 58H54Z" opacity=".6"/><rect x="6" y="66" width="98" height="18" rx="9" fill="#ffcf33"/><circle cx="108" cy="60" r="10" fill="#ffcf33"/></svg>';
function paint(cube,q){
  const [w,x,y,z]=mul(V,q);
  cube.style.transform=`matrix3d(${[1-2*(y*y+z*z),2*(x*y+w*z),2*(x*z-w*y),0,2*(x*y-w*z),1-2*(x*x+z*z),2*(y*z+w*x),0,2*(x*z+w*y),2*(y*z-w*x),1-2*(x*x+y*y),0,0,0,0,1]})`;
  NORM.forEach((n,i)=>{const v=rot([w,x,y,z],n);cube.children[i].style.setProperty('--sh',Math.max(0,.17-.2*(v[0]*-.3+v[1]*-.75+v[2]*.6)).toFixed(3))});
}
function text(cube,i,t){const b=cube.children[i].querySelector('b');b.innerHTML=t==='hand'?HAND:t.replace(/\d/g,'<i>$&</i>');b.style.setProperty('--z',t.length>4?.29:t.length>2?.34:.48)}
function make(scene){
  const d=scene.dataset,face=+(d.face||0);
  scene.innerHTML=`<span class="shadow"></span><div class="cube" data-mood="${d.mood||'awake'}" data-skin="${d.skin||'classic'}">${COL.map((c,i)=>`<div class="f f${i}" style="--fc:${c}"><em class="eyes"><i></i><i></i></em><div><b></b><span>${NAMES[i]}</span></div></div>`).join('')}</div>${'cap' in d?CAP:''}`;
  delete d.skin;delete d.mood; // they belong to the cube inside
  const cube=scene.querySelector('.cube');
  MIN.forEach((m,i)=>text(cube,i,i===face&&d.time?d.time:String(m)));cube.children[face].classList.add('me');paint(cube,HOME[face]);
  return cube;
}
const move=(e,f,o)=>{if(!calm.matches)e.animate(f,o)};
const pose=(s,x,y,up=0)=>({scale:`${x} ${y}`,translate:`0 ${(s*((1-y)/2-up)).toFixed(1)}px`,easing:'ease-in-out'});
const hop=c=>{const s=c.offsetWidth;move(c,[pose(s,1,1),pose(s,1.07,.9),pose(s,.95,1.07,.07),pose(s,1.04,.95),pose(s,1,1)],620)};
const blink=c=>c.querySelectorAll('.me .eyes i').forEach(e=>move(e,[{scale:'1 1'},{scale:'1.1 .08'},{scale:'1 1'}],190));
document.querySelectorAll('.scene').forEach(make);
const awake=[...document.querySelectorAll('.cube[data-mood=awake]')];
setInterval(()=>{if(!document.hidden)blink(awake[Math.floor(Math.random()*awake.length)])},1800);

/* Every cube on the page looks at the mouse, or at a finger on the screen. */
let spot=null;
const aim=(c,x,y)=>{c.style.setProperty('--gx',x.toFixed(2));c.style.setProperty('--gy',y.toFixed(2))},cubes=[...document.querySelectorAll('.cube:not([data-mood=nap])')];
const rest=()=>{spot=null;cubes.forEach(c=>aim(c,0,0))};
addEventListener('pointermove',e=>{
  if(calm.matches)return;
  if(!spot)requestAnimationFrame(()=>{
    if(!spot)return;const [x,y]=spot;spot=null;
    for(const [c,r] of cubes.map(c=>[c,c.parentNode.getBoundingClientRect()])){if(r.bottom<0||r.top>innerHeight)continue;const dx=x-r.x-r.width/2,dy=y-r.y-r.height*.2,far=Math.max(r.width*.75,Math.hypot(dx,dy));aim(c,dx/far,dy/far)}
  });
  spot=[e.clientX,e.clientY];
});
document.documentElement.addEventListener('pointerleave',rest);
for(const k of ['pointerup','pointercancel'])addEventListener(k,e=>{if(e.pointerType!=='mouse')rest()});

/* sounds, only after a tap */
let audio=null;
function play(notes){
  try{audio??=new AudioContext();audio.resume()}catch{return}
  for(const [hz,at,loud,len,to] of notes){const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+.02+at;o.frequency.setValueAtTime(hz,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(loud,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+len+.1)}
}
/* The seven materials, with the app's own touch sounds. */
const VOICE={classic:[[330,0,.12,.08,240]],jelly:[[180,0,.2,.18,420],[240,.16,.14,.2,520]],galaxy:[[1046.5,0,.05,.9],[1318.5,.09,.04,.9],[1568,.18,.03,1]],moss:[[150,0,.18,.14,80]],lava:[[95,0,.24,.5,55],[140,.1,.12,.3,70]],glass:[[2093,0,.07,1.3],[3140,0,.03,.9]],neon:[[240,0,.07,.12],[480,.1,.06,.22]]};
$('seven').onclick=e=>{const c=e.target.closest('button')?.querySelector('.cube');if(!c)return;const k=c.dataset.skin;play(VOICE[k]);if(k==='jelly')move(c,[1,1.09,.93,1.05,.97,1.02,1].map(x=>({scale:`${x} ${2-x}`,easing:'ease-in-out'})),1100);else hop(c)};

/* the garden */
$('garden').innerHTML=[15,5,45,30,10,60,15,30,5,45,10,60,30,15].map(m=>flower(COL[MIN.indexOf(m)],m)).join('');
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();[...$('garden').children].forEach((f,i)=>move(f,[{scale:'.6 0'},{scale:'.9 1.1',offset:.7},{scale:'1 1'}],{duration:1100,delay:i*70,fill:'backwards',easing:'ease-out'}))},{threshold:.4}).observe($('garden'));

/* the big cube */
const hero=$('hero'),stage=$('stage'),big=$('big').querySelector('.cube'),say=t=>{$('msg').textContent=t;$('msg').removeAttribute('aria-hidden');$('msg').setAttribute('role','status')};
let face=0,Q=HOME[0],anim=0,run=0,five=false;
function go(i){
  face=i;hero.style.setProperty('--c',COL[i]);[...big.children].forEach((f,k)=>{f.classList.toggle('me',k===i);text(big,k,String(MIN[k]))});
  cancelAnimationFrame(anim);const q=Q,at=performance.now(),D=calm.matches?1:520;
  anim=requestAnimationFrame(function step(now){const p=Math.min(1,Math.max(0,(now-at)/D));Q=slerp(q,HOME[i],1-(1-p)**3);paint(big,Q);if(p<1)anim=requestAnimationFrame(step)});
}
function stop(){run++;five=false;hero.classList.remove('run','refill');hero.style.setProperty('--l',1);big.dataset.mood='awake';document.querySelector('.party')?.remove()}
function taste(){
  stop();go(face);hop(big);play([[392,0,.14,.5],[523.25,.14,.14,1]]);say(SAY.run);hero.classList.add('run');
  const mine=run,at=performance.now();let shown='';
  (function step(){
    if(mine!==run)return;
    const l=Math.max(0,1-(performance.now()-at)/1e4),t='0:'+String(Math.ceil(l*10)).padStart(2,'0');
    hero.style.setProperty('--l',l.toFixed(4));if(t!==shown)text(big,face,shown=t);
    if(l)return requestAnimationFrame(step);
    five=true;text(big,face,'hand');big.dataset.mood='wide';hop(big);say(SAY.five);play([[523.25,0,.2,2],[659.25,.38,.2,2],[783.99,.76,.2,2]]);
    setTimeout(()=>{if(mine===run&&five)cheer()},8000);
  })();
}
function cheer(){
  five=false;text(big,face,'0:00');big.dataset.mood='happy';hero.classList.remove('run');say(SAY.done);
  const s=big.offsetWidth;move(big,[{...pose(s,1,1),rotate:'y 0deg'},{...pose(s,1.1,.86),rotate:'y 0deg',offset:.15},{...pose(s,.95,1.07,.2),rotate:'y 200deg',offset:.45},{...pose(s,1.08,.9),rotate:'y 360deg',offset:.75},{...pose(s,1,1),rotate:'y 360deg'}],1300);
  if(!calm.matches)burst();
  const mine=run;setTimeout(()=>{if(mine!==run)return;hero.classList.add('refill');hero.style.setProperty('--l',1);big.dataset.mood='awake';go(face)},5000);
}
/* tiny cubes */
function burst(){
  const c=document.createElement('canvas'),g=c.getContext('2d'),d=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight,r=big.parentNode.getBoundingClientRect(),v=Math.min(W,H)*1.5,mine=run;
  c.className='party';c.width=W*d;c.height=H*d;document.body.append(c);
  const bits=Array.from({length:W<600?44:70},(_,i)=>{const a=-Math.PI*(.12+.76*Math.random()),f=v*(.45+.75*Math.random());return{x:r.x+r.width/2,y:r.y+r.height*.3,vx:Math.cos(a)*f*.8,vy:Math.sin(a)*f,r:5+Math.random()*7,a:Math.random()*6,w:(Math.random()-.5)*9,c:COL[i%6]}});
  const tile=(col,p)=>{g.fillStyle=col;g.beginPath();p.forEach(q=>g.lineTo(...q));g.fill()};
  const t0=performance.now()+250;let was=0;
  requestAnimationFrame(function step(now){
    const t=Math.max(0,(now-t0)/1e3),dt=Math.min(.04,t-was);was=t;
    if(mine!==run||t>3.2)return c.remove();
    g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);
    if(t)for(const b of bits){
      b.vy+=v*1.5*dt;b.vx*=1-1.1*dt;b.vy*=1-1.1*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.w*dt;const k=b.r*Math.min(1,(3.2-t)*2),q=k*.87;
      g.setTransform(d,0,0,d,b.x*d,b.y*d);g.rotate(b.a);
      tile(`color-mix(in oklab,${b.c} 55%,#fff)`,[[0,-k],[q,-k/2],[0,0],[-q,-k/2]]);tile(b.c,[[-q,-k/2],[0,0],[0,k],[-q,k/2]]);tile(`color-mix(in oklab,${b.c} 75%,#000)`,[[q,-k/2],[0,0],[0,k],[q,k/2]]);
    }
    requestAnimationFrame(step);
  });
}
$('try').hidden=false;$('try').onclick=()=>{taste();if(innerWidth<=920)stage.scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'center'})};
let drag=null;
stage.onpointerdown=e=>{if(!e.button){drag={x:e.clientX,y:e.clientY,far:0,on:!!e.target.closest('.scene')};stage.setPointerCapture(e.pointerId)}};
stage.onpointermove=e=>{
  if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.far+=Math.hypot(dx,dy);if(drag.far<6)return;
  cancelAnimationFrame(anim);big.dataset.mood='wide';const d=mul(ax(0,1,0,dx*.55),ax(1,0,0,-dy*.55));Q=mul(mul(mul(inv(V),d),V),Q);paint(big,Q)};
stage.onpointerup=()=>{
  const d=drag;drag=null;if(!d)return;
  if(d.far<6){if(!d.on)return;if(five)cheer();else{blink(big);hop(big)}return}
  const i=NORM.map(n=>rot(Q,n)[2]).reduce((b,z,k,a)=>z>a[b]?k:b,0);stop();go(i);say(SAY.turn(i))};
stage.onpointercancel=()=>{if(drag?.far>=6){stop();go(face)}drag=null};
paint(big,Q);
}
