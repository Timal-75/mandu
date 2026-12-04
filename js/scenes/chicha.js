/* ===== le coin chicha : on choisit ses goûts sur l'étagère, on souffle juste ce qu'il faut, et l'enceinte passe « Tiens, écoute ça » ===== */
SCENES.chicha=(()=>{
  let root, hold=0, raf=0, mix=[], rb=false, turn=0, lastBub=0;   // mix : les deux derniers goûts touchés. rb : du Red Bull dans l’eau
  const NS='http://www.w3.org/2000/svg', DUR=2600;                           // DUR : temps pour remplir la jauge, en ms
  const TINT=['#8FDDB0','#F2776E','#FF9EB5'];                                 // menthe, double pomme, pastèque : la couleur de la fumée
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const blend=(a,b,k)=>'#'+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*k).toString(16).padStart(2,'0')).join('');
  const O=`stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"`;
  const VASE='M-11-78C-11-60-40-52-40-24C-40-8-30 0-18 0H18C30 0 40-8 40-24C40-52 11-60 11-78Z';

  /* les formes de fumée */
  const ring=(r,c)=>`<circle r="${r}" fill="none" stroke="${INK}" stroke-width="13"/><circle r="${r}" fill="none" stroke="${c}" stroke-width="8"/>`;
  const blob=(pts,c)=>pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+2.5}" fill="${INK}"/>`).join('')+pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
  const starPath='M'+Array.from({length:10},(_,i)=>{ const a=(i*36-90)*Math.PI/180, r=i%2?15:33; return (r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1); }).join('L')+'Z';
  const SHAPES=[
    c=>ring(28,c)+ring(9,c),
    c=>`<path d="M0 26C-10 19-30 6-30-12a15.500 15.500 0 0 1 30-6a15.500 15.500 0 0 1 30 6C30 6 10 19 0 26z" fill="${c}" ${O}/>`,
    c=>`<path d="${starPath}" fill="${c}" ${O}/>`,
    c=>`<circle cx="-19" cy="-19" r="10.500" fill="${c}" ${O}/><circle cx="19" cy="-19" r="10.500" fill="${c}" ${O}/><circle cy="3" r="26" fill="${c}" ${O}/><circle cx="-9" cy="-2" r="2.800" fill="${INK}"/><circle cx="9" cy="-2" r="2.800" fill="${INK}"/><ellipse cx="0" cy="9" rx="4.500" ry="3" fill="${INK}"/>`];

  /* ce qu'il y a sur l'étagère */
  const FLAV=[
    `<path d="M0-12V-36" fill="none" stroke="#5E9A4A" stroke-width="3"/><ellipse cx="-10" cy="-22" rx="11" ry="6.500" transform="rotate(28 -10 -22)" fill="#7BB661"/><ellipse cx="10" cy="-28" rx="11" ry="6.500" transform="rotate(-28 10 -28)" fill="#7BB661"/><ellipse cx="0" cy="-41" rx="7" ry="9.500" fill="#8FCB74"/><path d="M-11-14h22l-3 14h-16z" fill="#FFF8E1"/>`,
    `<path d="M0-30C-6-36-21-33-21-18C-21-6-11 0-5 0C-2 0-1-1.500 0-1.500C1-1.500 2 0 5 0C11 0 21-6 21-18C21-33 6-36 0-30Z" fill="#E5484D"/><path d="M0-30q1-6 5-9" fill="none"/><path d="M4-36q8-8 14-2q-7 6-14 2z" fill="#7BB661" stroke-width="2"/><path d="M-13-23q1-5 6-7" fill="none" stroke="#fff" opacity=".6"/>`,
    `<path d="M-22-12Q0 0 22-12L21-6Q0 7-21-6Z" fill="#7BB661"/><path d="M-20-12Q0-1 20-12L0-44Z" fill="#FF7A8A"/><g fill="${INK}" stroke="none"><ellipse cx="-5" cy="-16" rx="1.600" ry="2.400"/><ellipse cx="5" cy="-16" rx="1.600" ry="2.400"/><ellipse cx="0" cy="-27" rx="1.600" ry="2.400"/></g>`,
    `<g transform="translate(-12.500 -42.500) scale(1.250)">${ART.can(0)}</g>`];
  const flav=(i,x)=>`<g class="fl" data-f="${i}" transform="translate(${x} 186)"><circle class="halo" cx="0" cy="-27" r="26"/><g class="fli" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">${FLAV[i]}</g><text class="fll" x="0" y="24" data-fl="${i}"></text><rect x="-28" y="-56" width="56" height="88" fill="transparent"/></g>`;

  /* la toile du plafond et sa guirlande, répétées assez loin pour les grands écrans */
  const BULB=['#FFD166','#FF9EB5','#7CC6FE','#FFF3C4'];
  const bulbs=Array.from({length:60},(_,i)=>{ const t=[.25,.5,.75][i%3], x=-1400+160*(i/3|0)+160*t, y=22+2*t*(1-t)*84, c=BULB[i%4];
    return `<circle cx="${x}" cy="${y.toFixed(1)}" r="11" fill="${c}" opacity=".22"/><circle class="twk" style="animation-delay:-${(i%5)*.5}s" cx="${x}" cy="${y.toFixed(1)}" r="5.500" fill="${c}" stroke="${INK}" stroke-width="2"/>`; }).join('');
  const cushion=(x,c)=>`<rect x="${x}" y="226" width="62" height="46" rx="13" fill="${c}"/><path d="M${x+12} 238q19-7 38 0" fill="none" stroke="#fff" stroke-width="2.500" opacity=".5"/><circle cx="${x+31}" cy="251" r="2.500" fill="${INK}" stroke="none"/>`;
  const wisp=(x,d)=>`<g class="wisp" style="animation-delay:-${d}s"><path d="M${x}-80q-6-8 0-16t0-16" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M${x}-80q-6-8 0-16t0-16" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/></g>`;

  const note=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke-linejoin="round" stroke-linecap="round"><path d="M9 17.500V5.500l10-2v12" fill="none" stroke="${INK}" stroke-width="5.500"/><path d="M9 17.500V5.500l10-2v12" fill="none" stroke="#FFF3C4" stroke-width="2.400"/><ellipse cx="6.500" cy="17.500" rx="3.400" ry="2.800" fill="#FFD166" stroke="${INK}" stroke-width="2"/><ellipse cx="16.500" cy="15.500" rx="3.400" ry="2.800" fill="#FFD166" stroke="${INK}" stroke-width="2"/></g>`;

  const html=()=>`
<div class="art"><svg id="chSvg" viewBox="0 -110 400 730" preserveAspectRatio="xMidYMax meet">
  <defs><clipPath id="chVase"><path d="${VASE}"/></clipPath></defs>
  <rect x="-3000" y="-3000" width="6400" height="3330" fill="#453C80"/><rect x="-3000" y="292" width="6400" height="38" fill="#3A326E"/>
  <rect x="-3000" y="330" width="6400" height="4000" fill="#D2A074"/><path d="M-3000 330h6400" stroke="${INK}" stroke-width="3"/>
  <g fill="${INK}" opacity=".1"><rect x="-3000" y="388" width="6400" height="3"/><rect x="-3000" y="470" width="6400" height="4"/><rect x="-3000" y="596" width="6400" height="5"/></g>

  <!-- la toile rose, comme sur la carte, et la guirlande -->
  <path d="M-1400 16${'q40 22 80 0'.repeat(40)}V-3000H-1400Z" fill="#FF9EB5" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="${Array.from({length:41},(_,i)=>`M${-1400+80*i} 16V-3000`).join('')}" stroke="#E8708F" stroke-width="2" opacity=".55"/>
  <path d="M-1400 22${'q80 84 160 0'.repeat(20)}" fill="none" stroke="${INK}" stroke-width="2"/>
  ${bulbs}

  <!-- la fenêtre : la lune -->
  <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <path d="M34 210V136A44 44 0 0 1 122 136V210Z" fill="#232863"/>
    <g fill="#fff" stroke="none"><circle cx="50" cy="150" r="1.500"/><circle cx="62" cy="122" r="1.200"/><circle cx="52" cy="190" r="1.200"/><circle cx="108" cy="188" r="1.500"/><circle cx="92" cy="176" r="1.200"/><circle cx="66" cy="168" r="1"/></g>
    <g class="gag" data-gag="moon" stroke="none"><circle cx="100" cy="138" r="13" fill="#FFF3C4"/><circle cx="94.500" cy="134" r="11" fill="#232863"/><circle cx="100" cy="138" r="22" fill="transparent"/></g>
    <path d="M78 92V210M34 158H122" fill="none"/>
    <path d="M34 210V136A44 44 0 0 1 122 136V210Z" fill="none"/>
    <rect x="26" y="210" width="104" height="8" rx="2" fill="#C99A56"/>
  </g>

  <!-- l'étagère aux goûts -->
  <rect x="156" y="186" width="236" height="8" rx="2" fill="#C99A56" stroke="${INK}" stroke-width="3"/>
  ${flav(0,186)}${flav(1,242)}${flav(2,298)}${flav(3,354)}

  <!-- la banquette, et une montre restée entre deux coussins -->
  <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <rect x="150" y="298" width="3300" height="32" fill="#8D5A3B"/><rect x="144" y="270" width="3310" height="30" rx="12" fill="#E5484D"/>
    <path d="M162 285H3400" stroke="#fff" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round" opacity=".45"/>
    ${cushion(158,'#FFD166')}${cushion(226,'#FF9EB5')}${[0,1,2,3,4,5,6,7,8,9,10].map(k=>cushion(350+68*k,['#7CC6FE','#B79CED','#FFD166','#FF9EB5'][k%4])).join('')}
  </g>
  <g class="find" data-find="w4" transform="translate(306 271) rotate(-90) scale(.42)">${ART.watch(3)}<rect x="-14" y="-14" width="68" height="88" fill="transparent"/></g>

  <!-- l'enceinte -->
  <g class="spk" transform="translate(22 330)">
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path d="M16-48v-9h44v9" fill="none"/><rect x="0" y="-48" width="76" height="48" rx="9" fill="#3D5A80"/>
      <circle cx="20" cy="-24" r="13" fill="#2E2E38"/><circle cx="56" cy="-24" r="13" fill="#2E2E38"/><circle cx="20" cy="-24" r="5" fill="#9AA3B5" stroke-width="2"/><circle cx="56" cy="-24" r="5" fill="#9AA3B5" stroke-width="2"/>
      <rect x="33" y="-42" width="10" height="5" rx="2" fill="#FFD166" stroke-width="2"/>
    </g>
    <g class="nt">${note(12,-84,1.1)}</g><g class="nt" style="animation-delay:-1.1s">${note(48,-96,.9)}</g>
    <rect x="-6" y="-100" width="88" height="100" fill="transparent"/>
  </g>

  <!-- le tapis -->
  <ellipse cx="200" cy="500" rx="188" ry="84" fill="#B79CED" stroke="${INK}" stroke-width="3"/><ellipse cx="200" cy="500" rx="122" ry="50" fill="#A486E2"/>
  <ellipse cx="200" cy="500" rx="170" ry="73" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 7" stroke-linecap="round" opacity=".8"/>

  <!-- la table basse : un çay, et une canette -->
  <g transform="translate(322 516)">
    <ellipse cx="0" cy="1" rx="42" ry="6" fill="rgba(59,42,32,.2)"/>
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-26 0L-13-28M26 0L13-28" stroke-width="8"/><path d="M-26 0L-13-28M26 0L13-28" stroke="#8D5A3B" stroke-width="3.500"/>
      <ellipse cx="0" cy="-29" rx="46" ry="10" fill="#C99A2E"/><ellipse cx="0" cy="-33" rx="46" ry="10" fill="#E8B93C"/>
      <ellipse cx="0" cy="-33" rx="36" ry="6.500" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/>
      <g class="gag" data-gag="tea" transform="translate(-17 -34)" stroke-width="2.200">
        <ellipse cx="0" cy="0" rx="12" ry="3.500" fill="#fff"/>
        <path d="M-6.500-24C-8-16-3-14-3-11C-3-8-7.500-6-6-1H6C7.500-6 3-8 3-11C3-14 8-16 6.500-24Z" fill="#C8553D"/>
        <ellipse cx="0" cy="-24" rx="6.500" ry="2" fill="#E88A6A" stroke-width="1.800"/>
        <path d="M-4-19q-1 4 1 6" fill="none" stroke="#fff" stroke-width="1.800" opacity=".7"/>
        <rect x="-14" y="-30" width="28" height="36" fill="transparent" stroke="none"/>
      </g>
    </g>
  </g>
  <g class="find" data-find="c4" transform="translate(331 456.500) scale(.8)">${ART.can(3)}<rect x="-8" y="-8" width="36" height="50" fill="transparent"/></g>

  <!-- la chicha -->
  <g transform="translate(200 540)">
    <ellipse cx="0" cy="1" rx="46" ry="7" fill="rgba(59,42,32,.2)"/>
    <path d="${VASE}" fill="#DDF1FB"/>
    <g clip-path="url(#chVase)"><rect id="chWater" x="-44" y="-40" width="88" height="44"/><path d="M-44-40H44" stroke="${INK}" stroke-width="2" opacity=".6"/>
      <circle class="bub" cx="-14" cy="-6" r="3.500"/><circle class="bub" cx="2" cy="-4" r="2.600" style="animation-delay:-.25s"/><circle class="bub" cx="15" cy="-7" r="3" style="animation-delay:-.5s"/><circle class="bub" cx="-4" cy="-8" r="2.200" style="animation-delay:-.65s"/></g>
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path d="${VASE}" fill="none"/><path d="M-29-24q0 11 9 16" fill="none" stroke="#fff" opacity=".75"/>
      <rect x="11" y="-97" width="13" height="8" rx="2" fill="#C9CED8" stroke-width="2.500"/>
      <rect x="-5" y="-160" width="10" height="74" fill="#C9CED8"/>
      <ellipse cx="0" cy="-112" rx="11" ry="6.500" fill="#E8B93C"/><ellipse cx="0" cy="-136" rx="8" ry="5" fill="#E8B93C"/>
      <rect x="-14" y="-88" width="28" height="11" rx="4" fill="#C9CED8"/>
      <ellipse cx="0" cy="-160" rx="30" ry="6.500" fill="#D5DAE3"/>
      <rect x="-3.500" y="-171" width="7" height="11" fill="#C9CED8" stroke-width="2.500"/>
      <path d="M-14-190h28l-5 20h-18z" fill="#E5484D"/><ellipse cx="0" cy="-190" rx="14" ry="4" fill="#D5DAE3"/>
      <rect class="ember" x="-9" y="-196" width="8" height="6" rx="1.500" stroke-width="2"/><rect class="ember" x="2" y="-197" width="8" height="6" rx="1.500" stroke-width="2"/>
    </g>
    <circle class="eglow" cx="0" cy="-194" r="19"/>
  </g>
  <g fill="none" stroke-linecap="round">
    <path d="M224 447C266 444 272 500 254 538C240 568 292 594 328 572" stroke="${INK}" stroke-width="9.500"/>
    <path d="M224 447C266 444 272 500 254 538C240 568 292 594 328 572" stroke="#FFD166" stroke-width="4.500"/>
    <path d="M224 447C266 444 272 500 254 538C240 568 292 594 328 572" stroke="#E5484D" stroke-width="4.500" stroke-dasharray="3 10" stroke-linecap="butt"/>
  </g>
  <rect x="0" y="-4" width="26" height="8" rx="4" transform="translate(324 574) rotate(-31)" fill="#C9CED8" stroke="${INK}" stroke-width="2.500"/>

  <!-- Mandu sur son pouf : lui, c'est de la vapeur -->
  <g transform="translate(84 520)">
    <ellipse cx="0" cy="1" rx="52" ry="7" fill="rgba(59,42,32,.2)"/>
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><rect x="-46" y="-34" width="92" height="34" rx="15" fill="#FF9EB5"/><ellipse cx="0" cy="-33" rx="43" ry="9" fill="#FFC4D2"/><path d="M-45-15H45" stroke-width="2" opacity=".3"/></g>
    <g transform="translate(0 -36)"><g class="gag" data-gag="steam" id="chMandu">
      ${wisp(-13,0)}${wisp(1,.9)}${wisp(15,1.8)}
      <ellipse cx="0" cy="-22" rx="34" ry="7.250" fill="#C99A56" stroke="${INK}" stroke-width="3"/>
      <use href="#i-mandu" x="-34.800" y="-76.400" width="69.600" height="63.800"/>
      <path d="M-34-22v12.300a34 7.250 0 0 0 68 0v-12.300a34 7.250 0 0 1-68 0z" fill="#E9C98F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-34-15.500a34 7.250 0 0 0 68 0" fill="none" stroke="rgba(59,42,32,.3)" stroke-width="1.500"/>
      <rect x="-38" y="-116" width="76" height="116" fill="transparent"/>
    </g></g>
  </g>

  <g id="chSmoke"></g>
</svg></div>
<div class="row2"><button class="chip" type="button" data-go="map"><svg><use href="#i-back"/></svg><span data-t="map"></span></button><button class="chip" id="songsBtn" type="button"><svg><use href="#i-note"/></svg><span data-t="listen"></span></button></div>
<div class="slot dlg"></div>
<button class="cta" id="blowBtn" type="button" data-t="blow"></button>
<button class="side" id="mixBtn" type="button"><svg><use href="#i-plane"/></svg></button>`;

  /* envoyer sa chicha à l'ours : elle voit d'abord ce qui part, puis elle confirme. L'ours la reçoit en français. */
  const order=()=>mix[0]===mix[1]?[mix[0]]:[...mix].sort((a,b)=>(b===1)-(a===1)||a-b);   // la pomme d'abord : « double pomme + menthe »
  function askMix(){ const u=T(); if(!mix.length){ say(CHICHA.none[S.lang]); return blip(0); }
    openSheet(`<h2>${u.mixFor}</h2><p class="word">${order().map(i=>u.flav[i]+(mix[0]===mix[1]?' ×2':'')).concat(rb?[u.flav[3]]:[]).join(' + ')}</p><button type="button" class="more" data-mix>${u.share}</button><button type="button" class="x" data-x>${u.x}</button>`); }
  const sendMix=()=>{ const o=order(); sheet.hidden=true; sendBear(NEWS.chicha((o.length>1||o[0]===1?o.map(i=>CH_FR[i]).join(' + '):'double '+CH_FR[o[0]])+(rb?', Red Bull dans l’eau':'')),CHICHA.sent[S.lang]); };

  /* les deux derniers goûts touchés font le mélange et teintent la fumée ; la canette, elle, se verse dans l'eau */
  const key=()=>[...mix].sort().join(''), house=()=>rb&&key()==='01';
  const smoke=()=>mix.length?blend(blend(TINT[mix[0]],TINT[mix[1]],.5),'#ffffff',.6):'#ffffff';
  function paint(){ $$('.fl',root).forEach(f=>{ const i=+f.dataset.f; f.classList.toggle('on',i===3?rb:mix.includes(i)); }); root.classList.toggle('fizz',rb); root.style.setProperty('--mix',rb?'#FFD166':'#7CC6FE'); }
  function choose(i,at){ if(i===3) rb=!rb; else mix=mix.length?[mix[1],i]:[i,i]; paint(); spawn('star',...at);
    if(house()){ seen('xhouse'); say(CHICHA.house[S.lang]); chord(); hearts(2); } else { say((i===3?CHICHA.water[rb?'on':'off']:CHICHA.mix[key()])[S.lang]); blip([0,4,7,12][i]); } }

  function puff(inner,cls,ms){ const g=document.createElementNS(NS,'g'); g.setAttribute('transform','translate(200 318)'); g.innerHTML=`<g class="smk ${cls}">${inner}</g>`; $('#chSmoke').append(g); setTimeout(()=>g.remove(),ms); }
  function start(){ if(hold) return; hold=performance.now(); root.classList.add('blowing'); cancelAnimationFrame(raf); raf=requestAnimationFrame(tick); }
  function tick(now){ if(!hold) return; const p=Math.min(1,(now-hold)/DUR); $('#blowBtn').style.setProperty('--p',(p*100).toFixed(1)+'%');
    if(now-lastBub>130){ lastBub=now; if(S.sound) tone(50+(Math.random()*7|0),audio().currentTime,.09,.035,'sine'); }
    if(p>=1) return release(); raf=requestAnimationFrame(tick); }
  /* on relâche : trop court, un rond, la zone dorée (une forme), ou trop fort */
  function release(){ if(!hold) return; const p=Math.min(1,(performance.now()-hold)/DUR), c=smoke(); hold=0; cancelAnimationFrame(raf);
    root.classList.remove('blowing'); $('#blowBtn').style.setProperty('--p','0%');
    if(p<.3){ puff(blob([[-10,4,7],[5,-4,9],[16,8,5.5]],c),'s',1400); say(CHICHA.small[S.lang]); blip(0); }
    else if(p<.58){ puff(ring(24,c),'',3700); say(CHICHA.ok[S.lang]); blip(7); }
    else if(p<.8){ const i=turn++%SHAPES.length; seen('s'+i); puff(SHAPES[i](c),'',3700); say(CHICHA.shape[i][S.lang]); chord(); hearts(2); flash($('#chMandu'),'mhop',700); later(900,()=>burst(i===1?'heart':'star',5)); }
    else{ puff(blob([[-30,6,22],[0,-12,28],[32,2,24],[-8,18,24],[22,22,20]],'#C9CED8'),'c',2300); say(CHICHA.cough[S.lang]); buzz(); flash($('#chMandu'),'cough',900); } }

  return {id:'chicha',html,
    init(r){ root=r;
      $('#chSvg').addEventListener('click',e=>{ const at=[e.clientX,e.clientY];
        const f=e.target.closest('.find'); if(f){ if(collect(f.dataset.find,at)) f.classList.add('got'); return; }
        const fl=e.target.closest('.fl'); if(fl) return choose(+fl.dataset.f,at);
        if(e.target.closest('.spk')) return showSongs();
        const gag=e.target.closest('.gag'); if(gag){ (seen('g'+gag.dataset.gag),say(GAGS[gag.dataset.gag][S.lang])); spawn('star',...at); blip(); hearts(1); } });
      $('#songsBtn').onclick=showSongs; $('#mixBtn').onclick=askMix;
      sheet.addEventListener('click',e=>{ if(e.target.closest('[data-mix]')) sendMix(); });
      const b=$('#blowBtn');
      b.addEventListener('pointerdown',e=>{ e.preventDefault(); try{ b.setPointerCapture(e.pointerId); }catch(err){} start(); });
      ['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,release));
      b.addEventListener('contextmenu',e=>e.preventDefault());
      b.addEventListener('keydown',e=>{ if((e.key===' '||e.key==='Enter')&&!e.repeat){ e.preventDefault(); start(); } });
      b.addEventListener('keyup',e=>{ if(e.key===' '||e.key==='Enter') release(); }); },
    enter(){ $$('.find',root).forEach(f=>f.classList.toggle('got',!!S.got[f.dataset.find])); paint(); say(CHICHA.hello[S.lang]); },
    leave(){ hold=0; cancelAnimationFrame(raf); root.classList.remove('blowing'); $('#blowBtn').style.setProperty('--p','0%'); $('#chSmoke').innerHTML=''; },
    labels(){ if(root){ $$('.fll',root).forEach(t=>t.textContent=T().flav[t.dataset.fl]); $('#mixBtn').setAttribute('aria-label',T().share); } },
    lang(){ say(CHICHA.hello[S.lang]); }};
})();
