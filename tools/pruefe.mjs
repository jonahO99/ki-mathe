// Prüft alle Inhalte: Formeln, Zahlen, Lösungen, Übungscode. Aufruf: node tools/pruefe.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
const req = createRequire(import.meta.url);
const ctx = vm.createContext({ katex: req('../vendor/katex/katex.min.js'), console, Math, performance });
const lade = f => vm.runInContext(readFileSync(new URL('../js/' + f, import.meta.url), 'utf8'), ctx, { filename: f });
lade('grafik.js'); lade('inhalt.js');
const da = readdirSync(new URL('../js', import.meta.url));
for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) { if (n === 6 && da.includes('mini-lm.js')) lade('mini-lm.js'); if (da.includes(`k${n}.js`)) lade(`k${n}.js`); }
lade('praxis.js'); lade('gefuege.js'); lade('begriffe.js');
vm.runInContext(`{ const feld = {}; for (const [k, b] of Object.entries(GB)) { if (!NACHID[b[2]]) throw new Error('Karte: Einheit fehlt bei ' + k); const f = b[0] + ',' + b[1]; if (feld[f]) throw new Error('Karte: Feld doppelt ' + f); feld[f] = k; } for (const [a, b] of [...GP, ...GW]) if (!GB[a] || !GB[b]) throw new Error('Karte: Begriff fehlt ' + a + ' ' + b); for (const [a, b] of GP) if (Math.abs(GB[a][0] - GB[b][0]) > 1 || Math.abs(GB[a][1] - GB[b][1]) > 1) throw new Error('Karte: Pfeil zu lang ' + a + ' ' + b); }`, ctx);
vm.runInContext(`{ const da = new Set; let nr = 0; for (const b of BG) { const E = NACHID[b[0]]; if (!E) throw new Error('Begriffe: Einheit fehlt bei ' + b[1]); if (E.nr < nr) throw new Error('Begriffe: Reihenfolge bei ' + b[1]); nr = E.nr; if (da.has(b[1])) throw new Error('Begriffe: doppelt ' + b[1]); da.add(b[1]); if (!b[3] || /katex-error/.test(T('$' + (b[2] || 'x') + '$'))) throw new Error('Begriffe: Text oder Zeichen fehlerhaft bei ' + b[1]); } console.log(BG.length + ' Begriffe'); }`, ctx);
const { E, T, Zufall } = vm.runInContext('({E: EINHEITEN, T, Zufall})', ctx);
let fehler = 0, aufgaben = 0, nach = 0, erzeugt = 0; const klage = (e, t) => { fehler++; console.log(`Einheit ${e.id} (${e.t}): ${t}`); };
const text = (e, wo, t) => { if (!t) return klage(e, wo + ' fehlt'); const h = T(t); if (/katex-error/.test(h)) klage(e, `${wo}: Formel fehlerhaft: ${/title="([^"]+)"/.exec(h)?.[1]}`); const s = h.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, ''); if (/undefined|\[object/.test(s) || /NaN|[^-]Infinity/.test(t)) klage(e, wo + ': ungültiger Wert im Text'); if (/\$|\*\*|`/.test(s) && !/<pre>/.test(h)) klage(e, wo + ': Auszeichnung nicht aufgelöst: ' + s.slice(0, 80)); };
const nah = (a, b, tol) => Array.isArray(a) ? a.length === b.length && a.every((x, i) => nah(x, b[i], tol)) : Math.abs(a - b) <= Math.max(tol ?? 0, 1e-4 * Math.abs(b), 2e-4);
for (const e of E) {
  for (const k of ['t', 'l', 'p', 'f']) text(e, k, e[k]);
  if (!e.fig) klage(e, 'keine Grafik'); if (!e.her || e.her.length < 2) klage(e, 'Herleitung zu kurz');
  e.her.forEach((h, i) => { text(e, `her ${i + 1} Frage`, h[0]); text(e, `her ${i + 1}`, h[1]); });
  (e.merk || []).forEach(x => text(e, 'merk', `${x[0]} $$${x[1]}$$ ${x[2]}`));
  if (e.nr > 7) text(e, 'Praxisbezug', e.w);
  if (e.z) { e.z.forEach(x => { text(e, 'Zeichen', /`/.test(x[0]) ? x[0] : `$${x[0]}$`); text(e, 'Zeichen', x[1]); }); text(e, 'Beispiel', e.b); if (!e.a.some(a => a.e)) klage(e, 'keine Einstiegsaufgabe'); }
  if (e.a.filter(a => !a.k).length < 2) klage(e, 'zu wenige Aufgaben'); if (new Set(e.a.map(a => a.id)).size < e.a.length) klage(e, 'doppelte Aufgaben-id'); if (/Einheit(en)? \d+[a-z]/.test(T(e.f + e.p))) klage(e, 'Verweis nicht aufgelöst');
  e.a.forEach((roh, i) => {
    aufgaben++; const wo = `Aufgabe ${i + 1}`;
    for (let s = 0; s < (roh.g ? 60 : 1); s++) {
      const a = roh.g ? { ...roh, ...roh.g(Zufall(s * 7919 + 13)) } : roh; if (roh.g) erzeugt++;
      text(e, wo + ' Frage', a.q); if (!a.code || a.l) text(e, wo + ' Lösung', a.l); (a.h || []).forEach(h => text(e, wo + ' Hinweis', h));
      if (a.o) { if (!(a.a >= 0 && a.a < a.o.length)) klage(e, wo + ': Auswahl falsch'); a.o.forEach(o => text(e, wo + ' Auswahl', o)); }
      else if (!a.code && !a.frei) { const L = [a.a].flat(); if (!L.length || !L.every(Number.isFinite)) klage(e, wo + ': keine Zahl als Lösung'); if (a.r) { nach++; const v = a.r(); if (!nah(v, a.a, a.tol)) klage(e, `${wo}: Lösung ${a.a}, nachgerechnet ${v}`); } else if (!a.g) klage(e, wo + ': ohne Nachrechnung'); }
    }
    if (roh.code) { const lauf = c => { const g = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < 1e-6 + 1e-6 * Math.abs(b) : Array.isArray(a) && Array.isArray(b) ? a.length === b.length && a.every((x, j) => g(x, b[j])) : a === b; try { return new Function('console', c + ';return [' + roh.code.tests.map(t => `(${t[0]})`).join(',') + ']')({ log() {} }).map((v, j) => g(v, roh.code.tests[j][1]) || JSON.stringify(v)); } catch (x) { return [x.message]; } }; const ok = lauf(roh.code.loesung); if (!ok.every(x => x === true)) klage(e, `${wo}: Musterlösung fällt durch: ${ok}`); if (lauf(roh.code.start).every(x => x === true)) klage(e, wo + ': Startcode besteht schon'); }
  });
}
console.log(`${E.length} Einheiten, ${aufgaben} Aufgaben, ${erzeugt} erzeugte Varianten, ${nach} Lösungen unabhängig nachgerechnet, ${fehler} Fehler`);
process.exit(fehler ? 1 : 0);
