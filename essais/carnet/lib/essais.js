// Les dessins utilisent une échelle en unités SVG. Les libellés restent lisibles sans couleur.
(()=>{
 const block=document.querySelector('[data-essai]');
 if(!block)return;
 const ink='var(--ink)',blue='var(--brand)',red='var(--c1)',green='var(--c3)',line='var(--line)';
 const fmt=x=>x.toLocaleString('fr-FR',{maximumFractionDigits:2});
 const text=(x,y,t,c=ink,z=15)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${z}">${t}</text>`;
 const box=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const bar=(y,w,c,label)=>box(20,y,320,18,line,8)+box(20,y,w,18,c,8)+text(180,y-8,label);
 function chess(col,knight){
  let moves=0;const row=knight?4:7;
  const board=seq(64,i=>{
   const a=i%8,b=Math.floor(i/8),x=92+a*22,y=4+b*22;
   const dx=Math.abs(col-a),dy=Math.abs(row-b);
   const target=knight?dx*dy===2:Math.max(dx,dy)===1;
   if(target)moves++;
   return box(x,y,22,22,(a+b)%2?'#8698aa':'#f3e5c7',0)+(target?dot(x+11,y+11,5,'#114b79'):dx+dy===0?text(x+11,y+18,knight?'♞':'♚','#172339',21):'');
  });
  const file=String.fromCharCode(97+col);
  return [board+seq(8,i=>text(103+i*22,194,String.fromCharCode(97+i),ink,12)+text(81,20+i*22,8-i,ink,12)),file,`Depuis ${file}${8-row}, ${moves} cases sont accessibles sur cet échiquier vide. Les points indiquent les destinations possibles en un coup.`];
 }
 const labs={
  pythagore:['La diagonale d’un rectangle','Largeur',1,12,4,x=>{
   const d=Math.hypot(3,x),a=17*x,b=51;
   return [box(54,58,a,b,line)+`<path d="M54 109V58H${54+a}Z" fill="none" stroke="${blue}" stroke-width="2.5"/><path d="M54 68h10V58" stroke="${ink}" fill="none"/>`+text(30,88,'3 m')+text(54+a/2,44,x+' m')+text(180,151,'Diagonale ≈ '+fmt(d)+' m',blue,19),x+' m',`Le carré de la diagonale vaut 3² + ${x}² = ${9+x*x}. Sa longueur est ${Number.isInteger(d)?'exactement':'environ'} ${fmt(d)} m. La hauteur reste fixée à 3 m.`];
  }],
  'vitesse-moyenne':['Un trajet de 12 kilomètres','Durée du trajet',1,6,3,x=>{
   const t=x*15,v=48/x;
   return [bar(45,320,blue,'Distance parcourue · 12 km')+bar(108,x*320/6,green,`Durée · ${t} min sur une échelle de 90 min`)+text(180,172,fmt(v)+' km/h',blue,24),t+' min',`Convertis d’abord les minutes en heures. Pour ${t} minutes, 12 ÷ ${fmt(t/60)} donne ${fmt(v)} km/h. À distance égale, doubler la durée divise la vitesse moyenne par deux.`];
  }],
  autonomie:['Une batterie de 24 Wh','Puissance de la lampe',2,20,6,x=>{
   const h=24/x;
   return [box(42,34,276,66,line,10)+box(318,54,10,26,line)+box(48,40,264*x/24,54,blue,6)+text(180,126,`En une heure · ${x} Wh sur 24 Wh`)+text(180,166,'Durée ≈ '+fmt(h)+' h',green,22),x+' W',`La zone bleue représente l’énergie utilisée en une heure. Avec une puissance constante de ${x} W, la réserve dure 24 ÷ ${x}, soit environ ${fmt(h)} h.`];
  }],
  'pyramide-energies':['Trois transferts à partir de 10 000 unités','Part transmise par étage',1,20,10,x=>{
   const vals=[0,1,2,3].map(i=>10000*(x/100)**i);
   return [seq(4,i=>box(16,155-i*42,202*vals[i]/10000,25,blue,1)+text(282,173-i*42,fmt(vals[i]))),x+' %',`Chaque étage reçoit ${x} % de l’énergie du précédent. Au sommet, on obtient ${fmt(vals[3])} unités après trois transferts. Le même taux à chaque niveau est une hypothèse. Les barres très courtes peuvent devenir invisibles.`];
  }],
  binaire:['Compter avec quatre bits','Nombre entier',0,15,9,x=>{
   const weights=[8,4,2,1],present=weights.filter(w=>x&w);
   return [seq(4,i=>box(28+i*78,57,68,70,x&weights[i]?blue:line,9)+text(62+i*78,101,x&weights[i]?1:0,x&weights[i]?'var(--bg)':ink,29)+text(62+i*78,43,weights[i]))+text(180,167,'Poids retenus · '+(present.join(' + ')||'aucun')),x,`Lis les quatre chiffres de gauche à droite. En binaire, ${x.toString(2).padStart(4,'0')} représente ${x}. Seules les positions marquées 1 contribuent à la somme.`];
  }],
  accent:['Quelle place pour le rouge ?','Surface rouge',1,100,4,x=>{
   const w=15*Math.sqrt(x);
   return [box(105,20,150,150,'#a8b0ad',0)+box(255-w,170-w,w,w,'#c62f1d',0),x+' %',`Le rouge occupe ${x} % du carré. Essaie 4 %, puis 81 %. À quel moment le rouge devient-il le fond à tes yeux ? La réponse dépend aussi du contraste et du regard de chacun.`];
  }],
  rgb:['Deux composantes de lumière','Intensité du vert',0,255,128,x=>[
   box(30,28,150,112,'#ff0000')+box(180,28,150,112,'rgb(255,'+x+',0)')+text(105,167,'Rouge pur')+text(255,167,'Mélange'),x+'/255',`Rouge 255, vert ${x}, bleu 0. ${x===0?'Les deux carrés sont du même rouge. Augmente le vert pour voir le mélange changer.':x===255?'Le rouge et le vert sont au maximum. Leur lumière combinée donne du jaune.':'À mesure que le vert augmente, le mélange passe du rouge au jaune en traversant les orangés.'}`]],
  roi:['Le roi sur la première rangée','Colonne du roi',1,8,1,x=>chess(x-1,false)],
  'fourchette':['Les cibles possibles d’un cavalier','Colonne du cavalier',1,8,4,x=>{
   const [svg,value,desc]=chess(x-1,true);return [svg,value,desc+' Imagine deux pièces adverses placées sur deux de ces points. Le cavalier les attaque simultanément.'];
  }],
  'fois-11':['Multiplier un nombre à deux chiffres par 11','Nombre à multiplier',10,99,47,x=>[
   text(180,52,x+' × 11',blue,26)+text(180,99,x+' × 10 + '+x,ink,20)+text(180,150,10*x+' + '+x+' = '+x*11,green,24),x,`La somme des chiffres vaut ${Math.floor(x/10)+x%10}. ${Math.floor(x/10)+x%10>=10?'Elle dépasse 9. Il faut reporter une centaine dans le résultat.':'On peut la glisser entre les deux chiffres du nombre.'} La décomposition en dix fois le nombre plus une fois le nombre permet de vérifier.`]],
  densite:['Une commune de quatre kilomètres carrés','Nombre d’habitants',1,10,4,x=>[
   seq(4,i=>box(94+i%2*87,8+Math.floor(i/2)*87,84,84,line,0))+seq(x,i=>dot(109+i%3*25,22+Math.floor(i/3)*18,6,blue)),100*x+' hab.',`Chaque point vaut 100 habitants. Ils sont ici regroupés dans un quartier. La densité moyenne reste ${x*100} ÷ 4 = ${x*25} habitants par km², même si les autres quartiers sont vides.`]],
  marche:['Le marché des paniers','Prix du panier',1,9,4,x=>{
   const a=x*10,b=100-a;
   return [bar(42,a*3.2,blue,'Paniers proposés · '+a)+bar(105,b*3.2,green,'Paniers demandés · '+b)+text(180,170,Math.min(a,b)+' échanges au maximum',ink,18),x+' €',a===b?'Toutes les demandes peuvent être satisfaites sans invendus.':a<b?`Il manque ${b-a} paniers si tous les acheteurs maintiennent leur demande.`:`Si toutes les demandes sont satisfaites, il reste ${a-b} paniers invendus.`];
  }],
  euro:['Quand l’euro apparaît-il dans la vie quotidienne ?','Année',1998,2003,2000,x=>[
   text(180,39,'En France · '+x,blue,20)+box(22,61,316,44,line)+text(180,88,x<1999?'Virement national en francs':'Virement en euros possible')+box(22,120,316,44,line)+text(180,147,x<2002?'Billets en francs':'Billets en euros disponibles'),x,x<1999?'L’euro n’est pas encore introduit.':x<2002?'Un paiement par virement peut être exprimé en euros alors que les pièces et billets sont encore en francs.':'Les pièces et billets en euros entrent en circulation le 1er janvier 2002.']]
 };
 const [name,label,min,max,start,draw]=labs[block.dataset.essai];
 block.innerHTML='<h3></h3><svg viewBox="0 0 360 202" aria-hidden="true"></svg><label for="mesure"></label><b></b><input type="range" id="mesure"><output for="mesure"></output><button type="button">Revenir au départ</button>';
 const $=s=>block.querySelector(s), slider=$('input');
 $('h3').textContent=name;$('label').textContent=label;
 Object.assign(slider,{min,max,value:start});
 function paint(){
  const [svg,value,desc]=draw(Number(slider.value));
  $('svg').innerHTML=svg;$('b').textContent=value;
  slider.setAttribute('aria-valuetext',String(value));$('output').textContent=desc;
 }
 slider.oninput=paint;$('button').onclick=()=>{slider.value=start;paint()};paint();
})();
