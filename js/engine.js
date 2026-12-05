/* ===== moteur : sauvegarde, langue, bulle, effets, son, heure, météo, passage d'un lieu à l'autre ===== */
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)], pick=a=>a[Math.random()*a.length|0];
const QS=new URLSearchParams(location.search);

/* sauvegarde sur l'appareil */
const S=(()=>{try{return JSON.parse(localStorage.getItem('mandu'))||{}}catch(e){return{}}})();
const save=()=>{try{localStorage.setItem('mandu',JSON.stringify(S))}catch(e){}};
S.hearts|=0; S.acc|=0; S.plateau|=0; S.gym|=0; S.got=S.got||{}; S.seen=S.seen||{}; S.diary=S.diary||[]; if(S.sound===undefined)S.sound=true;
if(!UI[S.lang])S.lang=({fr:'fr',nl:'nl',tr:'tr'})[(navigator.language||'').slice(0,2)]||'en';
const T=()=>UI[S.lang];

/* heure du jour */
const hr=new Date().getHours(), TIME=['morning','day','evening','night'].find(t=>t===QS.get('time'))||(hr<5?'night':hr<11?'morning':hr<17?'day':hr<21?'evening':'night');
document.documentElement.dataset.time=TIME;

/* jours ensemble, anniversaires */
const DAY=864e5, today=new Date(new Date().toDateString()), together=Math.round((today-new Date(START+'T00:00'))/DAY), dayNo=Math.round((today-new Date(2026,0,1))/DAY);
const until=([m,d])=>{ const t=new Date(today.getFullYear(),m-1,d); if(t<today) t.setFullYear(t.getFullYear()+1); return Math.round((t-today)/DAY); };

/* Mandu parle la langue choisie, avec un peu de coréen de temps en temps */
const bubble=$('#bubble'), fx=$('#fx'), sheet=$('#sheet'), // le bouton est créé ici s'il manque : une page HTML restée en cache ne doit pas casser le jeu
  copyBtn=$('#copyBtn')||bubble.appendChild(Object.assign(document.createElement('button'),{id:'copyBtn',type:'button',hidden:true}));
const speak=o=>pick(o.ko&&Math.random()<.2?o.ko:o[S.lang]);
const nick=(t,i)=>{ const c=t.startsWith('{n}'); t=t.replace(/\{n\}/g,()=>i===undefined?pick(NICKS):NICKS[i%NICKS.length]); return c?t[0].toUpperCase()+t.slice(1):t; };   // glisse un petit nom
let bubbleTimer;
function say(m){ if(typeof m==='string')m=[m]; const g=m[1]; copyBtn.hidden=true; $('#say').textContent=nick(m[0]); bubble.classList.toggle('long',$('#say').textContent.length>110); $('#gloss').textContent=g?(g[S.lang]||g):'';
  bubble.classList.remove('pop','idle'); void bubble.offsetWidth; bubble.classList.add('pop');
  clearTimeout(bubbleTimer); if(cur&&cur.toast) bubbleTimer=setTimeout(()=>bubble.classList.add('idle'),5200); }

/* « Copier » sous la bulle : pour une blague, qu'elle puisse la coller où elle veut. Le bouton s'en va à la phrase suivante. */
let copyText='', offerDo=null;
function offerCopy(t){ copyText=t; offerDo=null; copyBtn.textContent=T().copy; copyBtn.hidden=false; }
function offer(label,fn){ offerDo=fn; copyBtn.textContent=label; copyBtn.hidden=false; }   // le même bouton sous la bulle, pour autre chose que copier
copyBtn.onclick=()=>offerDo?offerDo():(navigator.clipboard?navigator.clipboard.writeText(copyText):Promise.reject())
  .catch(()=>{ const a=document.createElement('textarea'); a.value=copyText; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); })   // vieux navigateurs
  .then(()=>{ copyBtn.textContent=T().copied; blip(9); });

/* petites choses qui s'envolent */
function spawn(icon,x,y,label,size){ const p=document.createElement('div'); p.className='p';
  p.style.cssText=`left:${x}px;top:${y}px;--dx:${(Math.random()*90-45)|0}px;--r:${(Math.random()*30-15)|0}deg;--s:${size||34}px`;
  p.innerHTML=(icon?`<svg><use href="#i-${icon}"/></svg>`:'')+(label?`<span>${label}</span>`:''); fx.append(p); setTimeout(()=>p.remove(),1500); }
const mid=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
function burst(icon,n,at){ const [x,y]=at||[innerWidth/2,innerHeight/2]; for(let i=0;i<n;i++) setTimeout(()=>spawn(icon,x+Math.random()*160-80,y+Math.random()*60-50),i*90); }
const flash=(el,c,ms)=>{ el.classList.add(...c.split(' ')); setTimeout(()=>el.classList.remove(...c.split(' ')),ms); };

/* son : petite boîte à musique, mélodie originale */
let ac, songOut=null; const audio=()=>ac||(ac=new (window.AudioContext||window.webkitAudioContext)());
function tone(midi,t,dur,vol,type,out){ if(!S.sound)return; const a=audio(),o=a.createOscillator(),g=a.createGain(); o.type=type||'triangle'; o.frequency.value=440*2**((midi-69)/12);
  g.gain.setValueAtTime(vol||.12,t); g.gain.exponentialRampToValueAtTime(.0001,t+dur); o.connect(g).connect(out||a.destination); o.start(t); o.stop(t+dur+.05); }
const blip=n=>{ if(S.sound) tone(72+(n===undefined?pick([0,4,7,12]):n),audio().currentTime,.2,.07,'sine') };
const chord=()=>{ if(S.sound){const t=audio().currentTime;[72,76,79,84].forEach((m,i)=>tone(m,t+i*.07,.5,.08))} };
const buzz=()=>{ if(S.sound){const t=audio().currentTime;tone(46,t,.25,.09,'sawtooth');tone(43,t+.12,.3,.09,'sawtooth')} };
const rev=()=>{ if(!S.sound)return; const a=audio(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime; o.type='sawtooth'; o.frequency.setValueAtTime(70,t); o.frequency.exponentialRampToValueAtTime(250,t+.35); o.frequency.exponentialRampToValueAtTime(85,t+.8);
  g.gain.setValueAtTime(.06,t); g.gain.exponentialRampToValueAtTime(.0001,t+.85); o.connect(g).connect(a.destination); o.start(t); o.stop(t+.9); };   // coup de gaz
/* les trois mélodies de Mandu, originales. m : notes (hauteur, durée en temps). b : une basse par mesure de « per » temps.
   beat : secondes par temps. ring : combien la note résonne. Même ordre que « tunes » et LYRICS dans content.js. */
const TUNES=[
 {beat:.36,per:3,ring:.5,type:'triangle',   // « Je pense à toi » : la boîte à musique
  m:[76,1,79,1,84,1, 83,2,79,1, 81,1,84,1,88,1, 86,3, 84,1,81,1,77,1, 76,2,79,1, 77,1,76,1,74,1, 79,3,
     76,1,79,1,84,1, 83,2,86,1, 84,1,81,1,77,1, 81,2,79,1, 77,1,81,1,84,1, 88,2,86,1, 84,1,83,1,86,1, 84,3],
  b:[48,43,41,43,41,48,50,43,48,43,41,48,41,48,43,48]},
 {beat:.46,per:3,ring:.9,type:'sine',       // la berceuse de l'ours : lente, et Mandu s'endort à la fin
  m:[79,2,76,1, 77,2,74,1, 76,1,74,1,72,1, 74,3, 76,2,72,1, 77,2,76,1, 74,1,71,1,74,1, 72,3,
     79,2,76,1, 81,2,79,1, 77,1,76,1,74,1, 76,3, 77,2,74,1, 76,2,72,1, 74,1,71,1,74,1, 72,3],
  b:[48,41,48,43,45,41,43,48,48,41,43,48,41,48,43,48]},
 {beat:.21,per:4,ring:.16,type:'triangle',  // « Courage, 화이팅 ! » : vive, pour les jours où il en faut
  m:[72,1,76,1,79,1,84,1, 83,1,79,1,81,2, 77,1,81,1,84,1,89,1, 88,1,84,1,86,2, 72,1,76,1,79,1,84,1, 86,1,88,1,89,2, 88,1,86,1,84,1,81,1, 79,4,
     84,1,84,1,88,1,84,1, 86,2,83,2, 84,1,81,1,84,1,89,1, 88,2,86,2, 84,1,88,1,91,1,88,1, 89,1,88,1,86,2, 88,1,86,1,84,1,83,1, 84,4],
  b:[48,43,41,48,48,43,45,43,48,43,41,48,48,41,43,48]}];
function stopSong(){ if(songOut){ try{ songOut.gain.value=0; songOut.disconnect(); }catch(e){} songOut=null; } }   // jamais deux mélodies à la fois
function playSong(n){ const a=audio(), s=TUNES[n|0], B=s.beat; stopSong(); songOut=a.createGain(); songOut.connect(a.destination); const out=songOut, t0=a.currentTime+.1; let b=0;
  for(let i=0;i<s.m.length;i+=2){ tone(s.m[i],t0+b*B,s.m[i+1]*B+s.ring,.13,s.type,out); tone(s.m[i]+12,t0+b*B,.25,.03,'sine',out); b+=s.m[i+1]; }
  s.b.forEach((m,i)=>{ tone(m,t0+i*s.per*B,s.per*B,.1,'sine',out); for(let k=1;k<s.per;k++) tone(m+(k%2?7:12),t0+(i*s.per+k)*B,B,.04,'sine',out); });
  return b*B*1000; }

/* cœurs : en donner débloque les accessoires de Mandu */
const unlocked=()=>UNLOCK.filter(n=>S.hearts>=n).length;
function wear(){ $$('.acc').forEach(a=>a.classList.toggle('on',+a.dataset.a===S.acc)); }
function hearts(n){ const before=unlocked(); S.hearts+=n; $('#count').textContent=S.hearts;
  if(unlocked()>before){ S.acc=unlocked(); wear(); later(4000,()=>{ say(T().look); chord(); burst('star',8); }); } save(); }   // il le dit un peu après : la phrase en cours (une chute de blague) a le temps d'être lue

/* collection : montres de l'ours (w1…) et Red Bull (c1…) cachées dans le monde */
const count=k=>Object.keys(S.got).filter(id=>id[0]===k).length;
function collect(id,at,line){ if(S.got[id]) return false; S.got[id]=1; save(); chord(); burst('star',6,at); const w=id[0]==='w', all=count(id[0])===(w?WATCHES:CANS);   // la dernière de chaque série a sa phrase
  news(NEWS[w?'watch':'can'](count(id[0]),w?WATCHES:CANS));
  say(all?T()[w?'allw':'allc']:line||(w?T().found:pick(CAN[S.lang]))); hearts(all?10:3); return true; }
let boatTaps=0; const bearGift=at=>!S.got.w6&&++boatTaps>=3&&collect('w6',at,WATCH_GIFT[S.lang]);   // la sixième montre : il faut insister auprès de l'ours, sur sa barque
/* le carnet : tout ce qu'elle a déjà découvert. S.seen garde un identifiant par découverte, la première lettre dit la famille :
   j blague, g secret du décor, s forme de fumée, f prise à la pêche, k sticker de fou, t mélodie, b journée nulle, d vœu, p lieu, x exploit. */
const TALLY=[['joke','j',()=>JOKES.fr.length+AJAE.length],['gag','g',()=>Object.keys(GAGS).length],['shape','s',()=>CHICHA.shape.length],['fish','f',()=>CATCH.length],['fou','k',()=>FOU.length],['tune','t',()=>TUNES.length],['bad','b',()=>BAD_TEXT.length],
  ['wish','d',()=>DREAMS.fr.length],['place','p',()=>Object.keys(SCENES).length],['extra','x',()=>6]];
const tally=()=>{ const n=k=>Object.keys(S.seen).filter(id=>id[0]===k).length; return [...TALLY.map(([c,k,max])=>[c,Math.min(n(k),max()),max()]),['look',unlocked(),UNLOCK.length],['ride',(S.pani?1:0)+(S.lambo?1:0),2]]; };
const total=()=>{ const t=tally(); return [t.reduce((a,c)=>a+c[1],0)+count('w')+count('c'),t.reduce((a,c)=>a+c[2],0)+WATCHES+CANS]; };
function seen(id){ if(S.seen[id]) return false; S.seen[id]=1; save(); const [a,b]=total(); if(a%10===0) news(NEWS.tally(a,b)); return true; }   // toutes les dix découvertes, l'ours a des nouvelles (si elle l'a voulu)
function showBag(){ const u=T(), [a,b]=total(), row=(k,n,draw,vb)=>`<div class="shelf">${Array.from({length:n},(_,i)=>{ const id=k+(i+1), art=`<svg viewBox="${vb}">${draw(i)}</svg>`; return S.got[id]?art:`<button type="button" class="ghost" data-hint="${id}">${art}</button>`; }).join('')}</div>`;
  openSheet(`<h2>${u.tally} · ${a}/${b}</h2><div class="bar"><i style="width:${a/b*100}%"></i></div><p class="tally">${tally().map(([c,x,y])=>`<span${x>=y?' class="full"':''}>${u.cat[c]} <b>${x}/${y}</b></span>`).join('')}</p>`
    +`<h2>${u.watches} · ${count('w')}/${WATCHES}</h2>${row('w',WATCHES,ART.watch,'0 0 40 60')}<h2>${u.cans} · ${count('c')}/${CANS}</h2>${row('c',CANS,ART.can,'-4 -1 28 36')}<p class="note">${u.missing}</p><h2>${u.cat.fou} · ${FOU.filter((f,i)=>S.seen['k'+i]).length}/${FOU.length}</h2><div class="shelf stk">${FOU.map((f,i)=>{ const art=`<svg viewBox="0 0 240 240">${ART.fou(f.id)}</svg>`; return S.seen['k'+i]?`<button type="button" data-fou="${i}" aria-label="${f[S.lang]}">${art}</button>`:`<span class="ghost">${art}</span>`; }).join('')}</div><p class="note">${u.fouNote}</p>`
    +`<label class="tick"><input type="checkbox" id="followTick"${S.follow?' checked':''}><span>${u.followTick}</span></label>${u.tourAgain?`<button type="button" class="x" data-tour>${u.tourAgain}</button>`:''}<button type="button" class="x" data-x>${u.ok}</button>`); }

/* ----- prévenir l'ours : par le relais s'il existe (RELAY), sinon ntfy.sh en direct. Renvoie la réponse de Mandu quand le relais en donne une. ----- */
async function tellBear(message,priority,own,img){ let res;
  if(RELAY){ res=await fetch(RELAY,{method:'POST',body:JSON.stringify({message,priority,own:own||'',img:img||'',lang:S.lang,nick:pick(NICKS)}),signal:AbortSignal.timeout?AbortSignal.timeout(20000):undefined}); if(!res.ok) throw 0; return (await res.json()).reply||''; }   // sans en-tête : pas d'aller-retour de contrôle en plus
  res=await fetch('https://ntfy.sh/',{method:'POST',body:JSON.stringify({topic:TOPIC,title:'Mandu',message,tags:['bear'],priority,...(img?{attach:img,click:img}:{})})}); if(!res.ok) throw 0; return ''; }
function plane(x,y){ const pl=document.createElement('div'); pl.className='plane'; pl.style.cssText=`left:${x}px;top:${y}px`; pl.innerHTML='<svg width="52" height="52"><use href="#i-plane"/></svg>'; fx.append(pl); setTimeout(()=>pl.remove(),1700); }
/* un envoi qu'elle demande (une chanson, une commande) : l'avion part, Mandu confirme */
async function sendBear(message,ok,img){ plane(innerWidth/2,innerHeight*.62); try{ await tellBear(message,4,'',img); say(ok); chord(); burst('heart',5); return true; }catch(e){ say(T().fail); return false; } }
/* une étape du jeu : l'ours ne la reçoit que si elle l'a voulu (S.follow). Tant qu'elle n'a rien dit, Mandu pose la question, une fois par visite,
   après la première étape ; la case reste dans la collection. always : ce qui part de l'écran principal (journée nulle, câlin record), sans question.
   Chaque envoi s'affiche à l'écran : rien ne part en cachette. */
let followAsked=false, pending=null;
function news(message,priority,always){
  if(always||S.follow) return tellBear(message,priority||2).then(()=>{ const p=document.createElement('div'); p.className='told'; p.innerHTML=`<svg><use href="#i-plane"/></svg>${T().told}`; fx.append(p); setTimeout(()=>p.remove(),3400); }).catch(()=>{});
  if(S.follow===undefined&&!followAsked){ followAsked=true; pending=message; setTimeout(()=>{ if(!sheet.hidden){ followAsked=false; return; } const u=T();
    openSheet(`<h2>${u.followT}</h2><p class="ask">${u.followAsk}</p><button type="button" class="more" data-follow="1">${u.followYes}</button><button type="button" data-follow="0">${u.followNo}</button><p class="note">${u.followNote}</p>`); },2400); } }

/* « Tiens, écoute ça » : la liste SONGS, chaque morceau s'ouvre dans YouTube. En bas, de quoi envoyer une chanson à l'ours. */
function showSongs(){ const u=T(); blip(7);
  openSheet(`<h2>${u.listen}</h2><div class="songs">${SONGS.map(s=>`<a class="song" href="${s.u}" target="_blank" rel="noopener noreferrer"><svg><use href="#i-note"/></svg><span><b>${s.t}</b><small>${s.a}</small></span></a>`).join('')}</div><p class="note">${u.tube}</p><div class="own col"><textarea id="songMsg" rows="1" maxlength="200" placeholder="${u.songOwn}"></textarea><button type="button" class="btn" data-song>${u.share}</button></div><button type="button" class="x" data-x>${u.ok}</button>`); }

/* un sticker de fou, en grand, avec de quoi l'envoyer à l'ours : son image part avec le message (stickers/<id>.png) */
function showFou(i){ const f=FOU[i], u=T(); blip(9);
  openSheet(`<svg class="fou" viewBox="0 0 240 240" role="img" aria-label="${f[S.lang]}">${ART.fou(f.id)}</svg><h2>${f[S.lang]}</h2><button type="button" class="more" data-fsend="${i}">${u.share}</button><button type="button" class="x" data-x>${u.fouKeep}</button>`); }

/* feuille du bas : choix, mot du jour, collection, journal */
const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');   // un texte qu'elle a écrit : affiché tel quel, jamais interprété
function openSheet(html){ sheet.innerHTML=html; sheet.hidden=false; }
sheet.addEventListener('change',e=>{ if(e.target.id==='followTick'){ S.follow=e.target.checked; save(); } });
sheet.addEventListener('click',e=>{ if(e.target.closest('[data-x]')) sheet.hidden=true;
  const fo=e.target.dataset.follow; if(fo!==undefined){ S.follow=fo==='1'; save(); sheet.hidden=true; say(T()[S.follow?'followOk':'followKo']); if(S.follow&&pending) news(pending); pending=null; return; }
  const fou=e.target.closest('[data-fou]'); if(fou) return showFou(+fou.dataset.fou);
  const fs=e.target.closest('[data-fsend]'); if(fs){ const f=FOU[+fs.dataset.fsend]; sheet.hidden=true; return sendBear(NEWS.fou(f.t,f.fr),T().fouSent,new URL('stickers/'+f.id+'.png',location.href).href); }
  if(e.target.closest('[data-song]')){ const f=$('#songMsg'), t=f.value.trim(); if(!t) return f.focus(); sheet.hidden=true; return sendBear(NEWS.song(t),T().songSent); }
  const h=e.target.closest('[data-hint]'); if(h){ $$('.sel',sheet).forEach(b=>b.classList.remove('sel')); h.classList.add('sel'); $('.note',sheet).textContent=HINTS[h.dataset.hint][S.lang]; blip(); } });   // case vide de la collection : Mandu dit où chercher
if(window.visualViewport) visualViewport.addEventListener('resize',()=>{ sheet.style.bottom=Math.max(0,innerHeight-visualViewport.height-visualViewport.offsetTop)+'px'; });   // le clavier du téléphone ne cache pas la feuille
document.addEventListener('pointerdown',e=>{ if(!sheet.hidden&&!e.target.closest('#sheet,button')){ sheet.hidden=true; e.stopPropagation(); } },true);

/* le mot du jour : un par jour, dans l'ordre des listes de content.js */
function showWord(){ const pool=[...MESSAGES[S.lang],...DREAMS[S.lang],...MESSAGES.ko], m=pool[dayNo%pool.length], g=m[1];
  openSheet(`<h2>${T().word}</h2><p class="word">${nick(m[0],dayNo)}</p>${g?`<p class="note">${g[S.lang]}</p>`:''}<button type="button" class="x" data-x>${T().ok}</button>`);
  if(S.word!==dayNo){ S.word=dayNo; hearts(2); burst('heart',5); chord(); } document.body.classList.remove('unread'); }

/* la vraie météo (Open-Meteo, sans clé). WX.kind : clear, cloud, rain, snow, storm, fog */
const WX={kind:'',temp:null};
function setWx(kind,temp){ WX.kind=kind; WX.temp=temp; document.documentElement.dataset.wx=kind; if(cur&&cur.weather) cur.weather(); }
const wxLine=()=>{ if(!WX.kind) return null; const k=WX.temp<=3&&WX.kind!=='snow'?'cold':WX.temp>=27?'hot':WX.kind; return WEATHER[k][S.lang].replace('{t}',WX.temp); };
async function loadWeather(){ const f=QS.get('wx'); if(f&&WEATHER[f]) return setWx(f,QS.has('temp')?+QS.get('temp'):12);
  if(CITY.lat==null) return;
  try{ const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${CITY.lat}&longitude=${CITY.lon}&current=temperature_2m,weather_code`), c=(await r.json()).current, w=c.weather_code;
    setWx(w<2?'clear':w<4?'cloud':w<50?'fog':w<70?'rain':w<80?'snow':w<83?'rain':w<87?'snow':'storm',Math.round(c.temperature_2m)); }catch(e){} }

/* lieux : un seul à la fois. Chaque lieu = {id, html(), init(root), enter(), leave(), labels(), toast} */
const SCENES={}; let cur=null, sc=0, busy=false;
const later=(ms,fn)=>{const id=sc;setTimeout(()=>{if(id===sc)fn()},ms)};   // annulé dès qu'on change de lieu ou de scène
function labels(){ const u=T(); document.documentElement.lang=S.lang; $('#langBtn').textContent=S.lang.toUpperCase();
  $$('[data-t]').forEach(e=>e.textContent=u[e.dataset.t]); $$('[data-tp]').forEach(e=>e.textContent=u.place[e.dataset.tp]);
  $('#jar').setAttribute('aria-label',S.hearts+' '+u.hearts); $('#dday').textContent=together+' '+u.days; $('#soundBtn').setAttribute('aria-pressed',S.sound);
  if(cur&&cur.labels) cur.labels(); }
function go(id){ const next=SCENES[id]; if(!next||next===cur||busy) return; sheet.hidden=true;
  const swap=()=>{ sc++; stopSong(); if(cur){ cur.leave&&cur.leave(); cur.root.hidden=true; next.from&&next.from(cur.id); }
    if(!next.root){ const r=next.root=document.createElement('section'); r.className='scene'; r.id='s-'+id; r.innerHTML=next.html(); $('#app').append(r); next.init&&next.init(r); }
    cur=next; document.body.dataset.place=id; seen('p'+id); next.root.hidden=false; $('.slot',next.root).append(bubble); bubble.classList.add('idle'); labels(); wear(); next.enter&&next.enter();
    flash(next.root,'in',450); busy=false; };
  if(!cur) return swap();
  busy=true; cur.root.classList.add('out'); const old=cur; setTimeout(()=>{ old.root.classList.remove('out'); swap(); },320); }

/* barre du haut */
let dTurn=0;
$('#jar').onclick=()=>{ say(S.hearts+' '+T().hearts); burst('heart',4,mid($('#jar'))); };
$('#dday').onclick=()=>{ const f=T().d, n=(Math.floor(together/100)+1)*100; say([f[0](together),f[1](n,n-together),f[2](until(BDAYS.bear)),f[3](until(BDAYS.her))][dTurn++%4]); burst('heart',3,mid($('#dday'))); };
$('#langBtn').onclick=()=>{ S.lang=({fr:'nl',nl:'en',en:'tr',tr:'fr'})[S.lang]; save(); sheet.hidden=true; labels(); if(cur.lang) cur.lang(); };   // tout bascule d'un coup
$('#soundBtn').onclick=()=>{ S.sound=!S.sound; labels(); save(); if(S.sound) chord(); else stopSong(); };
document.addEventListener('click',e=>{ const g=e.target.closest('[data-go]'); if(g) go(g.dataset.go); });
