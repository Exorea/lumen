(()=>{
 const $=s=>document.querySelector(s);
 const stage=$('#vm-stage'),header=document.createElement('section');
 header.className='lesson';
 header.innerHTML='<small></small><h1></h1><p></p><button id="explore" type="button"></button>';
 stage.before(header);
 header.querySelector('h1').textContent=$('.lt-path b').textContent;
 header.querySelector('p').textContent=document.body.dataset.question;
 const btn=$('#explore');
 function update(){
  const index=VM.ctx.step();
  header.querySelector('small').textContent=document.body.dataset.topic+' · Étape '+(index+1)+' sur '+VM.count;
  btn.textContent=index===VM.count-1?'Revoir les étapes':'Manipuler';
 }
 btn.onclick=()=>VM.goto(VM.ctx.step()===VM.count-1?0:VM.count-1);
 addEventListener('vm-step',update);update();
 $('#vm-caption').setAttribute('aria-live','polite');
})();
