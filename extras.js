/* =====================================================
   AYSHSIKA extras.js
   6 Free call booking   7 Email form backup
   9 Mobile sticky bar   10 Sinhala language (footer link)
   (8 price estimate is inside features.js)
   Add before </body> AFTER features.js:  <script src="extras.js" defer></script>
   ===================================================== */
(function () {
  'use strict';
  /* ----- SETTINGS: paste your links here (leave '' if you do not have them yet) ----- */
  var BOOKING_URL = '';   // Calendly / Google Calendar booking page, e.g. 'https://calendly.com/yourname/15min'
  var FORMSPREE_ID = '';  // from formspree.io, e.g. 'xyzabcde'. Empty = opens the visitor's email app
  var EMAIL = 'Ayshsika97@gmail.com';
  var WA = '94752017057';
  var SLOTS = ['Morning (9am - 12pm)', 'Afternoon (12pm - 4pm)', 'Evening (4pm - 8pm)']; // Sri Lanka time

  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function wa(m) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(m); }
  var lang = 'en';
  try { lang = localStorage.getItem('ay-lang2') || 'en'; } catch (e) {}

  var st = document.createElement('style');
  st.textContent = [
    '.ay-two{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:26px}',
    '.ay-card{padding:clamp(20px,3vw,32px);border-radius:22px;border:1px solid var(--line);background:var(--card)}',
    '.ay-card h3{margin:0 0 6px;font-size:1.3rem}.ay-card p{margin:0 0 14px;color:var(--muted)}',
    '.ay-card input,.ay-card select,.ay-card textarea{width:100%;margin:0 0 12px;padding:12px 15px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:inherit;font:inherit}',
    '.ay-card textarea{min-height:96px;resize:vertical}.ay-card .btn{width:100%;text-align:center}',
    '.ay-ok{color:#2ecc71;font-weight:700;margin-top:10px}',
    '.ay-est{margin:0 0 14px;padding:14px 16px;border-radius:14px;border:1px dashed rgba(138,77,255,.6);background:rgba(138,77,255,.08)}.ay-est small{color:var(--muted)}',
    '#ay-sb{display:none}',
    '@media(max-width:800px){.ay-two{grid-template-columns:1fr}}',
    '@media(max-width:700px){',
    '#ay-sb{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:77;background:var(--hdr,rgba(7,7,34,.92));backdrop-filter:blur(14px);border-top:1px solid var(--line);padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));gap:8px}',
    '#ay-sb a{flex:1;text-align:center;padding:11px 6px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:inherit;text-decoration:none;font-weight:700;font-size:.85rem}',
    '#ay-sb a.go{background:linear-gradient(90deg,#3FB6F2,#8A4DFF 60%,#C23DEB);border-color:transparent;color:#fff}',
    '.wa{display:none!important}#ay-bot{bottom:78px!important}body{padding-bottom:70px}}',
    'html[lang=si] h1,html[lang=si] h2,html[lang=si] h3,html[lang=si] p,html[lang=si] a,html[lang=si] button,html[lang=si] span,html[lang=si] small,html[lang=si] b,html[lang=si] em,html[lang=si] label,html[lang=si] input,html[lang=si] textarea,html[lang=si] summary{font-family:"Noto Sans Sinhala","Manrope",sans-serif}',
    'html[lang=si] h1{font-size:clamp(2rem,4.6vw,3.6rem);line-height:1.3}'
  ].join('');
  document.head.appendChild(st);

  /* ---------- 6 + 7. Booking and email form ---------- */
  function sections() {
    var ct = q('#contact'); if (!ct) return;
    var sec = document.createElement('section'); sec.id = 'booking'; sec.className = 'wrap sec';
    var today = new Date().toISOString().slice(0, 10);
    sec.innerHTML = '<p class="kick">TALK TO US</p><h2>Book a call or <span class="grad">email us</span></h2>' +
      '<div class="ay-two">' +
      '<div class="ay-card" id="bkCard"><h3>Free 15-minute call</h3><p>Tell us your idea. No cost, no pressure.</p>' +
      (BOOKING_URL ? '<a class="btn pri" href="' + BOOKING_URL + '" target="_blank" rel="noopener">Book a time</a>' :
        '<input id="bkName" placeholder="Your name"><input id="bkDate" type="date" min="' + today + '"><select id="bkTime">' +
        SLOTS.map(function (s) { return '<option>' + s + '</option>'; }).join('') + '</select><a class="btn pri" id="bkGo" href="#" target="_blank" rel="noopener">Request call on WhatsApp</a>') +
      '</div>' +
      '<div class="ay-card" id="emCard"><h3>Prefer email?</h3><p>Send us a message and we will reply within one working day.</p>' +
      '<form id="emailForm"><input name="name" placeholder="Your name" required><input name="email" type="email" placeholder="Your email" required><textarea name="message" placeholder="Tell us about your project" required></textarea><button class="btn pri" type="submit">Send email</button><p class="ay-ok" id="emOk" hidden>Thank you! We got your message.</p></form></div></div>';
    ct.parentNode.insertBefore(sec, ct);

    var go = q('#bkGo');
    if (go) {
      function upd() {
        var n = q('#bkName').value.trim(), d = q('#bkDate').value, t = q('#bkTime').value;
        go.href = wa('Hi Ayshsika, I would like to book a free 15-minute call' + (d ? ' on ' + d : '') + ' (' + t + ', Sri Lanka time).' + (n ? ' My name: ' + n : ''));
      }
      ['bkName', 'bkDate', 'bkTime'].forEach(function (id) { q('#' + id).addEventListener('input', upd); q('#' + id).addEventListener('change', upd); });
      upd();
    }
    q('#emailForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, d = { name: f.name.value, email: f.email.value, message: f.message.value };
      if (FORMSPREE_ID) {
        fetch('https://formspree.io/f/' + FORMSPREE_ID, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
          .then(function (r) { if (r.ok) { q('#emOk').hidden = false; f.reset(); } else { mail(d); } })
          .catch(function () { mail(d); });
      } else mail(d);
    });
    function mail(d) {
      location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Project enquiry from ' + d.name) + '&body=' + encodeURIComponent(d.message + '\n\nName: ' + d.name + '\nEmail: ' + d.email);
    }
  }

  /* ---------- 9. Mobile sticky bar ---------- */
  function stickyBar() {
    var b = document.createElement('div'); b.id = 'ay-sb';
    b.innerHTML = '<a href="tel:+94752017057">Call</a><a class="go" href="' + wa('Hi Ayshsika, I need help with a project') + '" target="_blank" rel="noopener">WhatsApp</a><a href="#quote">Get a quote</a>';
    document.body.appendChild(b);
  }

  /* ---------- 10. Sinhala ---------- */
  var SI = [
    ['#home h1', '\u0dc3\u0db1\u0dca\u0db1\u0dcf\u0db8,<br>\u0d85\u0db7\u0dca\u200d\u0dba\u0db1\u0dca\u0dad\u0dbb \u0dc3\u0dd0\u0dbd\u0dc3\u0dd4\u0db8\u0dca<br>\u0dc3\u0dc4 \u0d9a\u0dad\u0dcf,<br><em class="g1">\u0dc3\u0dd0\u0dbd\u0dd2\u0d9a\u0dd2\u0dbd\u0dca\u0dbd\u0dd9\u0db1\u0dca</em><br><em class="g2">\u0db1\u0dd2\u0dbb\u0dca\u0db8\u0dcf\u0dab\u0dba \u0d9a\u0dc5.</em>'],
    ['#home .lead', '\u0db4\u0ddd\u0dc3\u0dca\u0da7\u0dbb\u0dca, \u0dbd\u0dcf\u0d82\u0da1\u0db1, 2D \u0dc3\u0dc4 3D \u0dc3\u0dd0\u0dbd\u0dc3\u0dd4\u0db8\u0dca \u0dc3\u0dc4\u0dd2\u0dad \u0d85\u0db7\u0dca\u200d\u0dba\u0db1\u0dca\u0dad\u0dbb \u0dc3\u0dd0\u0dbb\u0dc3\u0dd2\u0dbd\u0dd2, \u0dc3\u0d82\u0dc3\u0dca\u0d9a\u0dbb\u0dab\u0dba \u0d9a\u0dc5 \u0dc0\u0dd3\u0da9\u0dd2\u0dba\u0ddd \u0dc3\u0dc4 \u0db1\u0dc0\u0dd3\u0db1 \u0dc0\u0dd9\u0db6\u0dca \u0d85\u0da9\u0dc0\u0dd2, \u0dc3\u0dd2\u0dba\u0dbd\u0dca\u0dbd \u0d91\u0d9a\u0db8 \u0db1\u0dd2\u0dbb\u0dca\u0db8\u0dcf\u0dab\u0dc1\u0dd3\u0dbd\u0dd3 \u0dc3\u0dca\u0da7\u0dd6\u0da9\u0dd2\u0dba\u0ddd\u0dc0\u0d9a\u0dd2\u0db1\u0dca.'],
    ['#home .btns a.pri', '\u0dc3\u0dda\u0dc0\u0dcf \u0db6\u0dbd\u0db1\u0dca\u0db1'], ['#home .btns a:not(.pri)', '\u0db8\u0dd2\u0dbd \u0d9c\u0dab\u0db1\u0dca \u0dbd\u0db6\u0dcf\u0d9c\u0db1\u0dca\u0db1'],
    ['#about .kick', '\u0d85\u0db4 \u0d9c\u0dd0\u0db1'], ['#about h2', '\u0d85\u0db4\u0dd2 <span class="grad">Ayshsika</span>'],
    ['#about .ab-text p:nth-of-type(2)', 'Ayshsika \u0dba\u0db1\u0dd4 2023 \u0daf\u0dd3 \u0d86\u0dbb\u0db8\u0dca\u0db7 \u0d9a\u0dc5 \u0db1\u0dd2\u0dbb\u0dca\u0db8\u0dcf\u0dab\u0dc1\u0dd3\u0dbd\u0dd3 \u0dc3\u0dca\u0da7\u0dd6\u0da9\u0dd2\u0dba\u0ddd\u0dc0\u0d9a\u0dd2. \u0d85\u0db4\u0dd2 \u0dc3\u0db1\u0dca\u0db1\u0dcf\u0db8 \u0dc3\u0dd0\u0dbd\u0dc3\u0dd4\u0db8\u0dca \u0d9a\u0dbb\u0db8\u0dd4, \u0dc0\u0dd9\u0db6\u0dca \u0d85\u0da9\u0dc0\u0dd2 \u0dad\u0db1\u0db8\u0dd4, \u0dc0\u0dd3\u0da9\u0dd2\u0dba\u0ddd \u0dc3\u0d82\u0dc3\u0dca\u0d9a\u0dbb\u0dab\u0dba \u0d9a\u0dbb\u0db8\u0dd4 \u0dc3\u0dc4 \u0d85\u0db7\u0dca\u200d\u0dba\u0db1\u0dca\u0dad\u0dbb \u0dc3\u0dd0\u0dbd\u0dc3\u0dd4\u0db8\u0dca \u0d9a\u0dbb\u0db8\u0dd4.'],
    ['#about .ab-text p:nth-of-type(3)', '\u0dc3\u0dbb\u0dc5 \u0dbd\u0dcf\u0d82\u0da1\u0db1\u0dba\u0d9a\u0dd2\u0db1\u0dca \u0dc3\u0dd2\u0da7 \u0dc3\u0db8\u0dca\u0db4\u0dd6\u0dbb\u0dca\u0dab 3D \u0db1\u0dd2\u0dc0\u0dcf\u0dc3 \u0dc3\u0dd0\u0dbd\u0dc3\u0dd4\u0db8\u0d9a\u0dca \u0daf\u0d9a\u0dca\u0dc0\u0dcf, \u0d94\u0db6\u0dda \u0d85\u0daf\u0dc4\u0dc3 \u0db8\u0dd2\u0db1\u0dd2\u0dc3\u0dd4\u0db1\u0dca\u0da7 \u0db8\u0dad\u0d9a \u0dad\u0db6\u0dcf\u0d9c\u0dad \u0dc4\u0dd0\u0d9a\u0dd2 \u0daf\u0dd9\u0dba\u0d9a\u0dca \u0db6\u0dc0\u0da7 \u0d85\u0db4\u0dd2 \u0db4\u0dad\u0dca \u0d9a\u0dbb\u0db8\u0dd4.'],
    ['#founder .kick', '\u0d86\u0dbb\u0db8\u0dca\u0db7\u0d9a\u0dba\u0dcf \u0dc4\u0db8\u0dd4\u0dc0\u0db1\u0dca\u0db1'], ['#founder h2', '\u0db8\u0db8 Ayshsika \u0dc4\u0dd2 <span class="grad">\u0d86\u0dbb\u0db8\u0dca\u0db7\u0d9a\u0dba\u0dcf</span>'],
    ['#founder .btn', 'WhatsApp \u0dc4\u0dbb\u0dc4\u0dcf \u0d9a\u0dad\u0dcf \u0d9a\u0dbb\u0db1\u0dca\u0db1'],
    ['#services .kick', '\u0dc3\u0dda\u0dc0\u0dcf'], ['#services h2', '\u0d85\u0db4\u0dd2 <span class="grad">\u0db1\u0dd2\u0dbb\u0dca\u0db8\u0dcf\u0dab\u0dba</span> \u0d9a\u0dbb\u0db1 \u0daf\u0dda'],
    ['#services .tag', '\u0dc3\u0dda\u0dc0\u0dcf\u0dc0\u0d9a\u0dca \u0dad\u0ddd\u0dbb\u0dcf \u0d91\u0dc4\u0dd2 \u0d87\u0dad\u0dd4\u0dc5\u0dad\u0dca \u0daf\u0dda \u0dc3\u0dc4 \u0db8\u0dd2\u0dbd \u0d9c\u0dab\u0db1\u0dca \u0db6\u0dbd\u0db1\u0dca\u0db1.'],
    ['#work .kick', '\u0d85\u0db4\u0d9c\u0dda \u0dc0\u0dd0\u0da9'], ['#work h2', '\u0d85\u0db4\u0d9c\u0dda <span class="grad">\u0db1\u0dd2\u0dbb\u0dca\u0db8\u0dcf\u0dab</span>'],
    ['#prices .kick', '\u0d86\u0dbb\u0db8\u0dca\u0db7\u0d9a \u0db8\u0dd2\u0dbd'], ['#prices h2', '\u0db4\u0dd0\u0dc4\u0dd0\u0daf\u0dd2\u0dbd\u0dd2 <span class="grad">\u0db8\u0dd2\u0dbd \u0d9c\u0dab\u0db1\u0dca</span>'],
    ['#process .kick', '\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dba\u0dcf \u0d9a\u0dbb\u0db1 \u0d86\u0d9a\u0dcf\u0dbb\u0dba'], ['#process h2', '\u0dc3\u0dbb\u0dc5, <span class="grad">\u0d86\u0dbb\u0d9a\u0dca\u0dc2\u0dd2\u0dad \u0d9c\u0dd9\u0dc0\u0dd3\u0db8\u0dca</span>'],
    ['#process .tag', '50% \u0d9a \u0d85\u0dad\u0dca\u0dad\u0dd2\u0d9a\u0dcf\u0dbb\u0db8\u0d9a\u0dca \u0d9c\u0dd9\u0dc0\u0dd6 \u0db4\u0dc3\u0dd4 \u0d85\u0db4\u0dd2 \u0dc0\u0dd0\u0da9 \u0d86\u0dbb\u0db8\u0dca\u0db7 \u0d9a\u0dbb\u0db8\u0dd4. \u0db4\u0dd9\u0dbb\u0daf\u0dc3\u0dd4\u0db1 \u0d85\u0db1\u0dd4\u0db8\u0dad \u0d9a\u0dc5 \u0db4\u0dc3\u0dd4 \u0d89\u0dad\u0dd2\u0dbb\u0dd2 50% \u0d9c\u0dd9\u0dc0\u0dcf \u0d85\u0dc0\u0dc3\u0db1\u0dca \u0d9c\u0ddc\u0db1\u0dd4 \u0dbd\u0db6\u0dcf\u0d9c\u0db1\u0dca\u0db1.'],
    ['#process .step:nth-child(1) h3', '\u0d87\u0dab\u0dc0\u0dd4\u0db8 \u0d9a\u0dbb\u0db1\u0dca\u0db1'], ['#process .step:nth-child(2) h3', '50% \u0d85\u0dad\u0dca\u0dad\u0dd2\u0d9a\u0dcf\u0dbb\u0db8'],
    ['#process .step:nth-child(3) h3', '\u0db4\u0dd9\u0dbb\u0daf\u0dc3\u0dd4\u0db1 \u0db6\u0dbd\u0db1\u0dca\u0db1'], ['#process .step:nth-child(4) h3', '\u0d89\u0dad\u0dd2\u0dbb\u0dd2\u0dba \u0d9c\u0dd9\u0dc0\u0db1\u0dca\u0db1'],
    ['#reviews .kick', '\u0dc3\u0db8\u0dcf\u0dbd\u0ddd\u0da0\u0db1'], ['#reviews h2', '\u0db4\u0dcf\u0dbb\u0dd2\u0db7\u0ddd\u0d9c\u0dd2\u0d9a\u0dba\u0db1\u0dca <span class="grad">\u0db4\u0dc0\u0dc3\u0db1 \u0daf\u0dda</span>'],
    ['#contact .kick', '\u0dc3\u0db8\u0dca\u0db6\u0db1\u0dca\u0db0 \u0dc0\u0db1\u0dca\u0db1'], ['#contact h2', '\u0d91\u0d9a\u0da7 <span class="grad">\u0dc0\u0dd2\u0dc1\u0dd2\u0dc2\u0dca\u0da7</span> \u0daf\u0dd9\u0dba\u0d9a\u0dca \u0d9a\u0dbb\u0db8\u0dd4'],
    ['#contact .cf-title', '\u0d94\u0db6\u0dda \u0d87\u0dab\u0dc0\u0dd4\u0db8 \u0d9a\u0dbb\u0db1\u0dca\u0db1'], ['#contact .cf button', 'WhatsApp \u0dc4\u0dbb\u0dc4\u0dcf \u0dba\u0dc0\u0db1\u0dca\u0db1']
  ];
  var DICT = {
    'QUICK QUOTE': '\u0d89\u0d9a\u0dca\u0db8\u0db1\u0dca \u0db8\u0dd2\u0dbd \u0d9c\u0dab\u0db1\u0dca', 'Get a quote in ': '\u0db8\u0dd2\u0dbd \u0d9c\u0dab\u0db1\u0dca \u0dbd\u0db6\u0dcf\u0d9c\u0db1\u0dca\u0db1 ', '3 steps': '\u0db4\u0dd2\u0dba\u0dc0\u0dbb 3\u0d9a\u0dd2\u0db1\u0dca',
    'What do you need?': '\u0d94\u0db6\u0da7 \u0d85\u0dc0\u0dc1\u0dca\u200d\u0dba \u0d9a\u0dd4\u0db8\u0d9a\u0dca\u0daf?', 'Your budget?': '\u0d94\u0db6\u0dda \u0d85\u0dba\u0dc0\u0dd0\u0dba \u0d9a\u0ddc\u0db4\u0db8\u0dab\u0daf?', 'When do you need it?': '\u0d94\u0db6\u0da7 \u0d91\u0dba \u0d85\u0dc0\u0dc1\u0dca\u200d\u0dba \u0d9a\u0dc0\u0daf\u0dcf\u0daf?', 'Almost done!': '\u0db6\u0ddc\u0dc4\u0ddd \u0daf\u0dd4\u0dbb\u0da7 \u0dc3\u0dd6\u0daf\u0dcf\u0db1\u0db8\u0dca!',
    'Logo / Graphic Design': '\u0dbd\u0dcf\u0d82\u0da1\u0db1 / \u0d9c\u0dca\u200d\u0dbb\u0dd0\u0db4\u0dd2\u0d9a\u0dca \u0da9\u0dd2\u0dc3\u0dba\u0dd2\u0db1\u0dca', 'Website': '\u0dc0\u0dd9\u0db6\u0dca \u0d85\u0da9\u0dc0\u0dd2\u0dba', 'Video Editing': '\u0dc0\u0dd3\u0da9\u0dd2\u0dba\u0ddd \u0dc3\u0d82\u0dc3\u0dca\u0d9a\u0dbb\u0dab\u0dba', 'Interior Design': '\u0d85\u0db7\u0dca\u200d\u0dba\u0db1\u0dca\u0dad\u0dbb \u0dc3\u0dd0\u0dbd\u0dc3\u0dd4\u0db8', 'UI/UX Design': 'UI/UX \u0dc3\u0dd0\u0dbd\u0dc3\u0dd4\u0db8',
    'Under Rs. 10,000': '\u0dbb\u0dd4. 10,000\u0da7 \u0d85\u0da9\u0dd4', 'Above Rs. 50,000': '\u0dbb\u0dd4. 50,000\u0da7 \u0dc0\u0dd0\u0da9\u0dd2', 'Not sure yet': '\u0dad\u0dc0\u0db8 \u0dc4\u0dbb\u0dd2\u0dba\u0da7\u0db8 \u0db1\u0ddc\u0daf\u0db1\u0dd2\u0db8\u0dd2',
    'Urgent (within 3 days)': '\u0dc4\u0daf\u0dd2\u0dc3\u0dd2 (\u0daf\u0dd2\u0db1 3\u0d9a\u0dca \u0d87\u0dad\u0dd4\u0dc5\u0dad)', 'Within 1 week': '\u0dc3\u0dad\u0dd2\u0dba\u0d9a\u0dca \u0d87\u0dad\u0dd4\u0dc5\u0dad', '2 weeks or more': '\u0dc3\u0dad\u0dd2 2\u0d9a\u0dca \u0dc4\u0ddd \u0d8a\u0da7 \u0dc0\u0dd0\u0da9\u0dd2', 'Flexible': '\u0db1\u0db8\u0dca\u200d\u0dba\u0dc1\u0dd3\u0dbd\u0dd3',
    'Send on WhatsApp': 'WhatsApp \u0dc4\u0dbb\u0dc4\u0dcf \u0dba\u0dc0\u0db1\u0dca\u0db1', '\u2190 Back': '\u2190 \u0d86\u0db4\u0dc3\u0dd4', 'Estimated price': '\u0d85\u0daf\u0dc4\u0dc3\u0dca \u0db8\u0dd2\u0dbd',
    'Final price is confirmed after we see your brief.': '\u0d85\u0dc0\u0dc3\u0db1\u0dca \u0db8\u0dd2\u0dbd \u0d94\u0db6\u0dda \u0dc0\u0dd2\u0dc3\u0dca\u0dad\u0dbb\u0dba \u0db6\u0dd0\u0dbd\u0dd6 \u0db4\u0dc3\u0dd4 \u0dad\u0dc4\u0dc0\u0dd4\u0dbb\u0dd4 \u0d9a\u0dbb\u0db1\u0dd4 \u0dbd\u0dd0\u0db6\u0dda.',
    'Hi! \uD83D\uDC4B What do you need today?': '\u0d86\u0dba\u0dd4\u0db6\u0ddd\u0dc0\u0db1\u0dca! \uD83D\uDC4B \u0d85\u0daf \u0d94\u0db6\u0da7 \u0d85\u0dc0\u0dc1\u0dca\u200d\u0dba \u0d9a\u0dd4\u0db8\u0d9a\u0dca\u0daf?', 'Get a quick quote': '\u0d89\u0d9a\u0dca\u0db8\u0db1\u0dca \u0db8\u0dd2\u0dbd \u0d9c\u0dab\u0db1\u0dca \u0dbd\u0db6\u0dcf\u0d9c\u0db1\u0dca\u0db1', 'Need help? \uD83D\uDC4B': '\u0d8b\u0daf\u0dc0\u0dca \u0d85\u0dc0\u0dc1\u0dca\u200d\u0dba\u0daf? \uD83D\uDC4B',
    'TALK TO US': '\u0d85\u0db4 \u0dc3\u0db8\u0d9f \u0d9a\u0dad\u0dcf \u0d9a\u0dbb\u0db1\u0dca\u0db1', 'Book a call or ': '\u0d9a\u0dbd \u0d91\u0d9a\u0d9a\u0dca \u0dc0\u0dd9\u0db1\u0dca\u0d9a\u0dbb\u0db1\u0dca\u0db1 \u0dc4\u0ddd ', 'email us': '\u0d8a\u0db8\u0dda\u0dbd\u0dca \u0d9a\u0dbb\u0db1\u0dca\u0db1',
    'Free 15-minute call': '\u0db1\u0ddc\u0db8\u0dd2\u0dbd\u0dda \u0db4\u0dd0\u0dba \u0d9a\u0dc0\u0dd4\u0dbb\u0dd4 15\u0d9a \u0d9a\u0dd9\u0dbd', 'Tell us your idea. No cost, no pressure.': '\u0d94\u0db6\u0dda \u0d85\u0daf\u0dc4\u0dc3 \u0d85\u0db4\u0da7 \u0d9a\u0dd2\u0dba\u0db1\u0dca\u0db1. \u0d9c\u0dcf\u0dc3\u0dca\u0dad\u0dd4\u0dc0\u0d9a\u0dca \u0db1\u0dd0\u0dad, \u0db6\u0dbd\u0d9a\u0dbb\u0dd4\u0dc0\u0d9a\u0dca \u0db1\u0dd0\u0dad.', 'Request call on WhatsApp': 'WhatsApp \u0dc4\u0dbb\u0dc4\u0dcf \u0d9a\u0dd9\u0dbd\u0d9a\u0dca \u0d89\u0dbd\u0dca\u0dbd\u0db1\u0dca\u0db1', 'Book a time': '\u0dc0\u0dda\u0dbd\u0dcf\u0dc0\u0d9a\u0dca \u0dc0\u0dd9\u0db1\u0dca\u0d9a\u0dbb\u0db1\u0dca\u0db1',
    'Prefer email?': '\u0d8a\u0db8\u0dda\u0dbd\u0dca \u0d9a\u0dc5\u0dc4\u0ddc\u0dad\u0dca \u0dc4\u0ddc\u0daf\u0daf?', 'Send us a message and we will reply within one working day.': '\u0d85\u0db4\u0da7 \u0db4\u0dab\u0dd2\u0dc0\u0dd2\u0da9\u0dba\u0d9a\u0dca \u0d91\u0dc0\u0db1\u0dca\u0db1, \u0dc0\u0dd0\u0da9 \u0daf\u0dd2\u0db1\u0dba\u0d9a\u0dca \u0d87\u0dad\u0dd4\u0dc5\u0dad \u0db4\u0dd2\u0dc5\u0dd2\u0dad\u0dd4\u0dbb\u0dd4 \u0daf\u0dd9\u0db8\u0dd4.', 'Send email': '\u0d8a\u0db8\u0dda\u0dbd\u0dca \u0dba\u0dc0\u0db1\u0dca\u0db1',
    'Call': '\u0d87\u0db8\u0dad\u0dd4\u0db8', 'WhatsApp': 'WhatsApp', 'Get a quote': '\u0db8\u0dd2\u0dbd \u0d9c\u0dab\u0db1\u0dca \u0dbd\u0db6\u0dcf\u0d9c\u0db1\u0dca\u0db1',
    'Explore': '\u0d9c\u0dc0\u0dda\u0dc2\u0dab\u0dba', 'More': '\u0dad\u0dc0\u0dad\u0dca', 'About': '\u0d85\u0db4 \u0d9c\u0dd0\u0db1', 'Services': '\u0dc3\u0dda\u0dc0\u0dcf', 'Our work': '\u0d85\u0db4\u0d9c\u0dda \u0dc0\u0dd0\u0da9', 'Prices': '\u0db8\u0dd2\u0dbd', 'FAQ': '\u0db1\u0dd2\u0dad\u0dd2 \u0d85\u0dc3\u0db1 \u0db4\u0dca\u200d\u0dbb\u0dc1\u0dca\u0db1', 'All work': '\u0dc3\u0dd2\u0dba\u0dbd\u0dd4 \u0dc0\u0dd0\u0da9', 'Free tools': '\u0db1\u0ddc\u0db8\u0dd2\u0dbd\u0dda \u0db8\u0dd9\u0dc0\u0dbd\u0db8\u0dca', 'Terms & Refund Policy': '\u0db1\u0dd2\u0dba\u0db8 \u0dc3\u0dc4 \u0d86\u0db4\u0dc3\u0dd4 \u0d9c\u0dd9\u0dc0\u0dd3\u0db8\u0dda \u0db4\u0dca\u200d\u0dbb\u0dad\u0dd2\u0db4\u0dad\u0dca\u0dad\u0dd2\u0dba'
  };
  var PH = { 'Your name (optional)': '\u0d94\u0db6\u0dda \u0db1\u0db8 (\u0dc0\u0dd2\u0d9a\u0dbd\u0dca\u0db4)', 'Your name': '\u0d94\u0db6\u0dda \u0db1\u0db8', 'Your email': '\u0d94\u0db6\u0dda \u0d8a\u0db8\u0dda\u0dbd\u0dca', 'Tell us about your project': '\u0d94\u0db6\u0dda \u0dc0\u0dca\u200d\u0dba\u0dcf\u0db4\u0dd8\u0dad\u0dd2\u0dba \u0d9c\u0dd0\u0db1 \u0d85\u0db4\u0da7 \u0d9a\u0dd2\u0dba\u0db1\u0dca\u0db1' };

  function tr(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (node) {
      var raw = node.nodeValue, k = raw.trim();
      if (k && DICT[k] !== undefined) node.nodeValue = raw.replace(k, DICT[k]);
    });
    qa('input[placeholder],textarea[placeholder]', root).forEach(function (el) {
      var p = el.getAttribute('placeholder'); if (PH[p]) el.setAttribute('placeholder', PH[p]);
    });
  }
  function applySi() {
    document.documentElement.lang = 'si';
    var l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Sinhala:wght@400;600;700&display=swap'; document.head.appendChild(l);
    SI.forEach(function (p) { var el = q(p[0]); if (el) el.innerHTML = p[1]; });
    var busy = false;
    function run() { if (busy) return; busy = true; ['#quote', '#ay-bot', '#booking', '#ay-sb', '.ay-ft', '#tb'].forEach(function (s) { var e = q(s); if (e) tr(e); }); busy = false; }
    run();
    ['#quote', '#ay-bot'].forEach(function (s) {
      var e = q(s); if (!e) return;
      new MutationObserver(function () { setTimeout(run, 0); }).observe(e, { childList: true, subtree: true });
    });
  }
  function langLinks() {
    var bot = q('.ay-ft .bot'); if (!bot) return;
    var s = document.createElement('span');
    s.innerHTML = 'Language: <a href="#" data-l="en" style="display:inline;margin:0 4px">English</a> | <a href="#" data-l="si" style="display:inline;margin:0 4px">\u0dc3\u0dd2\u0d82\u0dc4\u0dbd</a>';
    bot.insertBefore(s, bot.lastElementChild);
    s.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-l]'); if (!a) return; e.preventDefault();
      try { localStorage.setItem('ay-lang2', a.dataset.l); } catch (x) {}
      location.reload();
    });
  }

  /* image missing: try the fallback (data-fb) once, otherwise hide the card */
  function hideBroken() {
    function hide(n) { var f = n.closest('figure'); if (f) { f.style.display = 'none'; f.dataset.broken = '1'; document.dispatchEvent(new Event('ay:broken')); } }
    function bad(n) {
      if (n.tagName === 'IMG' && n.dataset.fb && !n.dataset.tried) { n.dataset.tried = 1; n.src = n.dataset.fb; return; }
      hide(n);
    }
    qa('#work .gallery img, .ms-card img').forEach(function (i) { if (i.complete && i.naturalWidth === 0) bad(i); });
    qa('#work .gallery video').forEach(function (v) { if (v.error || v.networkState === 3) hide(v); });
    document.addEventListener('error', function (e) {
      var t = e.target;
      if (t && (t.tagName === 'IMG' || t.tagName === 'VIDEO') && t.closest('.gallery, .ms-grid')) bad(t);
    }, true);
  }

  function init() {
    hideBroken(); sections(); stickyBar(); langLinks();
    if (lang === 'si') applySi();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
