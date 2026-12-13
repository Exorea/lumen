function experience(cfg){
 const {low,high,inc,label,unit}=cfg.param;
 const format=x=>String(x).replace('.',',')+(unit?' '+unit:'');
 const cap=x=>Math.max(low,Math.min(high,low+inc*Math.round((x-low)/inc)));
 const num=x=>String(Math.round(x*100)/100).replace('.',',');
 const positions=[3,1,2,4],names=['Poste A','Tablette B','Imprimante C','Serveur D'];
 const status={
  eclairage:x=>['Seuil','50 lx','Relais',x<50?'fermé':'ouvert','Lampe',x<50?'allumée':'éteinte',x===40?'Trouvé ! 40 lx est le dernier cran sous le seuil.':'Si la mesure est inférieure à 50 lx, allumer.'],
  autonomie:x=>['Énergie','24 Wh','Par heure',x+' Wh','Autonomie',Math.floor(1440/x/60)+' h '+Math.floor(1440/x%60)+' min',x===8?'Objectif atteint · 8 W pendant 3 h':'24 Wh ÷ '+x+' W ≈ '+num(24/x)+' h'],
  thermostat:x=>['Consigne','20 °C','Écart',(20-x)+' °C','Chauffage',x<20?'en marche':'arrêté',x===19?'Exact · le dernier degré avant la coupure.':'Écart = consigne − mesure'],
  robot:x=>['Horizontal',2*x+' cases','Vertical',x+(x>1?' cases':' case'),'Position','('+2*x+', '+x+')',x===4?'Cible atteinte · (8, 4)':'Répéter '+x+' fois · droite × 2, haut × 1'],
  reseau:x=>['Appareil',names[x-1],'Adresse','ABCD'[x-1],'Sortie','Port '+positions[x-1],x===3?'Document reçu · l’imprimante C est sur le port 2.':'Adresse '+('ABCD'[x-1])+' → port '+positions[x-1]],
  reemploi:x=>['Jetable',30*x+' g','Gourde',(750+5*x)+' g','Écart',Math.abs(25*x-750)+' g',x===31?'Premier gain · 25 g éq. CO₂ évités':'30 × '+x+' face à 750 + 5 × '+x+' · g éq. CO₂']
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
  const draw={
   eclairage(){
    title('Du capteur à la lampe');
    const cone=wire(F,'M364 194L540 194L622 426H284Z','none',0,'#ffca4b');
    wire(F,'M40 430H621M56 462H600',k.muted,3);
    for(let i=0;i<6;i++)wire(F,'M'+(70+94*i)+' 447h52',k.line,4);
    wire(F,'M286 426V192Q286 148 330 148H438',k.muted,19);
    wire(F,'M286 420V192Q286 148 330 148H438',k.panel,7);
    box(F,250,404,72,23,k.muted,k.ink,4);
    const bulb=box(F,369,173,165,25,k.panel,k.muted,12);
    wire(F,'M346 174Q369 134 408 134H483Q516 134 557 174Z',k.ink,3,k.c4);
    for(let i=0;i<6;i++)box(F,380+i*25,178,16,12,k.panel,k.muted,3);
    box(F,256,108,60,35,k.panel,k.muted);
    const sensor=dot(F,286,115,12,k.c3);
    wire(F,'M263 124H142V146',k.c4,3);
    labelAt(138,109,'Capteur');
    const lux=text(F,138,178,'',k.c4,25);
    box(F,47,215,181,125);text(F,137,246,'Carte',k.ink,19);
    for(let i=0;i<7;i++)wire(F,'M'+(96+14*i)+' 259v58',k.c4,4);
    box(F,85,269,105,38,k.bg,k.c4,3);text(F,137,295,'< 50 lx ?',k.ink,18);
    wire(F,'M137 188V215M136 340V378H260',k.c4);
    box(F,251,330,70,69,k.panel,k.muted,4);
    dot(F,268,377,5,k.c1);dot(F,304,377,5,k.c1);
    const contact=wire(F,'M268 377L304 354',k.c1,5);
    text(F,395,384,'Relais',k.muted);
    const output=text(F,452,280,'',k.ink,24);
    return x=>{const on=x<50;set(cone,{opacity:on?.32:0});set(bulb,{fill:on?'#ffc547':k.line});set(contact,{d:'M268 377L304 '+(on?377:354)});set(sensor,{fill:x>90?k.c3:k.c4});lux.textContent=format(x);output.textContent=on?'Allumée':'Éteinte'};
   },
   autonomie(){
    title('Réserve et durée d’éclairage');
    box(F,86,120,459,139,k.panel,k.ink,19);box(F,545,156,24,66,k.muted,k.ink,4);
    for(let i=0;i<12;i++)box(F,101+i*36,135,30,109,k.c2,k.panel,5);
    text(F,320,101,'24 Wh disponibles',k.c2,22);
    labelAt(323,300,'Autonomie à pleine charge');
    box(F,72,344,516,34,k.panel,k.line,6);
    const bar=box(F,72,344,516,34,k.c1,k.c1,6);
    for(let i=0;i<=12;i++){
     wire(F,'M'+(72+43*i)+' 382v10',k.muted,2);
     if(i%2===0)labelAt(72+43*i,419,i+' h');
    }
    const point=dot(F,72,361,10,k.ink);
    const power=text(F,330,484,'',k.c1,24);
    return x=>{const w=516*2/x;set(bar,{width:w});set(point,{cx:72+w});power.textContent=x+' W en continu'};
   },
   thermostat(){
    title('Boucle de régulation');
    const room=wire(F,'M82 201L329 85L578 201V432H82Z',k.muted,5,k.panel);
    wire(F,'M56 206L329 75L604 206',k.ink,10);
    box(F,120,228,124,159,k.bg,k.c4,6);
    wire(F,'M182 229V387M120 307H244',k.c4,4);
    wire(F,'M133 276l26 -26m-26 41l39 -39',k.line,4);
    const sensor=box(F,274,200,119,63,k.bg,k.muted);
    const value=text(F,333,240,'',k.ink,25);
    labelAt(332,181,'Sonde');
    wire(F,'M334 264V357H409',k.c4,3);
    const heat=grp(F);
    for(let j=0;j<4;j++)wire(heat,'M'+(426+j*33)+' 298q17 -20 0 -41t0 -41',k.c1,4);
    box(F,404,305,147,88,k.bg,k.muted,8);
    const fins=Array.from({length:7},(_,i)=>box(F,412+i*19,297,15,104,k.panel,k.line,6));
    const msg=text(F,330,478,'',k.ink,23);
    return x=>{const on=x<20;value.textContent=format(x);set(room,{fill:melange(k.panel,on?k.c4:k.c1,.07)});set(heat,{opacity:+on});fins.forEach(e=>set(e,{fill:on?k.c1:k.line}));msg.textContent=on?'Commande · chauffer':'Commande · arrêter'};
   },
   robot(){
    title('Deux cases à droite, une vers le haut');
    const X=n=>78+n*50,Y=n=>403-n*51;
    for(let i=0;i<=10;i++){wire(F,'M'+X(i)+' 148V403',k.line,1.8);labelAt(X(i),435,i)}
    for(let i=0;i<=5;i++){wire(F,'M78 '+Y(i)+'H578',k.line,1.8);labelAt(51,Y(i)+6,i)}
    const route=wire(F,'M78 403',k.c4,6);
    const flag=grp(F,X(8),Y(4));wire(flag,'M0 0v-78',k.ink,3);wire(flag,'M2 -78h67l-15 15 15 15H2Z',k.c1,2,k.c1);
    text(F,417,115,'Cible',k.c1);
    const bot=grp(F);set(bot,{id:'robot'});set(route,{id:'trajet'});
    for(const x of [-21,13])for(const y of [-14,3])box(bot,x,y,9,13,k.muted,k.ink,3);
    box(bot,-15,-18,30,36,k.panel,k.c4,6);dot(bot,0,1,7,k.c2);wire(bot,'M-7 -11H7',k.c1,4);
    const msg=text(F,330,486,'',k.c4,22);
    return x=>{set(route,{d:'M78 403'+'h100v-51'.repeat(x)});set(bot,{transform:'translate('+X(2*x)+' '+Y(x)+')'});msg.textContent='Arrivée en ('+2*x+', '+x+')'};
   },
   reseau(){
    title('Un émetteur, quatre destinations');
    const pc=(x,y)=>{box(F,x-44,y-32,88,56,k.panel,k.muted,5);box(F,x-37,y-25,74,42,k.bg,k.c4,2);wire(F,'M'+x+' '+(y+24)+'v11m-23 0h46',k.muted,4)};
    pc(85,264);labelAt(85,338,'Départ');
    wire(F,'M129 260H223',k.c2,5);
    box(F,224,112,134,303,k.panel,k.muted,13);
    labelAt(290,95,'Commutateur');
    for(let i=0;i<6;i++)wire(F,'M244 '+(150+i*9)+'h28',k.line,4);
    box(F,239,237,42,45,k.bg,k.c2,5);text(F,260,267,'E',k.c2);
    const paths=[],led=[];
    for(let i=0;i<4;i++){
     const y=151+i*77;box(F,302,y-19,42,38,k.bg,k.line,6);text(F,323,y+7,i+1,k.muted);
     led.push(dot(F,359,y,7,k.muted));
    }
    names.forEach((name,i)=>{
     const y=115+108*i,path=wire(F,'M367 '+(151+(positions[i]-1)*77)+'H'+(392+18*i)+'V'+y+'H476',k.line,4);
     paths.push(path);
     if(!i)pc(521,y);
     if(i===1){box(F,493,y-32,56,66,k.panel,k.c4);dot(F,521,y+26,3,k.c4)}
     if(i===2){box(F,497,y-36,53,30);box(F,477,y-16,89,42,k.panel,k.muted,5);box(F,495,y+9,53,22,k.bg,k.muted,2)}
     if(i===3)for(let j=0;j<3;j++){box(F,480,y-30+j*21,82,18,k.panel,k.muted,4);dot(F,547,y-21+j*21,4,k.c2)}
     text(F,594,y+7,'ABCD'[i],k.ink,23);
    });
    const msg=text(F,330,510,'',k.c2,20);
    return x=>{paths.forEach((p,i)=>{set(p,{stroke:i===x-1?k.c2:k.line,'stroke-width':i===x-1?6:3});set(led[i],{fill:i+1===positions[x-1]?k.c2:k.muted})});msg.textContent='Vers '+names[x-1]+' · sortie '+positions[x-1]};
   },
   reemploi(){
    title('Émissions cumulées · données fictives');
    const X=n=>91+n*8,Y=v=>430-v*.18;
    for(let v=0;v<=1800;v+=300){wire(F,'M91 '+Y(v)+'H571',k.line,1.5);text(F,77,Y(v)+6,v,k.muted,17,'end')}
    for(let n=0;n<=60;n+=10)labelAt(X(n),461,n);
    labelAt(330,502,'Nombre d’utilisations');
    wire(F,'M91 106V430H571',k.muted,2);
    wire(F,'M91 430L571 106',k.c1,4);wire(F,'M91 295L571 241',k.c2,4);
    text(F,97,89,'g éq. CO₂',k.muted,17,'start');
    text(F,480,118,'Jetable',k.c1);text(F,198,251,'Gourde',k.c2);
    const guide=wire(F,'',k.muted,2);set(guide,{'stroke-dasharray':'5 5'});
    const a=dot(F,0,0,10,k.c1),b=dot(F,0,0,7,k.c2);
    return x=>{set(a,{cx:X(x),cy:Y(30*x)});set(b,{cx:X(x),cy:Y(750+5*x)});set(guide,{d:'M'+X(x)+' 105V430'})};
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
