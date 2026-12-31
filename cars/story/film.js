/* One film for every language. The page that loads it says which one, with lang on <html>, and only the words here change.
   To add a language: a block of words here, and a page like en/index.html. */
const WORDS={
 he:{sign:'למכירה',
  back:'אחורה',
  next:'קדימה',
  noDealers:'בלי סוחרים',
  pause:'עצירה',
  skip:'לדלג על הסיפור',
  toSite:'לאתר הרכבים',
  again:'לראות שוב',
  about:'סיפור להמחשה, ומספר רכב בדוי. האתר עצמו הוא אב־טיפוס.',
  signSize:'34',
  otherAt:'en/',
  otherCode:'en',
  other:'English',
  to1:'נעמי נפרדת מהאדומה הקטנה.',
  to2:'העגלה כבר לא נכנסת לתא המטען.',
  sell:'אני רוצה למכור את האוטו',
  ask:'בשמחה. מה מספר הרכב?',
  peek:'רגע, מציצים…',
  from:'ממאגרי משרד התחבורה',
  fills:'מספר אחד, והפרטים מתמלאים לבד.',
  hidden:'הקונים לא רואים את המספר.',
  crash:'את השאר רק את יודעת. היו תאונות?',
  pole:'שריטה בדלת. העמוד התחיל.',
  more:'רשמנו. קילומטרים, יד ומחיר?',
  nums:'78 אלף, יד 2, 41 אלף ₪',
  reads:'נעמי קוראת ומאשרת.',
  ok:'מאשרת',
  live:'רק עכשיו המודעה עולה.',
  bus:'איתי מפספס אוטובוס.',
  twice:'שוב.',
  first:'איתי מחפש רכב ראשון',
  wish:'״קטנה, חסכונית, עד 45 אלף. ושתהיה נחמדה.״',
  c3:'עד 45 אלף',
  c4:'נחמדה?',
  wink:'היא קרצה.',
  see:'אפשר לראות אותה מחר?',
  sure:'בטח. וקח אותה לבדיקה במכון, שתהיה רגוע.',
  scr:'והשריטה?',
  incl:'כלולה במחיר.',
  road:'אחרי הבדיקה, יוצאים לדרך.',
  straight:'ישר מנעמי לאיתי. <mark>בלי סוחרים.</mark>',
  e1:'מספר רכב.',
  e2:'כמה שאלות.',
  e3:'<mark>ובעלים חדשים.</mark>',
  c1:'קטנה',
  c2:'חסכונית',
  site:'רכב מהבעלים',
  naomi:'נעמי',
  itai:'איתי',
  d_car:'קיה פיקנטו, 2018',
  d_color:'אדום',
  d_test:'טסט עד 5.2027',
  d_km:'78,000 ק״מ',
  d_hand:'יד 2',
  d_scratch:'שריטה בדלת',
  resume:'להמשיך',
  left:n=>n===1?'עוד שנייה':`עוד ${n} שניות`},
 en:{sign:'FOR SALE',
  back:'Back',
  next:'Next',
  noDealers:'No dealers',
  pause:'Pause',
  skip:'Skip the story',
  toSite:'See the cars',
  again:'Watch again',
  about:'A story for illustration, with a made-up plate. The site itself is a prototype.',
  signSize:'27',
  otherAt:'../',
  otherCode:'he',
  other:'עברית',
  to1:'Naomi is saying goodbye to Little Red.',
  to2:'The stroller no longer fits in the trunk.',
  sell:'I want to sell my car',
  ask:'Happy to help. What’s the plate number?',
  peek:'One second, taking a peek…',
  from:'From the Ministry of Transport’s records',
  fills:'One number, and the details fill themselves in.',
  hidden:'Buyers never see the plate.',
  crash:'The rest only you know. Any accidents?',
  pole:'A door scratch. The pole started it.',
  more:'Got it. Km, owner, price?',
  nums:'78K km, 2nd owner, ₪41K',
  reads:'Naomi reads it and approves.',
  ok:'Approve',
  live:'Only now does the listing go live.',
  bus:'Itai misses his bus.',
  twice:'Again.',
  first:'Itai wants a first car',
  wish:'“Small, cheap to run, up to 45 thousand. And nice.”',
  c3:'Up to ₪45,000',
  c4:'Nice?',
  wink:'She winked.',
  see:'Can I see her tomorrow?',
  sure:'Sure. And have her inspected first, so you can relax.',
  scr:'And the scratch?',
  incl:'Included in the price.',
  road:'After the inspection, off they go.',
  straight:'Straight from Naomi to Itai. <mark>No dealers.</mark>',
  e1:'One plate number.',
  e2:'A few questions.',
  e3:'<mark>And a new owner.</mark>',
  c1:'Small',
  c2:'Cheap to run',
  site:'Cars by Owners',
  naomi:'Naomi',
  itai:'Itai',
  d_car:'Kia Picanto, 2018',
  d_color:'Red',
  d_test:'Test to 5.2027',
  d_km:'78,000 km',
  d_hand:'2nd owner',
  d_scratch:'Door scratch',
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
</defs>
<rect x="-6000" y="-3000" width="12000" height="4000" fill="url(#gn)"/>
<g id="stars" fill="#fff"></g>
<rect id="daysky" x="-6000" y="-3000" width="12000" height="4000" fill="url(#gd)"/>
<g id="sun"><circle cx="60" cy="560" r="330" fill="url(#gl)" opacity=".6"/><circle cx="60" cy="560" r="62" fill="#ffb53d"/></g>
<g id="city"></g>
<path class="c-land" d="M-6000 930H6000V4000H-6000z"/>
<path class="c-side" d="M-6000 960H6000v16H-6000z"/>
<path class="c-road" d="M-6000 976H6000V1130H-6000z"/><g id="dashes"></g>
<g id="house"><path class="c-wall" d="M640 600h330v360H640z"/><path class="c-side" d="M936 600h34v360h-34z"/><path class="c-roof" d="M622 604L700 530h210l78 74z"/>
<path class="c-pane" d="M676 650h70v64h-70zM860 650h52v64h-52zM860 790h52v70h-52z"/><path d="M711 650v64M676 682h70M860 682h52M886 650v64M886 790v70" stroke="#8fb0bb" stroke-width="4"/><path fill="#0f766e" d="M680 960V830a36 36 0 0 1 72 0v130z"/><circle cx="738" cy="892" r="4" fill="#ffc75c"/><path d="M784 860q18-34 36 0M784 860h36l-5 30h-26z" fill="#e4694a"/></g>
<g id="trees"></g>
<g id="lot"></g>
<g id="stop"><path d="M-1290 960V700M-1070 960V700" stroke="#7f9dab" stroke-width="8"/><path fill="#0f766e" d="M-1316 686h272v18h-272z"/><path d="M-1282 716h204v170h-204z" fill="#bfe0e6" opacity=".22"/><path fill="#a5642c" d="M-1270 896h110v11h-110z"/><path d="M-1258 906v54M-1172 906v54" stroke="#6b4a33" stroke-width="7"/><path d="M-1020 960V730" stroke="#7f9dab" stroke-width="7"/><rect x="-1052" y="690" width="64" height="64" rx="12" fill="#ffc75c"/><path d="M-1038 712h36v22h-36zM-1033 738h6M-1013 738h6" stroke="#083c4d" stroke-width="5" fill="none"/></g>
<g class="itai" transform="translate(-1120 826) scale(1.02)"><path d="M-10 78v44M10 78v44" stroke="#26303d" stroke-width="13"/><path d="M-20 126h17M3 126h17" stroke="#fff" stroke-width="9" stroke-linecap="round"/><rect x="8" y="2" width="28" height="50" rx="12" fill="#e4694a"/><path d="M-28 84V24q0-21 22-23H7q21 2 21 23v60z" fill="#3b82c4"/><path d="M-6-8H6V3q-6 5-12 0z" fill="#c98f66"/><circle cy="-20" r="16" fill="#e0a87e"/><path d="M-17-20q-3-20 17-20 21 0 17 21-5-8-12-9-12 3-22 8z" fill="#2a1a14"/><g class="eyes" fill="#33241c"><circle cx="-6" cy="-17" r="1.900"/><circle cx="6" cy="-17" r="1.900"/></g><path class="mouth" id="sad" d="M-5-8q5-5 10 0" fill="none" stroke="#8d3b33" stroke-width="2" stroke-linecap="round"/><path class="mouth" id="glad" d="M-6-11q6 8 12 0z" fill="#a8433a"/><path class="arm" d="M-24 30Q-42 44-26 58" fill="none" stroke="#3271ab" stroke-width="11" stroke-linecap="round"/><rect x="-30" y="44" width="10" height="19" rx="2" fill="#083c4d"/></g>
<g id="bus"><g transform="translate(-1010 0)"><rect x="-300" y="770" width="470" height="196" rx="24" fill="#2f9e6e"/><path d="M-300 880h470v14h-470z" fill="#fff" opacity=".85"/><path d="M-280 796h70v66h-70zM-196 796h70v66h-70zM-112 796h70v66h-70zM-28 796h70v66h-70zM56 796h70v66H56z" fill="#ffe9b0"/><circle cx="-210" cy="972" r="32" fill="#13283b"/><circle cx="-210" cy="972" r="13" fill="#cfd6dc"/><circle cx="86" cy="972" r="32" fill="#13283b"/><circle cx="86" cy="972" r="13" fill="#cfd6dc"/></g></g>
<g id="splash" fill="#8fd0e8"><path d="M-1190 975q-20-70-40-86 44 14 56 52-2-60 14-96 6 50 16 80 14-46 48-66-16 40-22 66 24-28 52-34-34 30-46 84z"/><circle cx="-1226" cy="862" r="6"/><circle cx="-1152" cy="836" r="7"/><circle cx="-1070" cy="860" r="5"/></g>
<g id="hero"></g>
<g id="scan"><rect x="70" y="984" width="260" height="7" rx="3" fill="#ffc75c"/><rect x="70" y="962" width="260" height="50" fill="url(#gl)" opacity=".5"/></g>
<g id="sign"><path d="M200 800v26" stroke="#7a4a20" stroke-width="5"/><rect x="126" y="744" width="148" height="60" rx="12" fill="#fff" stroke="#e4694a" stroke-width="5"/><text x="200" y="786" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="${T.signSize}" fill="#e4694a">${T.sign}</text></g>
<g class="naomi" transform="translate(404 826) scale(1.02)"><path d="M-9 90v32M9 90v32" stroke="#c98f66" stroke-width="10"/><path d="M-20 126h17M3 126h17" stroke="#fff" stroke-width="9" stroke-linecap="round"/><g fill="#5b2e1e"><circle cx="-14" cy="-24" r="12"/><circle cx="14" cy="-24" r="12"/><circle cy="-36" r="14"/><circle cx="-17" cy="-9" r="10"/><circle cx="17" cy="-9" r="10"/></g><path d="M-34 98L-24 22Q-22 2-6 1H6q16 1 18 21l10 76z" fill="#0f766e"/><path d="M-6-8H6V3q-6 5-12 0z" fill="#d99f78"/><circle cy="-20" r="15.500" fill="#f2c6a2"/><path d="M-15-24q3-14 15-14t15 14q-7-2-10-6-9 7-20 6z" fill="#5b2e1e"/><g class="eyes" fill="#33241c"><circle cx="-6" cy="-18" r="1.900"/><circle cx="6" cy="-18" r="1.900"/></g><path class="mouth" d="M-5-11q5 6 10 0z" fill="#a8433a"/><circle cx="11" cy="-12" r="2.600" fill="#ee9a80" opacity=".7"/><circle cx="-11" cy="-12" r="2.600" fill="#ee9a80" opacity=".7"/>
<g class="arm"><path d="M-22 28Q-46 34-34 12" fill="none" stroke="#0b6059" stroke-width="10" stroke-linecap="round"/><rect x="-41" y="-10" width="10" height="20" rx="2" transform="rotate(-10 -36 0)" fill="#083c4d"/><circle cx="-34" cy="10" r="5" fill="#f2c6a2"/></g><g class="armup"><path d="M-22 26Q-44 8-42-18" fill="none" stroke="#0b6059" stroke-width="10" stroke-linecap="round"/><circle cx="-42" cy="-22" r="7" fill="#f2c6a2"/></g></g>
<g transform="translate(520 0)"><path d="M-62 838q-12-8-6-20" stroke="#26303d" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-62 838L-28 906" stroke="#26303d" stroke-width="6"/><path d="M-46 874h92q-4 44-46 44t-46-44z" fill="#ffc75c"/><path d="M0 874V824q46 2 46 50z" fill="#e4a93a"/><circle cx="-16" cy="862" r="14" fill="#f2c6a2"/><path d="M-30 858q4-16 18-12" stroke="#5b2e1e" stroke-width="4" fill="none"/><g class="eyes" fill="#33241c"><circle cx="-21" cy="862" r="1.700"/><circle cx="-12" cy="862" r="1.700"/></g><path d="M-20 868q4 4 8 0" stroke="#a8433a" stroke-width="1.800" fill="none"/><path d="M-22 916l-10 28M22 916l10 28" stroke="#26303d" stroke-width="5"/><circle cx="-32" cy="946" r="14" fill="none" stroke="#26303d" stroke-width="6"/><circle cx="32" cy="946" r="14" fill="none" stroke="#26303d" stroke-width="6"/></g>
<g id="side"><g transform="translate(200 1012)"><path d="M-148-24v-40q0-22 26-26l34-6 44-48q9-10 24-10H60q18 0 28 12l34 44 12 4q14 5 14 24v46z" fill="#e4492f"/><path d="M-70-96l36-40q6-6 14-6h12v46zM6-96v-46h50q10 0 16 8l28 38z" fill="#cfeef4"/><g transform="translate(-22-104) scale(.95)"><circle cy="-10" r="15" fill="#e0a87e"/><path d="M-16-10q-3-19 16-19 20 0 16 20-5-8-11-8-11 3-21 7z" fill="#2a1a14"/><circle cx="-8" cy="-9" r="1.900" fill="#33241c"/><path d="M-12-3q5 6 9 0z" fill="#a8433a"/></g><path d="M-70-96H-8M6-96h94" stroke="#b93420" stroke-width="5"/><path d="M-2-92v66" stroke="#b93420" stroke-width="3"/><path d="M8-74h20" stroke="#b93420" stroke-width="5" stroke-linecap="round"/><circle cx="-134" cy="-60" r="13" fill="#fff"/><circle cx="-138" cy="-60" r="6" fill="#13283b"/><path d="M-146-38q8 8 20 4" stroke="#7d1f12" stroke-width="4" fill="none" stroke-linecap="round"/><g class="wheel"><circle cx="-88" cy="-22" r="27" fill="#13283b"/><path d="M-88-40v36M-106-22h36" stroke="#cfeef4" stroke-width="7"/></g><g class="wheel"><circle cx="86" cy="-22" r="27" fill="#13283b"/><path d="M86-40v36M68-22h36" stroke="#cfeef4" stroke-width="7"/></g></g></g>
<g id="rain" stroke="#bfe0f2" stroke-width="3" stroke-linecap="round"><g><path id="drops" fill="none"/></g></g>
</svg>
<div class="scrim n"></div><div class="scrim d"></div>
<div id="say" aria-live="polite"></div>
<div id="card"></div>
<button class="nav" id="back" aria-label="${T.back}"></button><button class="nav" id="next" aria-label="${T.next}"></button>
<div id="bars" aria-hidden="true"></div>
<div id="top"><b>${T.noDealers}</b><span id="left" role="timer" aria-live="off"></span></div>
<div id="foot"><button id="pause">${T.pause}</button><a class="tongue" href="${T.otherAt}" lang="${T.otherCode}" hreflang="${T.otherCode}">${T.other}</a><a href="https://cars.shaarhq.com/?lang=${LANG}&amp;story=seen" data-count="story_skipped">${T.skip}</a></div>
<div id="end" hidden><a href="https://cars.shaarhq.com/?lang=${LANG}&amp;story=seen" data-count="story_to_page">${T.toSite}</a><button id="again">${T.again}</button><p>${T.about}</p></div>
</div>`);
/* A short film in one drawn world. Each scene says where the camera goes, what is on at its start, and what happens at which moment (at).
   A clock that can stop drives it, so pausing, going back and going on always work. A tap on the far side goes on, and on the near side goes back.
   Camera: the box x,y,w,h of the world is fitted into the part of the screen between top and bottom (0 to 1). */
const $=id=>document.getElementById(id),stage=$('stage'),world=$('world'),say=$('say'),card=$('card');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* A car seen from the front. Its headlights are eyes: lids close when it sleeps. */
const front=(x,y,c,{cls='',z=1,plate=''}={})=>`<g class="car ${cls}" transform="translate(${x} ${y}) scale(${z})"><g class="sit"><path class="beam" d="M-66-74L-190 90H-10zM66-74L10 90h180z" fill="#ffe28a"/><path d="M-94-30h34V0h-34zM60-30h34V0H60z" fill="#13283b"/><path d="M-78-108L-58-164q5-15 20-15h76q15 0 20 15l20 56z" fill="${c}"/><path d="M-62-110l15-47q3-9 12-9h70q9 0 12 9l15 47z" fill="#cfeef4"/><path d="M-30-166l-22 56h20l22-56z" fill="#fff" opacity=".5"/><ellipse cx="-92" cy="-116" rx="15" ry="11" fill="${c}"/><ellipse cx="92" cy="-116" rx="15" ry="11" fill="${c}"/><path d="M-106-26v-58q0-28 30-30H76q30 2 30 30v58q0 10-10 10H-96q-10 0-10-10z" fill="${c}"/><path d="M-106-38h212v12q0 10-10 10H-96q-10 0-10-10z" fill="#13283b" opacity=".28"/>
<circle cx="-66" cy="-76" r="22" fill="#fff"/><circle cx="66" cy="-76" r="22" fill="#fff"/><g class="pupil" fill="#13283b"><circle cx="-64" cy="-74" r="10"/><circle cx="64" cy="-74" r="10"/><circle cx="-60" cy="-79" r="3.500" fill="#fff"/><circle cx="68" cy="-79" r="3.500" fill="#fff"/></g><circle class="lid one" cx="-66" cy="-76" r="23" fill="${c}" stroke="#0003" stroke-width="3"/><circle class="lid" cx="66" cy="-76" r="23" fill="${c}" stroke="#0003" stroke-width="3"/><path d="M-24-66q24 20 48 0" stroke="#0007" stroke-width="5" fill="none" stroke-linecap="round"/>
<rect x="-44" y="-40" width="88" height="21" rx="4" fill="#ffd23f" stroke="#111" stroke-width="2"/><path d="M-43-39h11v19h-11z" fill="#1c4fa0"/>${plate?`<text x="6" y="-23.500" text-anchor="middle" direction="ltr" font-family="Rubik,sans-serif" font-weight="700" font-size="13" textLength="68" lengthAdjust="spacingAndGlyphs" fill="#111" class="num">${plate}</text><path class="hid" d="M-24-30h60" stroke="#111" stroke-width="5" stroke-dasharray="7 5"/>`:'<path d="M-24-30h60" stroke="#111" stroke-width="5" stroke-dasharray="7 5"/>'}</g><g class="zz" fill="#fff" font-family="Rubik,sans-serif" font-weight="800"><text x="84" y="-150" font-size="34">z</text><text x="106" y="-178" font-size="24">z</text></g></g>`;
const PLATE='012-34-567'; // no real plate begins with 0
{
  let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  let a='';for(let i=0;i<230;i++)a+=`<circle cx="${(rnd()*6000-2600).toFixed()}" cy="${(rnd()*1500-900).toFixed()}" r="${(rnd()*2.200+.8).toFixed(1)}" opacity="${(rnd()*.7+.2).toFixed(2)}"/>`;$('stars').innerHTML=a;
  let c='';for(let x=-2600;x<3600;){const w=110+rnd()*90,h=120+rnd()*190;c+=`<rect class="${rnd()<.5?'c-far':'c-near'}" x="${x.toFixed()}" y="${(935-h).toFixed()}" width="${w.toFixed()}" height="${h.toFixed()}"/>`;x+=w+rnd()*50}$('city').innerHTML=c;
  let d='';for(let x=-2600;x<3600;x+=130)d+=`<rect class="c-line" x="${x}" y="1078" width="70" height="8" rx="4"/>`;$('dashes').innerHTML=d;
  let t='';for(const x of [-1500,-820,-420,-60,1060,1330])t+=`<path d="M${x} 960V830" stroke="#7a4a20" stroke-width="13"/><circle class="c-leaf" cx="${x}" cy="780" r="66"/><circle class="c-leaf" cx="${x-42}" cy="816" r="42"/><circle class="c-leaf" cx="${x+44}" cy="812" r="44"/>`;$('trees').innerHTML=t;
  let r='';for(let i=0;i<150;i++){const x=(rnd()*1700-2000).toFixed(),y=(rnd()*1100-100).toFixed();r+=`M${x} ${y}l-7 28`}$('drops').setAttribute('d',r);
  $('hero').innerHTML=front(200,1012,'#e4492f',{cls:'red',plate:PLATE});
  /* The car park: when each car falls asleep is written on it. The red one never does. */
  const park=[['#3b82c4',2],['#8f6bb8',1],['#4c8f52',3],['#d9a441',1],['#5b7083',2],['#e4492f',0],['#cf6f9a',1],['#2f8f9d',3],['#7a5a45',2]];
  $('lot').innerHTML='<path d="M1700 470H3700V1040H1700z" fill="#2c4354"/>'+park.map(([k,n],i)=>front(2300+i%3*320,640+(i/3|0)*195,k,{cls:n?`s${n}`:'red',z:.92+(i/3|0)*.08})).join('');
}

/* The words, and the listing they become */
const words=text=>text.replace(/([^\s]+)/g,'<span class="w">$1</span>');
const CARD=`<b><span data-f="car">${T.d_car}</span></b><div class="row"><span data-f="color">${T.d_color}</span><span data-f="test">${T.d_test}</span><span data-f="km">${T.d_km}</span><span data-f="hand">${T.d_hand}</span><span data-f="scratch">${T.d_scratch}</span></div><div class="price"><bdi dir="ltr" data-f="price">₪41,000</bdi></div>`;
const fill=(...ks)=>card.querySelectorAll('[data-f]').forEach(e=>{if(!ks.length||ks.includes(e.dataset.f))e.classList.add('s')});
const cls=(c,on=true)=>()=>stage.classList.toggle(c,on);
const all=(...cs)=>stage.classList.add(...cs);
const line=(html,c='big')=>()=>say.insertAdjacentHTML('beforeend',`<p class="${c} on">${html}</p>`);
function fly(k,src){ // a detail leaves what is on the screen and lands in the listing
  return()=>{
    const from=say.querySelector(src),to=card.querySelector(`[data-f="${k}"]`);
    if(calm||!from){to.classList.add('s');return}
    const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),g=document.createElement('p');
    g.className='fly';g.textContent=to.textContent;g.style.fontSize=getComputedStyle(to).fontSize;stage.append(g);
    const w=g.offsetWidth,h=g.offsetHeight,x=a.left+a.width/2-w/2,y=a.top+a.height/2-h/2,dx=b.left+b.width/2-w/2-x,dy=b.top+b.height/2-h/2-y;
    g.style.left=x+'px';g.style.top=y+'px';
    g.animate([{transform:'scale(.4)',opacity:0},{transform:`translate(${dx*.3}px,${dy*.25}px) scale(1.25)`,opacity:1,offset:.4},{transform:`translate(${dx}px,${dy}px)`,opacity:1}],{duration:950,easing:'cubic-bezier(.45,0,.25,1)'}).onfinish=()=>{g.remove();to.classList.add('s')};
  };
}
function send(){ // the listing goes to the car
  const v=view(),r=card.getBoundingClientRect(),x=(200-v.x)/v.w*innerWidth,y=(920-v.y)/v.h*innerHeight;
  card.style.transform=`translate(${x-r.left-r.width/2}px,${y-r.top-r.height/2}px) scale(.03)`;card.classList.add('sent');
}
/* The chat keeps what fits: the oldest message leaves when a new one needs its place */
const chat=(max=4)=>{say.innerHTML='<div class="chat"></div>';const box=say.firstChild;
  const add=(c,n,t)=>{box.querySelector('.typing')?.remove();while(box.children.length>=max)box.firstChild.remove();box.insertAdjacentHTML('beforeend',`<p class="${c} on">${n?`<small>${n}</small>`:''}${t}</p>`)};
  return{say:(c,n,t)=>()=>add(c,n,t),dots:()=>add('site typing','','<span class="dots"><i></i><i></i><i></i></span>')}};
const WAVES='<span class="voice">'+[9,16,22,12,19,8,15,21,11].map(h=>`<i style="height:${h}px"></i>`).join('')+'</span>';
const TAG=`<span class="plate"><span>${PLATE}</span></span>`,SITE=T.site;

const YARD=[70,740,530,330,.3,.93],DUO=[80,790,400,250];
const SCENES=[
 {ms:6800,cam:YARD,start(){all('day');return[[500,line(T.to1)],[2600,cls('look')],[3400,line(T.to2)]]}},
 {ms:9200,cam:[...DUO,.52,.92],start(){all('day','look');const c=chat();return[
   [500,cls('ntalk')],[600,c.say('me',T.naomi,T.sell)],[1900,cls('ntalk',false)],[2200,c.dots],[3300,c.say('site',SITE,T.ask)],[5400,c.say('me',T.naomi,TAG)],[6500,c.dots],[7500,c.say('site',SITE,T.peek)],[7700,cls('look',false)],[7700,cls('up')]]}},
 {ms:11800,cam:[60,810,280,215,.37,.62],start(){
   all('day','up');say.innerHTML=`<p class="on"><span class="plate large" id="pl"><span>${PLATE}</span></span></p>`;card.innerHTML=CARD+`<p class="src">${T.from}</p>`;
   return[[300,cls('scan')],[700,()=>card.classList.add('up')],[2000,fly('car','#pl')],[3100,fly('color','#pl')],[4200,fly('test','#pl')],[4600,cls('hop')],[4700,cls('up',false)],[5600,line(T.fills,'speech after')],
     [8300,()=>{$('pl').classList.add('shut');stage.classList.add('shut');say.lastChild.remove();line(T.hidden,'speech after')()}]]}},
 {ms:16800,cam:[...DUO,.49,.68],start(){
   all('day','shut');const c=chat(3);card.innerHTML=CARD;fill('car','color','test');card.classList.add('up');
   return[[300,c.say('site',SITE,T.crash)],[2700,cls('ntalk')],[2800,c.say('me',T.naomi,T.pole)],[3000,cls('look')],[4400,cls('ntalk',false)],[5000,fly('scratch','.me:last-child')],
     [6500,c.dots],[7500,c.say('site',SITE,T.more)],[9500,cls('ntalk')],[9600,c.say('me',T.naomi,WAVES+T.nums)],[12000,cls('ntalk',false)],[12200,fly('km','.me:last-child')],[13000,fly('hand','.me:last-child')],[13800,fly('price','.me:last-child')]]}},
 {ms:7600,cam:[...DUO,.36,.58],start(){
   all('day','shut');card.innerHTML=CARD+`<span id="ok">${T.ok}</span>`;fill();card.classList.add('up');
   return[[200,line(T.reads)],[2300,()=>$('ok').classList.add('hit')],[3000,send],[4100,cls('sale')],[4200,cls('hop')],[4500,line(T.live)]]},cam2:[3900,[40,720,420,310,.38,.93]]},
 {ms:10600,cam:[-1330,660,420,350,.44,.93],start(){all('rain','bus');return[[300,line(T.bus)],[1300,cls('busgone')],[3000,line(T.twice)],
   [5000,()=>{say.innerHTML=`<p class="speech on"><span class="who">${T.first}</span>${words(T.wish)}</p>`;all('italk');extra=[...say.querySelectorAll('.w')].map((e,i)=>[5300+i*330,()=>e.classList.add('s')])}],[8700,cls('italk',false)]]}},
 {ms:11600,cam:[2170,450,900,600,.33,.93],start(){
   say.innerHTML='<div class="chips"></div>';const chip=t=>()=>say.firstChild.insertAdjacentHTML('beforeend',`<span class="on">${t}</span>`),sleep=n=>()=>world.querySelectorAll('.s'+n).forEach(e=>e.classList.add('asleep'));
   world.querySelectorAll('.asleep').forEach(e=>e.classList.remove('asleep'));
   return[[1500,chip(T.c1)],[1700,sleep(1)],[3300,chip(T.c2)],[3500,sleep(2)],[5100,chip(T.c3)],[5300,sleep(3)],[6300,cls('lights')],[6900,chip(T.c4)],[8300,cls('wink')],[8500,line(T.wink)],[9300,cls('wink',false)]]},cam2:[6600,[2750,640,380,240,.44,.86]]},
 {ms:9800,cam:[-1330,660,420,350,.56,.95],start(){all('happy');const c=chat();
   return[[500,c.say('it',T.itai,T.see)],[2700,c.say('me',T.naomi,T.sure)],[5600,c.say('it',T.itai,T.scr)],[7000,c.say('me',T.naomi,T.incl)]]}},
 {ms:9000,cam:YARD,start(){all('day','drive');return[[500,line(T.road)],[3800,line(T.straight)]]},cam2:[1700,[-160,700,760,370,.3,.93]]},
 {ms:4600,cam:[70,640,900,420,.42,.76],start(){all('day','drive');return[[200,line(T.e1)],[1200,line(T.e2)],[2200,line(T.e3)],[3400,()=>{$('end').hidden=false;$('foot').hidden=true;$('foot').style.display='none'}]]}},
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
  if(!calm){const rest=Math.ceil((total-SCENES.slice(0,n).reduce((a,x)=>a+x.ms,0)-Math.min(t,s.ms))/PACE/1000),word=!$('end').hidden||rest<1?'':T.left(rest);if($('left').textContent!==word)$('left').textContent=word}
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
