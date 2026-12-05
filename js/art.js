/* ===== dessins : tout ce qui se réutilise d'une scène à l'autre ===== */
const INK='#3B2A20';

/* icônes */
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20.5s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9.5c0 6-8 11-8 11z" fill="#E5484D" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></symbol>
  <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 2.5l2.4 7.1L21.5 12l-7.1 2.4L12 21.5l-2.4-7.1L2.5 12l7.1-2.4z" fill="#FFD166" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></symbol>
  <symbol id="i-note" viewBox="0 0 24 24"><path d="M9 17.5V5.5l10-2v12" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="6.5" cy="17.5" rx="3" ry="2.4" fill="#7CC6FE" stroke="${INK}" stroke-width="2"/><ellipse cx="16.5" cy="15.5" rx="3" ry="2.4" fill="#7CC6FE" stroke="${INK}" stroke-width="2"/></symbol>
  <symbol id="i-flower" viewBox="0 0 24 24"><g fill="#FF9EB5" stroke="${INK}" stroke-width="1.8"><circle cx="12" cy="6" r="3.6"/><circle cx="17.7" cy="10.2" r="3.6"/><circle cx="15.5" cy="16.9" r="3.6"/><circle cx="8.5" cy="16.9" r="3.6"/><circle cx="6.3" cy="10.2" r="3.6"/></g><circle cx="12" cy="12" r="3.2" fill="#FFD166" stroke="${INK}" stroke-width="1.8"/></symbol>
  <symbol id="i-cloud" viewBox="0 0 24 24"><path d="M7 14.5a4 4 0 0 1 .5-8 5 5 0 0 1 9.6 1.4A3.3 3.3 0 0 1 17 14.5z" fill="#DCE8F2" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M8 17.5l-1 3M12 17.5l-1 3M16 17.5l-1 3" stroke="#4678C8" stroke-width="2" stroke-linecap="round"/></symbol>
  <symbol id="i-laugh" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#FFD166" stroke="${INK}" stroke-width="2"/><path d="M7.5 10q1.5-2 3 0M13.5 10q1.5-2 3 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path d="M7.5 13.5h9a4.5 4.5 0 0 1-9 0z" fill="#E5484D" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></symbol>
  <symbol id="i-plane" viewBox="0 0 24 24"><path d="M2.5 11.5L21.5 3l-6 18-3.5-7.5z" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M12 13.5L21.5 3" stroke="${INK}" stroke-width="2"/></symbol>
  <symbol id="i-sound" viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="#FFD166" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></symbol>
  <symbol id="i-map" viewBox="0 0 24 24"><path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.500l-6 2.500-6-2.500-6 2.500z" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M9 4v13.500M15 6.500V20" stroke="${INK}" stroke-width="2"/><path d="M5.500 12.500q2-2.500 3.500 0" fill="none" stroke="#E5484D" stroke-width="1.800" stroke-linecap="round" stroke-dasharray="1.500 2"/></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.500" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M3.500 7l8.500 6.500L20.500 7" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M12 16.800s-2.600-1.600-2.600-3.300a1.400 1.400 0 0 1 2.600-.7 1.400 1.400 0 0 1 2.600.7c0 1.700-2.600 3.300-2.600 3.300z" fill="#E5484D"/></symbol>
  <symbol id="i-book" viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="17" rx="2.500" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M8.500 3.500v17" stroke="${INK}" stroke-width="2"/><path d="M14 14.800s-2.600-1.600-2.600-3.300a1.400 1.400 0 0 1 2.600-.7 1.400 1.400 0 0 1 2.600.7c0 1.700-2.600 3.300-2.600 3.300z" fill="#E5484D"/></symbol>
  <symbol id="i-bag" viewBox="0 0 24 24"><path d="M8.500 9V7.500a3.500 3.500 0 0 1 7 0V9" fill="none" stroke="${INK}" stroke-width="2"/><path d="M5 9h14l1.200 10.500a1.500 1.500 0 0 1-1.500 1.500H5.300a1.500 1.500 0 0 1-1.500-1.500z" fill="#FFD166" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></symbol>
  <symbol id="i-back" viewBox="0 0 24 24"><path d="M14.500 5.500L8 12l6.500 6.500" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-lock" viewBox="0 0 24 24"><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="${INK}" stroke-width="2.200"/><rect x="5.500" y="11" width="13" height="9.500" rx="2.500" fill="#FFD166" stroke="${INK}" stroke-width="2"/><circle cx="12" cy="15.500" r="1.600" fill="${INK}"/></symbol>
  <symbol id="i-mandu" viewBox="24 36 192 176"><g stroke="${INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"><path d="M72 92C70 64 86 56 93 76 95 52 111 48 115 72c4-22 20-20 22 2 6-16 22-10 20 8 10-8 20 4 13 16z" fill="#FFFAF0"/><path d="M40 168C36 112 76 82 120 82s84 30 80 86c-2 28-36 36-80 36s-78-8-80-36z" fill="#FFFAF0"/><path d="M107 158q13 12 26 0" fill="none" stroke-width="7"/></g><ellipse cx="76" cy="160" rx="15" ry="9" fill="#FF9EB5" opacity=".8"/><ellipse cx="164" cy="160" rx="15" ry="9" fill="#FF9EB5" opacity=".8"/><circle cx="94" cy="140" r="10" fill="${INK}"/><circle cx="146" cy="140" r="10" fill="${INK}"/></symbol>
  <linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>
  <pattern id="peg" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1" fill="rgba(59,42,32,.22)"/></pattern>
  <pattern id="tiles" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#F6E2BF"/><rect width="28" height="28" fill="#EDD0A0"/><rect x="28" y="28" width="28" height="28" fill="#EDD0A0"/></pattern>
  <pattern id="gingham" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#fff"/><rect width="4" height="8" fill="var(--g)"/><rect width="8" height="4" fill="var(--g)"/></pattern>
</defs></svg>`);

const ART={};

/* ----- Mandu dans son panier vapeur (grand format, celui de la colline) ----- */
ART.mandu=()=>`
  <ellipse cx="120" cy="238" rx="98" ry="9" fill="rgba(59,42,32,.18)"/>
  <ellipse class="st" cx="120" cy="186" rx="94" ry="20" fill="#C99A56"/>
  <g id="m">
    <g id="umbrella"><path class="st" d="M188 152L146 34" fill="none"/><path class="st" d="M52 52Q132-34 232 26q-22-4-40 10-18-14-42-6-16-16-42-4-22-8-56 26z" fill="#E5484D"/></g>
    <path class="st" d="M72 92C70 64 86 56 93 76 95 52 111 48 115 72c4-22 20-20 22 2 6-16 22-10 20 8 10-8 20 4 13 16z" fill="var(--dough)"/>
    <path class="st" d="M40 168C36 112 76 82 120 82s84 30 80 86c-2 28-36 36-80 36s-78-8-80-36z" fill="var(--dough)"/>
    <path d="M62 124c8-18 24-28 40-30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <path d="M54 176c14 16 42 21 66 21s52-5 66-21" fill="none" stroke="rgba(201,154,86,.3)" stroke-width="9" stroke-linecap="round"/>
    <ellipse class="st arm" id="armL" cx="46" cy="160" rx="11" ry="15" fill="var(--dough)"/>
    <ellipse class="st arm" id="armR" cx="194" cy="160" rx="11" ry="15" fill="var(--dough)"/>
    <ellipse cx="80" cy="160" rx="13" ry="7.5" fill="var(--blush)" opacity=".75"/><ellipse cx="160" cy="160" rx="13" ry="7.5" fill="var(--blush)" opacity=".75"/>
    <g id="eyes">
      <g id="eyesOpen"><circle cx="96" cy="142" r="7.5" fill="${INK}"/><circle cx="144" cy="142" r="7.5" fill="${INK}"/><circle cx="98.5" cy="139.3" r="2.4" fill="#fff"/><circle cx="146.5" cy="139.3" r="2.4" fill="#fff"/></g>
      <g id="eyesJoy" class="st" fill="none"><path d="M87 146q9-12 18 0M135 146q9-12 18 0"/></g>
      <g id="eyesShut" class="st" fill="none"><path d="M87 143q9 7 18 0M135 143q9 7 18 0"/></g>
    </g>
    <path id="mouth" class="st" d="M111 157q9 9 18 0" fill="none"/>
    <ellipse id="mouthO" class="st" cx="120" cy="162" rx="7" ry="8.5" fill="#E5484D" stroke-width="3"/>
    <g class="acc" data-a="1"><path class="st" d="M150 78l-20-12v24zM150 78l20-12v24z" fill="#E5484D" stroke-width="3.5"/><circle class="st" cx="150" cy="78" r="6" fill="#FF9EB5" stroke-width="3.5"/></g>
    <g class="acc" data-a="2" transform="translate(64 62) scale(1.7)"><use href="#i-flower" width="24" height="24"/></g>
    <g class="acc st" data-a="3" fill="rgba(255,255,255,.35)" stroke-width="3.5"><circle cx="96" cy="142" r="15"/><circle cx="144" cy="142" r="15"/><path d="M111 142h18" fill="none"/></g>
    <g class="acc" data-a="4"><path class="st" d="M70 84c-8-26 22-40 52-40s58 12 50 38c-30-12-72-12-102 2z" fill="#3D5A80"/><path class="st" d="M122 44v-10" fill="none"/></g>
    <g class="acc" data-a="5"><path class="st" d="M88 72l-4-30 18 14 18-22 18 22 18-14-4 30z" fill="#FFD166"/><circle cx="120" cy="56" r="4" fill="#E5484D"/></g>
    <text id="zzz" x="170" y="92">z z</text>
  </g>
  <path class="st" d="M26 186v34a94 20 0 0 0 188 0v-34a94 20 0 0 1-188 0z" fill="#E9C98F"/>
  <path d="M26 204a94 20 0 0 0 188 0" fill="none" stroke="rgba(59,42,32,.3)" stroke-width="3"/>`;

/* ----- l'ours dans sa barque (colline et carte) ----- */
ART.boat=()=>`<g class="boatIn" stroke="${INK}" stroke-width="2" stroke-linejoin="round">
    <path d="M26 0v-34" fill="none"/><path d="M28-33l17 25h-17z" fill="#fff"/>
    <circle cx="5.5" cy="-18" r="3.6" fill="#B07A4B"/><circle cx="20.5" cy="-18" r="3.6" fill="#B07A4B"/><circle cx="13" cy="-10" r="9.5" fill="#B07A4B"/>
    <ellipse cx="13" cy="-7" rx="4.2" ry="3.2" fill="#F1D3B0" stroke-width="1.2"/><ellipse cx="13" cy="-8.3" rx="1.5" ry="1" fill="${INK}" stroke="none"/>
    <circle cx="9.3" cy="-12" r="1.2" fill="${INK}" stroke="none"/><circle cx="16.7" cy="-12" r="1.2" fill="${INK}" stroke="none"/>
    <circle cx="6.5" cy="-7.5" r="1.8" fill="#FF9EB5" stroke="none" opacity=".8"/><circle cx="19.5" cy="-7.5" r="1.8" fill="#FF9EB5" stroke="none" opacity=".8"/>
    <path d="M-5 0h52l-8 12h-36z" fill="#E5484D"/>
  </g>`;

/* ----- moto sportive vue de côté, 300 x 190, roues posées à y=174 -----
   o : body (carénage), fork (fourche), rim (jantes), text (inscription), swing (bras oscillant visible), wing (ailettes), flat (sans ombre au sol) */
const wheel=(cx,rim,disc)=>`
  <circle cx="${cx}" cy="138" r="34.5" fill="#2E2E38"/>
  <circle cx="${cx}" cy="138" r="24" fill="#55596A" stroke-width="2"/>
  ${disc?`<circle cx="${cx}" cy="138" r="15" fill="none" stroke="#D5DAE3" stroke-width="5"/><circle cx="${cx}" cy="138" r="15" fill="none" stroke-width="1" stroke-dasharray="1 4.200"/>`:''}
  <g stroke="${rim}" stroke-width="5">${[0,72,144,216,288].map(a=>`<path d="M${cx} 138L${(cx+22*Math.sin(a*Math.PI/180)).toFixed(1)} ${(138-22*Math.cos(a*Math.PI/180)).toFixed(1)}"/>`).join('')}</g>
  <circle cx="${cx}" cy="138" r="24" fill="none" stroke="${rim}" stroke-width="4"/><circle cx="${cx}" cy="138" r="26" fill="none" stroke-width="1.500"/>
  <circle cx="${cx}" cy="138" r="6.500" fill="${rim}" stroke-width="2"/>`;
ART.bike=o=>`<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  ${o.flat?'':`<ellipse cx="150" cy="176" rx="128" ry="7" fill="rgba(59,42,32,.16)" stroke="none"/>`}
  <path d="M148 158L138 174" fill="none" stroke-width="4"/>
  ${wheel(66,o.rim,false)}${wheel(234,o.rim,true)}
  ${o.swing?`<path d="M130 120l4 18-64 9-8-15z" fill="#8E96A8"/><circle cx="66" cy="138" r="5" fill="#D5DAE3" stroke-width="2"/>`:''}
  <path d="M212 82L234 138" fill="none" stroke-width="11"/><path d="M212 82L234 138" fill="none" stroke="${o.fork}" stroke-width="5.500"/>
  <rect x="224" y="116" width="9" height="16" rx="3" transform="rotate(-22 228 124)" fill="#2E2E38" stroke-width="2"/>
  <path d="M199.400 118A40 40 0 0 1 264.600 112.300" fill="none" stroke-width="10"/><path d="M199.400 118A40 40 0 0 1 264.600 112.300" fill="none" stroke="${o.body}" stroke-width="5"/>
  <path d="M114 96l84-8 8 62-80 8z" fill="#4A4A55"/>
  <rect x="96" y="146" width="40" height="14" rx="7" fill="#C3C9D4"/><path d="M96 153h-5" stroke-width="6"/>
  <path d="M98 96l24-4 8 30-18 3z" fill="#4A4A55"/>
  <path d="M44 58l70 14 10 20-26 5-38-18z" fill="${o.body}"/>
  <path d="M44 58l11 2.500 3 9-8-2.500z" fill="#FF7A7A" stroke-width="2"/>
  <path d="M66 62.500l30 6.500-1 6-25-5.500z" fill="#2E2E38" stroke-width="2.500"/>
  <path d="M109 71c12 7 28 9 43 8l-2 14-27 1z" fill="#2E2E38"/>
  <path d="M148 91c-3-24 19-41 44-39 13 1 21 8 23 20l-4 16z" fill="${o.body}"/>
  <path d="M160 68c7-8 18-11 30-10" fill="none" stroke="#fff" stroke-width="3.500" opacity=".55"/>
  <path d="M199 62l14-7" fill="none" stroke-width="7"/>
  <path d="M208 60l30-2 16 16-4 12-26 10c-18 4-32 20-36 46l-4 15-56 2-8-15 20-32 10-24 62-2z" fill="${o.body}"/>
  <path d="M190 134l-6 23-56 2-8-15 14-7z" fill="#2E2E38"/>
  <path d="M254 74l-4 12-15 5 4-13z" fill="#FFF3C4" stroke-width="2"/>
  <path d="M162 110l32-10-3 9-29 9z" fill="#2E2E38" stroke-width="2"/>
  ${o.wing?`<path d="M200 106l30-9 1 7-29 9z" fill="#2E2E38" stroke-width="2"/>`:''}
  <path d="M209 60c1-12 5-20 12-24 10 6 17 15 22 25z" fill="#CDEBFA" stroke-width="2.500"/>
  <path d="M236 58l10-11" fill="none" stroke-width="3"/><ellipse cx="250" cy="44" rx="7" ry="4.500" transform="rotate(-24 250 44)" fill="#2E2E38" stroke-width="2"/>
  <path d="M136 118l-7 14" fill="none"/><path d="M123 133h12" fill="none" stroke-width="4.500"/>
  <path d="M170 82c10-2 22-2 34 0" fill="none" stroke="#fff" stroke-width="3" opacity=".4"/>
  <text x="142" y="131" font-family="Fredoka,sans-serif" font-size="15" font-weight="600" font-style="italic" fill="#fff" stroke="none">${o.text}</text>
</g>`;
ART.r7=()=>ART.bike({body:'#2456D6',fork:'#8E96A8',rim:'#2456D6',text:'R7',swing:true});
ART.panigale=()=>ART.bike({body:'#D7262E',fork:'#E8B93C',rim:'#2E2E38',text:'V4S',wing:true});

/* bâche posée sur une moto (même cadre 300 x 190) et sur une voiture basse (340 x 120) */
ART.bikeCover=()=>`<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="150" cy="176" rx="128" ry="7" fill="rgba(59,42,32,.16)" stroke="none"/>
  <circle cx="66" cy="138" r="34.500" fill="#2E2E38"/><circle cx="234" cy="138" r="34.500" fill="#2E2E38"/>
  <path d="M30 162c-8-40-2-84 14-106 26 4 56 14 84 20 30-14 56-46 92-44 28 8 44 40 50 74 4 22 2 40 4 58l-18-6-16 8-22-8-24 8-26-8-28 8-28-8-28 8-24-8z" fill="#D8DEE8"/>
  <path d="M128 76c-10 22-14 50-12 78M220 32c-6 30-4 70 4 122M72 62c-6 30-8 62-4 92" fill="none" stroke="rgba(59,42,32,.28)" stroke-width="2.500"/>
  <path d="M56 70c20 4 40 10 62 16M150 70c20-12 38-26 62-28" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>
</g>`;
ART.carCover=()=>`<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="170" cy="117" rx="160" ry="6" fill="rgba(59,42,32,.16)" stroke="none"/>
  <circle cx="74" cy="94" r="23" fill="#2E2E38"/><circle cx="266" cy="94" r="23" fill="#2E2E38"/>
  <path d="M12 104c-6-22 2-36 26-42 30-8 58-24 96-30 30-4 60-2 84 8 30 12 62 20 92 30 16 6 20 20 18 36l-16-5-18 7-22-7-24 7-26-7-28 7-28-7-28 7-28-7-26 7-24-7z" fill="#D8DEE8"/>
  <path d="M134 32c-8 20-10 44-8 68M218 40c8 18 12 38 12 60M58 58c-4 14-4 28-2 42" fill="none" stroke="rgba(59,42,32,.28)" stroke-width="2.500"/>
  <path d="M52 68c26-8 50-20 80-26M232 50c24 8 50 16 76 24" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>
</g>`;

/* ----- la voiture de rêve, basse et en coin, vue de côté. Même cadre que sa bâche (340 x 120), nez à droite. ----- */
const carWheel=cx=>`
  <path d="M${cx-27} 104A28 28 0 0 1 ${cx+27} 104Z" fill="#2E2E38"/>
  <circle cx="${cx}" cy="94" r="22.500" fill="#2E2E38"/><circle cx="${cx}" cy="94" r="15" fill="#3A3D4A" stroke-width="2"/>
  <g stroke="#D5DAE3" stroke-width="4">${[0,72,144,216,288].map(a=>`<path d="M${cx} 94L${(cx+13*Math.sin(a*Math.PI/180)).toFixed(1)} ${(94-13*Math.cos(a*Math.PI/180)).toFixed(1)}"/>`).join('')}</g>
  <circle cx="${cx}" cy="94" r="15" fill="none" stroke="#D5DAE3" stroke-width="3"/><circle cx="${cx}" cy="94" r="16.500" fill="none" stroke-width="1.500"/>
  <circle cx="${cx}" cy="94" r="4.500" fill="#FFD166" stroke-width="1.800"/>`;
ART.lambo=()=>`<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="170" cy="117" rx="160" ry="6" fill="rgba(59,42,32,.16)" stroke="none"/>
  <path d="M12 60h30l-3 7H14z" fill="#2E2E38" stroke-width="2.500"/>
  <path d="M14 98V76q0-12 14-15l70-20q30-11 58-10 20 1 34 9l36 19 72 19q24 6 28 18v6q0 4-6 4H20q-6 0-6-6z" fill="#FFD166"/>
  <path d="M14 90h28v14H20q-6 0-6-6z" fill="#2E2E38"/><path d="M100 96h140v8H100z" fill="#2E2E38"/><path d="M294 96h32v4q0 4-6 4h-26z" fill="#2E2E38"/>
  <path d="M126 59l8-20q14-5 26-4 14 1 24 7l28 15z" fill="#2B3A55"/><path d="M140 40q12-4 22-3" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/><path d="M170 37l-6 21" stroke-width="2.500"/>
  <path d="M125 60l-5 37M213 58l12 39" fill="none" stroke-width="2"/><path d="M178 72h14" stroke-width="2.500"/>
  <path d="M94 68l24-5-5 23-22 3z" fill="#2E2E38"/>
  <path d="M44 55l-5 11M58 51l-5 11M72 47l-5 11" fill="none" stroke-width="2" opacity=".55"/>
  <path d="M15 74l13-3v7l-13 3z" fill="#E5484D" stroke-width="2"/>
  <path d="M283 79l31 9-2 6-32-9z" fill="#FFF3C4" stroke-width="2"/>
  <path d="M206 54l12-3 3 6-13 2z" fill="#FFD166" stroke-width="2.500"/>
  <path d="M232 62l44 12" fill="none" stroke="#fff" stroke-width="3.500" opacity=".55"/><path d="M34 66l52-15" fill="none" stroke="#fff" stroke-width="3" opacity=".45"/>
  ${carWheel(74)}${carWheel(266)}
</g>`;

/* ----- la moto vue de dessus, l'ours au guidon (mini-jeu du plateau), origine au centre, nez vers le haut ----- */
ART.bikeTop=()=>`<g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">
  <rect x="-5.500" y="24" width="11" height="26" rx="5" fill="#2E2E38"/><rect x="-5" y="-50" width="10" height="24" rx="5" fill="#2E2E38"/>
  <path d="M-8 16h16l-3 24h-10z" fill="#2456D6"/>
  <path d="M0-42c9 2 13 14 12 30l-3 28h-18l-3-28c-1-16 3-28 12-30z" fill="#2456D6"/>
  <path d="M-19-24h38" fill="none" stroke-width="5"/>
  <path d="M-11 0l-6-22M11 0l6-22" fill="none" stroke-width="10"/><path d="M-11 0l-6-22M11 0l6-22" fill="none" stroke="#B07A4B" stroke-width="5.500"/>
  <ellipse cx="0" cy="8" rx="13" ry="15" fill="#E5484D"/>
  <circle cx="-9" cy="-13" r="4.500" fill="#B07A4B"/><circle cx="9" cy="-13" r="4.500" fill="#B07A4B"/>
  <circle cx="0" cy="-6" r="11" fill="#FFFAF0"/><path d="M-8-13.500a11 11 0 0 1 16 0l-2 3.500h-12z" fill="#2E2E38" stroke-width="2"/>
</g>`;
ART.cone=()=>`<g stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"><rect x="-12" y="-12" width="24" height="24" rx="5" fill="#F0883E"/><circle r="8.500" fill="#F0883E"/><circle r="5.500" fill="#fff" stroke-width="2"/><circle r="2.600" fill="#F0883E" stroke-width="2"/></g>`;

/* ----- l'inspecteur Hibou, perché, avec son bloc-notes (90 x 124) ----- */
ART.owl=()=>`<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <path d="M0 108h90" stroke-width="7"/><path d="M33 104v6M41 104v6M51 104v6M59 104v6" stroke="#F0883E" stroke-width="4"/>
  <path d="M26 30l-6-20 18 12zM64 30l6-20-18 12z" fill="#8D6E63"/>
  <path d="M45 20c22 0 30 20 29 46-1 24-12 38-29 38S17 90 16 66c-1-26 7-46 29-46z" fill="#A1887F"/>
  <ellipse cx="45" cy="76" rx="17" ry="21" fill="#EADBD0" stroke-width="2"/>
  <path d="M38 68l3 3 3-3M46 68l3 3 3-3M42 78l3 3 3-3M38 88l3 3 3-3M46 88l3 3 3-3" fill="none" stroke="#A1887F" stroke-width="2"/>
  <path d="M17 60c-6 14-4 30 6 40 0-14-1-27-1-38z" fill="#8D6E63"/>
  <circle cx="33" cy="46" r="11.500" fill="#fff"/><circle cx="57" cy="46" r="11.500" fill="#fff"/>
  <g class="owlEye"><circle cx="34" cy="47" r="4.800" fill="${INK}" stroke="none"/><circle cx="56" cy="47" r="4.800" fill="${INK}" stroke="none"/></g>
  <path d="M45 52l-5 8h10z" fill="#FFB74D" stroke-width="2.500"/>
  <path d="M22 26c14-10 32-10 46 0l-3-12c-12-6-28-6-40 0z" fill="#3D5A80"/><path d="M20 27c16-6 34-6 50 0" fill="none" stroke-width="4"/>
  <g class="owlPad"><rect x="54" y="64" width="26" height="32" rx="3" fill="#fff"/><rect x="61" y="60" width="12" height="7" rx="2" fill="#9AA3B5" stroke-width="2"/><path d="M59 74h16M59 80h16M59 86h10" stroke="#9AA3B5" stroke-width="2"/>
  <path d="M73 60c8 10 9 26 3 38-6-8-10-18-9-30z" fill="#8D6E63"/></g>
</g>`;

/* ----- l'ours de face, debout. Origine entre les pieds, 0,0 au sol. Bras et accessoires ajoutés par la scène. ----- */
ART.bear=()=>`<g stroke="${INK}" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="0" cy="2" rx="62" ry="8" fill="rgba(59,42,32,.16)" stroke="none"/>
  <rect x="-40" y="-44" width="34" height="42" rx="15" fill="#B07A4B"/><rect x="6" y="-44" width="34" height="42" rx="15" fill="#B07A4B"/>
  <ellipse cx="-25" cy="-5" rx="21" ry="9.500" fill="#B07A4B"/><ellipse cx="25" cy="-5" rx="21" ry="9.500" fill="#B07A4B"/>
  <ellipse cx="0" cy="-80" rx="50" ry="52" fill="#B07A4B"/>
  <path d="M-29-122q29 22 58 0l17 30q8 36-4 58-42 14-84 0-12-22-4-58z" fill="#E5484D"/>
  <text x="0" y="-52" text-anchor="middle" font-family="Jua,Gaegu,sans-serif" font-size="32" fill="#fff" stroke="none">곰</text>
  <circle cx="-39" cy="-208" r="16" fill="#B07A4B"/><circle cx="39" cy="-208" r="16" fill="#B07A4B"/>
  <circle cx="-39" cy="-207" r="7.500" fill="#E2B98F" stroke="none"/><circle cx="39" cy="-207" r="7.500" fill="#E2B98F" stroke="none"/>
  <circle cx="0" cy="-168" r="51" fill="#B07A4B"/>
  <ellipse cx="-35" cy="-153" rx="10" ry="6" fill="#FF9EB5" stroke="none" opacity=".85"/><ellipse cx="35" cy="-153" rx="10" ry="6" fill="#FF9EB5" stroke="none" opacity=".85"/>
  <ellipse cx="0" cy="-150" rx="23" ry="17.500" fill="#F1D3B0" stroke-width="2.500"/>
  <ellipse cx="0" cy="-158" rx="8.500" ry="5.800" fill="${INK}" stroke="none"/>
  <g class="bFace f0"><circle cx="-21" cy="-174" r="6" fill="${INK}" stroke="none"/><circle cx="21" cy="-174" r="6" fill="${INK}" stroke="none"/><circle cx="-19" cy="-176" r="2" fill="#fff" stroke="none"/><circle cx="23" cy="-176" r="2" fill="#fff" stroke="none"/><path d="M-8-146q8 8 16 0" fill="none" stroke-width="3"/></g>
  <g class="bFace f1"><path d="M-28-180l12 6-12 6M28-180l-12 6 12 6" fill="none"/><path d="M-9-146h18v6h-18z" fill="#fff" stroke-width="2.500"/><path d="M-3-146v6M3-146v6" stroke-width="2"/></g>
  <g class="bFace f2"><path d="M-28-172q7-9 14 0M14-172q7-9 14 0" fill="none"/><ellipse cx="0" cy="-141" rx="9" ry="7" fill="#E5484D" stroke-width="2.500"/></g>
</g>`;

/* ----- collection : montres (40 x 60) et canettes (20 x 34) ----- */
const WATCH_LOOK=[{c:'#C9CED8',b:'#3D5A80',d:'#1F2A44',s:'#C9CED8',h:'#fff'},{c:'#E8B93C',b:'#E8B93C',d:'#FFFAF0',s:'#8D5A3B',h:INK},{c:'#C9CED8',b:'#2E2E38',d:'#fff',s:'#2E2E38',h:INK},
  {c:'#C9CED8',b:'#2F7D4F',d:'#2F7D4F',s:'#C9CED8',h:'#fff'},{c:'#E8B93C',b:'#E5484D',d:'#3D5A80',s:'#E8B93C',h:'#fff'},{c:'#2E2E38',b:'#F0883E',d:'#2E2E38',s:'#F0883E',h:'#fff'}];
ART.watch=i=>{const w=WATCH_LOOK[i%6];return `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
  <rect x="13" y="2" width="14" height="20" rx="3" fill="${w.s}"/><rect x="13" y="38" width="14" height="20" rx="3" fill="${w.s}"/>
  <rect x="32" y="27" width="5" height="6" rx="1.500" fill="${w.c}"/><circle cx="20" cy="30" r="14" fill="${w.c}"/>
  <circle cx="20" cy="30" r="11" fill="${w.b}" stroke-width="1.500"/><circle cx="20" cy="30" r="8" fill="${w.d}" stroke-width="1.500"/>
  <path d="M20 30v-5.500M20 30l4 2.500" fill="none" stroke="${w.h}" stroke-width="1.800"/></g>`};
const CAN_LOOK=['#3D5A80','#E5484D','#FFD166','#B79CED','#7BB661','#FF9EB5'];
ART.can=i=>`<g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><rect x="6" y="1" width="8" height="4" rx="1" fill="#9AA3B5"/><rect x="2" y="4" width="16" height="28" rx="3" fill="#C9D3E0"/><path d="M2 13h16v10H2z" fill="${CAN_LOOK[i%6]}"/></g>`;

/* ----- stickers de fou furieux (240 x 240) : Mandu en sort un quand elle demande à rire, et elle peut l'envoyer à l'ours.
   Couleurs en dur et aucun texte : chacun s'exporte tel quel en image (stickers/<id>.png) pour le téléphone de l'ours. ----- */
const FUR='#B07A4B', DOUGH='#FFFAF0', SKIN='#F2C9A5';
const FOU_CUT=`<filter id="fouCut" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;   // le bord blanc du sticker
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${FOU_CUT}</defs></svg>`);
const tubeInk=(d,w)=>`<path d="${d}" fill="none" stroke-width="${w+8}"/>`, tubeFill=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`, tube=(d,w,c)=>tubeInk(d,w)+tubeFill(d,w,c);   // un membre : un trait épais, cerné
const heart=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 9s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12z" fill="#E5484D" stroke-width="${(3/s).toFixed(1)}"/>`;
const drop=(x,y)=>`<path d="M${x} ${y}q-7 11 0 15 7-4 0-15z" fill="#7CC6FE" stroke-width="3"/>`;
const spark=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-12l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#FFD166" stroke-width="${(2.5/s).toFixed(1)}"/>`;
const shoe=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-8-9h15v10h-15z" fill="#fff" stroke-width="3"/><path d="M-9 0h15l8 7q13 1 13 8v2h-36z" fill="#E5484D"/><path d="M-9 17h36v6h-36z" fill="#fff" stroke-width="3"/></g>`;
/* la tête de l'ours, rayon 50, centre en x,y ; face : ce qu'on pose dessus (repère de la tête) */
const bhead=(x,y,face,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke-width="${(4/s).toFixed(1)}">
  <circle cx="-38" cy="-40" r="16" fill="${FUR}"/><circle cx="38" cy="-40" r="16" fill="${FUR}"/><circle cx="-38" cy="-39" r="7.5" fill="#E2B98F" stroke="none"/><circle cx="38" cy="-39" r="7.5" fill="#E2B98F" stroke="none"/>
  <circle r="50" fill="${FUR}"/><ellipse cx="-35" cy="15" rx="10" ry="6" fill="#FF9EB5" stroke="none" opacity=".85"/><ellipse cx="35" cy="15" rx="10" ry="6" fill="#FF9EB5" stroke="none" opacity=".85"/>
  <ellipse cx="0" cy="18" rx="23" ry="17.5" fill="#F1D3B0"/><ellipse cx="0" cy="10" rx="8.5" ry="5.8" fill="${INK}" stroke="none"/>${face}</g>`;
const manduBody=`<path d="M72 92C70 64 86 56 93 76 95 52 111 48 115 72c4-22 20-20 22 2 6-16 22-10 20 8 10-8 20 4 13 16z" fill="${DOUGH}"/><path d="M40 168C36 112 76 82 120 82s84 30 80 86c-2 28-36 36-80 36s-78-8-80-36z" fill="${DOUGH}"/><path d="M62 124c8-18 24-28 40-30" fill="none" stroke="#fff" stroke-width="7"/>`;
const FOU_ART={
  /* Mandu a des jambes, et il court */
  legs:()=>`<path d="M12 84h30M6 108h26M16 132h24" fill="none" stroke-width="5"/>${drop(50,40)}${drop(30,58)}
    ${tubeInk('M104 140L72 174L38 160',20)}${tubeInk('M138 140L178 164L170 200',20)}
    <ellipse cx="58" cy="178" rx="16" ry="9" transform="rotate(22 58 178)" fill="${SKIN}"/><ellipse cx="163" cy="182" rx="9" ry="16" transform="rotate(8 163 182)" fill="${SKIN}"/>
    ${tubeFill('M104 140L72 174L38 160',20,SKIN)}${tubeFill('M138 140L178 164L170 200',20,SKIN)}
    <path d="M185 172l7-3M184 182l7-3M182 192l7-3M152 150l5-6M162 156l5-6M56 156l-3-7M66 160l-3-7M86 152l-6-5M94 144l-6-5" fill="none" stroke-width="2.5"/>
    ${shoe(170,202,0)}${shoe(37,160,118)}
    <g transform="translate(42 4) scale(.66)" stroke-width="6"><ellipse cx="42" cy="150" rx="11" ry="16" transform="rotate(-38 42 150)" fill="${DOUGH}"/>${manduBody}<ellipse cx="200" cy="142" rx="11" ry="16" transform="rotate(-38 200 142)" fill="${DOUGH}"/>
      <ellipse cx="86" cy="160" rx="13" ry="7.5" fill="#FF9EB5" stroke="none" opacity=".75"/><ellipse cx="172" cy="160" rx="13" ry="7.5" fill="#FF9EB5" stroke="none" opacity=".75"/>
      <circle cx="106" cy="142" r="8" fill="${INK}" stroke="none"/><circle cx="154" cy="142" r="8" fill="${INK}" stroke="none"/><path d="M92 122l24 8M168 122l-24 8M118 164h24" fill="none"/></g>`,
  /* l'ours-pigeon */
  pigeon:()=>`<path d="M64 146L16 130l8 20-12 10 50 16z" fill="#7A8392"/>
    ${tube('M100 186v28l-13 8M100 214l3 12M100 214l13 6M136 188v26l-13 8M136 214l3 12M136 214l13 6',4,'#F08FA0')}
    <ellipse cx="116" cy="150" rx="64" ry="44" transform="rotate(-8 116 150)" fill="#AEB6C2"/>
    <path d="M132 124c2-22 10-38 22-46l36 30c-8 10-12 24-10 40z" fill="#AEB6C2"/>
    <path d="M140 104c3-10 8-19 14-26l36 30c-5 6-8 13-9 20z" fill="#7FC8A9" stroke-width="3"/><path d="M134 124c1-7 3-14 6-20l41 24c-1 6-2 12-1 18z" fill="#B79CED" stroke-width="3"/>
    <path d="M64 142q38-30 86-2-14 44-62 38-24-8-24-36z" fill="#8E97A6"/><path d="M84 166q34 6 58-18M78 152q32 2 54-14" fill="none" stroke="#4A5160" stroke-width="6"/>
    ${bhead(172,66,`<circle cx="-21" cy="-8" r="12" fill="#fff"/><circle cx="21" cy="-8" r="12" fill="#fff"/><circle cx="-26" cy="-12" r="4.5" fill="${INK}" stroke="none"/><circle cx="25" cy="-2" r="4.5" fill="${INK}" stroke="none"/><path d="M-6 27h12" fill="none"/>`,8,.62)}
    <path d="M196 224q0-13 14-13t14 13z" fill="#E9C98F"/><path d="M204 217l2 2M214 216l2 2" fill="none" stroke-width="2"/>`,
  /* l'ours embrasse son biceps */
  biceps:()=>`<path d="M60 230q-2-48 18-64h72q20 16 18 64z" fill="${FUR}"/><path d="M84 166q30 16 60 0l8 6q8 28 6 58h-90q-2-30 8-58z" fill="#fff"/>
    ${tube('M70 184q-24 18-4 34',22,FUR)}
    ${bhead(128,102,`<path d="M-29-8q8 8 16 0M13-8q8 8 16 0" fill="none"/>`,12)}
    <path d="M146 121q9-2 10 3-1 3-4 3 4 1 3 5-2 4-10 2z" fill="#E5484D" stroke-width="2.5"/>
    ${tubeInk('M160 184L212 180L200 120',26)}<circle cx="182" cy="152" r="26" fill="${FUR}"/>${tubeFill('M160 184L212 180L200 120',26,FUR)}
    <path d="M166 146q8-16 26-12" fill="none" stroke="#D9A679" stroke-width="4"/>
    <circle cx="200" cy="112" r="17" fill="${FUR}"/><path d="M190 108q10-7 20 0M193 116q7-4 14 0" fill="none" stroke-width="3"/>
    ${heart(224,72,1.1)}${heart(202,44,.8)}${spark(226,150,.9)}`,
  /* l'ours au spa */
  spa:()=>`<path d="M44 230q-2-50 26-74h100q28 24 26 74z" fill="#FF9EB5"/><path d="M96 158l24 36 24-36z" fill="${FUR}"/><path d="M82 154l38 56 38-56 16 4-48 72h-12l-48-72z" fill="#fff"/>
    ${bhead(120,106,`<circle cx="-21" cy="-6" r="13" fill="#9CCB6B"/><circle cx="21" cy="-6" r="13" fill="#9CCB6B"/><circle cx="-21" cy="-6" r="8" fill="#D9EEB8" stroke="none"/><circle cx="21" cy="-6" r="8" fill="#D9EEB8" stroke="none"/><path d="M-24-9l2 2M-18-4l2 2M18-9l2 2M24-4l2 2" fill="none" stroke="#9CCB6B" stroke-width="2.5"/><path d="M-8 23q8 7 16 0" fill="none" stroke-width="3"/>`)}
    <path d="M66 82q-10-56 54-58t56 56q-54-24-110 2z" fill="#fff"/><path d="M108 30q2-22 24-18 14 8 0 22z" fill="#fff"/><path d="M84 50q32-14 68 0M76 66q42-16 90-2" fill="none" stroke="#C9D3E0" stroke-width="3"/>
    ${tube('M178 200q32-6 30-42',22,'#FF9EB5')}
    <path d="M216 104l10-30" fill="none" stroke-width="7"/><path d="M216 104l10-30" fill="none" stroke="#E5484D" stroke-width="3"/>
    <path d="M192 104h36l-7 48h-22z" fill="#FFB347"/><path d="M194 116h32" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M190 104h40" fill="none" stroke-width="5"/>
    <circle cx="208" cy="160" r="14" fill="${FUR}"/>${spark(38,60,.9)}${spark(206,44,.7)}`,
  /* l'ours en trottinette rose, casque intégral */
  scoot:()=>`<path d="M8 130h30M4 156h24M12 182h26" fill="none" stroke-width="5"/>
    <circle cx="84" cy="34" r="13" fill="${FUR}"/><circle cx="140" cy="34" r="13" fill="${FUR}"/>
    ${tube('M184 208L170 114',7,'#FF7EB0')}${tube('M60 204H150q16 0 22-16',7,'#FF7EB0')}
    <circle cx="62" cy="214" r="13" fill="#2E2E38"/><circle cx="62" cy="214" r="4.5" fill="#C9CED8" stroke-width="2"/><circle cx="186" cy="214" r="13" fill="#2E2E38"/><circle cx="186" cy="214" r="4.5" fill="#C9CED8" stroke-width="2"/>
    ${tube('M100 170L96 192',20,FUR)}${tube('M124 170L130 192',20,FUR)}<ellipse cx="96" cy="196" rx="15" ry="7.5" fill="${FUR}"/><ellipse cx="133" cy="196" rx="15" ry="7.5" fill="${FUR}"/>
    <ellipse cx="112" cy="142" rx="36" ry="40" fill="#2E2E38"/><path d="M112 112v66" fill="none" stroke="#9AA3B5" stroke-width="3" stroke-dasharray="1 6"/>
    ${tube('M130 130L160 114',16,'#2E2E38')}${tube('M152 112h30',8,'#2E2E38')}<circle cx="162" cy="113" r="10" fill="${FUR}"/>
    <path d="M184 114q-2 14 8 24" fill="none" stroke="#FFD166" stroke-width="4"/><path d="M185 113q8 8 20 10" fill="none" stroke="#7CC6FE" stroke-width="4"/><path d="M184 113q4 12 16 20" fill="none" stroke="#FF7EB0" stroke-width="4"/>
    <circle cx="112" cy="70" r="44" fill="#D7262E"/><path d="M92 54q30-10 62 2l2 24q-34 10-64-2z" fill="#1F2A44"/><path d="M102 62q14-4 30-3" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>
    <path d="M78 44q30-22 68 0" fill="none" stroke="#fff" stroke-width="5"/><path d="M134 98h14M136 105h10" fill="none" stroke-width="3"/>`,
  /* Mandu hurle */
  scream:()=>`<path d="M30 62L12 48M22 104H4M210 62l18-14M218 104h18M56 34l-8-20M184 34l8-20" fill="none" stroke-width="5"/>
    <ellipse cx="34" cy="130" rx="11" ry="17" transform="rotate(-32 34 130)" fill="${DOUGH}"/><ellipse cx="206" cy="130" rx="11" ry="17" transform="rotate(32 206 130)" fill="${DOUGH}"/>${manduBody}
    <circle cx="88" cy="118" r="19" fill="#fff"/><circle cx="152" cy="118" r="19" fill="#fff"/><circle cx="88" cy="118" r="5" fill="${INK}" stroke="none"/><circle cx="152" cy="118" r="5" fill="${INK}" stroke="none"/>
    <path d="M70 94l14 6M170 94l-14 6" fill="none"/>
    <path d="M98 152q22-13 44 0 6 44-22 44t-22-44z" fill="#8C1D2C"/><path d="M102 151q18-9 36 0l-1 8q-17-5-34 0z" fill="#fff" stroke-width="2.5"/>
    <path d="M106 184q14-12 28 0-4 10-14 10t-14-10z" fill="#FF7E8E" stroke-width="2.5"/><ellipse cx="120" cy="166" rx="3.5" ry="5.5" fill="#FF7E8E" stroke="none"/>
    ${drop(196,150)}${drop(44,160)}`,
  /* l'ours-moto : mi-ours, mi-moto */
  moto:()=>`<path d="M84 176q-4-48 10-66h42q14 18 10 66z" fill="#2E2E38"/>
    <g transform="translate(14 96) scale(.71)">${ART.bike({body:'#D7262E',fork:'#8E96A8',rim:'#2E2E38',text:'',swing:true,flat:true})}</g>
    ${tube('M92 134h46',14,'#2E2E38')}<circle cx="90" cy="132" r="10" fill="${FUR}"/><circle cx="140" cy="136" r="10" fill="${FUR}"/>
    ${bhead(114,74,`<circle cx="-21" cy="-4" r="5.5" fill="${INK}" stroke="none"/><circle cx="21" cy="-4" r="5.5" fill="${INK}" stroke="none"/><path d="M-32-20l20 7M32-20l-20 7M-7 27h14" fill="none"/>`,0,.62)}`,
  /* l'ours en perruque blonde, photo de profil */
  wig:()=>`<path d="M50 118c-8-72 28-104 70-104s78 32 70 104c-2 36 10 64 16 92q-28 12-46-4l-6-56h-68l-6 56q-18 16-46 4c6-28 18-56 16-92z" fill="#F6D365"/>
    <path d="M62 142q-4 30 2 58M178 142q4 30-2 58" fill="none" stroke="#D9A93C" stroke-width="3"/>
    <path d="M64 230q-2-52 20-74h72q22 22 20 74z" fill="#E5484D"/>
    ${bhead(120,112,`<path d="M-32-4a11 11 0 0 1 22 0z" fill="#B79CED"/><path d="M10-4a11 11 0 0 1 22 0z" fill="#B79CED"/><path d="M-33-6l-6-4M-28-13l-4-6M-20-15v-7M32-6l6-4M28-13l4-6M20-15v-7" fill="none" stroke-width="3"/>
      <path d="M-12 22q6-7 12-1 6-6 12 1-12 13-24 0z" fill="#E5484D" stroke-width="2.5"/><circle cx="20" cy="30" r="2.2" fill="${INK}" stroke="none"/>`)}
    <path d="M90 94q4-36 30-38t30 38q-12-14-26-16-6 12-18 12-8 0-16 4z" fill="#F6D365"/>
    ${tube('M172 200L212 136',22,FUR)}<rect x="197" y="78" width="30" height="50" rx="6" transform="rotate(14 212 103)" fill="#2E2E38"/><circle cx="212" cy="92" r="4.5" fill="#9AA3B5" stroke-width="2"/>
    <circle cx="210" cy="132" r="14" fill="${FUR}"/>${spark(184,62,.9)}${spark(232,60,.6)}`,
  /* Mandu refait leur photo : un selfie de nuit, l'ours derrière sous un lampadaire, Mandu devant en perruque brune qui fait la bouche en cœur.
     Un clin d'œil dessiné à une photo qu'ils ont : la vraie ne va pas dans ce dépôt, il est public. */
  selfie:()=>`<g transform="rotate(-4 120 120)"><rect x="22" y="12" width="196" height="216" rx="9" fill="#fff"/>
    <clipPath id="selfieClip"><rect x="34" y="24" width="172" height="162" rx="4"/></clipPath>
    <g clip-path="url(#selfieClip)"><rect x="30" y="20" width="180" height="170" fill="#161C40" stroke="none"/>
      <circle cx="58" cy="44" r="2" fill="#fff" stroke="none"/><circle cx="84" cy="70" r="1.5" fill="#fff" stroke="none"/><circle cx="196" cy="110" r="1.8" fill="#fff" stroke="none"/><circle cx="48" cy="96" r="1.4" fill="#fff" stroke="none"/>
      <circle cx="122" cy="44" r="58" fill="#FFF3C4" stroke="none" opacity=".16"/><circle cx="122" cy="44" r="38" fill="#FFF3C4" stroke="none" opacity=".3"/><circle cx="122" cy="44" r="21" fill="#FFFBEA" stroke="none"/>
      <path d="M96 196q0-54 28-68h58q28 16 28 68z" fill="#1E1E24"/><path d="M146 138v16M160 138v16" fill="none" stroke="#fff" stroke-width="2.5"/>
      ${bhead(152,86,`<path d="M-27-44q-3-15 10-12 3-10 15-5 8-8 16 2 13-2 11 15-25-9-52 0z" fill="#2B211C"/>
        <rect x="-54" y="0" width="8" height="18" rx="4" fill="#fff" stroke-width="2.5"/><rect x="46" y="0" width="8" height="18" rx="4" fill="#fff" stroke-width="2.5"/>
        <path d="M-32-22q9-5 18-1M14-23q9-4 18 1" fill="none" stroke-width="4.5"/><path d="M-31-9h20M11-9h20" fill="none" stroke-width="3.5"/><path d="M-27-9a6.5 6.5 0 0 0 13 0zM14-9a6.5 6.5 0 0 0 13 0z" fill="${INK}" stroke="none"/>
        <path d="M-2 19q-7-3-12 3M2 19q7-3 12 3" fill="none" stroke="#2B211C" stroke-width="3"/><path d="M-6 24h12q-1 7-6 7t-6-7z" fill="#7A3B2E" stroke-width="2.2"/>`,-5,.9)}
      <g transform="translate(14 38) rotate(-9 120 140) scale(.6)" stroke-width="6.4">
        <path d="M120 60c-54 0-90 32-88 90 2 42-12 66-20 100h216c-8-34-22-58-20-100 2-58-34-90-88-90z" fill="#2B211C"/>
        ${manduBody}
        <path d="M42 136C36 94 72 70 120 70s84 24 78 66q-6-16-20-24 0 12-8 22-6-16-20-24-2 12-12 22-6-12-18-20-6 14-18 20-2-12-8-20-16 8-22 22-2-10-6-18-16 8-24 20z" fill="#2B211C"/>
        <path d="M40 132q-14 44-6 118h22q-10-62 4-104zM200 132q14 44 6 118h-22q10-62-4-104z" fill="#2B211C"/>
        <ellipse cx="84" cy="166" rx="13" ry="7.5" fill="#FF9EB5" stroke="none" opacity=".8"/><ellipse cx="172" cy="166" rx="13" ry="7.5" fill="#FF9EB5" stroke="none" opacity=".8"/>
        <circle cx="104" cy="148" r="9.5" fill="${INK}" stroke="none"/><circle cx="152" cy="148" r="9.5" fill="${INK}" stroke="none"/><circle cx="101" cy="145" r="3.2" fill="#fff" stroke="none"/><circle cx="149" cy="145" r="3.2" fill="#fff" stroke="none"/>
        <path d="M93 143l-7-4M96 138l-5-6M163 143l7-4M160 138l5-6" fill="none" stroke-width="3.2"/>
        <path d="M118 168q5-6 10-1 5-5 10 1-3 10-10 10t-10-10z" fill="#E86A7A" stroke-width="3.2"/>
        <path d="M94 190q26 14 54 2" fill="none" stroke="#D9B24C" stroke-width="3"/><circle cx="122" cy="200" r="4.5" fill="#D9B24C" stroke-width="2.5"/></g></g>
    <rect x="34" y="24" width="172" height="162" rx="4" fill="none" stroke-width="3"/>${heart(120,206,.85)}</g>`};
ART.fou=id=>`<g filter="url(#fouCut)" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${FOU_ART[id]()}</g>`;
