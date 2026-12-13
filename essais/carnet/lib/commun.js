/* Lumen — bibliothèque commune aux moteurs d'animation des six séries (<série>/lib/vm.js).
 *
 * Chargée par chaque vm.js (document.write synchrone si la page ne l'a pas déjà incluse) :
 * script classique, sans module ES, pour fonctionner aussi en file://.
 *
 * Contenu (première étape de la mise en commun, audit GPT §5.2) :
 *   LUMEN.etape(v, n)        normalisation de ?step : entier dans [0, n-1], 0 si invalide
 *   LUMEN.toucheLibre(e)     vrai si une touche globale (←, →, espace, i) doit être laissée à l'élément focalisé
 *   LUMEN.poignees(svg, o)   poignées : glissement souris/tactile tolérant, alternative clavier, accessibilité
 */
(function(){
  const L = window.LUMEN = window.LUMEN || {};
  L.version = 1;

  L.etape = (v, n) => {
    const x = Number(v);
    return Number.isFinite(x) ? Math.max(0, Math.min(n - 1, Math.trunc(x))) : 0;
  };

  L.toucheLibre = e => e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey ||
    !!(e.target && e.target.closest && e.target.closest('input,button,select,textarea,a,[contenteditable],[role="slider"],[role="button"]'));

  /* Poignées.
   * svg   : SVG principal (repère des coordonnées transmises aux pages)
   * o     : { pause(), libelle(n) → aria-label, W, H }
   * Renvoie { drag(elem, onMove, onStart?, onEnd?), rafraichir(), ecouter(autreSvg), enCours() }.
   *
   * Clavier, sur une poignée focalisée :
   *   flèches : 10 unités SVG (Maj : 1), en cumulant les pressions tant que la page « absorbe » le pas
   *             (curseur à crans) ; Début / Fin : coins (0,0) et (W,H) ; Entrée / Espace : active la poignée
   *             comme un clic sur place : onStart puis onEnd, sans déplacement (zones de clic, interrupteurs).
   *   Les rappels sont exactement ceux du glissement : onStart(point de départ), onMove(point), onEnd().
   * Une poignée masquée (opacité 0, display:none, visibility:hidden, pointer-events:none, taille nulle)
   * sort de l'ordre de tabulation ; aria-valuetext suit la position dessinée.
   */
  L.poignees = function(svg, o){
    o = o || {};
    const W = o.W || 1000, H = o.H || 540, pause = o.pause || (()=>{});
    // Nom par défaut : la consigne de la page (#vm-hint, sans l'emoji), sinon « Poignée n ».
    const consigne = () => { const el = document.getElementById('vm-hint');
      const s = el ? el.textContent.replace(/[^\p{L}\p{N}'’ ,;:.()«»-]/gu, ' ').replace(/\s+/g, ' ').trim() : '';
      return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; };
    const libelle = o.libelle || (n => { const c = consigne(); return c ? `${c} (poignée ${n})` : `Poignée ${n}`; });
    const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
    const handles = [];
    let dragging = null, view = svg;

    const vers = (v, x, y) => { const m = v.getScreenCTM(); if(!m) return null;
      const p = svg.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(m.inverse()); return {x:q.x, y:q.y}; };
    const svgPt = e => vers(view, e.clientX, e.clientY) || {x:0, y:0};
    function visible(el){
      if(!el.isConnected || getComputedStyle(el).pointerEvents === 'none') return false;
      for(let n = el; n && n !== svg && n.nodeType === 1; n = n.parentNode){
        const cs = getComputedStyle(n);
        if(cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
      }
      const r = el.getBoundingClientRect(); return !!(r.width || r.height);
    }
    function centre(h){ const r = h.elem.getBoundingClientRect(); if(!r.width && !r.height) return null;
      return vers(svg, r.left + r.width/2, r.top + r.height/2); }
    /* Accessibilité. Nom : data-nom posé par la page ou la bibliothèque de série (ex. « Cavalier blanc »),
     * sinon libelle(n). Valeur : data-valeur (ex. « case d4 », « coup 3 sur 12 »), sinon elem.lumenValeur(),
     * sinon la position en pourcentage de la figure. */
    function annoncer(h){ const el = h.elem;
      const nom = el.dataset.nom || libelle(h.n);
      if(el.getAttribute('aria-label') !== nom) el.setAttribute('aria-label', nom);
      let t = el.dataset.valeur || (typeof el.lumenValeur === 'function' ? el.lumenValeur() : '');
      if(!t){ const p = centre(h); if(!p) return;
        t = `${Math.round(clamp(p.x / W, 0, 1) * 100)} % de la largeur, ${Math.round(clamp(p.y / H, 0, 1) * 100)} % de la hauteur`; }
      if(el.getAttribute('aria-valuetext') !== t) el.setAttribute('aria-valuetext', t); }
    function rafraichir(){
      for(const h of handles){ const el = h.elem; if(!el.isConnected) continue;
        const on = visible(el), tb = on ? '0' : '-1';
        if(el.getAttribute('tabindex') !== tb) el.setAttribute('tabindex', tb);
        if(on) annoncer(h); else if(document.activeElement === el) el.blur(); }
    }
    function clavier(h, e){
      if(e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key, active = k === 'Enter' || k === ' ';
      if(!active && !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(k)) return;
      if(!visible(h.elem)) return;
      const c = centre(h); if(!c) return;
      e.preventDefault(); e.stopPropagation();
      if(active){ // Entrée / Espace : comme un clic sur place (onStart puis onEnd, sans déplacement)
        if(e.repeat) return;
        pause(); h.onStart && h.onStart(c, e); h.onEnd && h.onEnd(); annoncer(h); return; }
      // point de départ : centre dessiné, ou position cumulée si la page n'a pas encore bougé la poignée (curseur à crans)
      if(!h.kc || Math.abs(c.x - h.kc.x) > .75 || Math.abs(c.y - h.kc.y) > .75) h.kb = {x:c.x, y:c.y};
      const d = e.shiftKey ? 1 : 10;
      let q;
      if(k === 'Home') q = {x:0, y:0};
      else if(k === 'End') q = {x:W, y:H};
      else { q = {x:h.kb.x, y:h.kb.y};
        if(k === 'ArrowLeft') q.x -= d; else if(k === 'ArrowRight') q.x += d;
        else if(k === 'ArrowUp') q.y -= d; else q.y += d;
        q.x = clamp(q.x, c.x - 100, c.x + 100); q.y = clamp(q.y, c.y - 100, c.y + 100); }
      h.kb = {x:q.x, y:q.y}; h.kc = {x:c.x, y:c.y};
      pause();
      h.onStart && h.onStart(c, e); h.onMove(q, e); h.onEnd && h.onEnd();
      annoncer(h);
    }
    function drag(elem, onMove, onStart, onEnd){
      const h = {elem, onMove, onStart, onEnd, n: handles.length + 1};
      elem.classList.add('handle');
      if(!elem.hasAttribute('role')) elem.setAttribute('role', 'slider');
      if(!elem.dataset.nom && elem.getAttribute('aria-label')) elem.dataset.nom = elem.getAttribute('aria-label'); // nom posé par la page
      elem.setAttribute('tabindex', '-1'); // rafraichir() le rend focalisable quand la poignée est visible
      elem.addEventListener('keydown', e => clavier(h, e));
      handles.push(h); rafraichir();
      return elem;
    }
    // Saisie tolérante : la poignée active la plus proche du pointeur (≤ 30 px à l'écran),
    // même si un autre élément dessiné par-dessus reçoit le clic. En vue double, le point du
    // second SVG est ramené au premier (mêmes échelles).
    function attraper(v, e){
      let cx = e.clientX, cy = e.clientY;
      if(v !== svg){ const p = vers(v, cx, cy), m = svg.getScreenCTM(); if(!p || !m) return;
        const s = svg.createSVGPoint(); s.x = p.x; s.y = p.y; const q = s.matrixTransform(m); cx = q.x; cy = q.y; }
      let best = null, bd = 30;
      for(const h of handles){ const el = h.elem; if(!visible(el)) continue;
        const r = el.getBoundingClientRect();
        const inside = cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom;
        const d = inside ? -1e6/(r.width*r.height + 1) : Math.hypot(cx - (r.left + r.width/2), cy - (r.top + r.height/2)) - Math.min(r.width, r.height)/2;
        if(d < bd){ bd = d; best = h; } }
      if(!best) return;
      e.preventDefault(); pause(); view = v;
      dragging = {onMove:best.onMove, onEnd:best.onEnd};
      try{ v.setPointerCapture(e.pointerId); }catch(_){}
      best.onStart && best.onStart(svgPt(e), e);
    }
    const fin = () => { if(dragging && dragging.onEnd) dragging.onEnd(); dragging = null; };
    function ecouter(v){
      v.addEventListener('pointerdown', e => { if(!dragging) attraper(v, e); });
      v.addEventListener('pointermove', e => { if(dragging && view === v) dragging.onMove(svgPt(e), e); });
      v.addEventListener('pointerup', fin); v.addEventListener('pointercancel', fin);
    }
    ecouter(svg);
    return { drag, rafraichir, ecouter, enCours: () => !!dragging, handles };
  };
})();
