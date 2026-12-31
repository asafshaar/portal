/* One film for every language. The page that loads it says which one, with lang on <html>, and only the words here change.
   To add a language: a block of words here, and a page like en/index.html. Claire speaks French in all of them. */
const WORDS={
 he:{back:'אחורה',
  next:'קדימה',
  noAgents:'ללא תיווך',
  pause:'עצירה',
  skip:'לדלג על הסיפור',
  how:'איך זה עובד',
  again:'לראות שוב',
  about:'סיפור להמחשה. השירות עצמו הוא אב־טיפוס, ומתחיל בנתניה.',
  site:'../',
  otherAt:'en/',
  otherCode:'en',
  other:'English',
  a1:'מרים מוכרת את הדירה שלה.',
  a2:'בלי מתווך, ובלי טפסים.',
  tells:'מרים מספרת',
  ok1:'היא קוראת ומאשרת.',
  live:'רק עכשיו המודעה עולה.',
  eve:'באותו ערב, על הטיילת, קלייר מחפשת בית.',
  asks:'קלייר מדברת עם העוזר שלה',
  c1:'ארבעה חדרים',
  c2:'שמש בבוקר',
  c3:'ים',
  five:'נשארו חמש.',
  exact:'ואחת מהן היא בדיוק זה.',
  french:'התשובה מגיעה בצרפתית.',
  guess:'גם מה שמרים לא סיפרה. כאן לא מנחשים.',
  claire:'קלייר',
  miriam:'מרים',
  see:'אפשר לבוא לראות ביום ראשון?',
  come:'בשמחה. תבואי בבוקר, בשביל השמש.',
  straight:'ישר ביניהן. <mark>בלי מתווך.</mark>',
  sunday:'יום ראשון, בבוקר.',
  sun:'השמש באמת נכנסת למטבח.',
  e1:'<mark>בלי מתווכים.</mark>',
  e2:'בלי טפסים.',
  e3:'אנשים שמדברים.',
  missing:'האתר שואל רק מה שחסר',
  much:'כמה תרצי לבקש?',
  sum:'שני מיליון ושמונה מאות אלף',
  ok:'מאשרת',
  means:'״ארבעה חדרים, שמש בבוקר, וים.״',
  d1:'דירת 4 חדרים',
  d2:'קומה 3',
  d3:'שמש בבוקר במטבח',
  d4:'נוף לים',
  miriamSays:'״[rooms|ארבעה חדרים], [floor|קומה שלישית]. בבוקר [sun|השמש נכנסת למטבח], ומהמרפסת [sea|רואים ים].״',
  resume:'להמשיך',
  left:n=>n===1?'עוד שנייה':`עוד ${n} שניות`},
 en:{back:'Back',
  next:'Next',
  noAgents:'No agents',
  pause:'Pause',
  skip:'Skip the story',
  how:'See apartments',
  again:'Watch again',
  about:'A story for illustration. The service itself is a prototype, starting in Netanya.',
  site:'https://dirot.shaarhq.com/?lang=en',
  otherAt:'../',
  otherCode:'he',
  other:'עברית',
  a1:'Miriam is selling her apartment.',
  a2:'No agent, and no forms.',
  tells:'Miriam describes it',
  ok1:'She reads it and approves.',
  live:'Only now does the listing go live.',
  eve:'That evening, on the promenade, Claire is looking for a home.',
  asks:'Claire talks to her assistant',
  c1:'Four rooms',
  c2:'Morning sun',
  c3:'The sea',
  five:'Five are left.',
  exact:'And one is just what she wants.',
  french:'The answer comes in French.',
  guess:'Even what Miriam did not say. Nobody guesses here.',
  claire:'Claire',
  miriam:'Miriam',
  see:'Can I come and see it on Sunday?',
  come:'Gladly. Come in the morning, for the sun.',
  straight:'Straight between them. <mark>No agent.</mark>',
  sunday:'Sunday morning.',
  sun:'The sun really does come into the kitchen.',
  e1:'<mark>No agents.</mark>',
  e2:'No forms.',
  e3:'People, talking.',
  missing:'The site asks only what is missing',
  much:'How much would you like to ask?',
  sum:'Two million, eight hundred thousand',
  ok:'Approve',
  means:'“Four rooms, morning sun, and the sea.”',
  d1:'4-room apartment',
  d2:'3rd floor',
  d3:'Sun in the kitchen',
  d4:'Sea view',
  miriamSays:'“[rooms|Four rooms], [floor|third floor]. In the morning [sun|the sun comes into the kitchen], and from the balcony [sea|you can see the sea].”',
  resume:'Resume',
  left:n=>n===1?'1 more second':`${n} seconds left`}
};
const LANG=document.documentElement.lang,T=WORDS[LANG],RTL=document.documentElement.dir==='rtl';
document.body.insertAdjacentHTML('afterbegin',`<div id="stage">
<svg id="world" aria-hidden="true" preserveAspectRatio="none">
<defs>
<linearGradient id="gn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2239"/><stop offset=".62" stop-color="#1b3f63"/><stop offset=".9" stop-color="#6b5a7c"/><stop offset="1" stop-color="#d98a6c"/></linearGradient>
<linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dbe6"/><stop offset=".65" stop-color="#d9ecea"/><stop offset="1" stop-color="#ffdf9f"/></linearGradient>
<radialGradient id="gl"><stop offset="0" stop-color="#ffd37d" stop-opacity=".95"/><stop offset=".35" stop-color="#ffb53d" stop-opacity=".45"/><stop offset="1" stop-color="#ffb53d" stop-opacity="0"/></radialGradient>
<linearGradient id="gb" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#ffd37d" stop-opacity="0"/></linearGradient>
<clipPath id="room"><rect x="60" y="340" width="180" height="125" rx="5"/></clipPath>
<g id="head"><circle cy="-20" r="17"/></g>
</defs>
<rect x="-6000" y="-3000" width="12000" height="4000" fill="url(#gn)"/>
<g id="stars" fill="#fff"></g>
<g id="moon"><circle cx="-260" cy="40" r="46" fill="#f7ecd0"/><circle cx="-242" cy="30" r="40" fill="#143252"/></g>
<rect id="daysky" x="-6000" y="-3000" width="12000" height="4000" fill="url(#gd)"/>
<g id="sun"><circle cx="830" cy="330" r="420" fill="url(#gl)" opacity=".6"/><circle cx="830" cy="330" r="92" fill="#ffb53d"/></g>
<path class="c-sea" d="M-6000 880H-60V1100H-6000z"/>
<g id="wave"><path class="c-sea2" id="wv"/></g>
<g id="city"></g>
<path class="c-sand" d="M-6000 1000H-250q60 0 110-20t130-20H6000V4000H-6000z"/>
<path class="c-land" d="M-40 960H6000v22H-52z"/>
<g id="home">
<path class="c-wall" d="M0 300h420v660H0z"/><path class="c-side" d="M376 300h44v660h-44z"/><path class="c-roof" d="M-14 280h448v24H-14z"/><path class="c-wall" d="M280 226h76v54h-76z"/><path d="M96 280v-46M76 244h40" stroke="#6f93a5" stroke-width="5"/>
<g id="panes"></g>
<path fill="#0f766e" d="M258 960V868a42 42 0 0 1 84 0v92z"/><path fill="#ffdf9f" d="M282 960v-76a18 18 0 0 1 36 0v76z"/>
<circle id="homehalo" cx="150" cy="402" r="230" fill="url(#gl)"/>
<g clip-path="url(#room)">
<rect x="60" y="340" width="180" height="125" fill="#f4b95a"/><rect x="60" y="340" width="180" height="40" fill="#f7c878"/>
<path d="M72 392h44" stroke="#a5642c" stroke-width="3"/><path d="M76 390v-12h7v12M85 390v-16h6v16M93 390v-10h8v10" fill="#0a6480"/><path d="M104 390v-9h9v9z" fill="#e4694a"/>
<rect x="84" y="350" width="22" height="16" rx="1" fill="#fff"/><circle cx="91" cy="358" r="3" fill="#e4694a"/><circle cx="98" cy="359" r="3" fill="#0a6480"/>
<path d="M206 340v14" stroke="#7a4a20" stroke-width="2"/><path d="M194 366l6-13h12l6 13z" fill="#fff3d6"/><circle cx="206" cy="370" r="34" fill="url(#gl)" opacity=".7"/>
<path d="M222 446c-14-18-10-30-2-40 0 12 2 18 4 24 2-10 8-14 13-16-1 14-5 24-11 32z" fill="#2f7d55"/><path d="M212 444h20l-3 22h-14z" fill="#e4694a"/>
<path id="beam" d="M240 340L240 400 120 465H60V430z" fill="url(#gb)"/>
<g class="m" transform="translate(140 424)">
<circle cx="13" cy="-43" r="8" fill="#cfd6dc"/><circle cy="-23" r="19.500" fill="#cfd6dc"/>
<g class="body"><path d="M-32 60V24q0-22 24-24H8q24 2 24 24v36z" fill="#0f766e"/><path d="M-7-8h14V3q-7 6-14 0z" fill="#d99f78"/></g>
<circle cy="-20" r="16" fill="#edbb95"/><path d="M-17-22q4-15 18-15t16 15q-10-3-15-10-7 8-19 10z" fill="#cfd6dc"/>
<g class="eyes" fill="#33241c"><circle cx="-6" cy="-19" r="1.800"/><circle cx="6" cy="-19" r="1.800"/></g><g fill="none" stroke="#7b5a45" stroke-width="1"><circle cx="-6" cy="-19" r="4.600"/><circle cx="6" cy="-19" r="4.600"/><path d="M-1.400-19h2.800"/></g>
<path class="mouth" d="M-4-11q4 4.500 8 0z" fill="#a8433a"/><circle cx="-11" cy="-13" r="2.600" fill="#e8937a" opacity=".6"/><circle cx="11" cy="-13" r="2.600" fill="#e8937a" opacity=".6"/>
<g id="mphone"><path d="M-27 30Q-40 12-23-2" fill="none" stroke="#0b6059" stroke-width="10" stroke-linecap="round"/><rect x="-26" y="-20" width="9" height="19" rx="2" transform="rotate(14 -21 -10)" fill="#083c4d"/><circle cx="-22" cy="-3" r="5" fill="#edbb95"/>
<g class="rings" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"><path d="M-33-18a12 12 0 0 0 0 14"/><path d="M-40-24a21 21 0 0 0 0 26"/><path d="M-47-30a30 30 0 0 0 0 38"/></g></g>
</g>
<g id="guest"><g transform="translate(192 426)">
<path d="M-19 8v-30a19 20 0 0 1 38 0V8z" fill="#43261c"/><path d="M-29 60V24q0-21 22-23H7q22 2 22 23v36z" fill="#ff8a6b"/><path d="M-6-8H6V3q-6 5-12 0z" fill="#d99f78"/><circle cy="-20" r="15.500" fill="#f2c6a2"/><path d="M-17-18q0-20 17-20t17 20q-7-3-10-10-9 8-24 10z" fill="#43261c"/><g class="eyes" fill="#33241c"><circle cx="-6" cy="-18" r="1.800"/><circle cx="6" cy="-18" r="1.800"/></g><path d="M-5-11q5 6 10 0z" fill="#a8433a"/></g></g>
<g id="cups"><path d="M60 455h180v12H60z" fill="#a5642c"/><path d="M112 442h13v11q-6.500 4-13 0zM206 442h13v11q-6.500 4-13 0z" fill="#fff"/><path d="M116 438q-3-5 0-9M121 438q3-5 0-9M210 438q-3-5 0-9M215 438q3-5 0-9" stroke="#fff" stroke-width="1.500" fill="none"/></g>
</g>
<path d="M44 462h212v10H44z" fill="#8fb0bb"/><path d="M50 438h200M50 438v26M75 438v26M100 438v26M125 438v26M150 438v26M175 438v26M200 438v26M225 438v26M250 438v26" stroke="#0a6480" stroke-width="3" fill="none"/>
</g>
<g id="promenade"><path d="M-1500 960H-330M-1500 930H-330" stroke="#7f9dab" stroke-width="5"/><path id="posts" stroke="#7f9dab" stroke-width="5"/>
<g><path d="M-760 1000q12-120-6-240" stroke="#6b4a33" stroke-width="13" fill="none"/><path class="c-leaf" d="M-766 762q-60-46-108 6 56-18 108-6-70 6-84 60 40-44 84-60-14 40 6 78 10-44-6-78 44 14 64 62 4-52-64-62 54-14 98 14-32-56-98-14 8-50-34-70 6 40 34 70z"/></g>
<path d="M-400 1000V770q0-26-30-26" stroke="#7f9dab" stroke-width="7" fill="none"/><circle cx="-436" cy="752" r="11" fill="#ffd37d"/><circle cx="-436" cy="752" r="90" fill="url(#gl)" opacity=".65"/></g>
<g id="clairewalk"><g class="c" transform="translate(-560 868)">
<path d="M-11 90v42M11 90v42" stroke="#26303d" stroke-width="12"/><path d="M-20 136h16M4 136h16" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
<path d="M-19 10v-32a19 20 0 0 1 38 0v32z" fill="#43261c"/><g class="body"><path d="M-34 98L-24 22Q-22 2-6 1H6q16 1 18 21l10 76z" fill="#ff8a6b"/><path d="M0 6v90" stroke="#d96a4e" stroke-width="2"/><path d="M-6-8H6V3q-6 5-12 0z" fill="#d99f78"/></g>
<circle cy="-20" r="15.500" fill="#f2c6a2"/><path d="M-17-18q0-20 17-20t17 20q-7-3-10-10-9 8-24 10z" fill="#43261c"/><g class="eyes" fill="#33241c"><circle cx="-6" cy="-18" r="1.800"/><circle cx="6" cy="-18" r="1.800"/></g><path class="mouth" d="M-4-11q4 4.500 8 0z" fill="#a8433a"/><circle cx="11" cy="-12" r="2.600" fill="#ee9a80" opacity=".7"/><circle cx="-11" cy="-12" r="2.600" fill="#ee9a80" opacity=".7"/>
<path d="M22 28Q42 18 24-1" fill="none" stroke="#e8755a" stroke-width="10" stroke-linecap="round"/><rect x="17" y="-20" width="9" height="19" rx="2" transform="rotate(-14 21 -10)" fill="#083c4d"/><circle cx="22" cy="-3" r="5" fill="#f2c6a2"/>
<g class="rings" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"><path d="M33-18a12 12 0 0 1 0 14"/><path d="M40-24a21 21 0 0 1 0 26"/><path d="M47-30a30 30 0 0 1 0 38"/></g>
</g></g>
<path id="path" pathLength="1" d="M-530 850C-440 480-120 330 130 405" fill="none" stroke="#ffd37d" stroke-width="7" stroke-linecap="round"/>
</svg>
<div class="scrim n"></div><div class="scrim d"></div>
<div id="say" aria-live="polite"></div>
<div id="card"></div>
<button class="nav" id="back" aria-label="${T.back}"></button><button class="nav" id="next" aria-label="${T.next}"></button>
<div id="bars" aria-hidden="true"></div>
<div id="top"><b>${T.noAgents}</b><span id="left" role="timer" aria-live="off"></span></div>
<div id="foot"><button id="pause">${T.pause}</button><a href="${T.otherAt}" lang="${T.otherCode}" hreflang="${T.otherCode}">${T.other}</a><a href="${T.site}">${T.skip}</a></div>
<div id="end" hidden><a href="${T.site}" data-count="story_to_page">${T.how}</a><button id="again">${T.again}</button><p>${T.about}</p></div>
</div>`);
/* A short film in one drawn world. Each scene says where the camera goes, what is on at its start, and what happens at which moment (at).
   A clock that can stop drives it, so pausing, going back and going on always work. A tap on the far side goes on, and on the near side goes back.
   Camera: the box x,y,w,h of the world is fitted into the part of the screen between top and bottom (0 to 1). */
const $=id=>document.getElementById(id),stage=$('stage'),world=$('world'),say=$('say'),card=$('card');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* The parts of the world that repeat */
{
  let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  let s='';for(let i=0;i<230;i++)s+=`<circle cx="${(rnd()*3600-1500).toFixed()}" cy="${(rnd()*1700-1000).toFixed()}" r="${(rnd()*2.200+.8).toFixed(1)}" opacity="${(rnd()*.7+.2).toFixed(2)}"/>`;
  $('stars').innerHTML=s;
  let w='M-6000 930';for(let x=-6000;x<0;x+=120)w+='q30-14 60 0t60 0';$('wv').setAttribute('d',w+'V1100H-6000z');
  let p='';for(let x=-1500;x<-320;x+=60)p+=`M${x} 930V1000`;$('posts').setAttribute('d',p);
  let q='';for(const [x,y] of [[270,350],[70,510],[270,510],[70,670],[270,670],[70,830]])q+=`<rect class="c-pane" x="${x}" y="${y}" width="82" height="86" rx="4"/><rect class="lit l${x>200?0:y>600?1:2}" x="${x}" y="${y}" width="82" height="86" rx="4"/><path d="M${x+41} ${y}v86" stroke="#8fb0bb" stroke-width="5"/>`;
  $('panes').innerHTML=q;
  let c='',halos='';const five=[[1,2,1],[2,3,0],[0,3,1],[1,5,2]];
  const row=(xs,cls,windows)=>xs.forEach(([x,width,top],b)=>{
    c+=`<rect class="${cls}" x="${x}" y="${top}" width="${width}" height="${980-top}"/>`;
    if(!windows)return;
    const n=Math.floor((width-20)/46),gap=(width-n*26)/(n+1);
    for(let r=0;top+26+r*52<900;r++)for(let k=0;k<n;k++){
      const X=x+gap+k*(26+gap),Y=top+26+r*52,hit=five.some(f=>f[0]===b&&f[1]===r&&f[2]===k),u=rnd(),l=hit?3:u<.5?0:u<.8?1:2;
      c+=`<rect class="c-pane" x="${X}" y="${Y}" width="26" height="30" rx="2"/>`;
      if(hit||rnd()<.8)c+=`<rect class="lit l${l}" x="${X}" y="${Y}" width="26" height="30" rx="2"/>`;
      if(hit)halos+=`<circle class="halo o" cx="${X+13}" cy="${Y+15}" r="80" fill="url(#gl)"/>`;
    }
  });
  row([[430,130,470],[610,150,380],[800,120,300],[960,170,430],[1150,140,330],[1330,190,460],[1560,150,390]],'c-far');
  row([[470,150,560],[640,170,410],[830,140,620],[990,180,520],[1190,160,440],[1370,170,580],[1560,200,500]],'c-near',true);
  $('city').innerHTML=c+halos;
}

/* The words, and the listing they become */
const words=text=>text.replace(/\[(\w+)\|([^\]]+)\]|([^\s\[]+)/g,(m,k,t,w)=>k?`<span class="w f" data-k="${k}">${t}</span>`:`<span class="w">${w}</span>`);
const MIRIAM=T.miriamSays;
const CARD='<b><span data-f="rooms">'+T.d1+'</span></b><div class="row"><span data-f="floor">'+T.d2+'</span><span data-f="sun">'+T.d3+'</span><span data-f="sea">'+T.d4+'</span></div><div class="price"><bdi dir="ltr" data-f="price">₪2,800,000</bdi></div>';
const fill=()=>card.querySelectorAll('[data-f]').forEach(e=>e.classList.add('s'));
const speech=(name,text,attr='')=>`<p class="speech on" ${attr}><span class="who" lang="${LANG}" dir="${RTL?'rtl':'ltr'}">${name}</span>${words(text)}</p>`;
const talkBeats=(from,step=330)=>{ // one beat for each word on screen now
  const at=[];say.querySelectorAll('.w').forEach((e,i)=>at.push([from+i*step,()=>e.classList.add('s')]));return at;
};
const cls=(c,on=true)=>()=>stage.classList.toggle(c,on);
const line=(html,c='big')=>()=>say.insertAdjacentHTML('beforeend',`<p class="${c} on">${html}</p>`);
function fly(k){ // a piece of what she said leaves the sentence and lands in the listing
  return()=>{
    const from=say.querySelector(`[data-k="${k}"]`),to=card.querySelector(`[data-f="${k}"]`);
    if(calm||!from){to.classList.add('s');from?.classList.add('gone');return}
    const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),g=document.createElement('p');
    g.className='fly';g.textContent=from.textContent;g.style.cssText=`left:${a.left}px;top:${a.top}px;font-size:${getComputedStyle(from).fontSize};line-height:${a.height}px`;
    stage.append(g);from.classList.add('gone');
    const w=g.offsetWidth,z=Math.min(1,b.width/w),dx=b.left-a.left,dy=b.top-a.top,side=(dx>0?1:-1)*50;
    g.animate([{transform:'none'},{transform:`translate(${dx*.35+side}px,${dy*.3-34}px) scale(1.18)`,offset:.4},{transform:`translate(${dx}px,${dy}px) scale(${z})`}],{duration:1050,easing:'cubic-bezier(.45,0,.25,1)'}).onfinish=()=>{g.remove();to.classList.add('s')};
  };
}
function send(){ // the listing goes up into her window
  const v=view(),r=card.getBoundingClientRect(),x=(150-v.x)/v.w*innerWidth,y=(402-v.y)/v.h*innerHeight;
  card.style.transform=`translate(${x-r.left-r.width/2}px,${y-r.top-r.height/2}px) scale(.03)`;card.classList.add('sent');
}

const WIN=[50,335,200,140];
const SCENES=[
 {ms:6300,cam:[-150,190,700,830,.27,1],start(){return[[500,line(T.a1)],[3300,line(T.a2)]]}},
 {ms:7800,cam:[...WIN,.42,.86],start(){say.innerHTML=speech(T.tells,MIRIAM);return[[1300,cls('mtalk')],...talkBeats(1400,Math.min(480,5600/say.querySelectorAll('.w').length)),[7000,cls('mtalk',false)]]}},
 {ms:11800,cam:[...WIN,.33,.6],start(){
   say.innerHTML=speech(T.tells,MIRIAM);say.querySelectorAll('.w').forEach(e=>e.classList.add('s'));card.innerHTML=CARD;
   return[[200,()=>card.classList.add('up')],[1100,fly('rooms')],[1900,fly('floor')],[2700,fly('sun')],[3500,fly('sea')],
    [5400,()=>{say.innerHTML='<p class="speech on"><span class="who">'+T.missing+'</span>'+T.much+'</p>'}],
    [7200,()=>{say.insertAdjacentHTML('beforeend','<p class="speech on" style="margin-top:14px"><span class="who">'+T.miriam+'</span><span class="w f s" data-k="price">'+T.sum+'</span></p>');stage.classList.add('mtalk')}],
    [9000,()=>{stage.classList.remove('mtalk');fly('price')()}]]}},
 {ms:6800,cam:[...WIN,.33,.6],start(){
   card.innerHTML=CARD+'<span id="ok">'+T.ok+'</span>';fill();card.classList.add('up');
   return[[200,line(T.ok1)],[2200,()=>$('ok').classList.add('hit')],[2900,send],[3800,cls('flash')],[4000,line(T.live)]]},cam2:[4200,[-150,190,700,830,.27,1]]},
 {ms:10800,cam:[-690,700,280,310,.42,.88],start(){return[[700,line(T.eve)],
   [3900,()=>{say.innerHTML=speech(T.asks,'« Quatre pièces, du soleil le matin, et la mer. »','lang="fr" dir="ltr"')+'<p class="sub on">'+T.means+'</p>';
     const el=[...say.querySelectorAll('.w')];stage.classList.add('ctalk');let i=0;extra=el.map((e,n)=>[4500+n*400,()=>e.classList.add('s')])}],
   [9300,cls('ctalk',false)]]}},
 {ms:10800,cam:[-30,240,1010,780,.36,.95],start(){
   say.innerHTML='<div class="chips"></div>';const chip=t=>()=>say.firstChild.insertAdjacentHTML('beforeend',`<span class="on">${t}</span>`);
   const k=n=>cls('k'+n);
   return[[0,cls('city')],[2000,()=>{chip(T.c1)();k(1)()}],[3700,()=>{chip(T.c2)();k(2)()}],[5400,()=>{chip(T.c3)();k(3)()}],[6600,()=>{line(T.five)();k(4)()}],[8600,()=>{line(T.exact)();k(5)()}]]}},
 {ms:8400,cam:[-690,700,280,310,.36,.68],start(){
   card.innerHTML='<div lang="fr" dir="ltr" style="text-align:left"><b>4 pièces, 3e étage</b><div class="row"><span>Soleil le matin</span><span>Vue mer</span></div><div class="price">₪2,800,000</div><p class="ask">La vendeuse n’a rien dit du parking.</p></div>';
   return[[300,line(T.french)],[900,()=>card.classList.add('up')],[4300,line(T.guess)]]}},
 {ms:9800,cam:[-700,280,1000,740,.47,1],start(){
   say.innerHTML='<div class="chat"></div>';const b=(c,n,t)=>()=>say.firstChild.insertAdjacentHTML('beforeend',`<p class="${c} on"><small>${n}</small>${t}</p>`);
   return[[800,cls('arc')],[1900,b('cl',T.claire,T.see)],[4300,b('mi',T.miriam,T.come)],[7000,line(T.straight,'big after')]]}},
 {ms:9500,cam:[-150,190,700,830,.27,1],start(){return[[0,cls('day')],[700,line(T.sunday)],[4300,cls('guest')],[6200,line(T.sun)]]},cam2:[2600,[...WIN,.4,.86]]},
 {ms:4300,cam:[-330,190,1000,830,.4,.76],start(){stage.classList.add('day','guest');return[[300,line(T.e1)],[1300,line(T.e2)],[2300,line(T.e3)],[3300,()=>{$('end').hidden=false;$('foot').hidden=true;$('foot').style.display='none'}]]}},
];

const PACE=1.43; // how much faster the film runs than the moments written above: about a minute in all
const total=SCENES.reduce((a,s)=>a+s.ms,0);
let n=-1,t=0,beats=[],extra=null,paused=false,last=0,from=null,camAt=0,target;
$('bars').innerHTML=SCENES.map(()=>'<i></i>').join('');const bars=[...$('bars').children];
const box=([x,y,w,h,top,bottom])=>{const H=innerHeight*(bottom-top),z=Math.min(innerWidth/w,H/h);return{x:x+w/2,y:y+h/2-(innerHeight*(top+bottom)/2-innerHeight/2)/z,z}};
let cam=null;
const view=()=>({x:cam.x-innerWidth/2/cam.z,y:cam.y-innerHeight/2/cam.z,w:innerWidth/cam.z,h:innerHeight/cam.z});
const move=c=>{from=cam;target=c;camAt=0};
function go(i){
  if(i<0)i=0;if(i>=SCENES.length)return;
  n=i;t=0;extra=null;stage.querySelectorAll('.fly').forEach(e=>e.remove());
  stage.className='';say.innerHTML='';card.className='';card.style.transform='';
  $('end').hidden=true;$('foot').hidden=false;$('foot').style.display='';
  const s=SCENES[i];move(s.cam);beats=s.start().sort((a,b)=>a[0]-b[0]);if(s.cam2)beats.push([s.cam2[0],()=>move(s.cam2[1])]);beats.sort((a,b)=>a[0]-b[0]);
  if(calm){while(beats.length){beats.shift()[1]();if(extra){beats.push(...extra);extra=null}}t=s.ms}
  bars.forEach((b,k)=>b.style.setProperty('--p',k<i?1:0));
  if(i===SCENES.length-1)window.shCount?.('story_finished');
}
const ease=p=>p<.5?4*p*p*p:1-(-2*p+2)**3/2;
function step(d){
  if(!paused&&!calm){
    t+=d*PACE;while(beats.length&&beats[0][0]<=t){beats.shift()[1]();if(extra){beats.push(...extra);beats.sort((a,b)=>a[0]-b[0]);extra=null}}
  }
  const s=SCENES[n];bars[n].style.setProperty('--p',Math.min(1,t/s.ms));
  if(!calm){const rest=Math.ceil((total-SCENES.slice(0,n).reduce((a,x)=>a+x.ms,0)-Math.min(t,s.ms))/PACE/1000),word=!$('end').hidden||rest<1?'':T.left(Math.min(60,rest));if($('left').textContent!==word)$('left').textContent=word}
  camAt+=d;const to=box(target),p=calm||!from?1:ease(Math.min(1,camAt/2300));
  if(p===1){cam=to;const drift=1+Math.min(camAt,14000)*.000004;if(!calm)cam.z*=drift}
  else{const a=from;const z=Math.exp(Math.log(a.z)+(Math.log(to.z)-Math.log(a.z))*p),q=Math.abs(to.z-a.z)<1e-6?p:(1/a.z-1/z)/(1/a.z-1/to.z);cam={x:a.x+(to.x-a.x)*q,y:a.y+(to.y-a.y)*q,z}}
  const v=view();world.setAttribute('viewBox',`${v.x} ${v.y} ${v.w} ${v.h}`);
  if(!paused&&!calm&&t>=s.ms&&n<SCENES.length-1)go(n+1);
}
function frame(now){const d=Math.min(60,now-last);last=now;if(!window.manual)step(d);requestAnimationFrame(frame)}
const hold=v=>{paused=v;$('pause').textContent=v?T.resume:T.pause};
$('next').onclick=()=>{hold(false);go(n+1)};$('back').onclick=()=>{hold(false);go(t>2500||n===0?n:n-1)};
$('pause').onclick=()=>hold(!paused);$('again').onclick=()=>go(0);if(calm)$('pause').hidden=true;
addEventListener('keydown',e=>{if(e.key===(RTL?'ArrowLeft':'ArrowRight'))$('next').click();else if(e.key===(RTL?'ArrowRight':'ArrowLeft'))$('back').click();else if(e.key===' '&&!e.target.closest('button,a')){e.preventDefault();hold(!paused)}});
cam=box(SCENES[0].cam);cam.z*=.7;go(0);step(0);
requestAnimationFrame(x=>{last=x;frame(x)});
