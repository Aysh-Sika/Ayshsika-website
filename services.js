(function () {
  const RATE = 300;                       // LKR per 1 USD: edit when needed
  const key = document.body.dataset.service;
  let cur = localStorage.getItem('currency') || 'LKR';
  const fmt = n => cur === 'LKR' ? 'Rs. ' + n.toLocaleString('en-US') : '$' + Math.round(n / RATE).toLocaleString('en-US');
  const app = document.getElementById('app');

  const links = [['Home','index.html'],['About','index.html#about'],['Services','services.html'],['Portfolio','index.html#portfolio'],['Contact','index.html#contact']];
  const header = `<header class="nav">
    <a class="brand" href="index.html"><img src="images/ayshsika-logo.png" alt="Ayshsika logo"><span>AYSHSIKA</span></a>
    <nav>${links.map(l => `<a href="${l[1]}" class="${l[0]==='Services'?'on':''}">${l[0]}</a>`).join('')}</nav>
    <button class="cur" id="cur" aria-label="Change currency"></button>
    <a class="order" href="index.html#contact">Order<br>now</a></header>`;

  const others = cur => `<div class="others"><h3>Other services</h3><div class="pills">${
    Object.keys(SERVICES).filter(k => k !== cur).map(k => `<a href="${SERVICE_PAGES[k]}">${SERVICES[k].title}</a>`).join('')}</div></div>`;

  let body = '';
  if (key === 'hub') {
    body = `<p class="crumb"><a href="index.html">Home</a> / Services</p>
      <h1>Our <span class="grad">services</span></h1><p class="tag">Pick a service to see what we offer and the prices.</p>
      <div class="grid">${Object.keys(SERVICES).map(k => {
        const s = SERVICES[k], min = Math.min(...s.groups.flatMap(g => g.items.map(i => i.p)));
        return `<a class="card" href="${SERVICE_PAGES[k]}"><h2>${s.title}</h2><p>${s.tagline}</p>
          <div class="from">From <b class="price" data-p="${min}">${fmt(min)}</b></div><span class="cta">View prices →</span></a>`; }).join('')}</div>`;
  } else {
    const s = SERVICES[key];
    body = `<p class="crumb"><a href="index.html">Home</a> / <a href="services.html">Services</a> / ${s.title}</p>
      <h1 class="grad">${s.title}</h1><p class="tag">${s.tagline}</p>
      <div class="grid">${s.groups.map((g, i) => {
        const min = Math.min(...g.items.map(x => x.p));
        return `<article class="card"><h2>${g.name}</h2><p>${g.desc}</p>
          <div class="from">From <b class="price" data-p="${min}">${fmt(min)}</b></div>
          <button class="view" aria-expanded="false" aria-controls="p${i}">View prices <i>▾</i></button>
          <ul class="prices" id="p${i}" hidden>${g.items.map(x => `<li><span>${x.n}<small>${x.note}</small></span><span class="price" data-p="${x.p}">${fmt(x.p)}</span></li>`).join('')}</ul>
          <a class="cta" href="index.html#contact">Order now</a></article>`; }).join('')}</div>
      ${others(key)}<p class="note">Prices are starting prices. The final price depends on your requirements.</p>`;
  }
  app.innerHTML = header + '<main>' + body + '</main>';

  const btn = document.getElementById('cur');
  const paint = () => { btn.innerHTML = cur === 'LKR' ? 'Rs.<br>LKR' : '$<br>USD';
    document.querySelectorAll('.price').forEach(e => e.textContent = fmt(+e.dataset.p)); };
  btn.onclick = () => { cur = cur === 'LKR' ? 'USD' : 'LKR'; localStorage.setItem('currency', cur); paint(); };
  paint();

  document.querySelectorAll('.view').forEach(b => b.onclick = () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', !open);
    document.getElementById(b.getAttribute('aria-controls')).hidden = open;
    b.firstChild.textContent = open ? 'View prices ' : 'Hide prices ';
  });
})();
