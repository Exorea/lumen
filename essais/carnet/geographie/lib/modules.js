function experience(cfg){
 const {low,high,inc,label,unit}=cfg.param;
 const format=x=>cfg.slug==='europe'?String(dates[x-1]):String(x).replace('.',',')+(unit?' '+unit:'');
 const cap=x=>Math.max(low,Math.min(high,low+inc*Math.round((x-low)/inc)));
 const places={
 australe:['Kitwe','Lusaka','Johannesburg','Durban','Walvis Bay'],
 chine:['Pékin','Shanghai','Shenzhen','Wuhan','Chongqing'],
 passages:['Panama','Gibraltar','Suez','Ormuz','Malacca'],
 facades:['Le Havre','Saint-Nazaire','Marseille-Fos','Port Réunion','Fort-de-France']};
 const locations={
 australe:[[28.2,-12.8,-55,-26],[28.3,-15.4,66,8],[28,-26.2,0,-34],[31,-29.85,72,8],[14.5,-22.95,-32,-27]],
 chine:[[116.4,39.9,-12,-30],[121.5,31.2,68,7],[114.05,22.55,34,32],[114.3,30.6,-22,-36],[106.55,29.56,-69,28]],
 passages:[[-79.6,9,0,45],[-5.6,35.9,-46,-26],[32.5,30,-21,50],[56.3,26.6,29,-34],[101,3,14,39]],
 facades:[[.1,49.5,36,-32],[-2.2,47.27,-90,-2],[5,43.4,31,43],[55.3,-20.94,15,-32],[-61,14.6,19,45]]};
 const boundsLycee={australe:[8,43,-36,-8],chine:[91,132,17,46],passages:[-120,143,-27,62],facades:[-93,94,-37,73]};
 const births=[40,39,32,18,11],deaths=[36,22,10,8,10],parts=[120,280,200,100,300],jobs=['Conception','Cadre','Composants','Assemblage','Distribution'],countries=['France','Taïwan','Japon','Portugal','France'];
 const lyceeStatus={
 foret:x=>['Surface','100 ha','Fragments',x+1,'Par fragment',(100/(1+x)).toLocaleString('fr-FR',{maximumFractionDigits:1})+' ha'],
 transition:x=>['Natalité',births[x-1]+' ‰','Mortalité',deaths[x-1]+' ‰','Écart',births[x-1]-deaths[x-1]+' ‰'],
 navettes:x=>['Voitures',1000-10*x,'Voyageurs rail',10*x,'Trains requis',Math.ceil(x/20)],
 centralites:x=>['Centre',(100-x)+' 000','Par pôle',x?x/2+' 000':'0','Périphérie',x?x+' 000':'0'],
 chaine:x=>['Lieu',countries[x-1],'Ajout',parts[x-1]+' €','Cumul',parts.slice(0,x).reduce((a,b)=>a+b)+' €'],
 rural:x=>['Agriculture',(20-x)*5+' ha','Logement',(x-Math.floor(x/3))*5+' ha','Tourisme',Math.floor(x/3)*5+' ha'],
 reseaux:x=>['Liaisons',5+x,'Trajets A → D',x<3?2:1,'Changements',x<3?1:0],
 frontiere:x=>['Transport','40 min','Attente',x+' min','Total',40+x+' min']};
 for(const [key,names] of Object.entries(places))lyceeStatus[key]=x=>['Lieu',names[x-1],'Repère',x+' sur 5','Type',({australe:['Mine','Capitale','Métropole','Port','Port'],chine:['Capitale','Port','ZES','Carrefour','Métropole'],passages:['Canal','Détroit','Canal','Détroit','Détroit'],facades:['Manche','Atlantique','Méditerranée','Océan Indien','Antilles']})[key][x-1]];
 const lyceeChallenges={foret:[3,'Quatre parcelles de 25 ha'],transition:[3,'32 − 10 = 22 ‰'],navettes:[60,'600 voyageurs pour trois trains'],australe:[4,'Durban, sur l’océan Indien'],centralites:[70,'35 000 emplois par pôle contre 30 000 au centre'],chaine:[4,'Assemblage au Portugal'],rural:[8,'Douze parcelles agricoles, soit 60 ha'],chine:[4,'Wuhan, sur le cours moyen du Yangzi'],passages:[3,'Le canal de Suez'],reseaux:[3,'A et D sont directement reliés'],frontiere:[20,'40 + 20 = 60 minutes'],facades:[4,'Port Réunion']};
 const lyceeTitles={foret:'Forêt de 100 ha · modèle fictif',transition:'Taux pour mille habitants · modèle fictif',navettes:'1 000 navetteurs · exemple fictif',australe:'Afrique australe · villes et ports',centralites:'Répartition fictive des emplois',chaine:'Du dessin au magasin · vélo fictif',rural:'Usages du sol · commune fictive',chine:'La Chine et le corridor du Yangzi',passages:'Détroits et canaux à l’échelle mondiale',reseaux:'Réseau fictif · de A vers D',frontiere:'Une navette transfrontalière fictive',facades:'France · cinq ouvertures maritimes'};
 const dates=[1993,1995,2004,2007,2013,2020];
 const cities=[['Quito',-78.47,-.18],['Le Caire',31.24,30.04],['New York',-74,40.71],['Sydney',151.21,-33.87],['Le Cap',18.42,-33.93]];
 const ports=[['Singapour',103.83,1.25],['Malacca',99,4],['Bab el-Mandeb',43.3,12.6],['Suez',32.55,30],['Gibraltar',-5.6,35.9],['Rotterdam',4.1,51.95]];
 const france=[['Paris',2.35,48.86],['Lille',3.06,50.63],['Nantes',-1.55,47.22],['Toulouse',1.44,43.6],['Lyon',4.84,45.76],['Marseille',5.37,43.3]];
 const hauts=[2,4,5,7,9],temps=[10,20,30,40,55];
 const plus=n=>n>0?'+'+n:String(n);
 const angle=(a,h)=>Math.abs(Math.round(a))+'° '+(Math.round(a)===0?'':h?a>0?'E':'O':a>0?'N':'S');
 const leq=(a,x)=>a.filter(v=>v<=x).length;
 const status={...lyceeStatus,
 coordonnees:x=>['Lieu',cities[x-1][0],'Latitude',angle(cities[x-1][2],false),'Longitude',angle(cities[x-1][1],true)],
 densite:x=>['Habitants',x,'Surface','4 km²','Densité',x/4+' hab./km²'],
 littoral:x=>['Linéaire','8 km','Bâti',x+' km','Naturel',8-x+' km'],
 croissance:x=>['Décès',40,'Solde',plus(x-40),'Fin d’année',1960+x+' hab.'],
 eau:x=>['Habitants','30 m³','Manque',Math.max(x-70,0)+' m³','Réserve',Math.max(70-x,0)+' m³'],
 crue:x=>['Maisons',5,'Atteintes',leq(hauts,x),'Épargnées',5-leq(hauts,x)],
 urbanisation:x=>['Population','1 000','Citadins',x*10,'Ruraux',1000-10*x],
 migrations:x=>['Départs',60,'Solde de B',plus(x-60),'Total',x+60+' trajets'],
 suez:x=>['Départ','Singapour','Repère',x+' sur 6','Lieu',ports[x-1][0]],
 metropoles:x=>['Ville',france[x-1][0],'Latitude',angle(france[x-1][2]),'Longitude',angle(france[x-1][1],true)],
 services:x=>['Villages',5,'Accessibles',leq(temps,x),'Au-delà',5-leq(temps,x)],
 europe:x=>['Repère',x+' sur 6','Évolution',['—','+3','+10','+2','+1','−1'][x-1],'Membres',[12,15,25,27,28,27][x-1]]
 };
 const defis={...lyceeChallenges,coordonnees:[4,'Sydney, en Australie'],densite:[800,'800 ÷ 4 = 200 hab./km²'],littoral:[6,'Deux kilomètres restent naturels'],croissance:[70,'2 000 + 70 − 40 = 2 030'],eau:[50,'100 − 30 − 50 = 20 m³'],crue:[5,'Trois planchers sont atteints'],urbanisation:[60,'600 citadins sur 1 000'],migrations:[60,'120 trajets et un solde nul'],suez:[5,'Le détroit de Gibraltar'],metropoles:[5,'Lyon, entre Rhône et Saône'],services:[40,'Quatre villages accessibles'],europe:[5,'28 membres en 2013']};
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

  const scene=grp(F),id=cfg.slug;
  const mix=(color,n)=>'color-mix(in srgb,'+color+' '+n+'%,var(--panel))';
  const sea=mix(k.c4,23),land=mix(k.c3,13),green=mix(k.good,22);
  const line=(x,y,X,Y,col=k.line,w=2)=>wire(scene,'M'+x+' '+y+'L'+X+' '+Y,col,w);
  const txt=(x,y,t,col=k.ink,size=20,anchor='middle')=>text(scene,x,y,t,col,size,anchor);
  const tag=(x,y,t,col=k.ink,anchor='middle',size=19)=>{
   const a=txt(x,y,t,col,size,anchor);set(a,{stroke:k.panel,'stroke-width':5,'paint-order':'stroke','stroke-linejoin':'round'});return a
  };
  const rect=(x,y,w,h,fill,stroke='none',r=0)=>box(scene,x,y,w,h,fill,stroke,r);
  const path=(d,col,w,fill='none')=>wire(scene,d,col,w,fill);
  const badge=(x,y,color,r=7)=>dot(scene,x,y,r,color);
  const dash=a=>set(a,{'stroke-dasharray':'7 6'});
  const house=(x,y,col=k.c1,s=1)=>{
   const g=grp(scene,x,y);set(g,{transform:'translate('+x+' '+y+') scale('+s+')'});
   box(g,-16,-24,32,24,k.panel,k.muted,1);
   wire(g,'M-21 -23L0 -41L21 -23Z',col,2,col);
   box(g,-4,-15,8,15,col,col,0);box(g,7,-18,5,6,k.c4,'none',1)
  };
  function tree(x,y){
   line(x,y,x,y-22,k.muted,3);badge(x,y-20,k.good,9);badge(x+5,y-14,k.c2,6)
  }
  const arrow=(x,y,X,col,w)=>{
   const d=Math.sign(X-x);line(x,y,X-d*16,y,col,w);
   path('M'+X+' '+y+'l'+(-d*23)+' '+(-w/2-7)+'v'+(w+14)+'Z',col,1,col)
  };
  const refs={...boundsLycee,coordonnees:[-180,180,-70,85],metropoles:[-6,11,41,52],europe:[-13,42,33,72],suez:[-17,112,-6,57]};
  const bounds=refs[id],stages=['GBR IRL BEL FRA DEU ITA LUX NLD DNK GRC PRT ESP','AUT FIN SWE','CYP CZE EST HUN LTU LVA MLT POL SVK SVN','BGR ROU','HRV'].map(a=>a.split(' '));
  const mapGroup=grp(F);
  let project,drawMap=()=>{};
  if(bounds){
   F.insertBefore(mapGroup,scene);
   const [west,east,south,north]=bounds,W=id==='metropoles'?446:610,H=id==='coordonnees'?275:367,L=330-W/2,T=256-H/2;
   project=(x,y)=>[L+W*(x-west)/(east-west),T+H*(north-y)/(north-south)];
   const clip=el(el(F,'defs'),'clipPath',{id:'limites'});
   box(clip,L,T,W,H,'none','none',12);
   set(mapGroup,{'clip-path':'url(#limites)'});
   box(mapGroup,L,T,W,H,sea,k.line,12);
   const paths=[];
   for(const [code,polys] of Object.entries(terre)){
    const d=polys.filter(p=>p.some(([x,y])=>x>west-7&&x<east+7&&y>south-7&&y<north+7)).map(p=>'M'+p.map(a=>project(...a).map(v=>+v.toFixed(1)).join(' ')).join('L')+'Z').join('');
    if(!d)continue;
    const fr=id==='metropoles'&&code==='FRA';
    const a=wire(mapGroup,d,fr?k.c2:mix(k.muted,55),fr?2:.75,fr?green:land);paths.push([code,a]);
   }
   if(id==='coordonnees'){
    for(let i=-150;i<=150;i+=30)wire(mapGroup,'M'+project(i,85)+'L'+project(i,-70),i?k.line:k.muted,i?.85:1.75);
    for(let i=-60;i<=60;i+=30)wire(mapGroup,'M'+project(-180,i)+'L'+project(180,i),i?k.line:k.muted,i?.85:1.75)
   }
   if(id==='europe')drawMap=x=>{
    const members=stages.slice(0,x).flat().filter(a=>x!==6||a!=='GBR');
    const fill=code=>members.includes(code)?k.c4:land;
    for(const [code,a] of paths)set(a,{fill:fill(code),stroke:members.includes(code)?k.panel:k.line});
    for(const [code,lon,lat] of [['CYP',33.3,35],['MLT',14.4,35.9]])badge(...project(lon,lat),fill(code),5);
    const loc=[['France',2,46],['Suède',16,62],['Pologne',19,52],['Roumanie',25,46],['Croatie',16,45],['Royaume-Uni',-2,54]][x-1];
    const [u,v]=project(loc[1],loc[2]);badge(u,v,k.c1,6);
    tag(u,v-14,loc[0]);
    rect(120,468,22,18,k.c4);txt(153,484,'Membre',k.ink,19,'start');rect(330,468,22,18,land,k.muted);txt(363,484,'Hors UE',k.ink,19,'start')
   };
  }
  const titles={...lyceeTitles,coordonnees:'Les méridiens et les parallèles',densite:'Commune fictive · 2 km de côté',littoral:'Une baie imaginaire · vue du dessus',croissance:'Bilan annuel · commune fictive',eau:'Réservoir fictif · 100 m³ disponibles',crue:'Coupe de vallée · modèle fictif',urbanisation:'Répartition fictive · 1 case = 10 habitants',migrations:'Changements de résidence · exemple fictif',suez:'De l’océan Indien à la mer du Nord',metropoles:'France métropolitaine',services:'Trajets fictifs · durées en minutes',europe:'L’Union européenne'};

  function lycee(x){
   const blue=k.c4,red=k.c1,v=k.c2,gold=k.c3;
   const train=(u,y,col)=>{
    rect(u,y,76,26,col,k.ink,6);for(let i=0;i<4;i++)rect(u+6+i*17,y+5,12,10,k.panel,'none',1);
    badge(u+15,y+27,k.ink,5);badge(u+61,y+27,k.ink,5)
   };
   if(places[id]){
    const a=locations[id];
    if(id==='chine'||id==='australe'){
     const list=id==='chine'?[4,3,1]:[2,3];
     dash(path('M'+list.map(i=>project(...a[i])).join('L'),blue,3))
    }


    for(const i of [0,1,2,3,4].filter(i=>i!==x-1).concat(x-1)){
     const [lon,lat,dx,dy]=a[i],[u,y]=project(lon,lat),on=i===x-1,col=on?red:k.ink;
     line(u,y,u+dx,y+dy,col,1.3);
     const small=id==='facades'&&i<3;
     if(on&&!small)badge(u,y,mix(red,22),15);
     badge(u,y,col,small?(on?6:3):(on?9:5));tag(u+dx,y+dy+5,places[id][i],col,'middle',on?21:17)
    }
    txt(330,485,({australe:'En pointillés · liaison avec le Gauteng',chine:'En pointillés · axe fluvial simplifié',passages:'En rouge · passage sélectionné',facades:'Points de localisation · volumes non représentés'})[id],k.muted,18)
   }
   if(id==='foret'){
    rect(65,103,530,320,green,k.good,9);
    for(let i=0;i<=x;i++){
     const w=530/(x+1),n=Math.floor(w/37);
     for(let j=0;j<n;j++)for(let r=0;r<6;r++){
      const u=65+i*w+(j+.5)*w/n,y=157+r*46;
      if(r!==3)tree(u+4*Math.sin(j+r),y+5*Math.sin(i+j))
     }
     if(i){const a=65+i*w;line(a,96,a,430,k.muted,13);dash(line(a,96,a,430,k.panel,2))}
     tag(65+(i+.5)*w,282,(100/(1+x)).toLocaleString('fr-FR',{maximumFractionDigits:1})+' ha',k.good)
    }
    txt(330,478,'Routes infranchissables pour l’espèce étudiée',k.muted,18)
   }
   if(id==='transition'){
    const X=i=>90+i*120,Y=n=>410-7.5*n;
    for(let n=0;n<=40;n+=10){line(88,Y(n),580,Y(n));txt(62,Y(n)+6,n,k.muted,17)}
    const i=x-1,u=X(i);
    line(u,Y(births[i]),u,Y(deaths[i]),gold,8);
    for(const [arr,col] of [[births,v],[deaths,red]]){
     path('M'+arr.map((n,j)=>[X(j),Y(n)]).join('L'),col,4);
     arr.forEach((n,j)=>badge(X(j),Y(n),col,j===i?9:5))
    }
    for(let j=0;j<5;j++)txt(X(j),443,j+1,j===i?gold:k.muted);
    tag(u,Y(births[i])-19,births[i],v);tag(u,Y(deaths[i])+28,deaths[i],red);
    txt(158,490,'Natalité',v);txt(330,490,'Mortalité',red);txt(500,490,'Écart',gold)
   }
   if(id==='navettes'){
    for(let i=0;i<4;i++)house(83+i%2*47,245+Math.floor(i/2)*62,red,.98);
    for(let i=0;i<3;i++){rect(492+i*42,163+i%2*43,38,151-i%2*43,sea,blue,2);for(let a=0;a<5-i%2*2;a++)rect(501+i*42,178+i%2*43+a*25,20,11,blue)}
    if(x<100)arrow(164,184,461,blue,(100-x)*.49);
    if(x)arrow(164,331,461,v,x*.49);
    txt(314,132,(100-x)*10+' en voiture',blue);txt(314,392,x*10+' en train',v);
    txt(108,363,'Domicile');txt(554,363,'Emploi');
    for(let i=0;i<Math.ceil(x/20);i++)train(330-Math.ceil(x/20)*43+i*86,441,v)
   }
   if(id==='centralites'){
    for(let r=0;r<10;r++)for(let j=0;j<6;j++)rect(61+r*54,106+j*54,47,45,mix(k.muted,9),k.line,4);
    path('M30 370Q230 176 326 257T631 142',blue,10);
    for(const d of ['M124 260a206 134 0 1 1 412 0a206 134 0 1 1 -412 0','M50 110L607 399M91 423L592 98'])path(d,k.muted,3);
    [[330,262,100-x,red],[144,194,x/2,v],[516,330,x/2,v]].forEach(([u,y,n,c])=>{
     if(n){badge(u,y,c,9*Math.sqrt(n));txt(u,y+7,n,k.panel,22)}
    });
    txt(330,479,'Milliers d’emplois · surface proportionnelle',k.muted,18)
   }
   if(id==='chaine'){
    for(const u of [202,469]){badge(u,235,k.panel,90);set(badge(u,235,k.panel,89),{stroke:k.muted,'stroke-width':6});for(let i=0;i<16;i++)line(u,235,u+87*Math.cos(i*Math.PI/8),235+87*Math.sin(i*Math.PI/8),k.line,1.2)}
    path('M202 235L276 126L325 235H202M276 126L428 132L325 235M428 132L469 235',x>=2?blue:k.line,9);
    path('M276 126L264 96H239H289M428 132L414 94H459',x>=3?k.ink:k.line,8);badge(325,235,x>=3?gold:k.line,19);
    line(325,235,342,262,k.ink,4);line(335,262,351,262,k.ink,5);
    txt(330,368,jobs[x-1]+' · '+countries[x-1],v,24);
    let at=50;parts.forEach((n,i)=>{rect(at,403,n*.56-3,35,i<x?[v,blue,gold,red,k.acc][i]:k.line);txt(at+n*.28,468,n+' €',i<x?k.ink:k.muted,16);at+=n*.56})
   }
   if(id==='rural'){
    for(let i=0;i<20;i++){
     const u=56+i%5*110,y=92+Math.floor(i/5)*86;
     rect(u,y,104,80,i<x?land:green,k.line,5);
     if(i<x){if(i%3===2){path('M'+(u+14)+' '+(y+65)+'l38 -49 38 49Z',blue,2,sea);path('M'+(u+40)+' '+(y+65)+'l12 -23 12 23Z',blue,2,blue)}
     else{house(u+42,y+63);tree(u+80,y+64)}}
     else for(let j=0;j<7;j++)line(u+9+j*12,y+68,u+24+j*12,y+11,k.good,2)
    }
    txt(330,482,'Champs · maisons · hébergements touristiques',k.muted,18)
   }
   if(id==='reseaux'){
    const nodes=[[114,206],[276,109],[502,155],[547,351],[219,413],[326,269]];
    const edge=(a,b,c,w)=>line(...nodes[a],...nodes[b],c,w);
    for(let i=0;i<5;i++)edge(i,5,k.muted,3);
    [[0,1],[1,2],[0,3],[3,4]].slice(0,x).forEach(([a,b])=>edge(a,b,v,6));
    if(x<3){edge(0,5,red,5);edge(5,3,red,5)}else edge(0,3,red,5);
    nodes.forEach(([u,y],i)=>{badge(u,y,i===0||i===3?red:i===5?gold:blue,24);txt(u,y+7,'ABCDE●'[i],k.panel,21)});
    txt(330,489,'Rouge · plus court chemin entre A et D',red,19)
   }
   if(id==='frontiere'){
    rect(42,94,283,192,green);rect(325,94,293,192,sea);dash(line(325,80,325,310,k.ink));
    txt(150,134,'Pays A',k.good);txt(504,134,'Pays B',blue);
    line(83,235,574,235,k.muted,5);house(89,233);train(271,203,blue);rect(532,162,48,70,k.panel,blue);
    for(let i=0;i<3;i++)rect(540,171+i*18,32,10,blue);
    let at=70;for(const [n,col] of [[10,v],[x,gold],[20,blue],[10,v]]){if(n){rect(at,355,n*6.5-2,58,col);txt(at+n*3.25,392,n,k.panel,18)}at+=n*6.5}
    dash(line(460,328,460,431,red));txt(460,318,'60 min',red);txt(330,479,'Trajets locaux',v,18);txt(149,479,'Attente',gold,18);txt(516,479,'Train',blue,18)
   }
  }

  title(titles[id]);
  function draw(x){
   scene.replaceChildren();drawMap(x);if(lyceeStatus[id])return lycee(x);
   if(id==='coordonnees'){
    const [city,lon,lat]=cities[x-1],[u,v]=project(lon,lat);
    line(25,v,635,v,k.c1,2.7);line(u,119,u,394,k.c4,2.7);
    badge(u,v,k.ink,8);tag(u+(u>450?-12:12),v-13,city,k.ink,u>450?'end':'start');
    txt(330,449,'Latitude  '+angle(lat),k.c1,22);txt(330,486,'Longitude  '+angle(lon,true),k.c4,22)
   }
   if(id==='metropoles'){
    for(const [i,[name,lon,lat]] of france.entries()){
     const [u,v]=project(lon,lat),on=x===i+1;
     const right=i!==2;
     if(on)badge(u,v,mix(k.c1,22),17);
     badge(u,v,on?k.c1:k.ink);tag(u+(right?13:-13),v+6,name,on?k.c1:k.ink,right?'start':'end')
    }
    tag(150,330,'Atlantique',k.c4);tag(448,428,'Méditerranée',k.c4);
    txt(330,487,'Six villes repères · nord en haut',k.muted)
   }
   if(id==='suez'){
    const legs=[[[103.83,1.25]],[[103.5,1.1],[101,2.6],[99,4]],[[95,6.5],[80,5],[72,7],[55,13],[48,13],[43.3,12.6]],[[39,19],[34.5,27.5],[32.55,30]],[[32.3,31.5],[28,33.5],[22,34.4],[14,35.4],[12,37],[10,37.9],[4,37.7],[-2,36.3],[-5.6,35.9]],[[-10,36],[-11,44],[-6,49.5],[-4,49.5],[.5,50.4],[1.6,51],[4.1,51.95]]];
    for(const [i,pts] of [legs.flat(),legs.slice(0,x).flat()].entries()){
     const p=path('M'+pts.map(a=>project(...a)).join('L'),i?k.c1:k.c4,i?4:2.5);
     if(!i)dash(p)
    }
    const shifts=[[9,-45],[-35,-88],[-4,53],[20,-60],[6,55],[26,-4]];
    ports.forEach(([name,lon,lat],i)=>{
     const [u,v]=project(lon,lat),[dx,dy]=shifts[i],color=i<x?k.c1:k.c4;
     line(u,v,u+dx,v+dy,k.muted,1.5);badge(u,v,color,i+1===x?9:5);
     tag(u+dx,v+dy+(dy>0?16:0),name,color,i===5?'start':i===0?'end':'middle',17)
    });
    txt(330,481,x===6?'Trajet complet · six repères':'Trait plein · parcours suivi',k.c1);txt(330,511,'Itinéraire schématique',k.muted,16)
   }
   if(id==='densite'){
    rect(135,80,390,390,green,k.line,12);
    for(let j=1;j<4;j++){line(135+j*97.5,80,135+j*97.5,470,k.panel,3);line(135,80+j*97.5,525,80+j*97.5,k.panel,3)}
    path('M135 405Q230 310 305 300T525 148',k.panel,17);path('M135 405Q230 310 305 300T525 148',k.muted,2);
    path('M135 132Q245 86 320 182T525 311',k.c4,9);
    for(const p of [[165,201],[202,227],[480,396],[410,415],[441,388],[238,437],[450,126]])tree(...p);
    [[290,279],[337,334],[230,309],[390,234],[414,302],[207,390],[475,219],[177,343],[285,397],[370,357]].slice(0,x/100).forEach(a=>house(...a));
    txt(330,506,'Une maison représente 100 habitants',k.muted,18)
   }
   if(id==='littoral'){
    rect(34,93,592,340,sea,k.line,12);rect(34,93,592,182,green);rect(34,262,592,35,'#ebc988');
    line(34,146,626,146,k.panel,13);dash(line(34,146,626,146,k.muted,2));
    for(let i=0;i<8;i++){
     const u=34+i*74;
     if(i)dash(line(u,95,u,298,k.muted,1));
     if(i<x){
      rect(u+1,158,72,136,land);line(u+37,149,u+37,290,k.muted,3);
      if(!i){rect(u+18,252,37,106,k.muted);rect(u+8,340,74,14,k.muted);path('M61 378h65l-11 13H72Z',k.c1,2,k.c1);rect(78,364,27,13,k.panel)}
      else{house(u+19,217,k.c1,.82);house(u+54,251,k.c3,.8);tree(u+17,257)}
     }else{tree(u+20,212);tree(u+45,241);tree(u+51,199)}
     txt(u+37,124,i+1,k.muted,17)
    }
    for(let i=0;i<5;i++)path('M'+(170+i*85)+' '+(350+i%2*34)+'q15 -9 30 0t30 0',k.c4,2);
    txt(330,480,'1 secteur = 1 km de côte',k.muted)
   }
   if(id==='croissance'){
    for(let i=0;i<=100;i+=20){line(126+4.4*i,128,126+4.4*i,373,k.line,1.4);txt(126+4.4*i,405,i,k.muted,18)}
    for(const [i,n] of [x,40].entries()){
     const y=159+i*140,col=i?k.c1:k.c2;
     txt(126,y-13,i?'Décès':'Naissances',col,21,'start');rect(126,y,n*4.4,48,col,'none',5);txt(150+n*4.4,y+32,n,col,22)
    }
    txt(330,476,'Variation annuelle  '+plus(x-40)+' hab.',k.ink,23)
   }
   if(id==='eau'){
    const rest=Math.max(0,70-x);
    rect(96,105,205,340,sea,k.muted,9);
    let at=445;
    for(const [n,col] of [[rest,k.c4],[Math.min(70,x),k.good],[30,k.c3]]){at-=n*3.4;rect(99,at+1,199,Math.max(0,n*3.4-2),mix(col,62))}
    for(let i=0;i<=100;i+=20){txt(83,451-i*3.4,i,k.muted,16,'end');line(96,445-i*3.4,112,445-i*3.4,k.ink,2)}
    dash(line(92,377,322,377,k.c1,3));
    [['Habitants',30,k.c3],['Irrigation servie',Math.min(x,70),k.good],['Réserve',rest,k.c4]].forEach(([name,n,col],i)=>{
     const y=142+i*102;rect(348,y-16,20,20,mix(col,62));txt(385,y,name,k.ink,19,'start');txt(385,y+34,n+' m³',col,24,'start')
    });
    txt(330,492,x>70?'Demande non satisfaite · '+(x-70)+' m³':'Seuil de réserve · 20 m³',k.c1)
   }
   if(id==='crue'){
    const Y=n=>439-34*n;
    const X=[244,161,407,493,576];
    const ridges=[[68,7],[115,4],[207,2],[280,0],[322,-1],[363,5],[450,7],[534,9],[628,9]];
    let d='M68 480V'+Y(7);
    ridges.slice(1).forEach(([u,n])=>d+='H'+u+'V'+Y(n));d+='V480Z';
    path(d,k.good,2,green);
    hauts.forEach((v,i)=>{const u=X[i];house(u,Y(v),v<=x?k.c1:k.c3,1.08);tag(u,Y(v)-55,v+' m',k.ink,'middle',16)});
    const start=x>=7?68:x>=4?115:x>=2?207:280,end=x>=7?534:x>=5?450:363;
    const water=rect(start,Y(x),end-start,Y(-1)-Y(x),k.c4);set(water,{opacity:.37});
    path(d,k.good,2,green);line(start,Y(x),end,Y(x),k.c4,4);
    for(let i=0;i<=8;i+=2){txt(42,Y(i)+6,i,k.muted,18);line(55,Y(i),65,Y(i),k.muted)}
    txt(330,514,'Cote des planchers en mètres',k.muted,18)
   }
   if(id==='urbanisation'){
    for(let i=0;i<100;i++){
     const u=82+i%10*36,v=94+Math.floor(i/10)*36;
     rect(u,v,31,31,i<x?k.c4:k.good,'none',4);
     if(i<x){rect(u+8,v+8,5,6,k.panel);rect(u+18,v+8,5,6,k.panel);rect(u+8,v+18,5,6,k.panel);rect(u+18,v+18,5,6,k.panel)}
     else{path('M'+(u+15)+' '+(v+5)+'l-8 14h16Z',k.panel,1,k.panel);line(u+15,v+18,u+15,v+24,k.panel,3)}
    }
    txt(533,191,'Villes',k.c4);txt(533,235,x+' %',k.c4,32);txt(533,321,'Campagnes',k.good);txt(533,365,100-x+' %',k.good,32)
   }
   if(id==='migrations'){
    for(const [u,col,name] of [[119,k.c2,'A'],[541,k.acc,'B']]){
     rect(u-75,141,150,260,mix(col,15),col,16);
     txt(u,192,name,col,34);house(u-27,283,col);house(u+25,322,col);tree(u+28,269);tree(u-28,338)
    }
    txt(330,182,x+' arrivées en B',k.c2);if(x)arrow(206,225,454,k.c2,x*.32);
    arrow(454,324,206,k.acc,60*.32);txt(330,374,'60 départs de B',k.acc);
    txt(330,468,'Largeur des flèches proportionnelle au flux',k.muted,17)
   }
   if(id==='services'){
    const pts=[[106,263],[235,263],[385,133],[394,375],[559,216],[565,413]],prev=[0,1,1,2,3];
    prev.forEach((j,i)=>{
     const [u,v]=pts[j],[a,b]=pts[i+1],col=x>=temps[i]?k.c2:k.muted;
     line(u,v,a,b,col,x>=temps[i]?6:3);tag((u+a)/2,(v+b)/2-12,temps[i]-(temps[j-1]||0),col)
    });
    pts.forEach(([u,v],i)=>{
     const col=i===0?k.c1:x>=temps[i-1]?k.c2:k.muted;
     badge(u,v,col,12);house(u,v-15,col,.85);txt(u,v+39,i?'ABCDE'[i-1]:'Centre',col)
    });
    txt(330,505,'En vert · trajet dans le délai choisi',k.c2,18)
   }
  }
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
   c.formula.querySelector('#bilan').textContent=active&&x===defis[id][0]?'Bravo · '+defis[id][1]:cfg.identity;
  };
 };
 cfg.render=function(c,s){
  const x=cap(s.x),key=x+'-'+c.step();
  if(this.key!==key){this.key=key;this.update(x,c.step()===5)}
 };
 carnet(cfg);
}
