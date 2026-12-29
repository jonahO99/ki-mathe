kapitel(6, 'Dein eigenes Sprachmodell');

/* Bigramm-Verlust auf den Testnamen, nur mit den Lernnamen gezählt (plus 1 pro Paar) */
let BIGL = 0;
const bigrammVerlust = () => { if (BIGL) return BIGL; const M = meinLM(), n = ABC.length, Z = ABC.map(() => Array(n).fill(1)); for (const w of M.lern) { let a = 0; for (const c of [...w, '·']) { Z[a][NR[c]]++; a = NR[c]; } } let L = 0, N = 0; for (const w of M.test) { let a = 0; for (const c of [...w, '·']) { L -= Math.log(Z[a][NR[c]] / Z[a].reduce((x, y) => x + y)); a = NR[c]; N++; } } return BIGL = L / N; };

einheit({
  t: 'Daten, Tokens und Stapel', kurz: 'Daten und Stapel', l: 'Ab jetzt baust du ein echtes Sprachmodell. Es soll Ortsnamen erfinden, die es nicht gibt, die aber echt klingen.',
  p: r`Aus **einem** Namen werden viele Übungen: Links steht, was das Modell sieht, rechts, was es vorhersagen soll. Der Punkt · bedeutet Anfang und Ende.

Blättere durch ein paar Namen. Wie viele Übungen liefert ein Name mit 6 Buchstaben?`,
  fig: {
    h: 400, s: { i: 77 }, knopf: [['Nächster Name', s => { s.i = (s.i + 41) % ORTE.length; }], ['Zufälliger Name', s => { s.i = Math.floor(Math.random() * ORTE.length); }]],
    zeig: (g, s) => { const w = [...ORTE[s.i]], n = Math.min(w.length, 10), m = Math.min(g.W - 70, 330); g.text(0, 18, 'Das Modell sieht', { c: 'mut' }); g.text(m + 20, 18, g.W < 420 ? 'Richtig' : 'Richtig wäre', { c: 'mut' }); for (let i = 0; i <= n; i++) { const y = 32 + i * 33; ['·', ...w].slice(0, i + 1).forEach((c, j) => { g.kasten(j * 29, y, 26, 27, { f: 't3' }); g.text(j * 29 + 13, y + 19, c, { a: 'middle' }); }); g.pfeil(m - 12, y + 14, m + 12, y + 14, { c: 'mut', w: 1.5 }); g.kasten(m + 24, y, 26, 27, { f: 't1' }); g.text(m + 37, y + 19, i < w.length ? w[i] : '·', { a: 'middle', b: 1 }); } },
    aus: s => `${gross(ORTE[s.i])}: ${ORTE[s.i].length} Buchstaben, <big>${ORTE[s.i].length + 1}</big> Übungen`
  },
  f: r`### Der Plan für dieses Kapitel

| Schritt | Einheit |
|---|---|
| Daten in Übungen zerlegen | hier |
| Attention selbst schreiben | 29 |
| Trainieren, mit echten Gradienten auf deinem iPad | 30 |
| Neue Namen schreiben lassen | 31 |

Unser Modell liest einzelne Buchstaben. Das Vokabular hat also nur 31 Tokens: 26 Buchstaben, ä, ö, ü, ß und das Sonderzeichen ·.

### Drei Regeln für Daten

**Trennen.** Rund 10 % der Namen legen wir beiseite. Sie sind die **Testdaten**. Das Modell lernt nie von ihnen, wir messen nur, wie gut es sie vorhersagt. Nur so merkt man, ob es etwas verstanden hat oder bloß auswendig lernt.

**Stapeln.** Für einen Lernschritt nimmt man nicht alle Daten, sondern einen zufälligen Stapel (englisch *batch*), hier 32 Namen. Der Gradient ist der Durchschnitt über den Stapel:

$$\nabla L \approx \frac1B \sum_{b=1}^{B} \nabla L_b$$

**Verschieben.** Eingabe und Ziel sind derselbe Text, nur um eine Stelle versetzt. Niemand muss Antworten von Hand aufschreiben. Der Text ist seine eigene Lösung.`,
  her: [
    [r`Ein kleiner Stapel liefert nur einen ungefähren Gradienten. Wie schnell wird er genauer, wenn man $B$ vergrößert?`, r`Jede Übung liefert den wahren Gradienten plus einen zufälligen Fehler mit Varianz $s^2$. Beim Mittelwert von $B$ unabhängigen Übungen wird daraus die Varianz $\frac{s^2}{B}$. Die typische Abweichung ist die Wurzel davon:

$$\frac{s}{\sqrt B}$$

Für einen **halb** so großen Fehler braucht man also den **vierfachen** Stapel.`],
    [r`Ist es dann besser, immer alle Daten auf einmal zu nehmen?`, r`Nein. Für den vierfachen Rechenaufwand bekommt man nur die doppelte Genauigkeit. Mit derselben Rechenzeit sind vier ungefähre Schritte meistens mehr wert als ein genauer. Man läuft lieber etwas schwankend, aber zügig bergab.`],
    [r`Welchen Verlust erwartest du **vor** dem Training? Es gibt 31 Tokens.`, r`Ohne Wissen sind alle gleich wahrscheinlich: $L = \ln 31 \approx 3{,}43$. In Einheit 30 kannst du prüfen, ob dein Modell wirklich dort beginnt.`]
  ],
  merk: [['Stapel-Gradient', r`\text{Fehler} \sim \frac{s}{\sqrt B}`, 'Vierfacher Stapel, halber Fehler.']],
  a: [
    { q: co(r`Schreib die Zerlegung als Code. ~wort.slice(0, i)~ liefert die ersten i Buchstaben. Das Ergebnis ist eine Liste von Paaren ~[was man sieht, was richtig wäre]~.`), code: { start: `function uebungen(wort) {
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
    { g: R => { const f = ganz(R, 2, 6), B = [16, 32, 64][ganz(R, 0, 2)]; return { q: r`Dein Stapel hat ${B} Namen. Der Zufallsfehler im Gradienten soll auf $\frac{1}{${f}}$ sinken. Wie viele Namen brauchst du?`, a: B * f * f, l: r`Der Fehler sinkt mit $\frac{1}{\sqrt B}$. Man braucht den Faktor ${f}² = ${f * f}: $${B} \cdot ${f * f} = ${B * f * f}$.` }; }, q: '', h: [r`$\frac{1}{\sqrt{B}}$ soll kleiner werden. Was muss mit $B$ passieren?`] },
    { q: r`Das Modell sagt Testnamen viel schlechter voraus als Lernnamen. Was ist passiert?`, o: ['Es hat zu wenig trainiert.', 'Es hat auswendig gelernt.', 'Die Lernrate ist zu klein.'], a: 1, h: ['Auf den Lernnamen ist es ja gut.'], l: 'Das heißt **Überanpassung** (Overfitting). Du wirst es in Einheit 30 live beobachten.' },
    { k: 1, q: r`Unser Modell hat Platz für höchstens 18 Tokens. Ein großer Text mit 1 Million Tokens wird in Stücke von je 1000 Tokens geschnitten. Jedes Stück liefert 999 Übungen (das letzte Token hat kein Ziel mehr im Stück). Wie viele Übungen sind es zusammen, und welcher **Anteil in Prozent** geht durch das Schneiden verloren, verglichen mit einem einzigen langen Text? (Zwei Werte)`, a: [999000, .0999], tol: .001, h: ['Anzahl Stücke mal 999.', r`Ein langer Text hätte $999\,999$ Übungen.`], l: r`$1000 \cdot 999 = 999\,000$. Verloren gehen 999 von 999 999, also etwa 0,1 %. Verschmerzbar. Wichtiger ist: Das Modell sieht nie weiter zurück als 1000 Tokens.`, r: () => [1e6 / 1000 * 999, 100 * (999999 - 999000) / 999999] }
  ]
});

const LMSAETZE = ['heidelberg', 'neustadt', 'rheinfelden', 'schweinfurt', 'bremerhaven'];
einheit({
  t: 'Attention selbst schreiben', l: 'Die Formel aus Einheit 23, diesmal ganz von dir. Danach zählst du jeden einzelnen Parameter deines Modells.',
  p: r`Das ist dein Modell von innen: Welche Buchstaben schaut es an, um den nächsten vorherzusagen? Jede Zeile ist eine Stelle im Wort.

Vor dem Training ist noch alles gleichmäßig verwaschen. **Merk dir das Bild** und komm nach Einheit 30 noch einmal hierher.`,
  fig: {
    h: 380, s: { k: 0, w: 0 }, knopf: [['Nächster Kopf', s => { s.k = (s.k + 1) % 4; }], ['Anderes Wort', s => { s.w = (s.w + 1) % LMSAETZE.length; }]],
    zeig: (g, s) => { const w = LMSAETZE[s.w], { blick } = meinLM().weiter(w, 1), n = blick.n, b = Math.min(48, (g.W - 40) / n), h = 340 / n; const A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => blick.G[(s.k * n + i) * n + j])), N = ['·', ...w]; g.tafel(A, 30, 28, { b, h, max: 1, leer: 1, zeilen: N, spalten: N }); },
    aus: s => `Kopf ${s.k + 1} von 4, Modell nach <big>${meinLM().n}</big> Lernschritten`
  },
  f: r`Dein Modell in ganzer Größe, mit $V = 31$ Tokens, Breite $d = 32$, 4 Köpfen und einem Block:

| Teil | Form | Zweck |
|---|---|---|
| Embedding | $31 \times 32$ | Buchstabe wird Vektor |
| Position | $18 \times 32$ | Stelle 1 bis 18 |
| $W_Q$, $W_K$, $W_V$, $W_O$ | je $32 \times 32$ | Attention |
| MLP hin | $32 \times 96$ | aufblasen |
| MLP zurück | $96 \times 32$ | zusammenfassen |
| Ausgang | $32 \times 31$ | Vektor wird Logits |

Eine Vorhersage läuft so ab:

$$\vec x = E_{\text{Token}} + P_{\text{Stelle}}$$
$$\vec x \leftarrow \vec x + \text{Attention}(\text{Norm}(\vec x)), \qquad \vec x \leftarrow \vec x + \text{MLP}(\text{Norm}(\vec x))$$
$$\vec z = \text{Norm}(\vec x)\, U, \qquad \vec p = \text{softmax}(\vec z)$$

Das ist kein Spielzeug-Nachbau, sondern dieselbe Architektur wie bei den Großen. Sie haben nur mehr Blöcke, mehr Breite und mehr Daten.`,
  her: [
    [r`Verfolge die Formen. Der Text hat $n$ Tokens, $X$ ist $n \times 32$. Welche Form haben $Q$, $QK^T$ und das Ergebnis? (Nimm einen einzigen Kopf.)`, r`$Q = X W_Q$: $(n \times 32)(32 \times 32) = n \times 32$.

$QK^T$: $(n \times 32)(32 \times n) = n \times n$, jeder mit jedem.

$\text{softmax}(\dots) V$: $(n \times n)(n \times 32) = n \times 32$.

Hinten kommt dieselbe Form heraus, die vorn hineinging. Nur deshalb kann man Blöcke stapeln und $\vec x + \dots$ rechnen.`],
    [r`Die Zahl $n$ taucht in keiner Parameter-Matrix auf (außer bei der Position). Was folgt daraus?`, r`Dieselben Matrizen funktionieren für kurze und lange Texte. Mehr Kontext braucht keine neuen Parameter, sondern nur mehr Rechenzeit.`],
    [r`Wie kommt der Rückweg durch eine Matrixmultiplikation $C = AB$? Leite es für einen Eintrag her: $c_{ij} = \sum_l a_{il} b_{lj}$.`, r`Nach der Kettenregel sammelt $a_{il}$ von jedem $c_{ij}$, in dem es vorkommt:

$$\frac{\partial L}{\partial a_{il}} = \sum_j \frac{\partial L}{\partial c_{ij}}\, b_{lj} \quad\Rightarrow\quad \bar A = \bar C\, B^T$$

Genauso $\bar B = A^T \bar C$. Der Querstrich steht für den Gradienten. Mit diesen zwei Zeilen und den Regeln aus Kapitel 3 ist der ganze Rückweg deines Modells beschrieben.`]
  ],
  merk: [['Rückweg einer Matrixmultiplikation', r`C = AB: \quad \bar A = \bar C B^T, \quad \bar B = A^T \bar C`, 'Der Querstrich ist der Gradient.']],
  a: [
    { q: r`Wie viele Parameter hat dein Modell insgesamt? Rechne die Tabelle durch.`, a: 12800, h: [r`$31 \cdot 32 = 992$, $18 \cdot 32 = 576$, …`, r`Attention: $4 \cdot 32 \cdot 32 = 4096$. MLP: $2 \cdot 32 \cdot 96 = 6144$.`], l: r`$992 + 576 + 4096 + 6144 + 992 = 12\,800$. GPT-3 hat knapp 14 Millionen Mal so viele.`, r: () => MiniLM().anzahl },
    { q: co(r`Jetzt die ganze Attention mit Maske, ohne Lücken. ~Q~, ~K~, ~V~ sind Tafeln mit einer Zeile pro Token. Gib die Tafel der neuen Vektoren zurück. ~punkt~ und ~softmax~ sind da.`), code: { start: `const punkt = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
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
}`, tests: [['attention([[0], [0]], [[1], [1]], [[2, 4], [6, 0]])', [[2, 4], [4, 2]]], ['attention([[1], [1]], [[0], [Math.log(3)]], [[0], [8]])', [[0], [6]]], ['attention([[0, 0], [0, 0], [0, 0]], [[1, 2], [3, 4], [5, 6]], [[3], [6], [9]])', [[3], [4.5], [6]]]] }, h: ['Punkte: `K.map((k, j) => j > i ? -Infinity : punkt(q, k) / wurzel)`', 'Der neue Vektor hat so viele Zahlen wie ein Value: `V[0].map((_, l) => …)` geht alle Stellen l durch.', 'Für jede Stelle l: Summe über j von `a[j] * V[j][l]`.'], l: 'Das ist die Formel aus dem berühmtesten KI-Aufsatz der letzten Jahre, in deinen eigenen Worten.' },
    { q: r`$\bar C = ${Mx([[1, 2]])}$ und $B = ${Mx([[3, 0], [1, 4]])}$. Berechne $\bar A = \bar C B^T$. Schreib die Einträge der Reihe nach.`, a: [3, 9], h: [r`$B^T = ${Mx([[3, 1], [0, 4]])}$`, 'Zeile mal Spalte.'], l: r`$(1 \cdot 3 + 2 \cdot 0;\ 1 \cdot 1 + 2 \cdot 4) = (3;\ 9)$`, r: () => mal([[1, 2]], [[3, 1], [0, 4]])[0] },
    { k: 1, q: co(r`Schreib den Rückweg einer Matrixmultiplikation. Eingaben: ~A~, ~B~ und der Gradient ~G~ von $C = AB$. Gib ~[Abar, Bbar]~ zurück.`), code: { start: `const mal = (A, B) => A.map(z => B[0].map((_, j) => z.reduce((s, v, k) => s + v * B[k][j], 0)));

function transponiert(M) {
  // Zeilen und Spalten vertauschen

}

function rueckweg(A, B, G) {

}`, loesung: `const mal = (A, B) => A.map(z => B[0].map((_, j) => z.reduce((s, v, k) => s + v * B[k][j], 0)));
function transponiert(M) {
  return M[0].map((_, j) => M.map(z => z[j]));
}
function rueckweg(A, B, G) {
  return [mal(G, transponiert(B)), mal(transponiert(A), G)];
}`, tests: [['transponiert([[1, 2, 3], [4, 5, 6]])', [[1, 4], [2, 5], [3, 6]]], ['rueckweg([[1, 2]], [[3, 0], [1, 4]], [[1, 2]])', [[[3, 9]], [[1, 2], [2, 4]]]]] }, h: ['Spalte j von M ist `M.map(z => z[j])`. Davon brauchst du eine Liste für jedes j.', r`Die Regeln: $\bar A = G B^T$, $\bar B = A^T G$.`], l: 'Mit diesem Baustein hat die App das Training deines Modells programmiert. Den Rest kennst du aus Einheit 13b.' }
  ]
});

einheit({
  t: 'Training', l: 'Jetzt wird es ernst. 12 800 Zahlen, echte Gradienten, auf deinem eigenen Gerät.',
  p: r`Drück auf **Trainieren**. Unten entstehen dabei laufend neue Ortsnamen.

Beobachte beide Kurven: Beere ist der Verlust auf den Lernnamen, Aprikose der auf den Testnamen, die das Modell nie gesehen hat. Was passiert nach etwa 150 bis 250 Schritten? Lass es ruhig weiterlaufen.`,
  fig: {
    h: 400, s: { w: [] }, lauf: ['Trainieren', s => { const M = meinLM(), t = performance.now(); if (!M.verlauf.length) M.miss(); do { M.schritt(32, .004); if (M.n % (M.n < 100 ? 10 : 25) === 0) { M.miss(); s.w = [1, 2, 3, 4].map(() => gross(M.schreib('', .8))); lmSichern(); } } while (performance.now() - t < 40 && M.n % 25); return M.n < 3000; }],
    knopf: [['Zum besten Stand zurück', s => { meinLM().zurueck(); lmSichern(); s.w = [1, 2, 3, 4].map(() => gross(meinLM().schreib('', .8))); }], ['Von vorn', s => { MEIN = MiniLM({ saat: Math.floor(Math.random() * 1e6) }); s.w = []; lmSichern(); }]],
    zeig: (g, s) => { const M = meinLM(), V = M.verlauf, n = Math.max(300, M.n), X = i => 40 + (g.W - 56) * i / n, Y = v => 14 + 290 * (3.6 - Math.min(3.6, v)) / 2.8; for (const v of [1, 1.5, 2, 2.5, 3, 3.5]) { g.linie(40, Y(v), g.W - 16, Y(v), { c: 'line', w: 1 }); g.text(32, Y(v) + 5, zahl(v, 1), { a: 'end', c: 'mut', fs: 13 }); } const B = bigrammVerlust(); g.linie(40, Y(B), g.W - 16, Y(B), { c: 'mut', w: 1.5, d: 1 }); g.text(g.W - 18, Y(B) - 7, 'nur Paare zählen (Einheit 22)', { a: 'end', c: 'mut', fs: 13 }); g.weg(V.map(v => [X(v[0]), Y(v[1])]), { c: 'acc', w: 3 }); g.weg(V.map(v => [X(v[0]), Y(v[2])]), { c: 'apr', w: 3 }); if (M.best) g.pt(X(M.best.n), Y(M.best.b), { c: 'apr', r: 6 }); g.text(g.W - 16, 326, `${n} Schritte`, { a: 'end', c: 'mut', fs: 13 }); s.w.forEach((w, i) => g.text(40 + (i % 2) * (g.W - 56) / 2, 352 + 32 * (i >> 1), w, { fs: 21, se: 1, c: 'acc' })); },
    aus: () => { const M = meinLM(), v = M.verlauf[M.verlauf.length - 1]; return v ? `Schritt ${M.n}, Lernnamen <big>${zahl(v[1])}</big>, Testnamen <big>${zahl(v[2])}</big>` : 'Noch kein Schritt gemacht.'; },
    ziel: ['Ziel: Testverlust unter 2,3', () => { const M = meinLM(); return M.best && M.best.b < 2.3; }, 'Geschafft. Dein Modell sagt Buchstaben in Namen voraus, die es noch nie gesehen hat.']
  },
  f: r`Ein Trainingsschritt, jetzt mit allem, was du gelernt hast:

1. Zufälligen Stapel von 32 Namen holen (Einheit 28)
2. Vorwärts: Logits für jede Stelle (Einheiten 21 bis 26)
3. Verlust: mittlere Kreuzentropie (Einheit 18b)
4. Rückweg: beginnt mit $\vec p - \vec y$ (Einheit 19), dann rückwärts durch alle Knoten (Einheit 13b)
5. Schritt mit Adam (Einheit 14b)

### Was die Kurven erzählen

Der Start liegt bei $\ln 31 \approx 3{,}43$. Danach fallen beide Kurven gemeinsam: Das Modell lernt, wie deutsche Namen klingen. Dann trennen sie sich. Der Lernverlust sinkt weiter, der Testverlust **steigt**. Ab da merkt sich das Modell einzelne Namen, statt Regeln zu lernen.

Die einfachste Abhilfe ist **frühes Aufhören**: den Stand behalten, bei dem der Testverlust am kleinsten war. Dafür ist der Knopf „Zum besten Stand zurück“ da. Die beste Abhilfe sind mehr Daten.`,
  her: [
    [r`Dein Modell hat 12 800 Parameter, aber nur rund 570 Lernnamen mit zusammen etwa 5000 Buchstaben. Warum ist Auswendiglernen da fast unvermeidlich?`, r`Es gibt mehr Stellschrauben als Übungen. Es ist wie eine Kurve mit 10 Freiheitsgraden durch 5 Punkte: Sie trifft jeden Punkt und kann dazwischen beliebig zappeln. Große Sprachmodelle haben es umgekehrt: Llama 3 mit 405 Milliarden Parametern trainierte mit über 15 **Billionen** Tokens, also fast 40 pro Parameter.`],
    [r`Der Verlust kann nicht auf 0 fallen, nicht einmal bei einem perfekten Modell. Warum?`, r`Weil Sprache wirklich offen ist. Nach „B“ könnte Berlin, Bonn oder Bremen kommen. Selbst wer die wahren Chancen $q_i$ kennt, ist im Schnitt überrascht:

$$H = -\sum_i q_i \ln q_i$$

Diese Untergrenze heißt **Entropie**. Der Verlust auf neuen Texten kann im Schnitt nie kleiner werden.`],
    [r`Zeige das: Warum ist die Kreuzentropie $-\sum q_i \ln p_i$ nie kleiner als $-\sum q_i \ln q_i$? Benutze $\ln x \le x - 1$.`, r`$$\sum_i q_i \ln \frac{p_i}{q_i} \le \sum_i q_i \left(\frac{p_i}{q_i} - 1\right) = \sum_i p_i - \sum_i q_i = 0$$

Also $\sum q_i \ln p_i \le \sum q_i \ln q_i$, und mit Minus dreht sich das Zeichen um. Gleichheit gilt nur bei $p = q$. Der Abstand zwischen beiden heißt **KL-Divergenz**. Er wird uns bei RLHF wieder begegnen.`]
  ],
  merk: [['Entropie', r`H = -\sum_i q_i \ln q_i`, 'Unvermeidbare Überraschung, Untergrenze des Verlusts.'], ['KL-Divergenz', r`\text{KL}(q \| p) = \sum_i q_i \ln \frac{q_i}{p_i} \ge 0`, 'Wie weit liegt das Modell p von der Wahrheit q entfernt?']],
  a: [
    { q: r`Dein Testverlust ist $2,2$. Zwischen wie vielen gleich wahrscheinlichen Buchstaben schwankt das Modell im Schnitt?`, a: 9.03, tol: .06, h: [r`Perplexität (Einheit 18b)`, r`$e^{2,2}$`], l: r`$e^{2,2} \approx 9,0$ statt 31 am Anfang.`, r: () => Math.exp(2.2) },
    { q: r`Eine faire Münze: $q = (0,5;\ 0,5)$. Dein Modell glaubt $p = (0,8;\ 0,2)$. Wie groß ist die KL-Divergenz?`, a: .2231, tol: .002, h: [r`$0,5 \ln\frac{0,5}{0,8} + 0,5 \ln\frac{0,5}{0,2}$`], l: r`$0,5 \cdot (-0,470) + 0,5 \cdot 0,916 \approx 0,223$`, r: () => .5 * Math.log(.5 / .8) + .5 * Math.log(.5 / .2) },
    { q: r`Der Lernverlust ist 1,0, der Testverlust 3,0. Was hilft am ehesten?`, o: ['noch länger trainieren', 'mehr Daten, ein kleineres Modell oder früher aufhören', 'eine größere Lernrate'], a: 1, h: ['Welches Problem zeigt die Lücke zwischen den beiden Zahlen?'], l: 'Die Lücke bedeutet Überanpassung. Länger trainieren macht sie nur größer.' },
    { k: 1, q: co(r`Trainiere selbst ein Sprachmodell, ganz von Hand. ~Z~ ist eine Tafel mit Logits: ~Z[a][b]~ gehört zu „nach a kommt b“. Für jedes Paar ~[a, b]~ gilt nach Einheit 19: Der Gradient der Zeile ~Z[a]~ ist $\vec p - \vec y$. Mach pro Durchgang für jedes Paar einen Schritt mit Lernrate ~eta~ und gib am Ende ~Z~ zurück.`), code: { start: `const softmax = z => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };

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

einheit({
  t: 'Dein Modell schreibt', l: 'Buchstabe für Buchstabe entsteht ein Ort, den es nicht gibt.',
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
  f: r`Die Schleife aus Einheit 27, jetzt mit deinem Modell:

~~~
let text = '';
while (true) {
  const p = modell(text);      // Chancen für alle 31 Zeichen
  const c = wuerfle(p);        // eins davon wählen
  if (c === '·') break;        // Ende
  text = text + c;
}
~~~

Das Modell hat keinen Plan für das ganze Wort. Es entscheidet bei jedem Schritt nur über das nächste Zeichen, sieht dabei aber alles, was schon dasteht. Trotzdem entstehen sinnvolle Endungen wie „-hausen“ oder „-berg“.

### Was dein Modell von den großen trennt

| | dein Modell | GPT-3 (2020) |
|---|---|---|
| Parameter | 12 800 | 175 Milliarden |
| Blöcke | 1 | 96 |
| Breite $d$ | 32 | 12 288 |
| Trainingstext | rund 5000 Zeichen | rund 300 Milliarden Tokens |
| Ziel | Kreuzentropie | Kreuzentropie |

Die letzte Zeile ist die wichtigste. Wie aus demselben Ziel ein Modell wird, das übersetzen, rechnen und programmieren kann, ist das Thema des nächsten Kapitels.`.replace(/~~~/g, '```'),
  her: [
    [r`Das Modell schreibt „Neu“. Warum folgt so oft „-stadt“ oder „-markt“, obwohl niemand ihm Wortteile beigebracht hat?`, r`In den Lernnamen folgt auf „Neu“ oft „s“ oder „m“. Attention gibt dem Modell Zugriff auf alle drei Buchstaben und nicht nur auf das „u“. Nach „Neus“ ist „t“ dann fast sicher. Die Wortteile entstehen als Kette aus lauter wahrscheinlichen nächsten Schritten.`],
    [r`Warum ist es ein gutes Zeichen, dass **neue** Namen entstehen?`, r`Ein reiner Speicher könnte nur Namen aus der Liste ausgeben. Dein Modell gibt auch ungesehenen Folgen eine sinnvolle Wahrscheinlichkeit, es **verallgemeinert**. Trainiere es in Einheit 30 auf 2000 Schritte weiter und zähl hier, wie viele Namen dann noch neu sind.`],
    [r`Kann ein solches Modell „lügen“?`, r`Es behauptet, „Herzbergen“ klinge nach einem deutschen Ort. Ob es ihn gibt, kommt in seinem Trainingsziel gar nicht vor. Genau das ist der Ursprung von **Halluzinationen** bei großen Modellen: Belohnt wird zunächst nur, was wahrscheinlich klingt.`]
  ],
  a: [
    { q: co(r`Schreib die ganze Schreib-Schleife selbst. ~modell(text)~ liefert die Liste der Chancen, ~ABC~ ist die Liste der Zeichen, ~ABC[0]~ ist das Ende-Zeichen. Damit das Ergebnis prüfbar ist, wähle immer das **wahrscheinlichste** Zeichen (Greedy).`), code: { start: `const ABC = ['·', 'a', 'n', 's'];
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
    { q: r`Dein Modell schreibt drei Buchstaben und dann das Ende, mit den Chancen $0,2$, $0,5$, $0,4$ und $0,25$. Wie wahrscheinlich war genau dieses Wort, in Prozent?`, a: 1, tol: .01, h: ['Produktregel. Das Ende zählt mit.'], l: r`$0,2 \cdot 0,5 \cdot 0,4 \cdot 0,25 = 0,01 = 1\,\%$`, r: () => 100 * .2 * .5 * .4 * .25 },
    { k: 1, q: r`Mit Temperatur nahe 0 schreibt dein Modell immer dasselbe Wort. Erkläre in zwei, drei Sätzen: Ist das dann auch das **insgesamt** wahrscheinlichste Wort? Finde ein Gegenbeispiel mit erfundenen Zahlen.`, frei: 1, h: ['Greedy wählt in jedem Schritt das Beste für den Moment. Kann ein schlechterer erster Schritt zu einem besseren Ganzen führen?'], l: r`Nein, nicht unbedingt. Beispiel: Erster Buchstabe a mit $0,6$ oder b mit $0,4$. Nach a verteilen sich die Chancen auf zehn Fortsetzungen zu je $0,1$. Nach b gibt es nur eine, mit $1,0$.

Greedy nimmt a und erhält ein Wort mit $0,6 \cdot 0,1 = 0,06$. Das Wort mit b hat aber $0,4 \cdot 1 = 0,4$. Es ist wie beim Gradientenabstieg: Der steilste Schritt im Moment führt nicht immer zum tiefsten Tal.` }
  ]
});
