/* Speichert alles sofort auf dem Gerät. Nichts verlässt den Browser. */
const Speicher = (() => {
  const NAME = 'ki-mathe-1';
  let d = { u: {}, zeit: {} };
  try { const alt = JSON.parse(localStorage.getItem(NAME)); if (alt && alt.u) d = Object.assign(d, alt); } catch (e) {}
  let geht = true;
  const sichern = () => { try { localStorage.setItem(NAME, JSON.stringify(d)); geht = true; } catch (e) { geht = false; } };
  const einheit = id => d.u[id] || (d.u[id] = { s: 0, her: 0, a: {} });
  const tag = (plus = 0) => { const t = new Date(); t.setDate(t.getDate() + plus); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  /* Schmierblätter liegen in IndexedDB, weil sie größer werden können. */
  let db;
  const oeffnen = () => db || (db = new Promise((ja, nein) => {
    const r = indexedDB.open('ki-mathe-blatt', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('b');
    r.onsuccess = () => ja(r.result); r.onerror = () => nein(r.error);
  }));
  const blatt = {
    async lies(k) { try { const b = await oeffnen(); return await new Promise(ja => { const r = b.transaction('b').objectStore('b').get(k); r.onsuccess = () => ja(r.result || []); r.onerror = () => ja([]); }); } catch (e) { return []; } },
    async schreib(k, v) { try { const b = await oeffnen(); const s = b.transaction('b', 'readwrite').objectStore('b'); v.length ? s.put(v, k) : s.delete(k); } catch (e) {} }
  };

  /* Übungszeit des Tages: zählt nur, wenn eine Übungsseite sichtbar ist und in den letzten drei Minuten etwas passiert ist. */
  let zuletzt = Date.now(), aktiv = false, hoerer = () => {};
  for (const e of ['pointerdown', 'keydown', 'scroll', 'input']) addEventListener(e, () => { zuletzt = Date.now(); }, { passive: true, capture: true });
  let takt = Date.now();
  setInterval(() => {
    const jetzt = Date.now(), dt = Math.min(6, (jetzt - takt) / 1000); takt = jetzt;
    if (aktiv && document.visibilityState === 'visible' && jetzt - zuletzt < 180000) { d.zeit[tag()] = (d.zeit[tag()] || 0) + dt; sichern(); }
    hoerer(d.zeit[tag()] || 0);
  }, 5000);
  return { d, sichern, einheit, tag, blatt, geht: () => geht, uebt: v => { aktiv = v; zuletzt = takt = Date.now(); }, zeitHoerer: f => { hoerer = f; f(d.zeit[tag()] || 0); } };
})();
