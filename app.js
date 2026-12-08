// ── EDIT ME ──
const EMAIL = 'kristjan.sarapuu@hotmail.com';
// ─────────────
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

// Clocks
const t0 = Date.now(), p2 = n => String(n).padStart(2, '0');
setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $('met').textContent = `MET ${p2(Math.floor(s / 3600))}:${p2(Math.floor(s / 60) % 60)}:${p2(s % 60)}`; }, 1000);
const tick = () => $('clock').textContent = new Date().toLocaleTimeString('en-GB', {timeZone: 'Europe/Tallinn', hour: '2-digit', minute: '2-digit'});
tick(); setInterval(tick, 20000);
$('date').textContent = new Date().toISOString().slice(0, 10);
$('mail').href = 'mailto:' + EMAIL; $('mail-t').textContent = EMAIL;

$('form').addEventListener('submit', e => {
  e.preventDefault();
  const b = `${$('f-m').value}\n\n— ${$('f-n').value}${$('f-e').value ? ' (' + $('f-e').value + ')' : ''}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Transmission from your portfolio')}&body=${encodeURIComponent(b)}`;
});

// Skills
const SK = {
  'Mechanical & CAD': [['SolidWorks','Solid · CSWA certified',8],['Onshape','Solid · daily driver',8],['Fusion','Solid',8],['GD&T / DFM','Hands-on',5],['FEA / structural analysis','Starting · classes soon',3]],
  'Hands-on build': [['3D printing','Daily',7],['Soldering','Daily',null],['Metals & composites','Worked with',null],['Construction','Summer jobs',null]],
  'Aerospace': [['Avionics integration','Basics',4],['Aerodynamics / CFD','Starting · classes soon',2],['Propulsion systems','Starting',2]],
  'Electrical & Embedded': [['Power electronics / high voltage','Solid · Tesla coil',8],['Embedded C / firmware','Working · ESP32',6],['PCB design (KiCad)','Basics',4]],
  'Software & Simulation': [['Python','Working',6],['MATLAB / Simulink','Working',6],['Machine learning','Learning · AI-assisted',5],['ANSYS / Fluent','Starting',2],['Cybersecurity','CTF Tech course cert',null]]
};
$('sg').innerHTML = Object.entries(SK).map(([g, it], k) => `<div class="p sg fi"><h3>${esc(g)}<span>SYS-0${k+1}</span></h3>${it.map(([n, l, v]) =>
  `<div class="sk"><div><span>${esc(n)}</span><small>${esc(l)}</small></div>${v == null ? '' : `<div class="rule">${Array.from({length:10}, (_, i) => `<i class="${i < v ? 'on' : ''}" style="--n:${i}"></i>`).join('')}</div>`}</div>`).join('')}</div>`).join('');

// Projects
const COL = ['var(--org)', 'var(--pur)', 'var(--mag)', 'var(--warm)'];
const SV = a => `<svg viewBox="0 0 200 120" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${a}</svg>`;
const SIL = {
  kart: SV('<path d="M20 70H180V80H20Z"/><path d="M20 70L36 58H72"/><path d="M110 70V42H128L142 70"/><path d="M72 58L88 36"/><ellipse cx="91" cy="32" rx="13" ry="4" transform="rotate(-25 91 32)"/><circle cx="42" cy="86" r="16"/><circle cx="42" cy="86" r="6"/><circle cx="152" cy="84" r="23"/><circle cx="152" cy="84" r="8"/>'),
  tesla: SV('<rect x="40" y="98" width="120" height="14"/><ellipse cx="100" cy="94" rx="42" ry="6"/><rect x="90" y="30" width="20" height="62"/><path d="M90 42h20M90 54h20M90 66h20M90 78h20"/><ellipse cx="100" cy="22" rx="27" ry="8"/><path d="M127 22l12-9-6 11 15-7-9 11"/><path d="M73 20l-12-8 6 10-14-6 8 10"/>'),
  cube: SV('<path d="M30 108H170"/><path d="M100 108L56 64L100 20L144 64Z"/><circle cx="100" cy="64" r="23"/><path d="M77 64H123M100 41V87"/><circle cx="100" cy="64" r="4"/><path d="M158 20V108M153 28L158 20L163 28"/>'),
  driver: SV('<path d="M100 50Q104 40 126 38L162 34V86L126 82Q104 80 100 70Z"/><rect x="162" y="30" width="22" height="60" rx="8"/><path d="M100 54H72V66H100"/><path d="M72 58H22V62H72"/><circle cx="17" cy="60" r="2.5"/>'),
  drone: SV('<path d="M6 62Q100 48 194 62"/><path d="M6 62Q100 70 194 62"/><rect x="88" y="64" width="24" height="16" rx="6"/><path d="M112 72H172"/><path d="M172 72V46L186 72"/><path d="M162 72H192"/><path d="M88 70H72"/><ellipse cx="68" cy="70" rx="2.5" ry="13"/>'),
  stock: SV('<path d="M20 108H190"/><path d="M36 70V102M62 60V96M88 66V94M114 44V84M140 36V72M166 22V64"/><rect x="30" y="78" width="12" height="16"/><rect x="56" y="68" width="12" height="18"/><rect x="82" y="72" width="12" height="14"/><rect x="108" y="52" width="12" height="24"/><rect x="134" y="44" width="12" height="20"/><rect x="160" y="30" width="12" height="26"/><path d="M26 92L68 78L112 56L146 42L184 16"/>')
};
const HL = {
  kart: ['32 parts', 'Fully constrained SolidWorks assembly · 102.7 kg · team of three'],
  tesla: ['4 cm sparks', 'From a 220 V wall outlet · high-school build with a friend · €282'],
  cube: ['1 wheel', 'One flywheel balances it on one side · ~€82'],
  driver: ['Winner', 'PLM Innovators Design Contest 2026 · overall · built in 48 hours'],
  drone: ['~81 parts', 'Reverse-engineered EOS UAV in SolidWorks · team of 17 · I modelled the centre wing + airfoil'],
  stock: ['+107.8%', 'Simulated 29-day backtest · 85 trades · 51.8% win rate · −22.9% max drawdown']
};
const TH = {cube: 'img/cube-a.webp', tesla: 'img/tesla-a.webp', kart: 'img/gokart-a.webp', stock: 'img/stock-chart.webp', drone: 'img/drone-a.webp', driver: 'img/driver-a.webp'}, GAL = {cube: ['img/cube-b.webp', 'img/cube-c.webp', 'img/cube-a.webp'], tesla: ['img/tesla-b.webp', 'img/tesla-c.webp', 'img/tesla-d.webp'], kart: ['img/gokart-b.webp', 'img/gokart-c.webp', 'img/gokart-a.webp'], stock: ['img/stock-kpis.webp', 'img/stock-chart.webp'], drone: ['img/drone-front.webp', 'img/drone-tail.webp', 'img/drone-prop.webp', 'img/drone-wing.webp'], driver: ['img/driver-main.webp', 'img/driver-exploded.webp', 'img/driver-parts.webp', 'img/driver-probe.webp']};
const kind = p => { const i = (p.id || '').toLowerCase(); return /screw|repair/.test(i) ? 'driver' : /drone/.test(i) ? 'drone' : /kart/.test(i) ? 'kart' : /tesla|coil/.test(i) ? 'tesla' : /cube|balanc/.test(i) ? 'cube' : 'stock'; };
const NOTES = {'fia-compliant-hobby-kart': '32 parts, every one constrained', 'spark-gap-tesla-coil': 'first prototype failed. rebuilt it.', 'self-balancing-reaction-wheel-cube': 'balances on one side. that\'s the hero →', 'eos-surveillance-drone': 'my part: the centre wing and airfoil', 'repair-first-screwdriver': 'two stressful days. diamonds, pressure. it won.'};
async function loadProjects() {
  try {
    const names = await (await fetch('projects/index.json')).json();
    const ps = await Promise.all(names.map(async n => { const r = await fetch('projects/' + n); if (!r.ok) throw 0; return r.json(); }));
    window.PS = ps; $('grid').innerHTML = '';
    ps.forEach((p, i) => {
      const k = kind(p), h = HL[k], c = document.createElement('div'); c.style.setProperty('--c', COL[i % 4]);
      c.className = 'p card fi' + (TH[k] ? ' has-th' : '');
      c.innerHTML = `<span class="tape"></span>${TH[k] ? `<img class="th${k === 'stock' ? ' wide' : ''}" src="${TH[k]}" alt="" loading="lazy">` : ''}<div class="sil">${SIL[k]}</div><div class="top m"><span>Mission ${p2(i + 1)}</span><b>● Complete</b></div>
        <div class="big">${esc(h[0])}</div><div class="bigl">${esc(h[1])}</div>
        <h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>${NOTES[p.id] ? `<div class="hand">${esc(NOTES[p.id])}</div>` : ''}
        <div class="ft"><div class="pills">${(p.pills || []).slice(0, 3).map(t => `<span class="pill">${esc(t)}</span>`).join('')}</div><span class="open">Mission report →</span></div>`;
      c.addEventListener('click', () => openModal(p, i));
      $('grid').appendChild(c); io.observe(c);
    });
    const bay = document.createElement('div'); bay.className = 'bay';
    bay.innerHTML = ps.map((p, i) => `<div class="p" style="--c:${COL[i % 4]}" data-i="${i}">${SIL[kind(p)]}<span class="m">Payload ${p2(i + 1)} · ${esc(p.title.split(/[:—–]| from /)[0].slice(0, 34))}</span></div>`).join('');
    bay.querySelectorAll('[data-i]').forEach(el => el.onclick = () => openModal(ps[el.dataset.i], +el.dataset.i));
    $('grid').before(bay);
  } catch (e) { $('err').style.display = 'block'; }
}
const mb = $('mb'); let galItems = [], rigTok = 0, rigStop = null;
function unmountRig() { rigTok++; if (rigStop) { rigStop(); rigStop = null; } const el = $('m-rig'); el.innerHTML = ''; el.style.display = 'none'; }
async function mountRig(p) {
  unmountRig(); if (!p.sim) return; const t = rigTok, el = $('m-rig');
  try {
    if (!window.SIMS) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'sims/sims.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    if (t !== rigTok || !window.SIMS[p.sim]) return;
    el.style.display = 'block'; rigStop = window.SIMS[p.sim](el);
  } catch (e) { el.style.display = 'none'; }
}
function openModal(p, i = 0) {
  $('m-gal').className = 'mgal' + (kind(p) === 'stock' ? ' stack' : ''); $('m-gal').innerHTML = (GAL[kind(p)] || []).map((u, j) => `<img src="${u}" alt="${esc(p.title)} photo ${j + 1}" loading="lazy" data-g="${j}" tabindex="0" role="button" style="cursor:zoom-in">`).join('');
  galItems = (GAL[kind(p)] || []).map((u, j) => ({img: u, tag: 'Project', title: p.title, cap: 'Photo ' + (j + 1)})); $('m-sil').innerHTML = SIL[kind(p)]; $('m-sil').style.color = COL[i % 4];
  $('m-tag').textContent = p.tag; $('m-title').textContent = p.title; $('m-det').textContent = p.details;
  $('m-specs').style.display = (p.specs || []).length ? '' : 'none';
  $('m-specs').innerHTML = (p.specs || []).map(s => `<div><span>${esc(s.key)}</span><span>${esc(s.value)}</span></div>`).join('');
  $('m-pills').innerHTML = (p.pills || []).map(t => `<span class="pill">${esc(t)}</span>`).join('');
  $('m-links').innerHTML = (p.links || []).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('');
  mb.classList.add('open'); document.body.style.overflow = 'hidden'; mb.scrollTop = 0; mountRig(p);
}
const closeModal = () => { mb.classList.remove('open'); document.body.style.overflow = ''; unmountRig(); };
$('m-x').onclick = closeModal; mb.addEventListener('click', e => { if (e.target === mb) closeModal(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('lb').classList.contains('open')) closeModal(); });
// Adventures gallery. To add one: drop a photo in img/ and add a line here.
// Entries without "img" stay hidden (set SHOW_SLOTS = true to preview them as "Photo incoming").
const SHOW_SLOTS = false;
const ADV = [
  {img: 'img/kart-a.webp', star: 1, tag: 'Karting · 2026', title: 'Student karting cup', cap: 'Üliõpilaste karikavõistlused kardispordis 2026. Flat out down the straight, with the background blurred by the pan.'},
  {img: 'img/kart-b.webp', tag: 'Karting · 2026', title: 'Leaning into the corner', cap: 'Same championship, a different lap: a kart on the limit, with the red-and-white kerbs just inside.'},
  {img: 'img/kart-c.webp', tag: 'Karting · 2026', title: 'Out of the apex', cap: 'Clean line through the bend, the pit lane and grandstand in the background.'},
  {img: 'img/glider-cockpit-pilot.webp', star: 1, pos: '50% 30%', tag: 'Gliding', title: 'First glider flight', cap: 'One flight with an instructor, and I wanted a pilot\'s licence.'},
  {img: 'img/glider-hands-ears.webp', pos: '50% 30%', tag: 'Gliding', title: 'Ready on the grass', cap: 'Strapped in under a heavy sky, before the flight.'},
  {img: 'img/glider-nose.webp', pos: '50% 45%', tag: 'Gliding', title: 'Nose-on', cap: 'The glider canopy and red nose, straight on from the airfield.'},
  {img: 'img/glider-crew.webp', tag: 'Gliding', title: 'Airfield crew', cap: 'The group at the airfield, lined up under the wing and propeller.'},
  {img: 'img/tug-plane.webp', tag: 'Gliding', title: 'On the airfield', cap: 'The propeller aircraft parked on the grass strip.'},
  {img: 'img/tug-cabin.webp', pos: '50% 55%', tag: 'Gliding', title: 'Inside the cabin', cap: 'Headset on, ready to go.'},
  {img: 'img/tug-panel.webp', tag: 'Gliding', title: 'Instrument panel', cap: 'Round gauges, radio and the control column up close.'},
  {img: 'img/kart-student-2025.webp', tag: 'Karting · 2025', title: 'Student cup 2025', cap: 'Üliõpilaste karikavõistlused kardispordis 2025: trackside before a run.'},
  {img: 'img/kart-lange-podium.webp', tag: 'Karting · 2025', title: 'Lange podium', cap: 'Vuntsid rajal 2025 at Lange Kardihall, the whole field with medals after the race.'},
  {img: 'img/kart-wrc-2026.webp', pos: '50% 30%', tag: 'Karting · 2026', title: 'WRC go-kart challenge', cap: 'Lange Kardihall, 2026: in the kart and ready on the grid.'},
  {img: 'img/kart-pro.webp', star: 1, pos: '50% 35%', tag: 'Karting', title: 'Pro kart', cap: 'Out on a proper pro kart, a big step up from rental karts.'},
  {img: 'img/kart-gear.webp', tag: 'Karting', title: 'Gearing up', cap: 'Gloves on the helmet, just before heading out.'},
  {tag: 'Sim racing', title: 'Assetto Corsa Competizione', cap: 'Ranked racing at home, on my own.'}
];
const advAll = ADV.filter(a => a.img || SHOW_SLOTS);
const top3 = advAll.filter(a => a.star), rest = advAll.filter(a => !a.star);
const cat = a => a.tag.split(' · ')[0];
const cats = ['All', ...new Set(rest.map(cat))];
let advF = 'All', isOpen = false, view = [], cur = 0;
const lb = $('lb');
const sizeView = () => view = [...top3, ...(isOpen ? rest.filter(a => advF === 'All' || cat(a) === advF) : [])];
$('advtop').innerHTML = top3.map((a, i) => `<figure class="fi" data-a="${i}" tabindex="0" role="button">
  <div class="ph"><img src="${esc(a.img)}" alt="${esc(a.title)}" loading="lazy"${a.pos ? ` style="object-position:${esc(a.pos)}"` : ''}></div>
  <figcaption><span class="m">${esc(a.tag)}</span><b>${esc(a.title)}</b><p>${esc(a.cap)}</p></figcaption></figure>`).join('');
function renderAdv() {
  const list = rest.filter(a => advF === 'All' || cat(a) === advF);
  $('advf').innerHTML = cats.map(c => `<button class="${c === advF ? 'on' : ''}" data-c="${esc(c)}">${esc(c)} · ${c === 'All' ? rest.length : rest.filter(a => cat(a) === c).length}</button>`).join('');
  $('adv').innerHTML = list.map((a, i) => `<figure data-a="${top3.length + i}" tabindex="0" role="button" aria-label="${esc(a.title)}">
    <img src="${esc(a.img)}" alt="${esc(a.title)}" loading="lazy"${a.pos ? ` style="object-position:${esc(a.pos)}"` : ''}>
    <figcaption>${esc(a.title)}</figcaption></figure>`).join('');
  sizeView();
}
function setOpen(v, scroll) {
  isOpen = v; $('advmore').hidden = !v; $('advtog').setAttribute('aria-expanded', v);
  $('advtog').textContent = v ? 'Show fewer ↑' : `Show all ${advAll.length} photos ↓`;
  if (v) renderAdv(); else sizeView();
  if (scroll) $('adventures').scrollIntoView();
}
function showLb(i) {
  cur = (i + view.length) % view.length; const a = view[cur];
  lb.querySelector('img').src = a.img; lb.querySelector('img').alt = a.title;
  lb.querySelector('div').innerHTML = `<span class="ct">${esc(a.tag)} · ${cur + 1}/${view.length}</span><b>${esc(a.title)}</b>${esc(a.cap)}`;
  lb.classList.add('open');
}
const closeLb = () => { lb.classList.remove('open'); sizeView(); };
const openGal = e => { const im = e.target.closest('img[data-g]'); if (!im) return; view = galItems; showLb(+im.dataset.g); };
$('m-gal').addEventListener('click', openGal);
$('m-gal').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGal(e); } });
$('advtog').onclick = () => setOpen(!isOpen, isOpen);
$('see-adv').addEventListener('click', () => setOpen(true, false));
$('advf').onclick = e => { const b = e.target.closest('button'); if (b) { advF = b.dataset.c; renderAdv(); } };
const pick = e => { const f = e.target.closest('figure'); if (f) showLb(+f.dataset.a); };
$('advtop').onclick = pick; $('adv').onclick = pick;
const key = e => { const f = e.target.closest('figure'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showLb(+f.dataset.a); } };
$('advtop').onkeydown = key; $('adv').onkeydown = key;
setOpen(false, false);
lb.querySelector('.pv').onclick = e => { e.stopPropagation(); showLb(cur - 1); };
lb.querySelector('.nx').onclick = e => { e.stopPropagation(); showLb(cur + 1); };
lb.querySelector('.cl').onclick = closeLb;
let tx = 0;
lb.addEventListener('touchstart', e => tx = e.touches[0].clientX, {passive: true});
lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) showLb(cur + (d < 0 ? 1 : -1)); });
lb.onclick = closeLb;
addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowRight') showLb(cur + 1); else if (e.key === 'ArrowLeft') showLb(cur - 1);
});
renderAdv();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }), {threshold: .12});
document.querySelectorAll('.fi').forEach(el => io.observe(el));
loadProjects();

// ── Deep-space backdrop: nebula, ringed gas giant, textured star (painted once per resize) ──
(() => {
  const cv = $('bg'), c = cv.getContext('2d');
  const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const hash = (x, y) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967295; };
  const sm = t => t * t * (3 - 2 * t);
  const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = sm(x - xi), yf = sm(y - yi);
    const a = hash(xi, yi), b = hash(xi + 1, yi), e = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * xf + (e - a) * yf + (a - b - e + d) * xf * yf; };
  const fbm = (x, y, o = 5) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * vn(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 5.3; a *= .5; } return s; };
  const wor = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y); let m = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const px = xi + i + hash(xi + i, yi + j), py = yi + j + hash(xi + i + 57, yi + j + 91);
      const d = (x - px) * (x - px) + (y - py) * (y - py); if (d < m) m = d; }
    return Math.sqrt(m); };
  const ramp = (stops, t) => { if (t <= stops[0][0]) return stops[0].slice(1);
    for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) {
      const a = stops[i - 1], b = stops[i], f = (t - a[0]) / (b[0] - a[0]);
      return [a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, a[3] + (b[3] - a[3]) * f]; }
    return stops[stops.length - 1].slice(1); };
  const mk = (w, h) => { const o = document.createElement('canvas'); o.width = w; o.height = h; return o; };

  function nebula(W, H) {
    const sc = 4, nw = Math.ceil(W / sc), nh = Math.ceil(H / sc), im = new ImageData(nw, nh), d = im.data, M = Math.max(W, H);
    const g = (u, v, cx, cy, sx, sy) => Math.exp(-(((u - cx) / sx) ** 2 + ((v - cy) / sy) ** 2));
    for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) {
      const u = x / nw, v = y / nh, px = x * sc / M * 3, py = y * sc / M * 3;
      const n1 = fbm(px * 1.1 + 3.1, py * 1.1 + 1.7, 5), n2 = fbm(px * 2.3 + 40, py * 2.3 + 9, 4), dust = fbm(px * 1.7 + 90, py * 1.7 + 30, 5);
      const wP = g(u, v, .88, .08, .42, .38), wI = g(u, v, .18, .28, .3, .28), wM = g(u, v, .62, .58, .3, .25), wO = g(u, v, .04, .96, .42, .34);
      const band = Math.exp(-(((v - (1.05 - u * .9)) / .13) ** 2));
      let cloud = Math.max(0, n1 * 1.5 - .32) * (.75 + .5 * n2);
      cloud *= 1 - .6 * ss(.5, .72, dust);
      const k = cloud * 1.7, bm = band * n2 * .5 * (1 - .5 * ss(.5, .72, dust));
      const i = (y * nw + x) * 4;
      d[i]     = 5 + k * (138 * .38 * wP + 80 * .2 * wI + 255 * .13 * wM + 255 * .3 * wO) + bm * 40;
      d[i + 1] = 3 + k * (70 * .38 * wP + 50 * .2 * wI + 40 * .13 * wM + 120 * .3 * wO) + bm * 34;
      d[i + 2] = 10 + k * (230 * .38 * wP + 200 * .2 * wI + 90 * .13 * wM + 40 * .3 * wO) + bm * 70;
      d[i + 3] = 255;
    }
    const o = mk(nw, nh); o.getContext('2d').putImageData(im, 0, 0);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(o, 0, 0, W, H);
  }

  function farStars(W, H) {
    const rnd = mulberry(1337), n = Math.floor(W * H / 1400);
    const cols = [[205, 215, 255], [255, 250, 245], [255, 214, 170], [255, 170, 120]];
    for (let i = 0; i < n; i++) {
      const x = rnd() * W, y = rnd() * H, band = Math.exp(-(((y / H - (1.05 - x / W * .9)) / .16) ** 2));
      if (rnd() > .4 + .6 * band) continue;
      const r = rnd(), col = r < .55 ? cols[0] : r < .82 ? cols[1] : r < .95 ? cols[2] : cols[3];
      const s = .3 + Math.pow(rnd(), 4) * .9, a = .25 + .6 * Math.pow(rnd(), 2);
      c.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${a})`; c.beginPath(); c.arc(x, y, s, 0, 6.283); c.fill();
    }
    for (let i = 0; i < 14; i++) {
      const x = rnd() * W, y = rnd() * H * .85, r = 9 + rnd() * 10, col = cols[Math.floor(rnd() * 3)];
            c.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},.9)`; c.beginPath(); c.arc(x, y, 1.1, 0, 6.283); c.fill();
      const g2 = c.createRadialGradient(x, y, 0, x, y, r); g2.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},.35)`); g2.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
      c.fillStyle = g2; c.fillRect(x - r, y - r, r * 2, r * 2);
      c.strokeStyle = `rgba(${col[0]},${col[1]},${col[2]},.25)`; c.lineWidth = .8; c.beginPath(); c.moveTo(x - r * 1.3, y); c.lineTo(x + r * 1.3, y); c.moveTo(x, y - r * 1.3); c.lineTo(x, y + r * 1.3); c.stroke();
    }
  }

  function star(W, H, dpr, sx, sy, R) {
    const rnd = mulberry(77);
    c.globalCompositeOperation = 'lighter';
    // warm light spilling across the scene
    let g = c.createRadialGradient(sx, sy, 0, sx, sy, Math.max(W, H) * .62);
    g.addColorStop(0, 'rgba(255,130,50,.26)'); g.addColorStop(.5, 'rgba(255,100,40,.09)'); g.addColorStop(1, 'rgba(255,100,40,0)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // long faint corona streamers
    for (let i = 0; i < 20; i++) {
      const a = (-95 + rnd() * 110) * Math.PI / 180, len = R * (2.4 + rnd() * 3.6), wd = .015 + rnd() * .04;
      c.save(); c.translate(sx, sy); c.rotate(a);
      const lg = c.createLinearGradient(R * .8, 0, len, 0); lg.addColorStop(0, 'rgba(255,170,80,.07)'); lg.addColorStop(1, 'rgba(255,120,40,0)');
      c.fillStyle = lg; c.beginPath(); c.moveTo(R * .8, -R * wd * 2.2); c.lineTo(len, 0); c.lineTo(R * .8, R * wd * 2.2); c.closePath(); c.fill(); c.restore();
    }
    g = c.createRadialGradient(sx, sy, R * .85, sx, sy, R * 3.4);
    g.addColorStop(0, 'rgba(255,150,55,.45)'); g.addColorStop(.22, 'rgba(255,115,35,.24)'); g.addColorStop(.6, 'rgba(255,80,20,.06)'); g.addColorStop(1, 'rgba(255,80,20,0)');
    c.fillStyle = g; c.fillRect(sx - R * 3.4, sy - R * 3.4, R * 6.8, R * 6.8);
    c.globalCompositeOperation = 'source-over';

    // textured photosphere
    const D = Math.ceil(2 * R * dpr), rp = R * dpr, im = new ImageData(D, D), d = im.data;
    const stops = [[0, 30, 6, 2], [.25, 140, 32, 8], [.5, 235, 80, 18], [.75, 255, 140, 40], [1, 255, 185, 80], [1.3, 255, 225, 160]];
    const lut = []; for (let i = 0; i < 256; i++) lut.push(ramp(stops, i / 255 * 1.3));
    const spots = [[.42, -.38, .11], [.25, -.62, .07], [.58, -.12, .06], [-.1, -.5, .05]];
    for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) {
      const dx = (x + .5 - D / 2) / rp, dy = (y + .5 - D / 2) / rp, r2 = dx * dx + dy * dy;
      if (r2 > 1.02) continue;
      const r = Math.sqrt(r2), mu = Math.sqrt(Math.max(0, 1 - r2)), I = 1 - .72 * (1 - mu), k = 1 / (mu + .35);
      const b1 = 1 - ss(.15, .75, wor(dx * k * 22, dy * k * 22)), b2 = 1 - ss(.15, .75, wor(dx * k * 52 + 11, dy * k * 52 + 4));
      const mott = fbm(dx * 3.2 + 7, dy * 3.2 + 2, 4);
      let t = I * (.72 + .55 * (.6 * b1 + .25 * b2 + .5 * (mott - .5) + .1));
      for (const s of spots) { const q = Math.hypot(dx - s[0], dy - s[1]) / s[2];
        if (q < .45) t *= .35; else if (q < 1) t *= .35 + .65 * ss(.45, 1, q) * .85 + .1; else if (q < 1.8) t *= 1 + .12 * (1 - ss(1, 1.8, q)); }
      const col = lut[Math.max(0, Math.min(255, Math.round(t / 1.3 * 255)))];
      const edge = ss(.94, 1, r) * .5, a = Math.min(1, Math.max(0, (1 - r) * rp * .7));
      const i = (y * D + x) * 4;
      d[i] = col[0] + 40 * edge; d[i + 1] = col[1] - 30 * edge; d[i + 2] = col[2] - 20 * edge; d[i + 3] = a * 255;
    }
    const o = mk(D, D); o.getContext('2d').putImageData(im, 0, 0); c.drawImage(o, sx - R, sy - R, 2 * R, 2 * R);
    // bloom over the limb
    c.globalCompositeOperation = 'lighter';
    g = c.createRadialGradient(sx, sy, R * .8, sx, sy, R * 1.5);
    g.addColorStop(0, 'rgba(255,120,40,0)'); g.addColorStop(.4, 'rgba(255,140,50,.4)'); g.addColorStop(1, 'rgba(255,100,30,0)');
    c.fillStyle = g; c.fillRect(sx - R * 1.5, sy - R * 1.5, R * 3, R * 3);
    c.globalCompositeOperation = 'source-over';
  }

  function ringLayers(R, cx, cy, Lx, Ly, dpr) {
    const Rout = 2.4 * R, S = Math.ceil(2 * Rout * dpr) + 4, half = S / 2, ang = -20 * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang), FL = .22;
    const N = 1536, r0 = 1.22, r1 = 2.4, lut = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) {
      const rr = r0 + (r1 - r0) * i / N; let a;
      if (rr < 1.5) a = .1 + .1 * ss(1.22, 1.5, rr); else if (rr < 1.96) a = .62 + .28 * vn(rr * 40, 3);
      else if (rr < 2.04) a = .04; else if (rr < 2.32) a = .45 + .2 * vn(rr * 50, 9); else a = .4 * (1 - ss(2.32, 2.4, rr));
      if (Math.abs(rr - 2.2) < .012) a *= .15;
      a *= ss(1.22, 1.27, rr) * (1 - ss(2.36, 2.4, rr)) * (.7 + .6 * vn(rr * 160, 7));
      const m = vn(rr * 18, 5), tone = rr < 1.96 ? 0 : .35;
      lut[i * 4] = Math.min(.82, a);
      lut[i * 4 + 1] = 236 + (176 - 236) * (m * .6 + tone); lut[i * 4 + 2] = 205 + (150 - 205) * (m * .6 + tone); lut[i * 4 + 3] = 190 + (215 - 190) * (m * .6 + tone);
    }
    const back = new ImageData(S, S), front = new ImageData(S, S), bd = back.data, fd = front.data, lim = FL * r1 * R + 2;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const px = (x - half) / dpr, py = (y - half) / dpr, lx = px * ca + py * sa, ly = -px * sa + py * ca;
      if (Math.abs(ly) > lim) continue;
      const rr = Math.sqrt(lx * lx + (ly / FL) * (ly / FL)) / R; if (rr < r0 || rr >= r1) continue;
      const li = Math.floor((rr - r0) / (r1 - r0) * N) * 4, a = lut[li]; if (a < .01) continue;
      const pd = (px * Lx + py * Ly) / R, warm = Math.max(.25, Math.min(1.15, .55 + .28 * pd));
      const t = -(px * Lx + py * Ly); let sh = 1;
      if (t > 0) { const perp = Math.abs(-px * Ly + py * Lx); sh = 1 - (1 - ss(.8 * R, 1.05 * R, perp)) * ss(0, .4 * R, t); }
      const f = .1 + .9 * sh, arr = ly > 0 ? fd : bd, i = (y * S + x) * 4;
      arr[i] = lut[li + 1] * warm * f * 1.05; arr[i + 1] = lut[li + 2] * warm * f; arr[i + 2] = lut[li + 3] * warm * f * (.8 + .2 * sh); arr[i + 3] = a * 255 * .85;
    }
    const mkL = im => { const o = mk(S, S); o.getContext('2d').putImageData(im, 0, 0); return o; };
    return {back: mkL(back), front: mkL(front), x: cx - S / dpr / 2, y: cy - S / dpr / 2, s: S / dpr};
  }

  function planet(W, H, dpr, sx, sy, R, cx, cy) {
    let Lx = sx - cx, Ly = sy - cy; const ll = Math.hypot(Lx, Ly); Lx /= ll; Ly /= ll;
    const L = [Lx * .85, Ly * .85, .5], ln = Math.hypot(...L); L[0] /= ln; L[1] /= ln; L[2] /= ln;
    // soft atmosphere glow
    c.globalCompositeOperation = 'lighter';
    let g = c.createRadialGradient(cx, cy, R * .98, cx, cy, R * 1.3);
    g.addColorStop(0, 'rgba(154,92,255,.26)'); g.addColorStop(1, 'rgba(154,92,255,0)'); c.fillStyle = g; c.fillRect(cx - R * 1.3, cy - R * 1.3, R * 2.6, R * 2.6);
    c.globalCompositeOperation = 'source-over';
    const ring = ringLayers(R, cx, cy, Lx, Ly, dpr);
    c.drawImage(ring.back, ring.x, ring.y, ring.s, ring.s);

    const D = Math.ceil(2 * R * dpr), rp = R * dpr, im = new ImageData(D, D), d = im.data, ang = -20 * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang);
    const stops = [[0, 34, 16, 74], [.25, 78, 44, 150], [.5, 138, 92, 196], [.75, 200, 136, 172], [1, 242, 208, 188]];
    const lut = []; for (let i = 0; i < 256; i++) lut.push(ramp(stops, i / 255));
    for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) {
      const nx = (x + .5 - D / 2) / rp, ny = (y + .5 - D / 2) / rp, r2 = nx * nx + ny * ny; if (r2 > 1.02) continue;
      const r = Math.sqrt(r2), nz = Math.sqrt(Math.max(0, 1 - r2));
      const lx = nx * ca + ny * sa, ly = -nx * sa + ny * ca, lon = Math.atan2(lx, nz), bc = ly + .22 * nz;
      const tb = fbm(lon * 2.2 + 5, bc * 14, 4), b = bc + (tb - .5) * .1 + .03 * Math.sin(lon * 3 + ly * 9);
      let v = (Math.sin(b * 21) * .5 + .5) * .55 + (Math.sin(b * 9.3 + 1) * .5 + .5) * .35 + .1 * fbm(lon * .8, ly * 60, 3) * 2;
      v = Math.max(0, Math.min(1, v * .9 + .05));
      let col = lut[Math.round(v * 255)].slice();
      const ex = (lx + .25) / .22, ey = (ly - .3) / .085, sd = ex * ex + ey * ey;
      if (sd < 1.6) { const w = 1 - ss(.7, 1.6, sd), sw = .5 + .5 * Math.sin(Math.atan2(ey, ex) * 2 + sd * 5 + tb * 6);
        col[0] += (225 - col[0]) * w * (.55 + .2 * sw); col[1] += (120 - col[1]) * w * .6; col[2] += (110 - col[2]) * w * .5; }
      const ndl = nx * L[0] + ny * L[1] + nz * L[2], lit = Math.pow(Math.max(0, Math.min(1, (ndl + .1) / 1.0)), .9), limb = Math.pow(1 - nz, 2.5);
      const cool = Math.pow(1 - nz, 3) * .35 * Math.max(0, -ndl + .2), haze = limb * lit * .35;
      let rr = col[0] * (.1 + lit * 1.25) + 80 * cool + 255 * haze, gg = col[1] * (.12 + lit * .95) + 110 * cool + 170 * haze, bb = col[2] * (.2 + lit * .7) + 255 * cool + 110 * haze;
      const dim = .85 * (1 - .35 * limb * (1 - lit)), a = Math.min(1, Math.max(0, (1 - r) * rp * .7)), i = (y * D + x) * 4;
      d[i] = rr * dim; d[i + 1] = gg * dim; d[i + 2] = bb * dim; d[i + 3] = a * 255;
    }
    const o = mk(D, D); o.getContext('2d').putImageData(im, 0, 0); c.drawImage(o, cx - R, cy - R, 2 * R, 2 * R);
    c.drawImage(ring.front, ring.x, ring.y, ring.s, ring.s);
  }

  let lastW = 0, lastH = 0, timer;
  const paint = () => {
    const W = innerWidth, H = innerHeight, dpr = Math.min(devicePixelRatio || 1, 1.5);
    if (W === lastW && Math.abs(H - lastH) < 150 && lastW) return;
    lastW = W; lastH = H;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.fillStyle = '#05030a'; c.fillRect(0, 0, W, H);
    nebula(W, H); farStars(W, H);
    const sR = Math.max(Math.min(W, H) * .13, 80), sx = W * .0, sy = H * 1.03;
    star(W, H, dpr, sx, sy, sR);
    const pR = Math.max(W * .14, Math.min(W, H) * .2);
    planet(W, H, dpr, sx, sy, pR, W * 1.0, H * .26 + pR);
  };
  paint();
  addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(paint, 180); });
})();

// dim backdrop after the hero so content stays readable
addEventListener('scroll', () => { document.getElementById('bg').style.opacity = 1 - Math.min(scrollY / innerHeight, 1) * .55; }, {passive: true});

// ── Twinkling starfield + drifting astrophage ──
(() => {
  const cv = $('sky'), c = cv.getContext('2d');
  let W, H, st = [], ap = [];
  const rs = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  rs(); addEventListener('resize', rs);
  const pal = [[205, 215, 255], [255, 250, 245], [255, 214, 170], [190, 200, 255], [255, 190, 140]];
  for (let i = 0; i < 300; i++) st.push({x: Math.random(), y: Math.random(), z: .2 + Math.random() * .8, p: Math.random() * 6, c: pal[Math.floor(Math.random() * pal.length)], b: i % 40 === 0});
  for (let i = 0; i < 18; i++) ap.push({x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .00004, vy: -.00002 - Math.random() * .00005, s: 1 + Math.random() * 2});
  const draw = t => {
    c.clearRect(0, 0, W, H);
    for (const s of st) {
      const y = ((s.y * H - scrollY * s.z * .12) % H + H) % H, x = s.x * W, a = .35 + .65 * (.5 + .5 * Math.sin(t / 900 * s.z + s.p));
      c.fillStyle = `rgba(${s.c[0]},${s.c[1]},${s.c[2]},${a * s.z})`;
      c.fillRect(x, y, s.z * 1.8, s.z * 1.8);
      if (s.b) {
        const r = 4 + s.z * 5, g = c.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${s.c[0]},${s.c[1]},${s.c[2]},${a * .5})`); g.addColorStop(1, `rgba(${s.c[0]},${s.c[1]},${s.c[2]},0)`);
        c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
        c.strokeStyle = `rgba(${s.c[0]},${s.c[1]},${s.c[2]},${a * .35})`; c.lineWidth = 1;
        c.beginPath(); c.moveTo(x - r * 1.4, y); c.lineTo(x + r * 1.4, y); c.moveTo(x, y - r * 1.4); c.lineTo(x, y + r * 1.4); c.stroke();
      }
    }
    c.globalCompositeOperation = 'lighter';
    for (const a of ap) {
      a.x = (a.x + a.vx * 16 + 1) % 1; a.y = (a.y + a.vy * 16 + 1) % 1;
      const g = c.createRadialGradient(a.x * W, a.y * H, 0, a.x * W, a.y * H, a.s * 5);
      g.addColorStop(0, 'rgba(255,100,70,.55)'); g.addColorStop(1, 'rgba(255,100,70,0)');
      c.fillStyle = g; c.fillRect(a.x * W - a.s * 5, a.y * H - a.s * 5, a.s * 10, a.s * 10);
    }
    c.globalCompositeOperation = 'source-over';
    if (!still) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
})();

// ── Attitude control: reaction-wheel cube (inverted pendulum + PD) ──
const att = {on: true, th: .12, kick(v) { this.w += v; }, w: 0, rpm: 0};
(() => {
  const cube = $('cube'), wheel = $('wheel'), svg = $('rig');
  let wa = 0, last = performance.now;
  last = performance.now();
  const A = 14, KP = 46, KD = 7.5, LIM = Math.PI / 4;
  svg.addEventListener('pointerdown', e => { const r = svg.getBoundingClientRect(); att.w += ((e.clientX - r.left) / r.width < .5 ? 1 : -1) * 1.6; });
  $('kill').onclick = () => {
    att.on = !att.on; $('kill').textContent = att.on ? 'Cut motor' : 'Restart motor';
    if (att.on) { att.th = .1; att.w = 0; att.rpm = 0; }
  };
  const f = now => {
    const dt = Math.min((now - last) / 1000, .033); last = now;
    for (let k = 0; k < 4; k++) {
      const h = dt / 4, u = att.on ? Math.max(-90, Math.min(90, KP * att.th + KD * att.w)) : 0;
      att.w += (A * Math.sin(att.th) - u) * h; att.th += att.w * h; att.rpm += u * h * 55; wa += att.rpm * h * 2;
      if (!att.on) att.rpm *= .995;
      if (Math.abs(att.th) >= LIM) { att.th = Math.sign(att.th) * LIM; att.w = 0; }
    }
    const d = att.th * 57.2958;
    att.lost = Math.abs(att.th) >= LIM - .001;
    cube.setAttribute('transform', `translate(200 340) rotate(${d})`); wheel.setAttribute('transform', `rotate(${wa})`);
    $('r-t').textContent = (d >= 0 ? '+' : '') + d.toFixed(1) + '°';
    $('r-w').textContent = Math.round(Math.abs(att.rpm) * 4) + ' rpm';
    $('r-s').textContent = att.lost ? 'LOST' : !att.on ? 'Drifting' : Math.abs(att.th) > .05 ? 'Correcting' : 'Hold';
    $('attbox').className = 'm' + (att.lost || !att.on ? ' bad' : '');
    $('go').disabled = !att.on || att.phase > 0;
    $('hint').textContent = !att.on ? 'No attitude control: no burns' : att.phase ? 'Burn in progress…' : 'Hohmann · 2 burns';
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
})();

// ── Orbital transfer: Earth ↔ Mars Hohmann, real numbers ──
(() => {
  const cv = $('orb'), c = cv.getContext('2d'), R = [1, 1.524], V0 = 29.78, K = .6;
  let W, S, x = 1, y = 0, vx = 0, vy = 1, cur = 0, tgt = 0, armed = false, sgn = 0, t = 0, dv = 0, flame = 0, trail = [], last = performance.now();
  att.phase = 0;
  const rs = () => { const d = devicePixelRatio || 1; W = cv.clientWidth; cv.width = cv.height = W * d; c.setTransform(d, 0, 0, d, 0, 0); S = W / 2 / 1.85; };
  rs(); addEventListener('resize', rs);
  const names = ['Parking orbit · Earth', 'Burn 1 · transfer', 'Coasting to apsis', 'Burn 2 · circularize'];
  const setPhase = s => $('phase').innerHTML = `<b>${s}</b>`;
  $('go').onclick = () => {
    if (att.phase || !att.on) return;
    const r = Math.hypot(x, y); tgt = 1 - cur;
    const f = Math.sqrt(2 * R[tgt] / (r + R[tgt]));
    dv += Math.abs(f - 1) * Math.hypot(vx, vy) * V0; vx *= f; vy *= f;
    flame = 1; att.kick((Math.random() < .5 ? -1 : 1) * 2.4); att.phase = 1; armed = false; setPhase(names[1]);
    setTimeout(() => att.phase === 1 && setPhase(names[2]), 900);
  };
  const frame = now => {
    const dt = Math.min((now - last) / 1000, .05) * K; last = now; t += dt;
    for (let k = 0; k < 10; k++) {
      const h = dt / 10; let r3 = Math.pow(x * x + y * y, 1.5);
      vx -= x / r3 * h / 2; vy -= y / r3 * h / 2; x += vx * h; y += vy * h;
      r3 = Math.pow(x * x + y * y, 1.5); vx -= x / r3 * h / 2; vy -= y / r3 * h / 2;
    }
    const r = Math.hypot(x, y), vr = (x * vx + y * vy) / r;
    if (att.phase === 1) { if (!armed && Math.abs(vr) > .04) { armed = true; sgn = Math.sign(vr); } else if (armed && Math.sign(vr) !== sgn) att.phase = 2; }
    if (att.phase === 2) {
      setPhase(att.on ? names[3] : 'Waiting for attitude…');
      if (att.on) {
        const sp = 1 / Math.sqrt(r), nx = -y / r * sp, ny = x / r * sp;
        dv += Math.hypot(nx - vx, ny - vy) * V0; vx = nx; vy = ny; flame = 1; att.kick((Math.random() < .5 ? -1 : 1) * 2.4);
        cur = tgt; att.phase = 0; setPhase(cur ? 'Mars orbit' : 'Earth orbit');
      }
    }
    flame = Math.max(0, flame - dt * 1.4);
    trail.push([x, y]); if (trail.length > 900) trail.shift();
    $('o-d').textContent = Math.round(t * 365.25 / (2 * Math.PI)); $('o-r').textContent = r.toFixed(2) + ' AU'; $('o-v').textContent = dv.toFixed(2) + ' km/s';
    $('go').textContent = cur ? 'Return → Earth' : 'Transfer → Mars';
    // draw
    const m = W / 2; c.clearRect(0, 0, W, W);
    const sun = c.createRadialGradient(m, m, 0, m, m, S * .5);
    sun.addColorStop(0, '#fff3d0'); sun.addColorStop(.18, '#ffc46b'); sun.addColorStop(.5, 'rgba(255,100,40,.35)'); sun.addColorStop(1, 'rgba(255,60,30,0)');
    c.fillStyle = sun; c.beginPath(); c.arc(m, m, S * .5, 0, 7); c.fill();
    c.setLineDash([4, 6]); c.lineWidth = 1;
    [['rgba(120,190,255,.45)', 0, 'EARTH 1.00 AU'], ['rgba(255,110,60,.5)', 1, 'MARS 1.52 AU']].forEach(([col, i, lb]) => {
      c.strokeStyle = col; c.beginPath(); c.arc(m, m, R[i] * S, 0, 7); c.stroke();
      c.fillStyle = col; c.font = '9px "Share Tech Mono",monospace'; c.fillText(lb, m + 6, m - R[i] * S - 5);
    });
    c.setLineDash([]);
    [[0, '#7fc4ff', t], [1, '#ff7a45', t / Math.pow(1.524, 1.5) + 2.3]].forEach(([i, col, a]) => {
      c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 10; c.beginPath(); c.arc(m + Math.cos(a) * R[i] * S, m + Math.sin(a) * R[i] * S, i ? 3.5 : 4.5, 0, 7); c.fill(); c.shadowBlur = 0;
    });
    c.globalCompositeOperation = 'lighter'; c.lineWidth = 2; c.lineCap = 'round';
    for (let i = 1; i < trail.length; i++) {
      const a = i / trail.length; c.strokeStyle = `rgba(${255},${Math.round(60 + 90 * a)},${Math.round(30 + 50 * (1 - a))},${a * .9})`;
      c.beginPath(); c.moveTo(m + trail[i - 1][0] * S, m + trail[i - 1][1] * S); c.lineTo(m + trail[i][0] * S, m + trail[i][1] * S); c.stroke();
    }
    c.globalCompositeOperation = 'source-over';
    const sx = m + x * S, sy = m + y * S;
    if (flame > 0) { const g = c.createRadialGradient(sx, sy, 0, sx, sy, 26 * flame + 6); g.addColorStop(0, 'rgba(255,230,160,.95)'); g.addColorStop(1, 'rgba(255,60,30,0)'); c.fillStyle = g; c.beginPath(); c.arc(sx, sy, 26 * flame + 6, 0, 7); c.fill(); }
    c.save(); c.translate(sx, sy); c.rotate(att.th * 4); c.fillStyle = '#12060a'; c.strokeStyle = '#ffc46b'; c.lineWidth = 2; c.shadowColor = '#ffc46b'; c.shadowBlur = 12;
    c.fillRect(-5, -5, 10, 10); c.strokeRect(-5, -5, 10, 10); c.restore();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();


// ── Hero cube: tilt + open report ──
(() => {
  const sp = $('spec'), rg = $('rig2');
  addEventListener('pointermove', e => { if (still) return; const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; rg.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`; });
  sp.onclick = () => { const i = (window.PS || []).findIndex(p => kind(p) === 'cube'); if (i >= 0) openModal(PS[i], i); };
})();
