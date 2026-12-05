/* ===== le tuto d'arrivée : Mandu se présente, puis montre chaque bouton pendant que le reste devient flou =====
   Une seule fois (S.tour). À revoir depuis la collection (« Revoir le tuto »), ou avec ?tour dans l'adresse (qui s'efface aussitôt : recharger ne le rejoue pas) ;
   ?tour=ios force la carte « écran d'accueil », qui ne s'affiche sinon que sur iPhone, dans le navigateur.
   Ses étapes suivent Safari sur iOS 26 (filmé par l'ours) : les trois traits, Partager, la flèche, Sur l'écran d'accueil, Ajouter.
   Les textes sont dans content.js (UI.<langue>.tour). Ce fichier se lance tout seul et rien d'autre n'en dépend. */
(()=>{
  const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const HOMED=navigator.standalone||matchMedia('(display-mode: standalone)').matches;   // déjà ouverte depuis l'écran d'accueil
  const NAMES={fr:'Français',nl:'Nederlands',en:'English',tr:'Türkçe'};
  const G='fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const GLYPH=[`<svg viewBox="0 0 24 24" ${G}><path d="M12 15V3.5M7.8 7.2 12 3l4.2 4.2M8 10.5H6.5a1.5 1.5 0 0 0-1.5 1.5v7a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5H16"/></svg>`,   // partager
    `<svg viewBox="0 0 24 24" ${G}><circle cx="12" cy="12" r="9.5"/><path d="M7.5 10.5 12 15l4.5-4.5"/></svg>`,   // la flèche « voir plus »
    `<svg viewBox="0 0 24 24" ${G}><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M12 8v8M8 12h8"/></svg>`,''];   // sur l'écran d'accueil
  const LINES='<svg class="d3" viewBox="0 0 30 18" role="img" aria-label="≡"><rect x="1" y="1" width="28" height="16" rx="8" fill="#fff" stroke="currentColor" stroke-width="1.6"/><path d="M9 5.6h12M9 9h12M9 12.4h7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';   // le bouton aux trois traits, à gauche de l'adresse dans Safari

  const el=document.createElement('div'); el.id='tour'; el.hidden=true;
  el.innerHTML='<i class="tv"></i><i class="tv"></i><i class="tv"></i><i class="tv"></i><div class="hole none"></div><div class="tcard" role="dialog" aria-live="polite"></div>';
  document.body.append(el);
  const [vT,vB,vL,vR]=$$('.tv',el), hole=$('.hole',el), card=$('.tcard',el);
  let steps=[], n=0, wait=false;

  /* les étapes. at : ce qu'on éclaire. zone : un rectangle à éclairer à la place (le ciel n'a pas de bord). tap : il faut toucher la cible pour avancer (le toucher la traverse). */
  const sky=()=>{ const r=$('.row2 .chip',SCENES.hill.root).getBoundingClientRect(), W=Math.min(innerWidth,520), x=(innerWidth-W)/2+12;   // la bande où un toucher fait filer une étoile (hill.js : au-dessus de 30 % de l'écran)
    return {left:x,right:x+W-24,top:r.bottom+10,bottom:Math.max(r.bottom+58,innerHeight*.3)}; };
  const list=()=>{ const u=T(), t=u.tour; return [
    {title:t.hi[0],text:t.hi[1],icon:true,langs:true,btn:t.go},
    ...(QS.get('tour')==='ios'||(IOS&&!HOMED)?[{title:t.home[0],rows:t.home[1],note:t.home[2],icon:true}]:[]),
    {at:['#pet'],title:t.pet[0],text:t.pet[1],tap:t.tap},
    {at:['#bHug'],title:u.hug,text:t.hug},
    {at:['#bRain'],title:u.rain,text:t.bad},
    ...(t.think?[{at:['#bThink'],title:u.think,text:t.think}]:[]),
    {at:['#bLol','#bSong'],title:t.fun[0],text:t.fun[1]},
    {at:['#bPing'],title:u.ping,text:t.ping},
    ...(t.sky?[{at:['#sky'],zone:sky,title:t.sky[0],text:t.sky[1]}]:[]),
    ...(t.top?[{at:['#top>div'],title:t.top[0],text:t.top[1]}]:[]),
    ...(t.diary?[{at:['#diaryBtn'],title:u.diaryT,text:t.diary}]:[]),
    {at:['.row2>*'],title:t.more[0],text:t.more[1],btn:t.done}]; };

  function draw(){ const s=steps[n], t=T().tour;
    card.innerHTML=(s.icon?`<figure><img src="icon-192.png" alt="" width="64" height="64">${s.rows?'<figcaption>Mandu</figcaption>':''}</figure>`:'')+`<h2>${s.title}</h2>`+(s.text?`<p>${s.text}</p>`:'')
      +(s.rows?`<ol>${s.rows.map((r,i)=>`<li><b>${i+1}</b><span>${r.replace('≡',LINES)}</span>${GLYPH[i]}</li>`).join('')}</ol><p class="fine">${s.note}</p>`:'')
      +(s.langs?`<div class="langs">${Object.keys(NAMES).map(l=>`<button type="button" data-lang="${l}" aria-pressed="${l===S.lang}">${NAMES[l]}</button>`).join('')}</div>`:'')
      +(s.tap?`<p class="hint">${s.tap}</p>`:'')
      +`<div class="foot">${n<steps.length-1?`<button type="button" class="skip" data-skip>${t.skip}</button>`:'<span></span>'}<span class="dots">${steps.map((_,i)=>`<i${i===n?' class="on"':''}></i>`).join('')}</span>${s.tap?'<span></span>':`<button type="button" class="btn" data-next>${s.btn||t.next}</button>`}</div>`;
    card.classList.remove('in'); void card.offsetWidth; card.classList.add('in'); }

  /* tout ce qui n'est pas la cible devient flou (un filtre par morceau du décor : pas de couture, et ça marche partout) ; l'ombre du trou assombrit ;
     quatre voiles invisibles arrêtent les touchers autour. Sans cible, le trou est vide, au milieu. */
  const find=q=>$$(q,q.startsWith('#top')?document:SCENES.hill.root);   // la barre du haut est hors de la colline
  const units=()=>[...$$('#top>div'),...$$('#view,#table,.row2>*,#sky,#bubbleWrap,#moto,#snap,#pet,#dock>.act',SCENES.hill.root)];
  function place(){ const s=steps[n], W=innerWidth, H=innerHeight, lit=(s.at||[]).flatMap(find), rs=s.zone?[s.zone()]:lit.map(e=>e.getBoundingClientRect()), p=8; let b={x:W/2,y:H/2,w:0,h:0};
    units().forEach(e=>e.classList.toggle('tdim',!lit.includes(e)));
    if(rs.length){ const x0=Math.max(4,Math.min(...rs.map(r=>r.left))-p), y0=Math.max(4,Math.min(...rs.map(r=>r.top))-p), x1=Math.min(W-4,Math.max(...rs.map(r=>r.right))+p), y1=Math.min(H-4,Math.max(...rs.map(r=>r.bottom))+p); b={x:x0,y:y0,w:x1-x0,h:y1-y0}; }
    hole.className='hole'+(rs.length?'':' none')+(s.tap?' thru':''); hole.style.cssText=`left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px`;
    vT.style.cssText=`left:0;right:0;top:0;height:${b.y}px`; vB.style.cssText=`left:0;right:0;top:${b.y+b.h}px;bottom:0`;
    vL.style.cssText=`left:0;top:${b.y}px;width:${b.x}px;height:${b.h}px`; vR.style.cssText=`left:${b.x+b.w}px;right:0;top:${b.y}px;height:${b.h}px`;
    const ch=card.offsetHeight, up=b.y-ch-16, down=b.y+b.h+16;   // la carte : au milieu sans cible, sinon du côté où il y a de la place
    card.style.top=Math.max(12,Math.min(H-ch-12,!rs.length?(H-ch)/2:down+ch<=H-12&&(up<12||b.y<H/2)?down:up))+'px'; }

  function show(i){ if(i>=steps.length) return end(); n=i; draw(); place(); const b=$('[data-next]',card); if(b) b.focus({preventScroll:true}); }
  function end(){ el.hidden=true; units().forEach(e=>e.classList.remove('tdim')); S.tour=1; save(); }
  function start(){ if(!SCENES.hill.root||cur.id!=='hill'||!el.hidden) return; sheet.hidden=true; steps=list(); wait=false; el.hidden=false; show(0); }

  el.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return;
    if(b.dataset.lang){ S.lang=b.dataset.lang; save(); labels(); if(cur.lang) cur.lang(); steps=list(); return show(n); }   // tout bascule, la carte aussi
    if(b.hasAttribute('data-skip')) return end();
    if(b.hasAttribute('data-next')) show(n+1); });
  document.addEventListener('pointerdown',e=>{ if(el.hidden||wait||!steps[n].tap||!e.target.closest('#pet')) return; wait=true; setTimeout(()=>{ wait=false; if(!el.hidden) show(n+1); },900); },true);   // elle a touché Mandu : il réagit, puis on avance
  document.addEventListener('keydown',e=>{ if(!el.hidden&&e.key==='Escape') end(); });
  addEventListener('resize',()=>{ if(!el.hidden) place(); });
  sheet.addEventListener('click',e=>{ if(!e.target.closest('[data-tour]')) return; sheet.hidden=true; if(cur.id==='hill') start(); else { go('hill'); setTimeout(start,900); } });

  if((QS.has('tour')||!S.tour)&&cur&&cur.id==='hill') setTimeout(start,900);
  if(QS.has('tour')){ const u=new URL(location); u.searchParams.delete('tour'); history.replaceState(null,'',u); }   // le lien ?tour ne le montre qu'une fois : l'adresse redevient l'adresse normale
})();
