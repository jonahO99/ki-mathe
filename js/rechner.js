/* Führt Übungscode abgeschirmt aus. Endlosschleifen beendet die Seite nach drei Sekunden. */
onmessage = e => {
  const { code, tests } = e.data, aus = [];
  const zeig = v => typeof v === 'number' ? String(Math.round(v * 1e6) / 1e6) : JSON.stringify(v, (k, x) => typeof x === 'number' ? Math.round(x * 1e6) / 1e6 : x);
  const gleich = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < 1e-6 + 1e-6 * Math.abs(b) : Array.isArray(a) && Array.isArray(b) ? a.length === b.length && a.every((x, i) => gleich(x, b[i])) : a === b;
  console.log = (...a) => { if (aus.length < 60) aus.push(a.map(x => typeof x === 'string' ? x : zeig(x)).join(' ')); };
  try {
    const f = new Function(code + '\n;return [' + tests.map(t => `() => (${t[0]})`).join(',') + '];')();
    postMessage({ aus, tests: tests.map((t, i) => { try { const v = f[i](); return { t: t[0], ok: gleich(v, t[1]), v: v === undefined ? 'nichts (fehlt ein return?)' : zeig(v), soll: zeig(t[1]) }; } catch (x) { return { t: t[0], ok: false, v: 'Fehler: ' + x.message, soll: zeig(t[1]) }; } }) });
  } catch (x) { postMessage({ aus, fehler: x.message }); }
};
