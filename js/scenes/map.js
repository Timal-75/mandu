/* ===== la carte du monde : on touche un lieu, Mandu y saute, le lieu s'ouvre ===== */
SCENES.map=(()=>{
  /* x,y : là où Mandu se pose. open : le lieu existe déjà. dream : numéro de la phrase de DREAMS dite devant un lieu pas encore ouvert. */
  const P={hill:{x:112,y:368,open:1},garage:{x:274,y:452,open:1},gym:{x:152,y:542,open:1},
    island:{x:150,y:304},light:{x:316,y:304},school:{x:300,y:602,dream:3},chicha:{x:84,y:602,open:1},airport:{x:250,y:766,dream:4},korea:{x:104,y:740,dream:4},paris:{x:318,y:704,open:1}};
  let root, tok, at='hill', moving=false;

  const tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><rect x="-2" y="0" width="4" height="7" fill="#8D5A3B" stroke="${INK}" stroke-width="1.5"/><circle cy="-6" r="10" fill="var(--tree)" stroke="${INK}" stroke-width="2.5"/><path d="M-5-9q3-4 7-3" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45"/></g>`;
  const pine=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><rect x="-2" y="0" width="4" height="6" fill="#8D5A3B" stroke="${INK}" stroke-width="1.5"/><path d="M0-24l10 14h-5l7 11h-24l7-11h-5z" fill="var(--tree2)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/></g>`;
  const tuft=(x,y)=>`<path d="M${x} ${y}l-3-6M${x} ${y}v-7M${x} ${y}l3-6" stroke="var(--tree2)" stroke-width="1.800" stroke-linecap="round" opacity=".7"/>`;
  const bloom=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="2.600" fill="${c||'#FF9EB5'}" stroke="${INK}" stroke-width="1"/>`;
  const label=(id,x,y)=>`<text class="plabel" x="${x}" y="${y}" data-tp="${id}"></text>`;
  const lock=(x,y)=>`<use class="lk" href="#i-lock" x="${x}" y="${y}" width="15" height="15"/>`;
  const stamp=(inner,cap,font)=>`<rect x="-25" y="-31" width="50" height="62" rx="2" fill="#fff" stroke="${INK}" stroke-width="2.500"/><rect x="-25" y="-31" width="50" height="62" rx="2" fill="none" stroke="var(--grass)" stroke-width="3.600" stroke-dasharray=".1 6.220" stroke-linecap="round"/>${inner}<rect x="-19" y="-25" width="38" height="40" fill="none" stroke="${INK}" stroke-width="1.800"/><text x="0" y="26.500" text-anchor="middle" font-family="${font}" font-size="9" font-weight="600" letter-spacing="1" fill="${INK}">${cap}</text>`;

  const html=()=>`
<svg id="mapSvg" viewBox="0 -60 400 860" preserveAspectRatio="xMidYMax meet">
  <defs><path id="coast" d="M-3000 286L-60 286C-20 286 4 278 34 282C72 288 84 310 122 308C170 306 190 276 240 280C290 284 322 298 362 292C392 288 420 282 460 284L3400 284V4000H-3000Z"/><path id="road" d="M146 396C214 400 262 408 276 450C288 488 228 508 190 528C150 550 96 546 92 574C88 604 190 600 236 614C282 628 318 628 318 668C318 708 310 734 304 760"/></defs>
  <rect x="-3000" y="-3000" width="6400" height="7000" fill="var(--sea)"/>
  <path d="M24 66q6-5 12 0M256 58q6-5 12 0M352 94q6-5 12 0M40 246q6-5 12 0M196 250q6-5 12 0M368 236q6-5 12 0M262 150q6-5 12 0M-120 150q6-5 12 0M-260 96q6-5 12 0M-70 240q6-5 12 0M-380 220q6-5 12 0M480 190q6-5 12 0M610 110q6-5 12 0M700 236q6-5 12 0M540 60q6-5 12 0M30 172q6-5 12 0" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2" stroke-linecap="round"/>
  <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"><path d="M-190 200c0-10 8-16 18-16s18 6 18 16z" fill="#9AA3B5"/><path d="M560 150c0-8 6-13 14-13s14 5 14 13z" fill="#9AA3B5"/><path d="M-330 130c0-7 5-11 12-11s12 4 12 11z" fill="#9AA3B5"/></g>

  <!-- l'île de l'ours : vue d'en haut, c'est sa tête. Deux étangs pour les yeux, la cabane au toit rouge pour le nez. -->
  <g class="place" data-place="island">
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
      <circle cx="92" cy="106" r="23" fill="var(--tree)"/><circle cx="188" cy="106" r="23" fill="var(--tree)"/>
      <ellipse cx="140" cy="156" rx="68" ry="60" fill="var(--tree)"/>
    </g>
    <circle cx="92" cy="107" r="11" fill="var(--tree2)" opacity=".6"/><circle cx="188" cy="107" r="11" fill="var(--tree2)" opacity=".6"/>
    <path d="M178 104c38 24 38 82 2 104 20-30 20-74-2-104z" fill="var(--tree2)" opacity=".5"/>
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round">
      <ellipse cx="116" cy="142" rx="8.500" ry="7" fill="var(--sea)"/><ellipse cx="164" cy="142" rx="8.500" ry="7" fill="var(--sea)"/>
      <ellipse cx="140" cy="180" rx="31" ry="23" fill="var(--sand)" stroke-width="2"/>
      <rect x="135" y="198" width="10" height="30" fill="#C99A56" stroke-width="2"/><path d="M135 206h10M135 213h10M135 220h10" stroke-width="1.500"/>
      <path d="M128 192q12 8 24 0" fill="none" stroke-width="2"/>
      <rect x="129" y="166" width="22" height="16" fill="#FFF8EC"/><path d="M125 168l15-14 15 14z" fill="#E5484D"/><rect x="137" y="171" width="6" height="6" fill="var(--win)" stroke-width="1.500"/>
    </g>
    <path d="M113 140q2-2 4-1M161 140q2-2 4-1" fill="none" stroke="#fff" stroke-width="1.500" stroke-linecap="round" opacity=".7"/>
    ${tree(110,122,.8)}${tree(140,114,.9)}${tree(170,122,.8)}${pine(92,170,.6)}${pine(190,172,.6)}
    <circle cx="140" cy="160" r="78" fill="transparent"/>
    ${label('island',140,246)}${lock(160,202)}
  </g>

  <!-- le phare -->
  <g class="place" data-place="light">
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round">
      <path d="M302 192c0-15 12-24 28-24s28 9 28 24z" fill="#9AA3B5"/>
      <path d="M321 172l3-46h12l3 46z" fill="#fff"/><path d="M322.500 150h15" stroke="#E5484D" stroke-width="8"/><path d="M322 150h16M323 158h14" stroke-width="1.500" opacity="0"/>
      <rect x="323" y="114" width="14" height="12" fill="var(--win)"/><path d="M320 114l10-10 10 10z" fill="#E5484D"/><path d="M320 126h20" stroke-width="3"/>
    </g>
    <circle cx="330" cy="150" r="40" fill="transparent"/>
    ${label('light',330,208)}${lock(340,176)}
  </g>

  <!-- la terre : une bande de sable, puis l'herbe -->
  <use href="#coast" fill="var(--sand)" stroke="${INK}" stroke-width="3"/>
  <use href="#coast" transform="translate(0 13)" fill="var(--grass)" stroke="${INK}" stroke-width="2.500"/>
  <g fill="#fff" opacity=".14"><ellipse cx="250" cy="350" rx="70" ry="22"/><ellipse cx="60" cy="590" rx="60" ry="20"/><ellipse cx="200" cy="680" rx="80" ry="22"/><ellipse cx="350" cy="520" rx="50" ry="18"/><ellipse cx="-160" cy="420" rx="120" ry="30"/><ellipse cx="620" cy="600" rx="140" ry="34"/><ellipse cx="-300" cy="680" rx="130" ry="30"/><ellipse cx="560" cy="380" rx="90" ry="24"/></g>
  ${[[196,340],[232,356],[26,420],[366,362],[200,440],[30,560],[176,566],[226,560],[372,566],[150,640],[352,744],[20,700],[130,716],[-40,360],[-120,500],[-220,380],[-60,640],[470,420],[520,560],[610,470],[440,690],[-180,720],[-330,520],[700,380],[560,720]].map(p=>tuft(...p)).join('')}
  ${bloom(214,352)}${bloom(244,344,'#fff')}${bloom(42,434)}${bloom(186,452,'#FFD166')}${bloom(18,606)}${bloom(380,470,'#fff')}${bloom(146,652)}${bloom(360,590,'#FFD166')}${bloom(-90,420)}${bloom(-200,560,'#fff')}${bloom(480,520)}${bloom(590,640,'#FFD166')}

  <!-- la route -->
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <use href="#road" stroke="${INK}" stroke-width="19"/>
    <path d="M92 578C84 600 72 612 66 632M276 452L300 446" stroke="${INK}" stroke-width="15"/>
    <path d="M92 578C84 600 72 612 66 632M276 452L300 446" stroke="var(--road)" stroke-width="10"/>
    <use href="#road" stroke="var(--road)" stroke-width="14"/>
    <use href="#road" stroke="#fff" stroke-width="1.600" stroke-dasharray="5 8" opacity=".85"/>
  </g>

  <!-- arbres -->
  ${tree(214,318)}${pine(246,326,.9)}${tree(380,340)}${pine(356,350,.8)}${tree(20,380,.9)}${pine(226,470,.9)}${tree(198,470,.8)}${tree(380,500)}${pine(20,470,.8)}${tree(190,640)}${pine(214,654,.9)}${tree(140,756,.9)}${pine(380,610,.9)}${tree(12,790,.9)}${pine(160,770,.7)}
  ${tree(-50,330)}${pine(-90,350)}${tree(-150,330,1.100)}${tree(-260,470)}${pine(-70,520)}${tree(-190,620)}${pine(-330,400,1.100)}${tree(-110,740)}${pine(-240,760)}${tree(-400,620)}
  ${tree(450,330)}${pine(500,350)}${tree(600,330,1.100)}${tree(470,480)}${pine(560,460)}${tree(680,540)}${pine(460,620)}${tree(540,640,1.100)}${pine(640,720)}${tree(760,440)}${pine(740,660)}

  <!-- la colline de Mandu -->
  <g class="place" data-place="hill">
    <ellipse cx="112" cy="368" rx="66" ry="36" fill="#fff" opacity=".2"/>
    <path d="M48 372A64 38 0 0 1 176 372" fill="none" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/>
    <ellipse cx="112" cy="372" rx="31" ry="13" fill="url(#gingham)" stroke="${INK}" stroke-width="2.500"/>
    <g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M98 366v6a14 5 0 0 0 28 0v-6z" fill="#E9C98F"/><ellipse cx="112" cy="366" rx="14" ry="5" fill="#C99A56"/></g>
    ${bloom(66,366)}${bloom(72,376,'#fff')}${bloom(158,362,'#FFD166')}${bloom(150,380)}
    ${label('hill',104,416)}
  </g>

  <!-- le garage -->
  <g class="place" data-place="garage" transform="translate(326 440)">
    <ellipse cx="2" cy="1" rx="46" ry="6" fill="rgba(59,42,32,.16)"/>
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round">
      <ellipse cx="45" cy="-3" rx="8" ry="4" fill="#2E2E38"/><ellipse cx="45" cy="-9" rx="8" ry="4" fill="#2E2E38"/><ellipse cx="45" cy="-15" rx="8" ry="4" fill="#2E2E38"/>
      <rect x="-36" y="-40" width="72" height="40" fill="#E4E8EF"/>
      <rect x="-30" y="-30" width="38" height="30" fill="#2E2E38"/>
      <g transform="translate(-28 -22) scale(.115)">${ART.r7()}</g>
      <path d="M-30-30h38v9h-38z" fill="#B8BEC9"/><path d="M-30-25.500h38" stroke-width="1.500"/>
      <rect x="15" y="-29" width="15" height="14" rx="1" fill="var(--win)"/><path d="M22.500-29v14M15-22h15" stroke-width="1.500"/>
      <rect x="-40" y="-47" width="80" height="9" rx="2" fill="#3D5A80"/>
      <rect x="-25" y="-63" width="50" height="17" rx="3" fill="#FFD166"/>
    </g>
    <text x="0" y="-50.500" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="9.500" font-weight="600" letter-spacing=".5" fill="${INK}">GARAGE</text>
    ${label('garage',4,17)}
  </g>

  <!-- la salle, et le McDo collé contre. Des traces de pattes vont de l'une à l'autre. -->
  <g class="place" data-place="gym" transform="translate(92 506)">
    <ellipse cx="0" cy="1" rx="66" ry="6" fill="rgba(59,42,32,.16)"/>
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round">
      <rect x="-58" y="-42" width="56" height="42" fill="#CFE0F5"/><rect x="-61" y="-49" width="62" height="9" rx="2" fill="#3D5A80"/>
      <rect x="-52" y="-32" width="28" height="18" rx="1" fill="var(--win)"/><path d="M-46-23h16" stroke-width="2"/><path d="M-46-27v8M-30-27v8" stroke-width="3.500"/>
      <rect x="-19" y="-26" width="12" height="26" fill="#7C93B8"/>
      <rect x="-47" y="-66" width="34" height="17" rx="3" fill="#fff"/><path d="M-37-57.500h14" stroke-width="2.500"/><path d="M-38-62v9M-22-62v9" stroke-width="4.500" stroke-linecap="round"/>
      <rect x="2" y="-34" width="54" height="34" fill="#FFF3D6"/><path d="M-1-33l7-15h46l7 15z" fill="#E5484D"/>
      <rect x="8" y="-24" width="12" height="24" fill="#C99A56"/><rect x="27" y="-25" width="23" height="14" rx="1" fill="var(--win)"/>
      <path d="M2-11h54" stroke="#E5484D" stroke-width="3"/>
      <path d="M64 0v-58" stroke-width="3"/><rect x="53" y="-80" width="22" height="22" rx="5" fill="#E5484D"/>
      <path d="M57.500-70a6.500 5.500 0 0 1 13 0z" fill="#FFD166" stroke-width="1.800"/><path d="M57-67.500h14" stroke-width="2.500"/><path d="M57.500-65h13v1a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3z" fill="#FFD166" stroke-width="1.800"/>
    </g>
    <g fill="${INK}" opacity=".5"><ellipse cx="-9" cy="5" rx="2" ry="1.600"/><ellipse cx="-2" cy="8.500" rx="2" ry="1.600"/><ellipse cx="6" cy="8.500" rx="2" ry="1.600"/><ellipse cx="13" cy="5" rx="2" ry="1.600"/></g>
    ${label('gym',0,25)}
  </g>

  <!-- son école -->
  <g class="place" data-place="school" transform="translate(300 590)">
    <ellipse cx="0" cy="1" rx="46" ry="6" fill="rgba(59,42,32,.16)"/>
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round">
      <path d="M0-64v-17" stroke-width="2"/><path d="M0-81l13 4-13 5z" fill="#E5484D" stroke-width="2"/>
      <rect x="-36" y="-34" width="72" height="34" fill="#F6D2A2"/><path d="M-40-33l6-11h68l6 11z" fill="#B5553C"/>
      <path d="M-13-34v-17l13-12 13 12v17z" fill="#F6D2A2"/><path d="M-17-48l17-16 17 16-4 3-13-12-13 12z" fill="#B5553C"/>
      <circle cx="0" cy="-45" r="6" fill="#fff" stroke-width="2"/><path d="M0-45v-3.500M0-45l2.500 1.500" stroke-width="1.500"/>
      <path d="M-7 0v-13a7 7 0 0 1 14 0v13z" fill="#8D5A3B"/>
      <rect x="-31" y="-26" width="9" height="12" fill="var(--win)" stroke-width="2"/><rect x="-19" y="-26" width="9" height="12" fill="var(--win)" stroke-width="2"/><rect x="10" y="-26" width="9" height="12" fill="var(--win)" stroke-width="2"/><rect x="22" y="-26" width="9" height="12" fill="var(--win)" stroke-width="2"/>
      <rect x="-12" y="0" width="24" height="4" rx="1" fill="#D9D2C5" stroke-width="2"/>
    </g>
    ${label('school',0,19)}${lock(26,-66)}
  </g>

  <!-- le coin chicha -->
  <g class="place" data-place="chicha" transform="translate(64 660)">
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="0" cy="0" rx="36" ry="10" fill="#B79CED"/><ellipse cx="0" cy="0" rx="27" ry="6.500" fill="none" stroke="#fff" stroke-width="1.500" stroke-dasharray="3 4" opacity=".8"/>
      <path d="M-29 0v-40M29 0v-40" stroke-width="3"/>
      <rect x="-26" y="-11" width="17" height="10" rx="4.500" fill="#E5484D"/><rect x="9" y="-11" width="17" height="10" rx="4.500" fill="#FFD166"/>
      <path d="M3-13q11-3 13 5" fill="none" stroke-width="2"/>
      <path d="M-5 0q-4-8 2-12h6q6 4 2 12z" fill="#7CC6FE" stroke-width="2"/><rect x="-1.500" y="-24" width="3" height="12" fill="#C9CED8" stroke-width="1.500"/><path d="M-4.500-24h9l-1.500-5h-6z" fill="#E5484D" stroke-width="1.800"/>
      <path d="M-36-40q36-17 72 0v8q-9 5-18 0-9 5-18 0-9 5-18 0-9 5-18 0z" fill="#FF9EB5"/>
      <path d="M-18-46.500v14.500M0-48.500v16.500M18-46.500v14.500" stroke-width="1.500" opacity=".5"/>
    </g>
    <g fill="#fff" opacity=".85"><circle class="puff" cx="0" cy="-33" r="3.500"/><circle class="puff" cx="0" cy="-33" r="3.500" style="animation-delay:-1.300s"/><circle class="puff" cx="0" cy="-33" r="3.500" style="animation-delay:-2.600s"/></g>
    ${label('chicha',0,25)}
  </g>

  <!-- l'aéroport, et deux timbres : là où les avions emmènent -->
  <path d="M214 742C170 716 130 712 96 724M296 716C306 700 322 690 340 686" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray=".1 6" stroke-linecap="round" opacity=".65"/>
  <g class="place" data-place="airport" transform="translate(250 752)">
    <g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-130" y="12" width="290" height="17" rx="4" fill="#5A6072"/><path d="M-118 20.500h266" stroke="#fff" stroke-width="2" stroke-dasharray="10 9"/>
      <path d="M-44 0v-15q31-15 62 0v15z" fill="#E8EEF5"/><rect x="-38" y="-13" width="50" height="8" rx="2" fill="var(--win)" stroke-width="2"/><path d="M-25.500-13v8M-13-13v8M-.500-13v8" stroke-width="1.500"/>
      <rect x="24" y="-50" width="9" height="50" fill="#E8EEF5"/><path d="M19-50h19l3-11h-25z" fill="var(--win)"/><rect x="17" y="-65" width="23" height="4.500" rx="1.500" fill="#E5484D" stroke-width="2"/><path d="M28.500-65v-8" stroke-width="2"/>
      <g transform="translate(96 16)"><path d="M-21-8l-5-12h8l6 12z" fill="#E5484D"/><path d="M-24-1q0-8 10-8h24q14 0 16 8-2 5-16 5h-26q-8 0-8-5z" fill="#fff"/><path d="M-3-2l-9 10h9l8-10z" fill="#C9CED8"/><path d="M-6-5h20" stroke="#7CC6FE" stroke-width="2.500" stroke-dasharray="2 2.500" stroke-linecap="butt"/></g>
    </g>
    <rect x="-50" y="-70" width="100" height="84" fill="transparent"/>
    ${label('airport',-40,43)}${lock(-62,-22)}
  </g>
  <g class="place" data-place="korea" transform="translate(62 728) rotate(-6)">
    ${stamp(`<rect x="-19" y="-25" width="38" height="40" fill="#FFE1D6"/><circle cx="9" cy="-14" r="5" fill="#FFF3C4"/>
      <path d="M-19 15V3q11-13 23-3 8 5 15 2v13z" fill="#7BB661" stroke="${INK}" stroke-width="1.500" stroke-linejoin="round"/>
      <path d="M-7-3v-19" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/><rect x="-11" y="-15" width="8" height="5.500" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.500"/>
      <path d="M11 8v-6" stroke="#8D5A3B" stroke-width="2"/><g fill="#FF9EB5" stroke="${INK}" stroke-width="1"><circle cx="8" cy="0" r="3.200"/><circle cx="14" cy="0" r="3.200"/><circle cx="11" cy="-3.500" r="3.200"/></g>`,'서울','Jua,Gaegu,sans-serif')}${lock(17,-9)}
  </g>
  <g class="place" data-place="paris" transform="translate(366 676) rotate(6)">
    ${stamp(`<rect x="-19" y="-25" width="38" height="40" fill="#34437A"/>
      <g fill="#fff"><circle cx="-13" cy="-18" r="1.200"/><circle cx="11" cy="-20" r="1.200"/><circle cx="14" cy="-8" r="1.200"/><circle cx="-10" cy="-6" r="1.200"/><circle cx="-15" cy="4" r="1.200"/><circle cx="8" cy="2" r="1.200"/><circle cx="2" cy="-14" r="1"/></g>
      <g fill="#E8B93C" stroke="${INK}" stroke-width="1.300" stroke-linejoin="round"><path d="M0-22l1.800 11h-3.600z"/><path d="M-2.300-11h4.600l2.200 8h-9z"/><path d="M-5.500-3h11l4.500 15h-4.500q-5.500-10-11 0h-4.500z"/></g>
      <path d="M-19 15v-5q9-4 19-1 10-3 19 1v5z" fill="#fff" stroke="${INK}" stroke-width="1.300"/>
      <path d="M-13 10l-4.500-9h9z" fill="#2F7D4F" stroke="${INK}" stroke-width="1.200" stroke-linejoin="round"/><circle cx="-13" cy="0" r="1.500" fill="#FFD166"/>`,'PARIS','Fredoka,sans-serif')}
  </g>

  <!-- trouvailles posées sur la carte -->
  <g class="find" data-find="w3" transform="translate(206 292) rotate(-24) scale(.4)">${ART.watch(2)}<circle cx="20" cy="30" r="60" fill="transparent"/></g>
  <g class="find" data-find="c3" transform="translate(104 652) scale(.5)">${ART.can(2)}<circle cx="10" cy="17" r="40" fill="transparent"/></g>

  <!-- l'ours dans sa barque -->
  <g id="mboat" class="place" data-place="boat"><g transform="translate(232 262) scale(1.150)">${ART.boat()}<circle cx="20" cy="-10" r="34" fill="transparent" stroke="none"/></g></g>
  <path id="mbeam" d="M330 120L20 60V180Z" fill="rgba(255,241,170,.26)"/>

  <!-- Mandu -->
  ${Object.entries(P).filter(([,p])=>p.open).map(([,p])=>`<circle class="ring" cx="${p.x}" cy="${p.y}" r="13"/>`).join('')}
  <g id="tok"><g class="tokIn"><ellipse cx="0" cy="1" rx="13" ry="4" fill="rgba(59,42,32,.22)"/><use href="#i-mandu" x="-18" y="-31" width="36" height="33"/></g></g>
</svg>
<div class="wx"></div>
<div class="row2"><button class="chip" type="button" data-go="hill"><svg><use href="#i-back"/></svg><svg><use href="#i-mandu"/></svg></button><button class="chip" id="bagBtn" type="button"><svg><use href="#i-bag"/></svg><span id="bagN"></span></button></div>
<div class="slot near"></div>`;

  const place=(id,instant)=>{ const p=P[id]; at=id; tok.style.transitionDuration=instant?'0s':''; tok.style.transform=`translate(${p.x}px,${p.y}px)`; };
  function visit(id){ const p=P[id]; if(moving) return;
    const arrive=()=>{ moving=false; tok.classList.remove('move'); if(p.open) return go(id);
      const u=T(), line=p.dream!==undefined?DREAMS[S.lang][p.dream][0]:TEASE[id][S.lang]; tell([line,u.soon]); blip(); };
    if(at===id) return arrive();
    const d=Math.hypot(p.x-P[at].x,p.y-P[at].y), ms=Math.min(1100,Math.max(350,d*2.6));
    moving=true; tok.classList.add('move'); tok.style.transitionDuration=ms+'ms'; tok.style.transform=`translate(${p.x}px,${p.y}px)`; at=id; blip(0); setTimeout(arrive,ms+60); }
  /* la bulle se pose au-dessus de Mandu, ou en dessous quand il est en haut de la carte */
  function tell(m){ say(m); const r=tok.getBoundingClientRect(), slot=$('.slot',root), below=r.top<innerHeight*.42, w=bubble.offsetWidth, cx=r.left+r.width/2;
    const left=Math.max(8,Math.min(innerWidth-w-8,cx-w/2)); slot.classList.toggle('below',below);
    slot.style.cssText=`left:${left}px;${below?`top:${r.bottom+16}px`:`bottom:${innerHeight-r.top+16}px`}`; bubble.style.setProperty('--tail',Math.max(22,Math.min(w-22,cx-left))+'px'); }
  const bagN=()=>$('#bagN').textContent=`${count('w')+count('c')}/${WATCHES+CANS}`;

  return {id:'map',html,toast:true,
    init(r){ root=r; tok=$('#tok',r);
      $('#mapSvg',r).addEventListener('click',e=>{
        const f=e.target.closest('.find'); if(f){ if(collect(f.dataset.find,[e.clientX,e.clientY])){ f.classList.add('got'); bagN(); tell($('#say').textContent); } return; }
        const pl=e.target.closest('.place'); if(!pl) return; const id=pl.dataset.place;
        if(id==='boat'){ flash($('#mboat'),'hey',1500); if(bearGift([e.clientX,e.clientY])){ bagN(); tell($('#say').textContent); return; } spawn('heart',e.clientX,e.clientY); tell(pick(BEAR[S.lang])); hearts(1); return; }
        visit(id); });
      $('#bagBtn').onclick=showBag; },
    enter(){ $$('.find',root).forEach(f=>f.classList.toggle('got',!!S.got[f.dataset.find])); bagN(); place(at,true); moving=false; tok.classList.remove('move'); tell(T().where); },
    leave(){ bubble.style.removeProperty('--tail'); },
    lang(){ tell(T().where); },
    from(id){ if(P[id]) at=id; }};
})();
