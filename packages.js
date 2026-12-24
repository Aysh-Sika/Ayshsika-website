/* =====================================================
   AYSHSIKA packages.js  -  Fiverr style packages (Basic / Standard / Premium)
   Prices come from services-data.js (same name = same price, offer and Rs./USD button work).
   EDIT THIS FILE to change delivery days, features, descriptions.
   ref: 'Group name|Item name' exactly as written in services-data.js
   vals: one value per row (true = included, false = not included, or text like '3 days')
   Items marked "EXAMPLE" (delivery days) are examples. Change them to your real timelines.
   ===================================================== */
(function () {
  'use strict';
  var root = document.getElementById('pkRoot'); if (!root) return;
  var WA = '94752017057';

  var PK = {
    graphic: { label: 'Logo & Branding', rows: ['Logo concepts', 'Revisions', 'Delivery time', 'Transparent PNG + JPG', 'Logo variations + icon', 'Files for print & web'],
      pkgs: [
        { name: 'Basic', ref: 'Logo Design|Starter Logo', price: 7500, desc: 'A clean logo to get your brand started.', vals: ['1', '2', '3 days', true, false, false] },
        { name: 'Standard', ref: 'Logo Design|Standard Logo', price: 15000, desc: 'More ideas to choose from, with unlimited changes.', vals: ['3', 'Unlimited', '5 days', true, false, false] },
        { name: 'Premium', ref: 'Logo Design|Premium Brand Logo Pack', price: 35000, desc: 'The complete logo pack for your brand, ready for print and web.', vals: ['3', 'Unlimited', '7 days', true, true, true] } ] },
    video: { label: 'Video Editing', rows: ['Video length', 'Cuts, music & text', 'Captions', 'Transitions', 'Motion graphics', 'Revisions', 'Delivery time'],
      pkgs: [
        { name: 'Basic', ref: 'Short-form Videos|Single Reel (up to 60s)', price: 4000, desc: 'A sharp reel for Instagram, TikTok or Shorts.', vals: ['Up to 60 sec', true, true, false, false, '2 rounds', '3 days'] },
        { name: 'Standard', ref: 'YouTube Editing|Up to 10 minutes', price: 12000, desc: 'A full edit for your YouTube video.', vals: ['Up to 10 min', true, true, true, false, '2 rounds', '5 days'] },
        { name: 'Premium', ref: 'Promo & Ad Videos|Promo with Motion Graphics', price: 45000, desc: 'A promo video with animated text and shapes.', vals: ['30 - 60 sec', true, true, true, true, '2 rounds', '7 days'] } ] },
    web: { label: 'Website', rows: ['Pages', 'Contact form', 'Mobile friendly', 'CMS ready', 'Revisions', 'Delivery time'],
      pkgs: [
        { name: 'Basic', ref: 'Websites|Landing Page', price: 35000, desc: 'One strong page to promote your business.', vals: ['1 page', true, true, false, '2 rounds', '7 days'] },
        { name: 'Standard', ref: 'Websites|Portfolio Website', price: 60000, desc: 'Show your work across several pages.', vals: ['Up to 5 pages', true, true, false, '2 rounds', '14 days'] },
        { name: 'Premium', ref: 'Websites|Business Website', price: 85000, desc: 'A complete website that you can update yourself.', vals: ['Up to 8 pages', true, true, true, '2 rounds', '21 days'] } ] },
    uiux: { label: 'UI/UX Design', rows: ['Designed for', 'Pages / screens', 'High-fidelity design', 'Desktop + mobile layouts', 'Revisions', 'Delivery time'],
      pkgs: [
        { name: 'Basic', ref: 'Website UI|Landing Page', price: 18000, desc: 'A modern landing page design.', vals: ['Website', '1 page', true, true, '2 rounds', '5 days'] },
        { name: 'Standard', ref: 'Website UI|5-Page Website', price: 40000, desc: 'A full website design, page by page.', vals: ['Website', '5 pages', true, true, '2 rounds', '10 days'] },
        { name: 'Premium', ref: 'Mobile App UI|Full App Design', price: 45000, desc: 'Complete mobile app screens, ready for developers.', vals: ['Mobile app', 'Up to 15 screens', true, false, '2 rounds', '14 days'] } ] },
    interior: { label: 'Interior Design', rows: ['Scope', '2D floor plan', '3D renders', 'Materials & color schedule', 'Delivery time'],
      pkgs: [
        { name: 'Basic', ref: '2D Planning|Floor Plan', price: 12000, desc: 'A smart 2D layout for your space.', vals: ['Up to 100 sq.m', true, false, false, '5 days'] },
        { name: 'Standard', ref: '3D Visualization|Full Room 3D Design', price: 30000, desc: 'See your room in photorealistic 3D from 4 angles.', vals: ['1 room', true, true, false, '10 days'] },
        { name: 'Premium', ref: 'Full Home Package|Whole House Design', price: 150000, desc: 'Plans, 3D and materials for the whole house.', vals: ['Whole house', true, true, true, '30 days'] } ] }
  };
  var ORDER = ['graphic', 'video', 'web', 'uiux', 'interior'];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function find(key, ref) {
    var S = window.SERVICES && window.SERVICES[key]; if (!S || !ref) return null;
    var parts = ref.split('|');
    for (var gi = 0; gi < S.groups.length; gi++) {
      if (S.groups[gi].name !== parts[0]) continue;
      for (var ii = 0; ii < S.groups[gi].items.length; ii++) if (S.groups[gi].items[ii].n === parts[1]) return { gi: gi, ii: ii, p: S.groups[gi].items[ii].p, note: S.groups[gi].items[ii].note || '' };
    }
    return null;
  }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function cell(v) { return v === true ? '<span class="y">\u2713</span>' : v === false ? '<span class="n">\u2013</span>' : esc(v); }

  var css = [
    '#packages .pk-svcs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:22px 0}',
    '#packages .pk-svcs button{padding:9px 18px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:inherit;font:600 .9rem inherit;cursor:pointer;transition:.2s}',
    '#packages .pk-svcs button:hover{border-color:#8A4DFF}',
    '#packages .pk-svcs button.on{background:linear-gradient(90deg,#3FB6F2,#8A4DFF 60%,#C23DEB);border-color:transparent;color:#fff}',
    '.pk-svc{display:none;max-width:760px;margin:0 auto}.pk-svc.on{display:block}',
    '.pk-box{border:1px solid var(--line);border-radius:22px;background:var(--card);overflow:hidden}',
    '.pk-tabs{display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid var(--line)}',
    '.pk-tab{position:relative;padding:18px 8px;background:transparent;border:0;border-bottom:3px solid transparent;color:var(--muted);font:700 1rem inherit;cursor:pointer;transition:.2s}',
    '.pk-tab:hover{color:inherit}.pk-tab.on{color:inherit;border-bottom-color:#8A4DFF;background:rgba(138,77,255,.08)}',
    '.pk-tab em{display:block;font:600 .68rem inherit;letter-spacing:.08em;text-transform:uppercase;color:#FFC84A;font-style:normal;margin-bottom:2px;min-height:.9em}',
    '.pk-panel{display:none;padding:26px}.pk-panel.on{display:block}',
    '.pk-head{display:flex;justify-content:space-between;align-items:baseline;gap:14px;flex-wrap:wrap}',
    '.pk-head h3{margin:0;font-size:1.25rem}.pk-price{font:600 1.9rem "Cormorant Garamond",Georgia,serif}',
    '.pk-price .pr s{font-size:1rem;opacity:.55;margin-right:8px;font-family:Manrope,sans-serif;font-weight:500}.pk-price .pr b{font:inherit}',
    '.pk-note{font-size:.78rem;color:var(--muted);margin-top:2px}',
    '.pk-desc{color:var(--muted);margin:10px 0 16px;line-height:1.6}',
    '.pk-meta{display:flex;flex-wrap:wrap;gap:18px;font-weight:700;margin-bottom:16px}',
    '.pk-list{list-style:none;margin:0 0 22px;padding:0;display:grid;gap:10px}',
    '.pk-list li{display:flex;gap:10px;align-items:baseline}.pk-list .y{color:#2ecc71;font-weight:800}.pk-list .n{color:var(--muted)}.pk-list li.no{color:var(--muted);text-decoration:line-through;text-decoration-color:rgba(128,128,128,.4)}',
    '.pk-list b{margin-left:auto;font-weight:700}',
    '.pk-btns{display:grid;gap:10px}',
    '#packages .pk-order.add{width:100%;padding:15px 18px;border-radius:14px;border:0;background:linear-gradient(90deg,#3FB6F2,#8A4DFF 60%,#C23DEB);color:#fff;font:800 1rem inherit;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -3px 0 rgba(0,0,0,.25),0 12px 28px rgba(138,77,255,.4)}',
    '#packages .pk-order.add:hover{filter:brightness(1.08)}',
    '.pk-wa{display:block;text-align:center;padding:13px;border-radius:14px;border:1px solid var(--line);color:inherit;text-decoration:none;font-weight:700}.pk-wa:hover{border-color:#25D366}',
    '.pk-cmp{display:block;margin:16px auto 0;background:none;border:0;color:#38C8FF;font:700 .95rem inherit;cursor:pointer;text-decoration:underline}',
    '.pk-table{display:none;margin-top:14px;overflow-x:auto;border:1px solid var(--line);border-radius:18px;background:var(--card)}.pk-table.on{display:block}',
    '.pk-table table{width:100%;border-collapse:collapse;min-width:520px}.pk-table th,.pk-table td{padding:12px 14px;text-align:center;border-bottom:1px solid var(--line)}',
    '.pk-table th:first-child,.pk-table td:first-child{text-align:left;color:var(--muted)}.pk-table .y{color:#2ecc71;font-weight:800}.pk-table .n{color:var(--muted)}',
    '.pk-table tr:last-child td{border-bottom:0}',
    '@media(max-width:600px){.pk-panel{padding:18px}.pk-price{font-size:1.6rem}}'
  ].join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var tabsHtml = '<div class="pk-svcs" role="tablist">' + ORDER.map(function (k, i) { return '<button type="button" data-k="' + k + '" class="' + (i === 0 ? 'on' : '') + '">' + esc(PK[k].label) + '</button>'; }).join('') + '</div>';
  var body = ORDER.map(function (k, si) {
    var d = PK[k], title = (window.SERVICES && window.SERVICES[k] && window.SERVICES[k].title) || d.label;
    var panels = d.pkgs.map(function (p, i) {
      var f = find(k, p.ref), price = f ? f.p : p.price, startNote = f && /starting price/i.test(f.note) ? '<div class="pk-note">Starting price. Final quote after we see your project.</div>' : '';
      var feats = d.rows.map(function (r, ri) {
        var v = p.vals[ri];
        if (typeof v === 'boolean') return '<li class="' + (v ? 'yes' : 'no') + '"><span class="' + (v ? 'y' : 'n') + '">' + (v ? '\u2713' : '\u2013') + '</span>' + esc(r) + '</li>';
        return '<li><span class="y">\u2713</span>' + esc(r) + '<b>' + esc(v) + '</b></li>';
      }).join('');
      var delivery = p.vals[d.rows.indexOf('Delivery time')], rev = p.vals[d.rows.indexOf('Revisions')];
      var meta = (delivery ? '<span>\u23F1 ' + esc(delivery) + ' delivery</span>' : '') + (rev ? '<span>\uD83D\uDD01 ' + esc(rev) + (/^\d+$/.test(rev) ? ' revisions' : ' revisions').replace(' rounds revisions', ' revision rounds') + '</span>' : '');
      var add = f ? '<button type="button" class="pk-order add" data-id="' + k + '|' + f.gi + '|' + f.ii + '">Add to cart</button>' : '';
      var msg = 'Hi Ayshsika, I am interested in the ' + title + ' ' + p.name + ' package (' + (f ? f.p : price) + ' LKR).';
      return '<div class="pk-panel' + (i === 0 ? ' on' : '') + '" data-i="' + i + '"><div class="pk-head"><div><h3>' + esc(f ? p.ref.split('|')[1] : p.name) + '</h3>' + startNote + '</div><div class="pk-price"><span class="pr" data-n="' + price + '">Rs. ' + Number(price).toLocaleString('en-US') + '</span></div></div>' +
        '<p class="pk-desc">' + esc(p.desc) + '</p><div class="pk-meta">' + meta + '</div><ul class="pk-list">' + feats + '</ul><div class="pk-btns">' + add + '<a class="pk-wa" href="' + wa(msg) + '" target="_blank" rel="noopener">Chat on WhatsApp</a></div></div>';
    }).join('');
    var tabs = d.pkgs.map(function (p, i) { return '<button type="button" class="pk-tab' + (i === 0 ? ' on' : '') + '" data-i="' + i + '"><em>' + (i === 1 ? 'Most popular' : '') + '</em>' + esc(p.name) + '</button>'; }).join('');
    var tbl = '<div class="pk-table"><table><tr><th>Compare packages</th>' + d.pkgs.map(function (p) { return '<th>' + esc(p.name) + '</th>'; }).join('') + '</tr>' +
      d.rows.map(function (r, ri) { return '<tr><td>' + esc(r) + '</td>' + d.pkgs.map(function (p) { return '<td>' + cell(p.vals[ri]) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '<tr><td>Price</td>' + d.pkgs.map(function (p) { var f = find(k, p.ref); var pr = f ? f.p : p.price; return '<td><span class="pr" data-n="' + pr + '">Rs. ' + Number(pr).toLocaleString('en-US') + '</span></td>'; }).join('') + '</tr></table></div>';
    return '<div class="pk-svc' + (si === 0 ? ' on' : '') + '" data-k="' + k + '"><div class="pk-box"><div class="pk-tabs" role="tablist">' + tabs + '</div>' + panels + '</div><button type="button" class="pk-cmp">Compare packages</button>' + tbl + '</div>';
  }).join('');
  root.innerHTML = tabsHtml + body;

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
    if (b.parentNode.classList.contains('pk-svcs')) {
      [].forEach.call(root.querySelectorAll('.pk-svcs button'), function (x) { x.classList.toggle('on', x === b); });
      [].forEach.call(root.querySelectorAll('.pk-svc'), function (x) { x.classList.toggle('on', x.dataset.k === b.dataset.k); });
    } else if (b.classList.contains('pk-tab')) {
      var svc = b.closest('.pk-svc');
      [].forEach.call(svc.querySelectorAll('.pk-tab'), function (x) { x.classList.toggle('on', x === b); });
      [].forEach.call(svc.querySelectorAll('.pk-panel'), function (x) { x.classList.toggle('on', x.dataset.i === b.dataset.i); });
    } else if (b.classList.contains('pk-cmp')) {
      var t = b.closest('.pk-svc').querySelector('.pk-table'), on = t.classList.toggle('on');
      b.textContent = on ? 'Hide comparison' : 'Compare packages';
    }
  });
})();
