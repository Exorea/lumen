function melange(a,b,t){
  return 'color-mix(in srgb, '+a+', '+b+' '+Math.max(0,Math.min(100,t*100))+'%)';
}
function agrandir(){
  const target=document.getElementById('results');
  target.innerHTML='<button id="loupe" type="button" aria-haspopup="dialog">⤢  Agrandir le schéma</button>';
  const dialog=document.createElement('dialog');
  dialog.id='detail';
  dialog.setAttribute('aria-label','Schéma agrandi');
  dialog.innerHTML='<form method="dialog"><strong></strong><button type="button" aria-pressed="false">Zoom +</button><button>Fermer ×</button></form><div class="lecture"><svg role="img" viewBox="0 0 660 540"><use href="#vm-scene"/></svg></div><p></p>';
  document.body.append(dialog);
  const title=document.querySelector('h1').textContent;
  dialog.querySelector('strong').textContent=title;
  const svg=dialog.querySelector('svg'),area=dialog.querySelector('.lecture'),zoom=dialog.querySelector('button');
  svg.setAttribute('aria-label',title);
  function magnify(on){
    area.classList.toggle('grand',on);
    zoom.setAttribute('aria-pressed',String(on));
    zoom.textContent=on?'Vue entière':'Zoom +';
    area.scrollTo((area.scrollWidth-area.clientWidth)/2,(area.scrollHeight-area.clientHeight)/2);
  }
  zoom.onclick=()=>magnify(!area.classList.contains('grand'));
  target.firstChild.onclick=()=>{
    if(document.getElementById('vm-play').getAttribute('aria-label')==='Mettre en pause')document.getElementById('vm-play').click();
    const box=document.getElementById('vm-svg').getAttribute('viewBox');
    svg.setAttribute('viewBox',box);
    svg.style.aspectRatio=box.split(' ').slice(2).join(' / ');
    dialog.showModal();magnify(false);
    const descr=document.getElementById('note').textContent;
    svg.setAttribute('aria-label',title+' · '+descr);
    const extra={
      'cellule':VM.ctx.step()>=3?'Les petits ovales orangés aux replis internes sont des mitochondries. Le point foncé au cœur du noyau représente le nucléole.':'',
      'ventilation-pulmonaire':'Les branches les plus fines se terminent par des groupes d’alvéoles. Le détail à droite montre une alvéole entourée de capillaires.',
      'double-circulation':'Les petits clapets entre oreillettes et ventricules représentent les valves qui limitent le reflux sanguin.',
      'respiration-cellulaire':'La membrane interne de la mitochondrie forme des replis appelés crêtes. Ils augmentent sa surface.',
      'digestion':'Les villosités et leur bordure de microvillosités augmentent la surface d’absorption.',
      'eruption-volcanique':'Les bandes sur les flancs représentent des dépôts accumulés au fil des éruptions.',
      'photosynthese':'Les petits empilements à l’intérieur des chloroplastes sont des thylakoïdes. Leurs membranes contiennent de la chlorophylle.',
      'mitose':'Les fibres du fuseau se déploient à partir des deux pôles de la cellule.',
      'cycle-menstruel':'Les petits cercles en périphérie de l’ovaire représentent des follicules à différents stades.'
    };
    dialog.querySelector('p').textContent=extra[location.pathname.split('/').pop().split('.')[0]]||descr;
  };
}
// Les ajouts vectoriels partagent les coordonnées et la palette de la scène.
function illustrer(c,o,id){
 const k=c.col,random=VM.rng(431),live=[];
 const layer=name=>c.svg.querySelector('#L-'+name);
 const add=(g,tag,a)=>c.el(g,tag,{'pointer-events':'none',...a});
 const group=(parent,transform='',opacity=1)=>add(parent,'g',{transform,opacity});
 const line=(g,d,stroke,w=2,opacity=1,fill='none')=>add(g,'path',{d,stroke,'stroke-width':w,opacity,fill,'stroke-linejoin':'round','stroke-linecap':'round'});
 const oval=(g,cx,cy,rx,ry,fill,opacity=1,stroke='none',w=1.5)=>add(g,'ellipse',{cx,cy,rx,ry,fill,opacity,stroke,'stroke-width':w});
 const defs=add(c.svg,'defs',{});
 function paint(name,colors,radial=false){
  const grad=add(defs,radial?'radialGradient':'linearGradient',{id:'sv-'+name,...(radial?{cx:'.35',cy:'.27',r:'.8'}:{x2:'.2',y2:'1'})});
  colors.forEach((v,i)=>add(grad,'stop',{offset:i/(colors.length-1),'stop-color':v}));
  return 'url(#sv-'+name+')';
 }
 function overlay(el,name,color,strata=false){
  const pat=add(defs,'pattern',{id:name,width:75,height:47,patternUnits:'userSpaceOnUse'});
  if(strata)line(pat,'M0 10Q18 6 37.5 10T75 10M0 32Q18 28 37.5 32T75 32M24 10L32 31 M56 33L61 47',color,1.8,.39);
  for(let i=0;i<14;i++)oval(pat,random()*75,random()*47,random()*1.8+.6,random()+.5,color,.18+random()*.17);
  const clip=add(defs,'clipPath',{id:name+'-clip'}),shape=el.cloneNode(false);
  shape.removeAttribute('id');clip.append(shape);
  const details=add(el.parentNode,'rect',{width:655,height:538,fill:'url(#'+name+')','clip-path':'url(#'+name+'-clip)'});
  el.after(details);
  let prev;
  live.push(()=>{const d=el.getAttribute('d');if(d!==prev){shape.setAttribute('d',d);prev=d}});
 }
 const nucleus=paint('noyau',[melange(k.acc,k.panel,.42),k.acc,melange(k.acc,k.ink,.3)],true);
 const membrane=paint('membrane',[k.c2,k.c4,k.c2]);
 function mito(g,x,y,angle){
  const m=group(g,'translate('+x+' '+y+') rotate('+angle+')',.83);
  line(m,'M-23 0C-22 -13 -10 -10 1 -11S26 -7 23 3S7 9 -3 10S-25 12 -23 0Z',k.c1,2.4,.95,k.panel);
  line(m,'M-19 1Q-14 -12 -12 0T-5 0T2 0T9 0T17 1',k.c1,2.3);
 }
 function pores(g,x,y,r,n){
  for(let i=0;i<n;i++){
   const a=2*Math.PI*i/n;
   oval(g,x+r*Math.cos(a),y+r*Math.sin(a),2.3,2.3,k.panel,.95,k.c4,1);
  }
 }
 if(id==='cellule'){
  const organ=o.g1d.querySelector('ellipse');
  const liver=group(o.g1d);organ.after(liver);organ.remove();
  line(liver,'M190 288Q180 194 255 180Q297 165 368 189Q417 201 481 199Q505 227 456 268Q424 293 364 294Q339 319 308 318L227 354Q184 366 190 288Z',k.c1,4,1,melange(k.c1,k.panel,.24));
  line(liver,'M353 187Q330 214 352 251M365 292Q385 302 404 290M218 313Q237 280 271 293T333 299',k.c1,3,.8);
  o.g1d.querySelector('text').textContent='foie';
  const g=o.g3d,org=group(g);
  o.cyto.after(org);
  overlay(o.cyto,'cytoplasme',k.c2);
  c.set(o.vacuole,{fill:melange(k.panel,k.c2,.34),'fill-opacity':1});
  o.memb.setAttribute('stroke',membrane);
  o.noyau.setAttribute('fill',nucleus);
  for(const [x,y,a] of [[224,369,46],[407,380,-24],[285,162,-18],[445,310,69]] )mito(org,x,y,a);
  const centre=group(g);o.noyau.after(centre);
  oval(centre,0,0,49,49,'none',.74,k.panel,2);
  oval(centre,10,-7,14,14,k.ink,.54,k.bg,2);
  for(let i=0;i<8;i++){
   const p=group(centre,'rotate('+45*i+')');
   line(p,'M-6 28q-8 12 2 11t3 -10q8 -8 12 5',k.panel,2,.56);
  }
  pores(centre,0,0,54,18);
  const plastids=o.chloro.map(e=>{
   const g2=group(g,e.getAttribute('transform'));e.after(g2);
   for(const dx of [-8,0,8])for(let i=-1;i<=1;i++)line(g2,'M'+(+e.getAttribute('cx')+dx-2)+' '+(+e.getAttribute('cy')+3*i)+'h4',k.bg,1.6,.8);
   return g2
  });
  const apparatus=group(org,'translate(235 248) rotate(-23)');
  for(let i=0;i<5;i++)line(apparatus,'M'+(3*i)+' 0q-14 20 2 40',k.acc,2.4,.7);
  live.push(()=>{
   const at=a=>o.noyau.getAttribute(a);
   centre.setAttribute('transform','translate('+at('cx')+' '+at('cy')+') scale('+at('r')/55+')');
   const a=+o.chloro[0].getAttribute('opacity');
   apparatus.setAttribute('opacity',1-a);
   plastids.forEach(g=>g.setAttribute('opacity',a));
  });
 }
 if(id==='ventilation-pulmonaire'){
  const T=layer('thorax'), branches=group(T);
  const lung=[...T.querySelectorAll('text')].find(t=>t.textContent==='poumon');
  c.set(lung,{x:65,y:312,stroke:k.bg,'stroke-width':5,'paint-order':'stroke'});
  line(T,'M98 307L150 293',k.ink,1.6);
  o.lungR.after(branches);
  for(const sign of [-1,1]){
   const g=group(branches,'translate(230 152) scale('+sign+' 1)');
   line(g,'M44 0 Q68 45 53 130 L61 211',k.bg,10,.89);
   line(g,'M44 0 Q68 45 53 130 L61 211',k.c2,5,.9);
   for(let j=0;j<7;j++){
    const a=20+j*27+random()*9,left=j%2===1,x=left?32+random()*6:70+random()*5;
    line(g,'M55 '+a+' Q'+x+' '+(a-8)+' '+x+' '+(a+19),k.bg,4,.9);
    for(const dir of [-1,1]){
     line(g,'M'+x+' '+(a+9)+'l'+dir*9+' 18',k.bg,2.6,.92);
     for(let n=0;n<4;n++){
      const angle=n*1.7;
      oval(g,x+dir*9+Math.cos(angle)*4.3,a+30+Math.sin(angle)*4.3,3.7,4.1,k.c2,.71,k.panel,.9);
     }
    }
   }
  }
  const trees=[...branches.children];
  live.push(()=>{for(const [i,lung] of [o.lungL,o.lungR].entries()){
   const box=lung.getBBox(),scale=(box.height-40)/240;
   trees[i].setAttribute('transform','translate(230 152) scale('+(i?1:-1)*Math.min(1.09,box.width/86)+' '+scale+')');
  }});
  for(let y=42;y<91;y+=8)line(T,'M221 '+y+'q9 5 18 0',k.c4,2.8,.75);
  const Z=layer('zoom'),alveole=Z.querySelector('circle:nth-of-type(4)');
  const x=+alveole.getAttribute('cx'),y=+alveole.getAttribute('cy'),r=+alveole.getAttribute('r');
  const wall=group(Z);alveole.after(wall);
  for(let i=0;i<26;i++){
   const g=group(wall,'translate('+x+' '+y+') rotate('+360*i/26+')');
   oval(g,r-4,0,4,Math.PI*r/26,k.c2,.42,k.c2,1.2);
   if(i%3===0)oval(g,r-4,0,2.5,4,k.c2,.85);
  }
 }
 if(id==='digestion'){
  const T=layer('tube'),Z=layer('zoom');
  const colon=T.querySelectorAll('path')[1];
  const folds=group(T);colon.after(folds);
  for(let i=9;i<colon.getTotalLength()-2;i+=14){
   const a=colon.getPointAtLength(i),b=colon.getPointAtLength(i+1);
   const p=group(folds,'translate('+a.x+' '+a.y+') rotate('+Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+')');
   line(p,'M0 -8Q-4 0 0 8',k.panel,2,.64);
  }
  for(let j=0;j<4;j++)line(T,'M'+(162+j*6)+' 203q'+(6+9*j)+' 39 15 73q4 21 29 24',k.c2,2,.6);
  for(const e of [...Z.querySelectorAll('line[stroke-width="26"]')]){
   const x=+e.getAttribute('x1');
   for(const side of [-1,1])for(let y=319;y<390;y+=8){
    oval(Z,x+side*9,y,3.8,3.4,k.panel,.6);
    line(Z,'M'+(x+side*13)+' '+y+'l'+side*4+' -2',k.c2,1.6);
   }
   for(let a=0;a<=180;a+=15)line(Z,'M'+x+' 318m'+13*Math.cos(a*Math.PI/180)+' '+(-13*Math.sin(a*Math.PI/180))+'l'+5*Math.cos(a*Math.PI/180)+' '+(-5*Math.sin(a*Math.PI/180)),k.c2,1.8);
  }
 }
 if(id==='double-circulation'){
  const H=layer('coeur'),G=layer('organes');
  const wall=H.querySelector('path');
  wall.setAttribute('fill',paint('myocarde',[k.panel,melange(k.c1,k.panel,.79)]));
  for(const [x,col] of [[295,k.c4],[385,k.c1]]){
   const valve=group(H,'translate('+x+' 277)');
   line(valve,'M-18 -9Q-5 -7 -4 7 M18 -9Q5 -7 4 7',col,4);
   line(valve,'M-4 7L-18 37 M4 7L18 37',col,1.8,.68);
   for(let i=0;i<4;i++)line(valve,'M-20 '+(28+i*5)+'q8 6 12 0M20 '+(28+i*5)+'q-8 6 -12 0',col,1.6,.47);
  }
  const cap=paint('capillaires',[k.c1,k.c4]);defs.lastChild.setAttribute('x1','1');defs.lastChild.setAttribute('x2','0');defs.lastChild.setAttribute('y2','0');
  for(let y=430;y<=470;y+=8)line(G,'M260 450C300 '+y+' 304 '+y+' 338 '+y+'S380 '+y+' 420 450',cap,2,.63);
  for(const x of [309,371])for(let i=-1;i<2;i++)line(G,'M'+x+' 84q'+(22*i)+' 15 '+(12*i)+' 43',k.c2,2,.7);
 }
 if(id==='photosynthese'){
  const leaf=layer('leaf'),g=group(leaf);
  leaf.firstChild.after(g);
  for(let i=0;i<13;i++){
   const x=75+i*41;
   const h=48+random()*30;
   add(g,'rect',{x,y:174,width:38,height:h,rx:14,fill:k.good,'fill-opacity':.07,stroke:k.good,'stroke-opacity':.3,'stroke-width':1.6});
   for(let j=0;j<3;j++)oval(g,x+8+random()*22,184+random()*(h-18),5,3,k.good,.27);
   oval(g,x+15,399+8*Math.sin(i),19,11,k.good,.1,k.good);
  }
  for(const organ of layer('org').querySelectorAll('ellipse[rx="46"]')){
   const p=group(organ.parentNode);
   for(const [x,y] of [[-18,-6],[14,8],[0,-14]])for(let j=-1;j<2;j++)line(p,'M'+(x-8)+' '+(y+3*j)+'h16',k.good,1.8);
   line(p,'M-12 -6L8 6M2 -10L13 5',k.good,1.5);
  }
 }
 if(id==='respiration-cellulaire'){
  const g=layer('fig').querySelector('g[clip-path]');
  g.replaceChildren();
  for(let i=0;i<9;i++){
   const x=-104+i*26,sign=i%2?1:-1,y=78*Math.sqrt(1-x*x/17424);
   const p=group(g,'translate('+(340+x)+' 270) scale(1 '+sign+')');
   line(p,'M-8 '+(-y-8)+'Q-1 -34 -6 2T0 33Q10 35 6 1T8 '+(-y-8),k.acc,2.7,.91,melange(k.acc,k.panel,.8));
   for(let j=0;j<5;j++)oval(p,10,-22+j*11,2.1,2.1,k.acc,.65);
  }
  for(let i=0;i<65;i++){
   const a=2*Math.PI*random(),r=151+random()*37;
   oval(layer('fig'),340+r*Math.cos(a),270+r*Math.sin(a),1.9,1.9,k.c4,.34);
  }
 }
 if(id==='mitose'||id==='meiose'){
  overlay(o.mf||o.mem,'plasma',k.c4);
  const poles=id==='mitose'?[o.poleL,o.poleR]:[...o.pol1,...(o.pol2||[])];
  for(const pole of poles){
   const g=group(pole.parentNode);pole.before(g);
   for(let i=0;i<12;i++)line(group(g,'rotate('+i*30+')'),'M6 0Q15 1 23 5',k.c3,1.9,.76);
   live.push(()=>{
    g.setAttribute('transform','translate('+(pole.getAttribute('cx')||0)+' '+(pole.getAttribute('cy')||0)+')');
    g.setAttribute('opacity',pole.getAttribute('opacity')||1);
   });
  }
 }
 if(id==='adn'){
  pores(o.nucG,340,120,59,20);
  oval(o.nucG,340,120,54,54,'none',.75,k.c4);
  for(const e of layer('helix').querySelectorAll('path')){
   if(+e.getAttribute('stroke-width')<3)continue;
   const trace=e.cloneNode();trace.removeAttribute('id');
   c.set(trace,{stroke:k.bg,'stroke-width':1.7,'stroke-dasharray':'2 7',opacity:.68});
   e.after(trace);
  }
 }
 if(id==='cycle-menstruel'||id==='fecondation-divisions'){
  const g=layer('ovaire');
  if(id==='cycle-menstruel'){
   for(const [x,y,r] of [[143,221,12],[117,271,7],[139,336,16],[179,368,9],[225,361,12],[261,323,17],[236,207,9],[190,196,6]]){
    oval(g,x,y,r,r,k.panel,.77,k.c4,2);
    oval(g,x+1,y,r*.54,r*.54,k.c4,.7);
   }
   const uter=layer('uterus'),fibres=group(uter);o.rulesWall.after(fibres);
   for(let i=0;i<12;i++){
    const x=465+i*9;
    line(fibres,'M'+x+' 166q-8 9 0 16t0 17M'+x+' 368q8 -9 0 -16t0 -17',k.c1,2,.56);
   }
  }else{
   const tubes=layer('tubes');
   const lining=tubes.querySelectorAll('path')[2].cloneNode();
   c.set(lining,{stroke:k.c1,'stroke-width':51,'stroke-dasharray':'1 5',opacity:.6});tubes.querySelectorAll('path')[2].before(lining);
   for(const [x,y] of [[568,100],[588,122],[572,138]])oval(g,x,y,8,8,'none',.72,k.panel);
  }
 }
 if(id==='reflexe-myotatique'){
  const f=group(layer('leg'));o.muscle.after(f);
  for(let i=0;i<7;i++)line(f,'M91 191Q173 '+(104+12*i)+' 288 191',k.panel,1.9,.6);
  const z=layer('zoom'),grey=group(z);z.querySelector('ellipse').after(grey);
  for(const s of [-1,1])line(group(grey,'translate(525 165) scale('+s+' 1)'),'M0 -7C16 -8 24 -43 34 -43C46 -40 25 -17 23 -4C24 10 54 32 35 38C15 44 14 7 0 6Z',k.muted,1.5,.4,k.muted);
  oval(grey,525,165,4,4,k.bg);
 }
 if(id==='contraction-musculaire'){
  for(const actin of [o.aUL,o.aLL,o.aUR,o.aLR]){
   const g=group(layer('fig'));actin.after(g);
   for(let j=0;j<20;j++)oval(g,j*8+4,Math.sin(j*1.6)*2,4.4,4.4,k.c2,1,k.bg,.95);
   live.push(()=>{
    const x=+actin.getAttribute('x1'),x2=+actin.getAttribute('x2');
    g.setAttribute('transform','translate('+Math.min(x,x2)+' '+actin.getAttribute('y1')+')');
   });
  }
 }
 if(id==='immunite-adaptative'||id==='cancer-clonal'){
  for(const e of c.svg.querySelectorAll('#L-bg circle[r="18"],#L-dyn circle[r="15"],#L-tumeur circle[r="5"]')){
   const col=e.getAttribute('fill');
   e.setAttribute('fill',paint('cell-'+(id==='cancer-clonal'?'clone':e.getAttribute('r'))+'-'+Math.round(random()*1e8),[k.panel,col,col,melange(col,k.ink,.4)],true));
   if(id==='immunite-adaptative'){
    const n=oval(e.parentNode,-3,1,8,9,k.ink,.52,k.bg,1);e.after(n);
   }
  }
 }
 if(id==='chaine-alimentaire'){
  const f=o.foxG,r=o.rabbitG;
  line(f,'M485 192Q510 207 517 184L537 206L526 220L508 204L485 207Z',k.panel,1,.83,k.panel);
  line(f,'M492 166L489 155L501 168 M509 169L516 156L517 170',k.ink,1,.75,k.ink);
  line(f,'M515 181Q528 194 550 190T586 200',k.bg,2,.52);
  oval(f,468,200,4,3,k.ink);
  line(f,'M526 229l-4 9h12 M566 229l-3 9h10',k.ink,4);
  line(r,'M364 358q14 27 36 31 M410 388q-20 -19 6 -29',k.panel,3,.78);
  line(r,'M353 330l-4 -16M364 329l3 -18',k.panel,3,.74);
  for(const y of [345,350,355])line(r,'M348 350L333 '+y,k.muted,1.4);
  for(let i=0;i<6;i++)line(o.plantG,'M'+(104+i*17)+' 412q-19 -16 -18 -29q19 10 18 29',k.good,2,.65,k.good);
 }
 if(id==='jour-nuit'){
  const grid=group(layer('terre'));o.cont.before(grid);
  for(const r of [44,90,137,172])oval(grid,360,270,r,r,'none',.4,k.panel,1.8);
  for(let i=0;i<12;i++)line(group(grid,'translate(360 270) rotate('+i*30+')'),'M0 0H194',k.panel,1.4,.36);
  for(const coast of o.cont.children)c.set(coast,{stroke:k.panel,'stroke-width':1.5,'stroke-opacity':.7});
  oval(grid,360,270,24,24,k.panel,.8);
 }
 if(id==='saisons'){
  const grid=group(o.earthG,'rotate(-23.5)');o.earthG.firstChild.after(grid);
  for(const dy of [-18,0,18])oval(grid,0,dy,Math.sqrt(36*36-dy*dy),4,'none',.68,k.panel);
  oval(grid,0,0,16,35,'none',.6,k.panel);
 }
 if(id==='phases-lune'){
  const g=group(o.phaseLit.parentNode);
  for(const [x,y,r] of [[-29,-28,18],[-10,-10,11],[15,-37,14],[29,7,11],[-30,29,9],[4,47,14],[43,-17,5]]){
   oval(g,576+x,290+y,r,r,k.ink,.17,k.muted,2);
   line(g,'M'+(576+x-r)+' '+(290+y)+'q0 '+(-r)+' '+r+' '+(-r),k.bg,2,.55);
  }
 }
 if(id==='cycle-eau'){
  const scene=layer('scene'),g=group(scene);
  scene.querySelector('rect').after(g);
  line(g,'M265 375L359 308L410 325L517 186L553 226L582 206L637 306V362L265 375Z',k.c4,2,.25,k.c4);
  line(g,'M454 267L517 186L553 226L580 207L605 252L570 235L550 251L506 228L495 249Z',k.c4,1.6,.86,k.panel);
  line(g,'M295 374Q352 300 425 344T632 286V361Z',k.good,2,.31,k.good);
  for(const [x,y] of [[332,352],[353,343],[542,340],[564,332],[602,316],[616,305]]){
   line(g,'M'+x+' '+y+'v-37',k.good,3,.65);
   for(let j=0;j<3;j++)line(g,'M'+(x-10+j*2)+' '+(y-6-j*9)+'l'+(10-j*2)+' -17l'+(10-j*2)+' 17Z',k.good,1,.83,k.good);
  }
  for(let i=0;i<3;i++)line(g,'M276 '+(383+i*16)+'q85 10 168 0t180 -2',k.c3,2,.54);
 }
 if(id==='eruption-volcanique'){
  const cone=layer('volcan').querySelector('path');
  cone.setAttribute('fill',paint('cone',[k.c3,k.muted,k.c1]));
  cone.setAttribute('fill-opacity',.34);
  const clip=add(defs,'clipPath',{id:'flanc'});clip.append(cone.cloneNode());
  const g=group(layer('volcan'));g.setAttribute('clip-path','url(#flanc)');cone.after(g);
  for(let i=0;i<11;i++)for(const sign of [-1,1]){
   const st=group(g,'translate(340 '+(234+i*21)+') scale('+sign+' 1)');
   line(st,'M8 0C70 25 113 149 253 207',i%2?k.c3:k.muted,6,.49);
   line(st,'M8 6C70 31 113 155 253 213',k.panel,2,.72);
  }
 }
 if(id==='datation-relative'){
  const beds=[...layer('strata').querySelectorAll('path')].slice(0,9);
  beds.forEach((bed,i)=>{
   const level=i%4;
   c.set(bed,{fill:[k.c4,k.c3,k.c2,k.c1][level],'fill-opacity':.12});
   overlay(bed,'strate'+i,[k.c4,k.c3,k.c2,k.c1][level],level%2===1);
  });
 }
 if(id==='erosion-paysages')overlay(layer('clip').querySelector('path'),'roche',k.bg,true);
 if(id==='dorsale-subduction'){
  const g=layer('fig');
  for(const e of g.querySelectorAll('path[d^="M478"]'))overlay(e,'plaque'+e.getAttribute('d').length+Math.round(random()*1000),k.bg,true);
  for(let y=148;y<190;y+=16)line(g,'M53 '+y+'q24 -6 48 0t48 0m118 0q24 -6 48 0t48 0',k.panel,1.8,.33);
 }
 if(id==='ondes-sismiques-globe'){
  const g=layer('globe'),rings=group(g);g.firstChild.after(rings);
  for(let r=135;r<220;r+=17)oval(rings,340,270,r,r,'none',.28,k.c4,1.4);
  for(let i=0;i<26;i++)line(group(rings,'translate(340 270) rotate('+360*i/26+')'),'M0 204v14',k.c3,2,.58);
 }
 if(id==='selection-naturelle'){
  const trunk=layer('tronc'),g=group(trunk);o.tronc.after(g);
  for(let i=0;i<30;i++){
   const x=272+random()*132,y=58+random()*287;
   line(g,'M'+x+' '+y+'q-8 26 0 56t-3 44',i%2?'#241814':'#ffe5ae',1.8,.22);
  }
  trunk.append(o.labTronc);
  for(const t of [o.labPop,...layer('legende').querySelectorAll('text'),layer('oiseau').querySelector('text')])c.set(t,{fill:'#fff8e6',stroke:'#183622','stroke-width':4,'paint-order':'stroke'});
  for(const a of c.svg.querySelectorAll('ellipse[rx="10"][ry="13"]')){
   const x=+a.getAttribute('cx');
   line(a.parentNode,'M0 -3Q'+x+' -9 '+1.52*x+' -15 M0 4L'+x+' 10',a.getAttribute('stroke'),1.4,.74);
  }
 }
 if(id==='regulation-glycemie'){
  const [pancreas,liver]=layer('organs').querySelectorAll('path');
  c.set(pancreas,{d:'M100 462Q108 444 127 451Q137 443 150 451Q161 446 170 453Q190 447 203 455Q220 453 232 461Q253 460 260 470Q260 481 240 480Q225 494 214 488Q190 500 168 493Q157 498 141 494Q112 518 100 495Z',stroke:k.c3,fill:melange(k.panel,k.c3,.18)});
  c.set(liver,{d:'M383 481Q384 447 428 442Q460 438 485 451L531 454Q555 456 533 475Q510 494 478 491Q451 507 399 511Q378 509 383 481Z',stroke:k.c1,fill:melange(k.panel,k.c1,.18)});
  line(layer('organs'),'M474 448q-7 11 4 16 M478 492l-5 -5',k.c1,2);
  overlay(pancreas,'lobules',k.c3);
 }
 if(id==='temps-reaction'){
  const g=layer('org'),brain=g.querySelector('ellipse');
  const folds=group(g);brain.after(folds);
  line(folds,'M230 121Q219 114 229 102Q228 94 240 94Q246 84 258 91Q271 85 277 96Q291 96 290 107Q290 118 278 119Q271 130 260 123L265 139L254 133Q244 139 234 130Z',k.c4,2.4,.94,melange(k.c4,k.panel,.2));
  line(folds,'M240 94q-6 10 5 10t11 11M258 91q-9 10 5 14t5 13M277 96q-12 9 -3 12t4 10M230 121q14 -9 16 6M235 130q11 -9 20 -4',k.c4,2,.8);
 }
 if(id==='domestication-ble'){
  for(const plant of o.plants){
   const stem=plant.wild.parentNode.querySelector('path');
   c.set(stem,{stroke:k.good,'stroke-width':2.7});
   for(const side of [-1,1]){
    const pos=stem.getPointAtLength(stem.getTotalLength()*(side===1?.37:.56));
    const blade=group(stem.parentNode,'translate('+pos.x+' '+pos.y+') scale('+side+' 1)');
    line(blade,'M0 0Q7 -28 30 -39Q14 -21 0 0',k.good,1.3,.73,k.good);
   }
   for(const ear of [plant.dom,plant.wild])for(const grain of ear.querySelectorAll('ellipse')){
    const x=+grain.getAttribute('cx'),y=+grain.getAttribute('cy');
    line(ear,'M'+x+' '+y+'l'+(x-plant.tx)*.9+' -18',grain.getAttribute('fill'),1.25,.8);
   }
  }
 }
 if(id==='gps-plaques'){
  const sea=group(layer('fig'));layer('fig').firstChild.after(sea);
  for(const sign of [-1,1])for(let n=1;n<7;n++){
   const x=330+sign*24*n;
   line(sea,'M'+x+' 130q-7 29 0 68t-2 90t6 74t-7 91',k.c4,2,.24);
  }
 }
 if(id==='carbone-14'){
  const bone=layer('os').querySelector('path');
  overlay(bone,'os',k.c3);
  const g=group(layer('os'));
  for(const sign of [-1,1]){
   const end=group(g,'translate(200 280) scale('+sign+' 1)');
   line(end,'M109 -45q12 -10 26 4t-14 40q33 24 11 44q-7 9 -30 -1',k.c3,2,.65);
   for(let j=0;j<5;j++)line(end,'M106 '+(-33+j*16)+'l15 -8l7 10l-18 7',k.c3,1.4,.46);
  }
 }
 if(id==='hardy-weinberg'||id==='derive-genetique'){
  // Le génotype reste lisible même si les teintes sont difficiles à distinguer.
  const diploid=id==='hardy-weinberg';
  const marks=o.circles.map(el=>{
   const t=add(el.parentNode,'text',{'font-size':diploid?13:15,'font-weight':700,'text-anchor':'middle',fill:k.bg,'dominant-baseline':'central'});
   return {el,t};
  });
  live.push(()=>{
   for(const {el,t} of marks){
    const fill=el.getAttribute('fill'),r=+el.getAttribute('r');
    c.set(t,{x:el.getAttribute('cx')||0,y:el.getAttribute('cy')||0,opacity:r<10?0:el.getAttribute('opacity')||1});
    t.textContent=diploid?(fill===k.c1?'AA':fill===k.c2?'Aa':'aa'):(fill===k.c1?'A':'a');
   }
  });
 }
 if(id==='replication-adn'||id==='transcription-traduction'){
  const enzymes=paint('enzyme',[melange(k.acc,k.panel,.36),k.acc,melange(k.ink,k.acc,.67)],true);
  for(const el of o.pols||[o.pol,o.ribS,o.ribL])el.setAttribute('fill',enzymes);
  if(id==='transcription-traduction'){
   const f=layer('fig'),env=group(f);
   f.firstChild.after(env);
   add(env,'rect',{x:46,y:46,width:588,height:198,rx:14,fill:k.c4,'fill-opacity':.035,stroke:k.c4,'stroke-opacity':.36,'stroke-width':1.5});
   for(const x of [115,230,345,460,575])for(const y of [43,247])oval(env,x,y,8,4,k.bg,.88,k.c4,1.3);
  }
 }
 if(id==='fecondation-diversite'){
  for(const e of layer('fig').querySelectorAll('circle[r="82"]')){
   const x=+e.getAttribute('cx'),y=+e.getAttribute('cy');
   oval(layer('fig'),x,y,76,76,'none',.48,k.c4,1.8);
   pores(layer('fig'),x,y,80,24);
  }
 }
 if(id==='immunite-vaccination'){
  for(const g of o.phagG){
   for(let i=0;i<6;i++)oval(g,10*Math.cos(i),10*Math.sin(i),1.9,1.9,k.panel,.75);
   line(g,'M-13 -6Q-25 -14 -18 -21 M-13 6Q-23 11 -23 2',k.c2,3);
  }
  for(const g of o.lbG)oval(g,-2,2,8,8,k.c3,.5,k.c3);
 }
 if(id==='depression-fronts'||id==='seismes-epicentre'){
  const map=layer(id==='depression-fronts'?'map':'bg'),grid=group(map);
  map.querySelector(':scope > rect').after(grid);
  for(let i=1;i<8;i++)line(grid,'M'+(60+70*i)+' 60V480',k.c4,1,.21);
  for(let i=1;i<6;i++)line(grid,'M60 '+(60+70*i)+'H620',k.c4,1,.21);
  if(id==='depression-fronts'){
   const rings=[...o.isoG.querySelectorAll('circle')];
   for(const ring of rings.reverse())c.set(ring,{fill:k.c4,'fill-opacity':.046});
  }
 }
 if(id==='meteo-climat'){
  const g=group(layer('graph'));layer('graph').prepend(g);
  for(let n=0;n<6;n++)add(g,'rect',{x:110,y:84+n*352/6,width:518,height:352/6,fill:n<3?k.c1:k.c4,opacity:.025+.028*Math.abs(2.5-n)});
 }
 if(id==='phylogenie'){
  const paths=layer('branches').querySelectorAll('line');
  for(const e of paths)c.set(e,{stroke:k.c4,'stroke-opacity':.66,'stroke-linecap':'round'});
  for(const n of layer('nodes').querySelectorAll('circle'))c.set(n,{stroke:k.bg,'stroke-width':2,r:7});
 }
 if(id==='cycle-carbone'){
  const g=layer('reservoirs');
  for(const x of [79,215]){
   line(g,'M'+x+' 331v-25',k.good,2);
   for(const sign of [-1,1])line(g,'M'+x+' 321q'+(12*sign)+' -3 '+(11*sign)+' -12q'+(-11*sign)+' 2 '+(-11*sign)+' 12',k.good,1,.8,k.good);
  }
  for(const y of [410,418,426,434])for(const x of [213,407])line(g,'M'+x+' '+y+'q4 -4 9 0t9 0t9 0t9 0',k.c2,1.8,.74);
  for(const x of [216,406])line(g,'M'+x+' 88q0 -8 8 -8q8 -20 20 0q13 -2 12 9Z',k.c4,2,.75,k.panel);
  for(let i=0;i<3;i++)line(g,'M490 '+(332+i*5)+'q24 -6 52 -2t66 -1',k.acc,1.6,.7);
 }
 const sun=paint('soleil',['#fff5b9','#ffca54','#ef7937'],true);
 for(const e of c.svg.querySelectorAll('circle[fill="var(--c3)"]')){
  if(+e.getAttribute('r')>=16&&['pyramide-energies','jour-nuit','saisons','phases-lune','cycle-eau','chaine-alimentaire','effet-de-serre-climat'].includes(id))e.setAttribute('fill',sun);
 }
 if(live.length){
  let key;
  return (ctx,state)=>{
   const next=Object.values(state).join('|');
   if(next!==key){for(const update of live)update();key=next}
  };
 }
}
