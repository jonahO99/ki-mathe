/* Wie alles zusammenhängt: Begriffe mit beschrifteten Pfeilen, wächst mit dem Lernstand.
   Begriff: [Spalte 0..2, Reihe, Einheit-id, Name (| trennt Zeilen), ein Satz]. Ein Begriff ohne Reihe-Nachbarn stört nie: Pfeile laufen nur zu Nachbarfeldern. */
const GB = {
  neuron: [0, 0, '1', 'Neuron|z = w·x + b', 'Nimmt eine Zahl, gewichtet sie und schiebt sie. Der kleinste Baustein von allem.'],
  sig: [1, 0, '1', 'S-Kurve σ', 'Drückt jede Zahl zwischen 0 und 1.'],
  fehler: [2, 0, '2', 'Fehler', 'Eine Zahl, die sagt, wie weit das Modell danebenliegt.'],
  skalar: [0, 1, '6', 'Skalarprodukt', 'Malnehmen und zusammenzählen. Misst auch, wie ähnlich zwei Vektoren sind.'],
  schritt: [1, 1, '3b', 'Lernschritt', 'Den Regler ein Stück in die Richtung schieben, in der der Fehler kleiner wird.'],
  gefaelle: [2, 1, '3', 'Steigung|(Ableitung)', 'Sagt, ob und wie stark der Fehler steigt, wenn man am Regler dreht.'],
  vektor: [0, 2, '5', 'Vektor', 'Mehrere Zahlen, die zusammengehören: ein Pfeil oder ein Ort.'],
  rate: [1, 2, '3c', 'Lernrate', 'Wie weit die Regler pro Schritt gedreht werden. Zu weit springt, zu wenig dauert ewig.'],
  gradient: [2, 2, '4b', 'Gradient', 'Alle Steigungen zusammen, eine für jeden Regler.'],
  matrix: [0, 3, '7', 'Matrix', 'Eine Tafel aus Zahlen, die einen Vektor in einen anderen verwandelt.'],
  schicht: [1, 3, '9', 'Netzschicht', 'Viele Neuronen nebeneinander, alle mit denselben Eingaben.'],
  rueck: [2, 3, '11', 'Rückwärts|rechnen', 'Die Kettenregel, von hinten nach vorn. So bekommt jeder Regler seine Steigung.'],
  relu: [0, 4, '10', 'Knick (ReLU)', 'Negatives wird null. Ohne solche Knicke könnte ein Netz nur Geraden.'],
  netz: [1, 4, '12', 'Neuronales|Netz', 'Mehrere Schichten hintereinander.'],
  adam: [2, 4, '14b', 'AdamW', 'Lernschritte mit Schwung und eigenem Tempo für jeden Regler.'],
  e: [0, 5, '15', 'e-Funktion', 'Macht aus jeder Zahl etwas Positives.'],
  softmax: [1, 5, '17', 'Softmax', 'Macht aus Punktzahlen Chancen, die zusammen 100 % ergeben.'],
  temp: [2, 5, '17b', 'Temperatur', 'Regelt, wie mutig die Auswahl ist.'],
  ln: [0, 6, '15b', 'Logarithmus|ln', 'Die Umkehrung der e-Funktion.'],
  kreuz: [1, 6, '18b', 'Kreuzentropie', 'Wie überrascht das Modell von der richtigen Antwort ist.'],
  entropie: [2, 6, '30b', 'Entropie', 'Die Überraschung, die niemand vermeiden kann.'],
  tokens: [0, 7, '20', 'Tokens', 'Textstücke, jedes mit einer Nummer.'],
  wort: [1, 7, '22', 'Nächstes Wort|vorhersagen', 'Die eine Aufgabe, die jedes Sprachmodell übt.'],
  bedingt: [2, 7, '16', 'Bedingte Wahr-|scheinlichkeit', 'Wie wahrscheinlich etwas ist, wenn man etwas anderes schon weiß.'],
  embed: [0, 8, '21', 'Embedding', 'Jedes Token bekommt einen Vektor. Ähnliches liegt nah beieinander.'],
  att: [1, 8, '23', 'Attention', 'Jedes Wort sucht sich aus den anderen, was es braucht.'],
  pos: [2, 8, '25', 'Position', 'Verrät dem Modell die Reihenfolge der Wörter.'],
  rest: [0, 9, '26', 'Rest-|verbindung', 'Neues wird dazugeschrieben, Altes bleibt stehen.'],
  trafo: [1, 9, '26b', 'Transformer-|Block', 'Attention und ein kleines Netz, viele Male übereinander.'],
  koepfe: [2, 9, '24b', 'Mehrere Köpfe', 'Mehrmals Attention zugleich, jeder Kopf achtet auf etwas anderes.'],
  schleife: [0, 10, '27', 'Schreibschleife', 'Ein Wort wählen, anhängen, von vorn.'],
  mini: [1, 10, '30', 'Dein eigenes|Sprachmodell', 'Klein, aber mit allen Teilen der großen.'],
  test: [2, 10, '28b', 'Testdaten', 'Texte, die das Modell beim Üben nie gesehen hat.'],
  skal: [0, 11, '32b', 'Skalierungs-|gesetze', 'Größer hilft, aber jeder Schritt nach vorn wird teurer.'],
  gross: [1, 11, '34', 'Großes|Sprachmodell', 'Vortraining auf riesigen Textmengen.'],
  kv: [2, 11, '35', 'KV-Cache', 'Ein Zwischenspeicher für alles, was schon gelesen wurde.'],
  fein: [0, 12, '38', 'Feintuning', 'Üben mit Beispielgesprächen.'],
  rlhf: [1, 12, '39b', 'RLHF', 'Punkte sammeln für gute Antworten, aber an der Leine.'],
  exp: [2, 12, '36', 'Experten', 'Viele Spezialisten, von denen immer nur wenige arbeiten.'],
  cai: [0, 13, '40', 'Verfassung', 'Aufgeschriebene Grundsätze, nach denen eine KI Antworten prüft.'],
  denken: [1, 13, '41', 'Nachdenken|lernen', 'Belohnt wird, was am Ende stimmt. So entstehen lange Lösungswege.'],
  agent: [2, 13, '42', 'Agent', 'Ein Sprachmodell mit Werkzeugen in einer Schleife.'],
  innen: [0, 14, '43', 'Hineinschauen', 'Im Inneren nach Bedeutungen suchen.'],
  go: [2, 14, '49', 'AlphaGo', 'Bauchgefühl plus Suche.'],
  vit: [0, 15, '46', 'Bilder|als Tokens', 'Ein Bild wird in Kacheln geschnitten.'],
  echo: [1, 15, '26b', 'Transformer|(von oben)', 'Derselbe Block wie weiter oben, nur mit anderen Daten.', 'trafo'],
  whisper: [2, 15, '51b', 'Whisper', 'Hört Sprache und schreibt sie auf.'],
  clip: [0, 16, '46b', 'CLIP', 'Bilder und Texte landen am selben Ort.'],
  fold: [1, 16, '50', 'AlphaFold', 'Sagt die Form von Proteinen voraus.'],
  fourier: [2, 16, '51', 'Töne zerlegen', 'Findet heraus, welche Töne in einer Aufnahme stecken.'],
  faltung: [0, 17, '45', 'Faltung', 'Ein kleines Fenster gleitet über das Bild.'],
  diff: [1, 17, '47b', 'Bilder aus|Rauschen', 'Das Rauschen erraten und abziehen, immer wieder.'],
  euler: [2, 17, '48', 'Kleine Schritte|(Euler)', 'Bewegung nachrechnen, Schritt für Schritt.']
};
/* Pfeile auf der Karte: von, nach, Beschriftung */
const GP = [
  ['neuron', 'sig', 'Zahl wird zur Chance'], ['sig', 'fehler', 'mit der Wahrheit vergleichen'], ['fehler', 'gefaelle', 'wohin steigt er?'], ['gefaelle', 'schritt', 'zeigt die Richtung'], ['schritt', 'neuron', 'verbessert w und b'], ['rate', 'schritt', 'bestimmt die Länge'], ['gefaelle', 'gradient', 'eine für jeden Regler'], ['gradient', 'schritt', 'alle zugleich'],
  ['skalar', 'neuron', 'rechnet w·x aus'], ['vektor', 'skalar', 'zwei malnehmen'], ['vektor', 'matrix', 'wird verwandelt von'], ['matrix', 'schicht', 'rechnet alle zugleich'], ['schicht', 'netz', 'mehrere hintereinander'], ['relu', 'netz', 'erlaubt Kurven'], ['netz', 'rueck', 'einmal zurück'], ['rueck', 'gradient', 'liefert ihn'], ['rueck', 'adam', 'gibt Richtungen'], ['adam', 'netz', 'stellt Gewichte ein'],
  ['netz', 'softmax', 'gibt Punktzahlen'], ['e', 'softmax', 'macht alles positiv'], ['temp', 'softmax', 'schärft oder glättet'], ['e', 'ln', 'rückgängig machen'], ['softmax', 'kreuz', 'Chance des Richtigen'], ['ln', 'kreuz', 'misst Überraschung'], ['entropie', 'kreuz', 'ist die Untergrenze'], ['kreuz', 'wort', 'ist der Verlust'], ['tokens', 'wort', 'sind die Wörter'], ['bedingt', 'wort', 'wenn man die davor kennt'],
  ['tokens', 'embed', 'werden zu Vektoren'], ['embed', 'att', 'werden verglichen'], ['wort', 'att', 'braucht den Zusammenhang'], ['pos', 'att', 'sagt, was wo steht'], ['att', 'koepfe', 'mehrmals zugleich'], ['att', 'trafo', 'holt Infos'], ['rest', 'trafo', 'hält Altes fest'], ['koepfe', 'trafo', 'stecken darin'], ['trafo', 'mini', 'ist der Baustein'], ['mini', 'schleife', 'schreibt Wort für Wort'], ['test', 'mini', 'prüfen es ehrlich'],
  ['mini', 'gross', 'viel mehr Daten und Chips'], ['skal', 'gross', 'sagen, was Größe bringt'], ['kv', 'gross', 'spart Rechenzeit'], ['exp', 'gross', 'nur ein Teil rechnet'], ['gross', 'fein', 'lernt zu antworten'], ['fein', 'rlhf', 'danach: Vergleiche'], ['cai', 'rlhf', 'gibt Urteile'], ['rlhf', 'denken', 'Punkte für richtige Lösungen'], ['denken', 'agent', 'plant viele Schritte'], ['innen', 'denken', 'was passiert wirklich?'], ['go', 'denken', 'gleiche Idee: Belohnung'],
  ['echo', 'vit', 'liest Kacheln'], ['echo', 'whisper', 'hört zu'], ['echo', 'fold', 'vergleicht Stellen'], ['vit', 'clip', 'liefert Bildvektoren'], ['fourier', 'whisper', 'macht Ton zum Bild'], ['clip', 'diff', 'erklärt den Text'], ['faltung', 'diff', 'steckt im U-Netz'], ['euler', 'diff', 'führt zum Bild']
];
/* weite Verbindungen: erscheinen erst, wenn man einen Begriff antippt */
const GW = [
  ['skalar', 'att', 'misst, welche Wörter zusammenpassen'], ['softmax', 'att', 'macht daraus Anteile'], ['matrix', 'att', 'rechnet alle Wörter zugleich'], ['kreuz', 'fehler', 'ist der Fehler, wenn man auswählt'], ['sig', 'softmax', 'ist Softmax mit zwei Möglichkeiten'], ['netz', 'trafo', 'steckt als MLP in jedem Block'], ['temp', 'schleife', 'regelt, wie mutig geschrieben wird'], ['adam', 'mini', 'trainiert es'], ['vektor', 'embed', 'ist die Form, die jedes Wort bekommt'], ['skalar', 'clip', 'vergleicht Bild und Text'], ['skalar', 'faltung', 'rechnet in jedem Fenster'], ['skalar', 'fourier', 'vergleicht Aufnahme und Testton'], ['fehler', 'diff', 'vergleicht echtes und geratenes Rauschen'], ['schritt', 'euler', 'ist dieselbe Rechnung'], ['sig', 'rlhf', 'macht aus Punkten eine Gewinnchance'], ['schleife', 'agent', 'schreibt jeden seiner Schritte'], ['att', 'kv', 'braucht die alten Keys und Values'], ['embed', 'innen', 'Bedeutung ist auch innen eine Richtung'], ['kreuz', 'fein', 'bleibt der Verlust'], ['pos', 'vit', 'sagt, wo die Kachel lag']
];
function Gefuege(m, kann) {
  const K = Object.keys(GB), gut = k => kann(GB[k][2]); let alles = K.filter(gut).length === 0, wahl = null;
  const nah = k => GP.some(([a, b]) => (a === k && gut(b)) || (b === k && gut(a))), da = k => alles || gut(k) || nah(k), farbe = r => `var(--t${[1, 1, 1, 2, 2, 4, 4, 3, 3, 3, 3, 1, 1, 4, 4, 2, 2, 2][r]})`;
  m.innerHTML = `<h1>Wie alles zusammenhängt</h1><p class="lese" style="margin:12px 0 16px">${alles ? 'Hier wächst dein Netz aus Begriffen. Noch ist alles gestrichelt. Mit jeder Einheit wird mehr davon farbig.' : 'Farbig ist, was du schon kannst. Gestrichelt ist, was als Nächstes daran anknüpft.'} Tipp auf einen Begriff, um seine Verbindungen zu sehen.</p>${alles ? '' : '<div class="reihe"><button class="k f3" id="ga"></button></div>'}<div class="gef"><svg role="group" aria-label="Netz der Begriffe"></svg></div><div id="gi" aria-live="polite"></div>`;
  const svg = m.querySelector('.gef svg'), info = m.querySelector('#gi'), kn = m.querySelector('#ga'), RH = 128, BH = 54;
  const mal = () => {
    const W = Math.max(740, Math.min(980, m.querySelector('.gef').clientWidth)), BW = 142, sp = (W - BW - 4) / 2, P = k => [2 + BW / 2 + GB[k][0] * sp, 34 + GB[k][1] * RH], zeig = K.filter(da), H = 72 + RH * Math.max(...zeig.map(k => GB[k][1])), L = wahl ? [...GP, ...GW].filter(x => x[0] === wahl || x[1] === wahl) : [], nb = new Set(L.flat());
    let linien = '', worte = '';
    const rand = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], t = Math.min((BW / 2 + 5) / Math.abs(dx || 1e-9), (BH / 2 + 5) / Math.abs(dy || 1e-9)); return [p[0] + dx * t, p[1] + dy * t]; };
    GP.forEach(x => { const [a, b, t] = x; if (!da(a) || !da(b)) return; const p = P(a), q = P(b), A = rand(p, q), B = rand(q, p), beide = gut(a) && gut(b), an = L.includes(x), op = wahl && !an ? .25 : 1;
      linien += `<path d="M${A} L${B}" stroke="${an ? 'var(--acc)' : beide ? 'var(--apr)' : 'var(--mut)'}" stroke-width="${an ? 2.6 : beide ? 2 : 1.2}"${beide ? '' : ' stroke-dasharray="4 4"'} opacity="${op}" marker-end="url(#${an ? 'ga1' : beide ? 'ga2' : 'ga3'})"/>`;
      const w = t.split(' '), quer = p[1] === q[1], senk = p[0] === q[0], max = quer ? Math.floor((sp - BW - 6) / 6.9) : 15, Z = ['']; w.forEach(v => { const l = Z.length - 1; if (Z[l] && (Z[l] + ' ' + v).length > max) Z.push(v); else Z[l] += (Z[l] ? ' ' : '') + v; });
      const mx = (A[0] + B[0]) / 2 + (senk ? (GB[a][0] === 2 ? -9 : 9) : 0), my = (A[1] + B[1]) / 2 + (quer ? -7 - (Z.length - 1) * 15 : 5 - (Z.length - 1) * 7.5);
      worte += `<text class="gl" text-anchor="${senk ? GB[a][0] === 2 ? 'end' : 'start' : 'middle'}" opacity="${op}"${an ? ' style="fill:var(--acc)"' : ''}>${Z.map((z, i) => `<tspan x="${mx}" y="${my + i * 15}">${z}</tspan>`).join('')}</text>`; });
    L.filter(x => GW.includes(x) && da(x[0]) && da(x[1])).forEach(([a, b]) => { const p = P(a), q = P(b), s = p[0] === q[0] ? (p[0] < W / 2 - 9 ? -1 : 1) * 60 : 0, A = [p[0] + (s ? Math.sign(s) * BW / 2 : 0), p[1] + (s ? 0 : Math.sign(q[1] - p[1]) * BH / 2)], B = [q[0] + (s ? Math.sign(s) * (BW / 2 + 5) : 0), q[1] - (s ? 0 : Math.sign(q[1] - p[1]) * (BH / 2 + 5))]; linien += `<path d="M${A} C${A[0] + s * .9} ${A[1] + (q[1] - p[1]) * .35} ${B[0] + s * .9} ${B[1] - (q[1] - p[1]) * .35} ${B}" stroke="var(--acc)" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round" marker-end="url(#ga1)"/>`; });
    const kopf = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--${c})"/></marker>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.width = W + 'px'; svg.style.height = H + 'px';
    svg.innerHTML = `<defs>${kopf('ga1', 'acc')}${kopf('ga2', 'apr')}${kopf('ga3', 'mut')}</defs><g fill="none">${linien}</g>${worte}${zeig.map(k => { const [x, y] = P(k), g = gut(k), n = GB[k][3].split('|'); return `<g data-g="${k}" role="button" tabindex="0" aria-label="${GB[k][3].replace(/-\|(?=[a-z])/, '').replace('-|', '-').replace('|', ' ')}${g ? '' : ', noch nicht gelernt'}" opacity="${wahl && wahl !== k && !nb.has(k) ? .35 : 1}"><rect x="${x - BW / 2}" y="${y - BH / 2}" width="${BW}" height="${BH}" rx="9" fill="${g ? farbe(GB[k][1]) : 'var(--bg)'}" stroke="${wahl === k ? 'var(--acc)' : g ? 'none' : 'var(--mut)'}" stroke-width="${wahl === k ? 3 : 1.2}"${g || wahl === k ? '' : ' stroke-dasharray="4 4"'}/>${n.map((z, i) => `<text x="${x}" y="${y + 5 + (i - (n.length - 1) / 2) * 19}" text-anchor="middle" style="font-weight:${g ? 600 : 400}${g ? '' : ';fill:var(--mut)'}">${z}</text>`).join('')}</g>`; }).join('')}`;
    if (kn) kn.textContent = alles ? 'Nur zeigen, was ich kann' : 'Alles zeigen, was noch kommt';
    const name = k => GB[k][3].replace(/-\|(?=[a-z])/, '').replace('-|', '-').replace('|', ' ');
    info.className = wahl ? 'gi' : ''; info.innerHTML = wahl ? `<div class="gik"><strong>${name(wahl)}</strong><button class="k f3" data-zu aria-label="Schließen">Schließen</button></div><p>${GB[wahl][4]}</p><ul>${L.filter(x => da(x[0]) && da(x[1])).map(([a, b, t]) => `<li><b>${name(a)}</b> <span>${t} →</span> <b>${name(b)}</b></li>`).join('')}</ul><a class="k go" href="#e${GB[wahl][2]}">${gut(wahl) ? `Einheit ${NACHID[GB[wahl][2]].nr} noch einmal ansehen` : `Zur Einheit ${NACHID[GB[wahl][2]].nr}`}</a>` : '';
  };
  const tipp = k => { wahl = wahl === k ? null : k; mal(); if (!wahl) return; const b = svg.querySelector(`[data-g="${k}"]`).getBoundingClientRect(), t = info.getBoundingClientRect(); if (b.bottom + 90 > t.top || b.top < 0) scrollBy({ top: b.top - innerHeight * .2, behavior: 'smooth' }); };
  svg.onclick = e => { const g = e.target.closest('[data-g]'); if (g) tipp(g.dataset.g); else if (wahl) tipp(wahl); };
  svg.onkeydown = e => { const g = e.target.closest('[data-g]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const k = g.dataset.g; tipp(k); svg.querySelector(`[data-g="${k}"]`).focus(); } };
  info.onclick = e => { if (e.target.closest('[data-zu]')) tipp(wahl); };
  if (kn) kn.onclick = () => { alles = !alles; if (wahl && !da(wahl)) wahl = null; mal(); };
  mal(); const ro = new ResizeObserver(() => { if (!svg.isConnected) ro.disconnect(); else mal(); }); ro.observe(m.querySelector('.gef'));
}
