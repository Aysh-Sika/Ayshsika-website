/* AYSHSIKA studio.js : animations and content for studio.html */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA = '94752017057';
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- file check: looks in images/ first, then the main folder ---------- */
  function exists(u) {
    if (location.protocol === 'file:' || !window.fetch) return Promise.resolve(true);
    return fetch(u, { method: 'HEAD' }).then(function (r) { return r.ok; }).catch(function () { return true; });
  }
  function pick(list) {
    return list.reduce(function (p, u) { return p.then(function (f) { return f ? f : exists(u).then(function (ok) { return ok ? u : ''; }); }); }, Promise.resolve(''));
  }
  function both(u) { return [u, u.replace(/^(images|videos)\//, '')]; }

  /* ---------- hero title letters ---------- */
  var ht = $('#heroTitle'), txt = ht.getAttribute('aria-label');
  ht.innerHTML = txt.toUpperCase().split('').map(function (c, i) { return '<span class="l" style="--i:' + i + '" aria-hidden="true">' + c + '</span>'; }).join('');

  /* ---------- ribbons (repeat the words so the loop never ends) ---------- */
  $$('.trk').forEach(function (t) { t.innerHTML = t.innerHTML + t.innerHTML; });

  /* ---------- menu ---------- */
  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function () { var on = nav.classList.toggle('on'); burger.setAttribute('aria-expanded', on); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('on'); burger.setAttribute('aria-expanded', false); } });

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    $$('[data-r]').forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });
  } else $$('[data-r]').forEach(function (el) { el.classList.add('in'); });

  /* ---------- hero colour blobs follow the mouse a little ---------- */
  var heroEl = $('#top');
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) heroEl.addEventListener('mousemove', function (e) {
    heroEl.style.setProperty('--mx', ((e.clientX / innerWidth - .5) * 120) + 'px'); heroEl.style.setProperty('--my', ((e.clientY / innerHeight - .5) * 90) + 'px');
  });

  /* ---------- count up ---------- */
  function count(el) {
    var to = +el.dataset.count, suf = el.dataset.suf || '', t0 = performance.now();
    (function f(t) { var p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(f); })(t0);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { count(e.target); co.unobserve(e.target); } }); }, { threshold: .6 });
    $$('[data-count]').forEach(function (el) { co.observe(el); });
  } else $$('[data-count]').forEach(function (el) { el.textContent = el.dataset.count + (el.dataset.suf || ''); });

  /* ---------- scroll effects (one loop) ---------- */
  var words = $('#words'); words.innerHTML = words.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + esc(w) + '</span>'; }).join(' ');
  var wEls = $$('.w', words), steps = $$('#steps li'), rail = $('#rail'), stepsBox = $('#steps'), fimg = $('.fimg'), hd = $('#hd'), bar = $('.progress'), ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, vh = innerHeight, h = document.documentElement.scrollHeight - vh;
    bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    hd.classList.toggle('s', y > 40);
    if (!reduce) {
      document.documentElement.style.setProperty('--sy', Math.min(y, vh) + 'px');
      if (fimg) { var fr = fimg.getBoundingClientRect(); fimg.style.setProperty('--fy', (fr.top - vh / 2) + 'px'); }
    }
    var r = words.getBoundingClientRect(), p = Math.max(0, Math.min(1, (vh * .85 - r.top) / (r.height + vh * .35))), n = Math.floor(p * wEls.length * 1.05);
    wEls.forEach(function (w, i) { w.classList.toggle('on', i < n); });
    var sb = stepsBox.getBoundingClientRect(), sp = Math.max(0, Math.min(1, (vh * .6 - sb.top) / sb.height));
    rail.style.height = (sp * 100) + '%';
    steps.forEach(function (li) { li.classList.toggle('on', li.getBoundingClientRect().top < vh * .72); });
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll); onScroll();

  /* ---------- services stage ---------- */
  var FROM = { graphic: 1500, video: 1500, web: 35000, uiux: 3500, interior: 8000 };
  var PAGES = (window.SERVICE_PAGES) || { graphic: 'graphic-design.html', video: 'video-editing.html', web: 'web-development.html', uiux: 'ui-ux-design.html', interior: 'interior-design.html' };
  function minPrice(k) {
    var s = window.SERVICES && window.SERVICES[k]; if (!s) return FROM[k];
    var all = []; s.groups.forEach(function (g) { if (g.name === 'Add-ons' || g.name === 'Hosting & Maintenance') return; g.items.forEach(function (i) { all.push(i.p); }); }); return all.length ? Math.min.apply(null, all) : FROM[k];
  }
  var S = [
    { k: 'graphic', c: '#FF4FA3', n: 'Graphic Design', ic: '\uD83C\uDFA8', t: 'Logos, social media, print and full brand identities with a premium look. A mark and a style that people remember.', img: both('images/graphic1.jpg') },
    { k: 'video', c: '#FFB020', n: 'Video Editing', ic: '\uD83C\uDFAC', t: 'Clean cuts, strong pacing and polished colour for reels, YouTube, promos and events.', img: both('images/video1-thumb.jpg') },
    { k: 'web', c: '#38C8FF', n: 'Web Development', ic: '\uD83D\uDCBB', t: 'Fast, responsive websites that look premium and turn visitors into customers.', img: both('images/web1.jpg') },
    { k: 'uiux', c: '#8A4DFF', n: 'UI/UX Design', ic: '\uD83D\uDCF1', t: 'Research-backed, beautiful interfaces for apps and websites, ready to hand over to developers.', img: both('images/uiux1.jpg') },
    { k: 'interior', c: '#2ED8A3', n: 'Interior Design', ic: '\uD83C\uDFE0', t: 'From floor plan to photorealistic 3D, see your space before you build it.', img: both('images/interior1.jpg') }
  ];
  var cur = 0, stage = $('#stage'), chips = $('#svcChips'), timer = 0, paused = false;
  chips.innerHTML = S.map(function (s, i) { return '<button type="button" data-i="' + i + '" style="--c:' + s.c + '">' + s.ic + ' ' + s.n + '</button>'; }).join('');
  function showSvc(i, anim) {
    cur = (i + S.length) % S.length; var s = S[cur];
    $('#sNum').textContent = '0' + (cur + 1); $('#sName').textContent = s.n; $('#sText').textContent = s.t;
    $('#sFrom').textContent = 'From Rs. ' + minPrice(s.k).toLocaleString('en-US'); $('#sLink').href = PAGES[s.k] || '#';
    var v = $('#sVis'); $('#sIcon').textContent = s.ic; v.style.backgroundImage = s.url ? 'url("' + s.url + '")' : ''; $('#sIcon').style.display = s.url ? 'none' : '';
    stage.style.setProperty('--c', s.c);
    $$('button', chips).forEach(function (b, j) { b.classList.toggle('on', j === cur); });
    if (anim && !reduce) { stage.classList.remove('sw'); void stage.offsetWidth; stage.classList.add('sw'); }
  }
  S.forEach(function (s) { pick(s.img).then(function (u) { s.url = u; if (S[cur] === s) showSvc(cur, false); }); });
  chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { showSvc(+b.dataset.i, true); restart(); } });
  $('#sPrev').onclick = function () { showSvc(cur - 1, true); restart(); }; $('#sNext').onclick = function () { showSvc(cur + 1, true); restart(); };
  var sx = 0; stage.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) { showSvc(cur + (dx < 0 ? 1 : -1), true); restart(); } }, { passive: true });
  stage.addEventListener('mouseenter', function () { paused = true; }); stage.addEventListener('mouseleave', function () { paused = false; });
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(function () { if (!paused && !document.hidden) showSvc(cur + 1, true); }, 6500); }
  showSvc(0, false); restart();

  /* ---------- work ---------- */
  var W = [
    ['Graphic Design', 'Logo Design', 'Logo Design', 'images/graphic1.jpg'], ['Graphic Design', 'Invitations', 'Wedding Invitation', 'images/graphic2.jpg'],
    ['Graphic Design', 'Invitations', 'Baby Shower Invitation', 'images/graphic3.jpg'], ['Graphic Design', 'Flyers & Menus', 'Restaurant Promo Flyer', 'images/graphic4.jpg'],
    ['Graphic Design', 'Flyers & Menus', 'Menu Flyer', 'images/graphic5.jpg'], ['Graphic Design', 'Posters', 'Education Poster', 'images/graphic6.jpg'],
    ['Graphic Design', 'Flyers & Menus', 'Restaurant Menu Design', 'images/work1.jpg'],
    ['Interior Design', '3D Renders', 'Living Room 3D', 'images/interior1.jpg'], ['Interior Design', '3D Renders', 'Kitchen 3D', 'images/interior2.jpg'],
    ['Interior Design', '3D Renders', 'Bedroom 3D', 'images/interior3.jpg'], ['Interior Design', '2D Plans', '2D Floor Plan', 'images/interior4.jpg'],
    ['Interior Design', 'Proposals', 'Interior Design Proposal', 'images/work2.jpg'],
    ['Video Editing', 'Videos', 'YouTube Video: Photoshop Tips', 'videos/video1.mp4', 'images/video1-thumb.jpg'], ['Video Editing', 'Videos', 'Food Reel: Best Biryani', 'videos/video2.mp4', 'images/video2-thumb.jpg'],
    ['Web Development', 'Websites', 'Website Design', 'images/work3.jpg'], ['Web Development', 'Websites', 'Business Website', 'images/web1.jpg'],
    ['Web Development', 'Websites', 'Portfolio Website', 'images/web2.jpg'], ['Web Development', 'Websites', 'Online Shop', 'images/web3.jpg'],
    ['UI/UX Design', 'Apps', 'Bus & Train Journey Planner', 'images/uiux1.jpg'], ['UI/UX Design', 'Apps', 'Mobile App Screens', 'images/uiux2.jpg'], ['UI/UX Design', 'Web UI', 'Website Dashboard', 'images/uiux3.jpg']
  ].map(function (a) { return { c: a[0], s: a[1], t: a[2], f: a[3], p: a[4], v: /\.mp4$/.test(a[3]) }; });
  var CATC = { 'Graphic Design': '#FF4FA3', 'Video Editing': '#FFB020', 'Web Development': '#38C8FF', 'UI/UX Design': '#8A4DFF', 'Interior Design': '#2ED8A3' };
  var items = [], cat = 'All', showAll = false, LIMIT = 9, grid = $('#workGrid'), wChips = $('#workChips'), more = $('#workMore');
  Promise.all(W.map(function (w) {
    return pick(both(w.f)).then(function (u) { w.url = u; return w.p ? pick(both(w.p)).then(function (pu) { w.poster = pu; }) : null; });
  })).then(function () { items = W.filter(function (w) { return w.url; }); buildChips(); draw(); });
  function buildChips() {
    var cs = ['All']; items.forEach(function (w) { if (cs.indexOf(w.c) < 0) cs.push(w.c); });
    wChips.innerHTML = cs.map(function (c) { var n = c === 'All' ? items.length : items.filter(function (w) { return w.c === c; }).length; return '<button type="button" style="--c:' + (CATC[c] || '#8A4DFF') + '" data-c="' + esc(c) + '" class="' + (c === cat ? 'on' : '') + '">' + esc(c) + ' (' + n + ')</button>'; }).join('');
  }
  function shown() { var l = items.filter(function (w) { return cat === 'All' || w.c === cat; }); return (cat === 'All' && !showAll) ? l.slice(0, LIMIT) : l; }
  function draw() {
    var all = items.filter(function (w) { return cat === 'All' || w.c === cat; }), list = shown();
    if (!items.length) { grid.innerHTML = '<p class="tag">Our projects will appear here soon.</p>'; more.hidden = true; return; }
    grid.innerHTML = list.map(function (w, i) {
      var media = w.v ? (w.poster ? '<img src="' + esc(w.poster) + '" alt="' + esc(w.t) + '" loading="lazy">' : '<video src="' + esc(w.url) + '#t=0.8" muted preload="metadata"></video>') : '<img src="' + esc(w.url) + '" alt="' + esc(w.t) + '" loading="lazy">';
      return '<div class="card" tabindex="0" data-i="' + items.indexOf(w) + '" style="--i:' + i + ';--c:' + (CATC[w.c] || '#8A4DFF') + '"><div class="im">' + media + '</div><div class="cp"><small>' + esc(w.s) + '</small><b>' + esc(w.t) + '</b><span class="vd">' + (w.v ? 'Play video' : 'View details') + ' &rarr;</span></div></div>';
    }).join('');
    more.hidden = !(cat === 'All' && all.length > LIMIT); more.textContent = showAll ? 'Show less' : 'Show all ' + all.length + ' projects';
  }
  wChips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cat = b.dataset.c; showAll = false; buildChips(); draw(); });
  more.onclick = function () { showAll = !showAll; draw(); };
  /* lightbox */
  var lb = document.createElement('div'); lb.id = 'lb'; lb.innerHTML = '<button class="x" aria-label="Close">&times;</button><button class="p" aria-label="Previous">&lsaquo;</button><div id="lbm"></div><p></p><button class="n" aria-label="Next">&rsaquo;</button>'; document.body.appendChild(lb);
  var li = 0, ll = [];
  function lbShow() { var w = ll[li]; $('#lbm').innerHTML = w.v ? '<video src="' + esc(w.url) + '" controls autoplay playsinline></video>' : '<img src="' + esc(w.url) + '" alt="' + esc(w.t) + '">'; $('p', lb).textContent = w.c + ' \u2013 ' + w.t; }
  function lbClose() { lb.classList.remove('on'); $('#lbm').innerHTML = ''; }
  grid.addEventListener('click', function (e) { var c = e.target.closest('.card'); if (!c) return; ll = shown(); li = ll.indexOf(items[+c.dataset.i]); lb.classList.add('on'); lbShow(); });
  grid.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.classList.contains('card')) e.target.click(); });
  lb.addEventListener('click', function (e) { var t = e.target; if (t === lb || t.classList.contains('x')) lbClose(); if (t.classList.contains('p')) { li = (li - 1 + ll.length) % ll.length; lbShow(); } if (t.classList.contains('n')) { li = (li + 1) % ll.length; lbShow(); } });
  addEventListener('keydown', function (e) { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowLeft') { li = (li - 1 + ll.length) % ll.length; lbShow(); } if (e.key === 'ArrowRight') { li = (li + 1) % ll.length; lbShow(); } });

  /* ---------- reviews ---------- */
  var R = [
    ['I am extremely happy with the graphic design service! The freelancer delivered a creative, elegant, and professional design that perfectly matched my expectations. The color combinations, typography, and overall layout were outstanding. Excellent communication and a smooth delivery experience.', 'Myayyash', 'Saudi Arabia', 'Graphic Design'],
    ['I am very impressed with the video editing work! The final video was creative, engaging, and professionally edited. The transitions, visual effects, music, and timing were perfectly balanced. The quality exceeded my expectations.', 'Nitharshan', 'USA', 'Video Editing'],
    ['I am extremely happy with the website development service! The freelancer created a modern, responsive, and professional website that perfectly represents my business. Communication was smooth, and the final result exceeded my expectations.', 'Priya Dharshini', 'Canada', 'Web Development'],
    ['Outstanding UI/UX design experience! The freelancer created a modern, intuitive, and user-friendly interface for our Bus & Train Journey Planner Platform. The layouts are clean, visually appealing, and well-organized.', 'UK Client', 'UK', 'UI/UX Design'],
    ['I am extremely satisfied with the interior design service! The freelancer transformed my ideas into a beautiful, modern, and elegant living space. The 3D visualizations were impressive. The final design exceeded my expectations.', 'Yahya', 'Sri Lanka', 'Interior Design']
  ], ri = 0, rt = 0;
  $('#rvStage').innerHTML = R.map(function (r, i) { return '<div class="rv-i' + (i === 0 ? ' on' : '') + '" style="--c:' + ["#FF4FA3", "#FFB020", "#38C8FF", "#8A4DFF", "#2ED8A3"][i % 5] + '"><span class="st">\u2605\u2605\u2605\u2605\u2605</span><q>' + esc(r[0]) + '</q><b>' + esc(r[1]) + '</b><small>' + esc(r[2]) + ' &middot; ' + esc(r[3]) + '</small></div>'; }).join('');
  $('#rvDots').innerHTML = R.map(function (r, i) { return '<i data-i="' + i + '" class="' + (i === 0 ? 'on' : '') + '"></i>'; }).join('');
  function rvGo(i) { ri = (i + R.length) % R.length; $$('.rv-i').forEach(function (e, j) { e.classList.toggle('on', j === ri); }); $$('#rvDots i').forEach(function (e, j) { e.classList.toggle('on', j === ri); }); clearInterval(rt); if (!reduce) rt = setInterval(function () { if (!document.hidden) rvGo(ri + 1); }, 8000); }
  $('#rvPrev').onclick = function () { rvGo(ri - 1); }; $('#rvNext').onclick = function () { rvGo(ri + 1); };
  $('#rvDots').addEventListener('click', function (e) { if (e.target.dataset.i) rvGo(+e.target.dataset.i); }); rvGo(0);

  /* ---------- prices + form ---------- */
  $('#pcs').innerHTML = S.map(function (s) { return '<a class="pc" href="' + (PAGES[s.k] || '#') + '" style="text-decoration:none;--c:' + s.c + '"><span class="ic">' + s.ic + '</span><small>' + s.n + '</small><b>From Rs. ' + minPrice(s.k).toLocaleString('en-US') + '</b><span class="btn" style="padding:8px 16px">View prices</span></a>'; }).join('');
  $('#qf select').innerHTML = '<option value="" disabled selected>Choose a service</option>' + S.map(function (s) { return '<option>' + s.n + '</option>'; }).join('');
  $('#qf').addEventListener('submit', function (e) {
    e.preventDefault(); var f = e.target;
    window.open(wa('Hello Ayshsika, I would like to place an order.\n\nName: ' + f.name.value + '\nBusiness: ' + f.biz.value + '\nService: ' + f.svc.value + '\n\nDetails: ' + f.msg.value), '_blank');
  });
})();
