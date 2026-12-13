function experience(cfg){
 const {low,high,inc,label,unit}=cfg.param;
 const format=x=>String(x).replace('.',',')+(unit?' '+unit:'');
 const cap=x=>Math.max(low,Math.min(high,low+inc*Math.round((x-low)/inc)));
 const num=x=>String(Math.round(x*100)/100).replace('.',',');
 const trips=[['Arles',12,20],['Sète',3,8],['Lyon',15,26],['Dax',9,11],['Pau',6,16]];
 const selected=x=>trips.filter(t=>t[2]>=x);
 const status={
  donnees:x=>['Critère','Distance','Sens','croissant','Passages',x+' sur 4',x===4?'Bravo · 3, 6, 9, 12, 15 km':'Déplace les lignes entières'],
  sql:x=>['Table','trajets','Colonne','ville','Résultats',selected(x).length,x===20?'Exact · Arles et Lyon':'duree >= '+x],
  serre:x=>['Seuil','30 %','Mesure',x+' %','Alerte',x<30?'oui':'non',x===25?'Exact · le dernier cran sous 30 %':'Humidité < 30 %'],
  position:x=>['Modèle','plan','Distances',x,'Solutions',['','une infinité','deux','une'][x],x===3?'Exact · un seul point commun':'Croise les distances']
 };
 cfg.setup=function(c){
  const k=c.col,F=c.layer('objet'),P=c.layer('panneau');
  const el=c.el,set=c.set;
  const box=(g,x,y,w,h,fill=k.panel,stroke=k.line,rx=9)=>el(g,'rect',{x,y,width:w,height:h,rx,fill,stroke,'stroke-width':2});
  const wire=(g,d,stroke=k.muted,w=3,fill='none')=>el(g,'path',{d,stroke,fill,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'});
  const dot=(g,cx,cy,r,fill=k.c2,stroke=k.bg)=>el(g,'circle',{cx,cy,r,fill,stroke,'stroke-width':2});
  const text=(g,x,y,t,fill=k.ink,size=20,anchor='middle')=>{
   const a=el(g,'text',{x,y,fill,'text-anchor':anchor,'font-size':size,'font-weight':600});a.textContent=t;return a
  };
  const grp=(g,x=0,y=0)=>el(g,'g',{transform:'translate('+x+' '+y+')'});
  const labelAt=(x,y,t)=>text(F,x,y,t,k.muted,18);
  const title=t=>text(F,330,53,t,k.ink,23);
 function table(sql){
  title(sql?'Table trajets':'Trajets depuis le dépôt');
  const g=grp(F,0,sql?0:30);
  ['Ville','Distance (km)','Durée (min)'].forEach((a,i)=>text(g,145+i*185,98,a,k.muted));
  const rows=trips.map((_,i)=>{
   const y=114+54*i;
   const bg=box(g,52,y,556,49,k.c2,k.line,7);
   return [bg,...[0,1,2].map(j=>text(g,145+j*185,y+32,'',k.ink,23))]
  });
  const a=text(F,330,430,'',k.c4,21),b=text(F,330,477,'',k.c2,21);
  return x=>{
   const t=trips.slice();
   if(!sql)for(let i=0;i<x;i++){
    let j=i;for(let h=i+1;h<t.length;h++)if(t[h][1]<t[j][1])j=h;
    [t[i],t[j]]=[t[j],t[i]]
   }
   rows.forEach(([bg,...cells],i)=>{
    set(bg,{'fill-opacity':(sql?t[i][2]>=x:i<x)?.16:0});
    cells.forEach((el,j)=>el.textContent=t[i][j])
   });
   a.textContent=sql?'SELECT ville FROM trajets WHERE duree >= '+x:'';
   b.textContent=sql?(selected(x).map(r=>r[0]).join(' · ')||'Aucune ligne'):'Distances  ·  '+t.map(r=>r[1]).join('   →   ')
  }
 }
  const draw={
   position(){
    title('Où se trouve le mobile ?');
    const map=grp(F);
    set(map,{opacity:.35});
    wire(map,'M44 340 Q160 315 171 375T392 408T616 360',k.c4,13);
    wire(map,'M95 100L116 231L248 338L256 452M44 270L250 210L422 212L616 138M406 100L422 212L565 452',k.muted,5);
    for(const [x,y] of [[145,127],[148,165],[187,163],[467,255],[506,255],[542,255],[67,385],[115,385]])box(map,x,y,29,25,k.line,k.muted,3);
    for(let i=0;i<9;i++)wire(F,'M44 '+(100+i*44)+'h572',k.line,1);
    for(let i=0;i<14;i++)wire(F,'M'+(44+i*44)+' 100v352',k.line,1);
    const layers=[[232,245,125,'A',k.c4],[432,245,125,'B',k.c1],[332,400,80,'C',k.c2]].map(([x,y,r,l,col])=>{
     const g=grp(F,x,y);set(dot(g,0,0,r,col,col),{'fill-opacity':.07,'stroke-width':3});
     wire(g,'M0 0h'+(l==='B'?-r:r),col,2).setAttribute('stroke-dasharray','6 6');
     dot(g,0,0,8,col);text(g,-19,-12,l,col,24);return g
    });
    const a=dot(F,332,170,10,k.ink),b=dot(F,332,320,10,k.ink);
    text(F,582,114,'N ↑',k.muted);
    return x=>{layers.forEach((g,i)=>set(g,{opacity:+(i<x)}));set(a,{opacity:+(x===2)});set(b,{opacity:+(x>1),fill:x===3?k.c2:k.ink})}
   },
   donnees(){return table(false)},
   sql(){return table(true)},
   serre(){
    title('Du sol au téléphone');
    wire(F,'M60 425V210L235 92L410 210V425ZM60 210H410M235 92V210M110 210V425M360 210V425',k.muted,4);
    box(F,80,345,310,80,k.c3,k.muted,5).setAttribute('fill-opacity',.25);
    for(let i=0;i<3;i++){
     const g=grp(F,139+i*74,345);wire(g,'M0 0V-88',k.c2,4);
     for(const j of [-1,1])wire(g,'M0 -42q'+(j*31)+' 0 '+(j*33)+' -36Q0 -77 0 -42',k.c2,2,k.c2);
     wire(g,'M0 0l-15 35M0 0l14 25M0 0v58',k.muted,2);
    }
    wire(F,'M340 385V253H394',k.ink,6);box(F,321,288,38,44,k.panel,k.c4);
    box(F,380,227,60,55,k.panel,k.c4);for(let i=0;i<3;i++)dot(F,396+i*14,254,5,k.c2);
    wire(F,'M440 254H491',k.c4,3).setAttribute('stroke-dasharray','5 6');
    box(F,492,147,130,243,k.panel,k.ink,18);wire(F,'M539 164h37',k.muted,4);
    text(F,557,210,'Sol',k.muted);const n=text(F,557,255,'',k.ink,29),flag=text(F,557,320,'',k.c1);
    text(F,330,466,'Sonde',k.muted);wire(F,'M340 390V440',k.muted,1.5);text(F,451,313,'Carte',k.muted);
    return x=>{n.textContent=x+' %';flag.textContent=x<30?'Alerte':'Normal';set(flag,{fill:x<30?k.c1:k.c2})}
   }
  }[cfg.slug]();
  text(P,683,106,label,k.muted,19,'start');
  const value=text(P,976,106,'',k.acc,23,'end');
  wire(P,'M702 158H958',k.line,9);
  const track=wire(P,'M702 158H958',k.acc,9);
  const knob=dot(P,702,158,17,k.acc);
  text(P,696,199,format(low),k.muted,16,'start');text(P,964,199,format(high),k.muted,16,'end');
  knob.dataset.nom=label;
  knob.lumenValeur=()=>format(cap(c.state.x));
  c.drag(knob,p=>{if(c.step()===5){c.stop('x');c.state.x=cap(low+(high-low)*(p.x-702)/256)}});
  const rows=[255,328,401].map((y,i)=>{
   wire(P,'M683 '+(y-33)+'H976',k.line,1.5);
   return [text(P,683,y+10,'',k.muted,18,'start'),text(P,976,y+10,'',i===2?k.c2:k.ink,20,'end')];
  });
  this.update=(x,active)=>{
   const at=702+256*(x-low)/(high-low);
   set(knob,{cx:at,fill:active?k.acc:k.muted});knob.style.pointerEvents=active?'auto':'none';
   set(track,{d:'M702 158H'+at});value.textContent=format(x);
   draw(x);
   const v=status[cfg.slug](x);
   rows.flat().forEach((e,i)=>e.textContent=v[i]);
   c.formula.querySelector('#bilan').textContent=active?v[6]:cfg.identity;
  };
 };
 cfg.render=function(c,s){
  const x=cap(s.x),key=x+'-'+c.step();
  if(this.key!==key){this.key=key;this.update(x,c.step()===5)}
 };
 carnet(cfg);
}
