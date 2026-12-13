/* Lumen Échecs — échiquier commun (à charger APRÈS vm.js : <script src="../lib/echiquier.js"></script>)
 *
 * 1) Règles : CH (logique pure, vérifiée contre python-chess par perft)
 *    Une position = objet { 'e1':'wK', 'd8':'bQ', … } (couleur w/b + pièce K Q R B N P).
 *    CH.pos('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR') → position (partie « placement » d'un FEN)
 *    CH.sq(f,r) 'e4' depuis colonne 0-7 et rangée 0-7 ; CH.fr('e4') → [4,3]
 *    CH.attaques(pos, sq)         cases attaquées (contrôlées) par la pièce posée sur sq (pion : ses 2 diagonales)
 *    CH.controle(pos, couleur)    ensemble (Set) de toutes les cases contrôlées par ce camp
 *    CH.attaquee(pos, sq, couleur) true si la case sq est attaquée par ce camp
 *    CH.echec(pos, couleur)       true si le roi de ce camp est en échec
 *    CH.cibles(pos, sq, st)       destinations légales de la pièce sur sq (roi jamais laissé en échec).
 *                                 st (optionnel) = { ep:'d6', roque:'KQkq' } : case de prise en passant, droits de roque
 *    CH.jouer(pos, de, vers, st, promo) → nouvelle position (prise, en passant, roque, promotion promo='Q' par défaut)
 *    CH.coups(pos, couleur, st)   tous les coups légaux [{de, vers}] ; CH.etat(pos, couleur, st) → 'mat' | 'pat' | 'echec' | 'normal'
 *    CH.nom(p) nom français ('wN' → 'cavalier') ; CH.valeur(p) 1, 3, 3, 5, 9 (roi : 0)
 *
 * 2) Dessin : const B = ECH.plateau(ctx, { x:40, y:40, taille:460, calque:'plateau', coords:true })
 *    B.c  côté d'une case ; B.pt('e4') → {x,y} centre de la case ; B.case(p) → 'e4' (ou null) depuis un point SVG
 *    B.rect['e4']  rectangle de la case (pour changer sa couleur si besoin)
 *    B.hl(calque, couleur) → surligneur : h.set(['e4','e5'], opacité)  (carrés colorés posés sur les cases)
 *    B.points(calque, couleur) → pastilles rondes : p.set(['e4'], opacité)  (destinations possibles)
 *    B.piece('wN', 'g1', calque) → pièce dessinée : pc.set(sqOuPoint, opacité, échelle) ; pc.g (groupe SVG)
 *    B.pieces(pos, calque) → { 'e1': pièce, … } toutes les pièces d'une position (à placer ensuite avec set)
 *    B.fleche(calque, couleur) → { set('e2','e4', opacité) } flèche d'une case à une autre
 *    ECH.dessin('wQ') → chaîne SVG de la pièce dans une boîte 100×100 (pour un panneau)
 *    Couleurs du plateau : ECH.CLAIR, ECH.FONCE.
 */
(function(){
  const F='abcdefgh';
  const CH = window.CH = {};
  CH.sq=(f,r)=>(f>=0&&f<8&&r>=0&&r<8)?F[f]+(r+1):null;
  CH.fr=s=>[F.indexOf(s[0]), +s[1]-1];
  CH.pos=fen=>{ const p={}; fen.split(' ')[0].split('/').forEach((row,i)=>{ let f=0; for(const ch of row){
      if(/\d/.test(ch)){ f+=+ch; continue; } p[CH.sq(f,7-i)]=(ch===ch.toUpperCase()?'w':'b')+ch.toUpperCase(); f++; } }); return p; };
  CH.fen=p=>{ let s=''; for(let r=7;r>=0;r--){ let e=0; for(let f=0;f<8;f++){ const x=p[CH.sq(f,r)];
      if(!x){e++;continue;} if(e){s+=e;e=0;} s+=x[0]==='w'?x[1]:x[1].toLowerCase(); } if(e) s+=e; if(r) s+='/'; } return s; };
  const ROI=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
  const CAV=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];
  const DIR={R:[[1,0],[-1,0],[0,1],[0,-1]], B:[[1,1],[1,-1],[-1,1],[-1,-1]]}; DIR.Q=DIR.R.concat(DIR.B);
  CH.attaques=(p,s)=>{ const x=p[s]; if(!x) return []; const [f,r]=CH.fr(s), t=x[1], out=[];
    if(t==='P'){ const d=x[0]==='w'?1:-1; for(const df of [-1,1]){ const q=CH.sq(f+df,r+d); if(q) out.push(q); } return out; }
    if(t==='N'||t==='K'){ for(const [a,b] of (t==='N'?CAV:ROI)){ const q=CH.sq(f+a,r+b); if(q) out.push(q); } return out; }
    for(const [a,b] of DIR[t]){ let k=1; for(;;){ const q=CH.sq(f+a*k,r+b*k); if(!q) break; out.push(q); if(p[q]) break; k++; } }
    return out; };
  CH.controle=(p,c)=>{ const S=new Set(); for(const s in p) if(p[s][0]===c) CH.attaques(p,s).forEach(q=>S.add(q)); return S; };
  CH.attaquee=(p,s,c)=>{ for(const q in p) if(p[q][0]===c && CH.attaques(p,q).includes(s)) return true; return false; };
  CH.roi=(p,c)=>{ for(const s in p) if(p[s]===c+'K') return s; return null; };
  const adv=c=>c==='w'?'b':'w';
  CH.echec=(p,c)=>{ const k=CH.roi(p,c); return !!k && CH.attaquee(p,k,adv(c)); };
  function pseudo(p,s,st){ const x=p[s]; if(!x) return []; const c=x[0], t=x[1], [f,r]=CH.fr(s); st=st||{};
    if(t==='P'){ const d=c==='w'?1:-1, out=[], q1=CH.sq(f,r+d);
      if(q1&&!p[q1]){ out.push(q1); const q2=CH.sq(f,r+2*d); if(r===(c==='w'?1:6)&&q2&&!p[q2]) out.push(q2); }
      for(const q of CH.attaques(p,s)){ if((p[q]&&p[q][0]!==c)||(q===st.ep&&+st.ep[1]===(c==='w'?6:3))) out.push(q); }
      return out; }
    const out=CH.attaques(p,s).filter(q=>!p[q]||p[q][0]!==c);
    if(t==='K'&&st.roque){ const R=c==='w'?1:8, o=adv(c);
      if(s==='e'+R && !CH.attaquee(p,s,o)){
        const can=(flag,rook,vide,passe)=>st.roque.includes(flag)&&p[rook]===c+'R'&&vide.every(q=>!p[q+R])&&passe.every(q=>!CH.attaquee(p,q+R,o));
        if(can(c==='w'?'K':'k','h'+R,['f','g'],['f','g'])) out.push('g'+R);
        if(can(c==='w'?'Q':'q','a'+R,['b','c','d'],['d','c'])) out.push('c'+R); } }
    return out; }
  CH.jouer=(p,de,vers,st,promo)=>{ const n={...p}, x=n[de]; if(!x) return n; st=st||{}; const c=x[0];
    delete n[de];
    if(x[1]==='P'&&vers===st.ep&&!p[vers]) delete n[vers[0]+de[1]];               // prise en passant
    if(x[1]==='K'&&Math.abs(CH.fr(vers)[0]-CH.fr(de)[0])===2){ const R=de[1];       // roque : la tour saute
      if(vers[0]==='g'){ n['f'+R]=n['h'+R]; delete n['h'+R]; } else { n['d'+R]=n['a'+R]; delete n['a'+R]; } }
    n[vers]=(x[1]==='P'&&(vers[1]==='8'||vers[1]==='1'))?c+(promo||'Q'):x;
    return n; };
  CH.cibles=(p,s,st)=>{ const x=p[s]; if(!x) return []; return pseudo(p,s,st).filter(q=>!CH.echec(CH.jouer(p,s,q,st),x[0])); };
  CH.coups=(p,c,st)=>{ const out=[]; for(const s in p) if(p[s][0]===c) CH.cibles(p,s,st).forEach(v=>out.push({de:s,vers:v})); return out; };
  CH.etat=(p,c,st)=>{ const n=CH.coups(p,c,st).length, e=CH.echec(p,c); return n?(e?'echec':'normal'):(e?'mat':'pat'); };
  const NOMS={K:'roi',Q:'dame',R:'tour',B:'fou',N:'cavalier',P:'pion'}, VAL={K:0,Q:9,R:5,B:3,N:3,P:1};
  CH.nom=x=>NOMS[x[x.length-1]]; CH.valeur=x=>VAL[x[x.length-1]];
  if(typeof module!=='undefined') module.exports=CH;
  if(typeof document==='undefined') return;

  // ---------------- dessin ----------------
  const ECH = window.ECH = { CLAIR:'#c7cfe0', FONCE:'#5f6d92' };
  // silhouettes dans une boîte 100×100 (socle en bas à y≈88)
  const SOCLE='M26 90 H74 V82 H26 Z';
  const FORMES={
    P:[SOCLE,'M32 82 Q34 72 42 66 Q38 60 40 54 H60 Q62 60 58 66 Q66 72 68 82 Z','M50 24 A14 14 0 1 1 49.9 24 Z'],
    R:[SOCLE,'M32 82 L36 46 H64 L68 82 Z','M30 46 V22 H39 V30 H46 V22 H54 V30 H61 V22 H70 V46 Z'],
    B:[SOCLE,'M30 82 Q40 76 40 68 Q26 56 34 40 Q42 26 50 20 Q58 26 66 40 Q74 56 60 68 Q60 76 70 82 Z','M50 7 A6 6 0 1 1 49.9 7 Z'],
    N:[SOCLE,'M32 82 Q32 70 42 62 Q48 56 46 50 L36 56 Q28 60 22 54 Q20 50 24 44 L38 26 L38 14 L46 22 Q58 20 66 32 Q76 48 72 82 Z'],
    Q:[SOCLE,'M30 82 Q36 74 34 64 L20 30 L38 52 L42 24 L50 50 L58 24 L62 52 L80 30 L66 64 Q64 74 70 82 Z','M20 22 A6 6 0 1 1 19.9 22 Z','M42 16 A6 6 0 1 1 41.9 16 Z','M58 16 A6 6 0 1 1 57.9 16 Z','M80 22 A6 6 0 1 1 79.9 22 Z'],
    K:[SOCLE,'M30 82 Q38 74 34 64 Q20 52 28 42 Q38 32 50 44 Q62 32 72 42 Q80 52 66 64 Q62 74 70 82 Z','M46 8 H54 V16 H62 V24 H54 V40 H46 V24 H38 V16 H46 Z']
  };
  const TEINTE={w:{fill:'#f6f2e8',stroke:'#1a1f30'}, b:{fill:'#1e2335',stroke:'#e9ecf5'}};
  ECH.dessin=(x,extra='')=>{ const t=TEINTE[x[0]]; let s=`<g ${extra} fill="${t.fill}" stroke="${t.stroke}" stroke-width="4" stroke-linejoin="round">`;
    FORMES[x[1]].forEach(d=>s+=`<path d="${d}"/>`); if(x[1]==='N') s+=`<circle cx="45" cy="34" r="3.5" fill="${t.stroke}" stroke="none"/>`;
    if(x[1]==='B') s+=`<path d="M56 34 L46 48" fill="none"/>`; return s+'</g>'; };

  /* Nom français d'une pièce, pour l'accessibilité : 'wN' → « Cavalier blanc ». */
  ECH.nomPiece = x => ({K:'Roi',Q:'Dame',R:'Tour',B:'Fou',N:'Cavalier',P:'Pion'}[x[1]] || 'Pièce') + (x[0]==='w' ? (x[1]==='Q'||x[1]==='R' ? ' blanche' : ' blanc') : (x[1]==='Q'||x[1]==='R' ? ' noire' : ' noir'));
  ECH.plateau=function(ctx,o){
    o=Object.assign({x:40,y:40,taille:460,calque:'plateau',coords:true},o);
    const c=o.taille/8, L=ctx.layer(o.calque), B={c,x:o.x,y:o.y,taille:o.taille,rect:{}};
    B.pt=s=>{ const [f,r]=CH.fr(s); return {x:o.x+(f+.5)*c, y:o.y+(7.5-r)*c}; };
    B.case=p=>{ const f=Math.floor((p.x-o.x)/c), r=7-Math.floor((p.y-o.y)/c); return CH.sq(f,r); };
    for(let f=0;f<8;f++) for(let r=0;r<8;r++){ const s=CH.sq(f,r);
      B.rect[s]=ctx.el(L,'rect',{x:o.x+f*c,y:o.y+(7-r)*c,width:c,height:c,fill:(f+r)%2?ECH.CLAIR:ECH.FONCE}); }
    ctx.el(L,'rect',{x:o.x,y:o.y,width:o.taille,height:o.taille,fill:'none',stroke:ctx.col.line,'stroke-width':3});
    if(o.coords){ const fs=Math.max(22,Math.round(c*.4));
      for(let i=0;i<8;i++){
        const a=ctx.el(L,'text',{x:o.x+(i+.5)*c,y:o.y+o.taille+fs+4,'text-anchor':'middle','font-size':fs,fill:ctx.col.muted}); a.textContent=F[i];
        const b=ctx.el(L,'text',{x:o.x-10,y:o.y+(7.5-i)*c+fs*.35,'text-anchor':'end','font-size':fs,fill:ctx.col.muted}); b.textContent=i+1; } }
    B.hl=(calque,couleur)=>{ const g=ctx.el(ctx.layer(calque),'g',{}), pool={};
      return {g,set(list,op=1,coul){ const on=new Set(list||[]);
        for(const s of on){ if(!pool[s]){ const q=B.pt(s); pool[s]=ctx.el(g,'rect',{x:q.x-c/2+2,y:q.y-c/2+2,width:c-4,height:c-4,rx:4}); } }
        for(const s in pool){ ctx.set(pool[s],{fill:coul||couleur,opacity:on.has(s)?op*.62:0}); } }}; };
    B.points=(calque,couleur)=>{ const g=ctx.el(ctx.layer(calque),'g',{}), pool={};
      return {g,set(list,op=1,coul){ const on=new Set(list||[]);
        for(const s of on){ if(!pool[s]){ const q=B.pt(s); pool[s]=ctx.el(g,'circle',{cx:q.x,cy:q.y,r:c*.17}); } }
        for(const s in pool){ ctx.set(pool[s],{fill:coul||couleur,opacity:on.has(s)?op:0}); } }}; };
    B.piece=(x,s,calque)=>{ const g=ctx.el(ctx.layer(calque||'pieces'),'g',{}); g.innerHTML=ECH.dessin(x);
      g.dataset.nom=ECH.nomPiece(x);
      const pc={g,type:x,set(where,op=1,k=1){ const q=typeof where==='string'?B.pt(where):where; const sc=c/100*k*1.22;
        if(typeof where==='string') g.dataset.valeur='case '+where; // annoncé par LUMEN.poignees (aria-valuetext)
        g.setAttribute('transform',`translate(${q.x-50*sc} ${q.y-49*sc}) scale(${sc})`); g.setAttribute('opacity',op); }};
      pc.set(s,1); return pc; };
    B.pieces=(pos,calque)=>{ const out={}; for(const s in pos) out[s]=B.piece(pos[s],s,calque); return out; };
    B.fleche=(calque,couleur)=>{ const a=ctx.arrow(ctx.layer(calque),couleur,Math.max(5,c*.11));
      return {g:a.g,set(de,vers,op=1){ const p=typeof de==='string'?B.pt(de):de, q=typeof vers==='string'?B.pt(vers):vers; a.set(p,q,op); }}; };
    return B; };
})();
