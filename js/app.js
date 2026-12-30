/* Seiten: Start, Einheit, Prüfen (überspringen), Auffrischen, Formeln (Karte und Begriffe: eigene Dateien) */
(() => {
  const m = document.getElementById('m'), S = Speicher, D = S.d, N = EINHEITEN.length;
  const oeff = t => T(t).replace(/^<p>|<\/p>$/g, '');
  const da = id => !!(D.u[id] && D.u[id].fertig);
  const jetzt = () => { const letzte = D.zuletzt; const L = NACHID[letzte]; if (L && !da(letzte)) return L; return EINHEITEN.find(e => e.nr > (L ? L.nr : 0) && !da(e.id)) || EINHEITEN.find(e => !da(e.id)) || EINHEITEN[N - 1]; };
  const noten = (E, u) => E.a.filter(a => !a.k).map(a => u.a[a.id] && u.a[a.id].r).filter(x => x != null);
  const stand = E => { const u = S.einheit(E.id); if (E.v && u.v !== E.v) { u.v = E.v; if (!u.fertig) { u.s = 0; u.her = 0; } } return u; };
  const wacklig = id => { const u = D.u[id]; return !!(u && u.fertig && u.w); };
  const faellig = () => EINHEITEN.filter(e => da(e.id) && D.u[e.id].due <= S.tag()).sort((a, b) => wacklig(b.id) - wacklig(a.id) || (D.u[a.id].due < D.u[b.id].due ? -1 : 1));
  const abschluss = (id, auto) => { const u = S.einheit(id); if (u.fertig) return; u.fertig = S.tag(); const n = noten(NACHID[id], u); u.w = !auto && (n.includes(0) || n.filter(x => x < 2).length > n.length / 2) ? 1 : 0; u.iv = u.w ? 1 : 3; u.due = S.tag(u.iv); S.sichern(); };
  S.zeitHoerer(s => { document.getElementById('zeit').textContent = `Heute ${s >= 3600 ? Math.floor(s / 3600) + ' h ' : ''}${Math.floor(s / 60) % 60} min`; });

  /* ---------- Start ---------- */
  function start() {
    const E = jetzt(), geschafft = EINHEITEN.filter(e => da(e.id)).length, f = faellig(), wk = EINHEITEN.filter(e => wacklig(e.id) && !f.includes(e));
    m.innerHTML = `<section class="weg2"><h2>${geschafft ? `${geschafft} von ${N} Schritten geschafft` : `${N} Schritte, bis du verstehst, wie KI rechnet`}</h2><svg height="290" role="img" aria-label="Lernweg als fallende Kurve, ${geschafft} von ${N} Einheiten geschafft"></svg></section>
    <section class="jetzt"><div><p class="mut" style="margin:0 0 6px">Einheit ${E.nr}</p><h1>${oeff(E.t)}</h1><p>${oeff(E.l)}</p><a class="k go" href="#e${E.id}">${D.u[E.id] && (D.u[E.id].s || Object.keys(D.u[E.id].a).length) ? 'Weiterlernen' : 'Loslegen'}</a></div><div id="vor"></div>
    <div><h2>Auffrischen</h2>${f.length ? `<ul class="auf">${f.slice(0, 4).map(e => `<li><a class="k" href="#e${e.id}">${e.kurz || oeff(e.t)}</a><span class="mut">${wacklig(e.id) ? 'wacklig' : 'heute'}</span></li>`).join('')}</ul><a class="k go" href="#auffrischen">${Math.min(8, f.length)} ${f.length === 1 ? 'Aufgabe' : 'Aufgaben'} wiederholen</a>` : `<p class="mut" style="margin-top:8px">${geschafft ? 'Heute ist nichts fällig.' : 'Was du gelernt hast, taucht hier nach ein paar Tagen wieder auf.'}</p>${wk.length ? `<ul class="auf">${wk.slice(0, 4).map(e => `<li><a class="k" href="#e${e.id}">${e.kurz || oeff(e.t)}</a><span class="mut">wacklig</span></li>`).join('')}</ul>` : ''}`}</div></section>
    <div class="reihe" style="margin-top:28px"><a class="k f3" href="#karte">Wie hängt alles zusammen?</a><a class="k f4" href="#begriffe">Was heißt was?</a></div>
    <section class="alle" aria-label="Alle Einheiten">${KAPITEL.map(k => `<section><h2>${k.t}</h2>${k.u.map(e => `<a href="#e${e.id}" class="${e === E ? 'n' : wacklig(e.id) ? 'd w' : da(e.id) ? 'd' : ''}"><span>${oeff(e.t)}</span></a>`).join('')}</section>`).join('')}</section>
    <p class="fuss"><span id="off"></span><span>Alles wird automatisch auf diesem Gerät gespeichert.</span></p>`;
    if (E.fig) Grafik(document.getElementById('vor'), E.fig, true);
    const svg = m.querySelector('.weg2 svg'), H = 290, fy = t => 40 + (1 - Math.exp(-3 * t)) / (1 - Math.exp(-3)) * (H - 100); let xs = [];
    const mal = () => {
      const W = svg.clientWidth || 900, x = t => 12 + t * (W - 24); xs = EINHEITEN.map((e, i) => [x(i / (N - 1)), fy(i / (N - 1))]);
      const weg = P => P.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(''); const k = E.nr - 1, [ex, ey] = xs[k];
      const tw = Math.min(W - 20, E.t.replace(/\$/g, '').length * 12.5), rechts = ex + tw > W;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = `<path d="${weg(xs)}" fill="none" stroke="var(--line)" stroke-width="2"/><path d="${weg(xs.slice(0, k + 1))}" fill="none" stroke="var(--apr)" stroke-width="2.5"/>${xs.map((q, i) => { const id = EINHEITEN[i].id, d = da(id), j = i === k, w = wacklig(id); return `<circle cx="${q[0]}" cy="${q[1]}" r="${j ? 11 : W < 600 ? 3.5 : 5}" fill="${j ? 'var(--acc)' : w ? 'var(--t1)' : d ? 'var(--apr)' : 'var(--bg)'}" stroke="${j ? 'var(--acc)' : d ? 'var(--apr)' : 'var(--mut)'}" stroke-width="1.5"/>`; }).join('')}<text x="${rechts ? W - 6 : ex + 8}" y="${Math.max(24, ey - 24)}" text-anchor="${rechts ? 'end' : 'start'}" style="font:500 24px var(--h);fill:var(--acc)">${(E.kurz || E.t).replace(/\$/g, '')}</text><text x="${W - 12}" y="${H - 22}" text-anchor="end" style="fill:var(--mut)">Das große Ganze</text>`;
    };
    mal(); svg.onclick = e => { const b = svg.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let n = -1, dd = 1e9; xs.forEach((q, i) => { const d = Math.abs(q[0] - x) + .2 * Math.abs(q[1] - y); if (d < dd) { dd = d; n = i; } }); if (dd < 40) location.hash = 'e' + EINHEITEN[n].id; };
    const ro = new ResizeObserver(() => { if (!svg.isConnected) ro.disconnect(); else mal(); }); ro.observe(svg);
    offline();
  }
  function offline() { const o = document.getElementById('off'); if (!o || !('serviceWorker' in navigator)) return; if (navigator.serviceWorker.controller) { o.textContent = 'Bereit für offline.'; } }

  /* ---------- Einheit ---------- */
  const SCHRITT = ['Ausprobieren', 'Formel', 'Herleiten', 'Aufgaben'];
  function einheit(E, oben) {
    const u = stand(E); D.zuletzt = E.id; S.sichern(); const s = u.s || 0;
    m.innerHTML = `<div class="kopfz"><span>${E.nr} von ${N}</span><span>${KAPITEL[E.kap].t}</span></div><h1>${oeff(E.t)}</h1>
      <nav class="schritte" aria-label="Schritte">${SCHRITT.map((t, i) => `<button data-s="${i}"${i === s ? ' aria-current="step"' : ''}>${t}</button>`).join('')}</nav>${E.z && s ? `<details class="zeichen"${s === 1 ? ' open' : ''}><summary>Zeichen in dieser Einheit</summary><dl>${E.z.map(x => `<dt>${T(/`/.test(x[0]) ? x[0] : `$${x[0]}$`).replace(/^<p>|<\/p>$/g, '')}</dt><dd>${oeff(x[1])}</dd>`).join('')}</dl></details>` : ''}<div id="in"></div>`;
    const el = document.getElementById('in');
    m.querySelector('.schritte').onclick = e => { const b = e.target.closest('[data-s]'); if (b) geh(+b.dataset.s); };
    const geh = i => { u.s = i; S.sichern(); einheit(E, true); };
    const knopf = (t, i) => `<div class="unten"><button class="k go" id="wei">${t}</button>${i || ''}</div>`;
    if (s === 0) {
      el.innerHTML = `<div class="lese zwei" style="margin-bottom:24px">${T(E.p)}</div><div id="fig"></div>${knopf('Weiter zur Formel', !u.fertig && test(E).length ? `<a class="k f3" href="#t${E.id}">Kann ich schon, prüf mich</a>` : '')}`;
      if (E.fig) Grafik(document.getElementById('fig'), E.fig);
      document.getElementById('wei').onclick = () => geh(1);
    } else if (s === 1) {
      el.innerHTML = `<div class="lese">${T(E.f)}</div>${E.b ? `<div class="bsp lese"><strong>Vorgerechnet</strong>${T(E.b)}</div>` : ''}${E.w ? `<div class="bsp wofuer lese"><strong>Wofür in der KI?</strong>${T(E.w)}</div>` : ''}${knopf('Weiter zur Herleitung')}${E.q ? `<ul class="quellen">${E.q.map(q => `<li>${q.replace(/\[([^\]]+)\]\((https:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')}</li>`).join('')}</ul>` : ''}`;
      document.getElementById('wei').onclick = () => geh(2);
    } else if (s === 2) {
      const mal = () => {
        const n = u.her || 0, alle = n >= E.her.length;
        el.innerHTML = `<ol class="her lese">${E.her.slice(0, n + 1).map((h, i) => `<li><div class="fr">${T(h[0])}</div>${i < n ? T(h[1]) : ''}</li>`).join('')}</ol>${alle ? `${E.merk ? `<div class="merk"><strong>Jetzt in deiner Formelsammlung</strong>${E.merk.map(x => T(`${x[0]}\n\n$$${x[1]}$$`)).join('')}</div>` : ''}${knopf('Zu den Aufgaben')}` : knopf(n ? 'Nächsten Schritt aufdecken' : 'Überlegt? Dann aufdecken')}<div class="reihe werk"><button class="k f2" id="pad">Schmierblatt</button></div><div class="pad"></div>`;
        document.getElementById('wei').onclick = () => { if (alle) geh(3); else { u.her = n + 1; S.sichern(); const y = scrollY; mal(); scrollTo(0, y); const li = el.querySelectorAll('.her li')[n]; li && li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } };
        document.getElementById('pad').onclick = e => { const p = el.querySelector('.pad'); if (p.innerHTML) p.innerHTML = ''; else { Schmierblatt(p, `e${E.id}-her`); } };
      }; mal();
    } else aufgaben(E, u, el);
    if (oben) scrollTo(0, 0);
  }
  function aufgaben(E, u, el) {
    const zu = a => !!u.a[a.id] && u.a[a.id].r != null, suche = () => { const p = E.a.findIndex(a => !a.k && !zu(a)); return p < 0 ? E.a.findIndex(a => !zu(a)) : p; };
    let i = Math.max(0, suche());
    const mal = () => {
      el.innerHTML = `<div class="punkte" role="group" aria-label="Aufgaben">${E.a.map((a, k) => { const x = u.a[a.id]; return `<button data-n="${k}" class="${a.k ? 'kn ' : ''}${x && x.r != null ? (x.r === 2 ? 'r' : 'h') : ''}"${k === i ? ' aria-current="true"' : ''} aria-label="${a.k ? 'Knacker' : 'Aufgabe'} ${k + 1}">${k + 1}</button>`; }).join('')}</div><div id="auf"></div><div class="unten" id="nx"></div>`;
      const a = E.a[i], st = u.a[a.id] || (u.a[a.id] = {});
      const weiter = () => {
        const offen = suche(), nx = document.getElementById('nx');
        el.querySelectorAll('[data-n]').forEach((b, k) => { const x = u.a[E.a[k].id]; b.classList.toggle('r', !!x && x.r === 2); b.classList.toggle('h', !!x && x.r != null && x.r < 2); });
        if (E.a.every(b => b.k || zu(b))) { abschluss(E.id); const n = EINHEITEN[E.nr]; nx.innerHTML = `<strong>Einheit geschafft.</strong> ${offen >= 0 && offen !== i ? '<button class="k f4">Freiwilliger Knacker</button>' : ''}${n ? `<a class="k go" href="#e${n.id}">Weiter: ${n.kurz || oeff(n.t)}</a>` : ''}<a class="k f3" href="#start">Zur Übersicht</a>`; }
        else if (zu(a)) nx.innerHTML = '<button class="k go">Nächste Aufgabe</button>';
        const kn = nx.querySelector('button'); if (kn) kn.onclick = () => { i = offen; mal(); scrollTo(0, 0); };
      };
      Aufgaben.zeige(document.getElementById('auf'), a, st, { kopf: a.k ? '<span>Knacker, freiwillig</span>' : a.e ? '<span>Zum Einstieg</span>' : '', name: `e${E.id}-${a.id}`, thema: E.t.replace(/\$/g, ''), fertig: weiter });
      weiter();
    };
    el.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { i = +b.dataset.n; mal(); } }); mal();
  }

  /* ---------- Überspringen: zwei Aufgaben auf Anhieb ---------- */
  const test = E => { return E.a.filter(a => !a.frei && !a.k).slice(-2); };
  function pruefen(E) {
    const u = stand(E), L = test(E); let i = 0; const erg = [];
    const mal = () => {
      m.innerHTML = `<div class="kopfz"><span>Prüf mich, ${i + 1} von ${L.length}</span><span>${oeff(E.t)}</span></div><p class="mut">Löst du beide auf Anhieb, gilt die Einheit als geschafft.</p><div id="auf" style="margin-top:20px"></div><div class="unten" id="nx"></div>`;
      Aufgaben.zeige(document.getElementById('auf'), L[i], {}, { ohne: true, name: `p${E.id}-${i}`, thema: E.t, fertig: r => { erg.push(r); const nx = document.getElementById('nx'); if (i + 1 < L.length && r === 2) { nx.innerHTML = '<button class="k go">Weiter</button>'; nx.firstChild.onclick = () => { i++; mal(); }; } else if (erg.length === L.length && erg.every(x => x === 2)) { L.forEach(a => { u.a[a.id] = { r: 2 }; }); u.her = E.her.length; abschluss(E.id, true); const n = EINHEITEN[E.nr]; nx.innerHTML = `<strong>Sitzt. Die Einheit ist übersprungen.</strong>${n ? `<a class="k go" href="#e${n.id}">Weiter: ${n.kurz || oeff(n.t)}</a>` : ''}`; } else nx.innerHTML = `<span>Hier lohnt sich die Einheit noch.</span><a class="k go" href="#e${E.id}">Zur Einheit</a>`; } });
    }; mal();
  }

  /* ---------- Auffrischen ---------- */
  function auffrischen() {
    const L = faellig().slice(0, 8); let i = 0, gut = 0;
    const mal = () => {
      if (i >= L.length) { m.innerHTML = `<h1>${L.length ? 'Aufgefrischt' : 'Heute ist nichts fällig'}</h1>${L.length ? `<p style="margin-top:12px">${gut} von ${L.length} auf Anhieb. Was gehakt hat, kommt morgen wieder.</p>` : ''}<div class="unten"><a class="k go" href="#start">Zur Übersicht</a></div>`; return; }
      const E = L[i], u = D.u[E.id], n = u.runde = (u.runde || 0) + 1;
      const st = k => u.a[E.a[k].id], schwach = E.a.map((a, k) => k).filter(k => st(k) && st(k).r != null && st(k).r < 2 && !E.a[k].code && !E.a[k].k), alle = E.a.map((a, k) => k).filter(k => !E.a[k].code && !E.a[k].frei && !E.a[k].e && (!E.a[k].k || st(k) && st(k).r > 0));
      const pool = schwach.length && n % 2 ? schwach : alle.length ? alle : [0], a = E.a[pool[n % pool.length]];
      m.innerHTML = `<div class="kopfz"><span>Auffrischen, ${i + 1} von ${L.length}</span><span>${oeff(E.t)}</span></div><div id="auf" style="margin-top:20px"></div><div class="unten" id="nx"></div>`;
      Aufgaben.zeige(document.getElementById('auf'), a, {}, { name: `w${E.id}`, thema: E.t, fertig: r => { if (r === 2) { gut++; u.w = 0; u.iv = Math.min(60, Math.round((u.iv || 1) * 2.3)); } else { u.iv = 1; if (r === 0) u.w = 1; } u.due = S.tag(u.iv); S.sichern(); const nx = document.getElementById('nx'); nx.innerHTML = `<button class="k go">${i + 1 < L.length ? 'Weiter' : 'Fertig'}</button><a class="k f3" href="#e${E.id}">Einheit noch einmal ansehen</a>`; nx.firstChild.onclick = () => { i++; mal(); scrollTo(0, 0); }; } });
    }; mal();
  }

  /* ---------- Formelsammlung ---------- */
  function formeln() {
    const L = EINHEITEN.filter(e => e.merk && D.u[e.id] && (da(e.id) || D.u[e.id].her >= e.her.length));
    m.innerHTML = `<h1>Deine Formeln</h1>${L.length ? `<div class="formeln">${L.map(e => e.merk.map(x => `<section><h3><a href="#e${e.id}">${oeff(x[0])}</a></h3>${T(`$$${x[1]}$$`)}<p>${oeff(x[2] || '')}</p></section>`).join('')).join('')}</div>` : '<p style="margin-top:12px;max-width:40em">Noch leer. Jede Formel, die du in einer Einheit hergeleitet hast, landet automatisch hier.</p>'}<div class="unten"><a class="k f3" href="#start">Zur Übersicht</a></div>`;
  }

  function weiche() {
    const h = location.hash.slice(1), x = /^([et])(\d+[a-z]?)$/.exec(h), E = x && NACHID[x[2]];
    S.uebt(!!E || h === 'auffrischen');
    if (E) x[1] === 'e' ? einheit(E) : pruefen(E); else if (h === 'auffrischen') auffrischen(); else if (h === 'formeln') formeln(); else if (h === 'begriffe') Begriffe(m, da); else if (h === 'karte') Gefuege(m, id => da(id) || !!D.u[id] && D.u[id].her >= NACHID[id].her.length); else start();
    document.title = E ? `${E.t.replace(/\$/g, '')} · Wie KI rechnet` : 'Wie KI rechnet'; scrollTo(0, 0);
  }
  addEventListener('hashchange', weiche); weiche();
  /* ---------- Neue Fassung: sucht beim Öffnen und bei jeder Rückkehr, lädt erst auf Antippen neu ---------- */
  const NEU = document.getElementById('neu'), MERK = 'ki-mathe-neu'; let wartet = false;
  const hinweis = () => { NEU.hidden = !wartet || /^#(t\d|auffrischen)/.test(location.hash); };
  const felder = () => [...m.querySelectorAll('#auf input, #auf textarea.code')];
  NEU.onclick = () => {
    const n = m.querySelector('[data-n][aria-current]'); S.sichern();
    try { sessionStorage.setItem(MERK, JSON.stringify({ h: location.hash, n: n ? n.dataset.n : null, w: felder().map(x => x.value), y: scrollY })); } catch (e) {}
    location.reload();
  };
  try {
    const x = JSON.parse(sessionStorage.getItem(MERK)); sessionStorage.removeItem(MERK);
    if (x && x.h === location.hash) { const b = x.n != null && m.querySelector(`[data-n="${x.n}"]`); if (b) b.click(); felder().forEach((f, i) => { if (!f.disabled && x.w[i]) f.value = x.w[i]; }); setTimeout(() => scrollTo(0, x.y), 60); }
  } catch (e) {}
  addEventListener('hashchange', hinweis);
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    const SW = navigator.serviceWorker; let schon = !!SW.controller, zuletzt = 0;
    SW.addEventListener('controllerchange', () => { if (schon) { wartet = true; hinweis(); } schon = true; });
    SW.addEventListener('message', e => { if (e.data === 'neue-fassung' && e.ports[0]) e.ports[0].postMessage('da'); }); if (SW.startMessages) SW.startMessages();
    if (/[?&]neu=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
    SW.register('sw.js', { updateViaCache: 'none' }).then(r => {
      const suche = () => { if (document.visibilityState === 'visible' && Date.now() - zuletzt > 30000) { zuletzt = Date.now(); r.update().catch(() => {}); } };
      suche(); ['visibilitychange', 'pageshow', 'focus', 'online'].forEach(e => (e === 'visibilitychange' ? document : window).addEventListener(e, suche)); setInterval(suche, 600000);
      return SW.ready;
    }).then(() => { const o = document.getElementById('off'); if (o) o.textContent = 'Bereit für offline.'; }).catch(() => {});
  }
})();
