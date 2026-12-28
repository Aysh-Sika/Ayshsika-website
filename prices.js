/* =====================================================
   AYSHSIKA prices.js
   Prices are read AUTOMATICALLY from services-data.js:
     from = lowest price of that service,  to = highest price.
   The offer (20% off) and the Rs./USD button are handled by script.js,
   so these cards always match the rest of the site.

   Optional:
   - EXCLUDE_GROUPS: ignore groups (e.g. add-ons) when finding lowest/highest price.
       example:  var EXCLUDE_GROUPS = ['Add-ons', 'Hosting & Maintenance'];
   - AUTO = false: use the backup numbers below instead of services-data.js.
   ===================================================== */
(function () {
  var AUTO = true;
  var EXCLUDE_GROUPS = ['Add-ons', 'Hosting & Maintenance'];   // add-ons are not counted in the 'From' price

  window.AY_PRICES = {
    graphic:  { from: 1500, to: 35000 },
    interior: { from: 8000, to: 150000 },
    video:    { from: 1500, to: 60000 },
    web:      { from: 35000, to: 250000 },
    uiux:     { from: 3500, to: 45000 }
  };

  var S = window.SERVICES;
  if (AUTO && S) {
    Object.keys(window.AY_PRICES).forEach(function (k) {
      var s = S[k]; if (!s || !s.groups) return;
      var all = [];
      s.groups.forEach(function (g) {
        if (EXCLUDE_GROUPS.indexOf(g.name) > -1) return;
        g.items.forEach(function (i) { if (typeof i.p === 'number') all.push(i.p); });
      });
      if (all.length) { window.AY_PRICES[k].from = Math.min.apply(null, all); window.AY_PRICES[k].to = Math.max.apply(null, all); }
    });
  }

  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function apply() {
    document.querySelectorAll('[data-p]').forEach(function (el) {
      if (el.querySelector('.pr')) return;               /* already built */
      var p = window.AY_PRICES[el.dataset.p]; if (!p) return;
      var sp = '<span class="pr" data-n="' + p.from + '">Rs. ' + fmt(p.from) + '</span>';
      if (el.classList.contains('ms-price')) el.innerHTML = 'Starting from ' + sp;
      else { var b = el.querySelector('b'); if (b) b.innerHTML = 'From ' + sp; }
    });
  }
  apply();                                               /* now, so script.js can add the offer price */
  document.addEventListener('DOMContentLoaded', apply);  /* backup if the elements come later */
})();
