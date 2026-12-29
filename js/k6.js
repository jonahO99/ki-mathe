kapitel(6, 'Dein eigenes Sprachmodell');

/* Bigramm-Verlust auf den Testnamen, nur mit den Lernnamen gezählt (plus 1 pro Paar) */
let BIGL = 0;
const bigrammVerlust = () => { if (BIGL) return BIGL; const M = meinLM(), n = ABC.length, Z = ABC.map(() => Array(n).fill(1)); for (const w of M.lern) { let a = 0; for (const c of [...w, '·']) { Z[a][NR[c]]++; a = NR[c]; } } let L = 0, N = 0; for (const w of M.test) { let a = 0; for (const c of [...w, '·']) { L -= Math.log(Z[a][NR[c]] / Z[a].reduce((x, y) => x + y)); a = NR[c]; N++; } } return BIGL = L / N; };

einheit({
  v: 2, t: 'Aus Text werden Übungen', l: 'Ab jetzt baust du ein echtes Sprachmodell. Es soll Ortsnamen erfinden, die es nicht gibt, die aber echt klingen.',
  p: r`Aus **einem** Namen werden viele Übungen: Links steht, was das Modell sieht, rechts, was es vorhersagen soll. Der Punkt · bedeutet Anfang und Ende.

Blättere durch ein paar Namen. Wie viele Übungen liefert ein Name mit 6 Buchstaben?`,
  fig: {
    h: 400, s: { i: 77 }, knopf: [['Nächster Name', s => { s.i = (s.i + 41) % ORTE.length; }], ['Zufälliger Name', s => { s.i = Math.floor(Math.random() * ORTE.length); }]],
    zeig: (g, s) => { const w = [...ORTE[s.i]], n = Math.min(w.length, 10), m = Math.min(g.W - 70, 330); g.text(0, 18, 'Das Modell sieht', { c: 'mut' }); g.text(m + 20, 18, g.W < 420 ? 'Richtig' : 'Richtig wäre', { c: 'mut' }); for (let i = 0; i <= n; i++) { const y = 32 + i * 33; ['·', ...w].slice(0, i + 1).forEach((c, j) => { g.kasten(j * 29, y, 26, 27, { f: 't3' }); g.text(j * 29 + 13, y + 19, c, { a: 'middle' }); }); g.pfeil(m - 12, y + 14, m + 12, y + 14, { c: 'mut', w: 1.5 }); g.kasten(m + 24, y, 26, 27, { f: 't1' }); g.text(m + 37, y + 19, i < w.length ? w[i] : '·', { a: 'middle', b: 1 }); } },
    aus: s => `${gross(ORTE[s.i])}: ${ORTE[s.i].length} Buchstaben, <big>${ORTE[s.i].length + 1}</big> Übungen`
  },
  z: [[r`\cdot`, 'das Sonderzeichen für Anfang und Ende eines Namens'], ['`wort.slice(0, i)`', 'die ersten i Buchstaben von wort'], ['`text[i]`', 'der Buchstabe an Stelle i, gezählt ab 0']],
  f: r`In diesem Kapitel baust du dein eigenes Modell:

| Schritt | Einheit |
| Text in Übungen zerlegen | 28 |
| Die Bauteile zählen | 29 |
| Attention selbst schreiben | 29b |
| Trainieren, auf deinem iPad | 30 |
| Neue Namen schreiben lassen | 31 |

Unser Modell liest einzelne Buchstaben. Es kennt nur **31 Tokens**: 26 Buchstaben, ä, ö, ü, ß und das Zeichen ·.

Die Übungen entstehen von selbst: Man zeigt den Anfang eines Namens und fragt nach dem nächsten Buchstaben. **Der Text ist seine eigene Lösung.** Niemand muss Antworten aufschreiben.

Ein Name mit $n$ Buchstaben liefert $n + 1$ Übungen, denn auch das Ende muss man vorhersagen.`,
  b: r`Welche Übungen entstehen aus „ulm“?

1. sieht ·, richtig ist u
2. sieht ·u, richtig ist l
3. sieht ·ul, richtig ist m
4. sieht ·ulm, richtig ist · (Ende)

Drei Buchstaben, vier Übungen.`,
  her: [
    [r`Warum muss das Modell auch das **Ende** vorhersagen?`, r`Sonst wüsste es beim Schreiben nie, wann Schluss ist. Ein Name würde ewig weitergehen. Auch Chatbots haben so ein Zeichen: Wählen sie es, ist die Antwort fertig.`],
    [r`Welchen Verlust erwartest du **vor** dem Training? Es gibt 31 Tokens, und das Modell weiß noch nichts.`, r`Dann bekommt jedes Token ungefähr die Chance $\frac{1}{31}$. Die Strafe ist $-\ln\frac{1}{31} = \ln 31 \approx 3{,}43$. In Einheit 30 kannst du prüfen, ob dein Modell wirklich dort anfängt.`]
  ],
  a: [
    { id: 'n1', e: 1, g: R => { const w = ['bonn', 'essen', 'berlin', 'dresden', 'augsburg'][ganz(R, 0, 4)]; return { q: r`Wie viele Übungen liefert der Name „${w}“?`, a: w.length + 1, l: r`${w.length} Buchstaben und das Ende: ${w.length + 1} Übungen.` }; }, q: '', h: [r`$n + 1$`] },
    { id: 'n2', e: 1, q: r`Das Modell sieht „·hof“. Was ist hier die richtige Antwort, wenn der Name „hof“ heißt?`, o: ['h', 'f', '· (Ende)'], a: 2, h: ['Der Name ist schon komplett.'], l: 'Nach dem letzten Buchstaben kommt das Ende-Zeichen.' },
    { id: 'n3', e: 1, q: co(r`~text~ ist ~'·ulm·'~. Welche Nummer hat das m? (Computer zählen ab 0.)`), a: 3, h: ['· ist Nummer 0, u ist Nummer 1.'], l: '· 0, u 1, l 2, m 3.', r: () => '·ulm·'.indexOf('m') },
    { id: 'o28_0', q: co(r`Schreib die Zerlegung als Code. ~wort.slice(0, i)~ liefert die ersten i Buchstaben. Das Ergebnis ist eine Liste von Paaren ~[was man sieht, was richtig wäre]~.`), code: { start: `function uebungen(wort) {
  const text = '·' + wort + '·';
  const liste = [];
  for (let i = 1; i < text.length; i++) {
    liste.push([___, ___]);
  }
  return liste;
}`, loesung: `function uebungen(wort) {
  const text = '·' + wort + '·';
  const liste = [];
  for (let i = 1; i < text.length; i++) {
    liste.push([text.slice(0, i), text[i]]);
  }
  return liste;
}`, tests: [["uebungen('ulm')", [['·', 'u'], ['·u', 'l'], ['·ul', 'm'], ['·ulm', '·']]], ["uebungen('hof').length", 4]] }, h: ['Bei i = 1 soll man nur „·“ sehen, und richtig ist der Buchstabe an Stelle 1.', '`text.slice(0, i)` und `text[i]`'], l: 'Genau so werden auch die Billionen Tokens zerlegt, mit denen große Modelle trainieren.' },
    { id: 'n4', k: 1, q: r`Ein Text mit 1 Million Tokens wird in Stücke von je 1000 Tokens geschnitten. Jedes Stück liefert 999 Übungen, denn das letzte Token hat kein Ziel mehr. Wie viele Übungen sind es zusammen?`, a: 999000, h: ['Wie viele Stücke gibt es?'], l: r`$1000 \cdot 999 = 999\,000$. Verloren geht also nur ein Tausendstel.`, r: () => 1e6 / 1000 * 999 }
  ]
});

einheit({
  id: '28b', v: 2, t: 'Stapel und Testdaten', l: 'Man lernt aus wenigen Beispielen auf einmal. Und man legt ein paar beiseite, um ehrlich zu bleiben.',
  p: r`Der wahre Gradient zeigt genau nach rechts (dünne Linie). Ein kleiner Stapel kennt ihn nur ungefähr. Jeder Pfeil ist ein Versuch mit einem neuen zufälligen Stapel.

Mach den Stapel größer. Wie viel ruhiger werden die Pfeile, wenn der Stapel **viermal** so groß ist?`,
  fig: {
    h: 320, x: [-1, 5], y: [-3, 3], s: { e: 0, z: 1 }, ctl: [['e', 'Größe des Stapels', 0, 6, 1, e => 2 ** e]], knopf: [['Neue Stapel ziehen', s => { s.z++; }]],
    zeig: (g, s) => { const R = Zufall(s.z * 101), n = () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R()), f = 1.3 / Math.sqrt(2 ** s.e); g.linie(0, 0, 5, 0, { c: 'mut', d: 1, w: 1.5 }); for (let i = 0; i < 14; i++) g.pfeil(0, 0, 3 + f * n(), f * n(), { c: i ? 'apr' : 'acc', w: 2, o: i ? .75 : 1 }); g.pt(3, 0, { c: 'ink', r: 5 }); },
    aus: s => `Stapel mit ${2 ** s.e} ${s.e ? 'Beispielen' : 'Beispiel'}, typischer Fehler: <big>${zahl(100 / Math.sqrt(2 ** s.e), 0)} %</big> vom Fehler eines einzelnen Beispiels`,
    ziel: ['Ziel: Der Fehler soll auf die Hälfte sinken.', s => s.e === 2, 'Genau: Dafür brauchst du 4 Beispiele statt 1.']
  },
  z: [['B', 'die Größe des Stapels (englisch „batch“)'], [r`\sqrt B`, 'die Wurzel daraus']],
  f: r`**Stapel.** Alle Daten auf einmal durchzurechnen dauert zu lange. Darum nimmt man für jeden Schritt nur einen zufälligen Stapel, bei uns 32 Namen, und bildet den Durchschnitt der Gradienten.

Je größer der Stapel, desto genauer der Gradient. Aber es lohnt sich immer weniger:

$$\text{Fehler} \sim \frac{1}{\sqrt B}$$

Das heißt: Für den **halben** Fehler braucht man den **vierfachen** Stapel.

**Testdaten.** Etwa 10 % der Namen legen wir beiseite. Aus ihnen lernt das Modell nie. An ihnen prüfen wir, ob es etwas verstanden hat oder nur auswendig lernt. Es ist wie eine Klausur mit neuen Aufgaben.`,
  b: r`Ein Stapel hat 16 Beispiele. Du willst nur noch ein Drittel des Fehlers.

1. $\sqrt B$ muss dreimal so groß werden.
2. Dafür muss $B$ selbst $3^2 = 9$-mal so groß werden.
3. $16 \cdot 9 = 144$ Beispiele`,
  her: [
    [r`Warum wird ein Durchschnitt aus mehreren Beispielen überhaupt genauer?`, r`Jedes Beispiel liegt zufällig daneben, mal in die eine, mal in die andere Richtung. Beim Mitteln hebt sich vieles davon auf. Wie beim Würfeln: Ein Wurf sagt wenig, der Durchschnitt aus 100 Würfen liegt nah an 3,5.`],
    [r`Wäre es dann nicht am besten, immer alle Daten zu nehmen?`, r`Nein. Viermal so viel Rechnen bringt nur doppelte Genauigkeit. In derselben Zeit könnte man vier ungefähre Schritte machen, und die bringen einen meist weiter.`]
  ],
  merk: [['Fehler beim Stapel', r`\text{Fehler} \sim \frac{1}{\sqrt B}`, 'Vierfacher Stapel, halber Fehler.']],
  a: [
    { id: 'n1', e: 1, q: r`Drei Beispiele liefern für einen Regler die Gradienten 2, 4 und 3. Welchen Gradienten benutzt der Stapel?`, a: 3, h: ['Durchschnitt bilden.'], l: r`$\frac{2 + 4 + 3}{3} = 3$`, r: () => (2 + 4 + 3) / 3 },
    { id: 'n2', e: 1, q: r`Wofür sind Testdaten da?`, o: ['Damit das Modell mehr Übungen hat.', 'Um zu prüfen, ob es auch Neues kann.', 'Damit das Training schneller geht.'], a: 1, h: ['Lernt das Modell aus ihnen?'], l: 'Das Modell sieht sie beim Lernen nie. Nur so ist die Prüfung ehrlich.' },
    { id: 'o28_1', g: R => { const f = ganz(R, 2, 6), B = [16, 32, 64][ganz(R, 0, 2)]; return { q: r`Dein Stapel hat ${B} Namen. Der Zufallsfehler im Gradienten soll auf $\frac{1}{${f}}$ sinken. Wie viele Namen brauchst du?`, a: B * f * f, l: r`Der Fehler sinkt mit $\frac{1}{\sqrt B}$. Man braucht den Faktor ${f}² = ${f * f}: $${B} \cdot ${f * f} = ${B * f * f}$.` }; }, q: '', h: [r`$\frac{1}{\sqrt{B}}$ soll kleiner werden. Was muss mit $B$ passieren?`] },
    { id: 'o28_2', q: r`Das Modell sagt Testnamen viel schlechter voraus als Lernnamen. Was ist passiert?`, o: ['Es hat zu wenig trainiert.', 'Es hat auswendig gelernt.', 'Die Lernrate ist zu klein.'], a: 1, h: ['Auf den Lernnamen ist es ja gut.'], l: 'Das heißt **Überanpassung** (Overfitting). Du wirst es in Einheit 30 live beobachten.' },
    { id: 'n3', k: 1, q: r`Ein Stapel wächst von 32 auf 512 Beispiele. Durch welche Zahl wird der Fehler ungefähr geteilt?`, a: 4, h: [r`Um welchen Faktor ist $B$ gewachsen?`, r`$\sqrt{16}$`], l: r`$512 : 32 = 16$ und $\sqrt{16} = 4$.`, r: () => Math.sqrt(512 / 32) }
  ]
});

const TEILE = [['Embedding', 31 * 32, '31 × 32'], ['Position', 18 * 32, '18 × 32'], ['Attention', 4 * 32 * 32, '4-mal 32 × 32'], ['MLP', 2 * 32 * 96, '2-mal 32 × 96'], ['Ausgang', 32 * 31, '32 × 31']];
einheit({
  v: 2, t: 'Der Bauplan deines Modells', kurz: 'Der Bauplan', l: 'Fünf Teile, zusammen 12 800 Zahlen. Du zählst jede einzelne nach.',
  p: r`Das sind die fünf Teile deines Modells. Tipp auf ein Teil und schau nach, wozu es da ist.

Welches Teil braucht die meisten Parameter? Hättest du das gedacht?`,
  fig: {
    h: 250, s: { i: 0, w: [0] }, tipp: (s, x, y) => { const i = Math.floor((y - 6) / 48); if (i >= 0 && i < 5) { s.i = i; if (!s.w.includes(i)) s.w = [...s.w, i]; } },
    zeig: (g, s) => { g.kasten(0, 8 + s.i * 48, g.W, 44, { f: 't4', rx: 6 }); g.balken(TEILE.map(([t, n], i) => [' ' + t, n / 6144, n.toLocaleString('de-DE') + ' ', i === s.i ? 'acc' : 'apr2']), { y: 6, h: 48, n: 100, r: 62, x: 4, b: g.W - 8 }); },
    aus: s => `<strong>${TEILE[s.i][0]}</strong> (${TEILE[s.i][2]}): ${['Jeder der 31 Buchstaben bekommt einen Vektor mit 32 Zahlen.', 'Jede der 18 möglichen Stellen im Wort bekommt auch einen Vektor.', 'Die vier Matrizen für Frage, Schild, Inhalt und das Mischen der Köpfe.', 'Das kleine Netz: erst von 32 auf 96 Zahlen, dann zurück auf 32.', 'Macht aus dem letzten Vektor eine Punktzahl für jeden Buchstaben.'][s.i]}`,
    ziel: ['Ziel: Schau dir alle fünf Teile an.', s => s.w.length > 4, 'Gesehen. Fast die Hälfte steckt im MLP, bei großen Modellen ist es oft noch mehr.']
  },
  z: [[r`31 \times 32`, '31 Zeilen, 32 Spalten'], ['d', 'die Breite, bei uns 32'], [r`\text{MLP}`, 'das kleine Netz, das über jeden Buchstaben einzeln nachdenkt']],
  f: r`Dein Modell hat 31 Tokens, die Breite $d = 32$, vier Köpfe und einen Block. Du kennst alle Teile aus Kapitel 5:

| Teil | Form | Wozu? |
| Embedding | $31 \times 32$ | Buchstabe wird Vektor |
| Position | $18 \times 32$ | an welcher Stelle steht er? |
| Attention | 4-mal $32 \times 32$ | auf andere Buchstaben schauen |
| MLP | $32 \times 96$ und $96 \times 32$ | nachdenken |
| Ausgang | $32 \times 31$ | Vektor wird Punktzahlen |

Wie viele Zahlen in einer Matrix stehen, weißt du: Zeilen mal Spalten.

**Das ist kein Spielzeug-Nachbau.** Große Sprachmodelle haben im Kern denselben Aufbau, nur mit mehr Blöcken, mehr Breite und viel mehr Daten.`,
  b: r`Wie viele Zahlen stehen im MLP?

1. Erste Matrix: $32 \cdot 96 = 3072$
2. Zweite Matrix: $96 \cdot 32 = 3072$
3. Zusammen: $6144$`,
  her: [
    [r`Ein Wort hat $n$ Buchstaben, jeder ist ein Vektor mit 32 Zahlen. Welche Form hat das Wort als Matrix, und welche Form kommt nach der Attention heraus?`, r`Vorher $n \times 32$, nachher wieder $n \times 32$. Jeder Buchstabe bekommt einen neuen Vektor derselben Länge. Nur deshalb kann man das Ergebnis zum alten Vektor dazuschreiben und viele Blöcke stapeln.`],
    [r`Die Länge $n$ des Wortes kommt in keiner Matrix vor, außer bei der Position. Was heißt das?`, r`Dieselben Parameter passen für kurze und lange Wörter. Mehr Text braucht mehr Rechenzeit, aber keine neuen Parameter.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Wie viele Zahlen stehen in **einer** Matrix der Form $32 \times 32$?`, a: 1024, h: ['Zeilen mal Spalten.'], l: r`$32 \cdot 32 = 1024$`, r: () => 32 * 32 },
    { id: 'n2', e: 1, q: r`Die Attention hat vier solche Matrizen. Wie viele Zahlen sind das?`, a: 4096, h: [r`$4 \cdot 1024$`], l: r`$4 \cdot 1024 = 4096$`, r: () => 4 * 32 * 32 },
    { id: 'n3', e: 1, q: r`Welches Teil sorgt dafür, dass „an“ und „na“ verschieden sind?`, o: ['das Embedding', 'die Position', 'der Ausgang'], a: 1, h: ['Es geht um die Reihenfolge.'], l: 'Nur die Position verrät, welcher Buchstabe wo steht.' },
    { id: 'o29_0', q: r`Wie viele Parameter hat dein Modell insgesamt? Rechne die Tabelle durch.`, a: 12800, h: [r`$31 \cdot 32 = 992$, $18 \cdot 32 = 576$, …`, r`Attention: $4 \cdot 32 \cdot 32 = 4096$. MLP: $2 \cdot 32 \cdot 96 = 6144$.`], l: r`$992 + 576 + 4096 + 6144 + 992 = 12\,800$. GPT-3 hat knapp 14 Millionen Mal so viele.`, r: () => MiniLM().anzahl },
    { id: 'n4', k: 1, q: r`Du verdoppelst die Breite von 32 auf 64 (das MLP wächst mit: 64 auf 192). Wie viele Parameter haben Attention und MLP dann zusammen?`, a: 40960, h: [r`Vorher: $4096 + 6144 = 10\,240$`, r`Beide wachsen mit $d^2$.`], l: r`$10\,240 \cdot 4 = 40\,960$`, r: () => 4 * 64 * 64 + 2 * 64 * 192 }
  ]
});

const LMSAETZE = ['heidelberg', 'neustadt', 'rheinfelden', 'schweinfurt', 'bremerhaven'];
einheit({
  id: '29b', v: 2, t: 'Attention selbst schreiben', kurz: 'Attention als Code', l: 'Die berühmte Formel als Programm. Du setzt sie aus drei kleinen Stücken zusammen.',
  p: r`Das ist dein Modell von innen: Welche Buchstaben schaut es an, um den nächsten vorherzusagen? Jede Zeile ist eine Stelle im Wort.

Vor dem Training ist noch alles gleichmäßig verwaschen. **Merk dir das Bild** und komm nach Einheit 30 noch einmal hierher.`,
  fig: {
    h: 380, s: { k: 0, w: 0 }, knopf: [['Nächster Kopf', s => { s.k = (s.k + 1) % 4; }], ['Anderes Wort', s => { s.w = (s.w + 1) % LMSAETZE.length; }]],
    zeig: (g, s) => { const w = LMSAETZE[s.w], { blick } = meinLM().weiter(w, 1), n = blick.n, b = Math.min(48, (g.W - 40) / n), h = 340 / n; const A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => blick.G[(s.k * n + i) * n + j])), N = ['·', ...w]; g.tafel(A, 30, 28, { b, h, max: 1, leer: 1, zeilen: N, spalten: N }); },
    aus: s => `Kopf ${s.k + 1} von 4, Modell nach <big>${meinLM().n}</big> Lernschritten`
  },
  z: [['`punkt(a, b)`', 'fertige Funktion für das Skalarprodukt'], ['`softmax(z)`', 'fertige Funktion für Softmax'], ['`K.map(k => …)`', 'macht etwas mit jedem Eintrag k der Liste K und sammelt die Ergebnisse'], ['`? :`', '`frage ? a : b` heißt: wenn ja, nimm a, sonst b']],
  f: r`Für **einen** Buchstaben sind es drei Zeilen Code, eine pro Schritt aus Einheit 23 und 23b:

~~~
const punkte = K.map(k => punkt(q, k) / wurzel);  // Frage trifft Schilder
const a = softmax(punkte);                        // Anteile
neu = a[0] * V[0] + a[1] * V[1] + ...             // mischen
~~~

Die letzte Zeile ist noch kein echter Code. Dafür braucht man eine Schleife, weil $V$ aus Vektoren besteht.

Dazu kommt die Maske: Ist Buchstabe $j$ später dran als Buchstabe $i$, wird seine Punktzahl $-\infty$. In JavaScript heißt das ~-Infinity~.`.replace(/~~~/g, '```').replace(/~/g, '`'),
  b: r`Was macht ~[1, 2, 3].map(x => x * 10)~?

1. Es nimmt nacheinander 1, 2 und 3.
2. Jede Zahl wird mal 10 genommen.
3. Heraus kommt die neue Liste ~[10, 20, 30]~.

Und ~5 > 3 ? 'ja' : 'nein'~ ergibt ~'ja'~, weil 5 größer als 3 ist.`.replace(/~/g, '`'),
  her: [
    [r`Wie sieht das Mischen als echter Code aus? Fang mit einem Ergebnis voller Nullen an.`, r`Für jeden Buchstaben $j$ und jede Stelle $l$ im Vektor zählt man dazu:

~~~
for (let j = 0; j < V.length; j++)
  for (let l = 0; l < neu.length; l++)
    neu[l] += a[j] * V[j][l];
~~~

Die äußere Schleife geht durch die Buchstaben, die innere durch die Zahlen im Vektor.`.replace(/~~~/g, '```')],
    [r`Muss man auch den Rückweg selbst programmieren?`, r`In der Praxis nicht. Werkzeuge wie PyTorch machen das automatisch, so wie dein kleiner Autograd aus Einheit 13b. Diese App rechnet den Rückweg deines Modells mit genau denselben Regeln aus Kapitel 3.`]
  ],
  a: [
    { id: 'n1', e: 1, q: co(r`Schreib nur den ersten Schritt: die Punktzahlen. Teile jedes Skalarprodukt durch ~wurzel~.`), code: { start: `const punkt = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);

function punktzahlen(q, K) {
  const wurzel = Math.sqrt(q.length);
  return K.map(k => ___ / ___);
}`, loesung: `const punkt = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
function punktzahlen(q, K) {
  const wurzel = Math.sqrt(q.length);
  return K.map(k => punkt(q, k) / wurzel);
}`, tests: [['punktzahlen([1, 1, 1, 1], [[2, 2, 2, 2], [1, 0, 1, 0]])', [4, 1]], ['punktzahlen([3], [[2], [5]])', [6, 15]]] }, h: ['Das Skalarprodukt von q und k ist `punkt(q, k)`.'], l: 'Ein Skalarprodukt pro Schild.' },
    { id: 'n2', e: 1, q: co(r`Jetzt die Maske für eine Zeile. ~i~ ist die Nummer des Buchstabens, der gerade schaut, ~j~ die Nummer des Angeschauten.`), code: { start: `function maskiere(punkte, i) {
  return punkte.map((p, j) => ___ > ___ ? -Infinity : p);
}`, loesung: `function maskiere(punkte, i) {
  return punkte.map((p, j) => j > i ? -Infinity : p);
}`, tests: [['maskiere([5, 6, 7], 1).map(x => x > -1000)', [true, true, false]], ['maskiere([5, 6, 7], 2)', [5, 6, 7]]] }, h: ['Verboten ist die Zukunft: Der Angeschaute kommt später als der Schauende.'], l: '`j > i` heißt: j liegt in der Zukunft.' },
    { id: 'n3', q: co(r`Und das Mischen: ~a~ sind die Gewichte, ~V~ die Inhalte.`), code: { start: `function mische(a, V) {
  const neu = V[0].map(() => 0);   // lauter Nullen
  for (let j = 0; j < V.length; j++)
    for (let l = 0; l < neu.length; l++)
      neu[l] += ___ * ___;
  return neu;
}`, loesung: `function mische(a, V) {
  const neu = V[0].map(() => 0);
  for (let j = 0; j < V.length; j++)
    for (let l = 0; l < neu.length; l++)
      neu[l] += a[j] * V[j][l];
  return neu;
}`, tests: [['mische([0.5, 0.5], [[4, 2], [0, 6]])', [2, 4]], ['mische([0, 1], [[4, 2], [7, 8]])', [7, 8]]] }, h: ['Das Gewicht von Buchstabe j ist `a[j]`. Die l-te Zahl seines Inhalts ist `V[j][l]`.'], l: 'Damit hast du alle drei Stücke.' },
    { id: 'o29_1', k: 1, q: co(r`Jetzt die ganze Attention mit Maske, ohne Lücken. ~Q~, ~K~, ~V~ sind Tafeln mit einer Zeile pro Token. Gib die Tafel der neuen Vektoren zurück. ~punkt~ und ~softmax~ sind da.`), code: { start: `const punkt = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const softmax = z => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };

function attention(Q, K, V) {
  const wurzel = Math.sqrt(Q[0].length);
  return Q.map((q, i) => {
    // 1. Punkte für alle Tokens j (Zukunft: -Infinity)
    // 2. Softmax
    // 3. Values gewichtet addieren und zurückgeben

  });
}`, loesung: `const punkt = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const softmax = z => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };

function attention(Q, K, V) {
  const wurzel = Math.sqrt(Q[0].length);
  return Q.map((q, i) => {
    const punkte = K.map((k, j) => j > i ? -Infinity : punkt(q, k) / wurzel);
    const a = softmax(punkte);
    return V[0].map((_, l) => {
      let s = 0;
      for (let j = 0; j < V.length; j++) s += a[j] * V[j][l];
      return s;
    });
  });
}`, tests: [['attention([[0], [0]], [[1], [1]], [[2, 4], [6, 0]])', [[2, 4], [4, 2]]], ['attention([[1], [1]], [[0], [Math.log(3)]], [[0], [8]])', [[0], [6]]], ['attention([[0, 0], [0, 0], [0, 0]], [[1, 2], [3, 4], [5, 6]], [[3], [6], [9]])', [[3], [4.5], [6]]]] }, h: ['Punkte: `K.map((k, j) => j > i ? -Infinity : punkt(q, k) / wurzel)`', 'Der neue Vektor hat so viele Zahlen wie ein Value: `V[0].map((_, l) => …)` geht alle Stellen l durch.', 'Für jede Stelle l: Summe über j von `a[j] * V[j][l]`.'], l: 'Das ist die Formel aus dem berühmtesten KI-Aufsatz der letzten Jahre, in deinen eigenen Worten.' }
  ]
});

einheit({
  v: 2, t: 'Training', l: 'Jetzt wird es ernst. 12 800 Zahlen, echte Gradienten, auf deinem eigenen Gerät.',
  p: r`Drück auf **Trainieren**. Unten entstehen dabei laufend neue Ortsnamen.

Beobachte beide Kurven: Beere ist der Verlust auf den Lernnamen, Aprikose der auf den Testnamen, die das Modell nie gesehen hat. Was passiert nach etwa 150 bis 250 Schritten? Lass es ruhig weiterlaufen.`,
  fig: {
    h: 400, s: { w: [] }, lauf: ['Trainieren', s => { const M = meinLM(), t = performance.now(); if (!M.verlauf.length) M.miss(); do { M.schritt(32, .004); if (M.n % (M.n < 100 ? 10 : 25) === 0) { M.miss(); s.w = [1, 2, 3, 4].map(() => gross(M.schreib('', .8))); lmSichern(); } } while (performance.now() - t < 40 && M.n % 25); return M.n < 3000; }],
    knopf: [['Zum besten Stand zurück', s => { meinLM().zurueck(); lmSichern(); s.w = [1, 2, 3, 4].map(() => gross(meinLM().schreib('', .8))); }], ['Von vorn', s => { MEIN = MiniLM({ saat: Math.floor(Math.random() * 1e6) }); s.w = []; lmSichern(); }]],
    zeig: (g, s) => { const M = meinLM(), V = M.verlauf, n = Math.max(300, M.n), X = i => 40 + (g.W - 56) * i / n, Y = v => 14 + 290 * (3.6 - Math.min(3.6, v)) / 2.8; for (const v of [1, 1.5, 2, 2.5, 3, 3.5]) { g.linie(40, Y(v), g.W - 16, Y(v), { c: 'line', w: 1 }); g.text(32, Y(v) + 5, zahl(v, 1), { a: 'end', c: 'mut', fs: 13 }); } const B = bigrammVerlust(); g.linie(40, Y(B), g.W - 16, Y(B), { c: 'mut', w: 1.5, d: 1 }); g.text(g.W - 18, Y(B) - 7, 'nur Paare zählen (Einheit 22)', { a: 'end', c: 'mut', fs: 13 }); g.weg(V.map(v => [X(v[0]), Y(v[1])]), { c: 'acc', w: 3 }); g.weg(V.map(v => [X(v[0]), Y(v[2])]), { c: 'apr', w: 3 }); if (M.best) g.pt(X(M.best.n), Y(M.best.b), { c: 'apr', r: 6 }); g.text(g.W - 16, 326, `${n} Schritte`, { a: 'end', c: 'mut', fs: 13 }); s.w.forEach((w, i) => g.text(40 + (i % 2) * (g.W - 56) / 2, 352 + 32 * (i >> 1), w, { fs: 21, se: 1, c: 'acc' })); },
    aus: () => { const M = meinLM(), v = M.verlauf[M.verlauf.length - 1]; return v ? `Schritt ${M.n}, Lernnamen <big>${zahl(v[1])}</big>, Testnamen <big>${zahl(v[2])}</big>` : 'Noch kein Schritt gemacht.'; },
    ziel: ['Ziel: Testverlust unter 2,3', () => { const M = meinLM(); return M.best && M.best.b < 2.3; }, 'Geschafft. Dein Modell sagt Buchstaben in Namen voraus, die es noch nie gesehen hat.']
  },
  z: [[r`\text{Lernverlust}`, 'der Fehler auf den Namen, mit denen geübt wird'], [r`\text{Testverlust}`, 'der Fehler auf Namen, die das Modell nie gesehen hat']],
  f: r`Ein Trainingsschritt besteht nur aus Dingen, die du kennst:

1. Einen zufälligen Stapel von 32 Namen holen (Einheit 28b)
2. Vorwärts: Punktzahlen für jede Stelle ausrechnen (Kapitel 5)
3. Verlust messen: Kreuzentropie (Einheit 18b)
4. Rückwärts: Gradienten ausrechnen (Einheiten 19 und 13b)
5. Alle Regler ein Stück verschieben, mit Adam (Einheit 14b)

### Was die Kurven erzählen

Am Anfang fallen **beide**: Das Modell lernt, wie deutsche Namen klingen. Dann trennen sie sich. Der Lernverlust sinkt weiter, der Testverlust **steigt**. Ab da lernt das Modell einzelne Namen auswendig. Das heißt **Überanpassung** (englisch *overfitting*).

Dagegen hilft:

- **früh aufhören**, also den Stand mit dem kleinsten Testverlust behalten
- mehr Daten
- ein kleineres Modell`,
  b: r`Ein Training zeigt diese Testverluste: nach 100 Schritten 2,5, nach 200 Schritten 2,2, nach 300 Schritten 2,3, nach 400 Schritten 2,6. Welchen Stand behält man?

1. Der kleinste Wert ist 2,2.
2. Er kam nach 200 Schritten. Diesen Stand behält man, auch wenn der Lernverlust danach noch weiter sinkt.`,
  her: [
    [r`Dein Modell hat 12 800 Regler, aber die Lernnamen haben zusammen nur etwa 5000 Buchstaben. Warum lernt es da fast zwangsläufig auswendig?`, r`Es gibt mehr Regler als Übungen. Das Modell hat genug Platz, um sich jeden Namen einzeln zu merken. Bei großen Sprachmodellen ist es umgekehrt: Llama 3 hat 405 Milliarden Parameter und lernte aus über 15 **Billionen** Tokens, also fast 40 Tokens pro Parameter.`],
    [r`Warum fängt die Kurve bei etwa 3,4 an?`, r`Am Anfang rät das Modell. Bei 31 gleich wahrscheinlichen Tokens ist der Verlust $\ln 31 \approx 3{,}43$.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Lernverlust 1,2 und Testverlust 1,3. Was sagt das?`, o: ['Alles gut, das Modell kann auch Neues.', 'Das Modell lernt auswendig.', 'Das Modell hat noch gar nichts gelernt.'], a: 0, h: ['Liegen die beiden Zahlen nah beieinander?'], l: 'Beide sind fast gleich klein. So soll es sein.' },
    { id: 'o30_2', e: 1, q: r`Der Lernverlust ist 1,0, der Testverlust 3,0. Was hilft am ehesten?`, o: ['noch länger trainieren', 'mehr Daten, ein kleineres Modell oder früher aufhören', 'eine größere Lernrate'], a: 1, h: ['Welches Problem zeigt die Lücke zwischen den beiden Zahlen?'], l: 'Die Lücke bedeutet Überanpassung. Länger trainieren macht sie nur größer.' },
    { id: 'n2', e: 1, q: r`Die Lernrate ist 0,1 und der Gradient eines Reglers 0,5. Der Regler steht auf 2. Wo steht er nach einem einfachen Schritt (ohne Adam)?`, a: 1.95, h: ['Neuer Wert = alter Wert minus Lernrate mal Gradient.'], l: r`$2 - 0,1 \cdot 0,5 = 1,95$`, r: () => 2 - .1 * .5 },
    { id: 'o30_0', q: r`Dein Testverlust ist $2,2$. Zwischen wie vielen gleich wahrscheinlichen Buchstaben schwankt das Modell im Schnitt?`, a: 9.03, tol: .06, h: [r`Perplexität (Einheit 18b)`, r`$e^{2,2}$`], l: r`$e^{2,2} \approx 9,0$ statt 31 am Anfang.`, r: () => Math.exp(2.2) },
    { id: 'o30_3', k: 1, k: 1, q: co(r`Trainiere selbst ein Sprachmodell, ganz von Hand. ~Z~ ist eine Tafel mit Logits: ~Z[a][b]~ gehört zu „nach a kommt b“. Für jedes Paar ~[a, b]~ gilt nach Einheit 19: Der Gradient der Zeile ~Z[a]~ ist $\vec p - \vec y$. Mach pro Durchgang für jedes Paar einen Schritt mit Lernrate ~eta~ und gib am Ende ~Z~ zurück.`), code: { start: `const softmax = z => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };

function trainiere(paare, V, durchgaenge, eta) {
  // V x V Nullen
  const Z = Array.from({ length: V }, () => Array(V).fill(0));

  // hier kommt dein Training hin

  return Z;
}

// a = 0, b = 1, c = 2. Auf a folgt zweimal b und einmal c.
const paare = [[0, 1], [1, 0], [0, 1], [1, 0], [0, 2]];
const chancen = softmax(trainiere(paare, 3, 3000, 0.01)[0]);
console.log(chancen);
const grob = chancen.map(p => Math.round(p * 20) / 20);`, loesung: `const softmax = z => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };
function trainiere(paare, V, durchgaenge, eta) {
  const Z = Array.from({ length: V }, () => Array(V).fill(0));
  for (let n = 0; n < durchgaenge; n++) {
    for (const [a, b] of paare) {
      const p = softmax(Z[a]);
      for (let i = 0; i < V; i++) {
        const y = i === b ? 1 : 0;
        Z[a][i] -= eta * (p[i] - y);
      }
    }
  }
  return Z;
}
const paare = [[0, 1], [1, 0], [0, 1], [1, 0], [0, 2]];
const chancen = softmax(trainiere(paare, 3, 3000, 0.01)[0]);
const grob = chancen.map(p => Math.round(p * 20) / 20);`, tests: [['trainiere([[0, 1]], 2, 1, 1)', [[-.5, .5], [0, 0]]], ['grob', [0, .65, .35]]] }, h: ['Zwei Schleifen ineinander: außen `for (let n = 0; n < durchgaenge; n++)`, innen `for (const [a, b] of paare)`.', 'Innen zuerst `const p = softmax(Z[a]);`', 'Dann für jedes i: `Z[a][i] -= eta * (p[i] - (i === b ? 1 : 0));`'], l: 'Heraus kommen (fast) 0, 2/3 und 1/3, genau die ausgezählten Häufigkeiten. Der Beweis aus Einheit 22 stimmt also, und du hast gerade zum ersten Mal ein Sprachmodell komplett selbst trainiert.' }
  ],
  q: ['[Grattafiori u. a., The Llama 3 Herd of Models (2024)](https://arxiv.org/abs/2407.21783)']
});

const entr = p => -[p, 1 - p].reduce((s, x) => s + (x > 0 ? x * Math.log(x) : 0), 0);
einheit({
  id: '30b', v: 2, t: 'Warum der Fehler nie null wird', kurz: 'Entropie', l: 'Selbst ein perfektes Modell wird überrascht. Wie sehr, kann man ausrechnen.',
  p: r`Eine Münze zeigt Kopf mit der Chance $q$. Du kennst $q$ ganz genau und sollst trotzdem den nächsten Wurf vorhersagen.

Verändere $q$. Bei welcher Münze wirst du im Schnitt am stärksten überrascht? Wann gar nicht?`,
  fig: {
    h: 320, x: [0, 1], y: [0, .8], s: { q: .8 }, ctl: [['q', 'Chance für Kopf q', 0, 1, .05]],
    zeig: (g, s) => { g.achsen('q', 'Überraschung im Schnitt'); g.skala([.25, .5, .75], [.2, .4, .6]); g.kurve(entr, { c: 'acc' }); g.linie(s.q, 0, s.q, entr(s.q), { c: 'mut', d: 1, w: 1.5 }); g.pt(s.q, entr(s.q), { c: 'apr', r: 9 }); },
    aus: s => `Entropie <big>${zahl(entr(s.q))}</big>`,
    ziel: ['Ziel: Finde die Münze, die am schwersten vorherzusagen ist.', s => Math.abs(s.q - .5) < .001, r`Genau, die faire Münze. Ihre Entropie ist $\ln 2 \approx 0,69$.`]
  },
  z: [['q_i', 'die **wahre** Chance von Möglichkeit i'], ['H', 'die Entropie: die Überraschung, die sich nicht vermeiden lässt']],
  f: r`Nach „B“ könnte Berlin kommen, Bonn oder Bremen. Selbst wer alle wahren Chancen kennt, liegt manchmal daneben. Die durchschnittliche Überraschung heißt **Entropie**:

$$H = -\sum_i q_i \ln q_i$$

Gelesen: Jede Möglichkeit $i$ überrascht dich mit $-\ln q_i$. Das passiert aber nur in $q_i$ aller Fälle. Also malnehmen und alles addieren.

**Der Verlust eines Sprachmodells kann auf neuen Texten im Schnitt nie kleiner werden als die Entropie der Sprache.** Null ist unerreichbar.`,
  b: r`Eine Münze zeigt zu 80 % Kopf. Wie groß ist die Entropie?

1. Kopf: Überraschung $-\ln 0{,}8 \approx 0{,}22$, kommt in 80 % der Fälle
2. Zahl: Überraschung $-\ln 0{,}2 \approx 1{,}61$, kommt in 20 % der Fälle
3. $0{,}8 \cdot 0{,}22 + 0{,}2 \cdot 1{,}61 \approx 0{,}50$`,
  her: [
    [r`Wie groß ist die Entropie, wenn immer Kopf kommt?`, r`Dann ist $q = 1$ und $-\ln 1 = 0$. Keine Überraschung, Entropie 0.`],
    [r`Und wenn es 31 Möglichkeiten gibt, alle gleich wahrscheinlich?`, r`Jede überrascht mit $-\ln\frac{1}{31} = \ln 31$. Der Durchschnitt von lauter gleichen Zahlen ist dieselbe Zahl: $\ln 31 \approx 3{,}43$. Das ist genau der Startwert deines Trainings.`]
  ],
  merk: [['Entropie', r`H = -\sum_i q_i \ln q_i`, 'Unvermeidbare Überraschung, Untergrenze des Verlusts.']],
  a: [
    { id: 'n1', e: 1, q: r`Was hat die größere Entropie?`, o: ['ein fairer Würfel', 'eine faire Münze', 'ein Würfel, der immer 6 zeigt'], a: 0, h: ['Was ist am schwersten vorherzusagen?'], l: r`Beim Würfel gibt es sechs gleich wahrscheinliche Möglichkeiten: $\ln 6 \approx 1,79$. Bei der Münze nur $\ln 2 \approx 0,69$.` },
    { id: 'n2', e: 1, q: r`Eine faire Münze: Beide Seiten überraschen mit $-\ln 0,5 \approx 0,69$. Wie groß ist die Entropie?`, a: .693, tol: .006, h: ['Der Durchschnitt zweier gleicher Zahlen.'], l: r`$0,5 \cdot 0,69 + 0,5 \cdot 0,69 = 0,69$`, r: () => entr(.5) },
    { id: 'n3', q: r`Nach „q“ kommt in 90 % der Fälle „u“, sonst etwas anderes (behandle „etwas anderes“ als eine einzige Möglichkeit). Wie groß ist die Entropie? ($-\ln 0,9 \approx 0,105$ und $-\ln 0,1 \approx 2,303$)`, a: .325, tol: .004, h: [r`$0,9 \cdot 0,105 + 0,1 \cdot 2,303$`], l: r`$0,0945 + 0,2303 \approx 0,325$. Nach q ist Sprache also gut vorhersagbar.`, r: () => entr(.9) },
    { id: 'n4', q: r`Jemand behauptet: „Unser Sprachmodell hat auf ganz neuen, normalen Texten den Verlust 0.“ Was denkst du?`, o: ['Beeindruckend, sehr gutes Modell.', 'Das kann nicht stimmen, vermutlich kannte es die Texte schon.', 'Der Verlust kann sogar negativ sein.'], a: 1, h: ['Ist Sprache vollständig vorhersagbar?'], l: 'Sprache hat eine Entropie über 0. Verlust 0 hieße, jedes Wort mit 100 % Sicherheit vorherzusagen. Das geht nur mit auswendig gelernten Texten.' }
  ]
});

const klm = (q, p) => [[q, p], [1 - q, 1 - p]].reduce((s, [a, b]) => s + (a > 0 ? a * Math.log(a / b) : 0), 0);
einheit({
  id: '30c', v: 2, t: 'Wie falsch liegt das Modell?', kurz: 'KL-Divergenz', l: 'Eine Zahl für den Abstand zwischen dem, was das Modell glaubt, und dem, was stimmt.',
  p: r`Aprikose ist die Wahrheit, Beere der Glaube des Modells. Beide verteilen 100 % auf Kopf und Zahl.

Verändere den Glauben. Wann ist der Abstand null? Und was passiert, wenn das Modell etwas für fast unmöglich hält, das aber oft vorkommt?`,
  fig: {
    h: 210, s: { q: .5, p: .8 }, ctl: [['q', 'Wahrheit: Chance für Kopf', .05, .95, .05], ['p', 'Modell: Chance für Kopf', .01, .99, .01]],
    zeig: (g, s) => { g.balken([['Kopf wahr', s.q, zahl(s.q * 100, 0) + ' %', 'apr'], ['Kopf geglaubt', s.p, zahl(s.p * 100, 0) + ' %', 'acc']], { y: 4, h: 40, n: 124, r: 56 }); g.balken([['Zahl wahr', 1 - s.q, zahl(100 - s.q * 100, 0) + ' %', 'apr'], ['Zahl geglaubt', 1 - s.p, zahl(100 - s.p * 100, 0) + ' %', 'acc']], { y: 108, h: 40, n: 124, r: 56 }); },
    aus: s => `KL-Divergenz <big>${zahl(klm(s.q, s.p), 3)}</big>`,
    ziel: ['Ziel: Stell die Wahrheit auf 0,30 und mach den Abstand zu null.', s => Math.abs(s.q - .3) < .001 && Math.abs(s.p - .3) < .001, 'Genau. Null gibt es nur, wenn der Glaube exakt stimmt.']
  },
  z: [['q_i', 'die wahre Chance'], ['p_i', 'was das Modell glaubt'], [r`\text{KL}`, 'die KL-Divergenz, benannt nach Kullback und Leibler']],
  f: r`Die **Kreuzentropie** ist die Überraschung, die das Modell wirklich erlebt. Die **Entropie** ist der Teil davon, den niemand vermeiden kann. Was dazwischen liegt, ist die Schuld des Modells:

$$\text{KL} = \text{Kreuzentropie} - \text{Entropie}$$

Als Formel ausgeschrieben:

$$\text{KL}(q \| p) = \sum_i q_i \ln \frac{q_i}{p_i}$$

Zwei Dinge musst du dir merken:

- KL ist **nie negativ**.
- KL ist **genau dann null**, wenn das Modell überall richtig liegt.

In Kapitel 8 brauchst du sie wieder: Dort verhindert sie, dass sich ein Modell beim Nachtrainieren zu weit von seinem alten Verhalten entfernt.`,
  b: r`Wahrheit: faire Münze. Modell glaubt: 80 % Kopf, 20 % Zahl.

1. Kopf: $0{,}5 \cdot \ln\frac{0{,}5}{0{,}8} \approx 0{,}5 \cdot (-0{,}47) = -0{,}235$
2. Zahl: $0{,}5 \cdot \ln\frac{0{,}5}{0{,}2} \approx 0{,}5 \cdot 0{,}916 = 0{,}458$
3. Addieren: KL $\approx 0{,}22$

Einzelne Teile dürfen negativ sein, die Summe ist es nie.`,
  her: [
    [r`Woher kommt der Bruch in der Formel? Beginne mit Kreuzentropie minus Entropie.`, r`$$-\sum_i q_i \ln p_i + \sum_i q_i \ln q_i = \sum_i q_i (\ln q_i - \ln p_i)$$

Die Differenz zweier Logarithmen ist der Logarithmus des Bruchs (Einheit 15c): $\ln\frac{q_i}{p_i}$.`],
    [r`Was passiert, wenn das Modell etwas für unmöglich hält ($p_i = 0$), das doch vorkommt?`, r`Dann teilt man durch fast 0, und KL wird riesig. „Niemals“ zu sagen ist also der teuerste Fehler, den ein Modell machen kann.`]
  ],
  merk: [['KL-Divergenz', r`\text{KL}(q \| p) = \sum_i q_i \ln \frac{q_i}{p_i} \ge 0`, 'Wie weit liegt das Modell p von der Wahrheit q entfernt?']],
  a: [
    { id: 'n1', e: 1, q: r`Die Kreuzentropie eines Modells ist 2,2, die Entropie der Texte 1,9. Wie groß ist die KL-Divergenz?`, a: .3, h: ['Abziehen.'], l: r`$2,2 - 1,9 = 0,3$. Um so viel könnte das Modell noch besser werden.`, r: () => 2.2 - 1.9 },
    { id: 'n2', e: 1, q: r`Das Modell glaubt genau das, was stimmt. Wie groß ist KL?`, a: 0, h: [r`$\ln\frac{q}{q} = \ln 1$`], l: r`$\ln 1 = 0$, also ist jeder Teil der Summe 0.`, r: () => klm(.4, .4) },
    { id: 'n3', q: r`Wahrheit: $q = (1;\ 0)$, es kommt immer Kopf. Das Modell glaubt $p = (0,5;\ 0,5)$. Wie groß ist KL?`, a: .693, tol: .006, h: [r`Der zweite Teil ist $0 \cdot \dots = 0$.`, r`$1 \cdot \ln\frac{1}{0,5} = \ln 2$`], l: r`$\ln 2 \approx 0,69$`, r: () => klm(1, .5) },
    { id: 'n4', k: 1, q: r`Beweise, dass KL nie negativ ist. Benutze $\ln x \le x - 1$ (die Tangente liegt immer über der Kurve).`, frei: 1, h: [r`Zeige zuerst: $-\text{KL} = \sum q_i \ln\frac{p_i}{q_i}$.`, r`Setz $x = \frac{p_i}{q_i}$ ein.`], l: r`$$-\text{KL} = \sum_i q_i \ln \frac{p_i}{q_i} \le \sum_i q_i \left(\frac{p_i}{q_i} - 1\right) = \sum_i p_i - \sum_i q_i = 1 - 1 = 0$$

Also ist $-\text{KL} \le 0$ und damit $\text{KL} \ge 0$. $\blacksquare$` }
  ]
});

einheit({
  v: 2, t: 'Dein Modell schreibt', l: 'Buchstabe für Buchstabe entsteht ein Ort, den es nicht gibt.',
  p: r`Die Balken zeigen, was dein Modell als nächsten Buchstaben erwartet. **Tipp auf einen Balken**, um den Buchstaben selbst zu wählen, oder lass das Modell würfeln.

Schaffst du ein Wort, bei dem sich das Modell sehr sicher ist? Und eins, das es völlig verwirrt?`,
  fig: {
    h: 360, s: { w: '', T: .8, E: [] }, ctl: [['T', 'Temperatur', .1, 2, .1]],
    lauf: ['Kurz trainieren (175 Schritte)', s => { const M = meinLM(), t = performance.now(); if (M.n >= 150 && !s.t) return false; s.t = 1; do M.schritt(32, .004); while (performance.now() - t < 40); if (M.n % 20 === 0) M.miss(); if (M.n >= 175) { M.miss(); lmSichern(); s.t = 0; return false; } }],
    knopf: [['Buchstabe würfeln', s => { const { p } = meinLM().weiter(s.w, s.T); let u = Math.random(), i = 0; while (i < 30 && (u -= p[i]) > 0) i++; if (i && s.w.length < 17) s.w += ABC[i]; else if (s.w) { s.E.unshift(s.w); s.w = ''; } }], ['Ganzes Wort', s => { s.E.unshift(meinLM().schreib(s.w, s.T)); s.w = ''; }], ['Leeren', s => { s.w = ''; s.E = []; }]],
    tipp: (s, x, y) => { const { p } = meinLM().weiter(s.w, s.T), o = [...p.keys()].sort((a, b) => p[b] - p[a]), i = Math.floor((y - 70) / 34); if (i >= 0 && i < 8) { const c = o[i]; if (c && s.w.length < 17) s.w += ABC[c]; else if (s.w) { s.E.unshift(s.w); s.w = ''; } } },
    zeig: (g, s) => { const { p } = meinLM().weiter(s.w, s.T), o = [...p.keys()].sort((a, b) => p[b] - p[a]).slice(0, 8), m = g.W * .6; g.text(0, 36, (gross(s.w) || '') + '…', { fs: 32, se: 1, c: 'acc' }); g.balken(o.map((i, n) => [ABC[i] === '·' ? 'Ende' : ABC[i], p[i], zahl(100 * p[i], 0) + ' %', n ? 'apr2' : 'acc']), { y: 70, h: 34, n: 48, r: 52, b: m }); g.text(m + 36, 58, 'Erfunden', { c: 'mut' }); s.E.slice(0, 9).forEach((w, i) => { const e = ORTE.includes(w); g.text(m + 36, 92 + i * 30, gross(w), { fs: 19, se: 1, c: e ? 'mut' : 'ink' }); }); },
    aus: s => meinLM().n < 100 ? 'Dein Modell ist noch untrainiert und rät nur. Trainiere es hier kurz oder ausführlich in Einheit 30.' : `Modell nach ${meinLM().n} Schritten. ${s.E.length ? `${s.E.filter(w => !ORTE.includes(w)).length} von ${s.E.length} Namen sind neu, graue gibt es wirklich in den Daten.` : ''}`
  },
  z: [['`while (true)`', 'wiederhole immer weiter'], ['`break`', 'brich die Schleife ab'], ['`===`', 'ist gleich']],
  f: r`Die Schleife aus Einheit 27, jetzt mit deinem Modell:

~~~
let text = '';
while (true) {
  const p = modell(text);      // Chancen für alle 31 Zeichen
  const c = wuerfle(p);        // eins davon wählen
  if (c === '·') break;        // Ende
  text = text + c;             // anhängen
}
~~~

Das Modell plant nicht das ganze Wort. Es entscheidet immer nur über das nächste Zeichen. Trotzdem entstehen sinnvolle Endungen wie „-hausen“ oder „-berg“.

### Du und die Großen

| | dein Modell | GPT-3 (2020) |
| Parameter | 12 800 | 175 Milliarden |
| Blöcke | 1 | 96 |
| Übungstext | rund 5000 Zeichen | rund 300 Milliarden Tokens |
| Ziel | nächstes Zeichen vorhersagen | nächstes Token vorhersagen |

Die letzte Zeile ist die wichtigste: **Das Ziel ist dasselbe.**`.replace(/~~~/g, '```'),
  b: r`Das Modell schreibt „ab“ und dann das Ende. Die Chancen waren 0,1 für a, 0,3 für b nach a und 0,5 für das Ende. Wie wahrscheinlich war dieses Wort?

1. Nacheinander heißt malnehmen.
2. $0{,}1 \cdot 0{,}3 \cdot 0{,}5 = 0{,}015$, also 1,5 %`,
  her: [
    [r`Das Modell schreibt „Neu“. Warum folgt so oft „-stadt“ oder „-markt“, obwohl niemand ihm Wortteile beigebracht hat?`, r`In den Lernnamen folgt auf „Neu“ oft „s“ oder „m“. Attention gibt dem Modell Zugriff auf alle drei Buchstaben und nicht nur auf das „u“. Nach „Neus“ ist „t“ dann fast sicher. Die Wortteile entstehen als Kette aus lauter wahrscheinlichen nächsten Schritten.`],
    [r`Warum ist es ein gutes Zeichen, dass **neue** Namen entstehen?`, r`Ein reiner Speicher könnte nur Namen aus der Liste ausgeben. Dein Modell gibt auch ungesehenen Folgen eine sinnvolle Wahrscheinlichkeit, es **verallgemeinert**. Trainiere es in Einheit 30 auf 2000 Schritte weiter und zähl hier, wie viele Namen dann noch neu sind.`],
    [r`Kann ein solches Modell „lügen“?`, r`Es behauptet, „Herzbergen“ klinge nach einem deutschen Ort. Ob es ihn gibt, kommt in seinem Trainingsziel gar nicht vor. Genau das ist der Ursprung von **Halluzinationen** bei großen Modellen: Belohnt wird zunächst nur, was wahrscheinlich klingt.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Wann hört die Schleife auf?`, o: ['nach genau 10 Zeichen', 'wenn das Modell das Zeichen · wählt', 'wenn das Wort sinnvoll ist'], a: 1, h: ['Schau in die Zeile mit break.'], l: 'Das Modell entscheidet selbst, wann Schluss ist.' },
    { id: 'n2', e: 1, q: co(r`Welches Zeichen ist am wahrscheinlichsten? Ergänze die Lücke, sodass die Nummer des größten Werts herauskommt.`), code: { start: `function groesstes(p) {
  let bestes = 0;
  for (let i = 1; i < p.length; i++) {
    if (p[i] > ___) bestes = i;
  }
  return bestes;
}`, loesung: `function groesstes(p) {
  let bestes = 0;
  for (let i = 1; i < p.length; i++) {
    if (p[i] > p[bestes]) bestes = i;
  }
  return bestes;
}`, tests: [['groesstes([0.1, 0.7, 0.2])', 1], ['groesstes([0.2, 0.3, 0.5])', 2], ['groesstes([0.9, 0.1])', 0]] }, h: ['Verglichen wird mit dem bisher besten Wert. Seine Nummer steht in `bestes`.'], l: '`p[bestes]` ist der größte Wert, den man bis dahin gesehen hat.' },
    { id: 'o31_1', q: r`Dein Modell schreibt drei Buchstaben und dann das Ende, mit den Chancen $0,2$, $0,5$, $0,4$ und $0,25$. Wie wahrscheinlich war genau dieses Wort, in Prozent?`, a: 1, tol: .01, h: ['Produktregel. Das Ende zählt mit.'], l: r`$0,2 \cdot 0,5 \cdot 0,4 \cdot 0,25 = 0,01 = 1\,\%$`, r: () => 100 * .2 * .5 * .4 * .25 },
    { id: 'o31_0', k: 1, q: co(r`Schreib die ganze Schreib-Schleife selbst. ~modell(text)~ liefert die Liste der Chancen, ~ABC~ ist die Liste der Zeichen, ~ABC[0]~ ist das Ende-Zeichen. Damit das Ergebnis prüfbar ist, wähle immer das **wahrscheinlichste** Zeichen (Greedy).`), code: { start: `const ABC = ['·', 'a', 'n', 's'];
// ein winziges Modell: nach nichts a, nach a n, nach n a oder Ende
const modell = t => t === '' ? [0, 1, 0, 0] : t.length > 3 ? [.9, .1, 0, 0] : t.endsWith('a') ? [.2, 0, .8, 0] : [.3, .5, 0, .2];

function schreibe(modell) {
  let text = '';

  return text;
}`, loesung: `const ABC = ['·', 'a', 'n', 's'];
const modell = t => t === '' ? [0, 1, 0, 0] : t.length > 3 ? [.9, .1, 0, 0] : t.endsWith('a') ? [.2, 0, .8, 0] : [.3, .5, 0, .2];
function schreibe(modell) {
  let text = '';
  while (text.length < 50) {
    const p = modell(text);
    let bestes = 0;
    for (let i = 1; i < p.length; i++) if (p[i] > p[bestes]) bestes = i;
    if (bestes === 0) break;
    text = text + ABC[bestes];
  }
  return text;
}`, tests: [['schreibe(modell)', 'anan'], ["schreibe(t => t.length < 2 ? [0, 0, 0, 1] : [1, 0, 0, 0])", 'ss']] }, h: ['`while (text.length < 50) { … }` ist sicherer als eine Endlosschleife.', 'Das größte Element finden: `let bestes = 0;` und dann alle i durchgehen. Ist `p[i] > p[bestes]`, merk dir i.', '`if (bestes === 0) break;` beendet das Wort.'], l: 'Damit hast du alle Teile einmal selbst geschrieben: Tokens, Attention, Verlust, Gradient, Training und Schreiben.' },
    { id: 'o31_2', k: 1, k: 1, q: r`Mit Temperatur nahe 0 schreibt dein Modell immer dasselbe Wort. Erkläre in zwei, drei Sätzen: Ist das dann auch das **insgesamt** wahrscheinlichste Wort? Finde ein Gegenbeispiel mit erfundenen Zahlen.`, frei: 1, h: ['Greedy wählt in jedem Schritt das Beste für den Moment. Kann ein schlechterer erster Schritt zu einem besseren Ganzen führen?'], l: r`Nein, nicht unbedingt. Beispiel: Erster Buchstabe a mit $0,6$ oder b mit $0,4$. Nach a verteilen sich die Chancen auf zehn Fortsetzungen zu je $0,1$. Nach b gibt es nur eine, mit $1,0$.

Greedy nimmt a und erhält ein Wort mit $0,6 \cdot 0,1 = 0,06$. Das Wort mit b hat aber $0,4 \cdot 1 = 0,4$. Es ist wie beim Gradientenabstieg: Der steilste Schritt im Moment führt nicht immer zum tiefsten Tal.` }
  ]
});
