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
    buildBg();
    if (!fine) return;
    /* the full mouse animation set: trails + 5 animated pointers */
    var fx = document.createElement('script'); fx.src = 'mouse-fx.js?v=1';
    fx.onload = function () { var cs = document.createElement('script'); cs.src = 'cursors.js?v=6'; document.body.appendChild(cs); };
    document.body.appendChild(fx);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
