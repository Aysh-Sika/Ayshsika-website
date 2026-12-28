/* =====================================================
   AYSHSIKA three-d.js
   4. 3D device mockup (laptop + phone with your own screenshots)
   (the 3D hero logo was removed: the hero keeps the normal animated triangle lines)
   Add after effects.js:  <script src="three-d.js" defer></script>
   ===================================================== */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  function q(s, r) { return (r || document).querySelector(s); }
  function isLite() { return document.documentElement.classList.contains('ay-lite'); }

  /* ---------- 4. device mockup ---------- */
  function firstLoad(list0, done) {
    var list = []; list0.forEach(function (s) { list.push(s); list.push(s.replace(/^images\//, '')); });
    (function next(i) {
      if (i >= list.length) return done('');
      var im = new Image();
      im.onload = function () { done(list[i]); };
      im.onerror = function () { next(i + 1); };
      im.src = list[i];
    })(0);
  }
  function devices() {
    var sec = q('#devices'); if (!sec) return;
    var lap = q('.dev-laptop img', sec), ph = q('.dev-phone img', sec), phone = q('.dev-phone', sec);
    firstLoad(['images/web1.jpg', 'images/work3.jpg', 'images/web2.jpg', 'images/web3.jpg'], function (src) {
      if (!src) return;                                   /* no website image yet: section stays hidden */
      lap.src = src; sec.classList.remove('dev-off');
      firstLoad(['images/uiux1.jpg', 'images/uiux2.jpg', 'images/uiux3.jpg'], function (s2) {
        if (s2) ph.src = s2; else phone.classList.add('no');
      });
    });
    var stage = q('.dev-stage', sec), inner = q('.dev-inner', sec);
    if (fine && !reduce && stage && inner) {
      stage.addEventListener('mousemove', function (e) {
        var r = stage.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        inner.style.transform = 'rotateY(' + (x * 22) + 'deg) rotateX(' + (-y * 14) + 'deg)';
      });
      stage.addEventListener('mouseleave', function () { inner.style.transform = ''; });
    }
  }

  function init() { devices(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
