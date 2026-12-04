/* ===== le garage : la R7, deux rêves sous bâche, et le plateau du permis moto ===== */
SCENES.garage=(()=>{
  let root, raf=0, g={on:false}, lamboTaps=0;
  const BY=560, NS='http://www.w3.org/2000/svg';

  const html=()=>`
<div class="art"><svg id="garSvg" viewBox="0 -110 400 730" preserveAspectRatio="xMidYMax meet">
  <rect x="-3000" y="-3000" width="6400" height="3300" fill="#EFE6D6"/><rect x="-3000" y="262" width="6400" height="38" fill="#DDD0BA"/>
  <rect x="-3000" y="300" width="6400" height="4000" fill="#C2C7D1"/><path d="M-3000 300h6400" stroke="${INK}" stroke-width="3"/>
  <g fill="#fff" opacity=".28"><rect x="-3000" y="386" width="6400" height="3"/><rect x="-3000" y="474" width="6400" height="4"/><rect x="-3000" y="600" width="6400" height="5"/></g>
  <path class="gag" data-gag="oil" d="M44 548c-7-12-26-4-16 10l16 14 16-14c10-14-9-22-16-10z" fill="rgba(59,42,32,.24)"/>

  <!-- la fenêtre : on y voit l'île de l'ours -->
  <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <rect x="22" y="52" width="92" height="70" rx="4" fill="url(#gsky)"/>
    <g stroke-width="1.500"><circle cx="61" cy="88" r="4.500" fill="var(--isle)"/><circle cx="79" cy="88" r="4.500" fill="var(--isle)"/><path d="M50 103c0-13 9-19 20-19s20 6 20 19z" fill="var(--isle)"/></g>
    <rect x="23.500" y="102" width="89" height="18.500" fill="var(--sea)" stroke="none"/><path d="M23 102h90" stroke-width="1.500"/>
    <rect x="22" y="52" width="92" height="70" rx="4" fill="none"/><path d="M68 52v70M22 87h92"/>
    <rect x="15" y="122" width="106" height="8" rx="2" fill="#C99A56"/>
  </g>

  <!-- le panneau à outils -->
  <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">
    <rect x="132" y="48" width="126" height="84" rx="5" fill="#D9BE94" stroke-width="3"/><rect x="134" y="50" width="122" height="80" fill="url(#peg)" stroke="none"/>
    <path d="M154 76v40" stroke-width="9"/><path d="M154 76v40" stroke="#B8BEC9" stroke-width="4.500"/><circle cx="154" cy="68" r="9" fill="#B8BEC9"/><circle cx="154" cy="68" r="3.800" fill="#D9BE94" stroke-width="2"/>
    <path d="M181 84v34" stroke-width="3.500"/><rect x="175" y="58" width="12" height="26" rx="5" fill="#E5484D"/>
    <path d="M208 72v46" stroke-width="9"/><path d="M208 72v46" stroke="#C99A56" stroke-width="4.500"/><rect x="194" y="58" width="28" height="14" rx="3" fill="#6B7280"/>
    <circle cx="238" cy="72" r="10.500" fill="#FFD166"/><circle cx="238" cy="72" r="4.500" fill="#D9BE94" stroke-width="2"/>
  </g>
  <use href="#i-heart" x="229" y="98" width="18" height="18" transform="rotate(12 238 107)"/>

  <!-- l'horloge : une montre géante accrochée au mur, à l'heure -->
  <g class="gag" data-gag="clock" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">
    <rect x="324" y="22" width="28" height="42" rx="4" fill="#2E2E38"/><rect x="324" y="108" width="28" height="44" rx="4" fill="#2E2E38"/>
    <circle cx="338" cy="126" r="1.800" fill="#C9CED8" stroke="none"/><circle cx="338" cy="135" r="1.800" fill="#C9CED8" stroke="none"/><circle cx="338" cy="144" r="1.800" fill="#C9CED8" stroke="none"/>
    <rect x="366" y="81" width="8" height="10" rx="2.500" fill="#C9CED8"/>
    <circle cx="338" cy="86" r="31" fill="#C9CED8"/><circle cx="338" cy="86" r="26" fill="#3D5A80" stroke-width="2"/><circle cx="338" cy="86" r="19.500" fill="#FFFAF0" stroke-width="2"/>
    <g stroke-width="1.800">${Array.from({length:12},(_,i)=>`<path d="M338 69.500v${i%3?2.5:4.5}" transform="rotate(${i*30} 338 86)"/>`).join('')}</g>
    <path id="gH" d="M338 86v-10" stroke-width="3.200"/><path id="gM" d="M338 86v-15" stroke-width="2.200"/><path id="gS" d="M338 90v-20" stroke="#E5484D" stroke-width="1.300"/><circle cx="338" cy="86" r="2" fill="${INK}" stroke="none"/>
  </g>

  <!-- l'affiche -->
  <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <rect x="146" y="146" width="96" height="78" rx="3" fill="#34437A"/>
    <path d="M158 208q1-9 14-11l22-9q15-5 27 2l14 8q6 3 6 10z" fill="#FFD166" stroke-width="2.500"/><circle cx="175" cy="208" r="6.500" fill="#2E2E38" stroke-width="2"/><circle cx="222" cy="208" r="6.500" fill="#2E2E38" stroke-width="2"/>
  </g>
  <text x="194" y="173" text-anchor="middle" font-family="Patrick Hand,Gaegu,cursive" font-size="19" font-weight="700" fill="#FFD166" data-t="someday"></text>
  <g fill="#fff"><circle cx="156" cy="156" r="1.500"/><circle cx="230" cy="158" r="1.500"/><circle cx="164" cy="184" r="1.200"/><circle cx="226" cy="180" r="1.200"/></g>

  <!-- l'étagère : son casque à elle, son casque à lui (avec oreilles), une Red Bull -->
  <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">
    <path d="M296 200v11l10-11M384 200v11l-10-11" fill="none"/><rect x="284" y="194" width="112" height="7" rx="2" fill="#C99A56"/>
    <path d="M291 194c-3-21 6-33 19-33s20 11 18 27l-8 6z" fill="#E5484D"/><path d="M309 176h18q2 7 0 12l-18 2z" fill="#2E2E38" stroke-width="2"/><path d="M298 174q4-8 12-9" fill="none" stroke="#fff" stroke-width="2.500" opacity=".6"/>
    <g class="gag" data-gag="helmet"><circle cx="341" cy="165" r="6.500" fill="#B07A4B"/><circle cx="359" cy="163" r="6.500" fill="#B07A4B"/><path d="M331 194c-3-21 6-33 19-33s20 11 18 27l-8 6z" fill="#B07A4B"/><path d="M349 176h18q2 7 0 12l-18 2z" fill="#2E2E38" stroke-width="2"/></g>
  </g>
  <g class="find" data-find="c2" transform="translate(373 170) scale(.7)">${ART.can(1)}<rect x="-8" y="-8" width="36" height="50" fill="transparent"/></g>

  <!-- l'établi : son coca, et une montre oubliée -->
  <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">
    <rect x="18" y="240" width="9" height="60" fill="#8D5A3B"/><rect x="117" y="240" width="9" height="60" fill="#8D5A3B"/><rect x="18" y="272" width="108" height="6" fill="#A87C4F"/>
    <rect x="42" y="252" width="46" height="20" rx="3" fill="#3D5A80"/><path d="M56 252v-5h18v5" fill="none"/>
    <rect x="10" y="230" width="124" height="10" rx="2" fill="#C99A56"/>
    <g class="gag" data-gag="coke"><rect x="99" y="203" width="9" height="4" rx="1" fill="#9AA3B5" stroke-width="2"/><rect x="96" y="206" width="15" height="24" rx="3" fill="#E5484D"/><path d="M96 221q4-6 7.500-2t7.500-3" fill="none" stroke="#fff" stroke-width="2.500"/></g>
    <path d="M62 230q2-9 12-7 8-3 10 7z" fill="#FFD166"/>
  </g>
  <g class="find" data-find="w1" transform="translate(28 231) rotate(-90) scale(.42)">${ART.watch(0)}<rect x="-10" y="-10" width="60" height="80" fill="transparent"/></g>

  <!-- la servante rouge, les pneus -->
  <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="268" cy="292" rx="21" ry="8" fill="#2E2E38"/><ellipse cx="268" cy="279" rx="21" ry="8" fill="#2E2E38"/><ellipse cx="268" cy="266" rx="21" ry="8" fill="#2E2E38"/><ellipse cx="268" cy="265" rx="10" ry="3.500" fill="#55596A" stroke-width="2"/>
    <circle cx="316" cy="297" r="5" fill="#2E2E38"/><circle cx="374" cy="297" r="5" fill="#2E2E38"/>
    <rect x="300" y="216" width="90" height="78" rx="4" fill="#E5484D"/><path d="M300 228h90" /><path d="M300 250h90M300 272h90" stroke-width="2"/>
    <rect x="331" y="236" width="28" height="5" rx="2.500" fill="#D5DAE3" stroke-width="1.800"/><rect x="331" y="258" width="28" height="5" rx="2.500" fill="#D5DAE3" stroke-width="1.800"/><rect x="331" y="280" width="28" height="5" rx="2.500" fill="#D5DAE3" stroke-width="1.800"/>
  </g>
  <text x="372" y="246" font-family="Jua,Gaegu,sans-serif" font-size="12" fill="#fff" opacity=".9">곰</text>

  <!-- les trois machines -->
  <g class="veh" data-v="lambo" id="gLambo" transform="translate(152 292) scale(.7)"><g class="under">${ART.lambo()}</g><g class="cov">${ART.carCover()}<use href="#i-lock" x="148" y="42" width="40" height="40"/></g></g>
  <g class="veh" data-v="pani" id="gPani" transform="translate(6 318) scale(.72)"><g class="under">${ART.panigale()}</g><g class="cov">${ART.bikeCover()}<use href="#i-lock" x="128" y="80" width="44" height="44"/></g></g>
  <g class="veh" data-v="r7" transform="translate(94 418)">${ART.r7()}</g>
</svg></div>
<div class="row2"><button class="chip" type="button" data-go="map"><svg><use href="#i-back"/></svg><span data-t="map"></span></button></div>
<div class="slot dlg"></div>
<button class="cta" id="plateauBtn" type="button"></button>

<!-- le plateau : slalom vu de dessus -->
<div id="plateau" hidden>
  <svg id="pSvg" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid meet">
    <rect x="-3000" y="-3000" width="6400" height="7000" fill="#70768A"/>
    <g id="pMarks" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="26 30" opacity=".45"><path d="M26-400V1300"/><path d="M374-400V1300"/></g>
    <g id="pGates"></g>
    <g id="pBike" transform="translate(200 ${BY})">${ART.bikeTop()}</g>
    <g transform="translate(336 58) scale(.62)"><g id="pOwl">${ART.owl()}</g></g>
  </svg>
  <div class="row2"><button class="chip" type="button" id="pQuit"><svg><use href="#i-back"/></svg><span data-tp="garage"></span></button><span class="chip" id="pHud"></span></div>
  <div class="card" id="pCard"></div>
</div>`;

  const refresh=()=>{ const u=T(); $('#plateauBtn').textContent=u.plateau+' · '+(S.plateau<PLATEAU_GOAL?`${S.plateau}/${PLATEAU_GOAL}`:u.level(S.plateau+1));
    $('#gPani').classList.toggle('open',!!S.pani); $('#gLambo').classList.toggle('open',!!S.lambo); $$('.find',root).forEach(f=>f.classList.toggle('got',!!S.got[f.dataset.find])); };
  /* les deux bâches : la Panigale se découvre après les plateaux, la voiture quand toutes les montres sont trouvées */
  const VEH={pani:{el:'#gPani',ok:()=>S.plateau>=PLATEAU_GOAL,line:'open1'},lambo:{el:'#gLambo',ok:()=>count('w')>=WATCHES,line:'open2'}};
  const due=()=>Object.keys(VEH).find(k=>VEH[k].ok()&&!S[k]);
  function reveal(k){ if(S[k]) return; const p=$(VEH[k].el); p.classList.add('reveal'); S[k]=1; save(); news(NEWS[k]); say(T()[VEH[k].line]); chord(); burst('star',12,mid(p)); rev();
    setTimeout(()=>{ p.classList.remove('reveal'); p.classList.add('open'); if(cur===SCENES.garage) check(900); },1300); }
  const check=ms=>{ const k=due(); if(k) later(ms,()=>reveal(k)); };

  /* ----- le mini-jeu ----- */
  const svgX=e=>{ const s=$('#pSvg'), p=s.createSVGPoint(); p.x=e.clientX; p.y=e.clientY; return p.matrixTransform(s.getScreenCTM().inverse()).x; };
  const hud=()=>$('#pHud').textContent=`${T().level(g.lvl+1)} · ${g.passed}/${g.n} · ${'▲'.repeat(3-g.faults)}${'△'.repeat(g.faults)}`;
  function card(html){ const c=$('#pCard'); c.innerHTML=html; c.hidden=false; }
  function intro(){ const u=T(); g={on:false,lvl:S.plateau,n:0,passed:0,faults:0}; $('#pGates').innerHTML=''; $('#pHud').textContent=u.level(S.plateau+1);
    card(`<p>${u.how}</p><button type="button" class="btn" data-a="play">${u.go}</button>`); }
  function start(){ const lvl=S.plateau, half=Math.max(40,52-lvl*3), box=$('#pGates'); box.innerHTML=''; let side=Math.random()<.5?1:-1;
    g={on:true,lvl,n:Math.min(16,10+lvl*2),speed:Math.min(400,200+lvl*40),half,x:200,tx:200,faults:0,passed:0,dist:0,last:performance.now(),gates:[]};
    for(let i=0;i<g.n;i++){ const cx=Math.max(84,Math.min(316,200+side*(46+Math.random()*44))); side=-side;
      const el=document.createElementNS(NS,'g'); el.innerHTML=`<path d="M${-half} 0H${half}" stroke="#fff" stroke-width="3" stroke-dasharray="6 7" opacity=".75"/><g transform="translate(${-half} 0)"><g class="cn">${ART.cone()}</g></g><g transform="translate(${half} 0)"><g class="cn">${ART.cone()}</g></g>`;
      el.setAttribute('transform',`translate(${cx} -400)`); box.append(el); g.gates.push({cx,y:-120-i*190,el,done:false}); }
    $('#pCard').hidden=true; hud(); cancelAnimationFrame(raf); raf=requestAnimationFrame(tick); }
  function tick(now){ if(!g.on) return; const dt=Math.min(.05,(now-g.last)/1000); g.last=now;
    g.x+=(g.tx-g.x)*Math.min(1,dt*11); const lean=Math.max(-24,Math.min(24,(g.tx-g.x)*.55));
    $('#pBike').setAttribute('transform',`translate(${g.x.toFixed(1)} ${BY}) rotate(${lean.toFixed(1)})`);
    g.dist+=g.speed*dt; $('#pMarks').style.strokeDashoffset=-(g.dist%56);
    for(const t of g.gates){ t.y+=g.speed*dt; t.el.setAttribute('transform',`translate(${t.cx} ${t.y.toFixed(1)})`);
      if(!t.done&&t.y>=BY-14){ t.done=true; const off=g.x-t.cx;
        if(Math.abs(off)>g.half-11){ g.faults++; $$('.cn',t.el)[off<0?0:1].classList.add('down'); buzz(); flash($('#plateau'),'shake',300); flash($('#pOwl'),'write',700); }
        else { g.passed++; blip([0,2,4,7,9,12][g.passed%6]); }
        hud(); } }
    if(g.faults>=3) return end(false);
    if(g.gates[g.n-1].y>BY+150) return end(true);
    raf=requestAnimationFrame(tick); }
  function end(win){ g.on=false; const u=T(); let txt=u.lose, done=false;
    if(win){ S.plateau++; save(); chord(); burst('star',10); flash($('#pOwl'),'nod',1200); hearts(5); done=S.plateau===PLATEAU_GOAL; if(S.plateau<PLATEAU_GOAL) news(NEWS.plateau(S.plateau,PLATEAU_GOAL));
      txt=u.win+(done?' '+u.open1:S.plateau<PLATEAU_GOAL?' '+u.cover1(PLATEAU_GOAL-S.plateau):''); }
    card(`<p>${txt}</p>${done?'':`<button type="button" class="btn" data-a="play">${u.again}</button>`}<button type="button" class="btn${done?'':' ghost'}" data-a="quit">${u.place.garage}</button>`); }
  function quit(){ g.on=false; cancelAnimationFrame(raf); $('#plateau').hidden=true; refresh(); check(400); }

  return {id:'garage',html,
    init(r){ root=r;
      $('#garSvg').addEventListener('click',e=>{ const at=[e.clientX,e.clientY], u=T();
        const f=e.target.closest('.find'); if(f){ if(collect(f.dataset.find,at)){ f.classList.add('got'); check(1800); } return; }
        const gag=e.target.closest('.gag'); if(gag){ (seen('g'+gag.dataset.gag),say(GAGS[gag.dataset.gag][S.lang])); spawn('star',...at); blip(); hearts(1); return; }
        const v=e.target.closest('.veh'); if(!v) return;
        if(v.dataset.v==='r7'){ flash(v,'vroom',1200); rev(); say(DREAMS[S.lang][1]); }
        else if(v.dataset.v==='pani'){ if(S.pani){ flash(v,'vroom',1200); rev(); say(DREAMS[S.lang][0]); } else { say(u.cover1(PLATEAU_GOAL-S.plateau)); blip(); } }
        else if(S.lambo){ flash(v,'vroom',1200); rev(); say(DREAMS[S.lang][2]); }
        else { say(lamboTaps++%2?DREAMS[S.lang][2]:u.cover2(count('w'),WATCHES)); blip(); } });
      $('#plateauBtn').onclick=()=>{ $('#plateau').hidden=false; intro(); };
      $('#pQuit').onclick=quit;
      $('#pCard').addEventListener('click',e=>{ const a=e.target.dataset.a; if(a==='play') start(); else if(a==='quit') quit(); });
      const steer=e=>{ if(g.on) g.tx=Math.max(40,Math.min(360,svgX(e))); };
      $('#plateau').addEventListener('pointermove',steer); $('#plateau').addEventListener('pointerdown',steer);
      document.addEventListener('keydown',e=>{ if(g.on&&(e.key==='ArrowLeft'||e.key==='ArrowRight')) g.tx=Math.max(40,Math.min(360,g.tx+(e.key==='ArrowLeft'?-34:34))); }); },
    enter(){ const d=new Date(); $('#gH').setAttribute('transform',`rotate(${(d.getHours()%12+d.getMinutes()/60)*30} 338 86)`); $('#gM').setAttribute('transform',`rotate(${d.getMinutes()*6} 338 86)`); $('#gS').style.animationDelay=-d.getSeconds()+'s';
      $('#plateau').hidden=true; refresh(); say(DREAMS[S.lang][1]); check(700); },
    leave(){ g.on=false; cancelAnimationFrame(raf); },
    labels(){ if(root){ refresh(); if(!$('#plateau').hidden&&!g.on) intro(); } },
    lang(){ say(DREAMS[S.lang][1]); }};
})();
