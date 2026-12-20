/* Lumen Échecs avancés — parties vérifiées (à charger APRÈS ../lib/vm.js, ../lib/echiquier.js et ../lib/positions.js).
 *
 * echiquier.js (copie de la série Échecs débutants) fournit les règles (CH) et le dessin (ECH.plateau, B.piece, B.hl,
 * B.points, B.fleche, B.pt, B.case). Ce fichier ajoute les suites de coups de la série.
 *
 * RÈGLE : aucune position ni aucun coup n'est écrit à la main dans une page. Tout vient de window.CH_DATA
 * (lib/positions.js), généré et vérifié avec python-chess et Stockfish.
 *
 * JEU.data(slug)          → { A:{start,fens,moves,text}, B:… }  les lignes de la notion
 *    ligne.fens[k]         FEN après k demi-coups (fens[0] = départ) ; CH.pos(ligne.fens[k]) → position CH
 *    ligne.moves[k]        { from:'e2', to:'e4', fr:'e4', cap?:'d5', rook?:['h1','f1'], promo?:'q', check?:1, mate?:1 }
 *    ligne.text            toute la suite en notation française « 1.e4 e5 2.Cf3 … »
 * JEU.texte(ligne, k)     → la suite jusqu'au demi-coup k, en notation française
 * JEU.coup(ligne, k)      → le k-ième demi-coup (1 = premier) avec son numéro : « 3.Fc4 » ou « 3…Fc5 »
 * JEU.trait(ligne, k)     → 'w' ou 'b' : camp qui a le trait après k demi-coups
 *
 * const J = JEU.pieces(B, 'pieces')   B = ECH.plateau(...) ; crée les pièces nécessaires dans le calque donné
 * J.pos(fen)               affiche une position fixe
 * J.play(ligne, p)         p réel entre 0 et ligne.moves.length : position après floor(p) demi-coups, le coup
 *                          suivant glisse selon la partie décimale (prise qui s'efface, roque, promotion).
 *                          Fonction pure de p : avancer, reculer ou sauter donne toujours la bonne position.
 * J.fleches(calque, n)     → [n flèches] B.fleche réutilisables ; JEU.dernier(ligne, p) → {from,to} du dernier coup joué
 *
 * JEU.scrub(ctx, calque, {x, y, w, n, color}, fn) → {set(v), v}
 *    curseur de relecture : poignée sur un rail (longueur w), valeur entière 0..n, fn(v) à chaque glissement.
 */
(function(){
  const JEU = window.JEU = {};
  JEU.data = slug => { const d = (window.CH_DATA || {})[slug]; if(!d) throw new Error('CH_DATA : notion inconnue ' + slug); return d; };
  const info = fen => { const p = fen.split(' '); return {turn: p[1] || 'w', full: +(p[5] || 1)}; };
  JEU.trait = (L, k) => info(L.fens[Math.max(0, Math.min(L.fens.length-1, k))]).turn;
  JEU.coup = (L, k) => { const m = L.moves[k-1]; if(!m) return ''; const s = info(L.start), off = s.turn === 'w' ? 0 : 1,
    ply = k-1+off, num = s.full + Math.floor(ply/2); return ply % 2 === 0 ? `${num}.${m.fr}` : `${num}…${m.fr}`; };
  JEU.texte = (L, k) => { const s = info(L.start), off = s.turn === 'w' ? 0 : 1, out = [];
    for(let i=0; i<Math.min(k, L.moves.length); i++){ const ply = i+off, num = s.full + Math.floor(ply/2);
      out.push(ply % 2 === 0 ? `${num}.${L.moves[i].fr}` : (i === 0 ? `${num}…${L.moves[i].fr}` : L.moves[i].fr)); }
    return out.join(' '); };
  JEU.dernier = (L, p) => { const i = Math.ceil(Math.max(0, Math.min(L.moves.length, p))); return i ? L.moves[i-1] : null; };

  JEU.pieces = function(B, calque){
    const pool = {}; // 'wN' → [pièces]
    const get = (x, i) => { const a = pool[x] || (pool[x] = []); while(a.length <= i){ const pc = B.piece(x, 'a1', calque); pc.set('a1', 0); a.push(pc); } return a[i]; };
    const draw = list => { const used = {};
      for(const it of list){ const k = used[it.x] || 0; used[it.x] = k+1; get(it.x, k).set(it.at, it.o ?? 1); }
      for(const x in pool) pool[x].forEach((pc, i) => { if(i >= (used[x] || 0)) pc.set('a1', 0); }); };
    const lerp = (a, b, e) => { const A = B.pt(a), C = B.pt(b); return {x: A.x + (C.x-A.x)*e, y: A.y + (C.y-A.y)*e}; };
    const J = {
      pos(fen){ const p = CH.pos(fen); draw(Object.keys(p).map(s => ({x: p[s], at: s}))); },
      play(L, p){
        const n = L.moves.length; p = Math.max(0, Math.min(n, +p || 0));
        let i = Math.floor(p); const u = p - i;
        if(i >= n || u <= 0){ J.pos(L.fens[Math.min(i, n)]); return; }
        const pos = CH.pos(L.fens[i]), mv = L.moves[i], e = u < .5 ? 2*u*u : 1 - Math.pow(-2*u + 2, 2)/2, list = [];
        for(const s in pos){
          if(s === mv.from){ let x = pos[s]; if(mv.promo && u > .5) x = x[0] + mv.promo.toUpperCase(); list.push({x, at: lerp(mv.from, mv.to, e)}); continue; }
          if(mv.rook && s === mv.rook[0]){ list.push({x: pos[s], at: lerp(mv.rook[0], mv.rook[1], e)}); continue; }
          if(mv.cap && s === mv.cap){ list.push({x: pos[s], at: s, o: 1 - e}); continue; }
          list.push({x: pos[s], at: s});
        }
        draw(list);
      },
      fleches(calque2, n, couleur){ const out = []; for(let k=0; k<n; k++) out.push(B.fleche(calque2, couleur)); return out; }
    };
    return J;
  };

  JEU.scrub = function(ctx, calque, o, fn){
    const L = ctx.layer(calque), x = o.x, y = o.y, w = o.w, n = Math.max(1, o.n), col = o.color || ctx.col.acc;
    ctx.el(L, 'line', {x1: x, y1: y, x2: x + w, y2: y, stroke: ctx.col.line, 'stroke-width': 6, 'stroke-linecap': 'round'});
    for(let k=0; k<=n; k++) ctx.el(L, 'circle', {cx: x + w*k/n, cy: y, r: 4, fill: ctx.col.muted});
    const fill = ctx.el(L, 'line', {x1: x, y1: y, x2: x, y2: y, stroke: col, 'stroke-width': 6, 'stroke-linecap': 'round'});
    const h = ctx.el(L, 'circle', {cx: x, cy: y, r: 16, fill: col, stroke: ctx.col.ink, 'stroke-width': 3}); h.dataset.nom = o.nom || 'Rejouer les coups'; h.dataset.valeur = o.valeur ? o.valeur(0) : 'coup 0 sur ' + n;
    const api = { v: 0, set(v){ v = Math.max(0, Math.min(n, v)); api.v = v; ctx.set(h, {cx: x + w*v/n}); ctx.set(fill, {x2: x + w*v/n}); h.dataset.valeur = o.valeur ? o.valeur(v) : (v === 0 ? 'position de départ' : 'coup ' + v + ' sur ' + n); } };
    const go = v => { api.set(v); fn(api.v); };
    h.addEventListener('keydown', e => {
      if(e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      const v = ({Home:0, End:n, ArrowLeft:api.v-1, ArrowDown:api.v-1, ArrowRight:api.v+1, ArrowUp:api.v+1})[e.key];
      if(!Number.isFinite(v)) return;
      e.preventDefault(); e.stopPropagation();
      go(v);
    });
    ctx.drag(h, p => go(Math.round(Math.max(0, Math.min(1, (p.x - x)/w))*n)));
    return api;
  };
})();
