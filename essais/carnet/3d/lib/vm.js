/* Lumen 3D — shared animation engine (English copy of ../../maths/lib/vm.js, extended with 3D helpers)
 *
 * Une page = VM.run({ ... }). Le moteur construit l'en-tête, la légende, le SVG (viewBox 1000×540),
 * la zone de formule et les contrôles (◀ ❚❚ ▶, points d'étape, ↺, clavier ←/→/espace).
 *
 * VM.run({
 *   title:  'Pythagore',            // affiché dans l'en-tête
 *   level:  '4e',                   // pastille de niveau
 *   base:   {a:0, b:0, k:1},        // propriétés animables et leurs valeurs initiales (nombres)
 *   steps:  [ {caption:'Texte court.', state:{a:1}, dur:4200, hold:false}, ... ],
 *            // chaque étape ne déclare QUE ce qui change ; les états sont cumulés.
 *            // dur = temps passé sur l'étape en lecture auto (défaut 4200 ms).
 *            // La dernière étape est en général interactive (lecture auto s'arrête).
 *   formula: '<span>…</span>',      // HTML de la formule (optionnel) ; opacité = state.formula si défini
 *   hint:    '✋ glisse les points', // optionnel ; opacité = state.handles si défini
 *   setup(ctx){ … },                // crée les éléments SVG une fois
 *   render(ctx, s, t){ … },         // appelé à chaque frame : s = état courant (interpolé), t = secondes
 * });
 *
 * 3D helpers: VM.v3 = {add,sub,mul,dot,cross,len,norm,lerp,rotX,rotY,rotZ,view,project,toScreen,cube},
 *   cam = {yaw,pitch,dist,f,cx,cy,ortho}. VM.v3.toScreen(p,cam) -> {x,y,depth}. VM.shade('#rrggbb',k) -> rgb().
 *   ctx.v3 is the same object. ctx.raster(...) is not provided: draw pixel grids with <rect> elements.
 *
 * ctx : { svg, W, H, NS, col, el(parent,tag,attrs), layer(name), set(el,attrs), line(el,a,b),
 *         lerp(a,b,t), dist(a,b), clamp(x,a,b), ease(t), smooth(a,b,x),
 *         drag(element, onMove(p,e), onStart?(p,e), onEnd?()),   // p en coordonnées SVG
 *         state, stop(...props), formula (élément), step() (étape courante) }
 */
(function(){
  const NS='http://www.w3.org/2000/svg';
  const VM = window.VM = {};
  const LIBDIR=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,''); // folder of vm.js
  // bibliothèque commune aux six moteurs (lib/commun.js) : chargée ici si la page ne l'a pas déjà incluse
  if(!window.LUMEN||!window.LUMEN.poignees) document.write('<script src="'+LIBDIR+'../../lib/commun.js"><\/script>');
  // ---------- language (EN default, FR on demand; remembered in localStorage, overridable with ?lang=) ----------
  const QS=new URLSearchParams(location.search);
  let LANG='fr'; try{ LANG=localStorage.getItem('vm3d-lang')||'fr'; }catch(e){}
  if(QS.get('lang')==='fr'||QS.get('lang')==='en'){ LANG=QS.get('lang'); try{localStorage.setItem('vm3d-lang',LANG);}catch(e){} }
  VM.lang=LANG;
  document.documentElement.lang=LANG;
  VM.setLang=l=>{ try{localStorage.setItem('vm3d-lang',l);}catch(e){} const u=new URL(location.href); u.searchParams.set('lang',l);u.searchParams.set('step',VM.ctx.step());u.searchParams.set('theme',document.querySelector('#themes [aria-pressed=true]').dataset.mode); location.href=u.href; };
  // UI strings of the engine itself
  const UI={en:{prev:'Previous (←)',play:'Play / pause (space)',next:'Next (→)',restart:'Restart',info:'Explanation (i)',deep:'Go further',close:'Close',lang:'Français',
               nav:'Animation controls',steps:'Direct access to the steps',stepN:(i,n)=>`Step ${i} of ${n}`},
            fr:{prev:'Précédent (←)',play:'Lecture / pause (espace)',next:'Suivant (→)',restart:'Recommencer',info:'Explication (i)',deep:'Pour aller plus loin',close:'Fermer',lang:'English',
               nav:'Commandes de l’animation',steps:'Accès direct aux étapes',stepN:(i,n)=>`Étape ${i} sur ${n}`}}[LANG];
  // page dictionary: window.VM_FR = {strings:{'English text':'texte français'}, patterns:[['regex','remplacement'],…]}
  let DICT=null, PATS=[];
  VM.tr=str=>{ if(!DICT||str==null) return str; const k=String(str), t=k.trim(); if(!t) return k;
    if(DICT[t]!==undefined) return k.replace(t,DICT[t]);
    for(const [re,rep] of PATS){ if(re.test(t)) return k.replace(t,t.replace(re,rep)); }
    return k; };
  const TRCACHE=new WeakMap();
  VM.translateTree=root=>{ if(!DICT||!root) return;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); let n;
    while((n=w.nextNode())){ const v=n.nodeValue; if(!v||!v.trim()) continue;
      const c=TRCACHE.get(n); if(c&&c.out===v) continue;
      const out=VM.tr(v); if(out!==v) n.nodeValue=out; TRCACHE.set(n,{out}); } };
  VM.loadLang=(slug,done)=>{ if(LANG==='en'){done&&done();return;}
    const sc=document.createElement('script'); sc.src=LIBDIR+'fr/'+slug+'.js';
    sc.onload=()=>{ const d=window.VM_FR||{}; DICT=Object.assign({},window.VM_FR_COMMON||{},d.strings||{});
      PATS=(d.patterns||[]).map(([r,x])=>[new RegExp('^'+r+'$'),x]); done&&done(); };
    sc.onerror=()=>{ DICT=Object.assign({},window.VM_FR_COMMON||{}); done&&done(); };
    const common=document.createElement('script'); common.src=LIBDIR+'fr/_common.js';
    common.onload=common.onerror=()=>document.head.appendChild(sc); document.head.appendChild(common); };


  // ---------- 3D helpers (Lumen 3D extension) ----------
  // Vectors are {x,y,z}. Right-handed world, y up. Camera looks down -z in camera space.
  const V3=VM.v3={
    add:(a,b)=>({x:a.x+b.x,y:a.y+b.y,z:a.z+b.z}), sub:(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z}),
    mul:(a,k)=>({x:a.x*k,y:a.y*k,z:a.z*k}), dot:(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z,
    cross:(a,b)=>({x:a.y*b.z-a.z*b.y,y:a.z*b.x-a.x*b.z,z:a.x*b.y-a.y*b.x}),
    len:a=>Math.hypot(a.x,a.y,a.z), norm:a=>{const l=Math.hypot(a.x,a.y,a.z)||1;return {x:a.x/l,y:a.y/l,z:a.z/l};},
    lerp:(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t}),
    rotX:(p,a)=>{const c=Math.cos(a),s=Math.sin(a);return {x:p.x,y:p.y*c-p.z*s,z:p.y*s+p.z*c};},
    rotY:(p,a)=>{const c=Math.cos(a),s=Math.sin(a);return {x:p.x*c+p.z*s,y:p.y,z:-p.x*s+p.z*c};},
    rotZ:(p,a)=>{const c=Math.cos(a),s=Math.sin(a);return {x:p.x*c-p.y*s,y:p.x*s+p.y*c,z:p.z};},
    // orbit camera: world point -> camera space (yaw around y, then pitch around x, then push back by dist).
    // NOTE: pitch < 0 puts the camera ABOVE the y = 0 floor (looking down); pitch > 0 looks from below.
    view:(p,cam)=>{let q=V3.rotY(p,-(cam.yaw||0)); q=V3.rotX(q,-(cam.pitch||0)); return {x:q.x,y:q.y,z:q.z-(cam.dist||6)};},
    // camera space -> SVG screen. Perspective (focal f in px) or orthographic (ortho:true, scale f).
    // Returns {x,y,depth} with depth = distance in front of the camera (>0 visible).
    project:(q,cam)=>{const f=cam.f||420, cx=cam.cx??500, cy=cam.cy??270, d=-q.z;
      if(cam.ortho) return {x:cx+q.x*f/(cam.dist||6),y:cy-q.y*f/(cam.dist||6),depth:d};
      const dd=Math.max(d,1e-3); return {x:cx+q.x*f/dd,y:cy-q.y*f/dd,depth:d};},
    toScreen:(p,cam)=>V3.project(V3.view(p,cam),cam),
    cube:(s=1)=>{const v=[];for(const x of[-s,s])for(const y of[-s,s])for(const z of[-s,s])v.push({x,y,z});
      return {verts:v,edges:[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],
        faces:[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]};},
  };
  // shade a hex colour by k in [0,1.5] (for flat / Lambert shading in SVG)
  VM.shade=(hex,k)=>{const n=parseInt(hex.replace('#',''),16);const f=c=>Math.max(0,Math.min(255,Math.round(c*k)));
    return `rgb(${f(n>>16&255)},${f(n>>8&255)},${f(n&255)})`;};

  VM.frac=(n,d,color)=>`<span class="frac"${color?` style="color:${color}"`:''}><span>${n}</span><span>${d}</span></span>`;

  VM.run=function(cfg){
    // ---------- DOM ----------
    const inP=location.pathname.includes('/pages/'), ROOT=inP?'../../':'../', SER=(LANG==='fr'?'Rendu 3D':'3D rendering');
    const SERHREF=(inP?'../':'')+'index.html'+(LANG==='fr'?'?lang=fr':'');
    document.title=`${cfg.title} · ${SER} · Lumen`;
    if(!document.querySelector('link[href$="lumen.css"]')) document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="${ROOT}lib/lumen.css">`);
    document.body.insertAdjacentHTML('afterbegin',`
      <header class="vm lumen-top"><div class="lt-in"><nav class="lt-path"><a href="${ROOT}index.html">Lumen</a><i>·</i><a href="${SERHREF}">${SER}</a><i>·</i><b>${cfg.title}</b></nav><span class="lt-acts">${cfg.level?`<span class="lvl">${cfg.level}</span>`:''}</span></div></header>
      <div id="vm-stage">
        <div id="vm-caption"></div>
        <div id="vm-hint">${cfg.hint||''}</div>
        <svg id="vm-svg" viewBox="0 0 1000 540" aria-label="${cfg.title}"></svg>
        <div id="vm-formula">${cfg.formula||''}</div>
        <aside id="vm-explain" hidden aria-hidden="true" inert><button id="vm-explain-x" type="button" title="${UI.close}">×</button><div id="vm-explain-body"></div></aside>
      </div>
      <nav class="vm" aria-label="${UI.nav}">
        <div class="vm-transport">
          <button type="button" id="vm-prev" title="${UI.prev}">◀</button>
          <button type="button" id="vm-play" title="${UI.play}">❚❚</button>
          <button type="button" id="vm-next" title="${UI.next}">▶</button>
        </div>
        <div id="vm-dots" role="group" aria-label="${UI.steps}"></div>
        <div class="vm-resources">
          <button type="button" id="vm-reset" title="${UI.restart}">↺</button>
          <button type="button" id="vm-info" title="${UI.info}" aria-controls="vm-explain" aria-expanded="false" style="display:none;font-family:Georgia,serif;font-style:italic;font-weight:700">i</button>
          <a id="vm-deep" class="vm-pill" style="display:none">${UI.deep} →</a>
          <button type="button" id="vm-lang" class="vm-pill" title="${UI.lang}">${LANG==='fr'?'EN':'FR'}</button>
        </div>
      </nav>`);
    const svg=document.getElementById('vm-svg');
    const $=id=>document.getElementById(id);
    const css=v=>({"--bg": "#0d1220", "--panel": "#151c2f", "--ink": "#e8ecf6", "--muted": "#7f8aa8", "--line": "#3a4566", "--c1": "#ff7a59", "--c2": "#4fd1c5", "--c3": "#ffd166", "--c4": "#7cc4ff", "--accent": "#9b8cff", "--good": "#7ee787"})[v];
    const col={bg:css('--bg'),panel:css('--panel'),ink:css('--ink'),muted:css('--muted'),line:css('--line'),
      c1:css('--c1'),c2:css('--c2'),c3:css('--c3'),c4:css('--c4'),acc:css('--accent'),good:css('--good')};

    // ---------- état ----------
    const BASE={...cfg.base};
    const STEPS=cfg.steps;
    const SNAP=[]; STEPS.reduce((acc,s)=>{const n={...acc,...(s.state||{})}; SNAP.push(n); return n;}, BASE);
    const state={...BASE};
    const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
    let tweens={}, step=-1, playing=!reducedMotion.matches, timer=null, capT=null;
    let simT=0, lastFrame=null, simFrozen=reducedMotion.matches; // horloge de simulation : figée seulement par une pause explicite ou en mouvement réduit (UI-04)
    const SNAPMODE=new URLSearchParams(location.search).has('snap'); // capture mode: jump to final state of the step
    if(SNAPMODE) document.documentElement.classList.add('snap');
    if(new URLSearchParams(location.search).has('thumb')) document.documentElement.classList.add('thumb'); // gallery thumbnails: figure only
    const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    const paintPlay=()=>{ $('vm-play').textContent=playing?'❚❚':'▶︎'; };

    function tweenTo(target,dur){
      const now=performance.now();
      for(const k in target){ delete tweens[k]; if(state[k]!==target[k]) tweens[k]={from:state[k],to:target[k],start:now,dur}; }
    }
    function upd(now){
      for(const k in tweens){ const tw=tweens[k], p=Math.min(1,(now-tw.start)/tw.dur);
        state[k]=tw.from+(tw.to-tw.from)*ease(p); if(p>=1) delete tweens[k]; }
    }
    function goto(i){
      i=window.LUMEN.etape(i,STEPS.length); if(i===step) return;
      step=i; if(SNAPMODE||reducedMotion.matches){Object.assign(state,SNAP[i]);tweens={};} else tweenTo(SNAP[i], STEPS[i].tween||1100);
      const cap=$('vm-caption'); clearTimeout(capT);
      const showCaption=()=>{cap.textContent=STEPS[i].caption||''; cap.style.opacity=1;};
      if(SNAPMODE||reducedMotion.matches||!cap.textContent){ cap.style.transition='none'; showCaption(); }
      else { cap.style.opacity=0; capT=setTimeout(showCaption,300); }
      document.querySelectorAll('#vm-dots button').forEach((d,j)=>{ if(j===i) d.setAttribute('aria-current','step'); else d.removeAttribute('aria-current'); });
      paintPlay(); schedule();
      window.dispatchEvent(new CustomEvent('vm-step',{detail:SNAPMODE||reducedMotion.matches?0:(STEPS[i].tween||1100)}));
    }
    function schedule(){
      clearTimeout(timer);
      if(!playing) return;
      if(step<STEPS.length-1 && !STEPS[step].hold) timer=setTimeout(()=>goto(step+1), STEPS[step].dur||4200);
      else setPlaying(false);
    }
    function setPlaying(p){
      if(p && step===STEPS.length-1){ reset(true); return; }
      playing=p; paintPlay(); schedule();
    }
    function reset(autoplay){
      Object.assign(state,BASE); tweens={}; step=-1;
      if(cfg.reset) cfg.reset(ctx);
      playing=autoplay===undefined?true:autoplay; paintPlay(); goto(0);
    }
    STEPS.forEach((_,i)=>{const d=document.createElement('button'); d.type='button';
      const label=UI.stepN(i+1,STEPS.length); d.setAttribute('aria-label',label); d.title=label;
      d.onclick=()=>{setPlaying(false);goto(i)}; $('vm-dots').appendChild(d);});
    $('vm-prev').onclick=()=>{setPlaying(false);goto(step-1)};
    $('vm-next').onclick=()=>{setPlaying(false);goto(step+1)};
    $('vm-play').onclick=()=>{setPlaying(!playing);simFrozen=!playing;};
    $('vm-reset').onclick=()=>reset(!reducedMotion.matches);
    // ---------- explanation panel: text from cfg.explain, or lib/explain.js keyed by page file name ----------
    const slug=location.pathname.split('/').pop().replace(/\.html$/,'');
    function setExplain(html){ if(!html) return; $('vm-explain-body').innerHTML=html; $('vm-info').style.display=''; }
    const panel=$('vm-explain'), infoBtn=$('vm-info');
    const toggleExplain=v=>{ const open=(v===undefined)?panel.hidden:!!v;
      if(open===!panel.hidden) return;
      if(open) setPlaying(false);
      panel.hidden=!open; panel.inert=!open; panel.setAttribute('aria-hidden',String(!open));
      infoBtn.classList.toggle('on',open); infoBtn.setAttribute('aria-expanded',String(open));
      if(open) $('vm-explain-x').focus();
      else if(panel.contains(document.activeElement)) infoBtn.focus({preventScroll:true}); };
    infoBtn.onclick=()=>toggleExplain(); $('vm-explain-x').onclick=()=>toggleExplain(false);
    $('vm-lang').onclick=()=>VM.setLang(LANG==='fr'?'en':'fr');
    const deepHref='../deep/'+slug+'.html'+(LANG==='fr'?'?lang=fr':'');
    function setDeep(){ if((window.VM_DEEP||[]).includes(slug)){ const d=$('vm-deep'); d.href=deepHref; d.style.display=''; } }
    { const dl=document.createElement('script'); dl.src=LIBDIR+'deep-list.js'; dl.onload=setDeep; document.head.appendChild(dl); }
    VM.loadLang(slug,()=>{ document.title=`${VM.tr(cfg.title)} · ${SER} · Lumen`; svg.setAttribute('aria-label',VM.tr(cfg.title)); VM.translateTree(document.body); });
        if(cfg.explain) setExplain(cfg.explain);
    else { const sc=document.createElement('script'); sc.src=LIBDIR+(LANG==='fr'?'explain-fr.js':'explain.js');
      sc.onload=()=>{ setExplain((LANG==='fr'?window.VM_EXPLAIN_FR:window.VM_EXPLAIN||{})?.[slug]); setDeep(); if(new URLSearchParams(location.search).has('info')) toggleExplain(true); }; document.head.appendChild(sc); }
    const ownKeys=e=>window.LUMEN.toucheLibre(e);
    addEventListener('keydown',e=>{
      if(e.key==='Escape'){ toggleExplain(false); return; }
      if(ownKeys(e)||!panel.hidden) return;
      if(e.key==='ArrowRight'){e.preventDefault();setPlaying(false);goto(step+1)}
      if(e.key==='ArrowLeft'){e.preventDefault();setPlaying(false);goto(step-1)}
      if(e.key===' '){e.preventDefault();if(!e.repeat){setPlaying(!playing);simFrozen=!playing;}}
      if((e.key==='i'||e.key==='I')&&!e.repeat) toggleExplain();
    });

    // ---------- helpers SVG ----------
    let root=svg; // devient <g id="vm-scene"> après setup (vue double sur téléphone)
    function el(parent,tag,attrs={}){const e=document.createElementNS(NS,tag);for(const a in attrs)e.setAttribute(a,attrs[a]);(typeof parent==='string'?layer(parent):(parent||root)).appendChild(e);return e;}
    function set(e,attrs){for(const a in attrs)e.setAttribute(a,attrs[a]);return e;}
    const layers={};
    function layer(name){ if(!layers[name]) layers[name]=el(root,'g',{id:'L-'+name}); return layers[name]; }
    const lerp=(a,b,t)=>(typeof a==='number')?a+(b-a)*t:{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
    const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
    const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
    const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
    const line=(e,a,b)=>set(e,{x1:a.x,y1:a.y,x2:b.x,y2:b.y});
    // poignées (glissement, clavier, accessibilité) : bibliothèque commune lib/commun.js
    const P=window.LUMEN.poignees(svg,{pause:()=>setPlaying(false),libelle:n=>(LANG==='fr'?'Poignée':'Handle')+' '+n});
    const drag=P.drag, refreshHandles=P.rafraichir;

    const ctx={v3:VM.v3,svg,W:1000,H:540,NS,col,el,set,layer,line,lerp,dist,clamp,ease,smooth,drag,state,
      stop:(...ps)=>ps.forEach(p=>delete tweens[p]), formula:$('vm-formula'), step:()=>step,
      isDragging:()=>P.enCours()};
    VM.ctx=ctx;

    cfg.setup&&cfg.setup(ctx);
    // ---------- téléphone : la figure en pleine largeur, le panneau de droite dessous ----------
    // cfg.split = abscisse (sur 1000) qui sépare figure et panneau ; false = la page gère seule son écran.
    const SPLIT=cfg.split===undefined?660:cfg.split;
    { const scene=document.createElementNS(NS,'g'); scene.id='vm-scene';
      while(svg.firstChild) scene.appendChild(svg.firstChild); svg.appendChild(scene); root=scene; }
    if(SPLIT){
      const svg2=document.createElementNS(NS,'svg'); svg2.id='vm-svg2'; svg2.setAttribute('aria-hidden','true');
      svg2.setAttribute('viewBox',`${SPLIT} 0 ${1000-SPLIT} 540`);
      const u=document.createElementNS(NS,'use'); u.setAttribute('href','#vm-scene'); svg2.appendChild(u);
      svg2.style.width=Math.min(100,(1000-SPLIT)/SPLIT*145).toFixed(2)+'%';   // panneau un peu agrandi : texte lisible
      svg.after(svg2); P.ecouter(svg2);
      const mq=matchMedia('(max-width: 700px)');
      const apply=()=>{ const m=mq.matches&&!QS.has('thumb');
        svg.setAttribute('viewBox',m?`0 0 ${SPLIT} 540`:'0 0 1000 540'); svg2.style.display=m?'block':'none';
        document.documentElement.classList.toggle('vm-split',m); };
      // hauteur du second SVG ajustée au contenu du panneau (pas de grand vide sous les valeurs)
      // téléphone : cadre la copie du panneau sur ce qui est visible ; les grands cadres (rect hauts)
      // sont raccourcis à leur contenu, et rendus intacts sur écran large
      const frames=[];
      const fit=()=>{
        const on=svg2.style.display!=='none';
        frames.forEach(f=>{ f.n.setAttribute('y',f.y); f.n.setAttribute('height',f.h); }); frames.length=0;
        if(!on) return;
        const inv=svg.getScreenCTM().inverse(), P=svg.createSVGPoint(); let y0=540, y1=0; const big=[];
        root.querySelectorAll('path,line,rect,circle,ellipse,text,polygon,polyline,foreignObject').forEach(n=>{
          if(n.closest('defs,clipPath,marker')) return;
          let o=n, op=1; while(o&&o!==svg){ const cs=getComputedStyle(o); if(cs.display==='none'||cs.visibility==='hidden'){op=0;break;} op*=+cs.opacity; o=o.parentNode; }
          if(op<.05) return; const r=n.getBoundingClientRect(); if(!r.width&&!r.height) return;
          P.x=r.left; P.y=r.top; const a=P.matrixTransform(inv); P.x=r.right; P.y=r.bottom; const b=P.matrixTransform(inv);
          if(a.x<SPLIT-10) return;
          if(n.tagName==='rect'&&b.y-a.y>150&&!n.getAttribute('transform')) big.push({n,a,b});
          else { y0=Math.min(y0,a.y); y1=Math.max(y1,b.y); } });
        if(y1<=y0){ big.forEach(f=>{ y0=Math.min(y0,f.a.y); y1=Math.max(y1,f.b.y); }); }
        else big.forEach(f=>{ const n=f.n, y=+n.getAttribute('y'), h=+n.getAttribute('height');
          if(!(h>0)||f.a.y>y0) { y0=Math.min(y0,f.a.y); y1=Math.max(y1,f.b.y); return; }
          const top=Math.max(y,y0-20), bot=Math.min(y+h,y1+20);
          frames.push({n,y,h}); n.setAttribute('y',top); n.setAttribute('height',bot-top);
          y0=Math.min(y0,top); y1=Math.max(y1,bot); });
        if(y1>y0){ y0=Math.max(0,y0-12); y1=Math.min(540,y1+12); svg2.setAttribute('viewBox',`${SPLIT} ${y0} ${1000-SPLIT} ${y1-y0}`); } };
      let fitT; addEventListener('vm-step',e=>{ clearTimeout(fitT); fitT=setTimeout(fit,e.detail+60); });
      apply(); mq.addEventListener('change',()=>{ apply(); fit(); }); requestAnimationFrame(()=>requestAnimationFrame(fit));
    }
    if(QS.has('bbox')) setTimeout(()=>{ // vérification : où s'arrête la figure, où commence le panneau
      let fig=0, pan=1000; const k=1000/svg.getBoundingClientRect().width, x0=svg.getBoundingClientRect().left;
      root.querySelectorAll('path,line,rect,circle,ellipse,text,polygon,polyline').forEach(n=>{
        if(n.closest('defs,clipPath,marker')) return;
        let o=n, op=1; while(o&&o!==svg){ const cs=getComputedStyle(o); if(cs.display==='none'||cs.visibility==='hidden'){op=0;break;} op*=+cs.opacity; o=o.parentNode; }
        if(op<.05) return; const r=n.getBoundingClientRect(); if(!r.width&&!r.height) return;
        const L=(r.left-x0)*k, Rr=(r.right-x0)*k;
        if(L<620) fig=Math.max(fig,Rr); else pan=Math.min(pan,L); });
      document.body.insertAdjacentHTML('beforeend',`<pre id="vm-bbox">${Math.round(fig)} ${Math.round(pan)}</pre>`);
    },300);
    function frame(now){
      if(lastFrame===null) lastFrame=now;
      if(!simFrozen) simT+=(now-lastFrame)/1000; // pause explicite : le temps t passé à render n'avance plus
      lastFrame=now;
      upd(now);
      const t=simT;
      try{ cfg.render&&cfg.render(ctx,state,t); }catch(err){ console.error(err); }
      refreshHandles(); // focus clavier et aria-valuetext suivent le rendu courant
      if(DICT) VM.translateTree(document.getElementById('vm-stage'));
      if('formula' in state) $('vm-formula').style.opacity=state.formula;
      if('handles' in state) $('vm-hint').style.opacity=state.handles;
      requestAnimationFrame(frame);
    }
    // API de vérification : VM.goto(i), VM.count
    VM.goto=i=>{setPlaying(false);goto(i)}; VM.count=STEPS.length; VM.ready=true;
    const q=new URLSearchParams(location.search);
    if(q.has('step')){ playing=false; paintPlay(); goto(Number(q.get('step'))); }
    else { paintPlay(); goto(0); }
    requestAnimationFrame(frame);
  };
})();
