window.lumenSubjects={maths:'Mathématiques',physique:'Physique-chimie',svt:'SVT',technologie:'Technologie',info:'Informatique',art:'Arts plastiques',histoire:'Histoire',geographie:'Géographie',ses:'SES','3d':'Infographie 3D',astuces:'Astuces du quotidien',echecs:'Échecs · Débuter','echecs-jeu':'Échecs · Progresser'};
(() => {
  const root = document.documentElement;
  const base = new URL('../', document.currentScript.src).href;
  const icon=document.createElement('link');
  icon.rel='icon';
  icon.type='image/svg+xml';
  icon.href='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#182d4e"/><path d="M16 5v22M5 16h22M8 8l16 16M8 24L24 8" stroke="#f8f5eb" stroke-width="3" stroke-linecap="round"/></svg>');
  document.head.append(icon);
  const home = new URL('../../index.html',base).href;
  const key = 'lumen.carnet.apparence';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const modes = ['auto', 'jour', 'minuit'];
  const local = location.protocol === 'file:';
  const params = new URLSearchParams(location.search);
  let mode = params.get('theme');
  if (!modes.includes(mode)) {
    try { mode = localStorage.getItem(key) } catch {}
    if (!modes.includes(mode)) mode = 'auto';
  }
  function apply() {
    const dark = mode === 'minuit' || (mode === 'auto' && system.matches);
    root.dataset.theme = dark ? 'minuit' : 'jour';
    document.querySelectorAll('#themes button').forEach(button =>
      button.setAttribute('aria-pressed', String(mode === button.dataset.mode)));
    document.querySelectorAll('img[data-thumb]').forEach(img => {
      img.src = img.dataset.thumb.replace('thumbs/', dark ? 'thumbs-minuit/' : 'thumbs/');
    });
  }
  function save() {
    try { localStorage.setItem(key, mode) } catch {}
  }
  if (params.get('theme') === mode) save();
  apply();
  system.addEventListener('change', apply);
  // Les fichiers locaux peuvent avoir chacun leur propre stockage.
  if (local) {
    const carry = event => {
      const link = event.target.closest('a[href]');
      if (!link || link.getAttribute('href').startsWith('#') || (!link.href.startsWith(base) && !link.href.startsWith(home))) return;
      const url = new URL(link.href);
      url.searchParams.set('theme', mode);
      link.href = url.href;
    };
    document.addEventListener('click', carry, true);
    document.addEventListener('auxclick', carry, true);
  }
  window.addEventListener('storage', e => {
    if (e.key === key && modes.includes(e.newValue)) { mode = e.newValue; apply() }
  });
  document.addEventListener('DOMContentLoaded', () => {
    const bar = document.querySelector('header .lt-in, #haut');
    if (!bar) return;
    if (bar.id==='haut') {
      const brand=bar.querySelector('strong');
      const link=document.createElement('a');
      link.href=home;
      link.title='Accueil et recherche dans toutes les matières';
      link.style.textDecoration='none';
      brand.before(link);
      link.append(brand);
      bar.querySelectorAll('.other').forEach(a=>a.remove());
      const nav=document.createElement('select');
      nav.setAttribute('aria-label','Changer de matière');
      nav.style.cssText='font:inherit;color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:8px 12px';
      nav.add(new Option('Toutes les matières',home));
      for(const [id,name] of Object.entries(window.lumenSubjects)){
        const url=new URL(id+'/index.html',base).href;
        nav.add(new Option(name,url,false,location.href.startsWith(base+id+'/') || (id==='maths' && location.href.startsWith(base+'index.html'))));
      }
      nav.onchange=()=>location.assign(nav.value+(local?'?theme='+mode:''));
      link.after(nav);
    }
    const brand=bar.querySelector('.lt-path a');
    if(brand) brand.href=home;
    const group = document.createElement('div');
    group.id = 'themes';
    group.setAttribute('role','group');
    group.setAttribute('aria-label','Apparence du carnet');
    for (const id of modes) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.mode = id;
      button.textContent = id[0].toUpperCase()+id.slice(1);
      if (id === 'auto') button.title = 'Suivre le thème du système';
      button.onclick = () => {
        mode = id;
        save();
        apply();
        if (params.has('theme')) {
          const url = new URL(location.href);
          url.searchParams.set('theme', mode);
          try { history.replaceState(history.state, '', url) } catch {}
        }
      };
      group.append(button);
    }
    bar.insertBefore(group, bar.querySelector('.lt-acts, label'));
    apply();
  });
})();
