/* =====================================================
   AYSHSIKA features.js
   2 Quick quote builder   3 Portfolio filter + lightbox
   4 Logo intro            5 Chat assistant bubble
   6 Hero background video 8 Tamil / English toggle
   Add before </body>:  <script src="features.js" defer></script>
   ===================================================== */
(function () {
  'use strict';
  var WA = '94752017057';
  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function wa(m) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(m); }
  var lang = 'en'; /* Tamil button removed: site stays English */
  try { localStorage.removeItem('ay-lang'); } catch (e) {}
  function t(en, ta) { return lang === 'ta' ? ta : en; }
  var hooks = [];
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- CSS ---------- */
  var st = document.createElement('style');
  st.textContent = [
    'body{overflow-x:hidden}',
    /* intro */
    '#ay-intro{position:fixed;inset:0;z-index:99999;background:#070722;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;transition:opacity .6s;cursor:pointer}',
    '#ay-intro svg{width:min(52vmin,320px);height:auto}',
    '#ay-intro path{stroke-dasharray:1;stroke-dashoffset:1;animation:ayd 1.3s ease forwards}',
    '#ay-intro path:nth-child(2){animation-delay:.2s}#ay-intro path:nth-child(3){animation-delay:.4s}#ay-intro path:nth-child(4){animation-delay:.6s}',
    '#ay-intro p{margin:0;color:#fff;letter-spacing:.5em;font:700 1.1rem Manrope,sans-serif;opacity:0;animation:ayf .8s 1.1s forwards}',
    '@keyframes ayd{to{stroke-dashoffset:0}}@keyframes ayf{to{opacity:1}}',
    /* filter + lightbox */
    '.ay-filter{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:20px 0 12px}',
    '.ay-sub{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 22px}.ay-sub button{padding:6px 14px;font-size:.8rem;opacity:.9}',
    '@keyframes ayin{from{opacity:0;transform:translateY(12px)}}',
    '.ay-empty{text-align:center;color:var(--muted);margin:24px 0}',
    '.ay-cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin:26px 0 8px}',
    '.ay-cat{position:relative;overflow:hidden;min-height:180px;border-radius:20px;border:1px solid var(--line);background:#0e0c26;color:#fff;cursor:pointer;padding:18px;text-align:left;display:flex;flex-direction:column;justify-content:flex-end;gap:3px;font-family:inherit;transition:transform .25s,border-color .25s,box-shadow .25s}',
    '.ay-cat .th{position:absolute;inset:0;z-index:0;background:linear-gradient(135deg,rgba(56,200,255,.30),rgba(138,77,255,.40),rgba(255,45,247,.30)) center/cover no-repeat;transition:transform .5s}',
    '.ay-cat::after{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(7,6,24,.05) 20%,rgba(7,6,24,.88))}',
    '.ay-cat b,.ay-cat small{position:relative;z-index:2}.ay-cat b{font-size:1.1rem}.ay-cat small{opacity:.85}',
    '.ay-cat .ic{position:absolute;z-index:2;top:14px;left:16px;font-size:1.6rem}',
    '.ay-cat:hover{transform:translateY(-4px);border-color:#8A4DFF;box-shadow:0 18px 40px rgba(138,77,255,.35)}.ay-cat:hover .th{transform:scale(1.08)}',
    '.ay-cat.on{border-color:#38C8FF;box-shadow:0 0 0 2px rgba(56,200,255,.45),0 18px 40px rgba(56,200,255,.25)}',
    '.ay-hint{text-align:center;color:var(--muted);margin:14px 0 0}',
    '.ay-phead{display:none;align-items:center;justify-content:space-between;gap:12px;margin:30px 0 6px;scroll-margin-top:150px}',
    '.ay-phead b{font:600 1.7rem "Cormorant Garamond",Georgia,serif}',
    '.ay-close{padding:8px 16px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:inherit;font:600 .85rem inherit;cursor:pointer}.ay-close:hover{border-color:#FF2DF7}',
    '.ay-filter button,.ay-sub button,.ay-opt,.ay-back{padding:9px 18px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:inherit;font:600 .9rem inherit;cursor:pointer;transition:.2s}',
    '.ay-filter button:hover,.ay-sub button:hover,.ay-opt:hover{border-color:#8A4DFF}',
    '.ay-filter button.on,.ay-sub button.on,.ay-opt.on{background:linear-gradient(90deg,#3FB6F2,#8A4DFF 60%,#C23DEB);border-color:transparent;color:#fff}',
    '#work .gallery figure{cursor:zoom-in}',
    '#ay-lb{position:fixed;inset:0;z-index:9990;background:rgba(4,3,14,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px}',
    '#ay-lb img{max-width:min(92vw,1000px);max-height:72vh;border-radius:14px;object-fit:contain}',
    '#ay-lb p{margin:0;color:#fff;text-align:center;max-width:640px}',
    '#ay-lb button{position:absolute;border:0;background:rgba(255,255,255,.12);color:#fff;width:48px;height:48px;border-radius:50%;font-size:1.4rem;cursor:pointer}',
    '#ay-lb .x{top:18px;right:18px}#ay-lb .p{left:18px;top:50%}#ay-lb .n{right:18px;top:50%}',
    /* quote */
    '.ay-q{max-width:760px;margin:26px auto 0;padding:clamp(22px,4vw,40px);border-radius:24px;border:1px solid var(--line);background:var(--card)}',
    '.ay-dots{display:flex;gap:8px;margin-bottom:18px}.ay-dots i{flex:1;height:4px;border-radius:4px;background:var(--line)}.ay-dots i.on{background:linear-gradient(90deg,#38C8FF,#8A4DFF,#FF2DF7)}',
    '.ay-q h3{margin:0 0 16px;font-size:1.3rem}.ay-opts{display:flex;flex-wrap:wrap;gap:10px}',
    '.ay-q input{width:100%;margin:6px 0 16px;padding:13px 16px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:inherit;font:inherit}',
    '.ay-sum{color:var(--muted);line-height:1.8;margin:0 0 12px}.ay-back{margin-top:18px;font-size:.85rem}',
    /* bot */
    '#ay-bot{position:fixed;left:18px;bottom:72px;z-index:76}',
    '#ay-bot .av{width:62px;height:62px;border-radius:50%;padding:0;border:2px solid #8A4DFF;overflow:hidden;cursor:pointer;background:#222;box-shadow:0 8px 24px rgba(138,77,255,.45);animation:aybob 3s ease-in-out infinite}',
    '#ay-bot .av img{width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block}',
    '@keyframes aybob{50%{transform:translateY(-5px)}}',
    '#ay-bot .box,#ay-bot .nudge{position:absolute;left:0;bottom:76px;width:min(290px,80vw);padding:16px;border-radius:18px;border:1px solid var(--line);background:var(--bg,#070722);box-shadow:0 20px 50px rgba(0,0,0,.45)}',
    '#ay-bot .nudge{width:auto;white-space:nowrap;padding:10px 16px;font-weight:700;font-size:.9rem}',
    '#ay-bot [hidden]{display:none}',
    '#ay-bot .box p{margin:0 0 10px;font-size:.95rem}',
    '#ay-bot .box a{display:block;margin-top:8px;padding:10px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:inherit;text-decoration:none;font-weight:600;font-size:.9rem}',
    '#ay-bot .box a:hover{border-color:#8A4DFF}',
    '@media(min-width:701px){#ay-bot{bottom:72px}}@media(max-width:700px){#ay-bot{bottom:18px}#ay-bot .av{width:54px;height:54px}}',
    /* hero video */
    '.ay-hv{position:absolute;top:0;bottom:0;left:50%;width:100vw;margin-left:-50vw;z-index:-1;overflow:hidden;opacity:.28;pointer-events:none;-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent)}',
    '.ay-hv video{width:100%;height:100%;object-fit:cover}',
    /* language */
    '.ay-lang{border:1px solid var(--line);background:transparent;color:inherit;border-radius:999px;padding:3px 14px;font:700 .8rem inherit;cursor:pointer}',
    '.ay-lang.fl{position:fixed;top:10px;right:10px;z-index:80;background:var(--hdr)}',
    'html[lang=ta] h1,html[lang=ta] h2,html[lang=ta] h3,html[lang=ta] p,html[lang=ta] a,html[lang=ta] button,html[lang=ta] span,html[lang=ta] small,html[lang=ta] b,html[lang=ta] em,html[lang=ta] label,html[lang=ta] input,html[lang=ta] textarea{font-family:"Noto Sans Tamil","Manrope",sans-serif}',
    'html[lang=ta] h1{font-size:clamp(2.2rem,5vw,4rem);line-height:1.25}'
  ].join('');
  document.head.appendChild(st);

  /* ---------- 4. Logo intro (once per visit) ---------- */
  var seen = false;
  try { seen = sessionStorage.getItem('ay-intro'); } catch (e) {}
  if (!seen && !reduce && innerWidth >= 700 && !document.documentElement.classList.contains('ay-lite') && document.body.dataset.page === 'home') {
    var ov = document.createElement('div');
    ov.id = 'ay-intro';
    ov.innerHTML = '<svg viewBox="0 0 500 520" aria-hidden="true"><defs><linearGradient id="giA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38C8FF"/><stop offset=".5" stop-color="#8A4DFF"/><stop offset="1" stop-color="#FF2DF7"/></linearGradient></defs><g fill="none" stroke="url(#giA)" stroke-width="6" stroke-linejoin="miter"><path pathLength="1" d="M40,490 L250,30 L460,490"/><path pathLength="1" d="M85,490 L250,95 L415,490"/><path pathLength="1" d="M130,490 L250,160 L370,490"/><path pathLength="1" d="M175,490 L250,225 L325,490"/></g></svg><p>AYSHSIKA</p>';
    document.body.appendChild(ov);
    var done = function () { ov.style.opacity = 0; setTimeout(function () { ov.remove(); }, 650); };
    ov.addEventListener('click', done);
    setTimeout(done, 2500);
    try { sessionStorage.setItem('ay-intro', '1'); } catch (e) {}
  }

  /* ---------- 3. Portfolio filter + lightbox ---------- */
  function portfolio() {
    var g = q('#work .gallery'); if (!g) return;
    var figs = qa('figure', g);
    var ORDER = ['Graphic Design', 'Interior Design', 'Video Editing', 'Web Development', 'UI/UX Design'];
    var ICON = { 'Graphic Design': '\uD83C\uDFA8', 'Interior Design': '\uD83C\uDFE0', 'Video Editing': '\uD83C\uDFAC', 'Web Development': '\uD83D\uDCBB', 'UI/UX Design': '\uD83D\uDCF1' };
    figs.forEach(function (fg) {
      fg.dataset.cat = fg.dataset.cat || ((q('figcaption', fg) || {}).textContent || 'Work').trim();
      fg.dataset.sub = fg.dataset.sub || 'More';
    });
    var cur = '', curSub = 'All';
    var tiles = document.createElement('div'); tiles.className = 'ay-cats';
    var hint = document.createElement('p'); hint.className = 'ay-hint'; hint.textContent = 'Tap a category to see all the work.';
    var head = document.createElement('div'); head.className = 'ay-phead';
    var sub = document.createElement('div'); sub.className = 'ay-sub';
    var empty = document.createElement('p'); empty.className = 'ay-empty'; empty.textContent = 'Our projects will appear here soon.'; empty.style.display = 'none';
    var par = g.parentNode;
    [tiles, hint, empty, head, sub].forEach(function (n) { par.insertBefore(n, g); });

    function ok(fg) { return fg.dataset.broken !== '1'; }
    function cats() {
      var out = [];
      ORDER.concat(figs.map(function (fg) { return fg.dataset.cat; })).forEach(function (c) {
        if (out.indexOf(c) < 0 && figs.some(function (fg) { return ok(fg) && fg.dataset.cat === c; })) out.push(c);
      });
      return out;
    }
    function thumb(c) {
      var fg = figs.filter(function (x) { return ok(x) && x.dataset.cat === c; })[0]; if (!fg) return '';
      var m = q('img', fg); if (m) return m.getAttribute('src') || '';
      var v = q('video', fg); return v ? (v.getAttribute('poster') || '') : '';
    }
    function chip(parent, label, on, fn) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.className = on ? 'on' : ''; b.onclick = fn; parent.appendChild(b);
    }
    function build() {
      var cs = cats();
      empty.style.display = cs.length ? 'none' : 'block';
      if (cur && cs.indexOf(cur) < 0) { cur = ''; curSub = 'All'; }
      tiles.innerHTML = ''; sub.innerHTML = ''; head.innerHTML = '';
      cs.forEach(function (c) {
        var n = figs.filter(function (fg) { return ok(fg) && fg.dataset.cat === c; }).length;
        var b = document.createElement('button'); b.type = 'button'; b.className = 'ay-cat' + (c === cur ? ' on' : '');
        b.innerHTML = '<span class="th"></span><span class="ic">' + (ICON[c] || '\u2728') + '</span><b></b><small></small>';
        b.querySelector('b').textContent = c;
        b.querySelector('small').textContent = n + (n > 1 ? ' works' : ' work') + (c === cur ? ' \u2022 open' : ' \u2192');
        var th = thumb(c); if (th) b.querySelector('.th').style.backgroundImage = 'url("' + th + '")';
        b.onclick = function () {
          if (cur === c) { cur = ''; curSub = 'All'; build(); return; }
          cur = c; curSub = 'All'; build();
          setTimeout(function () { head.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
        };
        tiles.appendChild(b);
      });
      hint.style.display = (!cur && cs.length) ? '' : 'none';
      var inCat = figs.filter(function (x) { return ok(x) && x.dataset.cat === cur; });
      if (cur) {
        head.style.display = 'flex';
        head.innerHTML = '<b></b><button type="button" class="ay-close">\u2715 Close</button>';
        head.querySelector('b').textContent = cur + ' (' + inCat.length + ')';
        head.querySelector('.ay-close').onclick = function () { cur = ''; curSub = 'All'; build(); };
        var subs = [];
        inCat.forEach(function (x) { if (subs.indexOf(x.dataset.sub) < 0) subs.push(x.dataset.sub); });
        if (curSub !== 'All' && subs.indexOf(curSub) < 0) curSub = 'All';
        if (subs.length > 1) {
          chip(sub, 'All (' + inCat.length + ')', curSub === 'All', function () { curSub = 'All'; build(); });
          subs.forEach(function (s) {
            var n2 = inCat.filter(function (x) { return x.dataset.sub === s; }).length;
            chip(sub, s + ' (' + n2 + ')', curSub === s, function () { curSub = s; build(); });
          });
        }
      } else head.style.display = 'none';
      var k = 0;
      figs.forEach(function (x) {
        var show = !!cur && ok(x) && x.dataset.cat === cur && (curSub === 'All' || x.dataset.sub === curSub);
        x.style.display = show ? '' : 'none';
        if (show) { x.style.animation = 'none'; void x.offsetWidth; x.style.animation = 'ayin .45s ease both'; x.style.animationDelay = (k++ * 45) + 'ms'; }
      });
      g.style.display = cur ? '' : 'none';
    }
    build();

    /* check which files really exist (images/ first, then the main folder) */
    function candidates(m) {
      var u = (m.getAttribute('src') || '').split('#')[0], list = [u], root = u.replace(/^(images|videos)\//, '');
      if (root !== u) list.push(root);
      var fb = m.getAttribute('data-fb'); if (fb) { list.push(fb); list.push(fb.replace(/^(images|videos)\//, '')); }
      return list;
    }
    function firstOk(list, i, done) {
      if (i >= list.length) return done('');
      fetch(list[i], { method: 'HEAD' }).then(function (r) { if (r.ok) done(list[i]); else firstOk(list, i + 1, done); })
        .catch(function () { done(list[0]); });
    }
    figs.forEach(function (fg) {
      var m = q('img', fg) || q('video', fg);
      if (!m || !window.fetch || location.protocol === 'file:') return;
      var raw = m.getAttribute('src') || '', orig = raw.split('#')[0], frag = raw.indexOf('#') > -1 ? '#' + raw.split('#')[1] : '';
      firstOk(candidates(m), 0, function (found) {
        if (!found) { fg.dataset.broken = '1'; build(); }
        else if (found !== orig) { m.dataset.root = '1'; m.src = found + frag; build(); }
      });
    });
    var bt; document.addEventListener('ay:broken', function () { clearTimeout(bt); bt = setTimeout(build, 120); });

    /* hover = silent video preview */
    qa('video', g).forEach(function (v) {
      var fg = v.closest('figure');
      fg.addEventListener('mouseenter', function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); });
      fg.addEventListener('mouseleave', function () { v.pause(); });
    });

    var lb, idx = 0, list = [];
    function show() {
      var f = list[idx], im = q('img', f), vd = q('video', f), li = lb.querySelector('img'), old = lb.querySelector('video');
      if (old) old.remove();
      if (vd) {
        li.style.display = 'none';
        var nv = document.createElement('video'); nv.src = vd.getAttribute('src').split('#')[0]; nv.controls = true; nv.autoplay = true; nv.playsInline = true;
        nv.style.cssText = 'max-width:min(92vw,1000px);max-height:72vh;border-radius:14px;background:#000';
        li.parentNode.insertBefore(nv, li);
      } else { li.style.display = ''; li.src = im.src; li.alt = im.alt; }
      lb.querySelector('p').textContent = (q('figcaption', f).textContent || '') + (f.dataset.note ? ' \u2013 ' + f.dataset.note : '');
    }
    function close() { if (lb) { lb.remove(); lb = null; document.removeEventListener('keydown', key); } }
    function step(d) { idx = (idx + d + list.length) % list.length; show(); }
    function key(e) { if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }
    g.addEventListener('click', function (e) {
      var f = e.target.closest('figure'); if (!f) return;
      list = figs.filter(function (x) { return x.style.display !== 'none'; }); idx = list.indexOf(f);
      lb = document.createElement('div'); lb.id = 'ay-lb';
      lb.innerHTML = '<button class="x" aria-label="Close">&times;</button><button class="p" aria-label="Previous">&lsaquo;</button><img alt=""><p></p><button class="n" aria-label="Next">&rsaquo;</button>';
      lb.onclick = function (ev) { if (ev.target === lb || ev.target.className === 'x') close(); };
      lb.querySelector('.p').onclick = function () { step(-1); };
      lb.querySelector('.n').onclick = function () { step(1); };
      document.body.appendChild(lb); document.addEventListener('keydown', key); show();
    });
  }

  /* ---------- 2. Quick quote builder ---------- */
  function quote() {
    var ct = q('#contact'); if (!ct) return;
    var sec = document.createElement('section'); sec.id = 'quote'; sec.className = 'wrap sec';
    ct.parentNode.insertBefore(sec, ct);
    var OPT = [
      [['Logo / Graphic Design', '\u0bb2\u0bcb\u0b95\u0bcb / \u0b95\u0bbf\u0bb0\u0bbe\u0b83\u0baa\u0bbf\u0b95\u0bcd \u0b9f\u0bbf\u0b9a\u0bc8\u0ba9\u0bcd'], ['Website', '\u0bb5\u0bc6\u0baa\u0bcd\u0b9a\u0bc8\u0b9f\u0bcd'], ['Video Editing', '\u0bb5\u0bc0\u0b9f\u0bbf\u0baf\u0bcb \u0b8e\u0b9f\u0bbf\u0b9f\u0bcd'], ['Interior Design', '\u0b87\u0ba9\u0bcd\u0b9f\u0bc0\u0bb0\u0bbf\u0baf\u0bb0\u0bcd'], ['UI/UX Design', 'UI/UX \u0b9f\u0bbf\u0b9a\u0bc8\u0ba9\u0bcd']],
      [['Under Rs. 10,000', 'Rs. 10,000-\u0b95\u0bcd\u0b95\u0bc1 \u0b95\u0bc0\u0bb4\u0bcd'], ['Rs. 10,000 - 50,000', 'Rs. 10,000 - 50,000'], ['Above Rs. 50,000', 'Rs. 50,000-\u0b95\u0bcd\u0b95\u0bc1 \u0bae\u0bc7\u0bb2\u0bcd'], ['Not sure yet', '\u0ba4\u0bc6\u0bb0\u0bbf\u0baf\u0bb5\u0bbf\u0bb2\u0bcd\u0bb2\u0bc8']],
      [['Urgent (within 3 days)', '\u0b85\u0bb5\u0b9a\u0bb0\u0bae\u0bcd (3 \u0ba8\u0bbe\u0bb3\u0bcd)'], ['Within 1 week', '1 \u0bb5\u0bbe\u0bb0\u0ba4\u0bcd\u0ba4\u0bbf\u0bb1\u0bcd\u0b95\u0bc1\u0bb3\u0bcd'], ['2 weeks or more', '2 \u0bb5\u0bbe\u0bb0\u0bae\u0bcd \u0b85\u0bb2\u0bcd\u0bb2\u0ba4\u0bc1 \u0b85\u0ba4\u0bb1\u0bcd\u0b95\u0bc1 \u0bae\u0bc7\u0bb2\u0bcd'], ['Flexible', '\u0b8e\u0baa\u0bcd\u0baa\u0bcb\u0ba4\u0bc1\u0bae\u0bcd \u0b9a\u0bb0\u0bbf']]
    ];
    var Q = [['What do you need?', '\u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0b8e\u0ba9\u0bcd\u0ba9 \u0bb5\u0bc7\u0ba3\u0bcd\u0b9f\u0bc1\u0bae\u0bcd?'], ['Your budget?', '\u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0baa\u0b9f\u0bcd\u0b9c\u0bc6\u0b9f\u0bcd?'], ['When do you need it?', '\u0b8e\u0baa\u0bcd\u0baa\u0bcb\u0ba4\u0bc1 \u0bb5\u0bc7\u0ba3\u0bcd\u0b9f\u0bc1\u0bae\u0bcd?']];
    var S = [-1, -1, -1], step = 0, nm = '';
    /* ESTIMATE RANGES now come from prices.js (edit prices there) */
    var DEF = [[5000, 15000], [25000, 120000], [3000, 20000], [15000, 80000], [10000, 60000]], PK = ['graphic', 'web', 'video', 'interior', 'uiux'];
    var EST = PK.map(function (k, i) { var P = window.AY_PRICES; return (P && P[k]) ? [P[k].from, P[k].to] : DEF[i]; });
    function money(n) { return n.toLocaleString('en-US'); }
    function estHtml() {
      var e = EST[S[0]]; if (!e) return '';
      return '<p class="ay-est">' + t('Estimated price', '\u0bae\u0ba4\u0bbf\u0baa\u0bcd\u0baa\u0bc0\u0b9f\u0bcd\u0b9f\u0bc1 \u0bb5\u0bbf\u0bb2\u0bc8') + ': <b>Rs. ' + money(e[0]) + ' - ' + money(e[1]) + '</b><br><small>' + t('Final price is confirmed after we see your brief.' + (S[2] === 0 ? ' Urgent orders may change the price.' : ''), '\u0b87\u0bb1\u0bc1\u0ba4\u0bbf \u0bb5\u0bbf\u0bb2\u0bc8 \u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0ba4\u0bbf\u0b9f\u0bcd\u0b9f\u0ba4\u0bcd\u0ba4\u0bc8\u0baa\u0bcd \u0baa\u0bbe\u0bb0\u0bcd\u0ba4\u0bcd\u0ba4\u0baa\u0bbf\u0bb1\u0b95\u0bc1.') + '</small></p>';
    }
    function render() {
      var h = '<p class="kick">' + t('QUICK QUOTE', '\u0bb5\u0bbf\u0bb0\u0bc8\u0bb5\u0bc1 \u0bae\u0ba4\u0bbf\u0baa\u0bcd\u0baa\u0bc0\u0b9f\u0bc1') + '</p><h2>' + t('Get a quote in <span class="grad">3 steps</span>', '<span class="grad">3 \u0b9a\u0bc6\u0bb2\u0bcd\u0b95\u0bb3\u0bbf\u0bb2\u0bcd</span> \u0bae\u0ba4\u0bbf\u0baa\u0bcd\u0baa\u0bc0\u0b9f\u0bc1') + '</h2><div class="ay-q"><div class="ay-dots">';
      for (var i = 0; i < 4; i++) h += '<i class="' + (i <= step ? 'on' : '') + '"></i>';
      h += '</div>';
      if (step < 3) {
        h += '<h3>' + t(Q[step][0], Q[step][1]) + '</h3><div class="ay-opts">';
        OPT[step].forEach(function (o, k) { h += '<button type="button" class="ay-opt' + (S[step] === k ? ' on' : '') + '" data-k="' + k + '">' + t(o[0], o[1]) + '</button>'; });
        h += '</div>';
      } else {
        var m = 'Hi Ayshsika, I need ' + OPT[0][S[0]][0] + '. Budget: ' + OPT[1][S[1]][0] + '. Needed: ' + OPT[2][S[2]][0] + '.' + (nm ? ' My name: ' + nm : '');
        h += '<h3>' + t('Almost done!', '\u0b95\u0bbf\u0b9f\u0bcd\u0b9f\u0ba4\u0bcd\u0ba4\u0b9f\u0bcd\u0b9f \u0bae\u0bc1\u0b9f\u0bbf\u0b9e\u0bcd\u0b9a\u0bc1!') + '</h3><p class="ay-sum">' + OPT[0][S[0]][t(0, 1)] + ' &middot; ' + OPT[1][S[1]][t(0, 1)] + ' &middot; ' + OPT[2][S[2]][t(0, 1)] + '</p>' + estHtml() + '<input id="ayNm" placeholder="' + t('Your name (optional)', '\u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0baa\u0bc6\u0baf\u0bb0\u0bcd (\u0bb5\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0bae\u0bcd)') + '" value="' + nm.replace(/"/g, '') + '"><a id="ayGo" class="btn pri" href="' + wa(m) + '" target="_blank" rel="noopener">' + t('Send on WhatsApp', 'WhatsApp-\u0bb2\u0bcd \u0b85\u0ba9\u0bc1\u0baa\u0bcd\u0baa\u0bc1') + '</a>';
      }
      if (step > 0) h += '<br><button type="button" class="ay-back">&larr; ' + t('Back', '\u0baa\u0bbf\u0ba9\u0bcd') + '</button>';
      sec.innerHTML = h + '</div>';
      qa('.ay-opt', sec).forEach(function (b) { b.onclick = function () { S[step] = +b.dataset.k; step++; render(); }; });
      var bk = q('.ay-back', sec); if (bk) bk.onclick = function () { step--; render(); };
      var inp = q('#ayNm', sec);
      if (inp) inp.oninput = function () {
        nm = inp.value.trim();
        q('#ayGo', sec).href = wa('Hi Ayshsika, I need ' + OPT[0][S[0]][0] + '. Budget: ' + OPT[1][S[1]][0] + '. Needed: ' + OPT[2][S[2]][0] + '.' + (nm ? ' My name: ' + nm : ''));
      };
    }
    hooks.push(render); render();
  }

  /* ---------- 5. Chat assistant ---------- */
  function assistant() {
    var b = document.createElement('div'); b.id = 'ay-bot';
    b.innerHTML = '<div class="box" hidden></div><div class="nudge" hidden></div><button class="av" type="button" aria-label="Chat with us"><img src="images/founder.jpg" alt=""></button>';
    document.body.appendChild(b);
    var box = q('.box', b), nd = q('.nudge', b), open = false;
    function paint() {
      var S = [['Logo / Graphic Design', '\u0bb2\u0bcb\u0b95\u0bcb / \u0b95\u0bbf\u0bb0\u0bbe\u0b83\u0baa\u0bbf\u0b95\u0bcd', 'Graphic Design'], ['Website', '\u0bb5\u0bc6\u0baa\u0bcd\u0b9a\u0bc8\u0b9f\u0bcd', 'a Website'], ['Video Editing', '\u0bb5\u0bc0\u0b9f\u0bbf\u0baf\u0bcb \u0b8e\u0b9f\u0bbf\u0b9f\u0bcd', 'Video Editing'], ['Interior Design', '\u0b87\u0ba9\u0bcd\u0b9f\u0bc0\u0bb0\u0bbf\u0baf\u0bb0\u0bcd', 'Interior Design']];
      var h = '<p>' + t('Hi! \uD83D\uDC4B What do you need today?', '\u0bb5\u0ba3\u0b95\u0bcd\u0b95\u0bae\u0bcd! \uD83D\uDC4B \u0b87\u0ba9\u0bcd\u0bb1\u0bc1 \u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0b8e\u0ba9\u0bcd\u0ba9 \u0bb5\u0bc7\u0ba3\u0bcd\u0b9f\u0bc1\u0bae\u0bcd?') + '</p>';
      S.forEach(function (s) { h += '<a href="' + wa('Hi Ayshsika, I need ' + s[2]) + '" target="_blank" rel="noopener">' + t(s[0], s[1]) + '</a>'; });
      h += '<a href="#quote">' + t('Get a quick quote', '\u0bb5\u0bbf\u0bb0\u0bc8\u0bb5\u0bc1 \u0bae\u0ba4\u0bbf\u0baa\u0bcd\u0baa\u0bc0\u0b9f\u0bc1 \u0baa\u0bc6\u0bb1') + '</a>';
      box.innerHTML = h;
      nd.textContent = t('Need help? \uD83D\uDC4B', '\u0b89\u0ba4\u0bb5\u0bbf \u0bb5\u0bc7\u0ba3\u0bcd\u0b9f\u0bc1\u0bae\u0bbe? \uD83D\uDC4B');
    }
    hooks.push(paint); paint();
    q('.av', b).onclick = function () { open = !open; box.hidden = !open; nd.hidden = true; };
    box.addEventListener('click', function (e) { if (e.target.tagName === 'A' && e.target.getAttribute('href') === '#quote') { open = false; box.hidden = true; } });
    var shown = false; try { shown = sessionStorage.getItem('ay-nudge'); } catch (e) {}
    if (!shown) setTimeout(function () { if (!open) { nd.hidden = false; setTimeout(function () { nd.hidden = true; }, 6000); try { sessionStorage.setItem('ay-nudge', '1'); } catch (e) {} } }, 8000);
  }

  /* ---------- 6. Hero background video (videos/hero.mp4) ---------- */
  function heroVideo() {
    var hero = q('#home'); if (!hero || innerWidth < 700 || reduce || document.documentElement.classList.contains('ay-lite')) return;
    if (navigator.connection && navigator.connection.saveData) return;
    var v = document.createElement('video');
    v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.preload = 'metadata';
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    var s = document.createElement('source'); s.src = 'videos/hero.mp4'; s.type = 'video/mp4'; v.appendChild(s);
    var w = document.createElement('div'); w.className = 'ay-hv'; w.appendChild(v);
    s.addEventListener('error', function () { w.remove(); });
    hero.style.position = 'relative'; hero.insertBefore(w, hero.firstChild);
  }

  /* ---------- 8. Tamil / English ---------- */
  var TA = [
    ['#home h1', '\u0baa\u0bbf\u0bb0\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1\u0b95\u0bb3\u0bcd,<br>\u0b87\u0ba9\u0bcd\u0b9f\u0bc0\u0bb0\u0bbf\u0baf\u0bb0\u0bcd\u0b95\u0bb3\u0bcd,<br>\u0b95\u0ba4\u0bc8\u0b95\u0bb3\u0bcd,<br><em class="g1">\u0b85\u0b95\u0bcd\u0b95\u0bb1\u0bc8\u0baf\u0bc1\u0b9f\u0ba9\u0bcd</em><br><em class="g2">\u0b89\u0bb0\u0bc1\u0bb5\u0bbe\u0b95\u0bcd\u0b95\u0bbf\u0baf\u0ba4\u0bc1.</em>'],
    ['#home .lead', '\u0baa\u0bcb\u0bb8\u0bcd\u0b9f\u0bb0\u0bcd\u0b95\u0bb3\u0bcd, \u0bb2\u0bcb\u0b95\u0bcb\u0b95\u0bcd\u0b95\u0bb3\u0bcd, 2D/3D \u0ba4\u0bbf\u0b9f\u0bcd\u0b9f\u0b99\u0bcd\u0b95\u0bb3\u0bc1\u0b9f\u0ba9\u0bcd \u0b87\u0ba9\u0bcd\u0b9f\u0bc0\u0bb0\u0bbf\u0baf\u0bb0\u0bcd, \u0b8e\u0b9f\u0bbf\u0b9f\u0bcd \u0b9a\u0bc6\u0baf\u0bcd\u0ba4 \u0bb5\u0bc0\u0b9f\u0bbf\u0baf\u0bcb\u0b95\u0bcd\u0b95\u0bb3\u0bcd, \u0ba8\u0bb5\u0bc0\u0ba9 \u0bb5\u0bc6\u0baa\u0bcd\u0b9a\u0bc8\u0b9f\u0bcd\u0b95\u0bb3\u0bcd. \u0b8e\u0bb2\u0bcd\u0bb2\u0bbe\u0bae\u0bcd \u0b92\u0bb0\u0bc7 \u0b95\u0bbf\u0bb0\u0bbf\u0baf\u0bc7\u0b9f\u0bcd\u0b9f\u0bbf\u0bb5\u0bcd \u0bb8\u0bcd\u0b9f\u0bc2\u0b9f\u0bbf\u0baf\u0bcb\u0bb5\u0bbf\u0bb2\u0bcd.'],
    ['#home .btns a.pri', '\u0b9a\u0bc7\u0bb5\u0bc8\u0b95\u0bb3\u0bc8\u0baa\u0bcd \u0baa\u0bbe\u0bb0\u0bcd\u0b95\u0bcd\u0b95'],
    ['#home .btns a:not(.pri)', '\u0bae\u0ba4\u0bbf\u0baa\u0bcd\u0baa\u0bc0\u0b9f\u0bc1 \u0baa\u0bc6\u0bb1'],
    ['#about .kick', '\u0b8e\u0b99\u0bcd\u0b95\u0bb3\u0bc8\u0baa\u0bcd \u0baa\u0bb1\u0bcd\u0bb1\u0bbf'],
    ['#about h2', '\u0ba8\u0bbe\u0b99\u0bcd\u0b95\u0bb3\u0bcd <span class="grad">Ayshsika</span>'],
    ['#about .ab-text p:nth-of-type(2)', 'Ayshsika 2023-\u0bb2\u0bcd \u0ba4\u0bca\u0b9f\u0b99\u0bcd\u0b95\u0bbf\u0baf \u0b95\u0bbf\u0bb0\u0bbf\u0baf\u0bc7\u0b9f\u0bcd\u0b9f\u0bbf\u0bb5\u0bcd \u0bb8\u0bcd\u0b9f\u0bc2\u0b9f\u0bbf\u0baf\u0bcb. \u0baa\u0bbf\u0bb0\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1\u0b95\u0bb3\u0bc8 \u0bb5\u0b9f\u0bbf\u0bb5\u0bae\u0bc8\u0b95\u0bcd\u0b95\u0bbf\u0bb1\u0bcb\u0bae\u0bcd, \u0bb5\u0bc6\u0baa\u0bcd\u0b9a\u0bc8\u0b9f\u0bcd\u0b95\u0bb3\u0bcd \u0b89\u0bb0\u0bc1\u0bb5\u0bbe\u0b95\u0bcd\u0b95\u0bc1\u0b95\u0bbf\u0bb1\u0bcb\u0bae\u0bcd, \u0bb5\u0bc0\u0b9f\u0bbf\u0baf\u0bcb \u0b8e\u0b9f\u0bbf\u0b9f\u0bcd \u0b9a\u0bc6\u0baf\u0bcd\u0b95\u0bbf\u0bb1\u0bcb\u0bae\u0bcd, \u0b87\u0ba9\u0bcd\u0b9f\u0bc0\u0bb0\u0bbf\u0baf\u0bb0\u0bcd \u0b9a\u0bc6\u0baf\u0bcd\u0b95\u0bbf\u0bb1\u0bcb\u0bae\u0bcd. \u0b8e\u0bb2\u0bcd\u0bb2\u0bbe\u0bae\u0bc7 \u0baa\u0bbf\u0bb0\u0bc0\u0bae\u0bbf\u0baf\u0bae\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0ba4\u0bcd\u0ba4\u0bc1\u0b9f\u0ba9\u0bc1\u0bae\u0bcd \u0b95\u0bb5\u0ba9\u0ba4\u0bcd\u0ba4\u0bc1\u0b9f\u0ba9\u0bc1\u0bae\u0bcd.'],
    ['#about .ab-text p:nth-of-type(3)', '\u0b92\u0bb0\u0bc1 \u0b9a\u0bbf\u0bb1\u0bbf\u0baf \u0bb2\u0bcb\u0b95\u0bcb\u0bb5\u0bbf\u0bb2\u0bbf\u0bb0\u0bc1\u0ba8\u0bcd\u0ba4\u0bc1 \u0bae\u0bc1\u0bb4\u0bc1 3D \u0bb5\u0bc0\u0b9f\u0bcd\u0b9f\u0bc1 \u0bb5\u0b9f\u0bbf\u0bb5\u0bae\u0bc8\u0baa\u0bcd\u0baa\u0bc1 \u0bb5\u0bb0\u0bc8, \u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0baf\u0bcb\u0b9a\u0ba9\u0bc8\u0baf\u0bc8 \u0bae\u0b95\u0bcd\u0b95\u0bb3\u0bcd \u0ba8\u0bbf\u0ba9\u0bc8\u0bb5\u0bbf\u0bb2\u0bcd \u0bb5\u0bc8\u0b95\u0bcd\u0b95\u0bc1\u0bae\u0bcd \u0b92\u0ba9\u0bcd\u0bb1\u0bbe\u0b95 \u0bae\u0bbe\u0bb1\u0bcd\u0bb1\u0bc1\u0b95\u0bbf\u0bb1\u0bcb\u0bae\u0bcd.'],
    ['#about .stats div:nth-child(1) span', '\u0b86\u0bb0\u0bae\u0bcd\u0baa\u0bae\u0bcd'], ['#about .stats div:nth-child(2) span', '\u0b95\u0bbf\u0bb0\u0bbf\u0baf\u0bc7\u0b9f\u0bcd\u0b9f\u0bbf\u0bb5\u0bcd \u0b9a\u0bc7\u0bb5\u0bc8\u0b95\u0bb3\u0bcd'], ['#about .stats div:nth-child(3) span', '\u0b9a\u0bca\u0ba8\u0bcd\u0ba4 \u0bb5\u0b9f\u0bbf\u0bb5\u0bae\u0bc8\u0baa\u0bcd\u0baa\u0bc1'],
    ['#founder .kick', '\u0ba8\u0bbf\u0bb1\u0bc1\u0bb5\u0ba9\u0bb0\u0bc8 \u0b9a\u0ba8\u0bcd\u0ba4\u0bbf\u0b95\u0bcd\u0b95\u0bb5\u0bc1\u0bae\u0bcd'],
    ['#founder h2', '\u0ba8\u0bbe\u0ba9\u0bcd Ayshsika-\u0bb5\u0bbf\u0ba9\u0bcd <span class="grad">\u0ba8\u0bbf\u0bb1\u0bc1\u0bb5\u0ba9\u0bb0\u0bcd</span>'],
    ['#founder .fnd > div > p:not(.kick)', '\u0b9a\u0bbf\u0bb1\u0bc1 \u0bb5\u0ba3\u0bbf\u0b95\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0ba4\u0bca\u0bb4\u0bbf\u0bb2\u0bcd\u0bae\u0bc1\u0bb1\u0bc8\u0baf\u0bbe\u0b95\u0ba4\u0bcd \u0ba4\u0bc6\u0bb0\u0bbf\u0baf \u0b89\u0ba4\u0bb5 2023-\u0bb2\u0bcd Ayshsika-\u0bb5\u0bc8\u0ba4\u0bcd \u0ba4\u0bca\u0b9f\u0b99\u0bcd\u0b95\u0bbf\u0ba9\u0bc7\u0ba9\u0bcd. \u0b92\u0bb5\u0bcd\u0bb5\u0bca\u0bb0\u0bc1 \u0bb2\u0bcb\u0b95\u0bcb, \u0bb5\u0bc6\u0baa\u0bcd\u0b9a\u0bc8\u0b9f\u0bcd, \u0bb5\u0bc0\u0b9f\u0bbf\u0baf\u0bcb, \u0b87\u0ba9\u0bcd\u0b9f\u0bc0\u0bb0\u0bbf\u0baf\u0bb0\u0bc8\u0baf\u0bc1\u0bae\u0bcd \u0ba8\u0bbe\u0ba9\u0bc7 \u0b85\u0b95\u0bcd\u0b95\u0bb1\u0bc8\u0baf\u0bc1\u0b9f\u0ba9\u0bcd \u0b9a\u0bc6\u0baf\u0bcd\u0b95\u0bbf\u0bb1\u0bc7\u0ba9\u0bcd; \u0ba8\u0bc0\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0ba4\u0bbf \u0b85\u0b9f\u0bc8\u0baf\u0bc1\u0bae\u0bcd \u0bb5\u0bb0\u0bc8 \u0b89\u0b9f\u0ba9\u0bcd \u0b87\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0bc7\u0ba9\u0bcd.'],
    ['#founder .btn', 'WhatsApp-\u0bb2\u0bcd \u0baa\u0bc7\u0b9a\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd'],
    ['#services .kick', '\u0b9a\u0bc7\u0bb5\u0bc8\u0b95\u0bb3\u0bcd'], ['#services h2', '\u0ba8\u0bbe\u0b99\u0bcd\u0b95\u0bb3\u0bcd <span class="grad">\u0b89\u0bb0\u0bc1\u0bb5\u0bbe\u0b95\u0bcd\u0b95\u0bc1\u0bb5\u0ba4\u0bc1</span>'],
    ['#services .tag', '\u0b92\u0bb0\u0bc1 \u0b9a\u0bc7\u0bb5\u0bc8\u0baf\u0bc8\u0ba4\u0bcd \u0ba4\u0bc7\u0bb0\u0bcd\u0ba8\u0bcd\u0ba4\u0bc6\u0b9f\u0bc1\u0ba4\u0bcd\u0ba4\u0bbe\u0bb2\u0bcd \u0b85\u0ba4\u0bbf\u0bb2\u0bcd \u0b89\u0bb3\u0bcd\u0bb3\u0bb5\u0bc8 \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0bb5\u0bbf\u0bb2\u0bc8\u0b95\u0bb3\u0bc8\u0baa\u0bcd \u0baa\u0bbe\u0bb0\u0bcd\u0b95\u0bcd\u0b95\u0bb2\u0bbe\u0bae\u0bcd.'],
    ['#work .kick', '\u0b8e\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0bb5\u0bc7\u0bb2\u0bc8\u0b95\u0bb3\u0bcd'], ['#work h2', '\u0b8e\u0b99\u0bcd\u0b95\u0bb3\u0bcd <span class="grad">\u0bb5\u0b9f\u0bbf\u0bb5\u0bae\u0bc8\u0baa\u0bcd\u0baa\u0bc1\u0b95\u0bb3\u0bcd</span>'], ['#work .tag', '\u0bb5\u0bbe\u0b9f\u0bbf\u0b95\u0bcd\u0b95\u0bc8\u0baf\u0bbe\u0bb3\u0bb0\u0bcd\u0b95\u0bb3\u0bc1\u0b95\u0bcd\u0b95\u0bbe\u0b95 \u0ba8\u0bbe\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0bae\u0bc1\u0b9f\u0bbf\u0ba4\u0bcd\u0ba4 \u0b9a\u0bbf\u0bb2 \u0ba4\u0bbf\u0b9f\u0bcd\u0b9f\u0b99\u0bcd\u0b95\u0bb3\u0bcd.'],
    ['#prices .kick', '\u0ba4\u0bca\u0b9f\u0b95\u0bcd\u0b95 \u0bb5\u0bbf\u0bb2\u0bc8\u0b95\u0bb3\u0bcd'], ['#prices h2', '\u0ba4\u0bc6\u0bb3\u0bbf\u0bb5\u0bbe\u0ba9 <span class="grad">\u0bb5\u0bbf\u0bb2\u0bc8\u0b95\u0bb3\u0bcd</span>'], ['#prices .tag', '\u0b87\u0bb1\u0bc1\u0ba4\u0bbf \u0bb5\u0bbf\u0bb2\u0bc8 \u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0ba4\u0bbf\u0b9f\u0bcd\u0b9f\u0ba4\u0bcd\u0ba4\u0bc8\u0baa\u0bcd \u0baa\u0bca\u0bb1\u0bc1\u0ba4\u0bcd\u0ba4\u0ba4\u0bc1. \u0b9a\u0bb0\u0bbf\u0baf\u0bbe\u0ba9 \u0bae\u0ba4\u0bbf\u0baa\u0bcd\u0baa\u0bc0\u0b9f\u0bcd\u0b9f\u0bbf\u0bb1\u0bcd\u0b95\u0bc1 \u0bae\u0bc6\u0b9a\u0bc7\u0b9c\u0bcd \u0b9a\u0bc6\u0baf\u0bcd\u0baf\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd.'],
    ['#process .kick', '\u0b8e\u0baa\u0bcd\u0baa\u0b9f\u0bbf \u0bb5\u0bc7\u0bb2\u0bc8 \u0b9a\u0bc6\u0baf\u0bcd\u0b95\u0bbf\u0bb1\u0bcb\u0bae\u0bcd'], ['#process h2', '\u0b8e\u0bb3\u0bbf\u0baf, <span class="grad">\u0baa\u0bbe\u0ba4\u0bc1\u0b95\u0bbe\u0baa\u0bcd\u0baa\u0bbe\u0ba9 \u0b95\u0b9f\u0bcd\u0b9f\u0ba3\u0bae\u0bcd</span>'],
    ['#process .tag', '50% \u0bae\u0bc1\u0ba9\u0bcd\u0baa\u0ba3\u0bae\u0bcd \u0b9a\u0bc6\u0bb2\u0bc1\u0ba4\u0bcd\u0ba4\u0bbf\u0baf \u0baa\u0bbf\u0bb1\u0b95\u0bc1 \u0bb5\u0bc7\u0bb2\u0bc8\u0baf\u0bc8\u0ba4\u0bcd \u0ba4\u0bca\u0b9f\u0b99\u0bcd\u0b95\u0bc1\u0bb5\u0bcb\u0bae\u0bcd. \u0bae\u0bc1\u0ba9\u0bcd\u0ba9\u0bcb\u0b9f\u0bcd\u0b9f\u0ba4\u0bcd\u0ba4\u0bc8 \u0ba8\u0bc0\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0b8f\u0bb1\u0bcd\u0bb1\u0bc1\u0b95\u0bcd\u0b95\u0bca\u0ba3\u0bcd\u0b9f \u0baa\u0bbf\u0bb1\u0b95\u0bc1 \u0bae\u0bc0\u0ba4\u0bbf 50% \u0b9a\u0bc6\u0bb2\u0bc1\u0ba4\u0bcd\u0ba4\u0bbf\u0ba9\u0bbe\u0bb2\u0bcd \u0b87\u0bb1\u0bc1\u0ba4\u0bbf \u0b95\u0bcb\u0baa\u0bcd\u0baa\u0bc1\u0b95\u0bb3\u0bcd \u0b95\u0bbf\u0b9f\u0bc8\u0b95\u0bcd\u0b95\u0bc1\u0bae\u0bcd.'],
    ['#process .step:nth-child(1) h3', '\u0b86\u0bb0\u0bcd\u0b9f\u0bb0\u0bcd \u0b9a\u0bc6\u0baf\u0bcd\u0baf\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd'], ['#process .step:nth-child(1) p', '\u0b86\u0bb0\u0bcd\u0b9f\u0bb0\u0bcd \u0baa\u0b9f\u0bbf\u0bb5\u0ba4\u0bcd\u0ba4\u0bc8 \u0ba8\u0bbf\u0bb0\u0baa\u0bcd\u0baa\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0b85\u0bb2\u0bcd\u0bb2\u0ba4\u0bc1 WhatsApp-\u0bb2\u0bcd \u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0baf\u0bcb\u0b9a\u0ba9\u0bc8\u0baf\u0bc8 \u0b85\u0ba9\u0bc1\u0baa\u0bcd\u0baa\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd.'],
    ['#process .step:nth-child(2) h3', '50% \u0bae\u0bc1\u0ba9\u0bcd\u0baa\u0ba3\u0bae\u0bcd'], ['#process .step:nth-child(2) p', '\u0b86\u0bb0\u0bcd\u0b9f\u0bb0\u0bc8 \u0b89\u0bb1\u0bc1\u0ba4\u0bbf \u0b9a\u0bc6\u0baf\u0bcd\u0baf \u0baa\u0bbe\u0ba4\u0bbf \u0b9a\u0bc6\u0bb2\u0bc1\u0ba4\u0bcd\u0ba4\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd. \u0b89\u0b9f\u0ba9\u0bc7 \u0bb5\u0bc7\u0bb2\u0bc8\u0baf\u0bc8\u0ba4\u0bcd \u0ba4\u0bca\u0b9f\u0b99\u0bcd\u0b95\u0bc1\u0bb5\u0bcb\u0bae\u0bcd.'],
    ['#process .step:nth-child(3) h3', '\u0bae\u0bc1\u0ba9\u0bcd\u0ba9\u0bcb\u0b9f\u0bcd\u0b9f\u0bae\u0bcd \u0baa\u0bbe\u0bb0\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd'], ['#process .step:nth-child(3) p', '\u0bae\u0bc1\u0ba9\u0bcd\u0ba9\u0bcb\u0b9f\u0bcd\u0b9f\u0ba4\u0bcd\u0ba4\u0bc8\u0baa\u0bcd \u0baa\u0bbe\u0bb0\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1 \u0bae\u0bbe\u0bb1\u0bcd\u0bb1\u0b99\u0bcd\u0b95\u0bb3\u0bc8\u0b95\u0bcd \u0b95\u0bc7\u0bb3\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd.'],
    ['#process .step:nth-child(4) h3', '\u0bae\u0bc0\u0ba4\u0bbf\u0baf\u0bc8\u0b9a\u0bcd \u0b9a\u0bc6\u0bb2\u0bc1\u0ba4\u0bcd\u0ba4\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd'], ['#process .step:nth-child(4) p', '\u0bae\u0bc0\u0ba4\u0bbf 50% \u0b9a\u0bc6\u0bb2\u0bc1\u0ba4\u0bcd\u0ba4\u0bbf \u0b87\u0bb1\u0bc1\u0ba4\u0bbf \u0b95\u0bcb\u0baa\u0bcd\u0baa\u0bc1\u0b95\u0bb3\u0bc8\u0baa\u0bcd \u0baa\u0bc6\u0bb1\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd.'],
    ['#reviews .kick', '\u0bae\u0ba4\u0bbf\u0baa\u0bcd\u0baa\u0bc1\u0bb0\u0bc8\u0b95\u0bb3\u0bcd'], ['#reviews h2', '\u0bb5\u0bbe\u0b9f\u0bbf\u0b95\u0bcd\u0b95\u0bc8\u0baf\u0bbe\u0bb3\u0bb0\u0bcd\u0b95\u0bb3\u0bcd <span class="grad">\u0b9a\u0bca\u0bb2\u0bcd\u0bb5\u0ba4\u0bc1</span>'],
    ['#contact .kick', '\u0ba4\u0bca\u0b9f\u0bb0\u0bcd\u0baa\u0bc1'], ['#contact h2', '\u0b9a\u0bc7\u0bb0\u0bcd\u0ba8\u0bcd\u0ba4\u0bc1 <span class="grad">\u0b9a\u0bbf\u0bb1\u0baa\u0bcd\u0baa\u0bbe\u0b95</span> \u0b89\u0bb0\u0bc1\u0bb5\u0bbe\u0b95\u0bcd\u0b95\u0bc1\u0bb5\u0bcb\u0bae\u0bcd'],
    ['#contact .tag', '\u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0b8e\u0ba9\u0bcd\u0ba9 \u0bb5\u0bc7\u0ba3\u0bcd\u0b9f\u0bc1\u0bae\u0bcd \u0b8e\u0ba9\u0bcd\u0bb1\u0bc1 \u0b9a\u0bca\u0bb2\u0bcd\u0bb2\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd. WhatsApp \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0bae\u0bbf\u0ba9\u0bcd\u0ba9\u0b9e\u0bcd\u0b9a\u0bb2\u0bbf\u0bb2\u0bcd \u0baa\u0ba4\u0bbf\u0bb2\u0bcd \u0b85\u0bb3\u0bbf\u0b95\u0bcd\u0b95\u0bbf\u0bb1\u0bcb\u0bae\u0bcd.'],
    ['#contact .cf-title', '\u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0b86\u0bb0\u0bcd\u0b9f\u0bb0\u0bc8 \u0bb5\u0bb4\u0b99\u0bcd\u0b95\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd'], ['#contact .cf button', 'WhatsApp-\u0bb2\u0bcd \u0b85\u0ba9\u0bc1\u0baa\u0bcd\u0baa\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd']
  ];
  function applyLang() {
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
    if (lang === 'ta' && !q('#ay-tafont')) {
      var l = document.createElement('link'); l.id = 'ay-tafont'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;600;700&display=swap'; document.head.appendChild(l);
    }
    TA.forEach(function (p) {
      var el = q(p[0]); if (!el) return;
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === 'ta' ? p[1] : el.dataset.en;
    });
    var lb = q('.ay-lang'); if (lb) lb.textContent = lang === 'ta' ? 'English' : '\u0ba4\u0bae\u0bbf\u0bb4\u0bcd';
    hooks.forEach(function (h) { h(); });
  }
  function langBtn() {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'ay-lang';
    b.onclick = function () { lang = lang === 'ta' ? 'en' : 'ta'; try { localStorage.setItem('ay-lang', lang); } catch (e) {} applyLang(); };
    var tb = q('#tb');
    if (tb) tb.appendChild(b); else { b.classList.add('fl'); document.body.appendChild(b); }
  }

  function init() {
    portfolio(); quote(); assistant(); heroVideo(); applyLang();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
