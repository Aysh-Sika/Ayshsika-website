/* =====================================================
   AYSHSIKA cursors.js  -  5 animated mouse pointers
   Neon Arrow, Pen Tool, Paint Brush, Magic Wand, Target
   The pointer is always visible (it IS the mouse), it grows on links,
   shrinks on click, makes a ripple, and shows the normal text cursor in forms.
   Loaded automatically by effects.js (computers with a mouse only).
   SETTINGS:  DEFAULT = style to start with,  SHOW_SWITCHER = false hides the picker
   ===================================================== */
(function () {
  'use strict';
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var DEFAULT = 'neon';
  var SHOW_SWITCHER = true;

  var GRAD = '<defs><linearGradient id="cgA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38C8FF"/><stop offset=".55" stop-color="#8A4DFF"/><stop offset="1" stop-color="#FF2DF7"/></linearGradient></defs>';
  function svg(inner) { return '<svg viewBox="0 0 30 30" width="30" height="30" aria-hidden="true">' + GRAD + inner + '</svg>'; }

  var STYLES = [
    { id: 'neon', name: 'Neon Arrow', hx: 4, hy: 3, trail: 1, rip: '#8A4DFF',
      svg: svg('<path d="M4 3 L4 23 L9.2 18 L13 27 L16.4 25.5 L12.6 16.8 L20 16.8 Z" fill="url(#cgA)" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>') },
    { id: 'pen', name: 'Pen Tool', hx: 3, hy: 27, trail: 3, rip: '#38C8FF',
      svg: svg('<path d="M3 27 L7.5 13.5 L19 3 L27 11 L16.5 22.5 Z" fill="#1a1a3a" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path d="M3 27 L11.5 16.5" stroke="#38C8FF" stroke-width="1.6" stroke-linecap="round"/><circle cx="11.5" cy="16.5" r="2" fill="#FF2DF7" stroke="#fff" stroke-width="1"/><path d="M19.5 3.5 L26.5 10.5" stroke="#8A4DFF" stroke-width="2.6"/>') },
    { id: 'brush', name: 'Paint Brush', hx: 4, hy: 27, trail: 2, rip: '#FF2DF7',
      svg: svg('<path d="M11.5 19.5 L24 5 L27 8 L13.5 21.5 Z" fill="#c98a4b" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/><path class="tip" d="M4 27 C4 22 7 19 11 19 L13.5 21.5 C13.5 25.5 9 28 4 27 Z" fill="#38C8FF" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>') },
    { id: 'wand', name: 'Magic Wand', hx: 23, hy: 10, trail: 0, rip: '#FFD76A',
      svg: svg('<path d="M3.5 26.5 L18 12" stroke="#fff" stroke-width="5.4" stroke-linecap="round"/><path d="M3.5 26.5 L18 12" stroke="#1a1a3a" stroke-width="3.2" stroke-linecap="round"/><path d="M4.5 25.5 L7.5 22.5" stroke="#FF2DF7" stroke-width="3.2" stroke-linecap="round"/><path class="star" d="M23 3 L24.7 8.3 L30 10 L24.7 11.7 L23 17 L21.3 11.7 L16 10 L21.3 8.3 Z" fill="#FFD76A" stroke="#fff" stroke-width="1"/>') },
    { id: 'target', name: 'Target', hx: 15, hy: 15, trail: 3, rip: '#38C8FF',
      svg: svg('<circle class="ring" cx="15" cy="15" r="11" fill="none" stroke="url(#cgA)" stroke-width="2.2" stroke-dasharray="5 4"/><path d="M15 1 V5 M15 25 V29 M1 15 H5 M25 15 H29" stroke="#38C8FF" stroke-width="1.8" stroke-linecap="round"/><circle cx="15" cy="15" r="3.2" fill="#fff" stroke="#8A4DFF" stroke-width="1.5"/>') }
  ];

  var cur = DEFAULT;
  try { cur = localStorage.getItem('ay-cursor') || DEFAULT; } catch (e) {}
  function style(id) { for (var i = 0; i < STYLES.length; i++) if (STYLES[i].id === id) return STYLES[i]; return STYLES[0]; }

  /* ---------- CSS ---------- */
  var css = [
    'html.ay-cc,html.ay-cc *{cursor:none!important}',
    'html.ay-cc input,html.ay-cc textarea,html.ay-cc [contenteditable=true]{cursor:text!important}',
    'html.ay-cc select,html.ay-cc video[controls]{cursor:auto!important}',
    'html.ay-cc .fx-ring,html.ay-cc .fx-sw{display:none!important}',
    '#ay-cur{position:fixed;left:0;top:0;z-index:100000;pointer-events:none;opacity:0;transition:opacity .2s;will-change:transform}',
    '#ay-cur.on{opacity:1}#ay-cur.native{opacity:0!important}',
    '#ay-cur .ic{position:absolute;left:0;top:0;transition:transform .16s cubic-bezier(.3,1.6,.5,1);filter:drop-shadow(0 1px 2px rgba(0,0,0,.55))}',
    '#ay-cur.hot .ic{transform:scale(1.3)}#ay-cur.down .ic{transform:scale(.82)}',
    '#ay-cur svg{display:block;overflow:visible}',
    /* animations per style */
    '#ay-cur[data-s=neon] svg{animation:aypulse 2s ease-in-out infinite}',
    '@keyframes aypulse{0%,100%{filter:drop-shadow(0 0 3px rgba(56,200,255,.85))}50%{filter:drop-shadow(0 0 11px rgba(255,45,247,.95))}}',
    '#ay-cur[data-s=pen] svg{animation:aywr 1.6s ease-in-out infinite}',
    '#ay-cur[data-s=brush] svg{animation:aywr 2.2s ease-in-out infinite}',
    '@keyframes aywr{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}',
    '#ay-cur .tip{animation:ayhue 3s linear infinite}@keyframes ayhue{to{filter:hue-rotate(360deg)}}',
    '#ay-cur .star{transform-box:fill-box;transform-origin:center;animation:aytw 1.2s ease-in-out infinite}',
    '@keyframes aytw{0%,100%{transform:scale(.8) rotate(0)}50%{transform:scale(1.2) rotate(25deg)}}',
    '#ay-cur .ring{transform-box:fill-box;transform-origin:center;animation:ayspin 5s linear infinite}@keyframes ayspin{to{transform:rotate(360deg)}}',
    '#ay-cur.hot[data-s=target] .ring{animation-duration:1.5s}',
    '.ay-rip{position:fixed;z-index:99999;pointer-events:none;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;border:2px solid var(--c,#8A4DFF);animation:ayrip .6s ease-out forwards}',
    '@keyframes ayrip{to{transform:scale(6);opacity:0}}',
    /* picker */
    '#ay-cs{position:fixed;left:18px;bottom:18px;z-index:76;display:flex;align-items:center;gap:8px}',
    '#ay-cs .tg{padding:10px 16px;border-radius:999px;border:1px solid var(--line);background:var(--hdr);color:var(--text);font:600 .85rem "Manrope",system-ui,sans-serif;backdrop-filter:blur(10px)}',
    '#ay-cs .tg:hover{border-color:#38C8FF}',
    '#ay-cs .row{display:none;gap:6px;padding:6px;border-radius:999px;border:1px solid var(--line);background:var(--hdr);backdrop-filter:blur(10px)}',
    '#ay-cs.open .row{display:flex}',
    '#ay-cs .row button{width:42px;height:42px;border-radius:50%;border:1px solid transparent;background:rgba(255,255,255,.06);padding:0;display:grid;place-items:center}',
    '#ay-cs .row button svg{width:26px;height:26px}',
    '#ay-cs .row button:hover{border-color:#8A4DFF}',
    '#ay-cs .row button.on{border-color:#38C8FF;background:rgba(56,200,255,.18)}'
  ].join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- pointer element ---------- */
  var el = document.createElement('div'); el.id = 'ay-cur';
  el.innerHTML = '<div class="ic"></div>';
  document.body.appendChild(el);
  var ic = el.firstChild, active = style(cur);

  function apply(id) {
    active = style(id); cur = active.id;
    el.setAttribute('data-s', active.id);
    ic.innerHTML = active.svg;
    ic.style.left = (-active.hx) + 'px'; ic.style.top = (-active.hy) + 'px';
    ic.style.transformOrigin = active.hx + 'px ' + active.hy + 'px';
    var sv = ic.firstChild; if (sv) sv.style.transformOrigin = active.hx + 'px ' + active.hy + 'px';
    el.style.setProperty('--c', active.rip);
    try { localStorage.setItem('ay-cursor', cur); } catch (e) {}
    if (window.AYFX && window.AYFX.setMode) window.AYFX.setMode(active.trail);
    if (label) label.textContent = 'Cursor: ' + active.name;
    if (row) [].forEach.call(row.children, function (b) { b.classList.toggle('on', b.dataset.id === cur); });
  }

  /* ---------- picker ---------- */
  var label = null, row = null;
  if (SHOW_SWITCHER) {
    var box = document.createElement('div'); box.id = 'ay-cs';
    box.innerHTML = '<button type="button" class="tg"></button><div class="row"></div>';
    document.body.appendChild(box);
    label = box.querySelector('.tg'); row = box.querySelector('.row');
    STYLES.forEach(function (s) {
      var b = document.createElement('button'); b.type = 'button'; b.dataset.id = s.id; b.title = s.name; b.setAttribute('aria-label', s.name);
      b.innerHTML = s.svg; b.onclick = function () { apply(s.id); box.classList.remove('open'); };
      row.appendChild(b);
    });
    label.onclick = function () { box.classList.toggle('open'); };
    try {
      if (!localStorage.getItem('ay-cursor-hint')) setTimeout(function () {
        var h = document.createElement('div'); h.id = 'ay-hint'; h.textContent = 'Try 5 different mouse pointers';
        h.style.cssText = 'position:fixed;left:18px;bottom:64px;z-index:77;padding:9px 14px;border-radius:12px;background:linear-gradient(90deg,#3FB6F2,#8A4DFF 60%,#C23DEB);color:#fff;font:700 .8rem Manrope,system-ui,sans-serif;box-shadow:0 10px 24px rgba(138,77,255,.45)';
        document.body.appendChild(h); localStorage.setItem('ay-cursor-hint', '1');
        setTimeout(function () { h.remove(); }, 7000); label.addEventListener('click', function () { h.remove(); });
      }, 4500);
    } catch (e) {}
  }

  /* ---------- movement ---------- */
  var HOT = 'a,button,[role=button],label,summary,.card,.step,.chip,.btn,.ms-card,.rvw-tab,.bc,figure,.gift';
  var NATIVE = 'input,textarea,select,[contenteditable=true],video[controls]';
  var started = false;
  function onMove(e) {
    try {
      if (!started) { started = true; document.documentElement.classList.add('ay-cc'); }
      el.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
      el.classList.add('on');
      var t = e.target;
      if (t && t.closest) {
        el.classList.toggle('native', !!t.closest(NATIVE));
        el.classList.toggle('hot', !!t.closest(HOT));
      }
    } catch (err) { document.documentElement.classList.remove('ay-cc'); }
  }
  document.addEventListener('mousemove', onMove, { passive: true });
  document.addEventListener('mousedown', function (e) {
    el.classList.add('down');
    var r = document.createElement('div'); r.className = 'ay-rip';
    r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; r.style.setProperty('--c', active.rip);
    document.body.appendChild(r); setTimeout(function () { r.remove(); }, 650);
  });
  document.addEventListener('mouseup', function () { el.classList.remove('down'); });
  document.documentElement.addEventListener('mouseleave', function () { el.classList.remove('on'); });
  document.documentElement.addEventListener('mouseenter', function () { if (started) el.classList.add('on'); });
  window.addEventListener('error', function () { document.documentElement.classList.remove('ay-cc'); });

  setTimeout(function () { apply(cur); }, 0);
})();
