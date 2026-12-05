/* ===== la colline de Mandu : la maison. Câlin, journée nulle, fais-moi rire, chanson, appeler mon ours. ===== */
SCENES.hill=(()=>{
  let root, stage, pet, first=true, taps=0, lastPing=0, hugT=0, hugTick=0, bad=RAIN.fr, shooN=0, shooMax=3, rec=null, clip=null, recT=0, recTick=0, voicePre='';
  const recStop=()=>{ clearInterval(recTick); if(rec&&rec.state!=='inactive') rec.stop(); };
  const petXY=()=>{const r=pet.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.5]};
  const react=(cls,ms)=>flash(pet,cls,ms);
  /* une seule scène à la fois : tout ce qui était en cours s'arrête. Le nuage reprend sa taille, sauf quand il s'en va (clear). */
  const mood=name=>{ sc++; stopSong(); hugOff(); recStop(); pet.className=''; delete stage.dataset.kind; if(name!=='clear'){ $('#cloud').style.scale=''; $('#rain').style.opacity=''; }
    if(name)stage.dataset.mood=name; else delete stage.dataset.mood; };

  const PIC=typeof PHOTOS!=='undefined'&&PHOTOS[0];   // leur photo, posée contre le panier (rien si un ancien fichier reste en cache)
  const html=()=>`
<div id="wall"></div>
<svg id="view" viewBox="0 0 260 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <g class="cl"><path d="M20 44a14 14 0 0 1 4-27 20 20 0 0 1 38-2 15 15 0 0 1 22 13 9 9 0 0 1-3 16z" fill="#fff" opacity=".85"/></g>
  <g class="cl" style="animation-duration:150s;animation-delay:-60s"><g fill="#fff" opacity=".85"><circle cx="40" cy="84" r="15"/><circle cx="28" cy="71" r="6.5"/><circle cx="52" cy="71" r="6.5"/></g></g>
  <g class="cl g" style="animation-duration:90s;animation-delay:-30s"><path d="M20 64a14 14 0 0 1 4-27 20 20 0 0 1 38-2 15 15 0 0 1 22 13 9 9 0 0 1-3 16z" fill="#C3CEDA" opacity=".95"/></g>
  <g class="cl g" style="animation-duration:130s;animation-delay:-95s"><path d="M10 30a12 12 0 0 1 4-23 17 17 0 0 1 32-2 13 13 0 0 1 19 11 8 8 0 0 1-3 14z" fill="#D3DBE4" opacity=".95"/></g>
  <g class="cl g" style="animation-duration:100s;animation-delay:-70s"><path d="M30 100a14 14 0 0 1 4-27 20 20 0 0 1 38-2 15 15 0 0 1 22 13 9 9 0 0 1-3 16z" fill="#CBD5DF" opacity=".9"/></g>
  <rect x="-3000" y="124" width="6260" height="90" fill="var(--sea)"/>
  <path d="M-3000 124h6260" stroke="${INK}" stroke-width="2.5"/>
  <path d="M14 146q6-5 12 0M96 168q6-5 12 0M60 140q6-5 12 0M150 152q6-5 12 0M222 170q6-5 12 0" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2" stroke-linecap="round"/>
  <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <circle cx="150" cy="76" r="11" fill="var(--isle)"/><circle cx="200" cy="76" r="11" fill="var(--isle)"/>
    <path d="M120 125c0-38 24-58 55-58s55 20 55 58z" fill="var(--isle)"/>
  </g>
  <path d="M198 72c18 8 30 26 31 52h-22c1-22-1-40-9-52z" fill="var(--isle2)" opacity=".6"/>
  <circle cx="150" cy="77" r="5" fill="var(--isle2)" opacity=".6"/><circle cx="200" cy="77" r="5" fill="var(--isle2)" opacity=".6"/>
  <g stroke="${INK}" stroke-width="2" stroke-linejoin="round">
    <path d="M158 110h20v14h-20z" fill="#FFF8EC"/><path d="M155 111l13-11 13 11z" fill="#E5484D"/><rect x="165" y="114" width="6" height="6" fill="var(--win)"/>
    <path d="M234 125c0-8 6-12 12-12s12 4 12 12z" fill="#9AA3B5"/>
    <path d="M242 114l1-24h6l1 24z" fill="#fff"/><path d="M242.5 104h7" stroke="#E5484D" stroke-width="4"/><circle cx="246" cy="87" r="4" fill="var(--win)"/>
  </g>
  <path id="beam" d="M243 87l-130-20v40z" fill="rgba(255,241,170,.3)"/>
  <g id="boat"><g transform="translate(8 136) scale(1.45)">${ART.boat()}</g></g>
</svg>
<div id="table"></div>
<main id="stage">
  <div id="sky"><div id="moon"></div><div id="daysun"></div><svg id="dipper" viewBox="0 0 200 100" aria-hidden="true"><path d="M10 40L50 30 85 38 120 50 128 82 175 84 182 48 120 50" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/><g fill="#FFF3C4"><circle cx="10" cy="40" r="3.5"/><circle cx="50" cy="30" r="3.5"/><circle cx="85" cy="38" r="3.5"/><circle cx="120" cy="50" r="4"/><circle cx="128" cy="82" r="3.5"/><circle cx="175" cy="84" r="3.5"/><circle cx="182" cy="48" r="4"/></g></svg><svg id="owl" viewBox="0 0 64 44" aria-hidden="true"><g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path class="wing wl" d="M24 22C12 10 4 12 2 20c8-2 14 2 20 8z" fill="#8D6E63"/><path class="wing wr" d="M40 22c12-12 20-10 22-2-8-2-14 2-20 8z" fill="#8D6E63"/><path d="M22 14l2-7 6 4h4l6-4 2 7c5 8 2 22-10 22s-15-14-10-22z" fill="#A1887F"/><circle cx="27" cy="19" r="5.5" fill="#fff"/><circle cx="37" cy="19" r="5.5" fill="#fff"/><path d="M32 22l-2.5 4h5z" fill="#FFB74D"/></g><circle cx="27.5" cy="19.5" r="2.2" fill="${INK}"/><circle cx="36.5" cy="19.5" r="2.2" fill="${INK}"/></svg><div class="wx"></div><div id="rainbow"></div><div id="sun"></div><div id="rain"></div>
    <svg id="cloud" viewBox="0 0 210 100"><path d="M40 86a30 30 0 0 1 4-60 44 44 0 0 1 84-4 34 34 0 0 1 48 30 20 20 0 0 1-6 34z" fill="#DCE8F2" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg></div>
  <div id="bubbleWrap" class="slot"></div>
  <svg id="moto" viewBox="0 0 300 190" aria-hidden="true">${ART.bike({body:'#D7262E',fork:'#8E96A8',rim:'#2E2E38',text:'',swing:true})}</svg>
  <div id="pet">
    <svg id="mandu" viewBox="0 0 240 250" aria-hidden="true">${ART.mandu()}</svg>
    <svg id="can" viewBox="0 0 20 34" aria-hidden="true">${ART.can(0)}</svg>
    <svg id="snap" viewBox="0 0 240 240" aria-hidden="true">${PIC?`<g transform="rotate(-4 120 120)" stroke="${INK}" stroke-width="4" stroke-linejoin="round"><rect x="38" y="6" width="164" height="228" rx="9" fill="#fff"/><clipPath id="snapClip"><rect x="48" y="16" width="144" height="168" rx="4"/></clipPath><image href="${PIC.src}" x="48" y="16" width="144" height="168" preserveAspectRatio="xMidYMin slice" clip-path="url(#snapClip)"/><rect x="48" y="16" width="144" height="168" rx="4" fill="none" stroke-width="3"/>${heart(120,209,.85)}</g>`:''}</svg>
    <div class="paw" id="pawL"></div><div class="paw" id="pawR"></div>
  </div>
  <nav id="dock">
    <button class="act" id="bHug" type="button"><i><svg><use href="#i-heart"/></svg></i><span data-t="hug"></span></button>
    <button class="act" id="bRain" type="button"><i><svg><use href="#i-cloud"/></svg></i><span data-t="rain"></span></button>
    <button class="act" id="bThink" type="button"><i><svg><use href="#i-think"/></svg></i><span data-t="think"></span></button>
    <button class="act" id="bLol" type="button"><i><svg><use href="#i-laugh"/></svg></i><span data-t="lol"></span></button>
    <button class="act" id="bSong" type="button"><i><svg><use href="#i-note"/></svg></i><span data-t="song"></span></button>
    <button class="act" id="bPing" type="button"><i><svg><use href="#i-plane"/></svg></i><span data-t="ping"></span></button>
  </nav>
</main>
<div class="row2"><button class="chip go" type="button" data-go="map"><svg><use href="#i-map"/></svg><span data-t="map"></span></button><button class="chip" id="diaryBtn" type="button"><svg><use href="#i-book"/></svg><span data-t="diary"></span></button><button class="chip" id="wordBtn" type="button"><svg><use href="#i-mail"/></svg><span data-t="word"></span></button></div>`;

  /* ----- câlin : un appui, ou le doigt qui reste et le câlin dure. Un cœur par seconde, et Mandu compte. ----- */
  const thump=()=>{ if(S.sound){ const t=audio().currentTime; tone(45,t,.14,.16,'sine'); tone(43,t+.2,.2,.12,'sine'); } if(navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive)) navigator.vibrate([35,120,50]); };   // le téléphone bat comme un cœur, là où il sait vibrer
  function hugOff(){ clearInterval(hugTick); hugT=0; $('#bHug').classList.remove('on'); }
  function hugStart(){ if(hugT) return; mood(); hugT=Date.now(); pet.classList.add('hug','joy','bearhug'); $('#bHug').classList.add('on'); say(speak(HUG)); burst('heart',8,petXY()); chord(); hearts(3);
    hugTick=setInterval(()=>{ const n=Math.round((Date.now()-hugT)/1000), [x,y]=petXY(); pet.classList.add('held'); spawn('heart',x+Math.random()*120-60,y-50,n>1?n+' s':''); thump(); if(n>=60) hugEnd(); },1000); }
  function hugEnd(){ if(!hugT) return; const ms=Date.now()-hugT, n=Math.round(ms/1000), u=T(), long=pet.classList.contains('held'); hugOff();
    if(!long) return later(Math.max(0,2400-ms),()=>{ pet.classList.remove('hug','joy','bearhug'); if(!S.hug) say(u.hugTip); });   // simple appui : le câlin d'avant, et l'astuce tant qu'elle n'a pas essayé
    pet.className=''; react('joy hop',900); burst('heart',Math.min(16,4+n),petXY()); chord(); hearts(Math.min(7,n>>1));
    const best=n>(S.hug|0), first=!S.hug; if(n>=10) seen('xhug'); if(best){ S.hug=n; save(); if(n>=10) news(NEWS.hug(n),2,true); }
    if(n>=3) say(best&&!first?u.hugBest(n):u.hugLong(n)); }

  /* ----- journée nulle : elle dit laquelle, Mandu répond en conséquence, et c'est elle qui chasse le nuage ----- */
  const KINDS=['tired','sad','angry','stress'];
  const askBad=()=>{ const u=T(); openSheet(`<h2>${u.bad}</h2>`+u.badWhy.map((w,i)=>`<button type="button" data-bad="${i}">${w}</button>`).join('')
    +`<p class="note">${u.tellBad}</p><button type="button" class="x" data-x>${u.x}</button>`); };
  function rain(i){ bad=(BAD[KINDS[i]]||RAIN)[S.lang]; sheet.hidden=true;
    mood('rain'); shooN=0; shooMax=i===2?6:3; if(KINDS[i]) stage.dataset.kind=KINDS[i]; say(bad[0]); seen('b'+i); news(NEWS.bad(BAD_TEXT[i]),4,true);
    later(3800,()=>{ say(bad[1]); if(i===3) pet.classList.add('breath'); }); later(8200,()=>say(T().shoo)); later(26000,sunny); }   // si elle ne touche pas le nuage, le soleil finit par revenir tout seul
  function shoo(at){ const c=$('#cloud'), k=++shooN/shooMax; c.style.scale=1-k*.45; $('#rain').style.opacity=1-k; flash(c,'hit',300); spawn('star',...at);
    if(stage.dataset.kind==='angry'){ buzz(); react('hop',560); } else blip(shooN*2);   // énervée : elle se défoule sur le nuage, il en faut le double
    if(shooN>=shooMax) sunny(); }
  function sunny(){ mood('clear'); react('joy hop',900); say([bad[2]+' '+OKAY[0]+'.',OKAY[1]]); burst('flower',7,petXY()); chord(); hearts(3); later(6000,()=>mood()); }

  /* ----- fais-moi rire : la phrase, un silence, la chute. Dans l'ordre de la liste, jamais deux fois de suite la même. ----- */
  const rim=()=>{ if(S.sound){ const t=audio().currentTime; tone(52,t,.1,.14,'sine'); tone(47,t+.13,.12,.14,'sine'); tone(93,t+.3,.35,.03,'square'); } };
  /* l'ordre : les jeux de mots coréens (AJAE, avec leur explication) sont répartis entre les blagues de sa langue. Renvoie [la blague, son numéro au carnet]. */
  const joke=i=>{ const L=JOKES[S.lang], A=AJAE.length, a=k=>Math.floor(k*A/(L.length+A)); return a(i+1)>a(i)?[AJAE[a(i)],L.length+a(i)]:[L[i-a(i)],i-a(i)]; };
  const flat=m=>typeof m==='string'?m:m[0]+' ('+m[1][S.lang]+')';   // une blague coréenne se copie avec son explication
  const len=m=>typeof m==='string'?m.length:m[0].length+m[1][S.lang].length;
  /* fais-moi rire. De temps en temps, à la place d'une blague, Mandu sort un sticker de fou (FOU), tant qu'il en reste à découvrir. */
  function lol(){ const k=FOU.findIndex((f,n)=>!S.seen['k'+n]); S.lols=(S.lols|0)+1;
    if(k>=0&&S.lols%4===2){ save(); mood(); react('hop joy',700); say(T().fouTease); return later(1500,()=>{ seen('k'+k); rim(); hearts(3); showFou(k); }); }
    const i=(S.joke|0)%(JOKES[S.lang].length+AJAE.length), [j,id]=joke(i); S.joke=i+1; save(); seen('j'+id); mood(); react('hop',560); say(j[0]);
    later(1700+len(j[0])*30,()=>{ say(j[1]); offerCopy(flat(j[0])+'\n'+flat(j[1])); rim(); react(id?'dance joy wide':'fall joy wide',id?2000:1500); burst('star',6,petXY()); hearts(2); }); }   // la première se joue : il tombe pour de vrai

  /* ----- chanson : Mandu en chante trois, et il a une liste à faire écouter ----- */
  const askSong=()=>{ const u=T(); openSheet(`<h2>${u.sing}</h2>`+u.tunes.map((w,i)=>`<button type="button" data-tune="${i}">${w}</button>`).join('')
    +`<button type="button" class="more" data-songs>${u.listen}</button><button type="button" class="x" data-x>${u.x}</button>`); };
  function song(n){ sheet.hidden=true; S.sound=true; labels(); save(); mood(); pet.classList.add('sing'); const ms=playSong(n), [x,y]=petXY(), L=LYRICS[n]; seen('t'+n);   // rechoisir : la chanson repart du début
    [S.lang,...Object.keys(UI).filter(l=>l!==S.lang)].slice(0,3).map(l=>[L[l]]).concat([L.ko]).forEach((l,i)=>later(i*ms/4,()=>say(l)));
    for(let i=0;i<ms/600;i++) later(i*600,()=>spawn('note',x+Math.random()*140-70,y-70));
    later(ms+400,()=>{ mood(); hearts(3); if(n===1){ pet.classList.add('sleep'); return say('z z z…'); }   // après la berceuse, c'est lui qui dort
      react('joy hop',900); burst(n?'star':'heart',n?10:6,petXY()); }); }

  /* ----- son journal : il reste sur son appareil (S.diary, la plus récente en premier). Rien ne part tout seul et l'ours n'est pas prévenu qu'elle écrit.
     Pour partager : elle ouvre une page, garde ce qu'elle veut dans une copie, et envoie. Sa page, elle, ne change pas. ----- */
  const day=(d,full)=>new Date(d).toLocaleString(S.lang,{weekday:full?'long':undefined,day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
  const dname=p=>p.w&&T().dreamT?`${T().dreamT} · ${new Date(p.d).toLocaleDateString(S.lang,{day:'numeric',month:'long'})}`:day(p.d);   // une page de rêve porte son nom
  function showDiary(){ const u=T(); blip(5);
    openSheet(`<h2>${u.diaryT}</h2><div class="own col"><textarea id="diaryMsg" rows="4" maxlength="2000" placeholder="${u.diaryPh}">${esc(S.draft||'')}</textarea><button type="button" class="btn" data-dkeep>${u.diaryKeep}</button></div>`
      +(S.diary.length?`<div class="songs pages">${S.diary.map((p,i)=>`<button type="button" class="page" data-dpage="${i}"><b>${dname(p)}${p.s?`<i>${u.diaryMark}</i>`:''}</b><span>${esc(p.t.slice(0,90))}</span></button>`).join('')}</div>`:'')
      +`<p class="note">${u.diaryNote}</p><button type="button" class="x" data-x>${u.ok}</button>`); }
  function keepPage(){ const f=$('#diaryMsg'), t=f.value.trim(); if(!t) return f.focus(); S.diary.unshift({d:Date.now(),t}); S.draft=''; save(); seen('xdiary');
    sheet.hidden=true; mood(); react('hop joy',700); say(T().diaryKept); chord(); }
  function showPage(i){ const u=T(), p=S.diary[i]; if(!p) return showDiary();
    openSheet(`<h2>${p.w?dname(p):day(p.d,1)}</h2><p class="read">${esc(p.t)}</p><button type="button" class="more" data-dshare="${i}">${u.share}</button><button type="button" data-ddel="${i}">${u.diaryDel}</button><button type="button" class="x" data-dback>${u.back}</button>`); }
  function sharePage(i){ const u=T(), p=S.diary[i];
    openSheet(`<h2>${u.share}</h2><p class="note">${u.diaryPart}</p><div class="own col"><textarea id="diaryCut" rows="5" maxlength="600">${esc(p.t.slice(0,600))}</textarea><button type="button" class="btn" data-dsend="${i}">${u.send}</button></div><button type="button" class="x" data-dpage="${i}">${u.back}</button>`); }
  function sendPage(i){ const f=$('#diaryCut'), t=f.value.trim(), p=S.diary[i]; if(!t) return f.focus(); sheet.hidden=true; mood();
    sendBear((p.w&&NEWS.dream||NEWS.diary)(t),T().diarySent).then(ok=>{ if(ok){ p.s=1; save(); } }); }   // « envoyé » ne s'affiche que si c'est vraiment parti
  function delPage(b){ if(!b.dataset.sure){ b.dataset.sure=1; b.textContent=T().diarySure; return; } S.diary.splice(+b.dataset.ddel,1); save(); showDiary(); }   // deux appuis pour supprimer
  /* son rêve à elle : une page de son journal, marquée (w). Comme le reste du journal, elle reste sur son appareil et ne part que si elle l'envoie. */
  function askDream(){ const u=T(); blip(5);
    openSheet(`<h2>${u.dreamT}</h2><div class="own col"><textarea id="dreamMsg" rows="4" maxlength="2000" placeholder="${u.dreamPh}">${esc(S.wdraft||'')}</textarea><button type="button" class="btn" data-wkeep>${u.diaryKeep}</button></div><p class="note">${u.diaryNote}</p><button type="button" class="x" data-x>${u.x}</button>`); }
  function keepDream(){ const f=$('#dreamMsg'), t=f.value.trim(); if(!t) return f.focus(); S.diary.unshift({d:Date.now(),t,w:1}); S.wdraft=''; save(); seen('xdiary');
    sheet.hidden=true; mood(); react('hop joy',700); say(T().dreamKept); chord(); burst('star',6,petXY()); }
  /* prévenir l'ours : notification envoyée par ntfy.sh */
  const askPing=()=>{ const u=T(); openSheet(`<h2>${u.ask}</h2><button type="button" class="more" data-why="6">${SAVE_ME}</button>`+u.why.map((w,i)=>`<button type="button" data-why="${i}">${w}</button>`).join('')
    +(OWN_MESSAGE?`<div class="own tri"><textarea id="ownMsg" rows="2" maxlength="240" placeholder="${u.own}"></textarea>${voiceBox('Elle t’a laissé un vocal',1)}<button type="button" class="btn" data-own>${u.send}</button></div>`:'')+`<button type="button" class="x" data-x>${u.x}</button>`); };
  /* i : numéro d'un message tout prêt. own : le message qu'elle a écrit elle-même, envoyé mot pour mot. pre : ce qui l'annonce à l'ours. */
  async function ping(i,own,pre){ const u=T(), low=(own||'').toLowerCase(), r=own&&(REPLIES.find(r=>r.k&&r.k.some(k=>low.includes(k)))||REPLIES[REPLIES.length-1]);
    sheet.hidden=true; if(!own&&Date.now()-lastPing<45000){ say(u.wait); return; }   // la minute d'attente vaut pour les boutons tout prêts ; ce qu'elle a écrit part toujours, sinon son texte serait perdu
    react('throw joy',1200); const [x,y]=petXY(); plane(x+40,y-60);
    const message=own?`${pre||'Elle t’écrit'} : « ${own} »`:PING_TEXT[i], priority=(own?r.urgent:i===3||i===4)?5:4;
    try{ if(RELAY&&own) say(u.sending);   // avec le relais, un message libre revient avec la réponse de Mandu
      const reply=await tellBear(message,priority,own);
      lastPing=Date.now(); say(reply||(own?r[S.lang]:i===6?u.saved:i===7?u.thinkSent:u.sent)); burst('heart',5,petXY()); chord(); flash($('#boat'),'hey',1600); }
    catch(e){ say(u.fail); } }

  /* ----- je pense trop : trois façons de sortir ça de sa tête. Le dire (un appui) et en parler (un mot ou un vocal) préviennent l'ours ; le journal reste à elle. ----- */
  const askThink=()=>{ const u=T(); openSheet(`<h2>${u.thinkT}</h2><p class="ask">${u.thinkAsk}</p><button type="button" class="more" data-why="7">${u.thinkTell}</button><button type="button" data-think="talk">${u.thinkTalk}</button><button type="button" data-think="diary">${u.thinkDiary}</button><p class="note">${u.thinkNote}</p><button type="button" class="x" data-x>${u.x}</button>`); };
  const talkThink=()=>{ const u=T(); openSheet(`<h2>${u.thinkTalk}</h2><div class="own col"><textarea id="thinkMsg" rows="4" maxlength="600" placeholder="${u.thinkPh}"></textarea><button type="button" class="btn" data-tsend>${u.send}</button></div>`+voiceBox('Elle pense trop et t’a laissé un vocal')+`<button type="button" class="x" data-think="back">${u.back}</button>`); };

  /* ----- message vocal : le bouton ouvre une feuille à part. Elle enregistre (une minute au plus), elle réécoute, et rien ne part avant « Envoyer ».
     Sans relais, le fichier passe par ntfy.sh, qui le garde 3 heures : il est déposé sur un canal à part (TOPIC-v), puis l'ours reçoit sa notification, dont le lien ouvre le vocal. ----- */
  const MIC=!RELAY&&navigator.mediaDevices&&window.MediaRecorder;   // ponytail: pas de vocal par le relais tant qu'il ne sait pas garder un fichier (à écrire avec lui)
  const voiceBox=(pre,small)=>MIC?`<button type="button" class="mic${small?' sq':''}" data-voice="${pre}"${small?` aria-label="${T().voice}"`:''}><svg><use href="#i-mic"/></svg>${small?'':`<span>${T().voice}</span>`}</button>`:'';   // pre : ce qui annonce le vocal à l'ours. small : le micro seul, à côté du champ
  function voiceSheet(pre){ voicePre=pre; clip=null; openSheet(`<h2>${T().voice}</h2><div class="voice"></div><button type="button" class="x" data-x>${T().x}</button>`); record($('.voice',sheet)); }
  async function record(box){ const u=T(); if(rec&&rec.state==='recording') return recStop();
    let stream; try{ stream=await navigator.mediaDevices.getUserMedia({audio:true}); }catch(e){ sheet.hidden=true; return say(u.voiceNo); }
    if(sheet.hidden||!box.isConnected) return stream.getTracks().forEach(k=>k.stop());   // elle a fermé pendant la demande d'accès au micro
    const type=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm'].find(m=>MediaRecorder.isTypeSupported(m)), parts=[], r=rec=new MediaRecorder(stream,type?{mimeType:type}:{}); recT=Date.now();
    r.ondataavailable=e=>parts.push(e.data);
    r.onstop=()=>{ stream.getTracks().forEach(k=>k.stop()); clearInterval(recTick); if(sheet.hidden||!box.isConnected) return;   // feuille fermée : l'enregistrement est jeté
      clip={blob:new Blob(parts,{type:r.mimeType||type||'audio/mp4'}),secs:Math.max(1,Math.round((Date.now()-recT)/1000))};
      box.innerHTML=`<audio controls src="${URL.createObjectURL(clip.blob)}"></audio><div class="duo"><button type="button" data-rec>${u.voiceRedo}</button><button type="button" class="more" data-vsend>${u.voiceSend}</button></div>`; };
    box.innerHTML=`<button type="button" class="mic on" data-rec><svg><use href="#i-mic"/></svg><span></span></button>`; r.start();
    const tick=()=>{ const n=Math.round((Date.now()-recT)/1000), b=$('span',box); if(b) b.textContent=`${u.voiceStop} · 0:${String(n).padStart(2,'0')}`; if(n>=60) recStop(); }; tick(); recTick=setInterval(tick,500); }
  async function sendVoice(){ const u=T(), v=clip; if(!v) return; sheet.hidden=true; react('throw joy',1200); const [x,y]=petXY(); plane(x+40,y-60); say(u.sending);
    try{ const up=await fetch('https://ntfy.sh/'+TOPIC+'-v?filename=vocal.'+(/webm/.test(v.blob.type)?'webm':'m4a'),{method:'PUT',body:v.blob}); if(!up.ok) throw 0;
      await tellBear(`${voicePre} (${v.secs} s). Touche pour l’écouter. Il s’efface dans 3 heures.`,4,'',(await up.json()).attachment.url);
      lastPing=Date.now(); clip=null; say(u.voiceSent); burst('heart',5,petXY()); chord(); flash($('#boat'),'hey',1600); }
    catch(e){ say(u.fail); } }

  /* leurs photos, en grand. Elles restent dans l'appli : rien n'est envoyé. */
  function showPhoto(i){ const p=PHOTOS[i], n=PHOTOS.length; blip(9);
    openSheet(`<img class="photo" src="${p.src}" alt="">`+(p[S.lang]?`<h2>${p[S.lang]}</h2>`:'')+(n>1?`<button type="button" class="more" data-photo="${(i+1)%n}">${T().photoNext}</button>`:'')+`<button type="button" class="x" data-x>${T().ok}</button>`); }

  /* toucher le ciel : une étoile filante et un rêve, puis « Et ton rêve à toi ? » sous la bulle, sans insister : le bouton part à la phrase suivante */
  function wish(x,y){ const st=document.createElement('div'); st.className='shoot'; st.style.cssText=`left:${x}px;top:${y}px`; fx.append(st); setTimeout(()=>st.remove(),1000); const k=Math.random()*DREAMS[S.lang].length|0; seen('d'+k); say(DREAMS[S.lang][k]); if(T().dreamAsk&&typeof offer==='function') offer(T().dreamAsk,askDream); chord(); hearts(1); }

  /* toucher n'importe où */
  function tap(e){
    if(e.target.closest('button')) return;
    if(stage.dataset.mood==='rain'&&e.target.closest('#cloud')) return shoo([e.clientX,e.clientY]);
    const wasAsleep=pet.classList.contains('sleep'); if(wasAsleep) pet.classList.remove('sleep');
    if(stage.dataset.mood) return;
    const r=pet.getBoundingClientRect(), dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height*.55), d=Math.hypot(dx,dy)||1;
    $('#eyes').style.transform=`translate(${dx/d*5}px,${dy/d*4}px)`; setTimeout(()=>$('#eyes').style.transform='',900);
    blip(); taps++;
    const under=document.elementsFromPoint(e.clientX,e.clientY), hit=id=>under.some(n=>n.closest&&n.closest(id));
    if(hit('#boat')){ flash($('#boat'),'hey',1500); if(bearGift([e.clientX,e.clientY])) return; spawn('heart',e.clientX,e.clientY); say(pick(BEAR[S.lang])); hearts(1); return; }
    if(PIC&&hit('#snap')){ flash($('#snap'),'vroom',1500); if(!S.photo){ S.photo=1; save(); hearts(3); } $('#snap').classList.remove('new'); return later(350,()=>showPhoto(0)); }   // leur photo : elle s'ouvre en grand
    if(hit('#moto')){ flash($('#moto'),'vroom',1500); say(pick(DREAMS[S.lang].slice(0,2))); hearts(1); return; }
    if(hit('#can')){ flash($('#can'),'vroom',1500); if(!collect('c1',[e.clientX,e.clientY])){ spawn('star',e.clientX,e.clientY); say(pick(CAN[S.lang])); hearts(1); } return; }
    if(e.clientY<innerHeight*.3){ wish(e.clientX,e.clientY); return; }
    if(e.target.closest('#pet')){ S.acc=(S.acc+1)%(unlocked()+1); wear(); react('hop joy',600); burst('heart',3,petXY()); hearts(1); if(!wasAsleep) return; }
    else { react('hop',560); spawn(pick(['heart','heart','star','flower']),e.clientX,e.clientY,taps%3?'':pick(STICKERS[S.lang])); hearts(1); }
    if(wasAsleep||taps%4===1) say(speak(wasAsleep&&TIME==='night'?GREET.night:MESSAGES));
  }

  return {id:'hill',html,
    init(r){ root=r; stage=$('#stage',r); pet=$('#pet',r);
      r.addEventListener('pointerdown',tap);
      $('#bRain').onclick=askBad; $('#bThink').onclick=askThink; $('#bLol').onclick=lol; $('#bSong').onclick=askSong; $('#bPing').onclick=askPing; $('#wordBtn').onclick=showWord; $('#diaryBtn').onclick=showDiary;
      const h=$('#bHug');   // le câlin se tient : appui, puis relâché
      h.addEventListener('pointerdown',e=>{ try{ h.setPointerCapture(e.pointerId); }catch(err){} hugStart(); });
      ['pointerup','pointercancel','lostpointercapture'].forEach(n=>h.addEventListener(n,hugEnd));
      h.addEventListener('contextmenu',e=>e.preventDefault());
      h.addEventListener('keydown',e=>{ if((e.key===' '||e.key==='Enter')&&!e.repeat){ e.preventDefault(); hugStart(); } });
      h.addEventListener('keyup',e=>{ if(e.key===' '||e.key==='Enter') hugEnd(); });
      sheet.addEventListener('input',e=>{ if(e.target.id==='diaryMsg'){ S.draft=e.target.value; save(); } if(e.target.id==='dreamMsg'){ S.wdraft=e.target.value; save(); } });   // ce qu'elle écrit n'est pas perdu si la feuille se ferme
      sheet.addEventListener('click',e=>{ if(rec&&rec.state==='recording'&&!e.target.closest('[data-rec]')) recStop();   // elle touche autre chose pendant qu'elle enregistre : on arrête
        const d=e.target.dataset; if(d.why!==undefined) return ping(+d.why); if(d.bad!==undefined) return rain(+d.bad); if(d.tune!==undefined) return song(+d.tune);
        const q=a=>e.target.closest('[data-'+a+']'); let b;
        if(b=q('voice')) return voiceSheet(b.dataset.voice); if(b=q('rec')) return record(b.closest('.voice')); if(q('vsend')) return sendVoice();
        if(b=q('think')) return b.dataset.think==='talk'?talkThink():b.dataset.think==='diary'?showDiary():askThink();
        if(q('tsend')){ const f=$('#thinkMsg'), m=f.value.trim(); return m?ping(0,m,'Elle pense trop et t’écrit'):f.focus(); }
        if(q('wkeep')) return keepDream(); if(q('dkeep')) return keepPage(); if(b=q('dpage')) return showPage(+b.dataset.dpage); if(q('dback')) return showDiary();
        if(b=q('dshare')) return sharePage(+b.dataset.dshare); if(b=q('dsend')) return sendPage(+b.dataset.dsend); if(b=q('ddel')) return delPage(b);
        if(b=q('photo')) return showPhoto(+b.dataset.photo);
        if(e.target.closest('[data-songs]')) return showSongs();
        if(e.target.closest('[data-own]')){ const t=$('#ownMsg').value.trim(); if(t) ping(0,t); else $('#ownMsg').focus(); } }); },
    leave(){ mood(); },
    enter(){ mood(); $('#snap').classList.toggle('new',!S.photo);
      if(first&&TIME==='night'){ pet.classList.add('sleep'); say('z z z…'); }
      else { say(speak(first?GREET[TIME]:MESSAGES)); if(first) this.weather(); }
      first=false; },
    weather(){ const l=wxLine(); if(l&&!pet.classList.contains('sleep')) later(3400,()=>{ if(!stage.dataset.mood) say(l); }); },   // la météo, dite juste après le bonjour
    lang(){ mood(); say(speak(GREET[TIME])); }};
})();
