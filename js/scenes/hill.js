/* ===== la colline de Mandu : la maison. Câlin, journée nulle, fais-moi rire, chanson, appeler mon ours. ===== */
SCENES.hill=(()=>{
  let root, stage, pet, first=true, taps=0, lastPing=0;
  const petXY=()=>{const r=pet.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.5]};
  const react=(cls,ms)=>flash(pet,cls,ms);
  const mood=name=>{ sc++; stopSong(); pet.className=''; if(name)stage.dataset.mood=name; else delete stage.dataset.mood; };   // une seule scène à la fois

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
  <div id="pet">
    <svg id="mandu" viewBox="0 0 240 250" aria-hidden="true">${ART.mandu()}</svg>
    <svg id="moto" viewBox="0 0 300 190" aria-hidden="true">${ART.bike({body:'#D7262E',fork:'#8E96A8',rim:'#2E2E38',text:'',swing:true})}</svg>
    <svg id="can" viewBox="0 0 20 34" aria-hidden="true">${ART.can(0)}</svg>
    <div class="paw" id="pawL"></div><div class="paw" id="pawR"></div>
  </div>
  <nav id="dock">
    <button class="act" id="bHug" type="button"><i><svg><use href="#i-heart"/></svg></i><span data-t="hug"></span></button>
    <button class="act" id="bRain" type="button"><i><svg><use href="#i-cloud"/></svg></i><span data-t="rain"></span></button>
    <button class="act" id="bLol" type="button"><i><svg><use href="#i-laugh"/></svg></i><span data-t="lol"></span></button>
    <button class="act" id="bSong" type="button"><i><svg><use href="#i-note"/></svg></i><span data-t="song"></span></button>
    <button class="act" id="bPing" type="button"><i><svg><use href="#i-plane"/></svg></i><span data-t="ping"></span></button>
  </nav>
</main>
<div class="row2"><button class="chip go" type="button" data-go="map"><svg><use href="#i-map"/></svg><span data-t="map"></span></button><button class="chip" id="wordBtn" type="button"><svg><use href="#i-mail"/></svg><span data-t="word"></span></button></div>`;

  /* les quatre gestes */
  function hug(){ mood(); react('hug joy bearhug',2400); say(speak(HUG)); burst('heart',10,petXY()); chord(); hearts(3); }
  function rain(){ const t=RAIN[S.lang]; mood('rain'); say(t[0]);
    later(3200,()=>say(t[1])); later(6400,()=>{ mood('clear'); react('joy hop',900); say([t[2]+' '+OKAY[0]+'.',OKAY[1]]); burst('flower',7,petXY()); chord(); hearts(3); }); later(11500,()=>mood()); }
  function lol(){ mood(); react('dance joy wide',2000); say(pick(JOKES[S.lang])); later(2000,()=>{ react('fall joy wide',1500); burst('star',6,petXY()); }); hearts(2); }
  function song(){ S.sound=true; labels(); save(); mood(); pet.classList.add('sing'); const ms=playSong(), [x,y]=petXY();   // rappuyer : la chanson repart du début
    [S.lang,...Object.keys(LYRIC).filter(l=>l!==S.lang)].slice(0,3).map(l=>[LYRIC[l]]).concat([LYRIC_KO]).forEach((l,i)=>later(i*ms/4,()=>say(l)));
    for(let i=0;i<ms/600;i++) later(i*600,()=>spawn('note',x+Math.random()*140-70,y-70));
    later(ms+400,()=>{ mood(); react('joy hop',900); burst('heart',6,petXY()); hearts(3); }); }

  /* prévenir l'ours : notification envoyée par ntfy.sh */
  const askPing=()=>{ const u=T(); openSheet(`<h2>${u.ask}</h2>`+u.why.map((w,i)=>`<button type="button" data-why="${i}">${w}</button>`).join('')
    +(OWN_MESSAGE?`<div class="own"><textarea id="ownMsg" rows="2" maxlength="240" placeholder="${u.own}"></textarea><button type="button" class="btn" data-own>${u.send}</button></div>`:'')+`<button type="button" class="x" data-x>${u.x}</button>`); };
  /* i : numéro d'un message tout prêt. own : le message qu'elle a écrit elle-même, envoyé mot pour mot. */
  async function ping(i,own){ const u=T(), low=(own||'').toLowerCase(), r=own&&(REPLIES.find(r=>r.k&&r.k.some(k=>low.includes(k)))||REPLIES[REPLIES.length-1]);
    sheet.hidden=true; if(Date.now()-lastPing<45000){ say(u.wait); return; }
    react('throw joy',1200); const [x,y]=petXY(), pl=document.createElement('div'); pl.className='plane'; pl.style.cssText=`left:${x+40}px;top:${y-60}px`;
    pl.innerHTML='<svg width="52" height="52"><use href="#i-plane"/></svg>'; fx.append(pl); setTimeout(()=>pl.remove(),1700);
    const message=own?`Elle t’écrit : « ${own} »`:PING_TEXT[i], priority=(own?r.urgent:i===3||i===4)?5:4; let reply;
    try{ if(RELAY){ if(own) say(u.sending);   // le relais prévient l'ours et, pour un message libre, rapporte la réponse de Mandu. Sans en-tête : pas d'aller-retour de contrôle en plus.
        const res=await fetch(RELAY,{method:'POST',body:JSON.stringify({message,priority,own:own||'',lang:S.lang,nick:pick(NICKS)}),signal:AbortSignal.timeout?AbortSignal.timeout(20000):undefined}); if(!res.ok) throw 0; reply=(await res.json()).reply; }
      else{ const res=await fetch('https://ntfy.sh/',{method:'POST',body:JSON.stringify({topic:TOPIC,title:'Mandu',message,tags:['bear'],priority})}); if(!res.ok) throw 0; }
      lastPing=Date.now(); say(reply||(own?r[S.lang]:u.sent)); burst('heart',5,petXY()); chord(); flash($('#boat'),'hey',1600); }
    catch(e){ say(u.fail); } }

  /* toucher le ciel : une étoile filante et un rêve */
  function wish(x,y){ const st=document.createElement('div'); st.className='shoot'; st.style.cssText=`left:${x}px;top:${y}px`; fx.append(st); setTimeout(()=>st.remove(),1000); say(pick(DREAMS[S.lang])); chord(); hearts(1); }

  /* toucher n'importe où */
  function tap(e){
    if(e.target.closest('button')) return;
    const wasAsleep=pet.classList.contains('sleep'); if(wasAsleep) pet.classList.remove('sleep');
    if(stage.dataset.mood) return;
    const r=pet.getBoundingClientRect(), dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height*.55), d=Math.hypot(dx,dy)||1;
    $('#eyes').style.transform=`translate(${dx/d*5}px,${dy/d*4}px)`; setTimeout(()=>$('#eyes').style.transform='',900);
    blip(); taps++;
    const under=document.elementsFromPoint(e.clientX,e.clientY), hit=id=>under.some(n=>n.closest&&n.closest(id));
    if(hit('#boat')){ flash($('#boat'),'hey',1500); if(bearGift([e.clientX,e.clientY])) return; spawn('heart',e.clientX,e.clientY); say(pick(BEAR[S.lang])); hearts(1); return; }
    if(hit('#moto')){ flash($('#moto'),'vroom',1500); say(pick(DREAMS[S.lang].slice(0,2))); hearts(1); return; }
    if(hit('#can')){ flash($('#can'),'vroom',1500); if(!collect('c1',[e.clientX,e.clientY])){ spawn('star',e.clientX,e.clientY); say(pick(CAN[S.lang])); hearts(1); } return; }
    if(e.clientY<innerHeight*.3){ wish(e.clientX,e.clientY); return; }
    if(e.target.closest('#pet')){ S.acc=(S.acc+1)%(unlocked()+1); wear(); react('hop joy',600); burst('heart',3,petXY()); hearts(1); if(!wasAsleep) return; }
    else { react('hop',560); spawn(pick(['heart','heart','star','flower']),e.clientX,e.clientY,taps%3?'':pick(STICKERS[S.lang])); hearts(1); }
    if(wasAsleep||taps%4===1) say(speak(wasAsleep?GREET.night:MESSAGES));
  }

  return {id:'hill',html,
    init(r){ root=r; stage=$('#stage',r); pet=$('#pet',r);
      r.addEventListener('pointerdown',tap);
      $('#bHug').onclick=hug; $('#bRain').onclick=rain; $('#bLol').onclick=lol; $('#bSong').onclick=song; $('#bPing').onclick=askPing; $('#wordBtn').onclick=showWord;
      sheet.addEventListener('click',e=>{ const w=e.target.dataset.why; if(w!==undefined) return ping(+w);
        if(e.target.closest('[data-own]')){ const t=$('#ownMsg').value.trim(); if(t) ping(0,t); else $('#ownMsg').focus(); } }); },
    enter(){ mood();
      if(first&&TIME==='night'){ pet.classList.add('sleep'); say('z z z…'); }
      else { say(speak(first?GREET[TIME]:MESSAGES)); if(first) this.weather(); }
      first=false; },
    weather(){ const l=wxLine(); if(l&&!pet.classList.contains('sleep')) later(3400,()=>{ if(!stage.dataset.mood) say(l); }); },   // la météo, dite juste après le bonjour
    lang(){ mood(); say(speak(GREET[TIME])); }};
})();
