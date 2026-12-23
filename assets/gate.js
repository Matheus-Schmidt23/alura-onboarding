/* Trava simples de acesso (só no navegador; não é segurança de verdade) */
window.aoAuth = {
  get: function(){
    try { if (localStorage.getItem('ao-auth') === 'ok') return true; } catch(e){}
    try { if (sessionStorage.getItem('ao-auth') === 'ok') return true; } catch(e){}
    return /(^|;)ao-auth=ok(;|$)/.test(window.name);
  },
  set: function(){
    try { localStorage.setItem('ao-auth','ok'); } catch(e){}
    try { sessionStorage.setItem('ao-auth','ok'); } catch(e){}
    if (!/(^|;)ao-auth=ok(;|$)/.test(window.name)) window.name = (window.name ? window.name + ';' : '') + 'ao-auth=ok';
  },
  clear: function(){
    try { localStorage.removeItem('ao-auth'); } catch(e){}
    try { sessionStorage.removeItem('ao-auth'); } catch(e){}
    window.name = window.name.replace(/(^|;)ao-auth=ok/, '');
  }
};
(function(){
  var page = location.pathname.split('/').pop() || 'index.html';
  if (page === 'login.html' || window.aoAuth.get()) return;
  document.documentElement.style.visibility = 'hidden';
  location.replace('login.html?next=' + encodeURIComponent(page + location.hash));
})();
