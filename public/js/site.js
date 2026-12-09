/* Every page: the mobile menu. (The e-mail click beacon left with the move to GitHub Pages,
   2026-12-08: it only fed the access-log counts of the old server.) */
(function () {
  var b = document.getElementById('burger'), m = document.getElementById('mobile-menu');
  if (b && m) {
    b.addEventListener('click', function () { var o = m.classList.toggle('open'); b.classList.toggle('open', o); });
    m.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { m.classList.remove('open'); b.classList.remove('open'); });
    });
  }
})();
