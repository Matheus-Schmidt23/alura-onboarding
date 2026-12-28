/* Fontes da verdade: abre o bloco quando alguém chega pelo link "Fontes" (#fontes) */
(function(){
  var d=document.querySelector('#fontes details'); if(!d) return;
  function abrir(){d.open=true;document.getElementById('fontes').scrollIntoView();}
  document.querySelectorAll('a[href="#fontes"]').forEach(function(a){a.addEventListener('click',function(){d.open=true;});});
  addEventListener('hashchange',function(){if(location.hash==='#fontes')abrir();});
  if(location.hash==='#fontes')abrir();
})();
