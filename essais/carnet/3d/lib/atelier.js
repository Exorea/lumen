(()=>{
 const $=s=>document.querySelector(s),fr=document.documentElement.lang==='fr';
 const search=$('#search');
 if(search){
  search.placeholder=fr?'Rechercher une notion 3D…':'Search 3D concepts…';
  search.setAttribute('aria-label',search.placeholder);
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  search.oninput=()=>{
   for(const c of document.querySelectorAll('.card'))c.hidden=!norm(c.textContent).includes(norm(search.value.trim()));
   for(const section of document.querySelectorAll('section'))section.hidden=!section.querySelector('.card:not([hidden])');
   $('#empty').hidden=!!$('section:not([hidden])');
  };
  search.insertAdjacentHTML('afterend','<p id="empty" role="status" hidden>'+(fr?'Aucun résultat':'No results')+'</p>');
 }
 if($('#vm-stage')){
  const btn=document.createElement('button');
  btn.textContent=fr?'Manipuler':'Explore';
  btn.id='explore';
  btn.onclick=()=>VM.goto(VM.ctx.step()===VM.count-1?0:VM.count-1);
  $('.lt-acts').append(btn);
 }
 document.addEventListener('click',event=>{
  const a=event.target.closest('a[href]');
  if(!a||!a.href.includes('/carnet/3d/'))return;
  const u=new URL(a.href);u.searchParams.set('lang',fr?'fr':'en');a.href=u;
 },true);
})();
