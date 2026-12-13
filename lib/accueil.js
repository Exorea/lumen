(()=>{
 const accroches={
  maths:'Déforme un triangle et observe la somme de ses angles.',
  physique:'Fais fondre un glaçon et suis sa température.',
  svt:'Observe la Terre tourner et la nuit tomber.',
  technologie:'Découvre comment une lampe s’allume à la tombée du jour.',
  info:'Trie les distances sans mélanger les villes.',
  art:'Attire le regard avec une touche de couleur.',
  histoire:'Suis la diffusion de l’agriculture au Néolithique.',
  geographie:'Repère un lieu grâce à ses coordonnées.',
  ses:'Change le prix et observe l’offre et la demande.',
  astuces:'Plie un doigt pour retrouver les résultats de la table de 9.',
  echecs:'Place les pièces et apprends à sortir ton roi de l’échec.',
  'echecs-jeu':'Compare les ouvertures et repère les pièges sur l’échiquier.',
  '3d':'Passe des pixels aux volumes et déplace la caméra.'
 };
 const classes=['Toutes les classes','6e','5e','4e','3e','2de','1re','Tle','Ateliers'];
 const $=s=>document.querySelector(s), field=$('input'),grid=$('#grid');
 const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 const subjects=window.lumenSubjects;
 const params=new URLSearchParams(location.search);
 field.value=params.get('q')||'';
 let selected=Math.max(0,classes.indexOf(params.get('classe')));
 for(const [i,name] of classes.entries()){
  const b=document.createElement('button');
  b.type='button'; b.textContent=name;
  b.onclick=()=>{selected=i;render()};
  $('#classes').append(b);
 }
 const aliases={echecs:'débutant initiation','echecs-jeu':'avancé stratégie',svt:'sciences de la vie et de la terre',info:'informatique',ses:'sciences économiques et sociales',geographie:'géo',maths:'maths'};
 for(const n of lumenIndex){
  n.grades=n.theme==='Cycle 4'?['5e','4e','3e']:[({'2nde':'2de',SNT:'2de'})[n.level]||n.level.split(' ')[0]];
  if(n.level==='Atelier'||n.subject==='3d')n.grades=['Ateliers'];
  n.label=n.subject==='art'||n.level==='Atelier'?n.theme:n.level;
  n.search=clean([subjects[n.subject],aliases[n.subject],n.title,n.slug,n.theme,n.level,n.question,n.subject==="info"&&["1re","Tle"].includes(n.level)?"NSI":"",n.subject==='3d'||n.level==='Atelier'?'atelier':'',n.theme==="IA générative"||n.theme==='Apprentissage automatique'?"intelligence artificielle":""].join(' '));
 }
 function card(n,title,desc,meta,folder){
  const a=document.createElement('a'),img=new Image(),sm=document.createElement('small'),h=document.createElement('h3'),p=document.createElement('p');
  const base='essais/carnet/'+n.subject+'/';
  if(folder&&n.subject==='3d')a.className='feature';
  a.href=base+(folder?'index.html':'pages/'+n.slug+'.html');
  sm.textContent=meta; h.textContent=title+' ↗'; p.textContent=desc;
  img.alt=''; img.loading='lazy'; img.dataset.thumb=base+'thumbs/'+n.slug+'.png';
  img.src=img.dataset.thumb.replace('thumbs/',document.documentElement.dataset.theme==='minuit'?'thumbs-minuit/':'thumbs/');
  a.append(sm,img,h,p);grid.append(a);
 }
 function render(){
  const q=clean(field.value), words=q.split(' '),active=!!(q||selected);
  const url=new URL(location.href);
  for(const [k,v] of [['q',field.value.trim()],['classe',selected?classes[selected]:'']]){
   if(v) url.searchParams.set(k,v);else url.searchParams.delete(k);
  }
  try{history.replaceState(null,'',url)}catch{}
  Array.from($('#classes').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===selected));
  $('#clear').hidden=!active;
  grid.replaceChildren();
  if(!active){
   $('#heading').textContent=Object.keys(subjects).length+' collections · '+lumenIndex.length+' fiches';
   for(const [id,name] of Object.entries(subjects)){
    const list=lumenIndex.filter(n=>n.subject===id);
    card(list.find(n=>n.slug===({'3d':'axes-3d',echecs:'roi','echecs-jeu':'sicilienne'})[id])||list[0],name,accroches[id],list.length+' FICHES',true);
   }
   return;
  }
  const list=lumenIndex.filter(n=>(!selected||n.grades.includes(classes[selected]))&&words.every(w=>n.search.includes(w)));
  $('#heading').textContent=list.length===0?'Aucune fiche':list.length+(list.length===1?' fiche':' fiches');
  if(!list.length)grid.textContent='Essaie un autre mot ou élargis la recherche à toutes les classes.';
  for(const n of list)card(n,n.title,n.question,subjects[n.subject]+' · '+n.label,false);
 }
 field.oninput=render;
 $('form').onsubmit=e=>{e.preventDefault();$('#heading').scrollIntoView()};
 $('#clear').onclick=()=>{field.value='';selected=0;render();field.focus()};
 render();
})();
