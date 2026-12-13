/* Lumen — moteur commun d'animation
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
 *   controls: '<label>…</label>',  // commandes HTML optionnelles, après la formule
 *   setup(ctx){ … },                // crée les éléments SVG une fois
 *   render(ctx, s, t){ … },         // appelé à chaque frame : s = état courant (interpolé), t = secondes
 * });
 *
 * ctx : { svg, W, H, NS, col, el(parent,tag,attrs), layer(name), set(el,attrs), line(el,a,b),
 *         lerp(a,b,t), dist(a,b), clamp(x,a,b), ease(t), smooth(a,b,x),
 *         drag(element, onMove(p,e), onStart?(p,e), onEnd?()),   // p en coordonnées SVG
 *         state, stop(...props), formula (élément), step() (étape courante) }
 */
(function(){
  const NS='http://www.w3.org/2000/svg';
  const VM = window.VM = {};
  const LIB = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/,''); // dossier de vm.js
  // bibliothèque commune aux six moteurs (lib/commun.js) : chargée ici si la page ne l'a pas déjà incluse
  if(!window.LUMEN||!window.LUMEN.poignees) document.write('<script src="'+LIB+'../../lib/commun.js"><\/script>');

  VM.frac=(n,d,color)=>`<span class="frac"${color?` style="color:${color}"`:''}><span>${n}</span><span>${d}</span></span>`;

  VM.run=function(cfg){
    // ---------- DOM ----------
    const inP=location.pathname.includes('/pages/'), ROOT=inP?'../../':'../', SER='Mathématiques';
    const SERHREF=(inP?'../':'')+'index.html';
    document.title=`${cfg.title} · ${SER} · Lumen`;
    if(!document.querySelector('link[href$="lumen.css"]')) document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="${ROOT}lib/lumen.css">`);
    document.body.insertAdjacentHTML('afterbegin',`
      <header class="vm lumen-top"><div class="lt-in"><nav class="lt-path"><a href="${ROOT}index.html">Lumen</a><i>·</i><a href="${SERHREF}">${SER}</a><i>·</i><b>${cfg.title}</b></nav><span class="lt-acts">${cfg.level?`<span class="lvl">${cfg.level}</span>`:''}</span></div></header>
      <div id="vm-stage">
        <div id="vm-stage-head"><span id="vm-progress"></span><div id="vm-caption"></div></div>
        <div id="vm-hint"${cfg.hint?'':' hidden'}>${cfg.hint||''}</div>
        <svg id="vm-svg" viewBox="0 0 1000 540" aria-label="${cfg.title}"></svg>
        <div id="vm-formula"${cfg.formula?'':' hidden'}>${cfg.formula||''}</div>
        ${cfg.controls?`<div id="vm-custom-controls" hidden>${cfg.controls}</div>`:''}
        <aside id="vm-explain" aria-hidden="true" inert><button id="vm-explain-close" type="button" aria-label="Fermer l’explication" title="Fermer (Échap)">×</button><h2>${cfg.title}</h2><div id="vm-explain-body"></div></aside>
      </div>
      <nav class="vm" aria-label="Commandes de l’animation">
        <div class="vm-transport">
          <button type="button" id="vm-prev" title="Précédent (←)"><span aria-hidden="true">‹</span> Précédent</button>
          <button type="button" id="vm-play" title="Lecture / pause (espace)">❚❚</button>
          <button type="button" id="vm-next" title="Suivant (→)">Suivant <span aria-hidden="true">›</span></button>
        </div>
        <div id="vm-dots" role="group" aria-label="Accès direct aux étapes"></div>
        <div class="vm-resources">
          <button type="button" id="vm-reset" aria-label="Recommencer" title="Recommencer">↺</button>
          <button type="button" id="vm-info" aria-label="En savoir plus" aria-controls="vm-explain" aria-expanded="false" title="En savoir plus (i)" hidden>i</button>
          <a id="vm-deep" href="../deep/${location.pathname.split('/').pop()}" aria-label="Pour aller plus loin">Pour aller plus loin →</a>
        </div>
      </nav>`);
    const svg=document.getElementById('vm-svg');
    const $=id=>document.getElementById(id);
    const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
    const col={bg:css('--bg'),panel:css('--panel'),ink:css('--ink'),muted:css('--muted'),line:css('--line'),
      c1:css('--c1'),c2:css('--c2'),c3:css('--c3'),c4:css('--c4'),acc:css('--accent'),good:css('--good')};

    // ---------- état ----------
    const BASE={...cfg.base};
    const STEPS=cfg.steps;
    const SNAP=[]; STEPS.reduce((acc,s)=>{const n={...acc,...(s.state||{})}; SNAP.push(n); return n;}, BASE);
    const state={...BASE};
    const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
    let tweens={}, step=-1, playing=!reducedMotion.matches, timer=null, capT=null;
    const t0=performance.now();
    const Q0=new URLSearchParams(location.search);
    const SNAPMODE=Q0.has('snap'); // capture : saute directement à l'état final de l'étape
    if(SNAPMODE) document.documentElement.classList.add('snap');
    if(Q0.has('thumb')) document.documentElement.classList.add('thumb'); // vignettes de galerie : figure seule
    const dots=[];
    const paintPlay=()=>{
      const button=$('vm-play');
      button.textContent=playing?'❚❚':'▶';
      button.setAttribute('aria-label',playing?'Mettre en pause':step===STEPS.length-1?'Relancer la lecture':'Lancer la lecture');
    };
    const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

    function tweenTo(target,dur){
      const now=performance.now();
      for(const k in target){ delete tweens[k]; if(state[k]!==target[k]) tweens[k]={from:state[k],to:target[k],start:now,dur}; }
    }
    function upd(now){
      for(const k in tweens){ const tw=tweens[k], p=Math.min(1,(now-tw.start)/tw.dur);
        state[k]=tw.from+(tw.to-tw.from)*ease(p); if(p>=1) delete tweens[k]; }
    }
    function goto(i){
      i=window.LUMEN.etape(i,STEPS.length);
      if(i===step) return;
      step=i;
      if(SNAPMODE||reducedMotion.matches||(cfg.notebook && Q0.has('step') && !dots.some(d=>d.hasAttribute('aria-current')))){Object.assign(state,SNAP[i]);tweens={};} else tweenTo(SNAP[i], STEPS[i].tween||1100);
      const cap=$('vm-caption'); clearTimeout(capT);
      const showCaption=()=>{cap.textContent=STEPS[i].caption||''; cap.style.opacity=1;};
      if(SNAPMODE||reducedMotion.matches||!cap.textContent) showCaption();
      else { cap.style.opacity=0; capT=setTimeout(showCaption,220); }
      $('vm-progress').textContent=`Étape ${i+1} sur ${STEPS.length}`;
      $('vm-prev').setAttribute('aria-disabled',String(i===0));
      $('vm-next').setAttribute('aria-disabled',String(i===STEPS.length-1));
      dots.forEach((d,j)=>{if(j===i)d.setAttribute('aria-current','step');else d.removeAttribute('aria-current');});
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
      playing=autoplay; goto(0);
    }
    const goManual=i=>{setPlaying(false);goto(i);};
    STEPS.forEach((phase,i)=>{
      const d=document.createElement('button'); d.type='button';
      const label=`Étape ${i+1}${phase.caption?' : '+phase.caption:''}`;
      d.setAttribute('aria-label',label); d.title=label;
      d.onclick=()=>goManual(i); dots.push(d); $('vm-dots').appendChild(d);
    });
    $('vm-prev').onclick=()=>{if(step>0)goManual(step-1);};
    $('vm-next').onclick=()=>{if(step<STEPS.length-1)goManual(step+1);};
    $('vm-play').onclick=()=>setPlaying(!playing);
    $('vm-reset').onclick=()=>reset(!reducedMotion.matches);
    const ownKeys=e=>window.LUMEN.toucheLibre(e);
    addEventListener('keydown',e=>{
      if(ownKeys(e)||$('vm-explain').classList.contains('open'))return;
      if(e.key==='ArrowRight'){e.preventDefault();goManual(step+1);}
      if(e.key==='ArrowLeft'){e.preventDefault();goManual(step-1);}
      if(e.key===' '){e.preventDefault();if(!e.repeat)setPlaying(!playing);}
    });

    // ---------- helpers SVG ----------
    let root=svg; // devient <g id="vm-scene"> après setup (vue double sur téléphone)
    function el(parent,tag,attrs={}){const e=document.createElementNS(NS,tag);for(const a in attrs)e.setAttribute(a,attrs[a]);(parent||root).appendChild(e);return e;}
    /* .nss = vector-effect:non-scaling-stroke : le navigateur mesure alors les tirets en pixels écran.
       On convertit les longueurs données en unités SVG, sinon un trait « entièrement tracé » reste coupé dès que le zoom dépasse 1. */
    const DASH={'stroke-dasharray':1,'stroke-dashoffset':1};
    function set(e,attrs){
      let k=0;
      for(const a in attrs){
        let v=attrs[a];
        if(DASH[a]&&v!=='none'&&e.classList&&e.classList.contains('nss')&&!e.hasAttribute('pathLength')){
          if(!k){const m=e.getScreenCTM&&e.getScreenCTM();k=m?Math.hypot(m.a,m.b)||1:1;}
          v=String(v).split(/[\s,]+/).filter(Boolean).map(x=>(parseFloat(x)*k).toFixed(2)).join(' ');
        }
        e.setAttribute(a,v);
      }
      return e;}
    const layers={};
    function layer(name){ if(!layers[name]) layers[name]=el(root,'g',{id:'L-'+name}); return layers[name]; }
    const lerp=(a,b,t)=>(typeof a==='number')?a+(b-a)*t:{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
    const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
    const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
    const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
    const line=(e,a,b)=>set(e,{x1:a.x,y1:a.y,x2:b.x,y2:b.y});
    // poignées (glissement, clavier, accessibilité, vue double) : bibliothèque commune lib/commun.js
    const P=window.LUMEN.poignees(svg,{pause:()=>setPlaying(false)});
    const drag=P.drag, refreshHandles=P.rafraichir;

    const ctx={svg,W:1000,H:540,NS,col,el,set,layer,line,lerp,dist,clamp,ease,smooth,drag,state,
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
      const apply=()=>{ const m=(cfg.notebook||mq.matches)&&!Q0.has('thumb');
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
        if(cfg.notebook){
          svg2.style.visibility=y1>y0?'visible':'hidden';
          svg2.style.height=y1>y0?'auto':'0px';
          svg2.style.width=Math.min(345, (1000-SPLIT)*345/Math.max(1,y1-y0+24))+'px';
        }
        if(y1>y0){ y0=Math.max(0,y0-12); y1=Math.min(540,y1+12); svg2.setAttribute('viewBox',`${SPLIT} ${y0} ${1000-SPLIT} ${y1-y0}`); } };
      let fitT; addEventListener('vm-step',e=>{ clearTimeout(fitT); fitT=setTimeout(fit,e.detail+60); });
      apply(); mq.addEventListener('change',()=>{ apply(); fit(); }); requestAnimationFrame(()=>requestAnimationFrame(fit));
    }
    if(Q0.has('bbox')) setTimeout(()=>{ // vérification : où s'arrête la figure, où commence le panneau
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
      upd(now);
      const t=(now-t0)/1000;
      try{ cfg.render&&cfg.render(ctx,state,t); }catch(err){ console.error(err); }
      if(P.handles.length) refreshHandles();
      if('formula' in state) $('vm-formula').style.opacity=state.formula;
      if('handles' in state) $('vm-hint').style.opacity=state.handles;
      requestAnimationFrame(frame);
    }
    // texte explicatif (lib/explications.js), affiché à la demande
    const slug=location.pathname.split('/').pop().replace(/\.html$/,'');
    const panel=$('vm-explain'), info=$('vm-info');
    const toggleInfo=open=>{
      if(info.hidden) return;
      const wasOpen=panel.classList.contains('open');
      open=open===undefined?!wasOpen:open;
      if(wasOpen===open) return;
      if(open)setPlaying(false);
      if(!open&&panel.contains(document.activeElement))info.focus({preventScroll:true});
      panel.classList.toggle('open',open); panel.inert=!open;
      panel.setAttribute('aria-hidden',String(!open));
      info.setAttribute('aria-expanded',String(open)); info.classList.toggle('on',open);
      if(open)$('vm-explain-close').focus();
    };
    info.onclick=()=>toggleInfo(); $('vm-explain-close').onclick=()=>toggleInfo(false);
    addEventListener('keydown',e=>{
      if(e.key==='Escape')toggleInfo(false);
      if(!ownKeys(e)&&(e.key==='i'||e.key==='I')&&!e.repeat)toggleInfo();
    });
    const showText=()=>{ const txt=cfg.explain||(window.VM_EXPLAIN||{})[slug];
      if(txt){ $('vm-explain-body').innerHTML=txt; info.hidden=false; if(Q0.has('info'))toggleInfo(true); } };
    if(cfg.explain||window.VM_EXPLAIN) showText();
    else { const sc=document.createElement('script'); sc.src=LIB+'explications.js'; sc.onload=showText; document.head.appendChild(sc); }
    // API de vérification : VM.goto(i), VM.count
    VM.goto=i=>goManual(Number(i)); VM.count=STEPS.length; VM.info=toggleInfo;
    if(Q0.has('step')){ playing=false; goto(Number(Q0.get('step'))); }
    else goto(0);
    requestAnimationFrame(frame);
  };
})();
