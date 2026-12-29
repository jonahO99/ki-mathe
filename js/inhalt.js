/* Lehrplan und Textauszeichnung. Kapiteldateien rufen kapitel() und einheit() auf. */
const r = String.raw;
const KAPITEL = [], EINHEITEN = [];
const kapitel = (n, t) => KAPITEL.push({ n, t, u: [] });
/* einheit: t Titel, l Satz für die Startseite, fig Grafik, p Ausprobieren, f Formel, her [[Frage, Antwort]], merk [[Name, Formel, Satz]], z Zeichen [[Zeichen, Bedeutung]], b vorgerechnetes Beispiel, w Wofür in der KI (steht in praxis.js), a Aufgaben, q Quellen
   Aufgabe: q Frage, a Zahl oder Liste, o Auswahl (a ist Index), code {start, loesung, tests}, frei Musterlösung zum Selbstvergleich,
            h Hinweise, l Lösungsweg, e Einstieg, k Knacker (freiwillig), tol Toleranz, g(R) erzeugt neue Zahlen, r() rechnet die Lösung unabhängig nach (nur Prüfung) */
/* id bleibt für immer gleich, daran hängt der gespeicherte Lernstand. nr ist die angezeigte Nummer. Texte verweisen mit der id („Einheit 3b“), T() setzt die Nummer ein.
   Eingeschobene Einheiten und Aufgaben bekommen eine eigene id mit Buchstaben. v hochzählen, wenn eine Einheit so umgebaut ist, dass man sie von vorn beginnen soll. */
let ohneId = 0; const NACHID = {};
const einheit = o => {
  o.id = String(o.id || ++ohneId); o.nr = EINHEITEN.length + 1; o.kap = KAPITEL.length - 1; NACHID[o.id] = o; EINHEITEN.push(o); KAPITEL[o.kap].u.push(o);
  let n = 0; o.a.forEach(a => { a.id = String(a.id ?? n++); });
};
const nummern = t => t.replace(/(Einheit(?:en)?) (\d+[a-z]?)((?:(?:, | und | bis )\d+[a-z]?(?![\d,]*\d))*)/g, (_, w, a, rest) => `${w} ${NACHID[a] ? NACHID[a].nr : a}${rest.replace(/\d+[a-z]?/g, x => NACHID[x] ? NACHID[x].nr : x)}`);
const tex = (t, gross) => katex.renderToString(t.replace(/(\d),(\d)/g, '$1{,}$2'), { displayMode: gross, throwOnError: false, strict: false });
function T(t) {
  const teile = [];
  const weg = h => '\u0001' + (teile.push(h) - 1) + '\u0002';
  t = nummern(t).trim()
    .replace(/```\n?([\s\S]*?)```/g, (_, c) => weg(`<pre><code>${c.replace(/&/g, '&amp;').replace(/</g, '&lt;').trimEnd()}</code></pre>`))
    .replace(/`([^`\n]+)`/g, (_, c) => weg(`<code>${c.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>`))
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, c) => weg(tex(c, true)))
    .replace(/\$([^$\n]+)\$/g, (_, c) => weg(tex(c, false)))
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s),.:]|$)/g, '$1<em>$2</em>');
  return t.split(/\n\s*\n/).map(b => {
    b = b.trim();
    if (/^### /.test(b)) return `<h3>${b.slice(4)}</h3>`;
    if (/^- /.test(b)) return `<ul>${b.split(/\n- |^- /).filter(Boolean).map(x => `<li>${x}</li>`).join('')}</ul>`;
    if (/^1\. /.test(b)) return `<ol>${b.split(/\n\d+\. |^1\. /).filter(Boolean).map(x => `<li>${x}</li>`).join('')}</ol>`;
    if (/^\|/.test(b)) { const z = b.split('\n').map(x => x.replace(/^\||\|$/g, '').split('|').map(y => y.trim())).filter(x => !x.every(y => /^-+$/.test(y))); return `<div class="tab"><table><tr>${z[0].map(x => `<th>${x}</th>`).join('')}</tr>${z.slice(1).map(x => `<tr>${x.map(y => `<td>${y}</td>`).join('')}</tr>`).join('')}</table></div>`; }
    if (/^\u0001\d+\u0002$/.test(b) && /^<pre|katex-display/.test(teile[+b.slice(1, -1)])) return b;
    return `<p>${b.replace(/\n/g, ' ')}</p>`;
  }).join('').replace(/\u0001(\d+)\u0002/g, (_, i) => teile[i]);
}
