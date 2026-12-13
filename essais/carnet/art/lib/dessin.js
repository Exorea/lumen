function melange(a,b,t){
  return 'color-mix(in srgb, '+a+', '+b+' '+Math.max(0,Math.min(100,t*100))+'%)';
}
function agrandir(){
  const target=document.getElementById('results');
  target.innerHTML='<button id="loupe" type="button" aria-haspopup="dialog">⤢  Agrandir l’image</button>';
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
    dialog.querySelector('p').textContent=[descr,document.getElementById('legende')?.textContent].filter(Boolean).join(' · ');
  };
}
function illustrer(){}