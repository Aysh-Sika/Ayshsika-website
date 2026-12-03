/* ===== AYSHSIKA – script.js (shared by every page) ===== */
(() => {
"use strict";

/* ---------- SETTINGS: edit these ---------- */
const WA   = "94752017057";            // your WhatsApp number: country code first, no "+", no leading 0
const LOGO = "ayshsika-logo.png";      // logo file name
const ADVANCE = 50;                    // advance payment percentage
const SOCIAL = { facebook: "", instagram: "", tiktok: "", youtube: "", linkedin: "" };  // paste your page links between the quotes
const RATE = 300;                      // 1 USD = how many LKR
const SALE = { on: true, percent: 20, until: "2026-12-31T23:59:59" };
const NAV  = [["Home","index.html"],["About","index.html#about"],["Services","services.html"],["Contact","index.html#contact"]];
/* ------------------------------------------ */

const DATA = window.SERVICES, PAGES = window.SERVICE_PAGES;
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

let cur = get("cur") || "LKR";
let cart = []; try { cart = JSON.parse(get("cart") || "[]"); } catch (e) {}
if (get("theme") === "light") document.body.classList.add("light");

const saleOn = () => SALE.on && new Date() <= new Date(SALE.until);
const disc   = n => saleOn() ? Math.round(n * (100 - SALE.percent) / 100) : n;
const money  = n => cur === "LKR" ? "Rs. " + n.toLocaleString("en-US") : "$" + Math.round(n / RATE).toLocaleString("en-US");
const priceHTML = n => saleOn() ? `<s>${money(n)}</s><b>${money(disc(n))}</b>` : `<b>${money(n)}</b>`;
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const minPrice = s => Math.min(...s.groups.flatMap(g => g.items.map(i => i.p)));
const find = id => { const [k, g, i] = id.split("|"); const it = DATA[k]?.groups[g]?.items[i]; return it ? { ...it, id, svc: DATA[k].title } : null; };

document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">');

const socialIcons = { facebook: "fa-facebook-f", instagram: "fa-instagram", tiktok: "fa-tiktok", youtube: "fa-youtube", linkedin: "fa-linkedin-in" };
const socialHTML = Object.keys(socialIcons).filter(k => SOCIAL[k]).map(k => `<a href="${SOCIAL[k]}" target="_blank" rel="noopener" aria-label="${k}"><i class="fa-brands ${socialIcons[k]}"></i></a>`).join("")
  + `<a href="${wa("Hello Ayshsika!")}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>`;
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">');
/* ---------- shared layout ---------- */
const here = location.pathname.split("/").pop() || "index.html";
const isSvc = Object.values(PAGES).includes(here) || here === "services.html";
const active = n => (n[0] === "Services" && isSvc) || (n[0] === "Home" && here === "index.html");

document.body.insertAdjacentHTML("afterbegin", `
<canvas id="bg" aria-hidden="true"></canvas>
<div class="sale" id="sale" hidden><b id="saleTxt"></b><span id="saleTime"></span><a href="index.html#contact">Claim the offer</a></div>
<header class="hd"><div class="wrap nav">
  <a class="brand" href="index.html"><img src="${LOGO}" alt="Ayshsika logo"><span>AYSHSIKA</span></a>
  <nav aria-label="Main"><ul>${NAV.map(n => `<li><a href="${n[1]}" class="${active(n) ? "on" : ""}">${n[0]}</a></li>`).join("")}</ul></nav>
  <div class="tools">
    <button class="ic round" id="curBtn" aria-label="Change currency"></button>
    <button class="ic" id="themeBtn"></button>
    <button class="ic" id="cartBtn" aria-label="Open cart">Cart <span class="cnt" id="cnt">0</span></button>
    <a class="order" href="index.html#contact">Order<br>now</a>
  </div>
</div></header>`);

document.body.insertAdjacentHTML("beforeend", `
<footer><div class="wrap ft">
  <div class="ft-l"><img src="${LOGO}" alt=""><span>&copy; 2023 &ndash; ${new Date().getFullYear()} Ayshsika. All rights reserved.</span></div>
  <div class="ft-m"><i class="fa-solid fa-globe"></i> Services available worldwide</div>
  <div class="ft-s">
    <a href="https://www.facebook.com/profile.php?id=61596489359377#" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
    <a href="https://www.instagram.com/ayshsika" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
    <a href="https://www.tiktok.com/@color_nest21" target="_blank" rel="noopener" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
    <a href="https://x.com/AyshSika06" target="_blank" rel="noopener" aria-label="Twitter"><i class="fa-brands fa-twitter"></i></a>
    <a href="https://www.linkedin.com/in/aysh-sika-5a3359442" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
    <a href="${wa("Hello Ayshsika!")}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
  </div>
</div></footer>
<a class="wa" href="${wa("Hello Ayshsika!")}" target="_blank" rel="noopener">WhatsApp</a>
<div class="veil" id="veil"></div>
<aside class="drawer" id="drawer" aria-label="Cart">
  <div class="dh"><h3>Your cart</h3><button class="x" id="cartX" aria-label="Close">&#10005;</button></div>
  <ul id="cartList"></ul>
  <div class="tot"><span>Total</span><span id="cartTotal"></span></div>
  <div class="adv"><div><span>Pay now (${ADVANCE}% advance)</span><b id="cartAdv"></b></div><div><span>Balance after you approve the preview</span><b id="cartBal"></b></div></div>
  <a class="btn pri" id="cartOrder" href="#" target="_blank" rel="noopener" style="text-align:center">Order on WhatsApp</a>
</aside>
<div class="toast" id="toast"></div>`);

/* ---------- page content ---------- */
const page = document.body.dataset.page;
const svcCards = () => Object.keys(DATA).map(k => `<a class="card" href="${PAGES[k]}"><h3>${DATA[k].title}</h3><p>${DATA[k].tagline}</p>
  <div class="from">From <span class="pr" data-n="${minPrice(DATA[k])}"></span></div><span class="go">View prices &rarr;</span></a>`).join("");

if (page === "home") { const g = $("#svcGrid"); if (g) g.innerHTML = svcCards(); }

if (page === "hub") {
  $("#view").innerHTML = `<section class="wrap page"><p class="crumb"><a href="index.html">Home</a> / Services</p>
    <h1><span class="grad">Services</span></h1><p class="tag">Pick a service to see what is included and the prices.</p>
    <div class="grid">${svcCards()}</div></section>`;
}

if (page === "service") {
  const key = document.body.dataset.service, s = DATA[key];
  $("#view").innerHTML = `<section class="wrap page">
    <p class="crumb"><a href="index.html">Home</a> / <a href="services.html">Services</a> / ${s.title}</p>
    <h1><span class="grad">${s.title}</span></h1><p class="tag">${s.tagline}</p>
    <p class="pay-note"><b>${ADVANCE}% advance</b> to start your work &middot; balance after you approve the preview</p>
    <div class="grid">${s.groups.map((g, gi) => `<article class="card"><h3>${g.name}</h3><p>${g.desc}</p>
      <div class="from">From <span class="pr" data-n="${Math.min(...g.items.map(i => i.p))}"></span></div>
      <button class="view" aria-expanded="false" aria-controls="p${gi}"><span>View prices</span><i>&#9662;</i></button>
      <ul class="prices" id="p${gi}" hidden>${g.items.map((it, ii) => `<li><div><span class="nm">${it.n}</span><small>${it.note}</small></div>
        <div class="rt"><span class="pr" data-n="${it.p}"></span><button class="add" data-id="${key}|${gi}|${ii}">Add</button></div></li>`).join("")}</ul>
    </article>`).join("")}</div>
    <div class="others"><h3>Other services</h3><div class="pills">${Object.keys(DATA).filter(k => k !== key).map(k => `<a href="${PAGES[k]}">${DATA[k].title}</a>`).join("")}</div></div>
    <p class="note">Prices are starting prices. The final price depends on your requirements.</p></section>`;
}

const sel = $("#cfService");
if (sel) sel.innerHTML = Object.keys(DATA).map(k => `<option>${DATA[k].title}</option>`).join("");
const cf = $("#cf");
if (cf) cf.addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(cf);
  window.open(wa(`Hello Ayshsika, I would like to place an order.\n\nClient name: ${f.get("name")}\nBusiness name: ${f.get("bname")}\nBusiness: ${f.get("btype")}\nCountry: ${f.get("country")}\nService: ${f.get("service")}\nPlatform: ${f.get("platform")}\n\nDetails: ${f.get("msg")}`), "_blank");
});

/* ---------- cart ---------- */
const save = () => put("cart", JSON.stringify(cart));
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 1800); };
const openCart  = o => { $("#drawer").classList.toggle("on", o); $("#veil").classList.toggle("on", o); };

function drawCart() {
  const rows = cart.map(c => ({ c, it: find(c.id) })).filter(r => r.it);
  $("#cartList").innerHTML = rows.length ? rows.map(({ c, it }) => `<li><div class="ci"><span>${it.n}<br><small style="color:var(--muted);font-weight:400">${it.svc}</small></span>
    <span class="pr" data-n="${it.p * c.qty}"></span></div>
    <div class="cq"><button data-q="-1" data-id="${c.id}">&minus;</button>${c.qty}<button data-q="1" data-id="${c.id}">+</button>
    <button data-q="0" data-id="${c.id}" style="width:auto;padding:0 12px;margin-left:auto">Remove</button></div></li>`).join("") : `<li class="empty">Your cart is empty.</li>`;
  const total = rows.reduce((a, { c, it }) => a + disc(it.p) * c.qty, 0);
  const adv = Math.round(total * ADVANCE / 100);
  $("#cartTotal").textContent = money(total);
  $("#cartAdv").textContent = money(adv); $("#cartBal").textContent = money(total - adv);
  const lines = rows.map(({ c, it }) => `- ${it.svc}: ${it.n} x${c.qty} = ${money(disc(it.p) * c.qty)}`).join("\n");
  $("#cartOrder").href = wa(`Hello Ayshsika, I would like to order:\n${lines}\nTotal: ${money(total)}\nAdvance (${ADVANCE}%): ${money(adv)}\nBalance: ${money(total - adv)}`);
  $("#cnt").textContent = cart.reduce((a, c) => a + c.qty, 0);
}

function paint() {
  $("#curBtn").innerHTML = cur === "LKR" ? "Rs.<br>LKR" : "$<br>USD";
  $("#themeBtn").textContent = document.body.classList.contains("light") ? "Dark mode" : "Light mode";
  drawCart();
  $$(".pr").forEach(e => e.innerHTML = priceHTML(+e.dataset.n));
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("button, a"); if (!t) return;
  if (t.id === "curBtn")   { cur = cur === "LKR" ? "USD" : "LKR"; put("cur", cur); paint(); }
  if (t.id === "themeBtn") { document.body.classList.toggle("light"); put("theme", document.body.classList.contains("light") ? "light" : "dark"); paint(); }
  if (t.id === "cartBtn")  openCart(true);
  if (t.id === "cartX")    openCart(false);
  if (t.classList.contains("add")) {
    const c = cart.find(x => x.id === t.dataset.id); c ? c.qty++ : cart.push({ id: t.dataset.id, qty: 1 });
    save(); paint(); toast("Added to cart");
  }
  if (t.dataset.q !== undefined) {
    const c = cart.find(x => x.id === t.dataset.id); if (!c) return;
    c.qty = t.dataset.q === "0" ? 0 : c.qty + +t.dataset.q;
    cart = cart.filter(x => x.qty > 0); save(); paint();
  }
  if (t.classList.contains("view")) {
    const open = t.getAttribute("aria-expanded") === "true";
    t.setAttribute("aria-expanded", !open);
    $("#" + t.getAttribute("aria-controls")).hidden = open;
    t.firstElementChild.textContent = open ? "View prices" : "Hide prices";
  }
});
$("#veil").addEventListener("click", () => openCart(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") openCart(false); });

/* ---------- sale countdown ---------- */
let wasOn = saleOn();
function tickSale() {
  const box = $("#sale"), on = saleOn();
  if (on !== wasOn) { wasOn = on; paint(); }
  if (!on) { box.hidden = true; return; }
  box.hidden = false;
  $("#saleTxt").textContent = `Grand opening offer: ${SALE.percent}% off all services`;
  const ms = new Date(SALE.until) - new Date();
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
  $("#saleTime").textContent = `Ends in ${d}d ${h}h ${m}m ${s}s`;
}
tickSale(); setInterval(tickSale, 1000);

/* ---------- animated network background ---------- */
(() => {
  const cv = $("#bg"), cx = cv.getContext("2d"); let W, H, P = [];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight;
    P = Array.from({ length: Math.round(W * H / 24000) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3, c: Math.random() > .5 ? "56,200,255" : "255,45,247" })); };
  const draw = () => {
    cx.clearRect(0, 0, W, H);
    const k = document.body.classList.contains("light") ? .5 : 1;
    for (const p of P) { if (!still) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; } }
    for (let i = 0; i < P.length; i++) { for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 150) { cx.strokeStyle = `rgba(${a.c},${(1 - d / 150) * .22 * k})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); } }
      cx.fillStyle = `rgba(${P[i].c},${.8 * k})`; cx.beginPath(); cx.arc(P[i].x, P[i].y, 2, 0, 7); cx.fill(); }
    if (!still) requestAnimationFrame(draw);
  };
  addEventListener("resize", () => { size(); if (still) draw(); }); size(); draw();
})();

/* ---------- custom mouse cursor ---------- */
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.body.classList.add("cc");
  document.body.insertAdjacentHTML("beforeend", '<div class="cd" id="cd"></div><div class="cr" id="cr"></div>');
  const cd = $("#cd"), cr = $("#cr"); let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; cd.style.transform = `translate(${mx}px,${my}px)`; });
  (function loop() { rx += (mx - rx) * .16; ry += (my - ry) * .16; cr.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
  document.addEventListener("mouseover", e => cr.classList.toggle("big", !!e.target.closest("a, button, .card, select, input, textarea")));
  document.addEventListener("mousedown", () => cr.classList.add("down"));
  document.addEventListener("mouseup", () => cr.classList.remove("down"));
}
/* ---------- animations ---------- */
(() => {
  const bar = document.createElement("div"); bar.id = "sp"; document.body.appendChild(bar);
  const onScroll = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if (!("IntersectionObserver" in window)) return;
  const count = el => { const to = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
    (function f(t) { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(f); })(t0); };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; el.classList.add("in"); io.unobserve(el);
    $$("[data-count]", el).forEach(count);
    setTimeout(() => { el.classList.remove("rvl", "in"); el.style.transitionDelay = ""; }, 1100);
  }), { threshold: .12 });
  $$(".sec>*:not(.grid):not(.steps):not(.ab-wrap):not(.contact), .ab-wrap>*, .contact>*, .grid>*, .steps>*, .page>*:not(.grid)").forEach((el, i) => {
    el.classList.add("rvl"); el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el);
  });
})();
paint();
})();
