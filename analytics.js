/* =====================================================
   AYSHSIKA analytics.js
   Turn on ONE option below by pasting your ID. Leave empty = nothing is tracked.
   Option A (easy, no cookies): Plausible  -> PLAUSIBLE_DOMAIN = 'ayshsika.com'
   Option B: Google Analytics 4 (free)     -> GA_ID = 'G-XXXXXXXXXX'
   Option B2: Google tag (GTM-...) shown on the GA4 "Install manually" screen -> GOOGLE_TAG = 'GTM-XXXXXXX'
   Option C: Cloudflare Web Analytics (free, no cookies) -> CF_TOKEN = 'your-token'
   ===================================================== */
(function () {
  'use strict';
  var PLAUSIBLE_DOMAIN = '';
  var GOOGLE_TAG = 'GTM-M97563DM';   // your Google tag from the GA4 "Install manually" screen
  var GA_ID = '';                    // or the G-XXXXXXXXXX Measurement ID (use only one of the two)
  var CF_TOKEN = '';

  if (PLAUSIBLE_DOMAIN) {
    var p = document.createElement('script');
    p.defer = true; p.setAttribute('data-domain', PLAUSIBLE_DOMAIN); p.src = 'https://plausible.io/js/script.js';
    document.head.appendChild(p);
    window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
  }
  if (GOOGLE_TAG) {
    var gt = document.createElement('script');
    gt.async = true; gt.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GOOGLE_TAG);
    document.head.appendChild(gt);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
  } else if (GA_ID) {
    var g = document.createElement('script');
    g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID);
  }

  if (CF_TOKEN) {
    var c = document.createElement('script');
    c.defer = true; c.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    c.setAttribute('data-cf-beacon', JSON.stringify({ token: CF_TOKEN }));
    document.head.appendChild(c);
  }

  function track(name) {
    try { if (window.plausible) window.plausible(name); } catch (e) {}
    try { if (window.gtag && (GOOGLE_TAG || GA_ID)) gtag('event', name.toLowerCase().replace(/\s+/g, '_')); } catch (e) {}
  }

  /* count button clicks */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('wa.me') > -1) track('WhatsApp Click');
    else if (h.indexOf('tel:') === 0) track('Phone Click');
    else if (h.indexOf('mailto:') === 0) track('Email Click');
    else if (h.indexOf('free-tools') > -1 || h.indexOf('color-palette') > -1) track('Free Tools Click');
  });
})();
