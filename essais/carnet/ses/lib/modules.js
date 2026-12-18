function experience(cfg){
 const {low,high,inc,label,unit}=cfg.param;
 const format=x=>String(x).replace('.',',')+(unit?' '+unit:'');
 const cap=x=>Math.max(low,Math.min(high,low+inc*Math.round((x-low)/inc)));
 const id=cfg.slug,fmt=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:1}),sign=n=>(n>0?'+':'')+fmt(n);
 const nodes=[[76,277,'Lina',0],[151,146,'Tom',1],[222,257,'Inès',1],[148,388,'Mia',1],[384,257,'Sami',2],[466,146,'Jade',3],[468,387,'Enzo',3],[580,252,'Noé',4]];
 const status={
  marche:x=>['Offre',10*x,'Demande',100-10*x,'Écart absolu',Math.abs(20*x-100)],
  valeur:x=>['Production','1 000 €','Achats',x+' €','Valeur ajoutée',1000-x+' €'],
  lecture:x=>['Groupe A',x*5+' %','Groupe B','40 %','Écart A − B',sign(x*5-40)+' pts'],
  scrutin:x=>['Voix B',100-x+' %','B · proportionnel',(10-x/10)+(x===90?' siège':' sièges'),'B · majoritaire',x===50?'égalité':x>50?'0 siège':'10 sièges'],
  inflation:x=>['Revenu','2 100 €','Panier',100+x+' €','Revenu réel',fmt(210000/(100+x))+' €'],
  financement:x=>['Projet','60 k€','Solde',sign(x-60)+' k€',x<60?'Besoin':x>60?'Capacité':'Équilibre',Math.abs(x-60)+' k€'],
  liens:x=>['Personnes',8,'Informées',nodes.filter(n=>n[3]<=x).length,'Noé',x>=4?'informé':'en attente'],
  participation:x=>['Abstention',100-x+' %','Blancs ou nuls',5,'Exprimés',x-5],
  chomage:x=>['Actifs',100,'Chômeurs',100-x,'Taux',100-x+' %'],
  croissance:x=>['Départ',100,'Année 5',fmt(100*(1+x/100)**5),'Cumul',sign(100*((1+x/100)**5-1))+' %'],
  inegalites:x=>['Premier groupe',5+x+' %','Dernier groupe',35-x+' %','40 % les moins aisés',25+x+' %'],
  mobilite:x=>['B vers A',20,'Même groupe',80-x,'Mobilité',20+x+' %']
 };
 const feedback=x=>{
  const yes=x===cfg.target,less=x<cfg.target;
  const results={
   marche:['50 paniers à 5 €','La demande dépasse l’offre','Il reste des paniers invendus'],
   valeur:['1 000 − 350 = 650 €','La valeur ajoutée dépasse 650 €','La valeur ajoutée est inférieure à 650 €'],
   lecture:['60 % − 40 % = 20 points','L’écart A − B reste inférieur à 20 points','L’écart dépasse 20 points'],
   scrutin:['B passe de trois sièges à zéro','B garde plus de trois sièges à la proportionnelle','B garde moins de trois sièges à la proportionnelle'],
   inflation:['2 100 ÷ 105 = 20 paniers','Le pouvoir d’achat augmente','Le pouvoir d’achat diminue'],
   financement:['60 − 45 = 15 k€ à trouver','Il manque plus de 15 k€',x>=60?'Le projet est entièrement financé':'Il manque moins de 15 k€'],
   liens:['Noé est informé au quatrième tour','Le message n’a pas encore atteint Noé','Noé a déjà reçu le message au tour précédent'],
   participation:['75 − 5 = 70 exprimés','Il manque des suffrages exprimés','Il y a plus de 70 suffrages exprimés'],
   chomage:['12 chômeurs sur 100 actifs','Le taux dépasse 12 %','Le taux est inférieur à 12 %'],
   croissance:['À 6 %, l’indice atteint 133,8','L’indice ne dépasse pas encore 130','Essaie un taux inférieur'],
   inegalites:['15 % + 20 % = 35 %','Les deux premiers groupes reçoivent moins de 35 %','Les deux premiers groupes dépassent 35 %'],
   mobilite:['30 + 20 = 50 changements','Moins de la moitié change de groupe','Plus de la moitié change de groupe']
  };
  return (yes?'Bravo · ':'')+results[id][yes?0:less?1:2]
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

 const scene=grp(F),blue=k.c4,red=k.c1,green=k.c2,gold=k.c3;
 const mix=(color,n)=>'color-mix(in srgb,'+color+' '+n+'%,var(--panel))';
 const T=(x,y,t,col=k.ink,size=20,a='middle')=>text(scene,x,y,t,col,size,a);
 const R=(x,y,w,h,fill,stroke='none',r=6)=>box(scene,x,y,w,h,fill,stroke,r);
 const L=(x,y,u,v,col=k.line,w=2)=>wire(scene,'M'+x+' '+y+'L'+u+' '+v,col,w);
 const D=(x,y,col,r=7)=>dot(scene,x,y,r,col);
 const dash=a=>set(a,{'stroke-dasharray':'8 7'});
 const annotate=(x,y,s,color=k.ink,size=19)=>{const a=T(x,y,s,color,size);set(a,{stroke:k.bg,'stroke-width':6,'paint-order':'stroke','stroke-linejoin':'round'})};
 const path=(p,col,w=4,fill='none')=>wire(scene,'M'+p.map(a=>a.join(' ')).join('L'),col,w,fill);
 const person=(u,v,col,r=1)=>{
  const g=grp(scene,u,v);set(g,{transform:'translate('+u+' '+v+') scale('+r+')'});
  dot(g,0,-9,6,col,'none');wire(g,'M-10 12V6Q-10 -1 0 -1T10 6V12Z',col,1,col)
 };
 const legend=(u,v,col,name)=>{D(u,v-6,col,8);T(u+16,v,name,k.ink,18,'start')};
 const graph=(nx,ny,a,b,xLabel,yLabel,fs=17)=>{
  const X=j=>94+j*492/nx,Y=j=>407-(j-a)*300/(b-a);
  for(let i=0;i<=ny;i++){const value=a+i*(b-a)/ny,y=Y(value);L(94,y,586,y);T(77,y+6,fmt(value),k.muted,fs,'end')}
  for(let i=0;i<=nx;i++){L(X(i),407,X(i),415,k.muted,1.5);T(X(i),438,id==='croissance'?i:i*20,k.muted,fs)}
  L(94,105,94,407,k.muted);L(94,407,586,407,k.muted);
  T(94,88,yLabel,k.muted,17,'start');T(340,474,xLabel,k.muted,18);
  return [X,Y]
 };
 const headings={marche:'Marché de paniers de fruits',valeur:'La production de la boulangerie',lecture:'Qui lit chaque semaine ?',scrutin:'Une circonscription · dix sièges',inflation:'Quantité de paniers accessibles',financement:'Le projet de l’atelier',liens:'Un message entre deux cercles',participation:'Du bureau de vote au dépouillement',chomage:'120 personnes · 100 actifs',croissance:'PIB en volume sur cinq ans',inegalites:'Répartition cumulée des revenus',mobilite:'Du groupe du parent à celui de l’enfant'};
 title(headings[id]);
 const draw=x=>{
  scene.replaceChildren();
  if(id==='marche'){
   const [X,Y]=graph(5,5,0,10,'Quantité de paniers','Prix en €');
   const p=X(x/2),q=X(5-x/2),y=Y(x);
   L(X(0),Y(0),X(5),Y(10),blue,5);L(X(0),Y(10),X(5),Y(0),red,5);
   dash(L(X(0),y,X(5),y,k.muted,2.4));
   if(p!==q)L(p,y,q,y,gold,5);
   for(const [u,col] of [[p,blue],[q,red]]){dash(L(u,y,u,Y(0),col));D(u,y,p===q?green:col,10)}
   annotate(p,y-17,10*x,p===q?green:blue);
   if(p!==q)annotate(q,y+31,100-10*x,red);
   legend(154,516,blue,'Offre');legend(271,516,red,'Demande');legend(430,516,gold,'Écart')
  }
  if(id==='valeur'){
   T(328,127,'1 000 € de pains vendus',k.ink,25);
   L(98,155,558,155,k.muted);[98,558].forEach(u=>L(u,148,u,163,k.muted));
   for(let i=0;i<20;i++){
    const u=98+i%10*46,v=189+Math.floor(i/10)*69,col=i<x/50?gold:green;
    R(u,v,40,59,mix(col,14),col,8);
    const g=grp(scene,u+20,v+30);set(g,{transform:'translate('+(u+20)+' '+(v+30)+') rotate(28)'});
    box(g,-9,-23,18,46,col,'none',9);
    for(let j=-10;j<=10;j+=10)wire(g,'M-5 '+(j+4)+'l10 -7',k.panel,2)
   }
   legend(105,370,gold,'Achats');legend(362,370,green,'Valeur ajoutée');
   T(161,414,x+' €',gold,28);T(438,414,1000-x+' €',green,28);T(330,485,'Un symbole représente 50 € de production',k.muted,18)
  }
  if(id==='lecture'){
   for(const [j,n] of [x,8].entries()){
    const u=45+j*295,col=j?green:blue;
    R(u,104,275,321,mix(col,5),k.line,14);T(u+137,150,'Groupe '+(j?'B':'A'),col,24);
    T(u+137,183,j?'Proches lisant rarement':'Proches lisant souvent',k.muted,17);
    for(let i=0;i<20;i++)person(u+44+i%5*46,226+Math.floor(i/5)*42,i<n?col:mix(k.muted,31),1.15);
    T(u+137,399,n+' sur 20  ·  '+5*n+' %',col,21)
   }
   T(330,481,'En couleur · lecture hebdomadaire',k.muted,18)
  }
  if(id==='scrutin'){
   R(80,104,5*x,26,blue,'none',3);R(80+5*x,104,500-5*x,26,red,'none',3);
   T(80,91,'A · '+x+' %',blue,19,'start');T(580,91,'B · '+(100-x)+' %',red,19,'end');
   for(let j=0;j<2;j++){
    const u=179+302*j,n=j?(x===50?null:x>50?10:0):x/10;
    T(u,202,j?'Majoritaire':'Proportionnelle',k.ink,22);
    let count=0;
    for(const [m,r] of [[6,122],[4,72]])for(let i=0;i<m;i++){
     const a=Math.PI*(.06+i*.88/(m-1));const col=n===null?k.line:count<n?blue:red;count++;
     const g=grp(scene,u-r*Math.cos(a),380-r*Math.sin(a));set(g,{transform:'translate('+(u-r*Math.cos(a))+' '+(380-r*Math.sin(a))+') rotate('+(a*180/Math.PI-90)+')'});
     box(g,-16,-15,32,28,col,k.panel,6);wire(g,'M-10 4H10',k.panel,2)
    }
    T(u,429,n===null?'Égalité':('A · '+n+'      B · '+(10-n)),k.ink,21)
   }
   legend(184,492,blue,'Liste A');legend(372,492,red,'Liste B')
  }
  if(id==='inflation'){
   for(const [i,n] of [20,2100/(100+x)].entries()){
    const v=124+174*i,col=i?green:blue;
    T(66,v,(i?'Après':'Avant')+' · '+(i?'2 100':'2 000')+' €',col,22,'start');T(587,v,fmt(n)+' paniers',col,22,'end');
    for(let j=0;j<21;j++){
     const u=71+j%11*48,w=v+44+Math.floor(j/11)*48;
     const f=Math.max(0,Math.min(1,n-j));if(!f)continue;
     wire(scene,'M'+(u+6)+' '+(w-4)+'q10 -27 20 0',col,3);
     R(u,w-5,33,23,mix(col,10),col,4);
     R(u,w-5,33*f,23,col,'none',3);
     for(let l=0;l<3;l++)L(u+8+l*8,w+1,u+8+l*8,w+11,k.panel,1.5)
    }
   }
   T(330,484,'Prix du panier · 100 € puis '+(100+x)+' €',k.ink,20)
  }
  if(id==='financement'){
   const X=n=>81+n*5;
   T(81,133,'Investissement',k.ink,21,'start');R(81,153,300,53,blue);T(403,187,'60 k€',blue,21,'start');
   T(81,267,'Épargne',k.ink,21,'start');R(81,285,x*5,53,green);T(81,368,x+' k€',green,21,'start');
   dash(L(X(60),110,X(60),397,k.muted));dash(L(X(x),340,X(x),397,k.muted));
   const col=x<60?red:green;
   if(x!==60){L(X(60),391,X(x),391,col,4);for(const n of [60,x])L(X(n),383,X(n),399,col,4)}
   T(330,459,x===60?'Équilibre':(x<60?'Besoin de financement':'Capacité de financement')+' · '+Math.abs(x-60)+' k€',col,22)
  }
  if(id==='liens'){
   for(const [i,j] of [[0,1],[0,2],[0,3],[1,2],[3,2],[2,4],[4,5],[4,6],[5,7],[6,7],[5,6]]){
    const a=nodes[i],b=nodes[j],bridge=i===2&&j===4;
    const edge=L(a[0],a[1],b[0],b[1],bridge?gold:Math.max(a[3],b[3])<=x?green:k.line,bridge?5:3);
    if(bridge)dash(edge)
   }
   annotate(303,234,'Pont',gold);
   nodes.forEach(([u,v,name,t])=>{
    const col=x>=t?green:k.muted;
    D(u,v,mix(col,18),30);person(u,v,col,1.3);annotate(u,v+53,name,col)
   });
   legend(121,500,green,'Message reçu');legend(376,500,k.muted,'En attente')
  }
  if(id==='participation'){
   const left=65;
   T(330,121,'100 inscrits',k.ink,24);
   for(let i=0;i<100;i++)R(left+i%20*26,154+Math.floor(i/20)*35,21,28,i<x-5?blue:i<x?gold:red,'none',3);
   [[blue,'Suffrages exprimés',x-5],[gold,'Bulletins blancs ou nuls',5],[red,'Abstentions',100-x]].forEach(([c,n,v],i)=>{
    legend(131,384+i*48,c,n);T(520,384+i*48,v,c,23,'end')
   })
  }
  if(id==='chomage'){
   R(40,100,463,308,mix(blue,5),k.muted,14);T(271,138,'Population active',k.ink,22);
   R(517,100,109,308,mix(k.muted,6),k.line,14);T(571,138,'Inactifs',k.muted,18);
   for(let i=0;i<120;i++){
    const active=i<100,n=active?i:i-100,m=active?10:2;
    person((active?75:548)+n%m*44,166+Math.floor(n/m)*24,active?(i<x?blue:red):k.muted,.73)
   }
   legend(57,470,blue,x+' en emploi');legend(247,470,red,100-x+' au chômage');legend(465,470,k.muted,'20 inactifs')
  }
  if(id==='croissance'){
   const [X,Y]=graph(5,7,100,170,'Années écoulées','Indice');
   const points=Array.from({length:6},(_,i)=>[X(i),Y(100*(1+x/100)**i)]);
   dash(L(X(0),Y(100),X(5),Y(100+5*x),gold,4));path(points,blue,4);
   points.forEach(([u,v])=>D(u,v,blue,6));annotate(X(5),points[5][1]-17,fmt(100*(1+x/100)**5),blue);
   legend(105,518,blue,'Taux constant');legend(335,518,gold,'Montant constant')
  }
  if(id==='inegalites'){
   const [X,Y]=graph(5,5,0,100,'Ménages cumulés en %','Revenu cumulé en %',22);
   const p=[0,5+x,25+x,45+x,65+x,100].map((n,i)=>[X(i),Y(n)]);
   path(p,'none',0,mix(blue,13));dash(L(X(0),Y(0),X(5),Y(100),gold,3));path(p,blue,4);
   dash(L(X(2),Y(0),X(2),p[2][1],green));p.forEach(([u,v],i)=>D(u,v,i===2?green:blue,i===2?9:6));
   annotate(X(2)+50,p[2][1]+27,25+x+' %',green);legend(145,516,blue,'Courbe de Lorenz');legend(396,516,gold,'Égalité')
  }
  if(id==='mobilite'){
   T(395,109,'Groupe de l’enfant',k.ink,23);
   for(let i=0;i<2;i++){
    T(297+i*198,153,i?'B':'A');T(168,230+i*120,'Parent '+(i?'B':'A'),k.ink,20,'end')
   }
   [50-x,x,20,30].forEach((v,i)=>{
    const u=201+i%2*198,y=171+Math.floor(i/2)*120,col=i===0||i===3?blue:green;
    R(u,y,190,112,mix(col,7+v*.54),col,9);T(u+95,y+59,v,k.ink,32);
    R(u+20,y+79,150,9,k.panel);R(u+20,y+79,150*v/50,9,col)
   });
   legend(106,473,blue,'Même groupe');legend(348,473,green,'Changement');T(330,517,'Effectifs · 50 personnes par ligne',k.muted,17)
  }
 };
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
   c.formula.querySelector('#bilan').textContent=active?feedback(x):cfg.identity;
  };
 };
 cfg.render=function(c,s){
  const x=cap(s.x),key=x+'-'+c.step();
  if(this.key!==key){this.key=key;this.update(x,c.step()===5)}
 };
 carnet(cfg);
}
