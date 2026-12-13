/* Lumen 3D — "Go further" pages: EN/FR (same memory as the animations), top bar, links keep the language.
   Bilingual markup: every text block exists twice, with lang="en" and lang="fr"; only the current language shows. */
(function(){
  const q=new URLSearchParams(location.search); let l='fr';
  try{ l=localStorage.getItem('vm3d-lang')||'fr'; }catch(e){}
  if(q.get('lang')==='fr'||q.get('lang')==='en'){ l=q.get('lang'); try{localStorage.setItem('vm3d-lang',l);}catch(e){} }
  const de=document.documentElement; de.dataset.lang=l; de.lang=l;
  const st=document.createElement('style');
  st.textContent=`[lang="${l==='fr'?'en':'fr'}"]:not(html){display:none!important} .deep-top button{background:none;border:1px solid var(--line);border-radius:999px;color:var(--muted);padding:4px 10px;font:inherit;cursor:pointer} .deep-top button:hover{color:var(--ink)}`;
  document.head.appendChild(st);
  const slug=location.pathname.split('/').pop().replace(/\.html$/,''), lq=l==='fr'?'?lang=fr':'';
  const T=l==='fr'?{ser:'Rendu 3D',anim:'▶ Animation',sw:'English',go:'Pour aller plus loin'}:{ser:'3D rendering',anim:'▶ Animation',sw:'Français',go:'Go further'};
  document.addEventListener('DOMContentLoaded',()=>{
    const b=document.body, lvl=b.dataset['level'+(l==='fr'?'Fr':'En')]||'';
    const h1=document.querySelector(`h1[lang="${l}"]`), tt=h1?h1.textContent:'';
    const n=document.createElement('header'); n.className='lumen-top';
    n.innerHTML=`<div class="lt-in"><nav class="lt-path"><a href="../../index.html">Lumen</a><i>·</i><a href="../index.html${lq}">${T.ser}</a><i>·</i><b></b></nav><span class="lt-acts"><a href="../pages/${slug}.html${lq}">${T.anim}</a><button id="lang">${T.sw}</button>${lvl?`<span class="lvl">${lvl}</span>`:''}</span></div>`;
    n.querySelector('b').textContent=tt;
    b.prepend(n);
    n.querySelector('#lang').onclick=()=>{ const nl=l==='fr'?'en':'fr'; try{localStorage.setItem('vm3d-lang',nl);}catch(e){} location.href=location.pathname+'?lang='+nl+'&theme='+document.querySelector('#themes [aria-pressed=true]').dataset.mode; };
    if(lq) document.querySelectorAll('ul.related a, a.deep-cta').forEach(a=>{ if(!a.getAttribute('href').includes('lang=')) a.href=a.getAttribute('href')+lq; });
    if(tt) document.title=tt+' · '+T.go+' · '+T.ser+' · Lumen';
  });
})();
