// Adaptateur pour les fiches avec une figure et une explication par étape.
function carnet(cfg){
  const $=id=>document.getElementById(id);
  const last=cfg.steps.length-1;
  if(!cfg.notebook)cfg.split=false;
  else {
    document.documentElement.classList.add('notebook');
    cfg.notes=cfg.steps.map((s,i)=>[s.caption.replace(/^À toi : /,'').replace(/^./,x=>x.toUpperCase()).replace(/\.$/,''),cfg.guidance[i]]);
    cfg.notes[last][0]='À toi de créer';
    if(cfg.notes[last][0].toLowerCase().includes('glisse')||cfg.notes[last][0].toLowerCase().includes('déplace'))cfg.notes[last][0]='À toi de créer';
    cfg.results=()=>'';
    cfg.hint=cfg.hint?.replace(/^✋\s*/, '').replace(/^./,x=>x.toUpperCase());
  }
  // Lors d’un accès direct, présenter immédiatement la figure demandée.
  const start=new URLSearchParams(location.search).get('step');
  if(start!==null&&Number(start)===last)cfg.steps[last].tween=1;
  cfg.steps.forEach((s,i)=>{s.caption=cfg.notes[i][0];delete s.tag});
  // Un changement de palette ne doit pas réinitialiser la simulation.
  if(document.documentElement.dataset.theme){
    const setup=cfg.setup;
    cfg.setup=function(ctx){
      for(const key of Object.keys(ctx.col))ctx.col[key]='var(--'+(key==='acc'?'accent':key)+')';
      setup?.call(this,ctx);
      this.planche=illustrer(ctx,this,cfg.slug);
    };
  }
  VM.run(cfg);
  const stage=$('vm-stage');
  document.querySelector('.lt-path').innerHTML='<a href="../../index.html">✳ Lumen</a><i>·</i><a href="../index.html">Arts plastiques</a>';
  document.querySelector('.lt-acts').insertAdjacentHTML('beforeend','<button id="explore">Manipuler</button>');
  $('explore').onclick=()=>VM.goto(VM.ctx.step()===last?0:last);
  stage.insertAdjacentHTML('afterbegin','<div class="heading"><div><small>'+cfg.subject+'</small><h1>'+cfg.title+'</h1><p>'+cfg.question+'</p></div><div class="identity">'+cfg.identity+'</div></div><div class="spread"><div id="paper"></div><div id="margin"></div></div>');
  $('paper').append($('vm-svg'));
  $('margin').append($('vm-stage-head'));
  $('vm-caption').setAttribute('role','heading');
  $('vm-caption').setAttribute('aria-level','2');
  $('margin').insertAdjacentHTML('beforeend','<p id="note" aria-live="polite"></p><div id="results"></div>');
  if(cfg.notebook){
    
    $('vm-hint').setAttribute('role','note');
  }else $('margin').append($('vm-formula'));

  agrandir();
  let previous;
  function update(){
    const i=VM.ctx.step(), state=VM.ctx.state;
    if(previous===i)return;
    previous=i;
    $('note').textContent=cfg.notes[i][1];
    $('explore').textContent=i===last?'Revoir les étapes':'Manipuler';
    $('vm-formula').hidden=!cfg.formula||('formula' in state&&!cfg.steps.slice(0,i+1).reduce((v,s)=>s.state?.formula??v,cfg.base.formula));
    if(cfg.notebook)$('vm-hint').hidden=i!==last||!cfg.hint;
  }
  const render=cfg.render;
  cfg.render=(...args)=>{render?.call(cfg,...args);cfg.planche?.(...args);update()};
  update();
}

function atelier(cfg){
 const {slug,theme,question,notes}=window.fiche;
 const planche={...cfg,slug,notebook:true,split:false,subject:theme+' · Cycle 4',level:'Cycle 4',identity:'',question,guidance:notes};
 carnet(planche);
 afficherCredits(planche);
 document.querySelector('.identity').remove();
 document.getElementById('vm-deep').textContent='Atelier et œuvres →';
}
function afficherCredits(cfg){
 const credits=[...document.querySelectorAll('#vm-scene text')].filter(e=>Number(e.getAttribute('y'))>=480&&e.textContent.length>42);
 if(!credits.length)return;
 const legende=document.createElement('p');
 legende.id='legende';
 document.getElementById('note').after(legende);
 for(const e of credits)e.style.display='none';
 function actualiser(){
  const courant=credits.filter(e=>{
   for(let p=e.parentElement;p&&p.id!=='vm-scene';p=p.parentElement){
    if(p.style.display==='none'||(p.hasAttribute('opacity')&&Number(p.getAttribute('opacity'))<.5))return false;
   }
   return true;
  }).map(e=>e.textContent).join(' · ');
  if(courant!==legende.textContent)legende.textContent=courant;
 }
 const render=cfg.render;
 cfg.render=(...args)=>{render(...args);actualiser()};
 actualiser();
}
