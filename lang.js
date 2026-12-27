/* Langue d'affichage : choix explicite (sélecteur FR | EN) > langue du navigateur.
   Français si la langue principale du navigateur est le français, anglais sinon.
   Les robots ne sont jamais redirigés : chaque langue reste indexée via hreflang. */
(function () {
  var KEY = 'astra-lang';
  var path = location.pathname;
  var isEn = path === '/en' || path.indexOf('/en/') === 0;
  try {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-lang]');
      if (a) localStorage.setItem(KEY, a.getAttribute('data-lang'));
    });
    if (/bot|crawl|spider|slurp|lighthouse|preview|headless/i.test(navigator.userAgent)) return;
    var pref = localStorage.getItem(KEY);
    if (!pref) {
      var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'fr').toLowerCase();
      pref = nav.indexOf('fr') === 0 ? 'fr' : 'en';
    }
    if (pref === 'en' && !isEn) location.replace('/en' + path + location.search + location.hash);
    else if (pref === 'fr' && isEn) location.replace((path.slice(3) || '/') + location.search + location.hash);
  } catch (err) { /* stockage indisponible : on reste sur la page demandée */ }
})();
