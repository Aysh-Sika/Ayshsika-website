/* =====================================================
   AYSHSIKA – effects.js
   1. New animated background (soft glow blobs + floating "A" triangles)
   2. Normal mouse arrow stays visible (old hidden-cursor removed)
   3. Mouse effects: ring follower, spotlight, trail (4 styles),
      click burst, magnetic buttons, 3D tilt cards, hero parallax
   Add before </body>:  <script src="effects.js" defer></script>
   ===================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var small = window.innerWidth < 700;
  /* LITE MODE: phones, low memory or slow network get a light page (no blobs, triangles, particles) */
  var conn = navigator.connection || {};
  var lite = small || (navigator.deviceMemory && navigator.deviceMemory <= 2) || conn.saveData || /(^|-)(2g|3g)$/.test(conn.effectiveType || '');
  if (lite) document.documentElement.classList.add('ay-lite');

  var COLORS = ['#38C8FF', '#8A4DFF', '#FF2DF7', '#FFFFFF'];
  var MODES = [['sparkle', 'Sparkle'], ['comet', 'Comet'], ['bubbles', 'Bubbles'], ['calm', 'Calm']];
  var mode = 0;
  try {
    var saved = parseInt(localStorage.getItem('fx-mode'), 10);
    if (saved >= 0 && saved < MODES.length) mode = saved;
  } catch (e) {}

  /* ---------- 1. CSS ---------- */
  var css = [
    /* remove the old hidden-cursor + old background */
    'body.cc,body.cc *{cursor:auto!important}',
    'body.cc a,body.cc button,body.cc .btn,body.cc select,body.cc label,body.cc [role=button],body.cc summary{cursor:pointer!important}',
    'body.cc input,body.cc textarea{cursor:text!important}',
    '.cd,.cr,#bg{display:none!important}',

    /* background */
    '#fx-bg{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}',
    '#fx-bg .par{position:absolute;inset:0;will-change:transform}',
    '#fx-bg .blob{position:absolute;border-radius:50%;filter:blur(' + (small ? 36 : 90) + 'px);will-change:transform}',
    '#fx-bg .b1{width:46vmax;height:46vmax;left:-12vmax;top:-10vmax;background:rgba(56,200,255,.16);animation:fxb1 22s ease-in-out infinite alternate}',
    '#fx-bg .b2{width:52vmax;height:52vmax;right:-16vmax;top:8vmax;background:rgba(138,77,255,.22);animation:fxb2 28s ease-in-out infinite alternate}',
    '#fx-bg .b3{width:40vmax;height:40vmax;left:22vw;bottom:-20vmax;background:rgba(255,45,247,.12);animation:fxb3 25s ease-in-out infinite alternate}',
    '@keyframes fxb1{to{transform:translate(14vw,16vh) scale(1.18)}}',
    '@keyframes fxb2{to{transform:translate(-16vw,10vh) scale(.88)}}',
    '@keyframes fxb3{to{transform:translate(12vw,-14vh) scale(1.2)}}',
    '#fx-bg .tri{position:absolute;bottom:-160px;fill:none;stroke-width:1.6;opacity:0;animation-name:fxrise;animation-timing-function:linear;animation-iteration-count:infinite}',
    '@keyframes fxrise{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:.5}90%{opacity:.3}100%{transform:translateY(-125vh) rotate(160deg);opacity:0}}',
    '#fx-glow{position:absolute;left:0;top:0;width:520px;height:520px;margin:-260px 0 0 -260px;border-radius:50%;opacity:0;transition:opacity .4s;',
    'background:radial-gradient(circle,rgba(138,77,255,.20),rgba(56,200,255,.07) 45%,transparent 68%);will-change:transform}',
    'body.light #fx-bg{opacity:.5}',
    'html.ay-lite #fx-bg .blob,html.ay-lite #fx-bg .tri,html.ay-lite #fx-glow{display:none!important}',
    'html.ay-lite #fx-bg{background:radial-gradient(800px 480px at 85% 0%,rgba(138,77,255,.22),transparent 60%),radial-gradient(600px 460px at 0% 45%,rgba(56,200,255,.10),transparent 60%)}',

    /* cursor ring */
    '.fx-ring{position:fixed;left:0;top:0;width:36px;height:36px;margin:-18px 0 0 -18px;border-radius:50%;border:1.5px solid rgba(138,77,255,.85);',
    'pointer-events:none;z-index:9999;opacity:0;will-change:transform;',
    'transition:width .2s,height .2s,margin .2s,background .2s,border-color .2s,opacity .25s}',
    '.fx-ring.on{opacity:1}',
    '.fx-ring.hot{width:62px;height:62px;margin:-31px 0 0 -31px;border-color:#38C8FF;background:rgba(56,200,255,.12)}',
    '.fx-ring.down{width:22px;height:22px;margin:-11px 0 0 -11px;border-color:#FF2DF7}',
    '.fx-ring.txt{opacity:0!important}',
    '.fx-cv{position:fixed;left:0;top:0;pointer-events:none;z-index:9998}',

    /* tilt + spotlight on cards */
    '.fx-t{position:relative;transition:transform .3s cubic-bezier(.2,.8,.2,1),border-color .25s,box-shadow .25s!important;will-change:transform}',
    '.fx-t::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;',
    'background:radial-gradient(240px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.13),transparent 62%)}',
    '.fx-t:hover::after{opacity:1}',

    /* mode switch button */
    '.fx-sw{position:fixed;left:18px;bottom:18px;z-index:75;padding:10px 16px;border-radius:999px;border:1px solid var(--line);',
    'background:var(--hdr);color:var(--text);font:600 .85rem "Manrope",system-ui,sans-serif;backdrop-filter:blur(10px);cursor:pointer;transition:.2s}',
    '.fx-sw:hover{border-color:#38C8FF}',
    '@media(max-width:700px){#fx-bg .blob{animation:none!important}}'
  ].join('');
  if (!document.querySelector('link[href^="3d.css"]')) {
    var l3 = document.createElement('link'); l3.rel = 'stylesheet'; l3.href = '3d.css?v=3'; document.head.appendChild(l3);
  }
  var st = document.createElement('style');
  st.id = 'fx-style';
  st.textContent = css;
  document.head.appendChild(st);

  function removeOld() {
    var o = document.getElementById('bg');
    if (o) o.remove();
  }

  /* ---------- 2. Background ---------- */
  function buildBg() {
    var bg = document.createElement('div');
    bg.id = 'fx-bg';
    var html = '<div class="par"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div><div id="fx-glow"></div></div>';
    var n = small ? 5 : 13;
    for (var i = 0; i < n; i++) {
      var size = 40 + Math.random() * 100;
      var dur = 26 + Math.random() * 28;
      var color = COLORS[i % 3];
      html += '<svg class="tri" viewBox="0 0 100 90" width="' + size.toFixed(0) + '" style="left:' + (Math.random() * 96).toFixed(1) +
        '%;animation-duration:' + dur.toFixed(1) + 's;animation-delay:-' + (Math.random() * dur).toFixed(1) +
        's;stroke:' + color + '"><path d="M50 4L96 86H4Z M50 32L77 80H23Z"/></svg>';
    }
    bg.innerHTML = html;
    document.body.insertBefore(bg, document.body.firstChild);
    return bg;
  }

  function init() {
    removeOld();
    setTimeout(removeOld, 800);
    var bg = buildBg();
    if (reduce || lite) return;

    var par = bg.querySelector('.par');
    var glow = document.getElementById('fx-glow');

    /* ---------- 3. Canvas (trail, particles, click burst) ---------- */
    var C = document.createElement('canvas');
    C.className = 'fx-cv';
    document.body.appendChild(C);
    var ctx = C.getContext('2d');
    var W = 0, H = 0;
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      C.width = W * dpr; C.height = H * dpr;
      C.style.width = W + 'px'; C.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    var P = [], R = [], T = [];
    window.AYFX = { setMode: function (i) { mode = i; T.length = 0; } };
    var raf = 0, last = 0;

    function rnd(a, b) { return a + Math.random() * (b - a); }
    function pick() { return COLORS[Math.floor(Math.random() * COLORS.length)]; }

    function star(x, y, s, rot) {
      ctx.beginPath();
      for (var i = 0; i < 8; i++) {
        var r = i % 2 === 0 ? s : s * 0.35;
        var a = rot + i * Math.PI / 4;
        var px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }

    function loop(t) {
      var dt = Math.min((t - last) / 16.67 || 1, 3);
      last = t;
      ctx.clearRect(0, 0, W, H);

      /* comet trail */
      var now = performance.now();
      while (T.length && now - T[0].t > 380) T.shift();
      if (T.length > 1) {
        ctx.lineCap = 'round';
        for (var i = 1; i < T.length; i++) {
          var k = i / T.length;
          var age = 1 - (now - T[i].t) / 380;
          ctx.strokeStyle = 'hsla(' + (190 + k * 130) + ',100%,65%,' + Math.max(age, 0) * 0.9 + ')';
          ctx.lineWidth = 1 + k * 7;
          ctx.beginPath();
          ctx.moveTo(T[i - 1].x, T[i - 1].y);
          ctx.lineTo(T[i].x, T[i].y);
          ctx.stroke();
        }
      }

      /* particles */
      for (var j = P.length - 1; j >= 0; j--) {
        var p = P[j];
        p.life -= dt;
        if (p.life <= 0) { P.splice(j, 1); continue; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.vy += p.g * dt; p.vx *= 0.985;
        var a = p.life / p.max;
        ctx.globalAlpha = Math.min(1, a * 1.4);
        if (p.type === 'bubble') {
          p.x += Math.sin(p.life * 0.12 + p.ph) * 0.35;
          ctx.strokeStyle = p.c; ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(p.s * (1.2 - a * 0.2), 0.5), 0, 6.283); ctx.stroke();
        } else if (p.type === 'star') {
          ctx.fillStyle = p.c; p.rot += 0.08 * dt;
          star(p.x, p.y, p.s * (0.4 + a * 0.8), p.rot);
        } else {
          ctx.fillStyle = p.c;
          ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(p.s * a, 0.2), 0, 6.283); ctx.fill();
        }
      }

      /* click rings */
      for (var q = R.length - 1; q >= 0; q--) {
        var r = R[q];
        r.life -= dt;
        if (r.life <= 0) { R.splice(q, 1); continue; }
        r.r += 2.6 * dt;
        ctx.globalAlpha = r.life / r.max;
        ctx.strokeStyle = r.c; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(r.x, r.y, Math.max(r.r, 0.5), 0, 6.283); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (P.length || R.length || T.length) raf = requestAnimationFrame(loop);
      else { raf = 0; ctx.clearRect(0, 0, W, H); }
    }
    function wake() {
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    }

    function burst(x, y) {
      R.push({ x: x, y: y, r: 6, life: 34, max: 34, c: '#38C8FF' });
      R.push({ x: x, y: y, r: 2, life: 26, max: 26, c: '#FF2DF7' });
      for (var i = 0; i < 16; i++) {
        var ang = (i / 16) * 6.283 + rnd(-0.2, 0.2), sp = rnd(2, 5.5);
        P.push({ x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: 0.06, life: rnd(32, 50), max: 50,
          s: rnd(2, 4.5), c: pick(), type: i % 3 === 0 ? 'star' : 'dot', rot: rnd(0, 6) });
      }
      wake();
    }

    /* click burst works on touch too */
    document.addEventListener('pointerdown', function (e) { burst(e.clientX, e.clientY); }, { passive: true });

    if (!fine) return; /* phones/tablets: background + tap burst only */
    var cs = document.createElement('script'); cs.src = 'cursors.js?v=4'; document.body.appendChild(cs);

    /* ---------- 4. Mouse-only effects ---------- */
    var ring = document.createElement('div');
    ring.className = 'fx-ring';
    document.body.appendChild(ring);

    var mx = -100, my = -100, rx = -100, ry = -100, gx = -100, gy = -100;
    var tx = 0, ty = 0, px = 0, py = 0, seen = false, fRaf = 0;
    var lx = 0, ly = 0, acc = 0, first = true;
    var logo = null, chips = [];
    var DEPTH = [1, 0.6, 1.4, 0.8, 1.2];

    function refreshEls() {
      logo = document.querySelector('.hero-logo');
      chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
    }
    refreshEls();
    setTimeout(refreshEls, 1200);

    function follow() {
      rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2;
      gx += (mx - gx) * 0.08; gy += (my - gy) * 0.08;
      px += (tx - px) * 0.07; py += (ty - py) * 0.07;
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      glow.style.transform = 'translate3d(' + gx + 'px,' + gy + 'px,0)';
      par.style.transform = 'translate3d(' + (-px * 36) + 'px,' + (-py * 36) + 'px,0)';
      if (logo) logo.style.translate = (px * -18) + 'px ' + (py * -14) + 'px';
      for (var i = 0; i < chips.length; i++) {
        var d = DEPTH[i % DEPTH.length] * 16;
        chips[i].style.translate = (px * d) + 'px ' + (py * d) + 'px';
      }
      var moving = Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1 || Math.abs(mx - gx) > 0.1 ||
        Math.abs(my - gy) > 0.1 || Math.abs(tx - px) > 0.001 || Math.abs(ty - py) > 0.001;
      fRaf = moving ? requestAnimationFrame(follow) : 0;
    }

    var HOT = 'a,button,.btn,[role=button],label,summary,.chip,.card,.step,.ms-card';
    var TILT = '.card,.step,.ms-card,.stats div';
    var MAG = '.btn,.order,.ic,.wa,.nav ul a,.ft-s a,.ft-m,.pills a,.fx-sw';
    var curT = null, curM = null;

    function trail(e) {
      var m = MODES[mode][0];
      if (first) { lx = e.clientX; ly = e.clientY; first = false; }
      acc += Math.hypot(e.clientX - lx, e.clientY - ly);
      lx = e.clientX; ly = e.clientY;
      if (m === 'comet') {
        T.push({ x: e.clientX, y: e.clientY, t: performance.now() });
        if (T.length > 40) T.shift();
        wake();
        return;
      }
      if (m === 'calm' || acc < 16) return;
      acc = 0;
      if (m === 'sparkle') {
        for (var i = 0; i < 2; i++) {
          P.push({ x: e.clientX + rnd(-6, 6), y: e.clientY + rnd(-6, 6), vx: rnd(-1, 1), vy: rnd(-1.2, 0.4), g: 0.03,
            life: rnd(36, 60), max: 60, s: rnd(2.5, 6), c: pick(), type: Math.random() < 0.55 ? 'star' : 'dot', rot: rnd(0, 6) });
        }
      } else {
        P.push({ x: e.clientX, y: e.clientY, vx: rnd(-0.3, 0.3), vy: rnd(-1.1, -0.4), g: -0.004,
          life: rnd(70, 110), max: 110, s: rnd(4, 11), c: pick(), type: 'bubble', ph: rnd(0, 6) });
      }
      wake();
    }

    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!seen) {
        seen = true; rx = gx = mx; ry = gy = my;
        ring.classList.add('on'); glow.style.opacity = 1;
      }
      tx = mx / window.innerWidth - 0.5;
      ty = my / window.innerHeight - 0.5;

      var t = e.target;
      if (t && t.closest) {
        var txt = t.closest('input,textarea,select');
        ring.classList.toggle('hot', !!t.closest(HOT) && !txt);
        ring.classList.toggle('txt', !!txt);

        /* tilt cards */
        var tc = t.closest(TILT);
        if (tc !== curT) {
          if (curT) { curT.style.transform = ''; }
          curT = tc;
          if (tc) tc.classList.add('fx-t');
        }
        if (tc) {
          var b = tc.getBoundingClientRect();
          var ux = (e.clientX - b.left) / b.width, uy = (e.clientY - b.top) / b.height;
          tc.style.setProperty('--mx', (ux * 100) + '%');
          tc.style.setProperty('--my', (uy * 100) + '%');
          tc.style.transform = 'perspective(900px) rotateX(' + ((0.5 - uy) * 8) + 'deg) rotateY(' + ((ux - 0.5) * 10) + 'deg) translateY(-4px)';
        }

        /* magnetic buttons */
        var mg = t.closest(MAG);
        if (mg !== curM) {
          if (curM) curM.style.translate = '';
          curM = mg;
        }
        if (mg) {
          var mb = mg.getBoundingClientRect();
          var dx = (e.clientX - (mb.left + mb.width / 2)) * 0.25;
          var dy = (e.clientY - (mb.top + mb.height / 2)) * 0.25;
          dx = Math.max(-10, Math.min(10, dx)); dy = Math.max(-10, Math.min(10, dy));
          mg.style.translate = dx + 'px ' + dy + 'px';
        }
      }

      trail(e);
      if (!fRaf) fRaf = requestAnimationFrame(follow);
    }, { passive: true });

    document.addEventListener('mousedown', function () { ring.classList.add('down'); });
    document.addEventListener('mouseup', function () { ring.classList.remove('down'); });
    document.addEventListener('mouseleave', function () {
      ring.classList.remove('on'); glow.style.opacity = 0; seen = false;
      if (curT) { curT.style.transform = ''; curT = null; }
      if (curM) { curM.style.translate = ''; curM = null; }
    });

    /* ---------- 5. Mouse style switch button ---------- */
    var sw = document.createElement('button');
    sw.className = 'fx-sw';
    sw.type = 'button';
    sw.setAttribute('aria-label', 'Change mouse animation');
    function label() { sw.textContent = '\u2728 Mouse: ' + MODES[mode][1]; }
    label();
    sw.addEventListener('click', function () {
      mode = (mode + 1) % MODES.length;
      T.length = 0;
      label();
      try { localStorage.setItem('fx-mode', String(mode)); } catch (e) {}
    });
    document.body.appendChild(sw);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
