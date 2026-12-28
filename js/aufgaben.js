/* Eine Aufgabe anzeigen, prüfen und das Ergebnis sofort speichern.
   Ergebnis r: 2 = allein geschafft, 1 = mit Hinweis oder mehreren Versuchen, 0 = Lösungsweg angesehen */
const Aufgaben = (() => {
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  /* Liest Zahlen, Brüche und einfache Rechnungen wie 2/3, e^2 oder ln(2). */
  const lies = t => {
    t = t.trim().toLowerCase().replace(/−|–/g, '-').replace(/,/g, '.').replace(/·|×/g, '*').replace(/:/g, '/').replace(/%/g, '*0.01').replace(/√/g, 'sqrt').replace(/π/g, 'pi').replace(/\s+/g, '');
    if (!t || !/^(?:\d+\.?\d*|\.\d+|[-+*/^()]|sqrt|ln|log|pi|e)+$/.test(t)) return NaN;
    t = t.replace(/(\d|\))(?=\(|sqrt|ln|log|pi|e)/g, '$1*').replace(/sqrt/g, 'W').replace(/ln|log/g, 'L').replace(/pi/g, 'P').replace(/e/g, 'E').replace(/\^/g, '**').replace(/W/g, 'Math.sqrt').replace(/L/g, 'Math.log').replace(/P/g, 'Math.PI').replace(/E(?!\w)/g, 'Math.E');
    t = t.replace(/(^|\()-([^*(]+?)\*\*/g, '$1-1*$2**');
    try { const v = Function('return (' + t + ')')(); return typeof v === 'number' ? v : NaN; } catch (e) { return NaN; }
  };
  const fertigAus = (a, saat) => a.g ? { ...a, ...a.g(Zufall(saat)) } : a;
  const passt = (v, a, tol) => Math.abs(v - a) <= (tol ?? Math.max(.006, Math.abs(a) * .006)) + 1e-9;
  const tests = (code, t) => new Promise(ja => {
    const w = new Worker('js/rechner.js'), z = setTimeout(() => { w.terminate(); ja({ aus: [], fehler: 'Nach 3 Sekunden abgebrochen. Läuft eine Schleife endlos?' }); }, 3000);
    w.onmessage = e => { clearTimeout(z); w.terminate(); ja(e.data); }; w.onerror = e => { clearTimeout(z); w.terminate(); ja({ aus: [], fehler: e.message || 'Der Code lässt sich nicht ausführen.' }); };
    w.postMessage({ code, tests: t });
  });
  /* st: gespeicherter Stand {r, n, h, v, saat}; opt: {kopf, name, ohne, fertig(r)} */
  function zeige(el, roh, st, opt) {
    if (roh.g && st.saat == null) st.saat = Math.floor(Math.random() * 1e6);
    const a = fertigAus(roh, st.saat), liste = Array.isArray(a.a), typ = a.code ? 'code' : a.frei ? 'frei' : a.o ? 'wahl' : 'zahl';
    st.n = st.n || 0; st.h = st.h || 0;
    const hs = opt.ohne ? [] : a.h || [];
    el.innerHTML = `<article class="auftrag">${opt.kopf ? `<p class="nr">${opt.kopf}</p>` : ''}<div class="frage lese">${T(a.q)}</div>
      ${typ === 'zahl' ? `<form class="antw"><label class="weg" for="an">Antwort</label><input id="an" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="${liste || innerWidth < 700 ? 'text' : 'decimal'}" placeholder="${liste ? 'mit ; trennen' : 'Zahl oder Bruch'}"><button class="k go">Prüfen</button></form>` : ''}
      ${typ === 'wahl' ? `<div class="wahl">${a.o.map((o, i) => `<button data-o="${i}">${T(o).replace(/^<p>|<\/p>$/g, '')}</button>`).join('')}</div>` : ''}
      ${typ === 'code' ? `<textarea class="code" id="an" rows="${Math.max(6, a.code.start.trim().split('\n').length + 1)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Code"></textarea><div class="antw"><button class="k go" data-lauf>Ausführen</button><button class="k f3" data-neu>Code zurücksetzen</button></div><div class="tests"></div>` : ''}
      ${typ === 'frei' ? '<div class="antw"><button class="k go" data-auf>Mit der Musterlösung vergleichen</button></div>' : ''}
      <p class="rueck" role="status"></p><div class="hinw"></div>
      <div class="reihe werk"><button class="k f4" data-h></button><button class="k f2" data-pad>Schmierblatt</button><button class="k f3" data-kop>Frage kopieren</button></div><div class="pad"></div></article>`;
    const $ = q => el.querySelector(q), ein = $('#an'), rk = $('.rueck'), hw = $('.hinw'), hb = $('[data-h]');
    if (typ === 'code') ein.value = st.v || a.code.start.trim(); else if (ein && st.r != null) ein.value = st.v || '';
    const loesung = () => `<div class="lw"><strong>Lösungsweg</strong>${T(a.l || '')}${a.code ? T('```\n' + a.code.loesung.trim() + '\n```') : ''}</div>`;
    const hin = () => {
      hw.innerHTML = hs.slice(0, st.h).map((h, i) => `<div>${T(h)}</div>`).join('') + (st.auf ? loesung() : '');
      hb.hidden = !!st.auf || opt.ohne; hb.textContent = st.r != null ? 'Lösungsweg' : st.h < hs.length ? (st.h ? `Hinweis ${st.h + 1} von ${hs.length}` : 'Ich hänge fest') : 'Lösungsweg zeigen';
    };
    const melde = (t, ok) => { rk.className = 'rueck ' + (ok ? 'ok' : 'no'); rk.textContent = t; };
    const fertig = (wert, still) => {
      if (st.r == null) st.r = wert;
      if (typ === 'wahl') el.querySelectorAll('[data-o]').forEach(b => { b.disabled = true; if (+b.dataset.o === a.a) b.className = 'ja'; });
      if (!still) { Speicher.sichern(); opt.fertig && opt.fertig(st.r); }
    };
    const falsch = t => { st.n++; Speicher.sichern(); if (opt.ohne) { st.auf = true; fertig(0); melde('Nicht richtig. Schau dir den Lösungsweg an.', false); hin(); } else melde(t || (st.n > 1 ? 'Noch nicht. Ein Hinweis kann helfen.' : 'Noch nicht. Rechne noch einmal nach.'), false); };
    const richtig = () => { const erst = st.r == null; const w = st.n || st.h ? 1 : 2; if (opt.ohne || a.k) st.auf = true; fertig(w); melde(!erst ? 'Richtig.' : a.k ? (w === 2 ? 'Knacker geknackt, ganz allein.' : 'Knacker geknackt.') : w === 2 ? 'Richtig, auf Anhieb.' : 'Richtig.', true); hin(); };
    const form = $('form'); if (form) form.onsubmit = e => {
      e.preventDefault(); const v = ein.value; if (!v.trim()) return; st.v = v; let ok;
      if (liste) { const w = v.replace(/[()|]/g, ' ').split(/;|\s{2,}/).map(x => x.trim()).filter(Boolean).map(lies); if (w.some(isNaN) || w.length !== a.a.length) { melde(`Bitte ${a.a.length} Zahlen eingeben, getrennt mit einem Semikolon.`, false); return; } ok = w.every((x, i) => passt(x, a.a[i], a.tol)) || (/%/.test(v) && w.every((x, i) => passt(x * 100, a.a[i], a.tol))); }
      else { const w = lies(v); if (isNaN(w)) { melde('Das kann ich nicht als Zahl lesen. Erlaubt sind zum Beispiel 0,25 oder 1/4.', false); return; } ok = passt(w, a.a, a.tol) || (/%/.test(v) && passt(w * 100, a.a, a.tol)); }
      ok ? richtig() : falsch();
    };
    el.onclick = async e => {
      const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
      if (D.o != null) { if (+D.o === a.a) richtig(); else { b.className = 'nein'; b.disabled = true; st.v = a.o[+D.o]; falsch(a.w && a.w[+D.o]); } }
      else if ('h' in D) { if (st.r != null || st.h >= hs.length) { st.auf = true; if (st.r == null) fertig(0); } else st.h++; Speicher.sichern(); hin(); }
      else if ('auf' in D) { hw.innerHTML = loesung(); $('.antw').innerHTML = '<button class="k go" data-ja>Hatte ich so</button><button class="k f4" data-teil>Teilweise</button><button class="k f2" data-nein>Noch nicht</button>'; hb.hidden = true; }
      else if ('ja' in D || 'teil' in D || 'nein' in D) { st.auf = true; st.r = null; fertig('ja' in D ? (st.h ? 1 : 2) : 'teil' in D ? 1 : 0); melde('ja' in D ? 'Stark.' : 'Gemerkt. Das kommt beim Auffrischen wieder.', 'ja' in D); $('.antw').innerHTML = ''; hin(); }
      else if ('lauf' in D) {
        st.v = ein.value; Speicher.sichern(); b.disabled = true; const x = await tests(ein.value, a.code.tests); b.disabled = false; const t = $('.tests'); if (!t) return;
        t.innerHTML = x.aus.map(z => `<div>${esc(z)}</div>`).join('') + (x.fehler ? `<div class="no">Fehler: ${esc(x.fehler)}</div>` : x.tests.map(z => `<div class="${z.ok ? 'ok' : 'no'}">${z.ok ? '✓' : '✗'} ${esc(z.t)} → ${esc(z.v)}${z.ok ? '' : `, erwartet ${esc(z.soll)}`}</div>`).join(''));
        if (!x.fehler && x.tests.every(z => z.ok)) richtig(); else falsch(/___/.test(ein.value) ? 'Es sind noch Lücken (___) offen.' : 'Noch nicht alle Tests sind grün.');
      }
      else if ('neu' in D) { ein.value = a.code.start.trim(); st.v = ''; Speicher.sichern(); }
      else if ('pad' in D) { const p = $('.pad'); if (p.innerHTML) { p.innerHTML = ''; b.textContent = 'Schmierblatt'; } else { Schmierblatt(p, opt.name + (st.saat != null ? '-' + st.saat : '')); b.textContent = 'Schmierblatt schließen'; } }
      else if ('kop' in D) {
        const txt = `Ich lerne gerade die Mathematik hinter KI (Thema: ${opt.thema}). Bitte hilf mir mit Tipps, verrate aber nicht sofort die Lösung.\n\nAufgabe:\n${a.q.trim()}${a.o ? '\n\nAuswahl:\n' + a.o.map(x => '- ' + x).join('\n') : ''}\n\nMein Stand: ${(ein && ein.value.trim()) || st.v || 'noch keine Antwort'}${st.n ? ` (${st.n} Fehlversuche)` : ''}${st.h ? `\n\nHinweise, die ich schon kenne:\n${hs.slice(0, st.h).map(x => '- ' + x).join('\n')}` : ''}\n\nMein Rechenweg: `;
        try { await navigator.clipboard.writeText(txt); b.textContent = 'Kopiert'; } catch (x) { const p = $('.pad'); p.innerHTML = `<textarea class="code" rows="8">${esc(txt)}</textarea>`; p.firstChild.select(); }
        setTimeout(() => { if (b.isConnected) b.textContent = 'Frage kopieren'; }, 2500);
      }
    };
    if (ein && typ === 'code') { ein.oninput = () => { if (/[“”„‘’‚–—]/.test(ein.value)) { const p = ein.selectionEnd, v = ein.value.replace(/[“”„]/g, '"').replace(/[‘’‚]/g, "'").replace(/–|—/g, '--'); const q = p + v.length - ein.value.length; ein.value = v; ein.setSelectionRange(q, q); } st.v = ein.value; Speicher.sichern(); }; ein.onkeydown = e => { if (e.key === 'Tab') { e.preventDefault(); ein.setRangeText('  ', ein.selectionStart, ein.selectionEnd, 'end'); } }; }
    if (st.r != null) { fertig(st.r, true); melde(st.r === 0 ? 'Lösungsweg angesehen.' : 'Schon gelöst.', st.r > 0); if (typ === 'frei') $('.antw').innerHTML = ''; }
    hin();
  }
  return { zeige, lies, fertigAus, passt };
})();
