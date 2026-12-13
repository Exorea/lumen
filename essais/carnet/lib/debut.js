// Le panneau est parfois rempli après le chargement du dictionnaire de la matière.
(()=>{
 if(document.documentElement.lang!=='fr')return;
 const view=document.getElementById('vm-explain-body');
 if(!view)return;
 const add=()=>{
  if(!view.hasChildNodes()||view.querySelector('.premier-pas'))return;
  const intro=document.createElement('div');
  intro.className='premier-pas';
  intro.append(document.getElementById('debut').content.cloneNode(true));
  intro.style.cssText='padding-bottom:8px;margin-bottom:16px;border-bottom:1px solid var(--line)';
  intro.querySelector('a').style.color='var(--brand)';
  view.prepend(intro);
 };
 add();
 new MutationObserver(add).observe(view,{childList:true});
})();
