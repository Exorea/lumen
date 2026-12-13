// Adaptateur pour les fiches avec une figure et une explication par étape.
function carnet(cfg){
  const $=id=>document.getElementById(id);
  const last=cfg.steps.length-1;
  if(!cfg.notebook)cfg.split=false;
  else {
    document.documentElement.classList.add('notebook');
    cfg.notes=cfg.steps.map((s,i)=>[s.caption.replace(/^À toi : /,'').replace(/^./,x=>x.toUpperCase()).replace(/\.$/,''),cfg.guidance[i]]);
    if(cfg.notes[last][0].toLowerCase().includes('glisse')||cfg.notes[last][0].toLowerCase().includes('déplace'))cfg.notes[last][0]='À toi de vérifier';
    cfg.results=()=>'';
    cfg.hint=cfg.hint?.replace(/^✋\s*/, '').replace(/^./,x=>x.toUpperCase());
  }
  // Lors d’un accès direct, présenter immédiatement la figure demandée.
  const start=new URLSearchParams(location.search).get('step');
  if(start!==null&&Number(start)===last)cfg.steps[last].tween=1;
  cfg.steps.forEach((s,i)=>s.caption=cfg.notes[i][0]);
  // Un changement de palette ne doit pas réinitialiser la simulation.
  if(document.documentElement.dataset.theme){
    const setup=cfg.setup;
    cfg.setup=function(ctx){
      for(const key of Object.keys(ctx.col))ctx.col[key]='var(--'+(key==='acc'?'accent':key)+')';
      setup?.call(this,ctx);
    };
  }
  VM.run(cfg);
  const stage=$('vm-stage');
  document.querySelector('.lt-path').innerHTML='<a href="../../index.html">✳ Lumen</a><i>·</i><a href="../../index.html">Carnet de maths</a>';
  document.querySelector('.lt-acts').insertAdjacentHTML('beforeend','<button id="explore">Manipuler</button>');
  $('explore').onclick=()=>VM.goto(VM.ctx.step()===last?0:last);
  stage.insertAdjacentHTML('afterbegin','<div class="heading"><div><small>'+cfg.subject+'</small><h1>'+cfg.title+'</h1><p>'+cfg.question+'</p></div><div class="identity">'+cfg.identity+'</div></div><div class="spread"><div id="paper"></div><div id="margin"></div></div>');
  $('paper').append($('vm-svg'));
  $('margin').append($('vm-stage-head'));
  $('vm-caption').setAttribute('role','heading');
  $('vm-caption').setAttribute('aria-level','2');
  $('margin').insertAdjacentHTML('beforeend','<p id="note" aria-live="polite"></p><div id="results"></div>');
  if(cfg.notebook){
    $('margin').append($('vm-svg2'));
    $('vm-hint').setAttribute('role','note');
    $('vm-svg2').addEventListener('click',e=>{
      const button=$('vm-svg').querySelector('.trinome-scenario[tabindex="0"]');
      if(!button)return;
      const p=new DOMPoint(e.clientX,e.clientY).matrixTransform($('vm-svg2').getScreenCTM().inverse());
      const rect=button.getBBox();
      if(p.x>=rect.x&&p.x<=rect.x+rect.width&&p.y>=rect.y&&p.y<=rect.y+rect.height)
        button.dispatchEvent(new MouseEvent('click'));
    });
  }else $('margin').append($('vm-formula'));

  if(cfg.slider){
    const {name,values,prop}=cfg.slider;
    stage.insertAdjacentHTML('beforeend','<div id="adjust" hidden><label for="slide">'+name+' <output for="slide"></output></label><div><input id="slide" type="range" min="0" max="'+(values.length-1)+'"><div class="ticks">'+values.map(x=>'<span>'+x+'</span>').join('')+'</div></div></div>');
    $('slide').oninput=()=>{
      VM.ctx.stop(prop);
      VM.ctx.state[prop]=values[$('slide').value];
      update();
    };
  }
  let previous;
  function update(){
    const i=VM.ctx.step(), state=VM.ctx.state;
    const value=cfg.slider?Math.round(state[cfg.slider.prop]):Math.round(state.size||0);
    const key=i+'-'+value;
    if(previous===key)return;
    previous=key;
    $('note').textContent=cfg.notes[i][1];
    $('explore').textContent=i===last?'Revoir les étapes':'Manipuler';
    $('vm-formula').hidden=!cfg.formula||('formula' in state&&!cfg.steps.slice(0,i+1).reduce((v,s)=>s.state.formula??v,cfg.base.formula));
    if(cfg.notebook)$('vm-hint').hidden=i!==last||!cfg.hint;
    if(cfg.slider){
      $('adjust').hidden=i!==last;
      $('slide').value=cfg.slider.values.indexOf(value);
      $('slide').setAttribute('aria-valuetext',value);
      document.querySelector('output').value=value;
    }
    $('results').innerHTML=cfg.results(i,value);
    cfg.refresh?.(i,value);
  }
  const render=cfg.render;
  cfg.render=(...args)=>{render?.(...args);update()};
  update();
}
