/* =====================================================
   AYSHSIKA mouse.js  -  one clean, beautiful mouse style
   1. Aurora glow: a soft cyan / violet / pink light follows the mouse
   2. Gradient ring: glides behind the pointer, grows on links and buttons,
      and shows a small word (View, Play, Chat, Call, Email) when it helps
   3. Card glow: cards light up where the mouse touches them
   4. Soft ripple when you click
   Your normal mouse arrow always stays visible.
   Loaded by effects.js on computers with a mouse. Phones are not affected.
   ===================================================== */
(function () {
  'use strict';
  /* If your computer is set to "reduce motion" (Windows: Settings > Accessibility > Visual effects > Animation effects OFF),
     browsers ask websites to stay still. Set this to false to show the mouse style anyway. */
  var RESPECT_REDUCED_MOTION = true;

  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) { console.info('[Ayshsika] mouse style off: touch screen'); return; }
  if (RESPECT_REDUCED_MOTION && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    console.info('[Ayshsika] mouse style off: this computer is set to "reduce motion"'); return;
  }
  console.info('[Ayshsika] mouse style on');

  /* ----- settings: true = on ----- */
  var AURORA = true, RING = true, CARD_GLOW = true, RIPPLE = true;

  var css = [
    '#ms-aurora{position:fixed;left:0;top:0;width:560px;height:560px;margin:-280px 0 0 -280px;z-index:0;pointer-events:none;opacity:0;transition:opacity .6s;will-change:transform}',
    '#ms-aurora i{position:absolute;inset:0;animation:msrot 16s linear infinite;',
    'background:radial-gradient(circle 210px at 34% 36%,rgba(56,200,255,.30),transparent),radial-gradient(circle 210px at 66% 62%,rgba(255,45,247,.24),transparent),radial-gradient(circle 280px at 50% 50%,rgba(138,77,255,.26),transparent)}',
    '@keyframes msrot{to{transform:rotate(360deg)}}',
    'body.light #ms-aurora{opacity:.5!important}',

    '#ms-ring{position:fixed;left:0;top:0;z-index:99998;pointer-events:none;opacity:0;transition:opacity .25s;will-change:transform}',
    '#ms-ring .r{width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;border:1.5px solid transparent;display:grid;place-items:center;',
    'background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,0)) padding-box,linear-gradient(135deg,#38C8FF,#8A4DFF,#FF2DF7) border-box;',
    'transition:width .28s cubic-bezier(.3,1.4,.5,1),height .28s cubic-bezier(.3,1.4,.5,1),margin .28s cubic-bezier(.3,1.4,.5,1),background .25s,transform .15s}',
    '#ms-ring .t{font:700 11px/1 "Manrope",system-ui,sans-serif;letter-spacing:.06em;color:#fff;opacity:0;transition:opacity .2s;text-transform:uppercase}',
    '#ms-ring.on{opacity:1}#ms-ring.hide{opacity:0!important}',
    '#ms-ring.hot .r{width:56px;height:56px;margin:-28px 0 0 -28px;background:linear-gradient(rgba(138,77,255,.16),rgba(138,77,255,.16)) padding-box,linear-gradient(135deg,#38C8FF,#8A4DFF,#FF2DF7) border-box}',
    '#ms-ring.lbl .r{width:76px;height:76px;margin:-38px 0 0 -38px;background:linear-gradient(rgba(138,77,255,.55),rgba(255,45,247,.45)) padding-box,linear-gradient(135deg,#38C8FF,#8A4DFF,#FF2DF7) border-box}',
    '#ms-ring.lbl .t{opacity:1}',
    '#ms-ring.down .r{transform:scale(.82)}',
    'body.light #ms-ring .t{color:#fff}',

    '.ms-has{position:relative}',
    '.ms-glow{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;',
    'background:radial-gradient(240px circle at var(--mx,50%) var(--my,50%),rgba(138,77,255,.20),rgba(56,200,255,.08) 45%,transparent 70%)}',
    '.ms-has:hover>.ms-glow{opacity:1}',
    'body.light .ms-glow{background:radial-gradient(240px circle at var(--mx,50%) var(--my,50%),rgba(138,77,255,.14),transparent 65%)}',

    '.ms-rip{position:fixed;z-index:99997;pointer-events:none;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;',
    'border:1.5px solid transparent;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,0)) padding-box,linear-gradient(135deg,#38C8FF,#8A4DFF,#FF2DF7) border-box;animation:msrip .6s ease-out forwards}',
    '@keyframes msrip{to{transform:scale(5);opacity:0}}'
  ].join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var aur, ring, rr, rt;
  if (AURORA) { aur = document.createElement('div'); aur.id = 'ms-aurora'; aur.innerHTML = '<i></i>'; document.body.appendChild(aur); }
  if (RING) { ring = document.createElement('div'); ring.id = 'ms-ring'; ring.innerHTML = '<div class="r"><span class="t"></span></div>'; document.body.appendChild(ring); rt = ring.querySelector('.t'); }

  var mx = 0, my = 0, ax = 0, ay = 0, rx = 0, ry = 0, seen = false, raf = 0;
  var HOT = 'a,button,[role=button],label,summary,.btn,.rvw-tab,.gift,.bc,.card,.step,figure,select';
  var NATIVE = 'input,textarea,[contenteditable=true],video[controls]';
  var SPOT = '.card,.step,.pc,.case,.ay-card,.refer,.ms-card,.stat-strip>div,.faq details,.bc,.paybox';

  function labelFor(t) {
    if (t.closest('video')) return 'Play';
    if (t.closest('#work .gallery figure,.ms-card')) return 'View';
    if (t.closest('a[href^="tel:"]')) return 'Call';
    if (t.closest('a[href*="wa.me"]')) return 'Chat';
    if (t.closest('a[href^="mailto:"]')) return 'Email';
    return '';
  }

  function loop() {
    ax += (mx - ax) * 0.07; ay += (my - ay) * 0.07;
    rx += (mx - rx) * 0.2;  ry += (my - ry) * 0.2;
    if (aur) aur.style.transform = 'translate3d(' + ax + 'px,' + ay + 'px,0)';
    if (ring) ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
    var moving = Math.abs(mx - rx) > 0.2 || Math.abs(my - ry) > 0.2 || Math.abs(mx - ax) > 0.3 || Math.abs(my - ay) > 0.3;
    raf = moving ? requestAnimationFrame(loop) : 0;
  }

  var curSpot = null;
  document.addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    if (!seen) { seen = true; ax = rx = mx; ay = ry = my; if (aur) aur.style.opacity = 1; if (ring) ring.classList.add('on'); }
    var t = e.target;
    if (t && t.closest) {
      if (ring) {
        var native = !!t.closest(NATIVE), lb = native ? '' : labelFor(t);
        ring.classList.toggle('hide', native);
        ring.classList.toggle('hot', !native && !!t.closest(HOT));
        ring.classList.toggle('lbl', !!lb);
        if (lb && rt.textContent !== lb) rt.textContent = lb;
      }
      if (CARD_GLOW) {
        var s = t.closest(SPOT);
        if (s !== curSpot) { curSpot = s; if (s && !s.classList.contains('ms-has')) { s.classList.add('ms-has'); var g = document.createElement('i'); g.className = 'ms-glow'; s.insertBefore(g, s.firstChild); } }
        if (s) { var b = s.getBoundingClientRect(); s.style.setProperty('--mx', (e.clientX - b.left) + 'px'); s.style.setProperty('--my', (e.clientY - b.top) + 'px'); }
      }
    }
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });

  document.addEventListener('mousedown', function (e) {
    if (ring) ring.classList.add('down');
    if (RIPPLE) {
      var r = document.createElement('div'); r.className = 'ms-rip'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
      document.body.appendChild(r); setTimeout(function () { r.remove(); }, 650);
    }
  });
  document.addEventListener('mouseup', function () { if (ring) ring.classList.remove('down'); });
  document.documentElement.addEventListener('mouseleave', function () { if (ring) ring.classList.remove('on'); if (aur) aur.style.opacity = 0; seen = false; });
})();
