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
    dialog.querySelector('p').textContent=descr;
  };
}
function illustrer(c,o,id){
 const k=c.col;
 const add=(g,tag,attrs)=>c.el(g,tag,{'pointer-events':'none',...attrs});
 const ring=(g,r,stroke,w,fill='none',opacity=1)=>add(g,'circle',{r,stroke,'stroke-width':w,fill,opacity});
 const path=(g,d,stroke,w,opacity=1)=>add(g,'path',{d,stroke,'stroke-width':w,opacity,fill:'none','stroke-linecap':'round'});
 const group=(g,transform='')=>add(g,'g',{transform});
 if(id==='engrenages'){
  const layer=c.layer('engrenages');
  const hubs=[0,1,2].map(()=>{
   const hub=group(layer);
   layer.children[2].after(hub);
   ring(hub,84,k.bg,2,'none',.75);
   ring(hub,75,k.panel,1.3,k.bg,.22);
   ring(hub,32,k.bg,2.4,'none',.6);
   for(let i=0;i<6;i++){
    const slot=group(hub,'rotate('+(i*60+8)+')');
    const cut=group(slot,'translate(54 0)');
    ring(cut,15,k.ink,1.2,k.bg,.94);
    path(cut,'M-12 0A12 12 0 0 1 11 -4',k.muted,2,.75);
    const bolt=group(slot,'rotate(30) translate(26 0)');
    ring(bolt,3.8,k.bg,1,k.ink,.65);
   }
   return hub;
  });
  o.usinage=data=>data.forEach(([x,y,r,a,v],i)=>{
    c.set(hubs[i],{transform:'translate('+x+' '+y+') rotate('+(-a*180/Math.PI)+') scale('+r/100+')',opacity:r<70?0:v});
  });
 }
 if(id==='velo'){
  const plate=group(o.plateau,'translate(175 260)');
  ring(plate,59,k.c1,1.7);
  for(let i=0;i<6;i++){
   const bolt=group(plate,'rotate('+i*60+') translate(36 0)');
   ring(bolt,5,k.muted,1.5,k.panel);
   path(bolt,'M-2 0H2',k.ink,1.4);
  }
  const wheel=group(o.spokes,'translate(500 265)');
  for(let i=0;i<24;i++)path(group(wheel,'rotate('+15*i+')'),'M79 -1L83 1',k.bg,1.8,.72);
 }
}
