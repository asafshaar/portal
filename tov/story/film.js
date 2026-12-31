/* One film for every language. The page that loads it says which one, with lang on <html>, and only the words here change.
   To add a language: a block of words here, and a page like en/index.html. */
const WORDS={
 he:{voice:'קריינות',
  spoken:['השמש עוד מעט שוקעת. ולתפילת מנחה חסר אחד.','אליהו מדווח: מנחה, חסר אחד. משפט אחד, מהמקום. בלי להתקין, ובלי להירשם.','והדיווח כבר על המפה.','שתי דקות משם, דניאל חוזר מהמכולת. הוא רואה: חסר אחד למנחה. אני בדרך!','הוא רץ. גם הבגט.','עשרה.','ועכשיו המפה אומרת רק: יש מניין. בלי שמות, ובלי מי.','וזה לא רק תפילות. יריד ספרים, הופעה ברחוב, הפגנה, כביש חסום. כל מה שקורה, ממי שנמצא שם.','הזמן עבר? הדיווח נמחק.','מחר באותה שעה? תלוי. כמה יהיו חסרים?','מה קורה כאן? משפט אחד. ומישהו בא.'],
  back:'אחורה',
  next:'קדימה',
  badge:'בלי הרשמה',
  pause:'עצירה',
  resume:'להמשיך',
  skip:'לדלג על הסיפור',
  toSite:'למפה',
  again:'לראות שוב',
  share:'שתפו',
  copied:'הקישור הועתק',
  shareText:'חסר אחד. סרטון של דקה:',
  about:'סיפור להמחשה. האתר הוא גרסת ניסיון.',
  otherAt:'en/',
  otherCode:'en',
  other:'English',
  a1:'השמש עוד מעט שוקעת.',
  a2:'ולמנחה חסר אחד.',
  eli:'אליהו מדווח',
  report:'״מנחה, חסר אחד.״',
  k1:'תפילה',
  k2:'חסר אחד',
  k3:'כאן, עכשיו',
  send:'לשלוח',
  b1:'משפט אחד, מהמקום.',
  b2:'בלי להתקין, בלי להירשם.',
  c1:'והדיווח על המפה.',
  d1:'שתי דקות משם, דניאל חוזר מהמכולת.',
  near:'חסר אחד למנחה',
  far:'דווח לפני דקה',
  until:'יש ניווט לשם',
  coming:'אני בדרך',
  e1:'הוא רץ.',
  e2:'גם הבגט.',
  f1:'עשרה.',
  f2:'ועכשיו המפה אומרת רק: יש מניין.',
  f3:'בלי שמות, ובלי מי.',
  pMiss:'חסר אחד',
  pFull:'יש מניין',
  pFair:'יריד ספרים',
  pMusic:'הופעה ברחוב',
  pProtest:'הפגנה, לא מאומת',
  pRoad:'כביש חסום',
  g1:'וזה לא רק תפילות.',
  g2:'כל מה שקורה, ממי שנמצא שם.',
  h1:'הזמן עבר? הדיווח נמחק.',
  i1:'מחר באותה שעה?',
  i2:'תלוי. כמה יהיו חסרים?',
  elin:'אליהו',
  dan:'דניאל',
  z1:'מה קורה כאן?',
  z2:'משפט אחד.',
  z3:'<mark>ומישהו בא.</mark>',
  left:n=>n===1?'עוד שנייה':`עוד ${n} שניות`},
 en:{voice:'Narration',
  spoken:['The sun is about to set. Prayer needs ten. One is missing.','Eliyahu reports: afternoon prayer, one missing. One sentence, from the place. Nothing to install, no sign-up.','And it is on the map.','Two minutes away, Daniel is walking home with the groceries. He sees it: one missing for prayer. On my way!','He runs. So does the baguette.','Ten.','Now the map says only: they have ten. No names, no faces.','And it is not only prayers. A book fair, street music, a protest, a closed road. All from people who are there.','Time is up? The report is deleted.','Same time tomorrow? Depends. How many will be missing?','What is happening here? One sentence. And someone comes.'],
  back:'Back',
  next:'Next',
  badge:'No sign-up',
  pause:'Pause',
  resume:'Resume',
  skip:'Skip the story',
  toSite:'Open the map',
  again:'Watch again',
  share:'Share',
  copied:'Link copied',
  shareText:'One missing. A one-minute film:',
  about:'A story for illustration. The site is a trial version, in Hebrew for now.',
  otherAt:'../',
  otherCode:'he',
  other:'עברית',
  a1:'The sun is about to set.',
  a2:'Prayer needs ten. One is missing.',
  eli:'Eliyahu reports',
  report:'“Afternoon prayer, one missing.”',
  k1:'Prayer',
  k2:'One missing',
  k3:'Here, now',
  send:'Send',
  b1:'One sentence, from the place.',
  b2:'Nothing to install, no sign-up.',
  c1:'And it is on the map.',
  d1:'Two minutes away, Daniel is walking home with the groceries.',
  near:'One missing for prayer',
  far:'Reported a minute ago',
  until:'Directions',
  coming:'On my way',
  e1:'He runs.',
  e2:'So does the baguette.',
  f1:'Ten.',
  f2:'Now the map says only: they have ten.',
  f3:'No names, no faces.',
  pMiss:'One missing',
  pFull:'They have ten',
  pFair:'Book fair',
  pMusic:'Street music',
  pProtest:'Protest, unconfirmed',
  pRoad:'Road closed',
  g1:'And it is not only prayers.',
  g2:'All from people who are there.',
  h1:'Time is up? The report is deleted.',
  i1:'Same time tomorrow?',
  i2:'Depends. How many will be missing?',
  elin:'Eliyahu',
  dan:'Daniel',
  z1:'What is happening here?',
  z2:'One sentence.',
  z3:'<mark>And someone comes.</mark>',
  left:n=>n===1?'1 more second':`${n} seconds left`}
};
const LANG=document.documentElement.lang,T=WORDS[LANG],RTL=document.documentElement.dir==='rtl';
document.body.insertAdjacentHTML('afterbegin',`<div id="stage">
<svg id="world" aria-hidden="true" preserveAspectRatio="none">
<defs>
<linearGradient id="gn" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#0b2239"/><stop offset=".78" stop-color="#2a4a73"/><stop offset=".84" stop-color="#6b5a7c"/><stop offset=".86" stop-color="#d98a6c"/></linearGradient>
<linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#a9dbe6"/><stop offset=".76" stop-color="#d9ecea"/><stop offset=".85" stop-color="#ffd59a"/></linearGradient>
<radialGradient id="gl"><stop offset="0" stop-color="#ffd37d" stop-opacity=".95"/><stop offset=".35" stop-color="#ffb53d" stop-opacity=".45"/><stop offset="1" stop-color="#ffb53d" stop-opacity="0"/></radialGradient>
<linearGradient id="gk" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#5f6fae"/><stop offset=".79" stop-color="#d58c9c"/><stop offset=".855" stop-color="#ffb870"/></linearGradient></defs>
<rect x="-6000" y="-5000" width="12000" height="7000" fill="url(#gn)"/>
<g id="stars" fill="#fff"></g>
<rect id="daysky" x="-6000" y="-5000" width="12000" height="7000" fill="url(#gd)"/><rect id="dusk" x="-6000" y="-5000" width="12000" height="7000" fill="url(#gk)"/>
<g id="sun"><circle cx="-330" cy="700" r="330" fill="url(#gl)" opacity=".7"/><circle cx="-330" cy="700" r="76" fill="#ff9a4d"/></g>
<g id="city"></g>
<g transform="translate(-520 -3000)"><rect x="-4000" y="-1200" width="9000" height="3000" fill="#EEEBE3"/><path d="M-4000-1200H290V0H-4000zM-4000 1560H290v240H-4000zM-4000 0H20V1560H-4000z" fill="#a9d5e6"/><path d="M0 0H290q-60 260 10 520t-30 560 20 480H0z" fill="#a9d5e6"/><path class="wave" d="M-80 300q20-14 40 0t40 0 40 0 40 0 40 0 40 0M-80 820q20-14 40 0t40 0 40 0 40 0 40 0 40 0M-80 1240q20-14 40 0t40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/><g fill="#dfe8d2"><rect x="980" y="150" width="260" height="190" rx="24"/><rect x="420" y="980" width="220" height="250" rx="24"/></g><g stroke="#fff" stroke-linecap="round" fill="none"><path d="M340-1200V1800M760-1200V0q-30 700 20 1560v240M1180-1200V1800M1700-1200V1800M2300-1200V1800" stroke-width="26"/><path d="M300 420H5000M300 880q600-40 1200 20H5000M300 1320H5000M300-150H5000M340 1640H5000" stroke-width="26"/><path d="M340 200H760M760 640h740M340 1100H780M960 420v460M560 420v470M1340 880v440M960 900v420" stroke-width="13"/></g><path d="M860-1200V0q-20 800 60 1560v240" stroke="#f7cf86" stroke-width="20" fill="none"/><g fill="#e2ddd0"><rect x="390" y="60" width="70" height="60" rx="6"/><rect x="500" y="70" width="110" height="50" rx="6"/><rect x="640" y="50" width="70" height="90" rx="6"/><rect x="400" y="260" width="90" height="70" rx="6"/><rect x="560" y="270" width="120" height="60" rx="6"/><rect x="960" y="60" width="60" height="50" rx="6"/><rect x="1240" y="60" width="90" height="60" rx="6"/><rect x="400" y="480" width="90" height="120" rx="6"/><rect x="620" y="500" width="90" height="80" rx="6"/><rect x="610" y="690" width="80" height="120" rx="6"/><rect x="400" y="700" width="100" height="90" rx="6"/><rect x="1010" y="480" width="90" height="70" rx="6"/><rect x="1240" y="470" width="130" height="100" rx="6"/><rect x="1010" y="700" width="100" height="100" rx="6"/><rect x="1240" y="700" width="90" height="110" rx="6"/><rect x="700" y="960" width="60" height="80" rx="6"/><rect x="1010" y="960" width="80" height="120" rx="6"/><rect x="1220" y="970" width="70" height="110" rx="6"/><rect x="1400" y="960" width="70" height="130" rx="6"/><rect x="1010" y="1160" width="90" height="90" rx="6"/><rect x="420" y="1380" width="120" height="90" rx="6"/><rect x="640" y="1390" width="80" height="100" rx="6"/><rect x="1010" y="1390" width="110" height="90" rx="6"/><rect x="1260" y="1390" width="120" height="100" rx="6"/></g></g>
<path class="c-land" d="M-6000 930H6000V4000H-6000z"/><path class="c-side" d="M-6000 960H6000v16H-6000z"/><path class="c-road" d="M-6000 976H6000V1130H-6000z"/><g id="dashes"></g><g id="trees"></g>
<g id="shul"><path class="c-wall" d="M20 660h430v300H20z"/><path class="c-side" d="M416 660h34v300h-34z"/><path class="c-roof" d="M0 664q0-22 22-22h426q22 0 22 22z"/><path class="c-wall" d="M150 642a85 85 0 0 1 170 0z"/><path class="c-roof" d="M140 642a95 95 0 0 1 190 0h-14a81 81 0 0 0-162 0z"/><path d="M235 548v-26" stroke="#d9a441" stroke-width="6"/><circle cx="235" cy="516" r="8" fill="#ffc75c"/><g stroke="#d9a441" stroke-width="5" fill="none"><path d="M235 578l16 27h-32zM235 614l-16-27h32z"/></g>
<rect x="50" y="744" width="340" height="180" rx="14" fill="#ffd894"/><path d="M50 758q0-14 14-14h312q14 0 14 14v30H50z" fill="#ffe7b8"/><path d="M196 744h48v52h-48z" fill="#8f2f3f"/><path d="M214 758h12M220 752v12M206 780h28" stroke="#ffc75c" stroke-width="3"/><path d="M110 744v26M330 744v26" stroke="#a5642c" stroke-width="3"/><circle cx="110" cy="776" r="8" fill="#fff6d8"/><circle cx="330" cy="776" r="8" fill="#fff6d8"/><circle cx="110" cy="776" r="44" fill="url(#gl)" opacity=".7"/><circle cx="330" cy="776" r="44" fill="url(#gl)" opacity=".7"/>
<svg x="50" y="744" width="340" height="180" viewBox="50 744 340 180"><g class="head"><g transform="translate(80 862)"><path d="M-22 60V20q0-16 16-17H6q16 1 16 17v40z" fill="#3b82c4"/><circle cy="-10" r="13" fill="#edbb95"/><path d="M-14-11q0-15 14-15t14 15q-6-6-14-6t-14 6z" fill="#5b2e1e"/><path d="M-9-22q9-8 18 0z" fill="#14283C"/></g></g><g class="head"><g transform="translate(126 848)"><path d="M-22 60V20q0-16 16-17H6q16 1 16 17v40z" fill="#6b7f8f"/><circle cy="-10" r="13" fill="#edbb95"/><path d="M-14-11q0-15 14-15t14 15q-6-6-14-6t-14 6z" fill="#cfd6dc"/><path d="M-9-22q9-8 18 0z" fill="#14283C"/></g></g><g class="head"><g transform="translate(172 862)"><path d="M-22 60V20q0-16 16-17H6q16 1 16 17v40z" fill="#e4694a"/><circle cy="-10" r="13" fill="#edbb95"/><path d="M-14-11q0-15 14-15t14 15q-6-6-14-6t-14 6z" fill="#2a1a14"/><path d="M-9-22q9-8 18 0z" fill="#14283C"/></g></g><g class="head"><g transform="translate(218 848)"><path d="M-22 60V20q0-16 16-17H6q16 1 16 17v40z" fill="#0f766e"/><circle cy="-10" r="13" fill="#edbb95"/><path d="M-14-11q0-15 14-15t14 15q-6-6-14-6t-14 6z" fill="#8a5a2a"/><path d="M-9-22q9-8 18 0z" fill="#14283C"/></g></g><g class="head"><g transform="translate(264 862)"><path d="M-22 60V20q0-16 16-17H6q16 1 16 17v40z" fill="#8f6bb8"/><circle cy="-10" r="13" fill="#edbb95"/><path d="M-14-11q0-15 14-15t14 15q-6-6-14-6t-14 6z" fill="#2a1a14"/><path d="M-9-22q9-8 18 0z" fill="#14283C"/></g></g><g class="head"><g transform="translate(310 848)"><path d="M-22 60V20q0-16 16-17H6q16 1 16 17v40z" fill="#26303d"/><circle cy="-10" r="13" fill="#edbb95"/><path d="M-14-11q0-15 14-15t14 15q-6-6-14-6t-14 6z" fill="#cfd6dc"/><path d="M-9-22q9-8 18 0z" fill="#14283C"/></g></g><g class="head"><g transform="translate(356 862)"><path d="M-22 60V20q0-16 16-17H6q16 1 16 17v40z" fill="#d9a441"/><circle cy="-10" r="13" fill="#edbb95"/><path d="M-14-11q0-15 14-15t14 15q-6-6-14-6t-14 6z" fill="#5b2e1e"/><path d="M-9-22q9-8 18 0z" fill="#14283C"/></g></g><g class="head"><g transform="translate(196 886)"><path d="M-22 60V20q0-16 16-17H6q16 1 16 17v40z" fill="#4c8f52"/><circle cy="-10" r="13" fill="#edbb95"/><path d="M-14-11q0-15 14-15t14 15q-6-6-14-6t-14 6z" fill="#2a1a14"/><path d="M-9-22q9-8 18 0z" fill="#14283C"/></g></g><g id="elih"><g class="head"><g transform="translate(150 890)"><path d="M-22 60V20q0-16 16-17H6q16 1 16 17v40z" fill="#3f5f8a"/><circle cy="-10" r="13" fill="#edbb95"/><path d="M-12-6q2 17 12 19 10-2 12-19-5 7-12 6-7 1-12-6z" fill="#cfd6dc"/><path d="M-14-11q0-15 14-15t14 15q-6-6-14-6t-14 6z" fill="#cfd6dc"/><path d="M-9-22q9-8 18 0z" fill="#14283C"/></g></g></g><g id="tenth"><g class="head"><g transform="translate(290 886)"><path d="M-22 60V20q0-16 16-17H6q16 1 16 17v40z" fill="#ff8a6b"/><circle cy="-10" r="13" fill="#e0a87e"/><path d="M-14-11q0-15 14-15t14 15q-6-6-14-6t-14 6z" fill="#2a1a14"/><path d="M-9-22q9-8 18 0z" fill="#14283C"/><path d="M12 34l34-52" stroke="#d99a4e" stroke-width="9" stroke-linecap="round"/></g></g></g></svg><rect x="50" y="744" width="340" height="180" rx="14" fill="none" stroke="#a5642c" stroke-width="8"/><path d="M44 924h352v12H44z" fill="#a5642c"/></g>
<g id="post"><path d="M560 960V730q0-24 26-24" stroke="#7f9dab" stroke-width="8" fill="none"/><circle cx="592" cy="712" r="12" fill="#ffd37d"/><circle cx="592" cy="712" r="100" fill="url(#gl)" opacity=".7"/></g>
<g id="eli"><g class="eli" transform="translate(500 830) scale(1)"><path d="M-10 78v44M10 78v44" stroke="#26303d" stroke-width="14"/><path d="M-20 126h17M3 126h17" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M-29 86V24q0-21 22-23H7q22 2 22 23v62z" fill="#3f5f8a"/><path d="M-6-8H6V3q-6 5-12 0z" fill="#d99f78"/><circle cy="-20" r="16" fill="#edbb95"/><path d="M-15-16q2 22 15 24 13-2 15-24-6 9-15 8-9 1-15-8z" fill="#cfd6dc"/><path d="M-17-22q0-17 17-17t17 17q-5-6-10-7-12 3-24 7z" fill="#cfd6dc"/><path d="M-11-34q11-10 22 0z" fill="#14283C"/><g class="eyes" fill="#33241c"><circle cx="-6" cy="-18" r="1.900"/><circle cx="6" cy="-18" r="1.900"/></g><path class="mouth" d="M-5-11q5 6 10 0z" fill="#a8433a"/><g class="etap"><path d="M24 30Q44 34 34 12" fill="none" stroke="#33507a" stroke-width="11" stroke-linecap="round"/><rect x="29" y="-10" width="10" height="20" rx="2" transform="rotate(10 34 0)" fill="#14283C"/><circle cx="34" cy="10" r="5" fill="#edbb95"/></g></g></g>
<g id="shop"><path class="c-wall" d="M-1500 690h360v270h-360z"/><path d="M-1516 690h392l-14 54h-364z" fill="#e4694a"/><path d="M-1450 690h-46l-6 54h46zM-1360 690h-46v54h46zM-1270 690h-46v54h46zM-1180 690h-46v54h46z" fill="#fff6ea"/><rect x="-1470" y="772" width="190" height="110" rx="8" fill="#ffe2a4"/><path d="M-1240 960V790h66v170z" fill="#0f766e"/><g fill="#ff9f43"><circle cx="-1450" cy="902" r="12"/><circle cx="-1426" cy="902" r="12"/><circle cx="-1402" cy="902" r="12"/><circle cx="-1438" cy="884" r="12"/><circle cx="-1414" cy="884" r="12"/></g><path d="M-1470 914h100l-10 40h-80z" fill="#a5642c"/><g fill="#e4694a"><circle cx="-1340" cy="902" r="11"/><circle cx="-1318" cy="902" r="11"/><circle cx="-1296" cy="902" r="11"/></g><path d="M-1356 914h84l-8 40h-68z" fill="#a5642c"/></g>
<circle id="orange" cx="-700" cy="960" r="13" fill="#ff9f43"/>
<g id="daniel"><g transform="translate(-880 830) scale(1.02)" class="dan"><g class="leg1"><path d="M-9 78v44" stroke="#26303d" stroke-width="14"/><path d="M-13 126h18" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g><g class="leg2"><path d="M9 78v44" stroke="#33404a" stroke-width="14"/><path d="M5 126h18" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g><g id="dbody"><path d="M-29 90V24q0-21 22-23H7q22 2 22 23v66z" fill="#ff8a6b"/><path d="M-6-8H6V3q-6 5-12 0z" fill="#c98f66"/><circle cy="-20" r="16" fill="#e0a87e"/><path d="M-17-20q-3-20 17-20 21 0 17 21-5-8-12-9-12 3-22 8z" fill="#2a1a14"/><g class="eyes" fill="#33241c"><circle cx="-3" cy="-18" r="1.900"/><circle cx="8" cy="-18" r="1.900"/></g><path class="mouth" d="M-3-11q6 7 11 0z" fill="#a8433a"/><path d="M22 30Q46 36 38 12" fill="none" stroke="#e8755a" stroke-width="11" stroke-linecap="round"/><rect x="33" y="-10" width="10" height="20" rx="2" transform="rotate(12 38 0)" fill="#14283C"/><circle cx="38" cy="10" r="5" fill="#e0a87e"/><path d="M-24 28Q-38 44-34 62" fill="none" stroke="#e8755a" stroke-width="11" stroke-linecap="round"/><g id="bag"><path d="M-30 62l-34-68" stroke="#d99a4e" stroke-width="13" stroke-linecap="round"/><path d="M-37 46l-8 4M-45 30l-8 4M-53 14l-8 4" stroke="#fff1d6" stroke-width="3"/><path d="M-60 66h52l-6 52h-40z" fill="#4c8f52"/><path d="M-50 66q16-22 32 0" stroke="#2f7d55" stroke-width="5" fill="none"/><circle cx="-44" cy="64" r="9" fill="#ff9f43"/><circle cx="-26" cy="62" r="9" fill="#e4694a"/></g></g></g></g>
<g id="pair"><g class="eli" transform="translate(560 830) scale(1)"><path d="M-10 78v44M10 78v44" stroke="#26303d" stroke-width="14"/><path d="M-20 126h17M3 126h17" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M-29 86V24q0-21 22-23H7q22 2 22 23v62z" fill="#3f5f8a"/><path d="M-6-8H6V3q-6 5-12 0z" fill="#d99f78"/><circle cy="-20" r="16" fill="#edbb95"/><path d="M-15-16q2 22 15 24 13-2 15-24-6 9-15 8-9 1-15-8z" fill="#cfd6dc"/><path d="M-17-22q0-17 17-17t17 17q-5-6-10-7-12 3-24 7z" fill="#cfd6dc"/><path d="M-11-34q11-10 22 0z" fill="#14283C"/><g class="eyes" fill="#33241c"><circle cx="-6" cy="-18" r="1.900"/><circle cx="6" cy="-18" r="1.900"/></g><path class="mouth" d="M-5-11q5 6 10 0z" fill="#a8433a"/><path d="M26 34q24 6 34-12" fill="none" stroke="#33507a" stroke-width="11" stroke-linecap="round"/></g><g class="dan" transform="translate(690 830) scale(1)"><path d="M-10 78v44M10 78v44" stroke="#26303d" stroke-width="14"/><path d="M-20 126h17M3 126h17" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M-29 86V24q0-21 22-23H7q22 2 22 23v62z" fill="#ff8a6b"/><path d="M-6-8H6V3q-6 5-12 0z" fill="#d99f78"/><circle cy="-20" r="16" fill="#e0a87e"/><path d="M-17-22q0-17 17-17t17 17q-5-6-10-7-12 3-24 7z" fill="#2a1a14"/><path d="M-11-34q11-10 22 0z" fill="#14283C"/><g class="eyes" fill="#33241c"><circle cx="-6" cy="-18" r="1.900"/><circle cx="6" cy="-18" r="1.900"/></g><path class="mouth" d="M-5-11q5 6 10 0z" fill="#a8433a"/><path d="M-26 34q-24 6-34-12" fill="none" stroke="#e8755a" stroke-width="11" stroke-linecap="round"/></g><path d="M588 838l72 26" stroke="#d99a4e" stroke-width="15" stroke-linecap="round" transform="translate(0 -2)"/><path d="M600 840l-4 9M616 846l-4 9M632 852l-4 9" stroke="#fff1d6" stroke-width="3"/><circle class="crumb" cx="624" cy="872" r="3" fill="#d99a4e"/></g>
<g id="newpin"><g transform="translate(0 0)"><circle class="pulse" cx="60" cy="150" r="70" fill="#FF6B4A" opacity=".5"/><g class="p"><g class="miss"><path fill="#C9400A" d="M15.8 91A54 54 0 1 1 104.2 91L66.200 145.200Q60 154 53.800 145.200Z"/><path fill="#FF6B4A" d="M25 85A43 43 0 1 1 95 85L65 127Q60 134 55 127Z"/><path fill="#FFC24A" d="M34.200 79A32 32 0 1 1 85.800 79L63.800 108.800Q60 114 56.200 108.800Z"/><path fill="#fff" d="M39 82V57a21 21 0 0 1 42 0V82Z"/><path fill="#FF6B4A" d="M50 82V62a10 10 0 0 1 20 0V82Z"/><g class="lb" transform="translate(60 -22)"><rect data-w x="-90" y="-30" width="180" height="46" rx="23" fill="#C9400A" stroke="#fff" stroke-width="4"/><text text-anchor="middle" y="2" font-family="Rubik,sans-serif" font-weight="700" font-size="25" fill="#fff">${T.pMiss}</text></g></g><g class="fullp"><path fill="#0F766E" d="M15.8 91A54 54 0 1 1 104.2 91L66.200 145.200Q60 154 53.800 145.200Z"/><path fill="#14B8A6" d="M25 85A43 43 0 1 1 95 85L65 127Q60 134 55 127Z"/><path fill="#FFC24A" d="M34.200 79A32 32 0 1 1 85.800 79L63.800 108.800Q60 114 56.200 108.800Z"/><path fill="#fff" d="M39 82V57a21 21 0 0 1 42 0V82Z"/><path fill="#FF6B4A" d="M50 82V62a10 10 0 0 1 20 0V82Z"/><g class="lb" transform="translate(60 -22)"><rect data-w x="-90" y="-30" width="180" height="46" rx="23" fill="#2B7A3E" stroke="#fff" stroke-width="4"/><text text-anchor="middle" y="2" font-family="Rubik,sans-serif" font-weight="700" font-size="25" fill="#fff">${T.pFull}</text></g></g></g></g></g><g transform="translate(290 -2650) scale(0.86)"><g class="p pop q1"><path fill="#1769B5" d="M15.8 91A54 54 0 1 1 104.2 91L66.200 145.200Q60 154 53.800 145.200Z"/><path fill="#4a96da" d="M25 85A43 43 0 1 1 95 85L65 127Q60 134 55 127Z"/><path fill="#b9dbf7" d="M34.200 79A32 32 0 1 1 85.800 79L63.800 108.800Q60 114 56.200 108.800Z"/><g class="lb" transform="translate(60 -22)"><rect data-w x="-90" y="-30" width="180" height="46" rx="23" fill="#1769B5" stroke="#fff" stroke-width="4"/><text text-anchor="middle" y="2" font-family="Rubik,sans-serif" font-weight="700" font-size="25" fill="#fff">${T.pFair}</text></g></g></g><g transform="translate(-150 -2600) scale(0.8)"><g class="p pop q2"><path fill="#1769B5" d="M15.8 91A54 54 0 1 1 104.2 91L66.200 145.200Q60 154 53.800 145.200Z"/><path fill="#4a96da" d="M25 85A43 43 0 1 1 95 85L65 127Q60 134 55 127Z"/><path fill="#b9dbf7" d="M34.200 79A32 32 0 1 1 85.800 79L63.800 108.800Q60 114 56.200 108.800Z"/><g class="lb" transform="translate(60 -22)"><rect data-w x="-90" y="-30" width="180" height="46" rx="23" fill="#1769B5" stroke="#fff" stroke-width="4"/><text text-anchor="middle" y="2" font-family="Rubik,sans-serif" font-weight="700" font-size="25" fill="#fff">${T.pMusic}</text></g></g></g><g transform="translate(290 -2080) scale(0.86)"><g class="p pop q3"><path fill="#6741D9" d="M15.8 91A54 54 0 1 1 104.2 91L66.200 145.200Q60 154 53.800 145.200Z"/><path fill="#8f6fe8" d="M25 85A43 43 0 1 1 95 85L65 127Q60 134 55 127Z"/><path fill="#d5c8fa" d="M34.200 79A32 32 0 1 1 85.800 79L63.800 108.800Q60 114 56.200 108.800Z"/><g class="lb" transform="translate(60 -22)"><rect data-w x="-90" y="-30" width="180" height="46" rx="23" fill="#6741D9" stroke="#fff" stroke-width="4"/><text text-anchor="middle" y="2" font-family="Rubik,sans-serif" font-weight="700" font-size="25" fill="#fff">${T.pProtest}</text></g></g></g><g transform="translate(-90 -1960) scale(0.76)"><g class="p pop q4"><path fill="#4A5A68" d="M15.8 91A54 54 0 1 1 104.2 91L66.200 145.200Q60 154 53.800 145.200Z"/><path fill="#7b8b99" d="M25 85A43 43 0 1 1 95 85L65 127Q60 134 55 127Z"/><path fill="#d3dbe1" d="M34.200 79A32 32 0 1 1 85.800 79L63.800 108.800Q60 114 56.200 108.800Z"/><g class="lb" transform="translate(60 -22)"><rect data-w x="-90" y="-30" width="180" height="46" rx="23" fill="#4A5A68" stroke="#fff" stroke-width="4"/><text text-anchor="middle" y="2" font-family="Rubik,sans-serif" font-weight="700" font-size="25" fill="#fff">${T.pRoad}</text></g></g></g></svg>
<div class="scrim n"></div><div class="scrim d"></div>
<div id="say" aria-live="polite"></div>
<div id="card"></div>
<button class="nav" id="back" aria-label="${T.back}"></button><button class="nav" id="next" aria-label="${T.next}"></button>
<div id="bars" aria-hidden="true"></div>
<div id="top"><b>${T.badge}</b><span id="left" role="timer" aria-live="off"></span></div>
<div id="foot"><button id="pause">${T.pause}</button><button id="voice" hidden aria-label="${T.voice}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="wv" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="mu" d="m17 9.5 5 5M22 9.5l-5 5"/></svg><span>${T.voice}</span></button><a class="tongue" href="${T.otherAt}" lang="${T.otherCode}" hreflang="${T.otherCode}">${T.other}</a><a href="https://tov.shaarhq.com/" data-count="story_skipped">${T.skip}</a></div>
<div id="end" hidden><a href="https://tov.shaarhq.com/" data-count="story_to_page">${T.toSite}</a><button id="sh">${T.share}</button><button id="again">${T.again}</button><p>${T.about}</p></div>
</div>`);
/* A short film in one drawn world. Each scene says where the camera goes, what is on at its start, and what happens at which moment (at).
   A clock that can stop drives it, so pausing, going back and going on always work. A tap on the far side goes on, and on the near side goes back.
   Camera: the box x,y,w,h of the world is fitted into the part of the screen between top and bottom (0 to 1). */
const $=id=>document.getElementById(id),stage=$('stage'),world=$('world'),say=$('say'),card=$('card');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

{
  let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  let a='';for(let i=0;i<300;i++)a+=`<circle cx="${(rnd()*6000-2800).toFixed()}" cy="${(rnd()*4200-3400).toFixed()}" r="${(rnd()*2.200+.8).toFixed(1)}" opacity="${(rnd()*.7+.2).toFixed(2)}"/>`;$('stars').innerHTML=a;
  let c='';for(let x=-2600;x<2600;){const w=110+rnd()*90,h=110+rnd()*170;c+=`<rect class="${rnd()<.5?'c-far':'c-near'}" x="${x.toFixed()}" y="${(935-h).toFixed()}" width="${w.toFixed()}" height="${h.toFixed()}"/>`;for(let k=0;k<4;k++)if(rnd()<.6)c+=`<rect class="lit" x="${(x+16+rnd()*(w-44)).toFixed()}" y="${(950-h+rnd()*(h-60)).toFixed()}" width="14" height="18" rx="2" opacity=".75"/>`;x+=w+rnd()*50}$('city').innerHTML=c;
  let d='';for(let x=-2600;x<2600;x+=130)d+=`<rect class="c-line" x="${x}" y="1078" width="70" height="8" rx="4"/>`;$('dashes').innerHTML=d;
  let t='';for(const x of [-1660,-1010,-620,-360,-70,820,1080])t+=`<path d="M${x} 960V830" stroke="#7a4a20" stroke-width="13"/><circle class="c-leaf" cx="${x}" cy="780" r="66"/><circle class="c-leaf" cx="${x-42}" cy="816" r="42"/><circle class="c-leaf" cx="${x+44}" cy="812" r="44"/>`;$('trees').innerHTML=t;
}
/* Every label on the map is as wide as its words */
const fit=()=>world.querySelectorAll('.lb').forEach(g=>{const w=g.querySelector('text').getComputedTextLength()+44,r=g.firstChild;r.setAttribute('width',w);r.setAttribute('x',-w/2)});fit();document.fonts.ready.then(fit);

const words=text=>text.replace(/([^\s]+)/g,'<span class="w">$1</span>');
const cls=(c,on=true)=>()=>stage.classList.toggle(c,on);
const all=(...cs)=>stage.classList.add(...cs);
const line=(html,c='big')=>()=>say.insertAdjacentHTML('beforeend',`<p class="${c} on">${html}</p>`);
const show=k=>()=>card.querySelector(`[data-f="${k}"]`).classList.add('s');
const bubble=()=>{say.innerHTML='<div class="chat"></div>';const b=say.firstChild;return(c,n,t)=>()=>b.insertAdjacentHTML('beforeend',`<p class="${c} on"><small>${n}</small>${t}</p>`)};

const SHUL=[0,500,620,520,.27,.97],DOOR=[400,770,230,215,.4,.72],MAPS=[-330,-2720,820,1000,.3,.98],STREET=[-1060,690,420,330,.34,.72];
const SCENES=[
 {ms:7000,cam:SHUL,start(){all('day','dusk','look');return[[300,cls('sunk')],[500,line(T.a1)],[3000,line(T.a2)]]}},
 {ms:10400,cam:DOOR,start(){all('day','dusk','sunk');
   say.innerHTML=`<p class="speech on"><span class="who">${T.eli}</span>${words(T.report)}</p>`;card.innerHTML=`<b><span data-f="t">${T.report.replace(/[״“”]/g,'')}</span></b><div class="row"><span data-f="k1">${T.k1}</span><span data-f="k2">${T.k2}</span><span data-f="k3">${T.k3}</span></div><span class="go">${T.send}</span>`;
   const ws=[...say.querySelectorAll('.w')];return[[400,cls('etalk')],...ws.map((e,i)=>[600+i*420,()=>e.classList.add('s')]),[1000,()=>card.classList.add('up')],[600+ws.length*420,cls('etalk',false)],[2700,show('t')],[3500,show('k1')],[4100,show('k2')],[4700,show('k3')],
    [5600,()=>{say.innerHTML='';line(T.b1)()}],[7200,line(T.b2)],[9000,()=>card.querySelector('.go').classList.add('hit')]]}},
 {ms:7200,cam:[300,700,330,300,.4,.95],start(){all('day','dusk','sunk','fly1');return[[3300,line(T.c1)]]},cam2:[300,MAPS]},
 {ms:11000,cam:STREET,start(){all('dusk','day','sunk');
   card.innerHTML=`<b class="near">${T.near}</b><div class="row"><span>${T.far}</span><span>${T.until}</span></div><span class="go">${T.coming}</span>`;
   return[[300,line(T.d1)],[4300,()=>card.classList.add('up')],[8200,()=>card.querySelector('.go').classList.add('hit')],[8300,cls('dtalk')],[9200,cls('dtalk',false)]]}},
 {ms:5600,cam:STREET,start(){all('dusk','day','sunk','run');return[[300,line(T.e1)],[2300,line(T.e2)]]},cam2:[200,[-420,640,560,360,.3,.95]]},
 {ms:5200,cam:[20,700,430,270,.36,.86],start(){all('dusk','day','sunk','gone','inside');return[[900,cls('ten')],[1500,cls('cheer')],[1500,line(T.f1)]]}},
 {ms:7400,cam:[-200,-2460,520,520,.34,.95],start(){all('dusk','day','sunk','pinned');return[[1500,cls('ten')],[1700,line(T.f2)],[4500,line(T.f3)]]}},
 {ms:9200,cam:MAPS,start(){all('dusk','day','sunk','pinned','ten');return[[400,line(T.g1)],[1200,cls('g1')],[2000,cls('g2')],[2800,cls('g3')],[3600,cls('g4')],[4600,line(T.g2)]]}},
 {ms:6600,cam:MAPS,start(){all('dusk','day','sunk','pinned','ten','g1','g2','g3','g4');return[[400,line(T.h1)],[1800,cls('x2')],[2600,cls('x4')],[3300,cls('x1')],[4000,cls('x5')],[4700,cls('x3')]]}},
 {ms:9200,cam:[420,700,420,290,.46,.95],start(){all('gone','inside','ten','after');const b=bubble();return[[900,cls('etalk')],[900,b('me',T.elin,T.i1)],[2400,cls('etalk',false)],[3600,cls('dtalk')],[3600,b('it',T.dan,T.i2)],[5600,cls('dtalk',false)]]}},
 {ms:4600,cam:[0,560,860,440,.42,.76],start(){all('gone','inside','ten','after');return[[200,line(T.z1)],[1300,line(T.z2)],[2300,line(T.z3)],[3400,()=>{$('end').hidden=false;$('foot').hidden=true;$('foot').style.display='none'}]]}},
];

const PACE=1.43; // how much faster the film runs than the moments written above: about a minute in all
const total=SCENES.reduce((a,s)=>a+s.ms,0);
let n=-1,t=0,beats=[],extra=null,paused=false,last=0,from=null,camAt=0,target;
$('bars').innerHTML=SCENES.map(()=>'<i></i>').join('');const bars=[...$('bars').children];
const box=([x,y,w,h,top,bottom])=>{const H=innerHeight*(bottom-top),z=Math.min(innerWidth/w,H/h);return{x:x+w/2,y:y+h/2-(innerHeight*(top+bottom)/2-innerHeight/2)/z,z}};
let cam=null;
/* The narration: the words are in T.spoken, one text for each scene. Turning it on starts the scene again, so that words and picture begin together. */
const teller=window.narrator?.({button:$('voice'),lang:LANG,texts:T.spoken,onturn:on=>{if(on){hold(false);go(n);window.shCount?.('story_voice')}}})??{on:()=>false,busy:()=>false,say(){},stop(){}};
const view=()=>({x:cam.x-innerWidth/2/cam.z,y:cam.y-innerHeight/2/cam.z,w:innerWidth/cam.z,h:innerHeight/cam.z});
const move=c=>{from=cam;target=c;camAt=0};
function go(i){
  if(i<0)i=0;if(i>=SCENES.length)return;
  n=i;t=0;extra=null;stage.querySelectorAll('.fly').forEach(e=>e.remove());
  stage.className='';say.innerHTML='';card.className='';card.style.transform='';
  $('end').hidden=true;$('foot').hidden=false;$('foot').style.display='';
  const s=SCENES[i];move(s.cam);beats=s.start().sort((a,b)=>a[0]-b[0]);if(s.cam2)beats.push([s.cam2[0],()=>move(s.cam2[1])]);beats.sort((a,b)=>a[0]-b[0]);
  if(calm){while(beats.length){beats.shift()[1]();if(extra){beats.push(...extra);extra=null}}t=s.ms}
  teller.say(i);
  bars.forEach((b,k)=>b.style.setProperty('--p',k<i?1:0));
  if(i===SCENES.length-1)window.shCount?.('story_finished');
}
const ease=p=>p<.5?4*p*p*p:1-(-2*p+2)**3/2;
function step(d){
  if(!paused&&!calm){
    t+=d*(teller.on()?1.1:PACE);while(beats.length&&beats[0][0]<=t){beats.shift()[1]();if(extra){beats.push(...extra);beats.sort((a,b)=>a[0]-b[0]);extra=null}}
  }
  const s=SCENES[n];bars[n].style.setProperty('--p',Math.min(1,t/s.ms));
  if(!calm){const rest=Math.ceil((total-SCENES.slice(0,n).reduce((a,x)=>a+x.ms,0)-Math.min(t,s.ms))/PACE/1000),word=!$('end').hidden||rest<1||teller.on()?'':T.left(rest);if($('left').textContent!==word)$('left').textContent=word}
  camAt+=d;const to=box(target),p=calm||!from?1:ease(Math.min(1,camAt/2300));
  if(p===1){cam=to;const drift=1+Math.min(camAt,14000)*.000004;if(!calm)cam.z*=drift}
  else{const a=from;const z=Math.exp(Math.log(a.z)+(Math.log(to.z)-Math.log(a.z))*p),q=Math.abs(to.z-a.z)<1e-6?p:(1/a.z-1/z)/(1/a.z-1/to.z);cam={x:a.x+(to.x-a.x)*q,y:a.y+(to.y-a.y)*q,z}}
  const v=view();world.setAttribute('viewBox',`${v.x} ${v.y} ${v.w} ${v.h}`);
  if(!paused&&!calm&&t>=s.ms&&n<SCENES.length-1&&!teller.busy())go(n+1);
}
function frame(now){const d=Math.min(60,now-last);last=now;if(!window.manual)step(d);requestAnimationFrame(frame)}
const hold=v=>{if(v!==paused){if(v)teller.stop();else teller.say(n)}paused=v;$('pause').textContent=v?T.resume:T.pause};
$('next').onclick=()=>{paused=false;hold(false);go(n+1)};$('back').onclick=()=>{paused=false;hold(false);go(t>2500||n===0?n:n-1)};
/* A phone opens its own share window. A computer copies the link. */
$('sh').onclick=async()=>{const url=location.href.split(/[?#]/)[0],text=T.shareText;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({text,url});else{await navigator.clipboard.writeText(text+' '+url);$('sh').textContent=T.copied;setTimeout(()=>{$('sh').textContent=T.share},2000)}window.shCount?.('story_shared')}catch(e){if(e.name!=='AbortError')prompt('',url)}};
$('pause').onclick=()=>hold(!paused);$('again').onclick=()=>go(0);if(calm)$('pause').hidden=true;
addEventListener('keydown',e=>{if(e.key===(RTL?'ArrowLeft':'ArrowRight'))$('next').click();else if(e.key===(RTL?'ArrowRight':'ArrowLeft'))$('back').click();else if(e.key===' '&&!e.target.closest('button,a')){e.preventDefault();hold(!paused)}});
cam=box(SCENES[0].cam);cam.z*=.7;go(0);step(0);
document.addEventListener('visibilitychange',()=>{if(paused||!teller.on())return;document.hidden?teller.stop():go(n)});
requestAnimationFrame(x=>{last=x;frame(x)});
