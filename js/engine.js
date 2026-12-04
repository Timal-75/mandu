/* ===== moteur : sauvegarde, langue, bulle, effets, son, heure, météo, passage d'un lieu à l'autre ===== */
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)], pick=a=>a[Math.random()*a.length|0];
const QS=new URLSearchParams(location.search);

/* sauvegarde sur l'appareil */
const S=(()=>{try{return JSON.parse(localStorage.getItem('mandu'))||{}}catch(e){return{}}})();
const save=()=>{try{localStorage.setItem('mandu',JSON.stringify(S))}catch(e){}};
S.hearts|=0; S.acc|=0; S.plateau|=0; S.gym|=0; S.got=S.got||{}; if(S.sound===undefined)S.sound=true;
if(!UI[S.lang])S.lang=({fr:'fr',nl:'nl',tr:'tr'})[(navigator.language||'').slice(0,2)]||'en';
const T=()=>UI[S.lang];

/* heure du jour */
const hr=new Date().getHours(), TIME=['morning','day','evening','night'].find(t=>t===QS.get('time'))||(hr<5?'night':hr<11?'morning':hr<17?'day':hr<21?'evening':'night');
document.documentElement.dataset.time=TIME;

/* jours ensemble, anniversaires */
const DAY=864e5, today=new Date(new Date().toDateString()), together=Math.round((today-new Date(START+'T00:00'))/DAY), dayNo=Math.round((today-new Date(2026,0,1))/DAY);
const until=([m,d])=>{ const t=new Date(today.getFullYear(),m-1,d); if(t<today) t.setFullYear(t.getFullYear()+1); return Math.round((t-today)/DAY); };

/* Mandu parle la langue choisie, avec un peu de coréen de temps en temps */
const bubble=$('#bubble'), fx=$('#fx'), sheet=$('#sheet');
const speak=o=>pick(o.ko&&Math.random()<.2?o.ko:o[S.lang]);
const nick=(t,i)=>{ const c=t.startsWith('{n}'); t=t.replace(/\{n\}/g,()=>i===undefined?pick(NICKS):NICKS[i%NICKS.length]); return c?t[0].toUpperCase()+t.slice(1):t; };   // glisse un petit nom
let bubbleTimer;
function say(m){ if(typeof m==='string')m=[m]; const g=m[1]; $('#say').textContent=nick(m[0]); $('#gloss').textContent=g?(g[S.lang]||g):'';
  bubble.classList.remove('pop','idle'); void bubble.offsetWidth; bubble.classList.add('pop');
  clearTimeout(bubbleTimer); if(cur&&cur.toast) bubbleTimer=setTimeout(()=>bubble.classList.add('idle'),5200); }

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
const SONG=[76,1,79,1,84,1, 83,2,79,1, 81,1,84,1,88,1, 86,3, 84,1,81,1,77,1, 76,2,79,1, 77,1,76,1,74,1, 79,3,
            76,1,79,1,84,1, 83,2,86,1, 84,1,81,1,77,1, 81,2,79,1, 77,1,81,1,84,1, 88,2,86,1, 84,1,83,1,86,1, 84,3];
const BASS=[48,43,41,43,41,48,50,43,48,43,41,48,41,48,43,48], BEAT=.36;
function stopSong(){ if(songOut){ try{ songOut.gain.value=0; songOut.disconnect(); }catch(e){} songOut=null; } }   // jamais deux mélodies à la fois
function playSong(){ const a=audio(); stopSong(); songOut=a.createGain(); songOut.connect(a.destination); const out=songOut, t0=a.currentTime+.1; let b=0;
  for(let i=0;i<SONG.length;i+=2){ tone(SONG[i],t0+b*BEAT,SONG[i+1]*BEAT+.5,.13,0,out); tone(SONG[i]+12,t0+b*BEAT,.25,.03,'sine',out); b+=SONG[i+1]; }
  BASS.forEach((m,i)=>{ tone(m,t0+i*3*BEAT,3*BEAT,.1,'sine',out); tone(m+7,t0+(i*3+1)*BEAT,BEAT,.04,'sine',out); tone(m+12,t0+(i*3+2)*BEAT,BEAT,.04,'sine',out); });
  return b*BEAT*1000; }

/* cœurs : en donner débloque les accessoires de Mandu */
const unlocked=()=>UNLOCK.filter(n=>S.hearts>=n).length;
function wear(){ $$('.acc').forEach(a=>a.classList.toggle('on',+a.dataset.a===S.acc)); }
function hearts(n){ const before=unlocked(); S.hearts+=n; $('#count').textContent=S.hearts;
  if(unlocked()>before){ S.acc=unlocked(); wear(); say(T().look); chord(); burst('star',8); } save(); }

/* collection : montres de l'ours (w1…) et Red Bull (c1…) cachées dans le monde */
const count=k=>Object.keys(S.got).filter(id=>id[0]===k).length;
function collect(id,at,line){ if(S.got[id]) return false; S.got[id]=1; save(); chord(); burst('star',6,at); const w=id[0]==='w', all=count(id[0])===(w?WATCHES:CANS);   // la dernière de chaque série a sa phrase
  say(all?T()[w?'allw':'allc']:line||(w?T().found:pick(CAN[S.lang]))); hearts(all?10:3); return true; }
let boatTaps=0; const bearGift=at=>!S.got.w6&&++boatTaps>=3&&collect('w6',at,WATCH_GIFT[S.lang]);   // la sixième montre : il faut insister auprès de l'ours, sur sa barque
function showBag(){ const u=T(), row=(k,n,draw,vb)=>`<div class="shelf">${Array.from({length:n},(_,i)=>{ const id=k+(i+1), art=`<svg viewBox="${vb}">${draw(i)}</svg>`; return S.got[id]?art:`<button type="button" class="ghost" data-hint="${id}">${art}</button>`; }).join('')}</div>`;
  openSheet(`<h2>${u.watches} · ${count('w')}/${WATCHES}</h2>${row('w',WATCHES,ART.watch,'0 0 40 60')}<h2>${u.cans} · ${count('c')}/${CANS}</h2>${row('c',CANS,ART.can,'-4 -1 28 36')}<p class="note">${u.missing}</p><button type="button" class="x" data-x>${u.ok}</button>`); }

/* feuille du bas : choix, mot du jour, collection */
function openSheet(html){ sheet.innerHTML=html; sheet.hidden=false; }
sheet.addEventListener('click',e=>{ if(e.target.closest('[data-x]')) sheet.hidden=true;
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
    cur=next; document.body.dataset.place=id; next.root.hidden=false; $('.slot',next.root).append(bubble); bubble.classList.add('idle'); labels(); wear(); next.enter&&next.enter();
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
