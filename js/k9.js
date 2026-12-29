kapitel(9, 'Spezialisierte KIs');

const FBILD = ['................', '................', '...##########...', '...##########...', '...##########...', '...##########...', '...##########...', '...##########...', '................', '................'].map((z, i) => [...z].map((c, j) => (c === '#' ? .95 : .15) + .05 * ((i * 7 + j * 13) % 3 - 1)));
const KERNE = [['Kante senkrecht', [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]]], ['Kante waagerecht', [[-1, -1, -1], [0, 0, 0], [1, 1, 1]]], ['Weichzeichner', [[1, 1, 1], [1, 1, 1], [1, 1, 1]].map(z => z.map(v => v / 9))], ['Schärfen', [[0, -1, 0], [-1, 5, -1], [0, -1, 0]]]];
const falte = (B, K) => Array.from({ length: B.length - 2 }, (_, i) => Array.from({ length: B[0].length - 2 }, (_, j) => { let s = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) s += K[a][b] * B[i + a][j + b]; return s; }));
einheit({
  v: 2, t: 'Sehen: die Faltung', kurz: 'Faltung', l: 'Ein kleines Fenster gleitet über das Bild. So findet ein Dokumentenscanner die Ränder eines Blatts.',
  p: r`Links ein Bild: ein helles Blatt auf dunklem Tisch. Ein Fenster mit 3 × 3 Gewichten (der **Kern**) gleitet darüber. Rechts steht, was es an jeder Stelle meldet.

Tipp ins linke Bild, um das Fenster zu verschieben, und wechsle den Kern. Welcher findet die linke und rechte Kante, welcher die obere und untere?`,
  fig: {
    h: 366, s: { k: 0, i: 3, j: 2 }, knopf: [['Kern wechseln', s => { s.k = (s.k + 1) % 4; }]], tipp: (s, x, y) => { const j = Math.floor(x / s.b) - 1, i = Math.floor((y - 26) / s.b) - 1; if (j < 15 && i >= -1) { s.j = Math.max(0, Math.min(13, j)); s.i = Math.max(0, Math.min(7, i)); } },
    zeig: (g, s) => { const b = s.b = Math.min(24, (g.W - 20) / 31), K = KERNE[s.k][1], A = falte(FBILD, K), x = 16 * b + 16; g.text(0, 16, 'Bild', { c: 'mut', fs: 14 }); FBILD.forEach((z, i) => z.forEach((v, j) => g.kasten(j * b, 26 + i * b, b - 1, b - 1, { f: `rgb(${70 + 180 * v},${66 + 180 * v},${68 + 176 * v})` }))); g.roh(`<rect x="${s.j * b - 1}" y="${26 + s.i * b - 1}" width="${3 * b + 1}" height="${3 * b + 1}" fill="none" stroke="var(--acc)" stroke-width="3"/>`); g.text(x, 16, KERNE[s.k][0], { c: 'mut', fs: 14 }); g.tafel(A, x, 26 + b, { b, h: b, leer: 1, max: s.k < 2 ? 2.6 : 1.4, an: (i, j) => i === s.i && j === s.j }); const y = 26 + 10 * b + 14; K.forEach((z, a) => z.forEach((v, c) => g.text(20 + c * 44, y + 14 + a * 20, zahl(v, s.k === 2 ? 2 : 0), { a: 'middle', fs: 14 }))); },
    aus: s => { const A = falte(FBILD, KERNE[s.k][1]); return `Neun Bildpunkte mal neun Gewichte, addiert: <big>${zahl(A[s.i][s.j], 2)}</big>`; }
  },
  z: [['x', 'die Helligkeit der Bildpunkte: 0 ist schwarz, 1 ist weiß'], ['k', 'die neun Gewichte im Fenster, der Kern'], ['y', 'was das Fenster an dieser Stelle meldet']],
  f: r`Für einen Computer ist ein Bild eine Tafel aus Helligkeiten. Eine **Faltung** legt ein kleines Fenster darauf, nimmt jeden Bildpunkt mal das Gewicht darüber und zählt zusammen:

$$y = k_1 x_1 + k_2 x_2 + \dots + k_9 x_9$$

Das ist ein Skalarprodukt (Einheit 6). Dann rutscht das Fenster eine Stelle weiter und rechnet wieder, mit **denselben** neun Gewichten.

Früher dachten sich Menschen die Kerne aus. Heute lernt das Netz sie selbst, mit Gradientenabstieg.`,
  b: r`Der Kern für senkrechte Kanten hat in jeder Zeile $-1,\ 0,\ 1$. Er liegt auf einer Kante: links dunkel (0,2), rechts hell (0,9).

1. Eine Zeile: $-1 \cdot 0{,}2 + 0 \cdot 0{,}2 + 1 \cdot 0{,}9 = 0{,}7$
2. Drei Zeilen: $3 \cdot 0{,}7 = 2{,}1$, eine starke Meldung

Auf einer gleichmäßigen Fläche (überall 0,9) käme $-0{,}9 + 0{,}9 = 0$ heraus. Der Kern meldet sich nur an Kanten.`,
  her: [
    [r`Ein Bild mit $256 \cdot 256 = 65\,536$ Punkten soll in ein gleich großes verwandelt werden. Wie viele Gewichte bräuchte eine normale Schicht, in der jeder Punkt mit jedem verbunden ist? Und eine Faltung?`, r`Normale Schicht: $65\,536 \cdot 65\,536 \approx 4{,}3$ Milliarden. Faltung: **9**.`],
    [r`Auf welchen zwei Annahmen beruht dieser Trick?`, r`Erstens: Nachbarn gehören zusammen, ein kleines Fenster genügt. Zweitens: Eine Kante sieht links oben genauso aus wie rechts unten, also reichen überall dieselben Gewichte.`]
  ],
  merk: [['Faltung', r`y = \sum k_i\, x_i`, 'Ein wanderndes Skalarprodukt mit immer denselben Gewichten.']],
  a: [
    { id: 'o45_1', e: 1, q: r`Das Bildstück ist $${Mx([[0, 0, 1], [0, 0, 1], [0, 0, 1]])}$, der Kern $${Mx([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])}$. Was kommt heraus?`, a: 3, h: ['Nur die rechte Spalte des Bildes ist nicht null.'], l: r`$1 + 1 + 1 = 3$, eine starke Meldung: Hier geht es von dunkel nach hell.`, r: () => falte([[0, 0, 1], [0, 0, 1], [0, 0, 1]], KERNE[0][1])[0][0] },
    { id: 'n1', e: 1, q: r`Derselbe Kern liegt auf einer Fläche, in der alle neun Punkte die Helligkeit 0,5 haben. Was meldet er?`, a: 0, h: ['Links zählt negativ, rechts positiv.'], l: r`$-1,5 + 1,5 = 0$. Keine Kante, keine Meldung.`, r: () => falte([[.5, .5, .5], [.5, .5, .5], [.5, .5, .5]], KERNE[0][1])[0][0] },
    { id: 'n2', q: r`Ein Kern besteht aus neun Gewichten, die alle $\frac19$ sind. Was macht er mit dem Bild?`, o: ['Er findet Kanten.', 'Er bildet den Durchschnitt der Nachbarn, das Bild wird weicher.', 'Er macht das Bild schwarz.'], a: 1, h: ['Neun Werte addieren und durch 9 teilen, was ist das?'], l: 'Das ist der Durchschnitt, also ein Weichzeichner.' },
    { id: 'o45_3', k: 1, k: 1, q: co(r`Schreib die Faltung selbst, ohne Rand. ~X~ ist das Bild als Tafel, ~K~ ein $3 \times 3$-Kern. Das Ergebnis ist zwei Zeilen und zwei Spalten kleiner.`), code: { start: `function falte(X, K) {
  const Y = [];

  return Y;
}`, loesung: `function falte(X, K) {
  const Y = [];
  for (let i = 0; i + 2 < X.length; i++) {
    const zeile = [];
    for (let j = 0; j + 2 < X[0].length; j++) {
      let s = 0;
      for (let a = 0; a < 3; a++)
        for (let b = 0; b < 3; b++)
          s += K[a][b] * X[i + a][j + b];
      zeile.push(s);
    }
    Y.push(zeile);
  }
  return Y;
}`, tests: [['falte([[1,2,3],[4,5,6],[7,8,9]], [[0,0,0],[0,1,0],[0,0,0]])', [[5]]], ['falte([[0,0,1,1],[0,0,1,1],[0,0,1,1]], [[-1,0,1],[-1,0,1],[-1,0,1]])', [[3, 3]]], ['falte([[1,0,0],[0,0,0],[0,0,0],[0,0,1]], [[1,0,0],[0,0,0],[0,0,1]])', [[1], [1]]]] }, h: ['Vier Schleifen: außen i und j für die Stelle, innen a und b für das Fenster.', '`i + 2 < X.length`, damit das Fenster nicht hinausragt.', 'Für jede Zeile eine eigene Liste füllen und dann `Y.push(zeile)`.'], l: 'Vier Schleifen und eine Multiplikation. Alles andere am Netz des Scanners sind Wiederholungen davon.' }
  ]
});

const UNETZ = [[256, 8], [128, 16], [64, 32], [32, 64], [16, 128], [32, 64], [64, 32], [128, 16], [256, 8]];
einheit({
  id: '45b', v: 2, t: 'Erst das Ganze, dann die Einzelheiten', kurz: 'U-Netz', l: 'Ein kleines Fenster sieht nur neun Punkte. Wie erkennt ein Netz damit ein ganzes Blatt Papier?',
  p: r`Ein Bild wandert von links nach rechts durch ein **U-Netz**. Die Höhe zeigt, wie groß das Bild ist, die Breite, wie viele Karten übereinanderliegen.

Schieb den Regler durch. Was passiert auf dem Weg nach unten, was auf dem Weg zurück nach oben?`,
  fig: {
    h: 230, s: { i: 1 }, ctl: [['i', 'Station', 1, 9, 1]],
    zeig: (g, s) => { const i0 = Math.max(0, Math.round(s.i) - 1), b = g.W / 9; g.pfeil(b * 1.2, 24, b * 7.8, 24, { c: 'apr' }); g.text(g.W / 2, 14, 'Einzelheiten hinüberretten', { a: 'middle', c: 'mut', fs: 13 }); UNETZ.forEach(([h, k], i) => { const H = 22 * (Math.log2(h) - 2), w = 5 + 4 * (Math.log2(k) - 2); g.kasten(b * (i + .5) - w / 2, 205 - H, w, H, { f: i === i0 ? 'acc' : 'apr2', rx: 3 }); }); },
    aus: s => { const [h, k] = UNETZ[Math.max(0, Math.round(s.i) - 1)]; return `Bild <big>${h} × ${h}</big>, ${k} Karten`; },
    ziel: ['Ziel: Finde die engste Stelle.', s => Math.round(s.i) === 5, 'Hier ist das Bild winzig, aber jeder Punkt weiß etwas über einen großen Teil des Bildes.']
  },
  z: [[r`C_{\text{ein}}`, 'wie viele Karten (Kanäle) hineingehen'], [r`C_{\text{aus}}`, 'wie viele Karten herauskommen']],
  f: r`Ein Kern findet nur ein Muster. Darum benutzt man viele. Jeder liefert eine eigene Karte, einen **Kanal**. Auch ein Farbfoto hat schon drei Kanäle: Rot, Grün und Blau.

Jede Ausgabekarte braucht für jede Eingabekarte einen eigenen $3 \times 3$-Kern und dazu einen Bias:

$$\text{Parameter} = 9 \cdot C_{\text{ein}} \cdot C_{\text{aus}} + C_{\text{aus}}$$

Um das große Ganze zu sehen, macht man das Bild zwischendurch kleiner. Ein Fenster überblickt dann mehr. Danach wird es wieder groß, damit man **genau** sagen kann, wo etwas ist.

### Ein echtes Beispiel: der Scanner Flauve

Sein Netz bekommt ein Bild mit 256 × 256 Punkten und sagt für jeden Punkt: Ist hier Blatt, Kante oder Falz? Es hat 879 943 Parameter und läuft im Browser. Darin stecken alte Bekannte: Restverbindungen, AdamW und Kreuzentropie.`,
  b: r`Ein Farbfoto (3 Kanäle) soll in 16 Karten verwandelt werden.

1. Kerne: $9 \cdot 3 \cdot 16 = 432$
2. Bias: 16
3. Zusammen: 448 Parameter, egal wie groß das Foto ist`,
  her: [
    [r`Wie breit ist der Bereich, den ein Punkt nach **zwei** Faltungen „sieht“? Und nach zehn?`, r`Jede Faltung fügt links und rechts einen Punkt hinzu. Nach einer sind es 3, nach zwei 5, nach zehn nur 21. Für ein Bild mit 256 Punkten ist das wenig.`],
    [r`Man halbiert das Bild zwischendurch. Was bringt das?`, r`Ein Punkt im kleinen Bild steht für zwei Punkte im großen. Jede Halbierung **verdoppelt** also, was die späteren Schichten überblicken.`]
  ],
  merk: [['Parameter einer Faltung', r`9 \cdot C_{\text{ein}} \cdot C_{\text{aus}} + C_{\text{aus}}`, 'Für Kerne der Größe 3 mal 3.']],
  a: [
    { id: 'n1', e: 1, q: r`Aus einem Kanal soll wieder ein Kanal werden. Wie viele Parameter hat die Faltung mit einem $3 \times 3$-Kern und einem Bias?`, a: 10, h: [r`$9 \cdot 1 \cdot 1 + 1$`], l: '10', r: () => 9 * 1 * 1 + 1 },
    { id: 'n2', e: 1, q: r`Ein Bild mit 256 Punkten Breite wird dreimal halbiert. Wie breit ist es dann?`, a: 32, h: ['256, 128, …'], l: '256, 128, 64, 32', r: () => 256 / 2 ** 3 },
    { id: 'o45_0', g: R => { const a = [8, 16, 32, 64][ganz(R, 0, 3)], b = a * [1, 2][ganz(R, 0, 1)]; return { q: r`Eine Faltung mit $3 \times 3$-Kernen macht aus ${a} Kanälen ${b}. Wie viele Parameter hat sie (mit einem Bias pro Ausgangskanal)?`, a: 9 * a * b + b, l: r`$9 \cdot ${a} \cdot ${b} + ${b} = ${9 * a * b + b}$` }; }, q: '', h: [r`$9 \cdot C_{\text{ein}} \cdot C_{\text{aus}} + C_{\text{aus}}$`] },
    { id: 'n3', k: 1, q: r`Eine Schicht macht aus $C$ Kanälen wieder $C$. Man verdoppelt $C$. Auf ungefähr das Wievielfache wächst die Zahl der Parameter?`, a: 4, tol: .1, h: [r`Vergleiche $9 \cdot C \cdot C$ mit $9 \cdot 2C \cdot 2C$.`], l: r`$2C \cdot 2C = 4C^2$, also das Vierfache. Der Bias fällt kaum ins Gewicht.`, r: () => { const p = c => 9 * c * c + c; return p(2e4) / p(1e4); } }
  ],
  q: ['[Ronneberger u. a., U-Net: Convolutional Networks for Biomedical Image Segmentation (2015)](https://arxiv.org/abs/1505.04597)']
});

const KANTE = [0, 0, 0, 0, 1, 1, 0, 0, 0, 0];
const dice = (p, y) => 1 - 2 * p.reduce((s, v, i) => s + v * y[i], 0) / (p.reduce((a, b) => a + b, 0) + y.reduce((a, b) => a + b, 0));
einheit({
  id: '45c', v: 2, t: 'Der Trick der faulen KI', kurz: 'Seltene Dinge finden', l: '80 Prozent richtig und trotzdem völlig nutzlos. Wie man ein Netz dazu bringt, seltene Dinge zu suchen.',
  p: r`Zehn Bildpunkte. Oben die Wahrheit: Nur zwei davon sind Kante. Unten die Antwort eines faulen Netzes: „nirgends Kante“.

Schau auf die Trefferquote. Klingt gut, oder? Tipp nun auf die unteren Felder und verbessere die Antwort. Welche der beiden Zahlen ist ehrlicher?`,
  fig: {
    h: 150, s: { p: KANTE.map(() => 0) }, tipp: (s, x, y) => { const i = Math.floor(x / s.b); if (y > 80 && i >= 0 && i < 10) s.p[i] = 1 - s.p[i]; },
    zeig: (g, s) => { const b = s.b = g.W / 10; g.text(0, 14, 'Wahrheit', { c: 'mut', fs: 13 }); g.text(0, 88, 'Antwort des Netzes (antippen)', { c: 'mut', fs: 13 }); KANTE.forEach((v, i) => g.kasten(i * b, 22, b - 3, 40, { f: v ? 'acc' : 'line', rx: 4 })); s.p.forEach((v, i) => g.kasten(i * b, 97, b - 3, 44, { f: v ? 'apr' : 'line', rx: 4 })); },
    aus: s => `Trefferquote ${zahl(s.p.filter((v, i) => v === KANTE[i]).length * 10, 0)} %, Dice-Verlust <big>${zahl(dice(s.p, KANTE))}</big>`,
    ziel: ['Ziel: Dice-Verlust 0', s => dice(s.p, KANTE) < .001, 'Genau: Erst wenn sich beide Muster decken, ist der Verlust null.']
  },
  z: [['p_i', 'die Antwort des Netzes für Punkt i: 1 heißt „sicher Kante“'], ['y_i', 'die Wahrheit für Punkt i: 1 ist Kante, 0 nicht']],
  f: r`In einem Foto von einem Blatt gehören nur wenige Punkte zur Kante. Ein Netz, das immer „keine Kante“ sagt, liegt fast überall richtig und hat trotzdem nichts gefunden.

Der **Dice-Verlust** lässt sich davon nicht täuschen. Er misst, wie gut sich zwei Muster **überdecken**:

$$L = 1 - \frac{2 \cdot \text{gemeinsam}}{\text{gemeldet} + \text{wahr}}$$

- gemeinsam: Summe aller $p_i \cdot y_i$
- gemeldet: Summe aller $p_i$
- wahr: Summe aller $y_i$

Perfekte Überdeckung ergibt 0, gar keine ergibt 1.`,
  b: r`Vier Punkte. Antwort $(1;\ 1;\ 0;\ 0)$, Wahrheit $(1;\ 0;\ 0;\ 0)$.

1. gemeinsam: $1 \cdot 1 + 1 \cdot 0 = 1$
2. gemeldet: 2, wahr: 1
3. $L = 1 - \frac{2 \cdot 1}{2 + 1} = 1 - \frac23 \approx 0{,}33$`,
  her: [
    [r`Woher kommt die 2 im Zähler? Setz zwei gleiche Muster mit je 5 Punkten ein.`, r`Gemeinsam sind 5, im Nenner steht $5 + 5 = 10$. Ohne die 2 käme $\frac{5}{10}$ heraus. Mit der 2 ist es genau 1, und der Verlust ist 0.`],
    [r`Kennst du das Problem der „faulen Trefferquote“ auch außerhalb der KI?`, r`Ein Test auf eine seltene Krankheit, der immer „gesund“ sagt, liegt bei 99,9 % der Menschen richtig. Bei seltenen Dingen muss man immer fragen: Wie viele der **echten** Fälle wurden gefunden?`]
  ],
  merk: [['Dice-Verlust', r`1 - \frac{2\sum p_i y_i}{\sum p_i + \sum y_i}`, 'Misst Überdeckung, gut bei seltenen Dingen.']],
  a: [
    { id: 'n1', e: 1, q: r`Von 100 Punkten sind 3 Kante. Das Netz sagt immer „keine Kante“. Wie hoch ist seine Trefferquote in Prozent?`, a: 97, h: ['Wo liegt es richtig?'], l: 'Bei 97 von 100 Punkten. Gefunden hat es keine einzige Kante.', r: () => 100 - 3 },
    { id: 'n2', e: 1, q: r`Und wie groß ist sein Dice-Verlust?`, a: 1, h: ['gemeinsam = 0'], l: r`$1 - \frac{0}{0 + 3} = 1$, der schlechteste Wert.`, r: () => dice([0, 0, 0], [1, 1, 1]) },
    { id: 'o45_2', q: r`Vier Bildpunkte, Vorhersage $\vec p = (0,8;\ 0,6;\ 0,2;\ 0)$, Wahrheit $\vec y = (1;\ 1;\ 0;\ 0)$. Wie groß ist der Dice-Verlust?`, a: 1 - 2.8 / 3.6, tol: .002, h: [r`$\sum p_i y_i = 1,4$`, r`$\sum p_i + \sum y_i = 1,6 + 2$`], l: r`$1 - \frac{2,8}{3,6} \approx 0,222$`, r: () => { const p = [.8, .6, .2, 0], y = [1, 1, 0, 0]; return 1 - 2 * p.reduce((s, v, i) => s + v * y[i], 0) / (1.6 + 2); } }
  ]
});

const KB = [112, 56, 32, 28, 16, 14];
einheit({
  v: 2, t: 'Ein Bild wird zu Tokens', kurz: 'Vision Transformer', l: 'Man schneidet ein Bild in Kacheln und behandelt jede wie ein Wort. Mehr braucht ein Transformer nicht, um zu sehen.',
  p: r`Das Bild hat 224 × 224 Punkte. Der Regler bestimmt, wie groß die Kacheln sind.

Mach sie kleiner. Wie schnell wächst die Zahl der Tokens? Und was kostet das, wenn jedes Token jedes andere anschaut?`,
  fig: {
    h: 300, s: { i: 1 }, ctl: [['i', 'Kachelbreite in Punkten', 0, 5, 1, v => KB[v]]],
    zeig: (g, s) => { const L = 280, x = (g.W - L) / 2, n = 224 / KB[s.i]; g.kasten(x, 8, L, L, { f: 't3', rx: 0 }); g.kasten(x, 198, L, 90, { f: 'apr2', rx: 0 }); g.roh(`<circle cx="${x + 215}" cy="70" r="30" fill="var(--apr)"/><rect x="${x + 60}" y="140" width="110" height="90" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><path d="M${x + 45} 142 L${x + 115} 85 L${x + 185} 142 Z" fill="var(--acc)"/><rect x="${x + 100}" y="180" width="30" height="50" fill="var(--ink)"/>`); for (let i = 0; i <= n; i++) { const v = L * i / n; g.linie(x + v, 8, x + v, 8 + L, { c: 'w', w: n > 8 ? 1.2 : 2.5 }); g.linie(x, 8 + v, x + L, 8 + v, { c: 'w', w: n > 8 ? 1.2 : 2.5 }); } },
    aus: s => `<big>${(224 / KB[s.i]) ** 2}</big> Tokens`,
    ziel: ['Ziel: Zerleg das Bild in genau 256 Tokens.', s => KB[s.i] === 14, 'Genau: 16 Kacheln pro Zeile, 16 Zeilen.']
  },
  z: [[r`\text{Bildbreite}`, 'wie viele Punkte das Bild in einer Zeile hat'], [r`\text{Kachelbreite}`, 'wie viele Punkte eine Kachel in einer Zeile hat']],
  f: r`Ein Transformer verarbeitet Folgen von Vektoren. Dass es Wörter sind, ist ihm egal. Der **Vision Transformer** nutzt das aus:

1. Bild in Kacheln schneiden, oft $16 \times 16$ Punkte
2. Die Zahlen jeder Kachel hintereinanderschreiben und mit einer Matrix in einen Vektor verwandeln
3. Sagen, wo die Kachel lag (Einheit 25)
4. Ab hier ist es ein ganz normaler Transformer

$$\text{Tokens} = \left(\frac{\text{Bildbreite}}{\text{Kachelbreite}}\right)^2$$`,
  b: r`Ein Bild mit $64 \times 64$ Punkten, Kacheln mit $16 \times 16$:

1. Pro Zeile: $64 : 16 = 4$ Kacheln
2. Insgesamt: $4^2 = 16$ Tokens
3. In jeder Kachel stecken $16 \cdot 16 = 256$ Punkte, bei drei Farben also 768 Zahlen.`,
  her: [
    [r`Man halbiert die Kachelbreite. Was passiert mit der Zahl der Tokens, und was mit der Rechenarbeit für Attention?`, r`Viermal so viele Tokens. Attention vergleicht jedes mit jedem, also $4 \cdot 4 = 16$-mal so viel Arbeit (Einheit 20b).`],
    [r`Eine Faltung weiß von Anfang an, dass Nachbarn zusammengehören. Ein Transformer nicht. Wann ist was besser?`, r`Bei wenig Daten hilft das eingebaute Wissen, also gewinnt die Faltung. Bei sehr viel Daten lernt der Transformer die Nachbarschaft selbst und ist freier. Für einen kleinen Scanner ist das U-Netz die bessere Wahl.`]
  ],
  merk: [['Vision Transformer', r`(\text{Bildbreite} / \text{Kachelbreite})^2 \text{ Tokens}`, 'Ein Bild ist eine Folge von Kacheln.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Bild hat $100 \times 100$ Punkte, die Kacheln $10 \times 10$. Wie viele Tokens entstehen?`, a: 100, h: ['10 pro Zeile.'], l: r`$10^2 = 100$`, r: () => (100 / 10) ** 2 },
    { id: 'o46_0', e: 1, g: R => { const [w, k] = [[224, 16], [224, 14], [336, 14], [384, 16], [448, 32]][ganz(R, 0, 4)]; return { q: r`Ein Bild hat ${w} × ${w} Punkte, die Kacheln ${k} × ${k}. Wie viele Tokens entstehen?`, a: (w / k) ** 2, l: r`$\left(\frac{${w}}{${k}}\right)^2 = ${w / k}^2 = ${(w / k) ** 2}$` }; }, q: '', h: ['Kacheln pro Zeile mal Kacheln pro Spalte.'] },
    { id: 'o46_1', q: r`Eine Kachel mit $16 \times 16$ Punkten und drei Farben soll zu einem Vektor mit 768 Zahlen werden. Wie viele Gewichte hat die Matrix dafür (ohne Bias)?`, a: 589824, h: [r`Eingabe: $16 \cdot 16 \cdot 3$ Zahlen.`], l: r`$768 \cdot 768 = 589\,824$. Dass $16 \cdot 16 \cdot 3$ auch genau 768 ergibt, ist ein hübscher Zufall: Die Breite 768 stammt vom Sprachmodell BERT.`, r: () => 16 * 16 * 3 * 768 }
  ],
  q: ['[Dosovitskiy u. a., An Image is Worth 16x16 Words (2020)](https://arxiv.org/abs/2010.11929)']
});

const CB = ['Hund am Strand', 'rotes Auto', 'Pizza', 'Eiffelturm'], CI = ['🐕', '🚗', '🍕', '🗼'], CS0 = [[.31, .12, .09, .14], [.13, .29, .1, .15], [.11, .08, .33, .1], [.17, .14, .11, .3]];
einheit({
  id: '46b', v: 2, t: 'Bilder und Sprache verbinden', kurz: 'CLIP', l: 'Ein Bild und seine Beschreibung sollen am selben Ort landen. Dann kann eine KI Bilder verstehen, ohne dass jemand Etiketten klebt.',
  p: r`Jedes Bild und jeder Text ist ein Vektor. Die Tafel zeigt, wie ähnlich sie sich sind. In jeder **Zeile** soll der richtige Text gewinnen, also das Feld auf der Diagonale.

Die Unterschiede sind klein. Dreh an der Temperatur und lass dir die Chancen zeigen. Wie verstärkt der Softmax die Unterschiede?`,
  fig: {
    h: 270, s: { T: .5, a: 0 }, ctl: [['T', 'Temperatur', .02, .5, .01]], knopf: [['Ähnlichkeit oder Chance zeigen', s => { s.a = 1 - s.a; }]],
    zeig: (g, s) => { const b = Math.min(130, (g.W - 60) / 4), M = s.a ? CS0.map(z => soft(z, s.T)) : CS0; g.tafel(M, 50, 40, { b, h: 52, max: s.a ? 1 : .4, n: 2, fs: 16, an: (i, j) => i === j }); CB.forEach((t, j) => g.text(50 + j * b + b / 2, 28, g.W < 560 ? t.split(' ').pop() : t, { a: 'middle', fs: 14 })); CI.forEach((t, i) => g.text(20, 74 + i * 52, t, { a: 'middle', fs: 26 })); },
    aus: s => { const M = CS0.map(z => soft(z, s.T)); return `Verlust (Kreuzentropie der Diagonale): <big>${zahl(-M.reduce((a, z, i) => a + Math.log(z[i]), 0) / 4, 3)}</big>`; },
    ziel: ['Ziel: Verlust unter 0,2', s => -CS0.map(z => soft(z, s.T)).reduce((a, z, i) => a + Math.log(z[i]), 0) / 4 < .2, 'Geschafft. CLIP lernt die Temperatur beim Training selbst, sie begann bei 0,07.']
  },
  z: [[r`\vec b`, 'der Vektor eines Bildes, Länge 1'], [r`\vec t`, 'der Vektor eines Textes, Länge 1'], ['T', 'die Temperatur, sie macht Unterschiede schärfer oder weicher'], ['B', 'wie viele Bild-Text-Paare im Stapel sind']],
  f: r`**CLIP** besteht aus zwei Netzen: eins für Bilder, eins für Texte. Beide geben einen Vektor aus. Ähnlichkeit misst man mit dem Skalarprodukt:

$$\text{Punktzahl} = \frac{\vec b \cdot \vec t}{T}$$

Zum Lernen braucht man nur Bilder mit ihren Bildunterschriften aus dem Internet. In einem Stapel gehört zu jedem Bild **ein** richtiger Text. Alle anderen Texte im Stapel dienen als falsche Antworten. Softmax und Kreuzentropie kennst du schon. Dasselbe macht man noch einmal umgekehrt, von Text zu Bild.

OpenAI trainierte 2021 mit 400 Millionen Paaren.

Danach kann CLIP Dinge einordnen, die nie jemand beschriftet hat: Man schreibt „Foto eines Dackels“ und „Foto eines Mopses“ und nimmt den Text, der besser passt.`,
  b: r`Ein Bild, zwei Texte. Ähnlichkeit: richtig 0,3, falsch 0,2. Temperatur $T = 0{,}05$.

1. Punktzahlen: $\frac{0{,}3}{0{,}05} = 6$ und $\frac{0{,}2}{0{,}05} = 4$
2. Vorsprung: 2
3. Chance für den richtigen Text: $\sigma(2) \approx 88\,\%$

Bei $T = 1$ wäre der Vorsprung nur 0,1, und die Chance läge bei 52 %.`,
  her: [
    [r`Warum müssen alle Vektoren die Länge 1 haben?`, r`Beim Skalarprodukt zählt auch die Länge. Das Netz könnte sonst einfach alle Vektoren länger machen und bekäme große Unterschiede, ohne etwas über Bilder zu lernen. Mit Länge 1 zählt nur die Richtung.`],
    [r`Wozu ein großer Stapel? OpenAI nahm 32 768 Paare auf einmal.`, r`Unter 32 768 Texten sind sicher einige, die **fast** passen: ein anderer Hund, ein anderer Strand. Aus schwierigen Verwechslungen lernt man am meisten.`]
  ],
  merk: [['Bild und Text vergleichen', r`\vec b \cdot \vec t \,/\, T`, 'Zusammengehörige Paare sollen gewinnen.']],
  a: [
    { id: 'n1', e: 1, q: r`In einem Stapel sind 8 Bild-Text-Paare. Wie viele **falsche** Texte gibt es für jedes Bild?`, a: 7, h: ['Einer ist richtig.'], l: r`$8 - 1 = 7$`, r: () => 8 - 1 },
    { id: 'n2', e: 1, q: r`Ähnlichkeit 0,4 und Temperatur 0,1. Wie groß ist die Punktzahl?`, a: 4, h: [r`$0,4 : 0,1$`], l: '4', r: () => .4 / .1 },
    { id: 'o46_2', q: r`Ähnlichkeiten in einer Zeile: richtig $0,3$, falsch $0,1$ (nur zwei Texte). Wie wahrscheinlich ist der richtige bei Temperatur $0,1$?`, a: .8808, tol: .002, h: [r`$\sigma\left(\frac{0,3 - 0,1}{0,1}\right)$`], l: r`$\sigma(2) \approx 0,881$. Bei Temperatur 1 wären es nur 55 %.`, r: () => soft([.3, .1], .1)[0] },
    { id: 'o46_3', k: 1, k: 1, q: r`Ein Stapel hat $B$ Paare. Für jeden falschen Text ist die Ähnlichkeit $0,1$, für den richtigen $0,4$, und $T = 0,05$. Bei welchem $B$ hat der richtige Text genau noch 50 %? (Ganze Zahl, $e^6 \approx 403,4$)`, a: 404, tol: 1.1, h: [r`$\frac{e^{8}}{e^{8} + (B-1) e^{2}} = \frac12$`, r`$B - 1 = e^{8 - 2}$`], l: r`$B - 1 = e^6 \approx 403$, also $B \approx 404$. Größere Stapel verlangen immer deutlichere Unterschiede zwischen richtig und falsch.`, r: () => { let B = 2; while (Math.exp(8) / (Math.exp(8) + (B - 1) * Math.exp(2)) > .5) B++; return B; } }
  ],
  q: ['[Radford u. a., Learning Transferable Visual Models From Natural Language Supervision (CLIP, 2021)](https://arxiv.org/abs/2103.00020)']
});

const HERZ = Array.from({ length: 160 }, (_, i) => { const t = i / 160 * 2 * Math.PI; return [Math.sin(t) ** 3 * 1.5, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 11.3 + .15]; });
const RAU = HERZ.map((_, i) => { const R = Zufall(i * 97 + 3), n = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.2832 * R()); return [n(), n()]; });
einheit({
  v: 2, t: 'Ein Bild zerstören', kurz: 'Verrauschen', l: 'Bildgeneratoren beginnen mit dem Gegenteil: Sie sehen zu, wie Bilder im Rauschen verschwinden.',
  p: r`160 Punkte bilden ein Herz. Der Regler mischt Rauschen dazu, bis nichts mehr zu erkennen ist.

Ab wann würdest du das Herz nicht mehr erkennen?`,
  fig: {
    h: 390, gleich: 1, x: [-3, 3], y: [-2.4, 2.4], s: { t: 0, r: 0 }, ctl: [['t', 'Rauschen, Zeit t', 0, 1, .01]], knopf: [['Rauschen einzeichnen', s => { s.r = 1 - s.r; }]],
    zeig: (g, s) => { const a = Math.cos(s.t * Math.PI / 2), b = Math.sin(s.t * Math.PI / 2); HERZ.forEach((p, i) => { const x = a * p[0] + b * RAU[i][0], y = a * p[1] + b * RAU[i][1]; if (s.r && i % 5 === 0) g.linie(a * p[0], a * p[1], x, y, { c: 'line', w: 1.5 }); g.pt(x, y, { c: i % 2 ? 'acc' : 'apr', r: 4, s: 'no' }); }); },
    aus: s => { const a = Math.cos(s.t * Math.PI / 2) ** 2; return `Anteil Bild ${zahl(100 * a, 0)} %, Anteil Rauschen ${zahl(100 - 100 * a, 0)} % (gemessen als Varianz)`; }
  },
  z: [['x_0', 'ein Bildpunkt des sauberen Bildes'], [r`\varepsilon`, 'Epsilon, das Rauschen: eine zufällige Zahl, meist zwischen −2 und 2'], [r`\bar\alpha`, 'gesprochen „Alpha quer“, der Anteil des Bildes: 1 ist nur Bild, 0 nur Rauschen'], ['x_t', 'der gemischte Bildpunkt zur Zeit t']],
  f: r`Man mischt jeden Bildpunkt mit einer Zufallszahl, wie Farbe mit Wasser:

$$x_t = \sqrt{\bar\alpha} \cdot x_0 + \sqrt{1 - \bar\alpha} \cdot \varepsilon$$

| $\bar\alpha$ | Anteil Bild $\sqrt{\bar\alpha}$ | Anteil Rauschen $\sqrt{1 - \bar\alpha}$ |
| 1 | 1 | 0 |
| 0,64 | 0,8 | 0,6 |
| 0 | 0 | 1 |

Zerstören ist leicht, das kann ein Zufallsgenerator. In der nächsten Einheit lernt ein Netz, es rückgängig zu machen.`,
  b: r`$x_0 = 2$, Rauschen $\varepsilon = -1$, $\bar\alpha = 0{,}64$.

1. $\sqrt{0{,}64} = 0{,}8$ und $\sqrt{1 - 0{,}64} = \sqrt{0{,}36} = 0{,}6$
2. $x_t = 0{,}8 \cdot 2 + 0{,}6 \cdot (-1) = 1$`,
  her: [
    [r`Warum die Wurzeln? Rechne $0{,}8^2 + 0{,}6^2$.`, r`$0{,}64 + 0{,}36 = 1$. Es ist wie Pythagoras: Bild und Rauschen stehen senkrecht aufeinander, und die Gesamtlänge bleibt immer 1. Das Netz bekommt also immer Zahlen in derselben Größenordnung, egal wie viel Rauschen darin steckt.`],
    [r`Man kann in vielen kleinen Schritten verrauschen, jeder lässt den Anteil $\alpha$ übrig. Was bleibt nach zwei Schritten?`, r`$\alpha \cdot \alpha$, wie beim Zinseszins. Nach 100 Schritten $\alpha^{100}$. Darum kann man direkt zu jeder Stufe springen, ohne die Schritte dazwischen zu rechnen.`]
  ],
  merk: [['Verrauschen', r`x_t = \sqrt{\bar\alpha}\, x_0 + \sqrt{1 - \bar\alpha}\, \varepsilon`, 'Bild und Zufall mischen.']],
  a: [
    { id: 'n1', e: 1, q: r`$\bar\alpha = 0,36$. Mit welcher Zahl wird das **Bild** malgenommen?`, a: .6, h: [r`$\sqrt{0,36}$`], l: '0,6', r: () => Math.sqrt(.36) },
    { id: 'n2', e: 1, q: r`Und mit welcher Zahl das **Rauschen**?`, a: .8, h: [r`$\sqrt{1 - 0,36}$`], l: r`$\sqrt{0,64} = 0,8$`, r: () => Math.sqrt(1 - .36) },
    { id: 'o47_0', g: R => { const a = [.64, .36, .8464, .1296][ganz(R, 0, 3)], x = nz(R, -5, 5), e = nz(R, -2, 2), u = Math.sqrt(a), v = Math.sqrt(1 - a), w = u * x + v * e; return { q: r`Ein Bildpunkt hat $x_0 = ${x}$, das Rauschen ist $\varepsilon = ${e}$, und $\bar\alpha_t = ${zahl(a, 4)}$. Wie groß ist $x_t$?`, a: w, tol: .006, l: r`$${zahl(u)} \cdot ${x < 0 ? `(${x})` : x} + ${zahl(v, 3)} \cdot ${e < 0 ? `(${e})` : e} \approx ${zahl(w, 3)}$` }; }, q: '', h: [r`$\sqrt{\bar\alpha_t}$ und $\sqrt{1 - \bar\alpha_t}$ zuerst ausrechnen.`] },
    { id: 'o47_1', q: r`Jeder von 100 Schritten hat $\alpha = 0,98$. Wie groß ist $\bar\alpha$ am Ende?`, a: .1326, tol: .002, h: [r`$0,98^{100}$`, r`$\approx e^{-2}$`], l: r`$0,98^{100} \approx 0,133$. Vom Bild ist noch gut ein Achtel der Varianz übrig.`, r: () => { let a = 1; for (let i = 0; i < 100; i++) a *= .98; return a; } }
  ],
  q: ['[Ho, Jain, Abbeel, Denoising Diffusion Probabilistic Models (2020)](https://arxiv.org/abs/2006.11239)']
});

const LACH = ['..####..', '.#....#.', '#.#..#.#', '#......#', '#.#..#.#', '#..##..#', '.#....#.', '..####..'].map(z => [...z].map(c => c === '#' ? 1 : -1));
const LRAU = LACH.map((z, i) => z.map((_, j) => { const R = Zufall(i * 31 + j * 7 + 5); return Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.2832 * R()); }));
const LV = LRAU.flat().reduce((a, v) => a + v * v, 0) / 64;
einheit({
  id: '47b', v: 2, t: 'Das Rauschen erraten', kurz: 'Diffusion', l: 'Wer genau weiß, was gestört wurde, kann es abziehen. Übrig bleibt das Bild.',
  p: r`Links ein verrauschtes Bild. Das Netz rät, welches Rauschen darin steckt, und zieht es ab. Rechts steht das Ergebnis.

Der Regler sagt, wie viel vom Rauschen das Netz erkennt. Was passiert, wenn es zu wenig abzieht? Und wenn es zu viel abzieht?`,
  fig: {
    h: 200, s: { q: 0 }, ctl: [['q', 'Anteil, den das Netz abzieht', 0, 1.6, .05, v => zahl(v * 100, 0) + ' %']],
    zeig: (g, s) => { const b = Math.min(21, (g.W - 24) / 16), mal = (M, x) => M.forEach((z, i) => z.forEach((v, j) => { const t = Math.max(0, Math.min(1, (v + 1) / 2)); g.kasten(x + j * b, 24 + i * b, b + .5, b + .5, { f: `rgb(${Math.round(255 - 79 * t)},${Math.round(240 - 205 * t)},${Math.round(238 - 159 * t)})`, rx: 0 }); })), a = .6, r = .8, x2 = g.W - 8 * b; g.text(0, 14, 'verrauscht', { c: 'mut', fs: 13 }); g.text(x2, 14, 'nach dem Abziehen', { c: 'mut', fs: 13 }); mal(LACH.map((z, i) => z.map((v, j) => a * v + r * LRAU[i][j])), 0); mal(LACH.map((z, i) => z.map((v, j) => v + r / a * (1 - s.q) * LRAU[i][j])), x2); },
    aus: s => `Verlust <big>${zahl(LV * (1 - s.q) ** 2)}</big>`,
    ziel: ['Ziel: Verlust unter 0,01', s => LV * (1 - s.q) ** 2 < .01, 'Ein Gesicht! Ein echtes Netz trifft nie perfekt, darum geht es beim Malen in vielen kleinen Schritten vor.']
  },
  z: [[r`\varepsilon`, 'das Rauschen, das wirklich dazugemischt wurde'], [r`\hat\varepsilon`, 'gesprochen „Epsilon Dach“, das Rauschen, das das Netz vermutet'], [r`\hat x_0`, 'das saubere Bild, das daraus folgt']],
  f: r`**Lernen.** Nimm ein Bild, misch Rauschen dazu und frag das Netz, welches Rauschen es war. Du weißt es ja, denn du hast es selbst dazugemischt. Der Verlust ist der quadratische Fehler aus Einheit 2:

$$L = (\varepsilon - \hat\varepsilon)^2$$

**Zurückrechnen.** Kennt man das Rauschen, stellt man die Mischformel einfach um:

$$\hat x_0 = \frac{x_t - \sqrt{1 - \bar\alpha} \cdot \hat\varepsilon}{\sqrt{\bar\alpha}}$$

**Malen.** Beginne mit reinem Zufall. Lass das Netz raten, zieh nur einen kleinen Teil ab, frag wieder. Nach vielen Schritten steht ein Bild da, das es nie gab. Dein Text wirkt dabei mit, meist über Attention.`,
  b: r`$x_t = 1$, $\bar\alpha = 0{,}64$, das Netz vermutet $\hat\varepsilon = -1$.

1. Rauschen abziehen: $1 - 0{,}6 \cdot (-1) = 1{,}6$
2. Durch 0,8 teilen: $\hat x_0 = 2$

Genau der Bildpunkt aus dem Beispiel der letzten Einheit.`,
  her: [
    [r`Stell $x_t = 0{,}8 \cdot x_0 + 0{,}6 \cdot \varepsilon$ selbst nach $x_0$ um.`, r`Erst $0{,}6 \cdot \varepsilon$ abziehen, dann durch $0{,}8$ teilen: $x_0 = \frac{x_t - 0{,}6\,\varepsilon}{0{,}8}$.`],
    [r`Warum kann das Netz in fast reinem Rauschen überhaupt etwas erkennen?`, r`Es hat Millionen Bilder gesehen und weiß, was wahrscheinlich ist: Himmel ist oben, Augen kommen paarweise. Am Anfang rät es nur grob, ungefähr „hell oben, dunkel unten“. Mit jedem Schritt wird das Bild klarer, und das Raten leichter.`]
  ],
  merk: [['Diffusionsverlust', r`(\varepsilon - \hat\varepsilon)^2`, 'Errate das Rauschen.'], ['Zurückrechnen', r`\hat x_0 = \frac{x_t - \sqrt{1 - \bar\alpha}\,\hat\varepsilon}{\sqrt{\bar\alpha}}`, 'Rauschen abziehen, dann teilen.']],
  a: [
    { id: 'n1', e: 1, q: r`Das echte Rauschen war 0,5, das Netz rät 0,2. Wie groß ist der Verlust?`, a: .09, h: [r`$(0,5 - 0,2)^2$`], l: r`$0,3^2 = 0,09$`, r: () => (.5 - .2) ** 2 },
    { id: 'n2', e: 1, q: r`Woher weiß man beim Training, welches Rauschen im Bild steckt?`, o: ['Menschen haben es nachgemessen.', 'Man hat es selbst dazugemischt.', 'Man weiß es nicht.'], a: 1, h: ['Wer hat das Bild zerstört?'], l: 'Darum braucht man keine Etiketten. Jedes Bild liefert beliebig viele Übungen.' },
    { id: 'o47_2', q: r`$x_t = 2$, das Netz schätzt $\hat\varepsilon = 0,5$, und $\bar\alpha_t = 0,64$. Welches $\hat x_0$ folgt daraus?`, a: 2.125, tol: .002, h: [r`$\frac{2 - 0,6 \cdot 0,5}{0,8}$`], l: r`$\frac{1,7}{0,8} = 2,125$`, r: () => (2 - Math.sqrt(.36) * .5) / Math.sqrt(.64) },
    { id: 'o47_3', k: 1, k: 1, q: r`Ein Trainingsdatensatz besteht aus nur zwei „Bildern“: $x_0 = 1$ und $x_0 = -1$, beide gleich häufig. Du siehst $x_t = 0,5$ bei $\bar\alpha_t = 0,36$. Wie wahrscheinlich war das Original $+1$? (Tipp: Die Dichte der Normalverteilung ist proportional zu $e^{-d^2 / (2 s^2)}$ mit Abstand $d$ und Varianz $s^2 = 0,64$.)`, a: .7186, tol: .004, h: [r`Erwartete Orte: $0,6 \cdot 1$ und $0,6 \cdot (-1)$. Abstände: $0,1$ und $1,1$.`, r`Bayes: $\frac{e^{-0,01/1,28}}{e^{-0,01/1,28} + e^{-1,21/1,28}}$`, r`Das ist $\sigma\left(\frac{1,21 - 0,01}{1,28}\right)$.`], l: r`$\sigma(0,9375) \approx 0,719$. Das beste Netz würde als sauberes Bild $\hat x_0 = 0,719 - 0,281 = 0,44$ schätzen, also den **Durchschnitt** der möglichen Originale. Darum sehen frühe Schätzungen verschwommen aus.`, r: () => { const f = d => Math.exp(-d * d / 1.28); return f(.1) / (f(.1) + f(1.1)); } }
  ],
  q: ['[Ho, Jain, Abbeel, Denoising Diffusion Probabilistic Models (2020)](https://arxiv.org/abs/2006.11239)']
});

const zerfall = n => { let c = 100; const P = [[0, 100]]; for (let i = 1; i <= n; i++) { c += 10 / n * -.3 * c; P.push([10 * i / n, c]); } return P; };
einheit({
  v: 2, t: 'Gleichungen, die Bewegung beschreiben', kurz: 'Differentialgleichung', l: 'Manchmal weiß man nicht, wo etwas ist, sondern nur, wie schnell es sich gerade ändert. Das genügt.',
  p: r`Ein Medikament im Blut wird abgebaut: Je mehr da ist, desto schneller verschwindet es. Die glatte Kurve ist die Wahrheit. Die eckige Linie rechnet der Computer in wenigen Schritten nach.

Erhöhe die Zahl der Schritte. Ab wann passen beide gut zusammen?`,
  fig: {
    h: 310, x: [0, 10], y: [0, 100], s: { n: 4 }, ctl: [['n', 'Schritte', 4, 30, 1]],
    zeig: (g, s) => { g.achsen('Stunden', 'mg'); g.skala([2, 4, 6], [50, 100]); g.kurve(t => 100 * Math.exp(-.3 * t), { c: 'apr2', w: 6 }); const P = zerfall(s.n); g.weg(P, { c: 'acc', w: 2.5 }); P.forEach(p => g.pt(...p, { c: 'acc', r: 4, s: 'no' })); },
    aus: s => `Nach 10 Stunden: Computer ${zahl(zerfall(s.n)[s.n][1], 1)} mg, Wahrheit ${zahl(100 * Math.exp(-3), 1)} mg`,
    ziel: ['Ziel: Höchstens 1 mg daneben', s => Math.abs(zerfall(s.n)[s.n][1] - 100 * Math.exp(-3)) < 1, 'Mehr Schritte, weniger Fehler. Aber auch mehr Rechenarbeit.']
  },
  z: [['c', 'die Menge, die gerade da ist'], [r`c'`, 'die Ableitung nach der Zeit: wie schnell sich die Menge ändert'], ['k', 'wie schnell abgebaut wird'], ['h', 'die Länge eines Zeitschritts']],
  f: r`Eine Gleichung, in der eine Ableitung vorkommt, heißt **Differentialgleichung**. Für das Medikament lautet sie:

$$c' = -k \cdot c$$

In Worten: Die Menge sinkt, und zwar umso schneller, je mehr da ist.

Der Computer löst sie mit dem **Euler-Verfahren**, in kleinen Schritten:

$$\text{neu} = \text{alt} + h \cdot \text{Geschwindigkeit}$$

Kommt dir das bekannt vor? Beim Gradientenabstieg gehst du genauso: ein kleiner Schritt in eine Richtung, dann neu ausrechnen.`,
  b: r`100 mg, $k = 0{,}3$ pro Stunde, Schritte von $h = 1$ Stunde.

1. Geschwindigkeit: $-0{,}3 \cdot 100 = -30$
2. Nach 1 Stunde: $100 + 1 \cdot (-30) = 70$
3. Neue Geschwindigkeit: $-0{,}3 \cdot 70 = -21$
4. Nach 2 Stunden: $70 - 21 = 49$

Exakt wären es rund 55. Mit kleineren Schritten kommt man näher heran.`,
  her: [
    [r`Welche Funktion ist bis auf einen Faktor ihre eigene Ableitung? Leite $c(t) = 100 \cdot e^{-0{,}3t}$ ab.`, r`$c'(t) = 100 \cdot (-0{,}3) \cdot e^{-0{,}3t} = -0{,}3 \cdot c(t)$

Genau die Gleichung von oben! Darum ist die glatte Kurve eine e-Funktion.`],
    [r`Was passiert, wenn $h$ viel zu groß ist? Rechne einen Schritt mit $h = 5$.`, r`$100 + 5 \cdot (-30) = -50$ mg. Unsinn! Zu große Schritte schießen über das Ziel hinaus, genau wie eine zu große Lernrate.`]
  ],
  merk: [['Euler-Verfahren', r`x_{\text{neu}} = x + h \cdot v`, 'Kleiner Schritt mit der aktuellen Geschwindigkeit.'], ['Zerfall', r`c' = -kc \;\Rightarrow\; c = c_0 e^{-kt}`, 'Je mehr da ist, desto schneller verschwindet es.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Punkt ist bei $x = 2$ und bewegt sich mit Geschwindigkeit 3. Wo ist er nach einem Schritt mit $h = 0,5$?`, a: 3.5, h: [r`$2 + 0,5 \cdot 3$`], l: '3,5', r: () => 2 + .5 * 3 },
    { id: 'o48_1', e: 1, g: R => { const k = ganz(R, 1, 4) / 10, h = [1, 2][ganz(R, 0, 1)], c = ganz(R, 2, 9) * 10, e = c * (1 - k * h) ** 2; return { q: r`$c' = -${zahl(k)}\,c$ mit $c(0) = ${c}$. Mach **zwei** Euler-Schritte mit $h = ${h}$. Welcher Wert kommt heraus?`, a: e, tol: .01, l: r`Jeder Schritt mal $(1 - ${zahl(k * h)}) = ${zahl(1 - k * h)}$: $${c} \cdot ${zahl(1 - k * h)}^2 = ${zahl(e, 3)}$. Exakt wären es $${zahl(c * Math.exp(-2 * k * h), 3)}$.` }; }, q: '', h: [r`$c_{\text{neu}} = c + h \cdot (-k\,c)$`] },
    { id: 'o48_0', q: r`Ein Medikament hat $k = 0,2$ pro Stunde. Nach wie vielen Stunden ist die Hälfte abgebaut? ($\ln 2 \approx 0,693$)`, a: 3.466, tol: .01, h: [r`$e^{-0,2t} = 0,5$`], l: r`$t = \frac{0,693}{0,2} \approx 3,47$ Stunden. Diese Zeit heißt Halbwertszeit, und sie hängt nicht von der Startmenge ab.`, r: () => { let c = 1, t = 0; while (c > .5) { c -= 1e-5 * .2 * c; t += 1e-5; } return t; } },
    { id: 'o48_3', k: 1, k: 1, q: co(r`Schreib einen allgemeinen Euler-Löser. ~v(x, t)~ ist die Geschwindigkeit. Starte bei ~x0~ zur Zeit ~0~ und laufe in ~n~ gleichen Schritten bis zur Zeit ~T~.`), code: { start: `function euler(v, x0, T, n) {

}`, loesung: `function euler(v, x0, T, n) {
  const h = T / n;
  let x = x0;
  for (let i = 0; i < n; i++) {
    x = x + h * v(x, i * h);
  }
  return x;
}`, tests: [['euler((x, t) => 2, 1, 3, 5)', 7], ['euler((x, t) => -x, 1, 1, 2)', .25], ['euler((x, t) => t, 0, 2, 2)', 1], ['Math.round(1000 * euler((x, t) => -x, 1, 1, 100000))', 368]] }, h: ['`const h = T / n;`', 'In der Schleife ist die aktuelle Zeit `i * h`.', '`x = x + h * v(x, i * h);`'], l: 'Mit dieser Funktion könntest du Planetenbahnen, Medikamente und Bildgeneratoren simulieren. Der letzte Test liefert übrigens 1/e.' }
  ]
});

/* exakter Entrauscher für einen Datensatz aus endlich vielen Punkten: ein Softmax über alle Originale */
const ZPKT = HERZ.filter((_, i) => i % 5 === 0);
const entrausch = (x, y, a, b) => { const z = ZPKT.map(q => -((x - a * q[0]) ** 2 + (y - a * q[1]) ** 2) / (2 * b * b)), w = soft(z); return [w.reduce((s, v, i) => s + v * ZPKT[i][0], 0), w.reduce((s, v, i) => s + v * ZPKT[i][1], 0)]; };
const odeStart = () => { const R = Zufall(Math.floor(Math.random() * 1e6)), n = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.2832 * R()); return Array.from({ length: 90 }, () => { const p = [n(), n()]; return { p, w: [p] }; }); };
const odeSchritt = s => { const h = 1 / s.n, t = 1 - s.i * h; if (s.i >= s.n) return false; const f = u => [Math.cos(u * Math.PI / 2), Math.max(.012, Math.sin(u * Math.PI / 2))], [a, b] = f(Math.min(.995, t)), [a2, b2] = f(Math.max(0, t - h)); for (const q of s.P) { const [x, y] = q.p, [cx, cy] = entrausch(x, y, a, b), ex = (x - a * cx) / b, ey = (y - a * cy) / b; q.p = [a2 * cx + b2 * ex, a2 * cy + b2 * ey]; q.w.push(q.p); } s.i++; return s.i < s.n; };
einheit({
  id: '48b', v: 2, t: 'Vom Rauschen zum Bild schwimmen', kurz: 'Flow Matching', l: 'Jeder Punkt des Rauschens folgt einer Strömung, bis er zum Bild gehört. Du kannst zusehen.',
  p: r`90 zufällige Punkte. Drück auf **Entrauschen** und sieh zu, wie sie auf ihren Bahnen ein Herz formen.

Verringere dann die Zahl der Schritte und starte neu. Mit wie wenigen Schritten erkennst du das Herz noch? Weniger Schritte bedeuten schnellere Bildgeneratoren.`,
  fig: {
    h: 390, gleich: 1, x: [-3, 3], y: [-2.4, 2.4], s: { n: 40, i: 0, P: null }, ctl: [['n', 'Anzahl Schritte', 1, 80, 1]], nach: s => { s.P = odeStart(); s.i = 0; },
    lauf: ['Entrauschen', s => { if (!s.P || s.i >= s.n) { s.P = odeStart(); s.i = 0; } return odeSchritt(s); }], knopf: [['Ein Schritt', s => { if (!s.P || s.i >= s.n) { s.P = odeStart(); s.i = 0; } odeSchritt(s); }], ['Neues Rauschen', s => { s.P = odeStart(); s.i = 0; }]],
    zeig: (g, s) => { if (!s.P) s.P = odeStart(); s.P.forEach((q, i) => { if (i % 6 === 0 && q.w.length > 1) g.weg(q.w, { c: 'apr2', w: 1.2 }); g.pt(...q.p, { c: 'acc', r: 4, s: 'no' }); }); },
    aus: s => `Schritt ${s.i} von ${s.n}`
  },
  z: [[r`\varepsilon`, 'der Startpunkt: reines Rauschen'], ['x_0', 'das Ziel: der saubere Bildpunkt'], ['t', 'die Zeit, hier von 0 (Rauschen) bis 1 (Bild)'], ['v', 'die Geschwindigkeit']],
  f: r`Malen heißt: vom Rauschen zum Bild **wandern**. Bei **Flow Matching**, einer beliebten neueren Form der Diffusion, ist der Weg beim Training einfach eine gerade Linie:

$$x_t = (1 - t) \cdot \varepsilon + t \cdot x_0$$

Bei $t = 0$ steht dort nur Rauschen, bei $t = 1$ nur Bild. Auf einer geraden Linie ist die Geschwindigkeit immer gleich:

$$v = x_0 - \varepsilon$$

Das Netz lernt, diese Geschwindigkeit vorherzusagen, wieder mit dem quadratischen Fehler. Beim Malen kennt man das Ziel nicht, aber das Netz sagt an jeder Stelle, wohin es geht. Den Rest erledigt das Euler-Verfahren.`,
  b: r`Rauschen $\varepsilon = 1$, Bildpunkt $x_0 = 5$.

1. Geschwindigkeit: $v = 5 - 1 = 4$
2. Bei $t = 0{,}5$: $0{,}5 \cdot 1 + 0{,}5 \cdot 5 = 3$, genau in der Mitte
3. Kontrolle mit Euler: von 1 aus ein halber Zeitschritt, $1 + 0{,}5 \cdot 4 = 3$`,
  her: [
    [r`Leite $x_t = (1 - t)\,\varepsilon + t\,x_0$ nach $t$ ab. Was kommt heraus?`, r`$\frac{dx_t}{dt} = -\varepsilon + x_0$, also genau $v$. Die Geschwindigkeit ist die Ableitung des Ortes, wie in Physik.`],
    [r`Wenn ein perfektes Netz nur Trainingsbilder nachmalen würde, woher kommen dann **neue** Bilder?`, r`Gerade daher, dass das Netz nicht perfekt ist. Es kann sich nicht Millionen Bilder merken und lernt stattdessen Regeln wie „Kanten sind durchgehend“. Die setzt es neu zusammen. Bei zu wenigen Daten beginnt es tatsächlich zu kopieren.`]
  ],
  merk: [['Flow Matching', r`v = x_0 - \varepsilon`, 'Geradeaus vom Rauschen zum Bild.']],
  a: [
    { id: 'n1', e: 1, q: r`Rauschen $\varepsilon = 2$, Bildpunkt $x_0 = 6$. Wie groß ist die Geschwindigkeit?`, a: 4, h: [r`$x_0 - \varepsilon$`], l: '4', r: () => 6 - 2 },
    { id: 'n2', e: 1, q: r`Und wo ist der Punkt bei $t = 0,25$?`, a: 3, h: [r`$0,75 \cdot 2 + 0,25 \cdot 6$`], l: r`$1,5 + 1,5 = 3$`, r: () => .75 * 2 + .25 * 6 },
    { id: 'o48_2', q: r`Flow Matching: Rauschen $\varepsilon = -1$, Bildpunkt $x_0 = 3$. Wo ist $x_t$ bei $t = 0,25$, und wie groß ist die Geschwindigkeit $v$? (Zwei Werte)`, a: [0, 4], h: [r`$(1 - 0,25) \cdot (-1) + 0,25 \cdot 3$`], l: r`$-0,75 + 0,75 = 0$ und $v = 3 - (-1) = 4$. Kontrolle: Von $0$ aus kommt man in der Restzeit $0,75$ mit Tempo 4 genau bei 3 an.`, r: () => [.75 * -1 + .25 * 3, 3 + 1] }
  ],
  q: ['[Lipman u. a., Flow Matching for Generative Modeling (2022)](https://arxiv.org/abs/2210.02747)', '[Song u. a., Score-Based Generative Modeling through Stochastic Differential Equations (2020)](https://arxiv.org/abs/2011.13456)']
});

const ZUEGE = [['Zug A', .45, .42], ['Zug B', .3, .5], ['Zug C', .15, .48], ['Zug D', .07, .74], ['Zug E', .03, .3]];
const mStart = () => ({ N: [0, 0, 0, 0, 0], W: [0, 0, 0, 0, 0] });
const mU = (s, i) => { const n = s.N.reduce((a, b) => a + b, 0); return s.c * ZUEGE[i][1] * Math.sqrt(n + 1) / (1 + s.N[i]); };
const mQ = (s, i) => s.N[i] ? s.W[i] / s.N[i] : .4;
const mSim = s => { let b = 0; for (let i = 1; i < 5; i++) if (mQ(s, i) + mU(s, i) > mQ(s, b) + mU(s, b)) b = i; s.N[b]++; s.W[b] += Math.random() < ZUEGE[b][2] ? 1 : 0; s.l = b; };
einheit({
  v: 2, t: 'AlphaGo: vorausdenken', kurz: 'AlphaGo', l: 'Ein Netz mit Bauchgefühl und eine Suche, die nachprüft. Zusammen schlugen sie die besten Menschen im Go.',
  p: r`Fünf mögliche Züge. Das **Bauchgefühl** des Netzes (Prozentzahl) hält Zug A für den besten. In Wahrheit ist es ein anderer, aber das weiß noch niemand.

Lass Probespiele laufen. Die Suche verteilt sie selbst. Findet sie den besten Zug? Stell die Neugier auf 0 und versuche es noch einmal.`,
  fig: {
    h: 240, s: { c: 1.5, ...mStart(), l: -1 }, ctl: [['c', 'Neugier c', 0, 4, .1]], lauf: ['Probespiele', s => { for (let i = 0; i < 3; i++) mSim(s); return s.N.reduce((a, b) => a + b, 0) < 600; }], knopf: [['Ein Probespiel', mSim], ['Von vorn', s => { Object.assign(s, mStart()); s.l = -1; }]],
    zeig: (g, s) => { const n = Math.max(1, s.N.reduce((a, b) => a + b, 0)); g.text(0, 16, 'Zug, Gefühl', { c: 'mut', fs: 13 }); g.text(130, 16, 'Anteil der Probespiele', { c: 'mut', fs: 13 }); g.text(g.W, 16, 'gewonnen', { a: 'end', c: 'mut', fs: 13 }); ZUEGE.forEach(([t, p], i) => { const y = 28 + i * 40; g.text(0, y + 22, `${t}  ${zahl(100 * p, 0)} %`, { b: i === s.l }); g.kasten(130, y + 5, Math.max(2, (g.W - 200) * s.N[i] / n), 26, { f: i === s.N.indexOf(Math.max(...s.N)) ? 'acc' : 'apr2' }); g.text(g.W, y + 22, s.N[i] ? zahl(100 * mQ(s, i), 0) + ' %' : '–', { a: 'end' }); }); },
    aus: s => { const n = s.N.reduce((a, b) => a + b, 0); return `${n} Probespiele. Gespielt würde <big>${n ? ZUEGE[s.N.indexOf(Math.max(...s.N))][0] : '–'}</big>`; },
    ziel: ['Ziel: Die Suche soll sich nach mindestens 200 Probespielen für den wirklich besten Zug entscheiden.', s => s.N.reduce((a, b) => a + b, 0) >= 200 && s.N.indexOf(Math.max(...s.N)) === 3, 'Gefunden: Zug D gewinnt in 74 % der Fälle, obwohl das Bauchgefühl ihm nur 7 % gab.']
  },
  z: [['Q', 'wie gut der Zug in den Probespielen bisher lief'], ['p', 'das Bauchgefühl des Netzes für diesen Zug'], ['c', 'die Neugier'], ['N', 'alle Probespiele zusammen'], ['N_a', 'Probespiele mit genau diesem Zug']],
  f: r`Go hat mehr mögliche Stellungen, als es Atome im sichtbaren Universum gibt. Alles durchzurechnen ist unmöglich. AlphaGo probiert darum nur aus, was sich lohnt.

Vor jedem Probespiel bekommt jeder Zug eine Zahl. Der größte Wert gewinnt:

$$\underbrace{Q}_{\text{Erfahrung}} + \underbrace{c \cdot p \cdot \frac{\sqrt{N}}{1 + N_a}}_{\text{Neugier}}$$

- **Erfahrung:** Was gut lief, wird weiter untersucht.
- **Neugier:** Ein Bonus für Züge mit gutem Bauchgefühl, die noch selten probiert wurden. Mit jedem Probespiel wird $N_a$ größer und der Bonus kleiner.

Am Ende spielt AlphaGo den Zug, der am **häufigsten** probiert wurde.`,
  b: r`Bisher 25 Probespiele, $c = 1$. Zug B hat $Q = 0{,}4$, $p = 0{,}5$ und wurde 4-mal probiert.

1. $\sqrt{25} = 5$
2. Neugier: $1 \cdot 0{,}5 \cdot \frac{5}{1 + 4} = 0{,}5$
3. Zusammen: $0{,}4 + 0{,}5 = 0{,}9$`,
  her: [
    [r`Ein Zug wurde noch nie probiert. Was passiert mit seinem Bonus, während $N$ immer größer wird?`, r`$N_a$ bleibt 0, aber $\sqrt N$ wächst. Irgendwann ist sein Bonus größer als alles andere, und er kommt doch dran. So bekommt jeder Zug eine Chance, auch wenn das Bauchgefühl schlecht war.`],
    [r`Und der Bonus eines Zugs, der sehr oft probiert wurde?`, r`Er geht gegen null. Am Ende zählt nur die Erfahrung. Das ist wie bei Bayes (Kapitel 4): Mit genug Beobachtungen wird die Vormeinung unwichtig.`]
  ],
  merk: [['Auswahl in der Suche', r`Q + c\, p\, \frac{\sqrt N}{1 + N_a}`, 'Erfahrung plus Neugier.']],
  a: [
    { id: 'n1', e: 1, q: r`$c = 1$, $p = 0,2$, insgesamt 9 Probespiele, dieser Zug wurde noch nie probiert. Wie groß ist sein Neugier-Bonus?`, a: .6, h: [r`$0,2 \cdot \frac{\sqrt 9}{1 + 0}$`], l: r`$0,2 \cdot 3 = 0,6$`, r: () => .2 * Math.sqrt(9) / 1 },
    { id: 'n2', e: 1, q: r`Was passiert bei Neugier $c = 0$?`, o: ['Es wird nur weiterverfolgt, was bisher am besten lief.', 'Alle Züge werden gleich oft probiert.', 'Nur das Bauchgefühl zählt.'], a: 0, h: ['Der zweite Teil fällt weg.'], l: 'Ein guter Zug, der beim ersten Versuch Pech hatte, wird dann nie wieder angesehen.' },
    { id: 'o49_0', q: r`$N = 100$ Besuche, $c = 1$. Zug A: $Q = 0,5$, $p = 0,6$, $N_A = 59$. Zug B: $Q = 0,4$, $p = 0,3$, $N_B = 14$. Berechne beide Werte. Welcher Zug wird als Nächstes untersucht?`, a: [.6, .6], tol: .002, h: [r`A: $0,5 + 0,6 \cdot \frac{10}{60}$`, r`B: $0,4 + 0,3 \cdot \frac{10}{15}$`], l: r`A: $0,5 + 0,1 = 0,6$. B: $0,4 + 0,2 = 0,6$. Gleichstand! B ist schlechter gelaufen, wurde aber viel seltener probiert.`, r: () => [.5 + .6 * Math.sqrt(100) / 60, .4 + .3 * Math.sqrt(100) / 15] },
    { id: 'o49_1', k: 1, q: co(r`Schreib die Auswahl. ~Q~, ~p~, ~n~ sind Listen (ein Eintrag pro Zug). Gib die Nummer des Zugs mit dem größten Wert zurück. $N$ ist die Summe aller ~n~.`), code: { start: `function waehle(Q, p, n, c) {
  const N = n.reduce((a, b) => a + b, 0);

}`, loesung: `function waehle(Q, p, n, c) {
  const N = n.reduce((a, b) => a + b, 0);
  let bester = 0, max = -Infinity;
  for (let a = 0; a < Q.length; a++) {
    const wert = Q[a] + c * p[a] * Math.sqrt(N) / (1 + n[a]);
    if (wert > max) { max = wert; bester = a; }
  }
  return bester;
}`, tests: [['waehle([0.5, 0.4], [0.5, 0.5], [90, 10], 1)', 1], ['waehle([0.5, 0.4], [0.5, 0.5], [90, 10], 0)', 0], ['waehle([0, 0, 0], [0.2, 0.7, 0.1], [1, 1, 1], 1)', 1]] }, h: ['Größtes Element suchen wie in Einheit 31, nur mit der neuen Formel.', '`Q[a] + c * p[a] * Math.sqrt(N) / (1 + n[a])`'], l: 'Mit dieser Funktion entscheidet das Programm Zehntausende Male pro Zug, wohin es weiterdenkt.' }
  ],
  q: ['[Silver u. a., Mastering the game of Go without human knowledge (Nature, 2017)](https://www.nature.com/articles/nature24270)']
});

const zRunde = P => { const N = P.map(() => 0); for (let n = 0; n < 200; n++) { let b = 0, w = -1; P.forEach((p, i) => { const q = N[i] ? ZUEGE[i][2] : .4, v = q + 1.5 * p * Math.sqrt(n + 1) / (1 + N[i]); if (v > w) { w = v; b = i; } }); N[b]++; } return N.map(v => v / 200); };
einheit({
  id: '49b', v: 2, t: 'Lernen gegen sich selbst', kurz: 'Selbstspiel', l: 'AlphaGo Zero sah keine einzige Partie von Menschen. Trotzdem wurde es besser als alle.',
  p: r`Oben siehst du das Bauchgefühl des Netzes, darunter jeweils, wie oft die Suche den Zug probiert hat.

Drück auf **Suchen und lernen**. Das Netz ändert sein Bauchgefühl in Richtung der Suche. Was passiert nach einigen Runden?`,
  fig: {
    h: 262, s: { P: ZUEGE.map(z => z[1]), S: null, n: 0 }, knopf: [['Suchen und lernen', s => { s.S = zRunde(s.P); s.P = s.P.map((p, i) => .6 * p + .4 * s.S[i]); s.n++; }], ['Von vorn', s => { s.P = ZUEGE.map(z => z[1]); s.S = null; s.n = 0; }]],
    zeig: (g, s) => { g.text(70, 14, 'Beere: Bauchgefühl, Aprikose: Suche', { c: 'mut', fs: 13 }); ZUEGE.forEach(([t], i) => { const y = 26 + i * 46, W = g.W - 130; g.text(0, y + 22, t); g.kasten(70, y, Math.max(2, W * s.P[i]), 16, { f: 'acc', rx: 3 }); g.kasten(70, y + 18, s.S ? Math.max(2, W * s.S[i]) : 2, 12, { f: 'apr2', rx: 3 }); g.text(g.W, y + 20, zahl(100 * s.P[i], 0) + ' %', { a: 'end' }); }); },
    aus: s => `Runde ${s.n}`,
    ziel: ['Ziel: Das Bauchgefühl hält Zug D mit über 60 % für den besten.', s => s.P[3] > .6, 'Jetzt weiß das Netz sofort, wofür vorher langes Suchen nötig war.']
  },
  z: [[r`\pi`, 'hier keine Kreiszahl, sondern die Anteile der Probespiele: das Ergebnis der Suche'], ['p', 'das Bauchgefühl des Netzes'], ['v', 'die Vorhersage, wer gewinnt: −1 verloren, +1 gewonnen'], ['z', 'wie die Partie wirklich ausging, −1 oder +1']],
  f: r`AlphaGo Zero spielt gegen sich selbst. Aus jeder Partie lernt das Netz zwei Dinge:

1. **Wer gewinnt?** Das Netz sagte $v$, am Ende steht $z$ fest.
2. **Welcher Zug ist gut?** Die Suche fand $\pi$, das Netz hatte nur das Bauchgefühl $p$.

Dafür nimmt man die beiden Verluste, die du schon kennst:

$$L = \underbrace{(z - v)^2}_{\text{quadratischer Fehler}} + \underbrace{\text{Kreuzentropie}(\pi, p)}_{\text{ahme die Suche nach}}$$

Dann sucht das bessere Netz noch besser, und die nächste Runde beginnt. Nach drei Tagen schlug es die Version, die Weltklassespieler Lee Sedol besiegt hatte, mit 100 zu 0.`,
  b: r`Das Netz sagt $v = 0{,}5$, die Partie wird gewonnen ($z = 1$). Die Suche wählte immer Zug A, das Netz gab ihm nur 50 %.

1. $(1 - 0{,}5)^2 = 0{,}25$
2. $-\ln 0{,}5 \approx 0{,}69$
3. $L \approx 0{,}94$`,
  her: [
    [r`Woher kommt der Fortschritt, wenn niemand etwas vormacht?`, r`Aus den Spielregeln. Am Ende steht unbestechlich fest, wer gewonnen hat. Die Suche denkt ein paar Züge voraus und ist darum etwas klüger als das Netz allein. Das Netz lernt, sofort so gut zu raten, wie die Suche mit Nachdenken war.`],
    [r`Was hat das mit nachdenkenden Sprachmodellen (Einheit 41) zu tun?`, r`Auch die lernen aus überprüfbaren Ergebnissen. Der Unterschied: Bei Go gibt es immer einen Sieger. Bei „Schreib einen guten Aufsatz“ nicht. Darum klappt es bei Mathematik und Code am besten.`]
  ],
  merk: [['AlphaGo Zero', r`(z - v)^2 - \sum \pi_a \ln p_a`, 'Den Sieger vorhersagen und die Suche nachahmen.']],
  a: [
    { id: 'n1', e: 1, q: r`Das Netz sagt $v = 0,8$, die Partie geht verloren ($z = -1$). Wie groß ist der erste Teil des Verlusts?`, a: 3.24, h: [r`$(-1 - 0,8)^2$`], l: r`$(-1,8)^2 = 3,24$. Es war sich sehr sicher und lag falsch.`, r: () => (-1 - .8) ** 2 },
    { id: 'n2', e: 1, q: r`Wovon lernt AlphaGo Zero, welche Züge gut sind?`, o: ['von Partien berühmter Profis', 'von der eigenen Suche', 'von einem Lehrbuch'], a: 1, h: ['Die Suche ist klüger als das Bauchgefühl.'], l: 'Die Suche ist sein Lehrer, und der Lehrer wird mit dem Schüler besser.' },
    { id: 'o49_2', q: r`Das Netz sagt $v = 0,2$, die Partie wird gewonnen ($z = 1$). Die Suche ergab $\pi = (0,5;\ 0,5)$, das Netz hatte $p = (0,25;\ 0,75)$. Wie groß ist $L$?`, a: 1.477, tol: .003, h: [r`$(1 - 0,2)^2 = 0,64$`, r`$-0,5 \ln 0,25 - 0,5 \ln 0,75$`], l: r`$0,64 + 0,693 + 0,144 = 1,477$`, r: () => .64 - .5 * Math.log(.25) - .5 * Math.log(.75) },
    { id: 'o49_3', k: 1, k: 1, q: r`Ein Zug mit $p_a = 0,01$ wird nie besucht. Alle anderen haben den Gesamtwert $0,55$, und sein $Q$ wird mit $0$ angesetzt. Mit $c = 1,5$: Nach wie vielen Besuchen $N$ der anderen kommt er zum ersten Mal dran?`, a: 1344.4, tol: 1.5, h: [r`$1,5 \cdot 0,01 \cdot \sqrt N = 0,55$`], l: r`$\sqrt N = \frac{0,55}{0,015} \approx 36,7$, also $N \approx 1344$. Ein völlig falsches Bauchgefühl kostet Zeit, aber es verhindert die Entdeckung nicht. AlphaGos berühmter Zug 37 gegen Lee Sedol galt als einer, den ein Mensch nur mit Wahrscheinlichkeit 1 zu 10 000 spielen würde.`, r: () => (.55 / .015) ** 2 }
  ],
  q: ['[Silver u. a., Mastering the game of Go without human knowledge (Nature, 2017)](https://www.nature.com/articles/nature24270)', '[Zusammenfassung mit Verlustformel, The Morning Paper](https://blog.acolyer.org/2017/11/17/mastering-the-game-of-go-without-human-knowledge/)']
});

const KETTE0 = [[-3, -1], [-2, -.2], [-1, .6], [0, .9], [1, .6], [2, -.2], [2.6, -1.1], [1.7, -1.6]];
const abst = P => P.map(a => P.map(b => Math.hypot(a[0] - b[0], a[1] - b[1])));
einheit({
  v: 2, t: 'AlphaFold: Formen des Lebens', kurz: 'AlphaFold', l: 'Aus einer Kette von Buchstaben wird die räumliche Form eines Proteins. Fünfzig Jahre lang galt das als kaum lösbar.',
  p: r`Ein Protein ist eine Kette, die sich faltet. Zieh an den Kugeln und beobachte die Tafel: Sie zeigt den **Abstand** jedes Paars, dunkel heißt nah.

Bring den Anfang und das Ende der Kette zusammen. Wie sieht man das in der Tafel?`,
  fig: {
    h: 430, x: [-4, 4], y: [-6.6, 2.2], rand: [6, 6, 6, 6], gleich: 1, s: { P: KETTE0.map(p => [...p]) }, zieh: KETTE0.map((_, i) => [s => s.P[i], (s, x, y) => { s.P[i] = [x, Math.max(-2, Math.min(2, y))]; }]), knopf: [['Zurücksetzen', s => { s.P = KETTE0.map(p => [...p]); }]],
    zeig: (g, s) => { g.weg(s.P, { c: 'apr', w: 5 }); s.P.forEach((p, i) => { g.pt(...p, { c: i === 0 || i === 7 ? 'acc' : 'apr2', r: 13 }); g.text(...p, i + 1, { a: 'middle', dy: 5, fs: 14, c: i === 0 || i === 7 ? 'w' : 'ink' }); }); const D = abst(s.P), x = g.X(-2.05), y = g.Y(-2.5), b = (g.X(2.05) - x) / 8; D.forEach((z, i) => z.forEach((d, j) => g.roh(`<rect x="${x + j * b}" y="${y + i * b * .93}" width="${b - 1.5}" height="${b * .93 - 1.5}" rx="3" fill="rgba(176,35,79,${Math.max(.05, 1 - d / 4).toFixed(2)})"/>`))); for (let i = 0; i < 8; i++) { g.roh(`<text x="${x - 7}" y="${y + i * b * .93 + b * .6}" text-anchor="end" style="font-size:12px;fill:var(--mut)">${i + 1}</text>`); } },
    aus: s => `Abstand zwischen 1 und 8: <big>${zahl(abst(s.P)[0][7], 2)}</big>`,
    ziel: ['Ziel: Kugel 1 und 8 näher als 1 zusammenbringen', s => abst(s.P)[0][7] < 1, 'Geschafft. In der Tafel sind jetzt die Ecken oben rechts und unten links dunkel.']
  },
  z: [['d_{ij}', 'der Abstand zwischen Stelle i und Stelle j'], [r`(x_i;\ y_i)`, 'der Ort von Stelle i']],
  f: r`Dein Körper besteht aus Tausenden Sorten von Proteinen. Jedes ist eine Kette aus 20 Sorten von Bausteinen, also ein Text aus 20 Buchstaben. Was ein Protein **kann**, hängt an seiner räumlichen Form.

AlphaFold 2 (2020) sagt aus dem Text die Form voraus. Es arbeitet mit einer Tafel für alle Paare, ähnlich wie oben. Abstände berechnest du mit Pythagoras:

$$d_{ij} = \sqrt{(x_i - x_j)^2 + (y_i - y_j)^2}$$

Ein wichtiger Hinweis kommt aus der Natur: Verändern sich zwei Stellen bei vielen Lebewesen immer **gemeinsam**, berühren sie sich vermutlich. Solche Zusammenhänge findet Attention.

**Wie gut ist das?** In einem Wettbewerb lag der typische Fehler bei knapp 1 Ångström, das ist weniger als die Breite eines Kohlenstoffatoms. Das nächstbeste Verfahren lag bei 2,8. Dafür gab es 2024 einen halben Chemie-Nobelpreis.`,
  b: r`Zwei Stellen liegen bei $(1;\ 2)$ und $(4;\ 6)$.

1. Unterschiede: 3 nach rechts, 4 nach oben
2. $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$`,
  her: [
    [r`Warum arbeitet man mit Abständen statt gleich mit Orten?`, r`Dreht oder verschiebt man das ganze Protein, ändern sich alle Orte, aber **kein** Abstand. Das Netz muss dieselbe Form dann nicht in jeder Lage neu lernen.`],
    [r`Legen die Abstände die Form eindeutig fest?`, r`Fast. Dein linker und dein rechter Handschuh haben genau dieselben Abstände. Spiegelbilder kann die Tafel nicht unterscheiden. In der Natur kommt praktisch nur eine der beiden Formen vor, also muss AlphaFold das eigens lernen.`]
  ],
  merk: [['Abstand', r`d = \sqrt{(x_i - x_j)^2 + (y_i - y_j)^2}`, 'Pythagoras. Bleibt beim Drehen und Verschieben gleich.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Protein wird im Raum gedreht. Was ändert sich an der Abstandstafel?`, o: ['alles', 'nichts', 'nur die Diagonale'], a: 1, h: ['Werden zwei Punkte durch Drehen weiter voneinander entfernt?'], l: 'Nichts. Genau deshalb ist sie so praktisch.' },
    { id: 'o50_1', e: 1, g: R => { const [a, b, c] = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]][ganz(R, 0, 3)], u = nz(R, -5, 5), v = nz(R, -5, 5); return { q: r`Zwei Atome sitzen bei $(${u};\ ${v})$ und $(${u + a};\ ${v + b})$. Wie weit sind sie voneinander entfernt?`, a: c, l: r`$\sqrt{${a}^2 + ${b}^2} = ${c}$` }; }, q: '', h: ['Differenzvektor bilden, dann Pythagoras (Einheit 5b).'] },
    { id: 'o50_2', q: r`Ein Protein hat 400 Aminosäuren. Wie viele **verschiedene** Paare $(i, j)$ mit $i < j$ gibt es? Und wie viele Dreiecke $(i, j, k)$ mit $i < j < k$, in Millionen?`, a: [79800, 10.5868], tol: .05, h: [r`$\frac{n(n-1)}{2}$`, r`$\frac{n(n-1)(n-2)}{6}$`], l: r`$\frac{400 \cdot 399}{2} = 79\,800$ und $\frac{400 \cdot 399 \cdot 398}{6} \approx 10,6$ Millionen. Der Aufwand wächst mit $n^3$. Darum sind sehr lange Proteine teuer.`, r: () => [400 * 399 / 2, 400 * 399 * 398 / 6e6] }
  ],
  q: ['[Jumper u. a., Highly accurate protein structure prediction with AlphaFold (Nature, 2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8371605/)', '[Nobelpreis für Chemie 2024](https://www.nobelprize.org/prizes/chemistry/2024/press-release/)']
});

einheit({
  id: '50b', v: 2, t: 'Passt das überhaupt zusammen?', kurz: 'Dreiecke und Federn', l: 'Ein Netz rät drei Abstände. Aber gibt es so ein Dreieck überhaupt?',
  p: r`Drei Stellen eines Proteins, drei geratene Abstände. Die beiden Arme sollen sich oben treffen.

Am Anfang geht das nicht auf. Verändere die Abstände, bis ein Dreieck entsteht. Welche Regel steckt dahinter?`,
  fig: {
    h: 250, s: { a: 3, b: 4, c: 9 }, ctl: [['a', 'Abstand 1 bis 2', 1, 9, .5], ['b', 'Abstand 2 bis 3', 1, 9, .5], ['c', 'Abstand 1 bis 3', 1, 9, .5]],
    zeig: (g, s) => { const { a, b, c } = s, m = Math.min(g.W - 40, 330) / 10, x0 = (g.W - c * m) / 2, y0 = 215, ok = c <= a + b && a <= b + c && b <= a + c; let A, B; if (ok) { const x = (a * a - b * b + c * c) / (2 * c), h = Math.sqrt(Math.max(0, a * a - x * x)); const k = Math.min(1, 185 / Math.max(1, h * m)); A = B = [x0 + x * m, y0 - h * m * k]; } else { const w = c > a + b ? 0.12 : 1.2; A = [x0 + a * m * Math.cos(w), y0 - Math.min(180, a * m * Math.sin(w))]; B = [x0 + c * m - b * m * Math.cos(w), y0 - Math.min(180, b * m * Math.sin(w))]; } const L = (p, q, c2) => g.weg([p, q], { c: c2, w: 4 }); L([x0, y0], [x0 + c * m, y0], 'line'); L([x0, y0], A, 'acc'); L([x0 + c * m, y0], B, 'apr'); [[x0, y0, 1], [x0 + c * m, y0, 3]].forEach(([x, y, t]) => { g.pt(x, y, { c: 'ink', r: 6, s: 'no' }); g.text(x, y + 26, t, { a: 'middle' }); }); g.pt(...A, { c: 'acc', r: 7, s: 'no' }); if (!ok) g.pt(...B, { c: 'apr', r: 7, s: 'no' }); g.text(A[0], A[1] - 14, '2', { a: 'middle' }); },
    aus: s => { const M = Math.max(s.a, s.b, s.c), r = s.a + s.b + s.c - M; return `längste Seite ${zahl(M, 1)}, die beiden anderen zusammen ${zahl(r, 1)}: <big>${M <= r ? 'passt' : 'unmöglich'}</big>`; },
    ziel: ['Ziel: Mach das Dreieck möglich.', s => { const M = Math.max(s.a, s.b, s.c); return M <= s.a + s.b + s.c - M; }, 'Geschafft. Keine Seite darf länger sein als die beiden anderen zusammen.']
  },
  z: [['d', 'der Abstand, der gerade da ist'], ['D', 'der Abstand, den man haben will']],
  f: r`Wer von 1 nach 3 geht, wird durch einen Umweg über 2 nie schneller. Das ist die **Dreiecksungleichung**:

$$d_{13} \le d_{12} + d_{23}$$

AlphaFold prüft seine Paar-Tafel mit genau diesem Gedanken: Jedes Paar wird mit Hilfe jeder dritten Stelle korrigiert.

Wie kommt man danach von Abständen zu Orten? Denk dir zwischen jedem Paar eine **Feder**. Ist sie zu lang, zieht sie zusammen, ist sie zu kurz, drückt sie auseinander. Als Verlust geschrieben:

$$L = (d - D)^2 \quad \text{für jedes Paar, alles addiert}$$

Den Rest macht der Gradientenabstieg. So arbeiteten frühe Verfahren. AlphaFold 2 lernt auch diesen Schritt selbst.`,
  b: r`Geschätzt: $d_{12} = 2$, $d_{23} = 5$, $d_{13} = 8$.

1. Umweg über 2: $2 + 5 = 7$
2. Der direkte Weg wäre mit 8 länger als der Umweg. Unmöglich.
3. Mindestens eine der drei Schätzungen ist falsch.`,
  her: [
    [r`Zwei Punkte liegen auf einer Zahlengeraden bei 0 und 5, gewünscht ist der Abstand 3. In welche Richtung und wie stark zieht die Feder am rechten Punkt? Leite $(d - 3)^2$ ab.`, r`Ableitung: $2(d - 3) = 2 \cdot 2 = 4$. Positiv heißt: Der Verlust wächst, wenn der Punkt weiter weggeht. Kleiner wird er also, wenn der Punkt **zurück** geht, zum anderen hin.`],
    [r`Für den Knacker: In der Ebene hat der Punkt $\vec x_i$ zwei Koordinaten. In welche Richtung zeigt die Kraft der Feder?`, r`Entlang der Verbindungslinie. Man nimmt den Vektor vom anderen Punkt her und teilt durch seine Länge, dann hat er Länge 1:

$$\text{Gradient} = 2\,(d - D) \cdot \frac{\vec x_i - \vec x_j}{d}$$

Mit mehreren Federn addiert man alle Kräfte.`]
  ],
  merk: [['Dreiecksungleichung', r`d_{13} \le d_{12} + d_{23}`, 'Der Umweg ist nie kürzer.'], ['Feder', r`2\,(d - D) \cdot \frac{\vec x_i - \vec x_j}{d}`, 'Zu weit weg zieht, zu nah drückt.']],
  a: [
    { id: 'n1', e: 1, q: r`$d_{12} = 4$ und $d_{23} = 6$. Wie groß kann $d_{13}$ höchstens sein?`, a: 10, h: ['Der Umweg ist die Grenze.'], l: r`$4 + 6 = 10$, dann liegen alle drei auf einer Linie.`, r: () => 4 + 6 },
    { id: 'o50_0', e: 1, q: r`Das Netz schätzt $d_{12} = 3$, $d_{23} = 4$ und $d_{13} = 9$. Um wie viel muss $d_{13}$ mindestens sinken, damit es echte Punkte geben kann?`, a: 2, h: [r`$d_{13} \le d_{12} + d_{23}$`], l: r`Höchstens $7$ ist möglich, also um mindestens 2. Genau solche Widersprüche räumen die Dreiecks-Schritte aus.`, r: () => 9 - (3 + 4) },
    { id: 'n2', q: r`Zwei Stellen haben den Abstand 7, gewünscht ist 5. Wie groß ist der Verlust dieser Feder?`, a: 4, h: [r`$(7 - 5)^2$`], l: '4', r: () => (7 - 5) ** 2 },
    { id: 'o50_3', k: 1, k: 1, q: co(r`Bau die Federn. ~X~ ist eine Liste von Punkten ~[x, y]~, ~D~ die Tafel der Wunschabstände. Mach **einen** Gradientenschritt für alle Punkte gleichzeitig und gib die neuen Punkte zurück.`), code: { start: `function schritt(X, D, eta) {
  return X.map((p, i) => {
    let gx = 0, gy = 0;
    // Gradient über alle j ungleich i sammeln

    return [p[0] - eta * gx, p[1] - eta * gy];
  });
}

const lang = () => { let X = [[0, 0], [1, 0], [0, 1]]; const D = [[0, 3, 4], [3, 0, 5], [4, 5, 0]]; for (let n = 0; n < 500; n++) X = schritt(X, D, 0.05); const d = (a, b) => Math.round(1000 * Math.hypot(a[0] - b[0], a[1] - b[1])) / 1000; return [d(X[0], X[1]), d(X[0], X[2]), d(X[1], X[2])]; };`, loesung: `function schritt(X, D, eta) {
  return X.map((p, i) => {
    let gx = 0, gy = 0;
    for (let j = 0; j < X.length; j++) {
      if (j === i) continue;
      const dx = p[0] - X[j][0], dy = p[1] - X[j][1];
      const d = Math.hypot(dx, dy);
      gx += 2 * (d - D[i][j]) * dx / d;
      gy += 2 * (d - D[i][j]) * dy / d;
    }
    return [p[0] - eta * gx, p[1] - eta * gy];
  });
}
const lang = () => { let X = [[0, 0], [1, 0], [0, 1]]; const D = [[0, 3, 4], [3, 0, 5], [4, 5, 0]]; for (let n = 0; n < 500; n++) X = schritt(X, D, 0.05); const d = (a, b) => Math.round(1000 * Math.hypot(a[0] - b[0], a[1] - b[1])) / 1000; return [d(X[0], X[1]), d(X[0], X[2]), d(X[1], X[2])]; };`, tests: [['schritt([[0, 0], [2, 0]], [[0, 1], [1, 0]], 0.25)', [[.5, 0], [1.5, 0]]], ['lang()', [3, 4, 5]]] }, h: ['`for (let j = 0; j < X.length; j++) { if (j === i) continue; … }`', '`const dx = p[0] - X[j][0], dy = p[1] - X[j][1]; const d = Math.hypot(dx, dy);`', '`gx += 2 * (d - D[i][j]) * dx / d;` und genauso für y.'], l: 'Der zweite Test faltet drei Punkte aus dem Nichts zu einem rechtwinkligen Dreieck mit den Seiten 3, 4 und 5.' }
  ],
  q: ['[Jumper u. a., Highly accurate protein structure prediction with AlphaFold (Nature, 2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8371605/)']
});

const welle = (s, t) => s.a * Math.sin(2 * Math.PI * s.f * t) + s.b * Math.sin(2 * Math.PI * s.g * t);
einheit({
  v: 2, t: 'Töne zerlegen', kurz: 'Fourier', l: 'Schall ist eine Kurve. Mit einem einfachen Trick findet man heraus, welche Töne darin stecken.',
  p: r`Oben siehst du, was ein Mikrofon aufnimmt: zwei Töne übereinander. Der Kurve sieht man kaum an, welche es sind. Unten steht, wie stark jeder Ton enthalten ist.

Verändere die Töne. Kannst du die untere Grafik vorhersagen?`,
  fig: {
    h: 380, s: { f: 3, a: 1, g: 11, b: .5 }, ctl: [['f', 'Ton 1: Schwingungen', 1, 20, 1], ['a', 'Ton 1: Lautstärke', 0, 1, .05], ['g', 'Ton 2: Schwingungen', 1, 20, 1], ['b', 'Ton 2: Lautstärke', 0, 1, .05]],
    zeig: (g, s) => { const W = g.W - 20; g.text(0, 16, 'Aufnahme', { c: 'mut', fs: 14 }); g.linie(0, 105, g.W, 105, { c: 'line', w: 1 }); g.weg(Array.from({ length: 401 }, (_, i) => [10 + W * i / 400, 105 - 38 * welle(s, i / 400)]), { c: 'acc' }); g.text(0, 214, 'Enthaltene Töne', { c: 'mut', fs: 14 }); for (let k = 1; k <= 20; k++) { let S = 0; for (let i = 0; i < 400; i++) S += welle(s, i / 400) * Math.sin(2 * Math.PI * k * i / 400) / 200; const x = 10 + W * (k - .5) / 20, h = Math.max(1.5, Math.abs(S) * 60); g.kasten(x - W / 55, 350 - h, W / 27, h, { f: Math.abs(S) > .02 ? 'acc' : 'line' }); if (g.W > 500 || k % 2) g.text(x, 370, k, { a: 'middle', c: 'mut', fs: 13 }); } },
    ziel: ['Ziel: nur **einen** Balken mit der Höhe 1,5 erzeugen', s => (s.f === s.g && Math.abs(s.a + s.b - 1.5) < .01), 'Genau: Zwei gleiche Töne addieren sich zu einem lauteren.']
  },
  z: [['x(t)', 'die Aufnahme: der Ausschlag zur Zeit t'], ['k', 'wie oft der Testton in der Aufnahme schwingt'], ['b_k', 'wie stark dieser Ton in der Aufnahme steckt'], [r`\sin(2\pi k t)`, 'der Testton: von t = 0 bis 1 macht er genau k Schwingungen']],
  f: r`Jede Aufnahme lässt sich aus reinen Tönen zusammensetzen. Das heißt **Fourier-Zerlegung**. Um einen Ton zu finden, vergleicht man die Aufnahme mit einem **Testton**:

$$b_k = 2 \cdot \text{Durchschnitt von } x(t) \cdot \sin(2\pi k t)$$

Man multipliziert also an jeder Stelle Aufnahme mal Testton und mittelt. Das kennst du: Es ist ein **Skalarprodukt**. Schwingen beide im Gleichtakt, wird es groß. Passen sie nicht zusammen, heben sich Plus und Minus auf.

Für echte Aufnahmen prüft man zusätzlich verschobene Wellen (Kosinus). Hier genügt der Sinus.`,
  b: r`Vier Messwerte: $0,\ 3,\ 0,\ -3$. Der Testton mit einer Schwingung hat an diesen Stellen $0,\ 1,\ 0,\ -1$.

1. Malnehmen: $0,\ 3,\ 0,\ 3$
2. Durchschnitt: $\frac{6}{4} = 1{,}5$
3. Mal 2: $b_1 = 3$

Der Ton steckt mit Lautstärke 3 darin.`,
  her: [
    [r`Jetzt acht Stellen. Testton 1: $0;\ 0{,}7;\ 1;\ 0{,}7;\ 0;\ -0{,}7;\ -1;\ -0{,}7$. Testton 2: $0;\ 1;\ 0;\ -1;\ 0;\ 1;\ 0;\ -1$. Nimm sie Stelle für Stelle mal und addiere.`, r`$0 + 0{,}7 + 0 - 0{,}7 + 0 - 0{,}7 + 0 + 0{,}7 = 0$

Verschiedene Töne stehen **senkrecht** aufeinander, wie Vektoren mit Skalarprodukt 0. Darum stören sie sich beim Zerlegen nicht.`],
    [r`Woher kommt die 2? Überleg, wie groß der Durchschnitt von Testton mal Testton ist: $0,\ 1,\ 0,\ 1$.`, r`Der Durchschnitt ist $\frac12$. Damit bei Lautstärke 1 auch 1 herauskommt, nimmt man mal 2.`]
  ],
  merk: [['Ton finden (Fourier)', r`b_k = 2 \cdot \overline{x(t) \cdot \sin(2\pi k t)}`, 'Der Strich heißt Durchschnitt. Skalarprodukt mit einem Testton.']],
  a: [
    { id: 'n1', e: 1, q: r`Messwerte $0,\ 5,\ 0,\ -5$, Testton $0,\ 1,\ 0,\ -1$. Wie groß ist $b_1$?`, a: 5, h: ['Malnehmen: 0, 5, 0, 5', r`Durchschnitt $\frac{10}{4}$, dann mal 2`], l: r`$2 \cdot 2,5 = 5$`, r: () => 2 * [0, 5, 0, -5].reduce((s, v, i) => s + v * [0, 1, 0, -1][i], 0) / 4 },
    { id: 'o51_1', e: 1, g: R => { const m = ganz(R, 1, 4), a = ganz(R, 2, 9), b = ganz(R, 1, 9), k = ganz(R, 1, 2) === 1 ? m : m + 3; return { q: r`$x(t) = ${a} \sin(2\pi \cdot ${m}\, t) + ${b} \sin(2\pi \cdot ${m + 3}\, t)$. Wie groß ist $b_{${k}}$?`, a: k === m ? a : b, l: r`Nur der Ton mit ${k} Schwingungen trägt bei: $b_{${k}} = ${k === m ? a : b}$.` }; }, q: '', h: ['Die Töne stehen senkrecht aufeinander, also stört der andere nicht.'] },
    { id: 'o51_3', k: 1, k: 1, q: co(r`Schreib das Ohr. ~x~ ist eine Liste mit Messwerten aus einer Sekunde, gleichmäßig verteilt. Gib $b_k$ zurück. Der Durchschnitt ist die Summe über alle Messwerte, geteilt durch ihre Anzahl. Denk an die 2.`), code: { start: `function ton(x, k) {
  const n = x.length;

}

const aufnahme = Array.from({ length: 200 }, (_, i) => 3 * Math.sin(2 * Math.PI * 5 * i / 200) + Math.sin(2 * Math.PI * 8 * i / 200));`, loesung: `function ton(x, k) {
  const n = x.length;
  let s = 0;
  for (let i = 0; i < n; i++) {
    s += x[i] * Math.sin(2 * Math.PI * k * i / n);
  }
  return 2 * s / n;
}
const aufnahme = Array.from({ length: 200 }, (_, i) => 3 * Math.sin(2 * Math.PI * 5 * i / 200) + Math.sin(2 * Math.PI * 8 * i / 200));`, tests: [['ton(aufnahme, 5)', 3], ['ton(aufnahme, 8)', 1], ['ton(aufnahme, 6)', 0]] }, h: ['Messwert i gehört zur Zeit t = i / n.', '`s += x[i] * Math.sin(2 * Math.PI * k * i / n);`', 'Am Ende `return 2 * s / n;`'], l: 'Für alle Frequenzen auf einmal gibt es ein viel schnelleres Verfahren, die Fast Fourier Transform. Das Ergebnis ist dasselbe.' }
  ]
});

einheit({
  id: '51b', v: 2, t: 'Sprache hören: Whisper', kurz: 'Whisper', l: 'Aus Tönen wird ein Bild, aus dem Bild werden Tokens, und ab da ist es ein Transformer wie immer.',
  p: r`Ein **Spektrogramm** ist eine Art Notenblatt: nach rechts die Zeit, nach oben die Tonhöhe. Oben siehst du die Welle dazu.

Tipp auf Felder, um Töne an- und auszuschalten. Wie sieht ein Ton aus, der immer höher wird, so wie am Ende einer Frage?`,
  fig: {
    h: 290, s: { M: Array.from({ length: 6 }, (_, i) => Array(6).fill(+(i === 1))) }, tipp: (s, x, y) => { const j = Math.floor(x / s.b), i = 5 - Math.floor((y - 100) / 30); if (i >= 0 && i < 6 && j >= 0 && j < 6) s.M[i][j] = 1 - s.M[i][j]; },
    zeig: (g, s) => { const b = s.b = g.W / 6; const P = []; for (let q = 0; q <= 600; q++) { const j = Math.min(5, Math.floor(q / 100)), t = (q - j * 100) / 100; let v = 0; s.M.forEach((z, i) => { if (z[j]) v += Math.sin(2 * Math.PI * (i + 1) * t); }); P.push([g.W * q / 600, 46 - 14 * Math.max(-3, Math.min(3, v))]); } g.weg(P, { c: 'acc', w: 1.8 }); s.M.forEach((z, i) => z.forEach((v, j) => g.kasten(j * b, 100 + (5 - i) * 30, b - 3, 27, { f: v ? 'acc' : 'line', rx: 4 }))); },
    aus: s => 'Unten tiefe Töne, oben hohe.',
    ziel: ['Ziel: In jedem Zeitfenster genau ein Ton, und jeder höher als der davor.', s => [0, 1, 2, 3, 4, 5].every(j => s.M.every((z, i) => z[j] === +(i === j))), 'Eine Treppe nach oben. Für das Netz ist das nun ein Bild, und Bilder kann es lesen.']
  },
  z: [[r`\text{ms}`, 'Millisekunde, eine Tausendstelsekunde']],
  f: r`Sprache ändert sich ständig. Darum schneidet man die Aufnahme in kurze Fenster und zerlegt jedes einzeln in Töne. Nebeneinander ergibt das ein Bild: das **Spektrogramm**.

So arbeitet **Whisper** (OpenAI, 2022):

1. 30 Sekunden Ton, alle 10 ms ein Fenster, in jedem Fenster 80 Tonhöhen-Stufen
2. Der **Encoder**, ein Transformer, hört die ganze Aufnahme auf einmal.
3. Der **Decoder**, noch ein Transformer, schreibt den Text Token für Token und schaut dabei mit Attention in das Gehörte.

Trainiert wurde mit Kreuzentropie auf 680 000 Stunden Ton mit Text. Bis auf das Zerlegen in Töne ist nichts neu für dich.`,
  b: r`Wie viele Zahlen beschreiben 1 Sekunde Ton?

1. Alle 10 ms ein Fenster: $1000 : 10 = 100$ Fenster
2. In jedem 80 Stufen: $100 \cdot 80 = 8000$ Zahlen

Die rohe Aufnahme hat 16 000 Messwerte pro Sekunde. Das Bild ist also kleiner **und** leichter zu lesen.`,
  her: [
    [r`Der Encoder darf alles auf einmal sehen, der Decoder nur, was er schon geschrieben hat. Warum?`, r`Die Aufnahme liegt fertig vor, da gibt es nichts zu verraten. Der Text wird erst geschrieben. Beim Training stünde das nächste Wort sonst schon da, und der Decoder könnte abschreiben (Einheit 24).`],
    [r`Warum ist so ein Modell besser als eine Liste „dieses Tonmuster ist dieses Wort“?`, r`Viele Wörter klingen gleich, etwa „mehr“ und „Meer“. Der Decoder ist auch ein Sprachmodell. Er wählt, was zum Satz passt.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Alle 10 ms ein Fenster. Wie viele Fenster hat eine Aufnahme von 5 Sekunden?`, a: 500, h: ['5 Sekunden sind 5000 ms.'], l: r`$5000 : 10 = 500$`, r: () => 5000 / 10 },
    { id: 'n2', e: 1, q: r`Welcher Teil von Whisper schreibt den Text?`, o: ['der Encoder', 'der Decoder', 'das Spektrogramm'], a: 1, h: ['Er arbeitet Token für Token.'], l: 'Der Decoder. Der Encoder hört nur zu.' },
    { id: 'o51_0', q: r`Whisper nimmt alle 10 Millisekunden ein Fenster und hört 30 Sekunden. Eine Faltung mit Schrittweite 2 halbiert danach die Zahl. Wie viele Tokens bekommt der Encoder?`, a: 1500, h: [r`$30\,000 : 10$`, 'Dann halbieren.'], l: r`$3000 : 2 = 1500$`, r: () => 30000 / 10 / 2 },
    { id: 'o51_2', q: r`Das menschliche Gehör stuft Tonhöhen ungefähr logarithmisch ab. Die Mel-Skala rechnet $m = 2595 \cdot \log_{10}\left(1 + \frac{f}{700}\right)$. Wie viel Mel sind $f = 6300$ Hertz?`, a: 2595, tol: 1, h: [r`$1 + \frac{6300}{700} = 10$`], l: r`$\log_{10} 10 = 1$, also 2595 Mel. Zum Vergleich: 1000 Hertz sind rund 1000 Mel. Hohe Töne werden zusammengestaucht.`, r: () => 2595 * Math.log10(1 + 6300 / 700) }
  ],
  q: ['[Radford u. a., Robust Speech Recognition via Large-Scale Weak Supervision (Whisper, 2022)](https://arxiv.org/abs/2212.04356)']
});
