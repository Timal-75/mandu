/* ===== l'île de l'ours : sa cabane, son ponton, et la pêche. On lance la ligne, on attend que le bouchon plonge, on tire.
   Neuf prises à sortir de l'eau (CATCH, dans content.js). Aucun chrono, aucune punition : raté, on relance. ===== */
SCENES.island=(()=>{
  let root, st='idle', turn=0;   // st : idle (ligne relevée), wait (bouchon à l'eau), bite (ça mord), show (la prise pend au bout de la ligne)

  /* ----- les prises : dessins centrés, dans un carré de 40 ----- */
  const g=inner=>`<g stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const fish=(body,fin)=>g(`<path d="M11 0l10-8q-3 8 0 16z" fill="${fin}"/><path d="M-19 0C-13-12 5-13 14 0C5 13-13 12-19 0z" fill="${body}"/><path d="M-6-9.300q5-7 10-1.200z" fill="${fin}"/>
    <path d="M-7-6q4 6 0 12" fill="none" stroke-width="1.500" opacity=".45"/><circle cx="-12" cy="-2" r="1.900" fill="${INK}" stroke="none"/><path d="M-3 2q4 3 8 0" fill="none" stroke="#fff" stroke-width="1.500" opacity=".6"/>`);
  const starPts=Array.from({length:10},(_,k)=>{ const a=(-90+36*k)*Math.PI/180, r=k%2?9:19; return (r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1); }).join('L');
  const DRAW={
    fish:()=>fish('#7CC6FE','#3D5A80'),
    boot:()=>g(`<path d="M-10-18h13v19q13 1 15 10v6h-29q-2-17 1-35z" fill="#6E8B5B"/><path d="M-11 17h29" stroke-width="3.500"/><path d="M-9-12h11" stroke="#fff" stroke-width="2" opacity=".5"/>`),
    can:()=>`<g transform="translate(-11 -18.700) scale(1.100)">${ART.can(0)}</g>`,
    crab:()=>g(`<path d="M-11 4l-6 5M-9 7l-4 7M11 4l6 5M9 7l4 7" fill="none"/><path d="M-11-1q-8-2-8-9M11-1q8-2 8-9" fill="none" stroke-width="2.500"/>
      <path d="M-19-10a5 5 0 1 1 5-5l-5 1z" fill="#E5484D"/><path d="M19-10a5 5 0 1 0-5-5l5 1z" fill="#E5484D"/><path d="M-5-7v-6M5-7v-6" fill="none"/>
      <circle cx="-5" cy="-14" r="3" fill="#fff"/><circle cx="5" cy="-14" r="3" fill="#fff"/><circle cx="-5" cy="-14" r="1.200" fill="${INK}" stroke="none"/><circle cx="5" cy="-14" r="1.200" fill="${INK}" stroke="none"/>
      <ellipse cx="0" cy="1" rx="13" ry="9" fill="#E5484D"/><path d="M-4 3q4 3 8 0" fill="none" stroke-width="1.500"/>
      <ellipse cx="-8" cy="2" rx="2.200" ry="1.400" fill="#FF9EB5" stroke="none"/><ellipse cx="8" cy="2" rx="2.200" ry="1.400" fill="#FF9EB5" stroke="none"/>`),
    star:()=>`<g stroke="${INK}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"><path d="M${starPts}Z" fill="#FF9E7A"/><circle cx="-3.500" cy="-1" r="1.400" fill="${INK}" stroke="none"/><circle cx="3.500" cy="-1" r="1.400" fill="${INK}" stroke="none"/>
      <path d="M-2.500 2.500q2.500 2.500 5 0" fill="none" stroke-width="1.500"/><g fill="#fff" stroke="none" opacity=".75"><circle cx="0" cy="-11" r="1.300"/><circle cx="-10" cy="-3.500" r="1.300"/><circle cx="10" cy="-3.500" r="1.300"/><circle cx="-6.500" cy="9" r="1.300"/><circle cx="6.500" cy="9" r="1.300"/></g></g>`,
    watch:()=>`<g transform="translate(-13.600 -20.400) scale(.68)">${ART.watch(1)}</g>`,
    jelly:()=>g(`<path d="M-9 3q-3 6 0 13M-3 4q3 6 0 14M3 4q-3 6 0 14M9 3q3 6 0 13" fill="none"/><path d="M-16 3C-16-20 16-20 16 3q-4 4-8 0-4 4-8 0-4 4-8 0-4 4-8 0z" fill="#E3D4F5"/>
      <path d="M-10-6q3-7 9-8" fill="none" stroke="#fff" stroke-width="2.500"/><circle cx="-5" cy="-3" r="1.700" fill="${INK}" stroke="none"/><circle cx="5" cy="-3" r="1.700" fill="${INK}" stroke="none"/>
      <path d="M-2.500 0q2.500 2.500 5 0" fill="none" stroke-width="1.500"/><ellipse cx="-9.500" cy="0" rx="2.500" ry="1.500" fill="#FF9EB5" stroke="none" opacity=".85"/><ellipse cx="9.500" cy="0" rx="2.500" ry="1.500" fill="#FF9EB5" stroke="none" opacity=".85"/>`),
    bottle:()=>g(`<rect x="-3.500" y="-20" width="7" height="5" rx="1" fill="#C99A56"/><path d="M-3.500-15h7v6q5 2 5 7v16a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-16q0-5 5-7z" fill="#BFE8D8"/>
      <rect x="-4.500" y="-1" width="9" height="13" rx="1.500" fill="#FFF8E1" stroke-width="1.500"/><path d="M0 8.200s-2.800-1.700-2.800-3.600a1.500 1.500 0 0 1 2.800-.7 1.500 1.500 0 0 1 2.800.7c0 1.900-2.800 3.600-2.800 3.600z" fill="#E5484D" stroke="none"/>
      <path d="M-6-3v13" fill="none" stroke="#fff" stroke-width="1.600" opacity=".8"/>`),
    gold:()=>fish('#FFD166','#F0883E')+`<path d="M15-13l1.200 3 3 1.200-3 1.200-1.200 3-1.200-3-3-1.200 3-1.200z" fill="#fff" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/>` };
  const HANG={fish:90,gold:90};   // un poisson pend par la bouche

  const tuft=(x,y)=>`<path d="M${x} ${y}l-3-6M${x} ${y}v-7M${x} ${y}l3-6" stroke="var(--tree2)" stroke-width="1.800" stroke-linecap="round" opacity=".7"/>`;
  const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="8" rx="36" ry="12"/><ellipse cx="14" cy="-2" rx="20" ry="14"/><ellipse cx="-14" cy="2" rx="15" ry="10"/></g>`;
  const arms='M-46-110Q-72-84-62-48M46-110Q80-112 94-142';

  const html=()=>`
<div class="art"><svg id="isSvg" viewBox="0 0 400 560" preserveAspectRatio="xMidYMax meet">
  <g fill="#fff" opacity=".8">${cloud(304,92,1)}${cloud(92,48,.7)}${cloud(-150,104,1.1)}${cloud(560,58,.9)}</g>
  <path d="M196 132q7-8 13 0q6-8 13 0M238 158q5-6 10 0q5-6 10 0" fill="none" stroke="${INK}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>

  <!-- la mer, et au loin la colline de Mandu -->
  <rect x="-3000" y="230" width="6400" height="4000" fill="var(--sea)"/><path d="M-3000 230H3400" stroke="${INK}" stroke-width="3"/>
  <path d="M300 258q6-5 12 0M372 322q6-5 12 0M196 262q6-5 12 0M318 392q6-5 12 0M246 436q6-5 12 0M376 432q6-5 12 0M196 300q6-5 12 0M-80 256q6-5 12 0M470 282q6-5 12 0M560 380q6-5 12 0M-200 250q6-5 12 0M640 262q6-5 12 0" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2" stroke-linecap="round"/>
  <g class="gag" data-gag="view">
    <path d="M118 230a36 21 0 0 1 72 0z" fill="var(--grass)" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/>
    <g stroke="${INK}" stroke-width="1.500" stroke-linejoin="round"><path d="M148 209a6 5.500 0 0 1 12 0z" fill="#FFF8EC"/><path d="M146 209h16v3a8 2 0 0 1-16 0z" fill="#E9C98F"/></g>
    <rect x="106" y="192" width="96" height="44" fill="transparent"/>
  </g>

  <!-- l'île : le sable, puis l'herbe -->
  <path d="M-3000 290H-60C10 290 62 300 104 334C140 364 148 420 190 452C240 490 330 486 400 474C460 464 3400 466 3400 466V4000H-3000Z" fill="var(--sand)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-3000 290H-60C4 290 48 298 80 326C106 349 110 398 100 448C90 498 60 4000 60 4000H-3000Z" fill="var(--grass)" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/>
  <path d="M232 512q5-5 10 0M296 536q4-4 8 0M176 522q4-4 8 0M366 506q4-4 8 0M140 470q4-4 8 0M470 520q5-5 10 0M250 548q4-4 8 0" fill="none" stroke="rgba(59,42,32,.25)" stroke-width="2" stroke-linecap="round"/>
  ${tuft(26,344)}${tuft(66,372)}${tuft(22,452)}${tuft(72,506)}${tuft(18,530)}${tuft(-60,330)}${tuft(-130,420)}${tuft(-40,500)}
  <g stroke="${INK}" stroke-linejoin="round"><rect x="-1" y="248" width="9" height="48" fill="#8D5A3B" stroke-width="2.500"/><circle cx="3" cy="226" r="31" fill="var(--tree)" stroke-width="3"/>
    <rect x="-96" y="268" width="8" height="30" fill="#8D5A3B" stroke-width="2.500"/><path d="M-92 196l26 40h-13l19 32h-64l19-32h-13z" fill="var(--tree2)" stroke-width="3"/></g>
  <path d="M-14 214q8-12 20-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".4"/>

  <!-- la cabane -->
  <g class="gag" data-gag="cabin"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <rect x="70" y="196" width="12" height="26" fill="#9AA3B5"/><rect x="18" y="240" width="74" height="64" fill="#FFF8EC"/><path d="M8 244L55 198L102 244Z" fill="#E5484D"/>
    <rect x="32" y="266" width="18" height="38" rx="2" fill="#8D5A3B"/><circle cx="45" cy="286" r="1.800" fill="#FFD166" stroke-width="1.500"/>
    <rect x="60" y="262" width="22" height="20" rx="2" fill="var(--win)"/><path d="M71 262v20M60 272h22" stroke-width="2"/></g></g>

  <!-- le bocal à cœurs, sur sa souche -->
  <g class="gag" data-gag="jar" transform="translate(56 404)">
    <ellipse cx="0" cy="22" rx="24" ry="5" fill="rgba(59,42,32,.16)"/>
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"><path d="M-16 4v14a16 5 0 0 0 32 0v-14z" fill="#8D5A3B"/><ellipse cx="0" cy="4" rx="16" ry="5" fill="#E9C98F"/>
      <rect x="-10" y="-25" width="20" height="28" rx="5" fill="#fff" fill-opacity=".8"/><rect x="-7.500" y="-30" width="15" height="6" rx="2" fill="#C99A56"/></g>
    <use href="#i-heart" x="-8.500" y="-9" width="9" height="9"/><use href="#i-heart" x="-.500" y="-13" width="9" height="9"/><use href="#i-heart" x="-6" y="-20" width="9" height="9"/>
    <circle cy="-6" r="30" fill="transparent"/>
  </g>

  <!-- le ponton, et sa barque amarrée -->
  <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"><rect x="156" y="350" width="9" height="58" fill="#8D5A3B"/><rect x="276" y="350" width="9" height="58" fill="#8D5A3B"/>
    <rect x="92" y="340" width="200" height="12" rx="2" fill="#C99A56"/><path d="M112 340v12M132 340v12M152 340v12M172 340v12M192 340v12M212 340v12M232 340v12M252 340v12M272 340v12" stroke-width="1.500" opacity=".45"/></g>
  <path d="M150 410q10-6 20 0M270 410q10-6 20 0" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="2" stroke-linecap="round"/>
  <path d="M170 414Q162 404 161 392" fill="none" stroke="${INK}" stroke-width="1.600" stroke-linecap="round"/>
  <g class="gag" data-gag="moor" transform="translate(176 414) scale(1.400)">
    <g class="boatIn" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M26 0v-34" fill="none"/><path d="M28-33l17 25h-17z" fill="#fff"/><path d="M-5 0h52l-8 12h-36z" fill="#E5484D"/></g>
    <rect x="-8" y="-36" width="60" height="52" fill="transparent"/>
  </g>

  <!-- ton ours, son bob et sa canne -->
  <g class="gag" data-gag="bob" id="fBear" data-f="0" transform="translate(236 341) scale(.58)">
    ${ART.bear()}
    <path d="${arms}" fill="none" stroke="${INK}" stroke-width="27" stroke-linecap="round"/><path d="${arms}" fill="none" stroke="#B07A4B" stroke-width="20" stroke-linecap="round"/>
    <path d="M76-112L190-300" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M76-112L190-300" stroke="#C99A56" stroke-width="4.500" stroke-linecap="round"/>
    <circle cx="94" cy="-142" r="13" fill="#B07A4B" stroke="${INK}" stroke-width="3.500"/>
    <g stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"><ellipse cx="0" cy="-208" rx="62" ry="12" fill="#FFD166"/><path d="M-27-208C-27-258 27-258 27-208Z" fill="#FFD166"/>
      <circle cx="-41" cy="-214" r="14" fill="#B07A4B"/><circle cx="41" cy="-214" r="14" fill="#B07A4B"/></g>
    <path d="M-25-219q25 8 50 0" fill="none" stroke="#E5484D" stroke-width="7"/>
    <circle cx="-41" cy="-213" r="6.500" fill="#E2B98F"/><circle cx="41" cy="-213" r="6.500" fill="#E2B98F"/>
  </g>

  <!-- la ligne : relevée, à l'eau avec son bouchon, ou tendue avec la prise au bout -->
  <g fill="none" stroke="${INK}" stroke-width="1.600" stroke-linecap="round"><path id="fLine0" d="M346 167v28q0 6-4 5"/><path id="fLine" d="M346 167Q358 236 352 283"/><path id="fLine2" d="M346 167V216"/></g>
  <g id="fFloatG" transform="translate(352 298)">
    <g id="fFloat"><ellipse cx="0" cy="7" rx="16" ry="4.500" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="2"/><path d="M0-15v8" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <g stroke="${INK}" stroke-width="2"><circle r="8" fill="#fff"/><path d="M-8 0a8 8 0 0 1 16 0z" fill="#E5484D"/></g></g>
    <g id="fBang"><circle cy="-38" r="13" fill="#FFD166" stroke="${INK}" stroke-width="2.500"/><text y="-31" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="21" fill="${INK}">!</text></g>
  </g>
  <g id="fCatch" transform="translate(346 254)"></g>
  <rect class="spot" x="296" y="236" width="120" height="130" fill="transparent"/>

  <!-- le panneau, sur la plage -->
  <g class="gag" data-gag="sign" transform="translate(318 522)">
    <ellipse cx="0" cy="2" rx="20" ry="4" fill="rgba(59,42,32,.16)"/>
    <g transform="rotate(-4)"><g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"><rect x="-3" y="-30" width="6" height="32" fill="#8D5A3B"/><rect x="-30" y="-58" width="60" height="30" rx="4" fill="#E9C98F"/></g>
      <text x="-9" y="-36" text-anchor="middle" font-family="Jua,Gaegu,sans-serif" font-size="19" fill="${INK}">곰</text><use href="#i-heart" x="4" y="-51" width="16" height="16"/></g>
    <rect x="-34" y="-62" width="68" height="66" fill="transparent"/>
  </g>
</svg></div>
<div class="row2"><button class="chip" type="button" data-go="map"><svg><use href="#i-back"/></svg><span data-t="map"></span></button><button class="chip" id="fishBtn" type="button"></button></div>
<div class="slot dlg"></div>
<button class="cta" id="castBtn" type="button"></button>`;

  const got=()=>CATCH.filter(id=>S.seen['f'+id]);
  const hud=()=>{ $('#fishBtn').textContent=`${T().cat.fish} ${got().length}/${CATCH.length}`; const b=$('#castBtn'); b.textContent=T()[st==='bite'?'fishPull':st==='wait'?'fishWait':'fishCast']; b.classList.toggle('hot',st==='bite'); };
  const set=s=>{ st=root.dataset.st=s; hud(); };
  const face=n=>$('#fBear').dataset.f=n;

  /* ce qui sort de l'eau : plutôt une prise qu'elle n'a pas encore, parmi les trois prochaines de la liste (le poisson doré vient donc en dernier) */
  const next=()=>{ const have=got(), fresh=CATCH.filter(id=>!S.seen['f'+id]); return fresh.length&&(!have.length||Math.random()<.6)?pick(fresh.slice(0,3)):pick(have); };

  function cast(){ const t=++turn; $('#fCatch').innerHTML=''; face(0); set('wait'); say(ISLAND.cast[S.lang]); blip(0);
    later(1400+Math.random()*2800,()=>{ if(t!==turn) return; set('bite'); say(ISLAND.bite[S.lang]); blip(12);
      if(navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive)) navigator.vibrate(70);
      later(1400,()=>{ if(t!==turn) return; turn++; face(1); set('idle'); say(ISLAND.late[S.lang]); }); }); }   // elle a 1,4 s pour tirer
  function pull(at){ if(st==='wait'){ turn++; face(1); set('idle'); return say(ISLAND.early[S.lang]); }   // tiré trop tôt
    if(st!=='bite') return; turn++; const id=next(), first=seen('f'+id), n=got().length;
    $('#fCatch').innerHTML=`<g><g transform="scale(1.900) rotate(${HANG[id]||0})">${DRAW[id]()}</g></g>`; face(2); set('show');
    hearts(first?3:1); say(ISLAND.got[id][S.lang]); chord(); burst('star',6,at);   // les cœurs d'abord : la phrase de la prise reste à l'écran
    if(!first) return; news(n===CATCH.length?NEWS.fishAll:NEWS.fish(UI.fr.fishN[id],n,CATCH.length));
    if(n===CATCH.length){ seen('xfish'); later(4200,()=>{ say(ISLAND.all[S.lang]); burst('heart',8); hearts(5); }); } }

  /* sa pêche : les prises déjà sorties, et l'ombre de celles qui restent */
  function book(){ const u=T(); blip(5);
    openSheet(`<h2>${u.fishT} · ${got().length}/${CATCH.length}</h2><div class="shelf catch">${CATCH.map(id=>{ const ok=S.seen['f'+id]; return `<figure${ok?'':' class="ghost"'}><svg viewBox="-24 -24 48 48">${DRAW[id]()}</svg><figcaption>${ok?u.fishN[id]:'?'}</figcaption></figure>`; }).join('')}</div><p class="note">${u.fishNote}</p><button type="button" class="x" data-x>${u.ok}</button>`); }

  return {id:'island',html,
    init(r){ root=r;
      $('#castBtn').onclick=()=>st==='idle'||st==='show'?cast():pull(mid($('#fFloatG')));
      $('#fishBtn').onclick=book;
      $('#isSvg').addEventListener('click',e=>{ const at=[e.clientX,e.clientY];
        if(e.target.closest('.spot')&&(st==='wait'||st==='bite')) return pull(at);   // toucher le bouchon, c'est tirer
        const gag=e.target.closest('.gag'); if(gag){ seen('g'+gag.dataset.gag); say(GAGS[gag.dataset.gag][S.lang].replace('{h}',S.hearts)); spawn(gag.dataset.gag==='jar'?'heart':'star',...at); blip(); hearts(1); } }); },
    enter(){ turn++; $('#fCatch').innerHTML=''; face(0); set('idle'); say(ISLAND.hello[S.lang]); },
    leave(){ turn++; },
    labels(){ if(root) hud(); },
    lang(){ say(ISLAND.hello[S.lang]); }};
})();
