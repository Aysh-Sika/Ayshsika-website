/* =====================================================
   AYSHSIKA three-d.js
   4. 3D device mockup (laptop + phone with your own screenshots)
   1. 3D hero logo (Three.js) - desktop only, phones keep the light 2D logo
   Add after effects.js:  <script src="three-d.js" defer></script>
   ===================================================== */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  function q(s, r) { return (r || document).querySelector(s); }
  function isLite() { return document.documentElement.classList.contains('ay-lite'); }

  /* ---------- 4. device mockup ---------- */
  function firstLoad(list, done) {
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

  /* ---------- 1. 3D hero logo ---------- */
  function loadThree(cb) {
    if (window.THREE) return cb();
    var s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    s.async = true; s.onload = cb; s.onerror = function () {};
    document.head.appendChild(s);
  }
  function startHero() {
    var art = q('.hero-art'); if (!art || !window.THREE) return;
    var lines = q('.lines', art), cv = null, renderer = null;
    try {
      var T = window.THREE, W = art.clientWidth, H = art.clientHeight;
      if (W < 240 || H < 240) return;
      renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(W, H);
      renderer.setClearColor(0x000000, 0);
      cv = renderer.domElement;
      cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0;transition:opacity .9s';
      if (getComputedStyle(art).position === 'static') art.style.position = 'relative';
      art.insertBefore(cv, art.firstChild);

      var scene = new T.Scene(), cam = new T.PerspectiveCamera(35, W / H, 0.1, 60);
      cam.position.set(0, 0, 9.5);
      var group = new T.Group(); scene.add(group);

      var cols = [0x38C8FF, 0x6B7CFF, 0x8A4DFF, 0xFF2DF7], meshes = [], base = -1.3, t = 0.17;
      for (var i = 0; i < 4; i++) {
        var w = 1.7 - i * 0.38, h = 2.6 - i * 0.37, sh = new T.Shape();
        sh.moveTo(-w, base); sh.lineTo(0, base + h); sh.lineTo(w, base);
        sh.lineTo(w - t * 1.2, base); sh.lineTo(0, base + h - t * 1.8); sh.lineTo(-w + t * 1.2, base); sh.closePath();
        var geo = new T.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 2 });
        var mat = new T.MeshStandardMaterial({ color: cols[i], metalness: 0.55, roughness: 0.28, emissive: cols[i], emissiveIntensity: 0.18 });
        var m = new T.Mesh(geo, mat); m.position.z = -i * 0.3; group.add(m); meshes.push(m);
      }
      group.position.y = 0.1; group.scale.setScalar(1.05);
      scene.add(new T.AmbientLight(0xffffff, 0.6));
      var l1 = new T.PointLight(0x38C8FF, 1.3, 40); l1.position.set(-5, 3, 6); scene.add(l1);
      var l2 = new T.PointLight(0xFF2DF7, 1.3, 40); l2.position.set(5, -2, 6); scene.add(l2);
      var l3 = new T.DirectionalLight(0xffffff, 0.7); l3.position.set(0, 5, 8); scene.add(l3);

      var mx = 0, my = 0, rx = 0, ry = 0, run = true, started = performance.now();
      addEventListener('mousemove', function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { run = es[0].isIntersecting && !document.hidden; if (run) loop(); }).observe(art);
      document.addEventListener('visibilitychange', function () { run = !document.hidden; if (run) loop(); });
      addEventListener('resize', function () {
        var w2 = art.clientWidth, h2 = art.clientHeight; if (!w2 || !h2) return;
        renderer.setSize(w2, h2); cam.aspect = w2 / h2; cam.updateProjectionMatrix();
      });

      var busy = false, shown = false;
      function loop() {
        if (busy || !run) return; busy = true;
        (function frame(now) {
          if (!run) { busy = false; return; }
          var s = (now - started) / 1000;
          ry += ((mx * 0.9 + Math.sin(s * 0.6) * 0.18) - ry) * 0.06;
          rx += ((my * 0.5 + Math.cos(s * 0.5) * 0.08) - rx) * 0.06;
          group.rotation.y = ry; group.rotation.x = rx;
          for (var k = 0; k < meshes.length; k++) meshes[k].position.z = -k * 0.3 + Math.sin(s * 1.2 + k) * 0.06;
          renderer.render(scene, cam);
          if (!shown) { shown = true; cv.style.opacity = 1; if (lines) { lines.style.transition = 'opacity .9s'; lines.style.opacity = 0; } }
          requestAnimationFrame(frame);
        })(performance.now());
      }
      loop();
    } catch (err) {
      if (cv && cv.parentNode) cv.parentNode.removeChild(cv);
      if (renderer && renderer.dispose) try { renderer.dispose(); } catch (e) {}
      if (lines) lines.style.opacity = 1;
    }
  }
  function hero() {
    if (reduce || isLite() || innerWidth < 900 || !fine || !q('.hero-art')) return;
    var go = function () { loadThree(startHero); };
    if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 2500 }); else setTimeout(go, 800);
  }

  function init() { devices(); hero(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
