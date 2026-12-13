(()=>{
 const $=id=>document.getElementById(id);
 const slider=$('transfert');
 function draw(){
  const x=Number(slider.value), y=272-2.4*(25+x);
  $('courbe').setAttribute('points',[0,5+x,25+x,45+x,65+x,100].map((v,i)=>[48+i*56,272-v*2.4].join(',')).join(' '));
  $('lecture').setAttribute('d','M160 272V'+y+'H48');
  $('marque').setAttribute('transform','translate(160 '+y+')');
  $('ord').textContent=25+x+' %';
  const amount=(x*1000).toLocaleString('fr-FR')+' €';
  slider.setAttribute('aria-valuetext',amount);
  $('graph-desc').textContent=$('lecture-live').textContent=amount+' transféré'+(x?'s':'')+'. Les 40 ménages les moins aisés reçoivent '+(25+x)+' % du total.'+(x===15?' Le partage est égal.':'');
 }
 slider.oninput=draw;
 $('reset-lorenz').onclick=()=>{slider.value=0;draw()};
 draw();
})();
