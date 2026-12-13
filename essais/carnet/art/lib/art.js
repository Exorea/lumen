/* Aides de la série Art : image encadrée, crédit, opacité, texte. */
window.ART={
  pic:(c,p,r,f)=>c.el(p,'image',{href:'../img/'+f,x:r.x,y:r.y,width:r.w,height:r.h,preserveAspectRatio:'none'}),
  text:(c,p,x,y,t,a={})=>{const e=c.el(p,'text',{x,y,'font-size':18,fill:c.col.ink,'text-anchor':'middle',...a});e.textContent=t;return e;},
  credit:(c,p,t)=>ART.text(c,p,500,522,t,{'font-size':16,fill:c.col.muted}),
  op:(e,o)=>{e.setAttribute('opacity',o);e.style.display=o<.01?'none':'';},
  pct:v=>VM.fmt(v*100,0)+' %',
  hsl:(h,s,l)=>`hsl(${h.toFixed(1)} ${s.toFixed(1)}% ${l.toFixed(1)}%)`
};
/* curseur horizontal 0→1 : get() lit, set(v) écrit ; renvoie une fonction de mise à jour */
ART.slider=(c,p,x,y,w,get,set,fill)=>{
  c.el(p,'rect',{x,y:y-6,width:w,height:12,rx:6,fill:fill||c.col.line});
  const k=c.el(p,'circle',{cy:y,r:15,fill:c.col.c3,stroke:c.col.bg,'stroke-width':3});
  c.drag(k,q=>set(c.clamp((q.x-x)/w,0,1)));
  const up=()=>k.setAttribute('cx',x+w*get()); up(); return up; };
/* couleur : sRGB 0..1, luminance relative, gris de même luminance */
ART.lin=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);
ART.enc=v=>v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055;
ART.hsl2rgb=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1));};return [f(0),f(8),f(4)];};
ART.lum=c=>.2126*ART.lin(c[0])+.7152*ART.lin(c[1])+.0722*ART.lin(c[2]);
ART.rgb=c=>'rgb('+c.map(v=>Math.round(255*Math.max(0,Math.min(1,v)))).join(',')+')';
ART.gray=c=>{const g=ART.enc(ART.lum(c));return [g,g,g];};
ART.Lstar=c=>{const Y=ART.lum(c);return Y>.008856?1.16*Math.cbrt(Y)-.16:9.033*Y;};
/* Page déclarative. pics:{clé:['fichier', (c,g,P,R)=>{…calque…}]} ; opacité = état[clé], calque = état[clé+'o'].
   Étapes : [légende, étiquette|0, état, durée]. La scène abstraite va dans le calque 'sc' (état sc). */
ART.run=function(cfg){
  const m={}, base={sc:1,fr:0,handles:0,...(cfg.formula?{formula:0}:{}),...cfg.base}; for(const k in cfg.pics||{}){base[k]??=0;base[k+'o']??=0;}
  const steps=cfg.S.map((x,i)=>({caption:x[0],...(x[1]?{tag:x[1]}:{}),state:x[2]||{},...(x[3]?{dur:x[3]}:{}),...(i===cfg.S.length-1?{hold:true}:{})}));
  atelier({title:cfg.T,level:cfg.L,base,steps,hint:cfg.hint,formula:cfg.formula,
    setup(c){
      m.sc=c.layer('sc'); m.pics={}; const defs=c.el(c.svg,'defs'); m.defs=defs;
      for(const k in cfg.pics||{}){ const [f,o]=cfg.pics[k], w=OEUVRES[f], h=Math.min(450,880/w.ar), R={w:h*w.ar,h,y:24+(450-h)/2}; R.x=500-R.w/2;
        const g=c.layer('p_'+k); ART.pic(c,g,R,f+'.jpg'); c.el(c.el(defs,'clipPath',{id:'k_'+k}),'rect',{x:R.x,y:R.y,width:R.w,height:R.h});
        const og=c.el(g,'g',{'clip-path':`url(#k_${k})`}), P=(x,y)=>({x:R.x+x*R.w,y:R.y+y*R.h}); ART.credit(c,g,w.cr); if(o) o(c,og,P,R,m); m.pics[k]={g,og,R,P}; }
      m.ctl=c.layer('ctl'); cfg.setup&&cfg.setup(c,m);
    },
    reset(){cfg.reset&&cfg.reset(m);},
    render(c,s,t){ ART.op(m.sc,s.sc); ART.op(m.ctl,s.fr); for(const k in m.pics){ART.op(m.pics[k].g,s[k]);ART.op(m.pics[k].og,s[k+'o']);} cfg.render&&cfg.render(c,s,t,m); }
  });
};
ART.ln=(c,g,a,b,col,w=4,x={})=>c.el(g,'line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:col,'stroke-width':w,'stroke-linecap':'round',...x});
ART.ring=(c,g,p,rx,ry,col)=>c.el(g,'ellipse',{cx:p.x,cy:p.y,rx,ry:ry||rx,fill:'none',stroke:col,'stroke-width':4});
ART.poly=(c,g,ps,col,w=4,x={})=>c.el(g,'path',{d:'M'+ps.map(p=>p.x+' '+p.y).join('L'),fill:'none',stroke:col,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round',...x});
ART.mk=(c,p,x,y,r=16)=>c.el(p,'circle',{cx:x,cy:y,r,fill:c.col.c3,stroke:c.col.bg,'stroke-width':3});
