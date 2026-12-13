function experience(cfg){
 const {low,high,inc,label,unit}=cfg.param;
 const format=x=>String(x).replace('.',',')+(unit?' '+unit:'');
 const cap=x=>Math.max(low,Math.min(high,low+inc*Math.round((x-low)/inc)));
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
 const id=cfg.slug,ev=cfg.events,red=k.c1,teal=k.c2,ochre=k.c3,blue=k.c4;
 const tint=(a,p)=>'color-mix(in srgb,'+a+' '+p+'%,var(--panel))';
 const paper=tint(ochre,9),sand=tint(ochre,25),stone=tint(k.muted,20),sea=tint(blue,19);
 const base=grp(F),g=grp(F);
 const T=(x,y,t,col=k.ink,size=20,anchor='middle')=>text(g,x,y,t,col,size,anchor);
 const R=(x,y,w,h,fill,stroke='none',r=1)=>box(g,x,y,w,h,fill,stroke,r);
 const L=(x,y,u,v,col=k.muted,w=2)=>wire(g,'M'+x+' '+y+'L'+u+' '+v,col,w);
 const A=(d,col=k.ink,w=2,fill='none')=>wire(g,d,col,w,fill);
 const D=(x,y,col,r=6,stroke=k.panel)=>dot(g,x,y,r,col,stroke);
 const tag=(x,y,t,col=k.ink,sz=18)=>set(T(x,y,t,col,sz),{'paint-order':'stroke',stroke:k.panel,'stroke-width':5,'stroke-linejoin':'round'});
  const lyceeDates={
 athenes:['Statuts','Boulè','Ecclésia','Charges','Héliée'],atlantique:['1488','1492','1498','1500','1522'],
 versailles:['1661','1668','1682','1685','1715'],sciences:['1543','1609','1610','1633','1687'],
 napoleon:['1799','1800','mars 1804','mai 1804','1815'],suffrage:['mars 1848','déc. 1848','1850','1851','1852'],
 dreyfus:['1894','1896','1898','1899','1906'],paix:['1918','juin 1919','sept. 1919','1920','1923'],
 crise:['Bourse','Banques','Crédit','Production','Chômage'],berlin:['1945','1948–49','1961','1989','1990'],
 alternance:['1981','1986','1988','1993','1997'],euro:['1992','1995','1998','1999','2002']};
 const lyceeTitles={athenes:'La participation des citoyens',atlantique:'Des traversées européennes distinctes',versailles:'La monarchie de Louis XIV',sciences:'Les représentations du ciel',napoleon:'Le pouvoir de Bonaparte',suffrage:'Le suffrage et les institutions',dreyfus:'De la condamnation à la réhabilitation',paix:'La fin des empires européens',crise:'La propagation de la crise',berlin:'Berlin · séparation et rapprochement',alternance:'Les deux têtes de l’exécutif',euro:'Les étapes de la monnaie unique'};
 function lycee(x){
  const [stamp,subject]=ev[x-1];
  function person(u,v,col){D(u,v-8,col,7);R(u-9,v,18,14,col,'none',5)}
  function seat(u,v,w,h,top,sub,col){
   R(u-w/2,v,w,h,tint(col,10),col,12);T(u,v+h*.42,top,col,20);T(u,v+h*.74,sub,k.ink,18)
  }
  if(id==='athenes'){
   for(let j=0;j<3;j++)for(let i=0;i<11+4*j;i++){
    const a=.1+i*(Math.PI-.2)/(10+4*j),r=115+54*j;
    person(330+r*Math.cos(a),326-r*Math.sin(a),[1,3].includes(x)||j===([0,2,0,1,0][x-1])?teal:stone)
   }
   R(254,284,152,52,sand,ochre,6);T(330,317,stamp,k.ink,21);
   T(330,375,['Statuts différents','Conseil des Cinq-Cents','Vote direct','Fonctions publiques','Jurés citoyens'][x-1],k.muted)
  }
  if(id==='versailles'){
   const wings=x>=2;
   for(let j=wings?-2:0;j<=(wings?2:0);j++){
    const u=330+j*111,y=149+Math.abs(j)*22;
    R(u-55,y,110,304-y,paper,ochre);
    A('M'+(u-59)+' '+y+'l22 -42h74l22 42Z',k.muted,2,tint(blue,32));
    for(let i=0;i<3;i++){
     const a=u-40+i*32;
     R(a,y+18,17,36,sea,k.muted,7);R(a,259,17,45,sea,k.muted,5);
     L(a+8,y+18,a+8,y+54,k.muted,1)
    }
    L(u-56,y+8,u+56,y+8,ochre,3);
   }
   if(x>=3){D(330,115,sand,23,ochre);for(let i=0;i<12;i++){let a=i*Math.PI/6;L(330+14*Math.cos(a),115+14*Math.sin(a),330+21*Math.cos(a),115+21*Math.sin(a),ochre,2)}D(330,115,ochre,10)}
   L(43,305,617,305,k.muted);for(const d of [-1,1])for(let i=0;i<4;i++){const u=330+d*(72+61*i);D(u,337,teal,14);D(u,337,paper,6)}
   tag(330,379,stamp+' · '+subject,blue)
  }
  if(id==='sciences'){
   if(x===4){documentPage(198,88,264,275,'Procès · 1633');return}
   const jup=x===3;
   R(55,74,550,302,'#102038','none',15);
   for(let i=0;i<96;i++)D(74+(i*137)%517,91+(i*i*31)%257,i%4?'#557992':'#dfedff',i%4?1:1.9,'none');
   if(jup){
    D(330,222,'#e1ac79',52,'#f8d7aa');
    for(let i=-2;i<3;i++)L(330-Math.sqrt(2350-(i*16)**2),222+i*16,330+Math.sqrt(2350-(i*16)**2),222+i*16,i%2?'#a56654':'#f3d9ae',8);
    [118,209,445,550].forEach((u,j)=>D(u,222+(j-2)*9,'#f3e7d5',7,'none'));
    T(330,342,'Jupiter et ses quatre satellites','#fdf7e6',20)
   }else{
    for(let i=1;i<=3;i++){
     const rx=i*(x===2?78:45),ry=i*42;
     el(g,'ellipse',{cx:330,cy:220,rx,ry,fill:'none',stroke:'#9baec5','stroke-width':1.6});
     D(330+rx*Math.cos(i*2.7),220+ry*Math.sin(i*2.7),['','#c7b9aa','#77cbd0','#fa916b'][i],8,'none')
    }
    D(x===2?330-Math.sqrt(234**2-126**2):330,220,'#ffcb65',16,'#ffed97');
    if(x===5)for(let i=1;i<=3;i++)L(330,220,330+45*i*Math.cos(i*2.7),220+42*i*Math.sin(i*2.7),'#f8da9c',2);
    T(330,364,x===2?'Soleil au foyer de l’ellipse extérieure':x===5?'Attraction solaire':'Soleil au centre','#ebedfc',17)
   }
  }
  if(id==='napoleon'||id==='paix'){
   const names=id==='paix'?['Armistice','Versailles','Saint-Germain','Trianon','Lausanne']:['Consulat','Préfets','Code civil','Empire','Cent-Jours'];
   documentPage(81,92,233,269,names[x-1],id==='paix'?teal:ochre);
   T(467,158,stamp,red,25);L(358,183,576,183,k.line);
   const desc=id==='paix'?['Front occidental','Allemagne','Autriche','Hongrie','Turquie']:['Exécutif','Départements','Droit privé','Hérédité','Abdication'];
   T(467,225,desc[x-1],k.ink,23);
   for(let i=0;i<5;i++)D(383+i*42,286,i<x?teal:k.line,9)
  }
  if(id==='suffrage'){
   const restricted=x===3;
   for(let j=0;j<3;j++)for(let i=0;i<6;i++)person(81+38*i,133+j*66,restricted&&i>2?stone:blue);
   R(362,186,218,122,tint(teal,14),teal,9);R(352,169,238,22,teal);R(418,176,107,6,k.panel);
   R(431,107,81,69,paper,ochre);A('M431 108l40 37 40 -37',ochre);
   T(470,251,subject,k.ink,21);T(330,358,['Corps électoral élargi','Élection présidentielle','Condition de résidence','Approbation par plébiscite','Candidatures encadrées'][x-1],k.muted,21)
  }
  if(id==='dreyfus'){
   R(166,88,340,289,stone);R(157,80,340,289,paper,ochre);
   T(327,123,x===3?'L’AURORE':'AFFAIRE DREYFUS',k.ink,26);L(172,141,481,141,k.ink,3);
   T(327,183,x===3?'J’accuse…!':subject,x<3?red:teal,27);T(327,215,stamp,k.muted,18);
   for(let i=0;i<3;i++)for(let j=0;j<10;j++)L(180+i*102,239+j*11,268+i*102-(j%4===3?17:0),239+j*11,k.muted,2);
   if(x===5)D(452,322,teal,19,ochre)
  }
  if(id==='crise'){
   const p=[[108,137],[330,137],[552,137],[472,309],[191,309]];
   for(let j=0;j<4;j++)L(...p[j],...p[j+1],j<x-1?red:k.line,4);
   if(x===5){A('M192 341Q330 412 470 341',red,3);A('M448 338l24 2 -12 18',red,3)}
   p.forEach(([u,v],j)=>seat(u,v-39,166,80,ev[j][0],ev[j][1],j===x-1?red:j<x?teal:k.muted))
  }
  if(id==='berlin'){
   if(x===1){
    ['États-Unis','Royaume-Uni','France','URSS'].forEach((t,i)=>{const u=185+i%2*287,v=107+Math.floor(i/2)*126;R(u-135,v,270,115,tint(i===3?red:blue,13),i===3?red:blue,8);T(u,v+64,t,k.ink,24)});return
   }
   for(let j=0;j<2;j++)for(let i=0;i<6;i++){
    const u=50+300*j+44*i,h=48+((i*37+j*24)%87),col=x===5?teal:j?red:blue;
    R(u,300-h,38,h,tint(col,18),col,2);
    for(let r=1;r<h/22;r++)for(let z=0;z<2;z++)R(u+6+16*z,302-h+18*r,9,10,col)
   }
   if(x!==5){T(178,133,'Berlin-Ouest',blue,23);T(478,133,'Berlin-Est',red,23)}
   else T(330,133,'Berlin',teal,26);
   if(x===3||x===4)for(let j=0;j<13;j++){if(x===4&&j>3&&j<9)continue;R(316,83+22*j,28,21,stone,k.muted)}
   if(x===2)set(L(330,87,330,364,k.muted,3),{'stroke-dasharray':'7 6'});
   if(x>=4){L(179,231,476,231,teal,5);A('M453 214L476 231L453 248',teal,5)}
   tag(330,378,['Quatre secteurs','Blocus','Séparation','Ouverture','Unification'][x-1],k.ink,20)
  }
  if(id==='alternance'){
   const president=x===5?'Jacques Chirac':'François Mitterrand',chef=['Pierre Mauroy','Jacques Chirac','Michel Rocard','Édouard Balladur','Lionel Jospin'][x-1],same=x===1||x===3;
   const pc=x===5?blue:red,gc=same?pc:x===5?red:blue;
   seat(330,83,320,84,'Président',president,pc);L(330,167,330,236,k.muted);tag(330,205,'nomme');seat(330,237,320,84,'Premier ministre',chef,gc);
   T(210,369,'● Gauche',red);T(450,369,'● Droite',blue)
  }
  if(id==='euro'){
   if(x<=2){documentPage(200,88,260,276,x===1?'Maastricht':'Madrid',blue);if(x===2){D(463,274,sand,53,ochre);T(463,292,'€',ochre,54)}}
   if(x===3){R(227,89,206,254,sea,blue);for(let i=1;i<9;i++)L(229,91+28*i,431,91+28*i,blue);D(330,230,k.panel,69,blue);T(330,244,'BCE',blue,43)}
   if(x===4){R(139,118,382,204,paper,blue,8);T(330,161,'Virement en euros',blue,22);for(let j=0;j<4;j++){L(165,190+j*30,419,190+j*30,k.line);T(464,197+j*30,'€',ochre,20)}}
   if(x===5){
    for(let i=0;i<3;i++){R(97+i*32,93+i*46,328,150,tint([teal,blue,red][i],20),[teal,blue,red][i],9);T(144+i*32,137+i*46,'€',[teal,blue,red][i],34)}
    for(let j=0;j<3;j++){D(406+66*j,311-41*j,sand,50,ochre);D(406+66*j,311-41*j,paper,39,ochre);T(406+66*j,324-41*j,'€',ochre,35)}
   }
   T(330,383,stamp,blue)
  }
 }

 const maps={
 atlantique:[[-98,95,-47,53],[[18.5,-34.36,20,-28],[-74.5,24,1,33],[75.78,11.26,-14,34],[-39,-16.5,-14,35],[-6.35,36.78,0,-24]]],
 neolithique:[[-4,48,29,53],[[38,36,-19,42],[32,39,34,-35],[22,38,-23,41],[4,43.5,-12,37],[7.5,48.5,0,-24]]],
 cites:[[-3,33,32,48],[[23.73,37.98,44,54],[22.93,37.94,-49,-32],[15.29,37.07,-12,43],[26.75,38.67,30,-43],[5.37,43.29,0,-32]]],
 mediterranee:[[-3,39,27,49],[[12.33,45.43,4,-21],[28.97,41,12,-32],[29.9,31.2,0,33],[13.36,38.12,-6,39],[8.93,44.4,-59,18]]],
 liberation:[[-7,12,40,52.7],[[9.1,42.15,0,32],[-.65,49.34,-41,-28],[6.5,43.2,-46,31],[2.35,48.86,8,38],[7.75,48.58,25,-30]]],
 independances:[[-24,130,-20,47],[[78,22,0,-37],[106,-6,-3,36],[-6,32,-14,-26],[0,7,-6,42],[3,29,36,32]]]
 };
 let points=[];
 if(maps[id]){
  const [[west,east,south,north],cities]=maps[id];
  const project=([a,b])=>[30+600*(a-west)/(east-west),76+304*(north-b)/(north-south)];
  points=cities.map(project);
  const clip=el(el(base,'defs'),'clipPath',{id:'cadre'});box(clip,30,76,600,304,k.panel,'none',12);
  const layer=grp(base);set(layer,{'clip-path':'url(#cadre)'});
  box(layer,30,76,600,304,sea,k.line,12);
  {
   const d=atlas.filter(p=>p.some(([lon,lat])=>lon>west-7&&lon<east+7&&lat>south-7&&lat<north+7)).map(p=>'M'+p.map(v=>project(v).map(n=>n.toFixed(1))).join('L')+'Z').join('');
   wire(layer,d,k.muted,1.05,sand)
  }
  text(layer,607,103,'N',k.ink,16);wire(layer,'M607 135V110l-6 10 6 -4 6 4 -6 -10',k.ink,2,k.ink);
 }
 const shortDates={...lyceeDates,
  rome:['−753','−509','−44','−27','212'],charlemagne:['768','771','800','814','843'],
  revolution:['5 mai','17 juin','20 juin','4 août','26 août'],abolitions:['1791','1794','1802','1804','1848'],vote:['1944','avr. 1945','oct. 1945','1946','2000'],
  independances:['1947','1949','1956','1957','1962'],liberation:['1943','6 juin','15 août','25 août','23 nov.'],
  neolithique:['Foyer','Anatolie','Grèce','Midi','Alsace'],cites:['Athènes','Corinthe','Syracuse','Phocée','Massalia'],mediterranee:['Venise','Bosphore','Alexandrie','Palerme','Gênes'],
  imprimerie:['Caractères','Lignes','Encrage','Presse','Décor'],industrie:['Atelier','Fabrique','Usine','Train','Logements']
 };
 const topics={...lyceeTitles,neolithique:'Diffusion de l’agriculture',cites:'Des cités autour de la Méditerranée',rome:'Les pouvoirs à Rome',charlemagne:'Les héritiers de Pépin le Bref',mediterranee:'Entre Orient et Occident',imprimerie:'Du caractère à la page',revolution:'La France en 1789',abolitions:'De Saint-Domingue à la seconde abolition',industrie:'Une vallée textile imaginaire',liberation:'La Libération · 1943 et 1944',independances:'De l’Asie à l’Afrique',vote:'Devenir électrice et élue'};
 function drawMap(x){
  const joining=(i,j,mid)=>{
   const [u,v]=points[i],[a,b]=points[j];
   set(A('M'+u+' '+v+'Q'+mid+' '+a+' '+b,teal,3),{'stroke-dasharray':'7 6'})
  };
  if(id==='neolithique'){
   if(x>=2)joining(0,1,'514 205');if(x>=3)joining(1,2,'402 258');
   if(x>=4)joining(2,3,'200 278');if(x>=5)joining(2,4,'286 117')
  }
  if(id==='cites'){
   if(x>=3)joining(1,2,'404 286');
   if(x>=5)set(A('M'+points[3]+' Q477 340 336 303 T'+points[4],teal,3),{'stroke-dasharray':'7 6'})
  }
  const labels={atlantique:ev.map(e=>e[1]),neolithique:['Proche-Orient','Anatolie','Grèce','Midi','Alsace'],liberation:ev.map(e=>e[1]),independances:ev.map(e=>e[1])};
  points.forEach(([u,v],i)=>{
   const [,,dx,dy]=maps[id][1][i],col=i===x-1?red:i<x?teal:k.muted;
   L(u,v,u+dx,v+dy,col,1.7);
   const close=id==='cites'&&i<2;
   if(i===x-1)D(u,v,tint(red,20),close?7:14,red);
   D(u,v,col,close?4:i===x-1?8:5);tag(u+dx,v+dy+6,labels[id]?.[i]||ev[i][0],col,i===x-1?20:17)
  });
 }
 function documentPage(u,v,w,h,heading,accent=red){
  R(u+7,v+8,w,h,stone,'none',4);R(u,v,w,h,paper,ochre,4);R(u+9,v+9,w-18,h-18,'none',sand,2);
  T(u+w/2,v+41,heading,accent,22);
  for(let j=0;j<7;j++){
   const y=v+63+16*j;
   for(let z=0;z<3;z++){
    const step=(w-50)/3;
    L(u+25+z*step,y,u+25+z*step+step*(.55+.4*Math.abs(Math.sin(j*3+z))),y,k.muted,3)
   }
  }
  D(u+w*.76,v+h-34,accent,16,ochre);D(u+w*.76,v+h-34,'none',10,paper);
  A('M'+(u+26)+' '+(v+h-30)+'q44 -36 32 -9t35 -4q-5 18 17 2',k.ink,2)
 }
 function rome(x){
  const col=x===3?red:ochre;
  if(x===1){
   for(let j=0;j<3;j++){
    const u=155+j*164,v=j===1?184:240;
    A('M'+(u-138)+' 359Q'+u+' '+v+' '+(u+138)+' 359Z',teal,2,tint(teal,23));
    R(u-45,v,90,61,sand,ochre);R(u-11,v+23,22,38,k.muted);
    A('M'+(u-59)+' '+v+'l59 -55 59 55Z',ochre,3,tint(ochre,53));
    for(let d=-45;d<=45;d+=15)L(u,v-51,u+d,v,ochre,1.5)
   }
   return
  }
  if(x===5){documentPage(206,90,248,273,'Édit de 212',teal);return}
  for(let j=0;j<3;j++)R(119+j*12,351-j*11,422-j*24,11,sand,k.muted);
  for(let j=0;j<8;j++){
   const u=161+48*j;
   R(u,188,23,138,paper,ochre);for(let z=0;z<3;z++)L(u+5+6*z,196,u+5+6*z,319,sand,3);
   R(u-5,181,33,12,sand,ochre);R(u-5,314,33,12,sand,ochre)
  }
  R(135,154,390,27,paper,ochre);
  A('M121 154L330 82L539 154Z',col,3,tint(col,17));A('M162 147L330 92L498 147Z',col,1.7);
  T(330,139,x===4?'AVGVSTVS':'S P Q R',col,21);
  if(x===3)A('M314 155l14 23 -18 17 24 31 -14 28 26 35 -18 43',red,5);
  if(x===4){D(330,253,sand,61,ochre);D(330,253,paper,53,ochre);A('M298 289Q332 270 313 246C296 192 357 203 351 233L363 249H352L348 266H332L343 289Z',ochre,2,sand)}
 }
 function dynasty(x){
  const node=(u,v,name,on,w=150)=>{
   R(u-w/2,v-20,w,40,on?tint(teal,18):k.panel,on?teal:k.line,9);T(u,v+6,name,on?teal:k.ink,17)
  };
  L(330,105,330,137);L(191,137,470,137);L(191,137,191,168);L(470,137,470,168);
  node(330,95,'Pépin le Bref',false);
  node(191,172,x===3?'Charlemagne':'Charles',x<=3,183);node(470,172,'Carloman',x===1);
  if(x===3){A('M133 133l-5 -24 17 14 12 -23 12 23 17 -14 -5 24Z',ochre,2,sand)}
  if(x>=4){A('M191 192V218H330V250',k.muted);node(330,253,'Louis le Pieux',x===4,185)}
  if(x===5){
   L(330,273,330,304);L(120,304,540,304);[120,330,540].forEach((u,i)=>{L(u,304,u,339);node(u,345,['Charles le Chauve','Lothaire','Louis le Germanique'][i],true,201)})
  }
  if(x<4)T(330,301,['','Deux rois','Un seul roi','Un empereur'][x],ochre,26)
 }
 function printShop(x){
  if(x<3){
   const letters='LUMEN';
   for(let i=0;i<5;i++){
    const u=82+i*102,v=x===1?131+(i%2)*75:175;
    R(u+7,v+10,89,109,k.muted);R(u,v,89,109,stone,k.ink,6);R(u+9,v+9,71,91,k.panel,k.muted);
    const a=T(u+44,v+74,letters[4-i],k.ink,55);set(a,{transform:'translate('+(2*u+88)+' 0) scale(-1 1)','font-family':'Georgia'})
   }
   T(330,360,x===1?'Cinq blocs de métal':'Lettres inversées, prêtes à imprimer',ochre,20)
  }else if(x===5){
   for(let j=0;j<2;j++){
    const u=106+224*j;
    R(u,92,224,266,paper,ochre,7);R(u+10,102,204,246,'none',sand);
    for(let col=0;col<2;col++)for(let row=0;row<20;row++){
     if(row<4&&col===0)continue;
     const a=u+22+96*col,y=121+row*11;
     L(a,y,a+79-(row%7===6?27:0),y,row%8===0?red:k.muted,2.7)
    }
    R(u+21,114,78,43,tint(j?blue:red,14),j?blue:red);T(u+60,148,j?'B':'A',j?blue:red,35);
    for(let i=0;i<6;i++)D(u+30+i*32,337,ochre,3)
   }
   L(330,95,330,353,ochre,4)
  }else{
   for(const u of [161,466])R(u,97,33,259,sand,ochre,5);
   R(142,90,376,37,sand,ochre);R(126,339,408,26,sand,ochre);
   R(312,78,36,x===4?218:123,stone,k.muted);
   for(let j=0;j<(x===4?15:7);j++)L(312,129+j*11,347,118+j*11,k.muted,2);
   R(210,x===4?280:191,240,26,sand,ochre);
   R(191,313,273,21,k.muted,k.ink);R(209,303,240,10,k.ink);
   if(x===3){D(284,267,k.ink,34);L(284,267,372,222,ochre,11)}
   else R(199,301,258,8,paper,ochre)
  }
 }
 function mill(x){
  R(28,78,604,302,sea,'none',12);D(528,132,sand,33,ochre);
  A('M28 247Q125 103 273 205T487 208Q572 153 632 199V373H28Z','none',0,tint(teal,23));
  A('M28 290Q161 231 349 261T632 248V380H28Z','none',0,tint(teal,40));
  A('M28 310Q128 279 339 304T632 286',blue,14);
  function home(u,y){
   R(u,y,56,48,paper,ochre);A('M'+(u-6)+' '+y+'l34 -32 34 32Z',red,2,tint(red,60));R(u+20,y+19,15,29,ochre);
   R(u+6,y+9,9,13,blue);R(u+39,y+9,9,13,blue)
  }
  home(66,219);
  if(x>=2){
   if(x>=3){
    R(380,117,25,142,tint(red,54),red);R(376,109,33,11,red);
    for(let i=0;i<6;i++)D(390-i*21,98+7*Math.sin(i),tint(k.muted,42-i*5),9+i,'none')
   }
   R(202,191,217,88,tint(red,22),red);
   for(let j=0;j<3;j++)A('M'+(202+72*j)+' 191l72 -32v32Z',red,2,paper);
   for(let j=0;j<8;j++)for(let a=0;a<2;a++)R(214+j*25,201+a*34,14,22,blue,k.panel)
  }
  if(x===5){home(452,218);home(514,218);home(566,246)}
  if(x>=4){
   for(let i=0;i<40;i++)L(34+i*15,350,34+i*15,367,ochre,4);
   for(const y of [352,363])L(28,y,632,y,k.ink,3);
   for(let i=0;i<3;i++){R(146+i*84,314,80,24,i===2?teal:ochre,k.ink);for(let a=0;a<2;a++)D(161+84*i+a*47,342,k.ink,9,k.muted)}
   R(317,286,30,32,teal,k.ink);R(321,289,20,16,sea);R(371,296,11,21,k.ink)
  }
 }
 function politics(x){
  if(id==='revolution'&&x<=3){
   for(let j=0;j<3;j++)for(let i=0;i<11+j*3;i++){
    const a=.12+i*(Math.PI-.24)/(10+j*3),r=111+j*53;
    D(330+r*Math.cos(a),335-r*Math.sin(a),x===1?[blue,ochre,teal][j]:teal,11)
   }
   R(262,303,136,35,sand,ochre);T(330,327,x===1?'Trois ordres':'Assemblée',k.ink,18);
   if(x===3){R(292,245,76,52,paper,ochre);for(let j=0;j<4;j++)L(305,255+j*9,350,255+j*9,k.muted)}
  }else if(id==='vote'&&(x===2||x===3)){
   R(181,195,298,161,stone,k.muted,9);R(169,175,322,32,tint(blue,21),blue,6);
   R(242,186,176,8,k.ink);R(266,94,128,95,paper,ochre,5);
   A('M267 95L330 150L393 95',ochre);T(330,244,x===2?'Municipales':'Constituante',blue,23);
   if(x===2)T(330,311,'1945',k.ink,40);
   else for(let j=0;j<33;j++)D(225+21*(j%11),269+23*Math.floor(j/11),teal,8)
  }else{
   const h={revolution:['','','','4 août','Droits de 1789'],vote:['Ordonnance','','','Préambule','Loi sur la parité'],abolitions:['Saint-Domingue','Convention','Consulat','Haïti','République']}[id][x-1];
   const col=(id==='abolitions'&&x===3)?red:teal;
   documentPage(198,88,264,275,h,col);
   if(id==='abolitions'){
    for(let i=0;i<5;i++){
     const v=118+i*52;
     D(112,v,i<x?col:k.line,9);if(i<4)L(112,v+10,112,v+42,k.line,2);T(165,v+6,ev[i][0],i===x-1?col:k.muted,17)
    }
   }
  }
 }
 const draw=x=>{
  g.replaceChildren();T(330,45,topics[id],k.ink,23);
  if(maps[id])drawMap(x);
  else if(lyceeDates[id])lycee(x);
  else if(id==='rome')rome(x);
  else if(id==='charlemagne')dynasty(x);
  else if(id==='imprimerie')printShop(x);
  else if(id==='industrie')mill(x);
  else politics(x);
  T(330,417,ev[x-1][2],teal,22);
  L(76,458,584,458,k.line,3);L(76,458,76+127*(x-1),458,teal,3);
  shortDates[id].forEach((s,j)=>{
   const u=76+127*j,active=x===j+1;
   if(active)D(u,458,tint(red,20),14,red);
   D(u,458,active?red:j<x?teal:k.line,7);
   T(u,498,s,active?red:k.muted,18)
  })
 };
 const status=x=>{
  const e=ev[x-1],loc=['neolithique','cites','mediterranee'].includes(id);
  const first=['athenes','crise'].includes(id)?'Élément':loc?'Lieu':id==='industrie'||id==='imprimerie'?'Phase':'Date';
  const second=loc?'Indice':maps[id]?'Lieu':'Notion';
  const hint=cfg.kind==='Frise'?(x<cfg.target?'Cherche une date plus tardive':'Cherche une date plus ancienne'):cfg.kind==='Carte'?'Autre lieu à chercher · '+e[1]:(x<cfg.target?'Avance dans les étapes':'Reviens à une étape précédente');
  return [first,e[0],second,e[1],'Lecture',cfg.kind,x===cfg.target?'Bravo · '+e[0]+' · '+e[1]:hint]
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
   const v=status(x);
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
