/* Schmierblatt: Apple Pencil oder Finger. Sobald ein Stift benutzt wurde, zeichnet nur noch der Stift. */
function Schmierblatt(el, name) {
  el.innerHTML = '<div class="blatt"><canvas height="420" aria-label="Schmierblatt zum Rechnen"></canvas><div class="reihe"><button class="k f2" data-w="rad">Radieren</button><button class="k f3" data-w="zur">Zurück</button><button class="k f4" data-w="leer">Leeren</button></div></div>';
  const c = el.querySelector('canvas'), x = c.getContext('2d'); let S = [], zug = null, rad = false, stift = false, H = 420;
  const mal = () => { const W = c.clientWidth, q = devicePixelRatio || 1; c.style.height = H + 'px'; c.width = W * q; c.height = H * q; x.scale(q, q); x.lineCap = x.lineJoin = 'round'; for (const s of S) strich(s, 1); };
  const strich = (s, ab) => { x.globalCompositeOperation = s.r ? 'destination-out' : 'source-over'; x.strokeStyle = '#25191d'; x.lineWidth = s.r ? 26 : 2.2; const p = s.p; x.beginPath(); if (p.length === 2) { x.moveTo(p[0], p[1]); x.lineTo(p[0] + .1, p[1]); } else for (let i = Math.max(2, ab * 2); i < p.length; i += 2) { x.moveTo(p[i - 2], p[i - 1]); x.lineTo(p[i], p[i + 1]); } x.stroke(); };
  const ort = e => { const b = c.getBoundingClientRect(); return [Math.round((e.clientX - b.left) * 2) / 2, Math.round((e.clientY - b.top) * 2) / 2]; };
  c.onpointerdown = e => { if (e.pointerType === 'pen') stift = true; else if (stift && e.pointerType === 'touch') return; e.preventDefault(); c.setPointerCapture(e.pointerId); zug = { r: rad ? 1 : 0, p: ort(e) }; S.push(zug); strich(zug, 1); };
  c.onpointermove = e => { if (!zug) return; const ab = zug.p.length / 2; for (const f of (e.getCoalescedEvents ? e.getCoalescedEvents() : [e])) zug.p.push(...ort(f)); if (zug.p.length / 2 > ab) strich(zug, ab); if (zug.p[zug.p.length - 1] > H - 60 && H < 1600) wachs = true; };
  let wachs = false;
  c.onpointerup = c.onpointercancel = () => { if (!zug) return; zug = null; if (wachs) { H += 240; wachs = false; mal(); } Speicher.blatt.schreib(name, S); };
  el.onclick = e => { const w = e.target.dataset.w; if (!w) return; if (w === 'rad') { rad = !rad; e.target.textContent = rad ? 'Schreiben' : 'Radieren'; return; } if (w === 'zur') S.pop(); if (w === 'leer') { S = []; H = 420; } mal(); Speicher.blatt.schreib(name, S); };
  Speicher.blatt.lies(name).then(v => { S = v; let m = 0; for (const s of S) for (let i = 1; i < s.p.length; i += 2) m = Math.max(m, s.p[i]); H = Math.max(420, m + 60); mal(); });
  const ro = new ResizeObserver(() => { if (!el.isConnected) ro.disconnect(); else mal(); }); ro.observe(el);
}
