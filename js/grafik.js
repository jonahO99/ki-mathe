/* Kleine Grafikbibliothek: Jede Einheit beschreibt nur Zustand, Regler und Zeichnung.
   spec = { h, gleich:1 (gleicher Maßstab auf beiden Achsen), x:[von,bis], y:[von,bis], s:{Zustand}, ctl:[[name,Text,min,max,schritt]], knopf:[[Text, fn(s)]], lauf:[Text, fn(s) -> weiter?],
            zieh:[[s=>[x,y], (s,x,y)=>{}]], zeig(g,s), aus(s) -> HTML, ziel:[Text, s=>wahr], tipp(s,x,y) }
   Ohne x und y zählen Koordinaten in Pixeln, y nach unten. */
const zahl = (v, n = 2) => (Object.is(Math.round(v * 10 ** n) / 10 ** n, -0) ? 0 : v).toFixed(n).replace('.', ',').replace('-', '−');
const FARBE = { acc: 'var(--acc)', apr: 'var(--apr)', apr2: 'var(--apr2)', ink: 'var(--ink)', mut: 'var(--mut)', line: 'var(--line)', t1: 'var(--t1)', t2: 'var(--t2)', t3: 'var(--t3)', t4: 'var(--t4)', w: '#fff', gut: 'var(--gut)', no: 'none' };
function Grafik(el, spec, mini) {
  const s = typeof spec.s === 'function' ? spec.s() : JSON.parse(JSON.stringify(spec.s || {}));
  const H = mini ? Math.min(spec.h || 320, 250) : spec.h || 320, id = 'g' + Math.random().toString(36).slice(2, 8);
  const ctl = (spec.ctl || []).slice(0, mini ? 1 : 9);
  el.innerHTML = `<div class="figur"><svg height="${H}" role="img" aria-label="${spec.alt || 'Grafik zur Einheit'}"></svg>
    ${ctl.length ? `<div class="regler">${ctl.map(([k, l, a, b, st]) => `<label>${l} <b data-w="${k}"></b><input type="range" data-k="${k}" min="${a}" max="${b}" step="${st}"></label>`).join('')}</div>` : ''}
    ${!mini && (spec.knopf || spec.lauf) ? `<div class="reihe">${spec.lauf ? `<button class="k go" data-lauf>${spec.lauf[0]}</button>` : ''}${(spec.knopf || []).map((b, i) => `<button class="k f${i % 4 + 1}" data-b="${i}">${b[0]}</button>`).join('')}</div>` : ''}
    ${spec.aus && !mini ? '<div class="aus"></div>' : ''}${spec.ziel && !mini ? '<p class="ziel" role="status"></p>' : ''}</div>`;
  const svg = el.querySelector('svg'), aus = el.querySelector('.aus'), ziel = el.querySelector('.ziel'), lk = el.querySelector('[data-lauf]');
  let g, laeuft = false, geschafft = false;
  const p = spec.rand || [34, 16, 34, 34]; // links, oben, rechts, unten
  const bau = () => {
    const W = svg.clientWidth || 640, px = !spec.x; let [xa, xb] = spec.x || [0, W], [ya, yb] = spec.y || [H, 0];
    if (spec.gleich) { const w = W - p[0] - p[2], h = H - p[1] - p[3], q = Math.min(w / (xb - xa), h / (yb - ya)), u = (w / q - xb + xa) / 2, v = (h / q - yb + ya) / 2; xa -= u; xb += u; ya -= v; yb += v; }
    const X = px ? x => x : x => p[0] + (x - xa) / (xb - xa) * (W - p[0] - p[2]);
    const Y = px ? y => y : y => H - p[3] - (y - ya) / (yb - ya) * (H - p[1] - p[3]);
    let o = '';
    const st = (a = {}) => `stroke="${FARBE[a.c] || a.c || FARBE.ink}" stroke-width="${a.w || 2}"${a.d ? ` stroke-dasharray="${a.d === true || a.d === 1 ? '4 5' : a.d}"` : ''}${a.o != null ? ` opacity="${a.o}"` : ''} stroke-linecap="round"`;
    g = {
      W, H, X, Y, mini, xa, xb, ya, yb,
      roh: t => { o += t; },
      linie: (x1, y1, x2, y2, a) => { o += `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" ${st(a)}/>`; },
      pfeil: (x1, y1, x2, y2, a = {}) => {
        const ax = X(x1), ay = Y(y1), bx = X(x2), by = Y(y2), l = Math.hypot(bx - ax, by - ay); if (l < 2) return;
        const w = Math.atan2(by - ay, bx - ax), k = Math.min(13, l * .6), f = FARBE[a.c] || a.c || FARBE.ink;
        o += `<line x1="${ax}" y1="${ay}" x2="${bx - Math.cos(w) * k * .7}" y2="${by - Math.sin(w) * k * .7}" ${st({ w: 3, ...a })}/><polygon points="${bx},${by} ${bx - k * Math.cos(w - .42)},${by - k * Math.sin(w - .42)} ${bx - k * Math.cos(w + .42)},${by - k * Math.sin(w + .42)}" fill="${f}"${a.o != null ? ` opacity="${a.o}"` : ''}/>`;
      },
      kurve: (f, a = {}) => { let d = '', auf = false; const [v, b] = a.von || [xa, xb]; for (let i = 0; i <= 160; i++) { const x = v + (b - v) * i / 160, y = f(x); if (!isFinite(y) || y > yb + (yb - ya) || y < ya - (yb - ya)) { auf = false; continue; } d += (auf ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); auf = true; } o += `<path d="${d}" fill="none" clip-path="url(#${id})" ${st({ w: 3.5, c: 'acc', ...a })}/>`; },
      weg: (P, a = {}) => { if (P.length) o += `<path d="${P.map((q, i) => (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('')}${a.zu ? 'Z' : ''}" fill="${FARBE[a.f] || a.f || 'none'}" stroke-linejoin="round" ${st({ w: 2.5, ...a })}/>`; },
      pt: (x, y, a = {}) => { o += `<circle cx="${X(x)}" cy="${Y(y)}" r="${a.r || 7}" fill="${FARBE[a.c] || a.c || FARBE.ink}" stroke="${FARBE[a.s] || 'var(--ink)'}" stroke-width="${a.s === 'no' ? 0 : 1.5}"${a.o != null ? ` opacity="${a.o}"` : ''}/>`; },
      text: (x, y, t, a = {}) => { o += `<text x="${X(x) + (a.dx || 0)}" y="${Y(y) + (a.dy || 0)}" text-anchor="${a.a || 'start'}" style="fill:${FARBE[a.c] || a.c || FARBE.ink};${a.fs ? `font-size:${a.fs}px;` : ''}${a.b ? 'font-weight:600;' : ''}${a.se ? 'font-family:var(--h);' : ''}">${t}</text>`; },
      kasten: (x, y, w, h, a = {}) => { const x1 = X(x), y1 = Y(y), x2 = X(x + w), y2 = Y(y + h); o += `<rect x="${Math.min(x1, x2)}" y="${Math.min(y1, y2)}" width="${Math.max(0, Math.abs(x2 - x1))}" height="${Math.max(0, Math.abs(y2 - y1))}" rx="${a.rx || 0}" fill="${FARBE[a.f] || a.f || FARBE.acc}"${a.c ? ' ' + st(a) : a.o != null ? ` opacity="${a.o}"` : ''}/>`; },
      achsen: (xt, yt) => { const y0 = Math.max(ya, Math.min(yb, 0)), x0 = Math.max(xa, Math.min(xb, 0)); o += `<line x1="${X(xa)}" x2="${X(xb)}" y1="${Y(y0)}" y2="${Y(y0)}" ${st({ c: 'mut', w: 1 })}/><line x1="${X(x0)}" x2="${X(x0)}" y1="${Y(ya)}" y2="${Y(yb)}" ${st({ c: 'mut', w: 1 })}/>`; if (xt) o += `<text x="${X(xb)}" y="${Y(y0) + 22}" text-anchor="end" style="fill:var(--mut)">${xt}</text>`; if (yt) o += `<text x="${X(x0) + 8}" y="${Y(yb) + 4}" style="fill:var(--mut)">${yt}</text>`; },
      skala: (xs, ys = []) => { const y0 = Math.max(ya, Math.min(yb, 0)), x0 = Math.max(xa, Math.min(xb, 0)); for (const x of xs) o += `<text x="${X(x)}" y="${Y(y0) + 20}" text-anchor="middle" style="fill:var(--mut);font-size:14px">${String(x).replace('.', ',').replace('-', '−')}</text>`; for (const y of ys) o += `<text x="${X(x0) - 7}" y="${Y(y) + 5}" text-anchor="end" style="fill:var(--mut);font-size:14px">${String(y).replace('.', ',').replace('-', '−')}</text>`; },
      gitter: (dx = 1, dy = 1) => { for (let x = Math.ceil(xa / dx) * dx; x <= xb + 1e-9; x += dx) o += `<line x1="${X(x)}" x2="${X(x)}" y1="${Y(ya)}" y2="${Y(yb)}" ${st({ c: 'line', w: 1 })}/>`; for (let y = Math.ceil(ya / dy) * dy; y <= yb + 1e-9; y += dy) o += `<line x1="${X(xa)}" x2="${X(xb)}" y1="${Y(y)}" y2="${Y(y)}" ${st({ c: 'line', w: 1 })}/>`; },
      /* Balkenliste in Pixeln: [[Name, Wert 0..1, Text, Farbe]] */
      balken: (L, a = {}) => { const oben = a.y || 8, h = a.h || Math.min(38, (H - oben) / L.length), n = a.n || 92, r = a.r || 60, x0 = a.x || 0, B = (a.b || W - x0) - n - r; L.forEach(([t, v, w, c], i) => { const y = oben + i * h; o += `<text x="${x0}" y="${y + h / 2 + 5}">${t}</text><rect x="${x0 + n}" y="${y + h * .18}" height="${h * .64}" width="${Math.max(1.5, v * B)}" fill="${FARBE[c] || (i ? 'var(--apr2)' : 'var(--acc)')}"/><text x="${x0 + n + B + r}" y="${y + h / 2 + 5}" text-anchor="end">${w}</text>`; }); },
      /* Zahlentafel in Pixeln */
      tafel: (M, x, y, a = {}) => { const b = a.b || 52, h = a.h || 38, max = a.max || Math.max(1e-9, ...M.flat().map(Math.abs)); M.forEach((z, i) => z.forEach((v, j) => { const st2 = Math.min(1, Math.abs(v) / max); o += `<rect x="${x + j * b}" y="${y + i * h}" width="${b - 3}" height="${h - 3}" rx="5" fill="${a.fest ? FARBE[a.fest] : v >= 0 ? `rgba(176,35,79,${(.06 + .74 * st2).toFixed(3)})` : `rgba(110,80,160,${(.06 + .7 * st2).toFixed(3)})`}"${a.an && a.an(i, j) ? ' stroke="var(--ink)" stroke-width="2.5"' : ''}/>${a.leer ? '' : `<text x="${x + j * b + b / 2 - 1.5}" y="${y + i * h + h / 2 + 4}" text-anchor="middle" style="fill:${!a.fest && st2 > .55 ? '#fff' : 'var(--ink)'};font-size:${a.fs || 15}px">${a.t ? a.t(v, i, j) : zahl(v, a.n ?? 1)}</text>`}`; }));
        (a.zeilen || []).forEach((t, i) => { o += `<text x="${x - 9}" y="${y + i * h + h / 2 + 4}" text-anchor="end">${t}</text>`; });
        (a.spalten || []).forEach((t, j) => { o += `<text x="${x + j * b + b / 2 - 1.5}" y="${y - 9}" text-anchor="middle">${t}</text>`; }); }
    };
    spec.zeig(g, s);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<defs><clipPath id="${id}"><rect x="${px ? 0 : p[0]}" y="${px ? 0 : p[1] - 4}" width="${px ? W : W - p[0] - p[2]}" height="${px ? H : H - p[1] - p[3] + 8}"/></clipPath></defs>${o}` + (spec.zieh || []).map(([lies], i) => { const q = lies(s); return q ? `<circle class="zieh" data-z="${i}" cx="${X(q[0])}" cy="${Y(q[1])}" r="26" fill="transparent"/>` : ''; }).join('');
  };
  const neu = () => {
    bau();
    for (const c of ctl) { const w = el.querySelector(`[data-w="${c[0]}"]`), i = el.querySelector(`[data-k="${c[0]}"]`); w.textContent = c[5] ? c[5](s[c[0]]) : zahl(s[c[0]], c[4] >= 1 ? 0 : c[4] >= .1 ? 1 : 2); if (document.activeElement !== i || laeuft) i.value = s[c[0]]; }
    if (aus) aus.innerHTML = nummern(spec.aus(s));
    if (ziel) { if (!geschafft && spec.ziel[1](s)) geschafft = true; ziel.classList.toggle('da', geschafft); const t = geschafft ? spec.ziel[2] || 'Geschafft.' : spec.ziel[0]; if (ziel.dataset.t !== t) { ziel.dataset.t = t; ziel.innerHTML = typeof T === 'function' ? T(t).replace(/^<p>|<\/p>$/g, '') : t; } }
    if (lk) lk.textContent = laeuft ? 'Anhalten' : spec.lauf[0];
  };
  const schleife = () => { if (!laeuft || !el.isConnected) { laeuft = false; return; } if (spec.lauf[1](s) === false) laeuft = false; neu(); if (laeuft) requestAnimationFrame(schleife); };
  el.oninput = e => { const k = e.target.dataset.k; if (!k) return; laeuft = false; s[k] = +e.target.value; if (spec.nach) spec.nach(s, k); neu(); };
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('lauf' in b.dataset) { laeuft = !laeuft; neu(); if (laeuft) requestAnimationFrame(schleife); } else if (b.dataset.b) { laeuft = false; spec.knopf[+b.dataset.b][1](s); neu(); } };
  let zug = null;
  const ort = e => { const r = svg.getBoundingClientRect(), ux = e.clientX - r.left, uy = e.clientY - r.top; return spec.x ? [g.xa + (ux - p[0]) / (g.W - p[0] - p[2]) * (g.xb - g.xa), g.ya + (g.H - p[3] - uy) / (g.H - p[1] - p[3]) * (g.yb - g.ya)] : [ux, uy]; };
  svg.onpointerdown = e => { const z = e.target.dataset && e.target.dataset.z; if (z != null) { zug = +z; laeuft = false; svg.setPointerCapture(e.pointerId); e.preventDefault(); } else if (spec.tipp) { spec.tipp(s, ...ort(e)); neu(); } };
  svg.onpointermove = e => { if (zug == null) return; const [x, y] = ort(e); spec.zieh[zug][1](s, Math.max(g.xa, Math.min(g.xb, x)), spec.y ? Math.max(g.ya, Math.min(g.yb, y)) : y); neu(); };
  svg.onpointerup = svg.onpointercancel = () => { zug = null; };
  neu();
  const ro = new ResizeObserver(() => { if (!el.isConnected) ro.disconnect(); else if (g && Math.abs(svg.clientWidth - g.W) > 1) neu(); }); ro.observe(svg);
  return { s, neu };
}
/* Reproduzierbarer Zufall */
const Zufall = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
