/* ===== la salle, et le McDo collé contre. On brûle, on traverse la porte, on récupère tout. Bilan : zéro. ===== */
SCENES.gym=(()=>{
  let root, raf=0, st={phase:0};
  const REPS=8, KCAL=50, FLOOR=560, REST=-96, TOP=-250, TRAY=-246;
  const ease=t=>t*t*(3-2*t), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const wrap=s=>`<g stroke="${INK}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
  const FOOD=[
    wrap(`<path d="M-13-3a13 10 0 0 1 26 0z" fill="#E8A951"/><rect x="-13" y="-1" width="26" height="6" rx="3" fill="#7A4A2A"/><path d="M-14-2.500q3.500 4 7 0t7 0 7 0 7 0" fill="none" stroke="#7BB661" stroke-width="3"/><rect x="-12.500" y="5" width="25" height="6" rx="3" fill="#E8A951"/>`),
    wrap(`<rect x="-9" y="-13" width="4.500" height="15" rx="1" fill="#FFD166"/><rect x="-4" y="-17" width="4.500" height="19" rx="1" fill="#FFD166"/><rect x="1" y="-15" width="4.500" height="17" rx="1" fill="#FFD166"/><rect x="5.500" y="-12" width="4.500" height="14" rx="1" fill="#FFD166"/><path d="M-11-3h22l-3 15h-16z" fill="#E5484D"/>`),
    wrap(`<path d="M-11 1c-2-9 6-12 12-10s12 2 10 10-8 9-13 8-8-2-9-8z" fill="#D9963A"/><path d="M-4-4q3-2 6 0" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>`),
    wrap(`<path d="M2-13l3-8" fill="none" stroke-width="2.500"/><rect x="-9.500" y="-13" width="19" height="5" rx="2" fill="#fff"/><path d="M-8-8h16l-2 20h-12z" fill="#fff"/><path d="M-7.400-2h14.800l-.800 8h-13.200z" fill="#E5484D" stroke="none"/>`)];
  const dumb=(x,y,c)=>`<path d="M${x-9} ${y}h18" stroke-width="3"/><rect x="${x-13}" y="${y-7}" width="6" height="14" rx="2" fill="${c}"/><rect x="${x+7}" y="${y-7}" width="6" height="14" rx="2" fill="${c}"/>`;

  const html=()=>`
<div class="art"><svg id="gymSvg" viewBox="0 -110 400 730" preserveAspectRatio="xMidYMax meet">
  <g id="cam">
    <!-- la salle -->
    <rect x="-3000" y="-3000" width="3400" height="3330" fill="#DCE8F2"/><rect x="-3000" y="292" width="3400" height="38" fill="#C2D5E6"/>
    <rect x="-3000" y="330" width="3400" height="4000" fill="#8FA0BE"/>
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <rect x="22" y="112" width="150" height="150" rx="6" fill="#EAF7FF"/><path d="M40 190l44-60M58 212l70-96M118 240l40-54" stroke="#fff" stroke-width="7"/><rect x="22" y="112" width="150" height="150" rx="6" fill="none"/>
      <g class="gag" data-gag="poster"><rect x="192" y="112" width="118" height="86" rx="3" fill="#FFF8E1"/></g>
      <g stroke-width="2.500"><path d="M34 286h132M34 314h132" stroke-width="4"/><path d="M30 268v62M170 268v62" stroke-width="4"/>
        ${dumb(56,279,'#E5484D')}${dumb(100,279,'#3D5A80')}${dumb(144,279,'#FFD166')}${dumb(56,307,'#7BB661')}${dumb(100,307,'#B79CED')}${dumb(144,307,'#2E2E38')}</g>
      <path d="M292 310a9 9 0 0 1 18 0" fill="none" stroke-width="4"/><circle cx="301" cy="320" r="12" fill="#2E2E38"/>
      <g class="find" data-find="c6" transform="translate(262 299) scale(.9)" stroke-width="2">${ART.can(5)}<rect x="-8" y="-8" width="36" height="50" fill="transparent" stroke="none"/></g>
      <rect x="328" y="150" width="66" height="180" fill="#7C93B8"/><rect x="336" y="160" width="50" height="126" rx="3" fill="#FFE9B8"/><rect x="336" y="232" width="50" height="12" fill="#E5484D" stroke="none"/><rect x="336" y="160" width="50" height="126" rx="3" fill="none"/><circle cx="341" cy="300" r="3" fill="#FFD166" stroke-width="2"/>
      <g class="gag" data-gag="exit"><rect x="328" y="110" width="66" height="30" rx="5" fill="#2F9E5B"/><path d="M338 125h18M350 118l7 7-7 7" fill="none" stroke="#fff" stroke-width="3.500"/><g transform="translate(378 125) scale(.8)">${FOOD[0]}</g></g>
      <rect x="104" y="548" width="192" height="30" rx="6" fill="#D9BE94"/><path d="M152 548v30M200 548v30M248 548v30" stroke-width="1.500" opacity=".5"/>
    </g>
    <g class="gag" data-gag="poster" font-family="Fredoka,sans-serif" font-weight="600" text-anchor="middle" fill="${INK}"><text x="251" y="139" font-size="19">NO PAIN</text><text x="251" y="162" font-size="19">NO GAIN</text><path d="M229 156h44" stroke="#E5484D" stroke-width="3.500" stroke-linecap="round"/>
      <text x="254" y="188" font-family="Patrick Hand,Gaegu,cursive" font-size="23" fill="#E5484D" transform="rotate(-5 254 188)">NUGGETS</text></g>

    <!-- le McDo -->
    <rect x="400" y="-3000" width="3000" height="3330" fill="#FFF3D6"/><rect x="400" y="292" width="3000" height="38" fill="#E5484D"/>
    <rect x="400" y="330" width="3000" height="4000" fill="url(#tiles)"/>
    <path d="M-3000 330h6400M400-3000V330" stroke="${INK}" stroke-width="3"/>
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <g class="gag" data-gag="menu"><rect x="426" y="112" width="100" height="68" rx="5" fill="#2E2E38"/><rect x="534" y="112" width="100" height="68" rx="5" fill="#2E2E38"/><rect x="642" y="112" width="100" height="68" rx="5" fill="#2E2E38"/>
        <g transform="translate(456 142) scale(1.300)">${FOOD[0]}</g><g transform="translate(672 146) scale(1.300)">${FOOD[1]}</g></g>
      <rect x="752" y="112" width="40" height="110" rx="5" fill="url(#gsky)"/><path d="M752 167h40" stroke-width="2.500"/>
      <rect x="432" y="250" width="318" height="80" fill="#E5484D"/><rect x="432" y="284" width="318" height="11" fill="#FFD166" stroke="none"/><rect x="432" y="250" width="318" height="80" fill="none"/>
      <rect x="424" y="236" width="334" height="15" rx="4" fill="#C99A56"/>
      <rect x="452" y="204" width="46" height="32" rx="4" fill="#9AA3B5"/><rect x="458" y="210" width="34" height="14" rx="2" fill="#CDEBFA" stroke-width="2"/>
      <path d="M598 236v-36l6-6h22l6 6v36z" fill="#D9BE94"/><path d="M604 194l6 8h10l6-8" fill="none" stroke-width="2"/><circle cx="615" cy="218" r="6" fill="#E5484D" stroke-width="2"/>
      <g transform="translate(670 222)">${FOOD[3]}</g><g transform="translate(540 226) scale(.9)">${FOOD[2]}</g><g transform="translate(560 228) scale(.9)">${FOOD[2]}</g>
    </g>
    <g class="gag" data-gag="menu" font-family="Fredoka,sans-serif" font-weight="600" fill="#fff"><text x="584" y="143" text-anchor="middle" font-size="17">MENU <tspan font-family="Jua,Gaegu,sans-serif">곰</tspan></text><text x="584" y="167" text-anchor="middle" font-size="17" fill="#FFD166">× 2</text>
      <text x="476" y="170" font-size="11" fill="#FFD166">+${KCAL} kcal</text><text x="692" y="170" font-size="11" fill="#FFD166">+${KCAL} kcal</text></g>

    <g id="gItems"></g>
    <g id="gBear" data-f="0" transform="translate(200 ${FLOOR})"><g id="gBearIn">
      ${ART.bear()}
      <g id="gSweat" fill="#7CC6FE" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M-64-190q-7 10 0 14 7-4 0-14z"/><path d="M66-176q-7 10 0 14 7-4 0-14z"/></g>
      <path id="gArmsO" fill="none" stroke="${INK}" stroke-width="27" stroke-linecap="round"/><path id="gArmsI" fill="none" stroke="#B07A4B" stroke-width="20" stroke-linecap="round"/>
      <g id="gBar" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"><path d="M-118 0h236" stroke-width="8"/><path d="M-118 0h236" stroke="#D5DAE3" stroke-width="3.500"/>
        <rect x="-110" y="-31" width="14" height="62" rx="5" fill="#3D5A80"/><rect x="-95" y="-21" width="10" height="42" rx="4" fill="#E5484D"/><rect x="96" y="-31" width="14" height="62" rx="5" fill="#3D5A80"/><rect x="85" y="-21" width="10" height="42" rx="4" fill="#E5484D"/></g>
      <g id="gTray"><g id="gPile"></g><rect x="-72" y="${TRAY}" width="144" height="12" rx="6" fill="#C99A56" stroke="${INK}" stroke-width="3"/></g>
    </g></g>
  </g>

  <!-- la balance : à gauche ce qui est brûlé, à droite ce qui est mangé -->
  <g id="gScale" transform="translate(200 14) scale(.86)">
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-18 70h36l-6-10h-24z" fill="#9AA3B5"/><rect x="-3.500" y="14" width="7" height="47" fill="#C9CED8"/>
      <g id="gBeam"><path d="M-70 14H70" stroke-width="8"/><path d="M-70 14H70" stroke="#FFD166" stroke-width="3.500"/>
        <g class="pan" style="transform-origin:-70px 14px"><path d="M-70 14l-15 28M-70 14l15 28" fill="none" stroke-width="1.800"/><path d="M-89 42h38a19 9 0 0 1-38 0z" fill="#D5DAE3"/><g stroke-width="2.200">${dumb(-70,34,'#3D5A80')}</g></g>
        <g class="pan" style="transform-origin:70px 14px"><path d="M70 14l-15 28M70 14l15 28" fill="none" stroke-width="1.800"/><path d="M51 42h38a19 9 0 0 1-38 0z" fill="#D5DAE3"/><g transform="translate(70 31) scale(.8)">${FOOD[0]}</g></g>
      </g>
      <circle cx="0" cy="14" r="5.500" fill="#E5484D"/>
    </g>
    <text id="gBurn" class="kc" x="-70" y="92"></text><text id="gEat" class="kc" x="70" y="92"></text><text id="gNet" class="kc net" x="0" y="92"></text>
  </g>
</svg></div>
<div class="row2"><button class="chip" type="button" data-go="map"><svg><use href="#i-back"/></svg><span data-t="map"></span></button></div>
<div class="slot dlg"></div>
<button class="cta" id="liftBtn" type="button"></button>`;

  const face=n=>$('#gBear').dataset.f=n;
  const arms=y=>{ const k=clamp((REST-y)/(REST-TOP),0,1), d=s=>`M${44*s}-112Q${(84-k*16)*s} ${(-112+y)/2+18} ${62*s} ${y}`; $('#gArmsO').setAttribute('d',d(-1)+d(1)); $('#gArmsI').setAttribute('d',d(-1)+d(1)); $('#gBar').setAttribute('transform',`translate(0 ${y})`); };
  const headXY=()=>{ const r=$('#gBear').getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height*.3]; };
  function hud(){ const u=T(); $('#gBurn').textContent=st.burn?'−'+st.burn:'0'; $('#gEat').textContent=st.eat?'+'+st.eat:'0';
    $('#gNet').textContent=st.phase===4?u.balance:''; $('#gBeam').style.setProperty('--a',clamp((st.eat-st.burn)/(REPS*KCAL)*15,-15,15)+'deg');
    const b=$('#liftBtn'); b.hidden=st.phase===2||st.phase===3; b.textContent=st.phase===4?u.again:`${u.lift} · ${st.reps}/${REPS}`; }
  function reset(){ sc++; st={phase:0,lift:0,cool:0,reps:0,burn:0,eat:0,pile:0,items:[],spawn:0,bx:200,tx:200,last:performance.now()};
    $('#cam').style.transform=''; $('#gItems').innerHTML=''; $('#gPile').innerHTML=''; $('#gPile').classList.remove('gulp'); $('#gTray').style.display='none'; $('#gBar').style.display=''; $('#gScale').classList.remove('even'); $('#gBearIn').classList.remove('walk');
    face(0); arms(REST); hud(); say(T().gym1); }

  function tap(){ if(st.phase>1) return; st.phase=1; if(st.cool<=0){ st.lift+=.24; blip(Math.round(st.lift*7)); } }
  function rep(){ st.reps++; st.burn+=KCAL; st.cool=.42; spawn(null,...headXY(),`−${KCAL} kcal`); chord(); hud(); if(st.reps>=REPS) toMcdo(); }
  function toMcdo(){ st.phase=2; st.lift=0; st.tx=600; face(2); say(T().gym2); $('#gBar').style.display='none'; $('#gTray').style.display=''; arms(TRAY+10);
    $('#cam').style.transform='translateX(-400px)'; $('#gBearIn').classList.add('walk'); hud();
    later(1500,()=>{ st.phase=3; $('#gBearIn').classList.remove('walk'); }); }
  function drop(){ const k=Math.random()*FOOD.length|0, el=document.createElementNS('http://www.w3.org/2000/svg','g'); el.innerHTML=FOOD[k]; $('#gItems').append(el);
    st.items.push({el,k,x:470+Math.random()*260,y:60,v:150+Math.random()*70,r:Math.random()*40-20}); }
  function grab(it){ it.el.remove(); const dx=clamp(it.x-st.bx,-44,44);
    $('#gPile').insertAdjacentHTML('beforeend',`<g transform="translate(${dx.toFixed(0)} ${TRAY-11-st.pile*13}) rotate(${(it.r/2).toFixed(0)}) scale(1.150)">${FOOD[it.k]}</g>`);
    st.pile++; st.eat+=KCAL; spawn(null,...headXY(),`+${KCAL} kcal`); blip([0,4,7,12][st.pile%4]); hud(); if(st.eat>=st.burn) finish(); }
  function finish(){ st.phase=4; st.items.forEach(i=>i.el.remove()); st.items=[]; S.gym++; save(); hud(); news(NEWS.gym);
    later(500,()=>{ $('#gPile').classList.add('gulp'); chord(); burst('star',10,headXY()); $('#gScale').classList.add('even'); say(T().gymEnd); hearts(5); });
    later(3400,()=>say(JOKES[S.lang][3].join(' '))); later(6400,()=>{ if(!S.got.w2) collect('w2',headXY()); }); }

  function tick(now){ raf=requestAnimationFrame(tick); const dt=Math.min(.05,(now-st.last)/1000); st.last=now;
    if(st.phase<=1){ st.lift=Math.max(0,st.lift-dt*(st.cool>0?3.4:.55)); if(st.cool>0) st.cool-=dt; else if(st.lift>=1) rep();
      if(st.phase<=1){ arms(REST+(TOP-REST)*ease(Math.min(1,st.lift))); face(st.lift>.12?1:0); } }
    st.bx+=(st.tx-st.bx)*Math.min(1,dt*(st.phase===2?2.6:10)); $('#gBear').setAttribute('transform',`translate(${st.bx.toFixed(1)} ${FLOOR})`);
    if(st.phase===3){ st.spawn-=dt; if(st.spawn<=0&&st.items.length<4){ st.spawn=.7; drop(); }
      const top=FLOOR+TRAY-8-st.pile*13;
      for(const it of [...st.items]){ it.y+=it.v*dt; it.el.setAttribute('transform',`translate(${it.x.toFixed(1)} ${it.y.toFixed(1)}) rotate(${it.r.toFixed(0)}) scale(1.150)`);
        if(it.y>=top&&it.y<=top+30&&Math.abs(it.x-st.bx)<58){ st.items.splice(st.items.indexOf(it),1); grab(it); if(st.phase!==3) break; }
        else if(it.y>FLOOR+14){ st.items.splice(st.items.indexOf(it),1); it.el.remove(); } } } }

  return {id:'gym',html,
    init(r){ root=r;
      const steer=e=>{ if(st.phase===3){ const s=$('#gymSvg'), p=s.createSVGPoint(); p.x=e.clientX; p.y=e.clientY; st.tx=clamp(p.matrixTransform(s.getScreenCTM().inverse()).x+400,490,710); } };
      r.addEventListener('pointermove',steer);
      r.addEventListener('pointerdown',e=>{ steer(e); if(e.target.closest('.chip')) return;
        const f=e.target.closest('.find'); if(f){ if(collect(f.dataset.find,[e.clientX,e.clientY])) f.classList.add('got'); return; }
        const gag=e.target.closest('.gag'); if(gag){ (seen('g'+gag.dataset.gag),say(GAGS[gag.dataset.gag][S.lang])); spawn('star',e.clientX,e.clientY); hearts(1); return; }
        if(st.phase===4){ if(e.target.closest('#liftBtn')) reset(); return; } tap(); });
      document.addEventListener('keydown',e=>{ if(cur!==SCENES.gym) return; if(e.key===' '||e.key==='ArrowUp') tap(); else if(st.phase===3&&(e.key==='ArrowLeft'||e.key==='ArrowRight')) st.tx=clamp(st.tx+(e.key==='ArrowLeft'?-40:40),490,710); }); },
    enter(){ $$('.find',root).forEach(f=>f.classList.toggle('got',!!S.got[f.dataset.find])); reset(); cancelAnimationFrame(raf); raf=requestAnimationFrame(tick); },
    leave(){ cancelAnimationFrame(raf); },
    labels(){ if(root&&st.last) hud(); },
    lang(){ if(st.phase<=1) say(T().gym1); }};
})();
