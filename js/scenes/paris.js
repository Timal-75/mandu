/* ===== Paris à Noël : il neige, on allume les lumières une à une, puis on compose sa boîte de macarons ===== */
SCENES.paris=(()=>{
  let root, lit={}, box=[];
  const KEYS=['tower','tree','lampL','lampR','shop','win'];                    // les six lumières à allumer
  const MAC=['#E5567A','#A8D08D','#FFE066','#8D5A3B','#B79CED','#E0A458'];     // même ordre que « mac » dans content.js
  const sw=(k,off,on)=>`class="sw lk-${k}" style="--off:${off};--on:${on}"`;   // une couleur éteinte, une couleur allumée
  const ring=(k,x,y)=>`<circle class="ring hint lk-${k}" cx="${x}" cy="${y}" r="13"/>`;
  const spark=(x,y,s,d)=>`<path class="twk" style="animation-delay:-${d}s" transform="translate(${x} ${y}) scale(${s})" d="M0-5L1.400-1.400L5 0L1.400 1.400L0 5L-1.400 1.400L-5 0L-1.400-1.400Z"/>`;
  const macaron=c=>`<g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M-14-2a14 9 0 0 1 28 0z" fill="${c}"/><rect x="-13" y="-2" width="26" height="4.500" rx="2.200" fill="#FFF8E1"/><path d="M-14 2.500h28a14 7.500 0 0 1-28 0z" fill="${c}"/><path d="M-8-6.500q4-3 9-2.500" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/></g>`;

  const stars=Array.from({length:80},(_,i)=>`<circle cx="${(i*197)%1800-700}" cy="${(i*89)%440-190}" r="${i%7?1:1.7}"${i%5?'':` class="twk" style="animation-delay:-${(i%4)*.6}s"`}/>`).join('');

  /* un immeuble haussmannien : side -1 il part vers la gauche depuis edge, +1 vers la droite */
  const bld=(side,edge,top,rows,shop)=>{ const far=side<0?-3000:3400, o=[];
    o.push(`<rect x="${Math.min(edge,far)}" y="${top}" width="${Math.abs(far-edge)}" height="${406-top}" fill="#5F64A0"/><path d="M${far} ${top}H${edge}l${8*side}-32H${far}Z" fill="#3A3E70"/>`);
    for(let k=0;k<17;k++){ const cx=edge+side*(30+44*k);
      if(k%3===1) o.push(`<rect x="${cx+12}" y="${top-52}" width="11" height="22" fill="#4A4F86"/><rect x="${cx+9.500}" y="${top-57}" width="16" height="6" rx="3" fill="#EEF3FB" stroke-width="2"/>`);
      o.push(`<rect x="${cx-7}" y="${top-25}" width="14" height="16" rx="2" ${(k+rows)%4?'fill="#2B2F5E"':sw('win','#2B2F5E','#FFD166')} stroke-width="2"/>`);
      for(let r=0;r<rows;r++){ const y=top+14+44*r;
        o.push(`<rect x="${cx-10}" y="${y}" width="20" height="30" rx="2" ${(k*2+r*3+rows)%5<3?sw('win','#353A6E','#FFD166'):'fill="#353A6E"'} stroke-width="2"/><path d="M${cx-13} ${y+30}h26" stroke-width="2.500"/>`); }
      if(!(shop&&k<2)) o.push(`<path d="M${cx-10} 406v-${shop?46:34}a10 10 0 0 1 20 0v${shop?46:34}z" fill="#353A6E" stroke-width="2"/>`); }
    o.push(`<rect x="${Math.min(edge,far)-3}" y="${top-3}" width="${Math.abs(far-edge)+6}" height="6" fill="#8085BC" stroke-width="2"/>`);
    o.push(`<rect x="${side<0?far:edge+8}" y="${top-37}" width="${Math.abs(far-edge)-8}" height="7" rx="3.500" fill="#EEF3FB" stroke-width="2.500"/>`);
    return o.join(''); };

  /* la guirlande tendue entre les deux réverbères : la moitié gauche s'allume avec celui de gauche */
  const GAR=['#E5484D','#FFD166','#7BB661','#7CC6FE','#FF9EB5'];
  const garland=Array.from({length:13},(_,i)=>{ const t=(i+1)/14, x=(22+356*t).toFixed(1), y=(286+2*t*(1-t)*60+4).toFixed(1), k=i<7?'lampL':'lampR', c=GAR[i%5];
    return `<circle class="glow lk-${k}" cx="${x}" cy="${y}" r="10" fill="${c}" fill-opacity=".35"/><circle ${sw(k,'#6E739E',c)} cx="${x}" cy="${y}" r="5" stroke="${INK}" stroke-width="2"/>`; }).join('');
  const lamp=(x,k)=>`<g class="lt" data-l="${k}" transform="translate(${x} 566)">
    <circle class="glow lk-${k}" cx="0" cy="-272" r="64" fill="url(#paGlow)"/><ellipse class="glow lk-${k}" cx="0" cy="2" rx="56" ry="10" fill="url(#paGlow)"/>
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round">
      <rect x="-3" y="-254" width="6" height="248" fill="#2E2E38"/><rect x="-8" y="-16" width="16" height="16" rx="3" fill="#2E2E38"/><path d="M-9-252h18l-3-7h-12z" fill="#2E2E38"/>
      <path ${sw(k,'#6E739E','#FFF3C4')} d="M-10-259h20l4-27h-28z"/><path d="M0-259v-27" stroke-width="1.500" opacity=".5"/>
      <path d="M-17-286h34l-7-10h-20z" fill="#2E2E38"/><path d="M-13-294q13-11 26 0z" fill="#EEF3FB" stroke-width="2"/>
    </g>
    <rect x="-22" y="-306" width="44" height="306" fill="transparent"/>${ring(k,0,-272)}</g>`;
  const bauble=(x,y,c)=>`<circle ${sw('tree','#7A7FA8',c)} cx="${x}" cy="${y}" r="5.500" stroke="${INK}" stroke-width="2"/>`;
  const paw=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="5" ry="4.200"/><circle cx="-5" cy="-6.500" r="1.900"/><circle cx="0" cy="-8.500" r="1.900"/><circle cx="5" cy="-6.500" r="1.900"/><circle r="15" fill="transparent"/></g>`;

  const html=()=>`
<div class="art"><svg id="paSvg" viewBox="0 -110 400 730" preserveAspectRatio="xMidYMax meet">
  <defs><linearGradient id="paSky" gradientUnits="userSpaceOnUse" x1="0" y1="-110" x2="0" y2="400"><stop offset="0" stop-color="#141741"/><stop offset="1" stop-color="#343878"/></linearGradient>
    <radialGradient id="paGlow"><stop offset="0" stop-color="#FFE29A" stop-opacity=".6"/><stop offset=".55" stop-color="#FFE29A" stop-opacity=".2"/><stop offset="1" stop-color="#FFE29A" stop-opacity="0"/></radialGradient></defs>
  <rect x="-3000" y="-3000" width="6400" height="3420" fill="url(#paSky)"/>
  <g fill="#fff">${stars}</g>

  <!-- la tour -->
  <g class="lt" data-l="tower">
    <ellipse class="glow lk-tower" cx="200" cy="250" rx="170" ry="250" fill="url(#paGlow)" opacity=".55"/>
    <path ${sw('tower','#484D88','#F2C14E')} stroke="${INK}" stroke-width="3" stroke-linejoin="round" d="M197 40h6l3 70q4 70 12 120h8v10h-6q10 40 22 70h10v12h-6q14 46 36 78h-34q-8-44-48-44q-40 0-48 44h-34q22-32 36-78h-6v-12h10q12-30 22-70h-6v-10h8q8-50 12-120z"/>
    <g fill="none" stroke="${INK}" stroke-width="1.600" stroke-linecap="round" opacity=".5">
      <path d="M194 128L212 222M206 128L188 222M193 176h14"/><path d="M182 246L238 306M218 246L162 306M170 276h60"/>
      <path d="M150 340H250M144 398q8-50 56-50q48 0 56 50"/><path d="M158 326L132 396M242 326L268 396"/>
    </g>
    <g class="glow lk-tower" fill="#fff">${spark(200,74,1.3,0)}${spark(196,150,1,.7)}${spark(207,204,1.1,1.4)}${spark(188,268,1.3,.3)}${spark(214,288,1,1.9)}${spark(166,344,1.2,1.1)}${spark(236,348,1.1,.5)}${spark(138,384,1.3,1.6)}${spark(264,380,1.2,.9)}${spark(200,330,1,2.2)}</g>
    ${ring('tower',200,270)}
  </g>

  <!-- les immeubles, et la boutique de macarons -->
  <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${bld(-1,116,186,3,true)}${bld(1,284,170,4)}</g>
  <g class="lt" data-l="win">${ring('win',336,250)}${ring('win',64,236)}
    <rect x="290" y="176" width="110" height="170" fill="transparent"/><rect x="0" y="192" width="112" height="126" fill="transparent"/></g>
  <g class="lt" data-l="shop">
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round">
      <rect x="30" y="350" width="86" height="56" fill="#8A5A83"/>
      <rect ${sw('shop','#353A6E','#FFE9A8')} x="60" y="358" width="50" height="34" rx="2"/>
      <rect x="36" y="358" width="18" height="48" rx="2" fill="#6B4A6E"/><rect ${sw('shop','#353A6E','#FFE9A8')} x="39.500" y="362" width="11" height="15" rx="1.500" stroke-width="2"/>
    </g>
    <g class="glow lk-shop"><path d="M62 376h46" stroke="${INK}" stroke-width="2"/>
      ${[0,1,2,3].map(i=>`<g transform="translate(${68+11.5*i} 372) scale(.3)">${macaron(MAC[i])}</g><g transform="translate(${68+11.5*i} 388) scale(.3)">${macaron(MAC[(i+3)%6])}</g>`).join('')}</g>
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round">
      <path d="M26 352l6-18h82l6 18q-7.800 6-15.700 0-7.800 6-15.700 0-7.800 6-15.600 0-7.800 6-15.700 0-7.800 6-15.700 0-7.800 6-15.600 0z" fill="#FF9EB5"/>
      <path d="M45 334l-4 18M59 334l-2 18M73 334v18M87 334l2 18M101 334l4 18" stroke="#fff" stroke-width="4" opacity=".75"/>
      <path d="M26 352l6-18h82l6 18" fill="none"/>
      <rect x="30" y="329" width="86" height="7" rx="3.500" fill="#EEF3FB"/>
      <circle cx="73" cy="316" r="11" fill="#FFF8E1"/>
    </g>
    <g transform="translate(73 316) scale(.48)">${macaron(MAC[0])}</g>
    ${ring('shop',85,375)}
  </g>

  <!-- la neige -->
  <path d="M-3000 404Q-1400 392 0 400Q100 394 200 400T400 398Q1900 392 3400 404V4000H-3000Z" fill="#EEF3FB" stroke="${INK}" stroke-width="3"/>
  <g fill="#D6E0F3"><ellipse cx="80" cy="452" rx="90" ry="9"/><ellipse cx="318" cy="606" rx="110" ry="11"/><ellipse cx="232" cy="430" rx="70" ry="6"/><ellipse cx="-220" cy="520" rx="170" ry="14"/><ellipse cx="660" cy="500" rx="190" ry="14"/></g>
  <ellipse class="glow lk-shop" cx="74" cy="412" rx="62" ry="10" fill="url(#paGlow)"/>
  <ellipse class="glow lk-tree" cx="150" cy="560" rx="96" ry="14" fill="url(#paGlow)"/>

  <!-- traces de pattes, canette au pied du réverbère -->
  <g class="gag" data-gag="paws" fill="#A9BADF">${paw(66,610,74)}${paw(96,597,80)}${paw(130,603,76)}${paw(162,591,80)}${paw(196,596,74)}${paw(226,583,78)}${paw(254,586,70)}</g>
  <g class="find" data-find="c5" transform="translate(36 541) scale(.75)">${ART.can(4)}<rect x="-8" y="-8" width="36" height="50" fill="transparent"/></g>

  <!-- le sapin, et une montre accrochée dedans -->
  <g transform="translate(150 556)">
    <ellipse cx="0" cy="2" rx="60" ry="8" fill="rgba(80,100,165,.28)"/>
    <g class="lt" data-l="tree">
      <circle class="glow lk-tree" cx="0" cy="-96" r="120" fill="url(#paGlow)" opacity=".7"/>
      <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
        <rect x="-7" y="-18" width="14" height="18" fill="#8D5A3B"/>
        <path d="M0-92L-62-16Q0-2 62-16Z" fill="#2F7D4F"/><path d="M-62-16Q0-2 62-16L51-29Q0-16-51-29Z" fill="#EEF3FB" stroke-width="2.500"/>
        <path d="M0-136L-48-64Q0-50 48-64Z" fill="#2F7D4F"/><path d="M-48-64Q0-50 48-64L39-77Q0-64-39-77Z" fill="#EEF3FB" stroke-width="2.500"/>
        <path d="M0-176L-34-110Q0-96 34-110Z" fill="#2F7D4F"/><path d="M-34-110Q0-96 34-110L27-123Q0-110-27-123Z" fill="#EEF3FB" stroke-width="2.500"/>
        <path ${sw('tree','#8A8FB5','#FFD166')} stroke-width="2.500" d="M0-200L3.800-191.200L13.300-190.300L6.100-184L8.200-174.700L0-179.600L-8.200-174.700L-6.100-184L-13.300-190.300L-3.800-191.200Z"/>
      </g>
      ${bauble(-34,-36,'#E5484D')}${bauble(-4,-42,'#FFD166')}${bauble(28,-37,'#7CC6FE')}${bauble(-20,-90,'#FF9EB5')}${bauble(-8,-136,'#7CC6FE')}${bauble(5,-152,'#E5484D')}
      <g class="glow lk-tree" fill="#FFF3C4"><circle class="twk" cx="-46" cy="-34" r="2.200"/><circle class="twk" style="animation-delay:-.8s" cx="12" cy="-46" r="2.200"/><circle class="twk" style="animation-delay:-1.5s" cx="44" cy="-30" r="2.200"/><circle class="twk" style="animation-delay:-.4s" cx="-32" cy="-84" r="2.200"/><circle class="twk" style="animation-delay:-1.9s" cx="28" cy="-80" r="2.200"/><circle class="twk" style="animation-delay:-1.2s" cx="-14" cy="-124" r="2.200"/><circle class="twk" style="animation-delay:-.2s" cx="14" cy="-128" r="2.200"/></g>
      ${ring('tree',0,-70)}
    </g>
    <g class="find" data-find="w5" transform="translate(5 -103) scale(.32)">${ART.watch(4)}<circle cx="20" cy="30" r="56" fill="transparent"/></g>
  </g>

  <!-- ton ours, en débardeur -->
  <g class="gag" data-gag="tank" transform="translate(292 566) scale(.52)">
    ${ART.bear()}
    <path d="M-46-110Q-76-84-64-50M46-110Q90-126 84-178" fill="none" stroke="${INK}" stroke-width="27" stroke-linecap="round"/><path d="M-46-110Q-76-84-64-50M46-110Q90-126 84-178" fill="none" stroke="#B07A4B" stroke-width="20" stroke-linecap="round"/>
    <g stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"><path d="M-21-222Q-14-270 32-264Q14-248 21-222Z" fill="#E5484D"/><circle cx="36" cy="-264" r="8.500" fill="#fff"/><rect x="-27" y="-227" width="54" height="14" rx="7" fill="#fff"/></g>
  </g>

  <!-- les réverbères et leur guirlande -->
  <path d="M22 286Q200 346 378 286" fill="none" stroke="#2E2E38" stroke-width="2"/>${garland}
  ${lamp(22,'lampL')}${lamp(378,'lampR')}
</svg></div>
<div class="snowfall"></div>
<div class="row2"><button class="chip" type="button" data-go="map"><svg><use href="#i-back"/></svg><span data-t="map"></span></button><span class="chip" id="paN"></span></div>
<div class="slot dlg"></div>
<button class="cta" id="boxBtn" type="button" data-t="boxBtn"></button>
<div class="card" id="macCard" hidden></div>`;

  const hud=()=>$('#paN').textContent=`${T().lights} ${Object.keys(lit).length}/${KEYS.length}`;
  function light(k,at){ if(lit[k]){ spawn('star',...at); return; } lit[k]=1; $$('.lk-'+k,root).forEach(e=>e.classList.add('on'));
    const n=Object.keys(lit).length; hud(); blip([0,2,4,7,9,12][n-1]); spawn('star',...at);
    if(n<KEYS.length) return say(T().left(KEYS.length-n));
    root.classList.add('all'); say(PARIS.all[S.lang]); chord(); burst('star',14); hearts(5); seen('xparis'); news(NEWS.paris); }

  /* la boîte de six macarons */
  function card(){ const u=T(), c=$('#macCard'), full=box.length===6; let txt=u.boxHow;
    if(full){ const n=MAC.map((_,i)=>box.filter(b=>b===i).length), top=Math.max(...n); if(top===1) seen('xeach'); txt=top===1?PARIS.each[S.lang]:top>=4?u.many(u.mac[n.indexOf(top)]):PARIS.mixed[S.lang]; }
    c.innerHTML=`<p>${txt}</p><div class="mbox">${Array.from({length:6},(_,i)=>`<svg viewBox="-18 -13 36 26">${box[i]===undefined?`<ellipse rx="12" ry="8" fill="none" stroke="rgba(59,42,32,.3)" stroke-width="2" stroke-dasharray="3 4"/>`:macaron(MAC[box[i]])}</svg>`).join('')}</div>`
      +(full?`<button type="button" class="btn" data-a="share">${u.share}</button><button type="button" class="btn ghost" data-a="keep">${u.keep}</button>`
            :`<div class="mpick">${MAC.map((m,i)=>`<button type="button" data-m="${i}"><svg viewBox="-18 -13 36 26">${macaron(m)}</svg>${u.mac[i]}</button>`).join('')}</div><button type="button" class="btn ghost" data-a="close">${u.x}</button>`);
    c.hidden=false; }
  function done(line){ $('#macCard').hidden=true; box=[]; say(line[S.lang]); chord(); burst('heart',5); hearts(3); }
  /* la boîte part chez l'ours telle quelle, en français : « 2 framboise, 1 pistache… » */
  function order(){ const txt=MAC.map((_,i)=>[box.filter(b=>b===i).length,UI.fr.mac[i]]).filter(c=>c[0]).map(c=>c.join(' ')).join(', '); $('#macCard').hidden=true; box=[]; hearts(3); sendBear(NEWS.box(txt),PARIS.shared[S.lang]); }

  return {id:'paris',html,
    init(r){ root=r;
      $('#paSvg').addEventListener('click',e=>{ const at=[e.clientX,e.clientY];
        const f=e.target.closest('.find'); if(f){ if(collect(f.dataset.find,at)) f.classList.add('got'); return; }
        const l=e.target.closest('.lt'); if(l) return light(l.dataset.l,at);
        const gag=e.target.closest('.gag'); if(gag){ (seen('g'+gag.dataset.gag),say(GAGS[gag.dataset.gag][S.lang])); spawn('star',...at); blip(); hearts(1); } });
      $('#boxBtn').onclick=()=>{ box=[]; card(); };
      $('#macCard').addEventListener('click',e=>{ const m=e.target.closest('[data-m]'), a=e.target.dataset.a;
        if(m&&box.length<6){ box.push(+m.dataset.m); blip([0,2,4,7,9,12][box.length-1]); card(); }
        else if(a==='share') order(); else if(a==='keep') done(PARIS.kept); else if(a==='close') $('#macCard').hidden=true; }); },
    enter(){ lit={}; box=[]; root.classList.remove('all'); $$('.on',root).forEach(e=>e.classList.remove('on')); $('#macCard').hidden=true;
      $$('.find',root).forEach(f=>f.classList.toggle('got',!!S.got[f.dataset.find])); hud(); say(PARIS.hello[S.lang]); },
    labels(){ if(root){ hud(); if(!$('#macCard').hidden) card(); } },
    lang(){ say(PARIS.hello[S.lang]); }};
})();
