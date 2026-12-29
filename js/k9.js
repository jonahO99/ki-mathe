kapitel(9, 'Spezialisierte KIs');

const FBILD = ['................', '................', '...##########...', '...##########...', '...##########...', '...##########...', '...##########...', '...##########...', '................', '................'].map((z, i) => [...z].map((c, j) => (c === '#' ? .95 : .15) + .05 * ((i * 7 + j * 13) % 3 - 1)));
const KERNE = [['Kante senkrecht', [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]]], ['Kante waagerecht', [[-1, -1, -1], [0, 0, 0], [1, 1, 1]]], ['Weichzeichner', [[1, 1, 1], [1, 1, 1], [1, 1, 1]].map(z => z.map(v => v / 9))], ['Schärfen', [[0, -1, 0], [-1, 5, -1], [0, -1, 0]]]];
const falte = (B, K) => Array.from({ length: B.length - 2 }, (_, i) => Array.from({ length: B[0].length - 2 }, (_, j) => { let s = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) s += K[a][b] * B[i + a][j + b]; return s; }));
einheit({
  t: 'Sehen: die Faltung', kurz: 'Faltung', l: 'Ein kleines Fenster gleitet über das Bild. So findet ein Dokumentenscanner die Ränder eines Blatts.',
  p: r`Links ein Bild: ein helles Blatt auf dunklem Tisch. Ein Fenster mit 3 × 3 Gewichten (der **Kern**) gleitet darüber. Rechts steht, was es an jeder Stelle meldet.

Tipp ins linke Bild, um das Fenster zu verschieben, und wechsle den Kern. Welcher findet die linke und rechte Kante, welcher die obere und untere?`,
  fig: {
    h: 366, s: { k: 0, i: 3, j: 2 }, knopf: [['Kern wechseln', s => { s.k = (s.k + 1) % 4; }]], tipp: (s, x, y) => { const j = Math.floor(x / s.b) - 1, i = Math.floor((y - 26) / s.b) - 1; if (j < 15 && i >= -1) { s.j = Math.max(0, Math.min(13, j)); s.i = Math.max(0, Math.min(7, i)); } },
    zeig: (g, s) => { const b = s.b = Math.min(24, (g.W - 20) / 31), K = KERNE[s.k][1], A = falte(FBILD, K), x = 16 * b + 16; g.text(0, 16, 'Bild', { c: 'mut', fs: 14 }); FBILD.forEach((z, i) => z.forEach((v, j) => g.kasten(j * b, 26 + i * b, b - 1, b - 1, { f: `rgb(${70 + 180 * v},${66 + 180 * v},${68 + 176 * v})` }))); g.roh(`<rect x="${s.j * b - 1}" y="${26 + s.i * b - 1}" width="${3 * b + 1}" height="${3 * b + 1}" fill="none" stroke="var(--acc)" stroke-width="3"/>`); g.text(x, 16, KERNE[s.k][0], { c: 'mut', fs: 14 }); g.tafel(A, x, 26 + b, { b, h: b, leer: 1, max: s.k < 2 ? 2.6 : 1.4, an: (i, j) => i === s.i && j === s.j }); const y = 26 + 10 * b + 14; K.forEach((z, a) => z.forEach((v, c) => g.text(20 + c * 44, y + 14 + a * 20, zahl(v, s.k === 2 ? 2 : 0), { a: 'middle', fs: 14 }))); },
    aus: s => { const A = falte(FBILD, KERNE[s.k][1]); return `Neun Bildpunkte mal neun Gewichte, addiert: <big>${zahl(A[s.i][s.j], 2)}</big>`; }
  },
  f: r`Eine **Faltung** (Convolution) ist ein Skalarprodukt, das wandert:

$$y_{ij} = \sum_{a} \sum_{b} k_{ab} \cdot x_{i+a,\,j+b}$$

An jeder Stelle werden **dieselben** neun Gewichte benutzt. Früher dachten sich Menschen die Kerne aus, heute lernt sie das Netz per Gradient.

Ein Netz stapelt viele solche Schichten. Jede Schicht verarbeitet mehrere **Kanäle**, das sind übereinanderliegende Zahlenkarten. Ein Farbbild hat drei: Rot, Grün, Blau. Die Zahl der Parameter pro Schicht, von $C_{\text{ein}}$ auf $C_{\text{aus}}$ Kanäle:

$$3 \cdot 3 \cdot C_{\text{ein}} \cdot C_{\text{aus}} + C_{\text{aus}}$$

### Ein echtes Beispiel: der Dokumentenscanner Flauve

Sein Blattmodell bekommt ein Bild mit 256 × 256 Punkten und gibt drei Karten zurück: Wo ist Blatt? Wo ist Kante? Wo ist ein Falz? Es ist ein **U-Netz**: Erst wird das Bild schrittweise kleiner und die Kanäle werden mehr (was ist zu sehen?), dann wieder größer (wo genau?). Verbindungen quer hinüber retten die feinen Einzelheiten. Es hat 879 943 Parameter und läuft direkt im Browser.

Darin steckt vieles, was du von Sprachmodellen kennst: Restverbindungen, AdamW, Kreuzentropie, eine Kosinus-Lernrate.`,
  her: [
    [r`Ein Bild mit $256 \times 256$ Punkten soll in ein gleich großes verwandelt werden. Wie viele Gewichte bräuchte eine normale Schicht, in der jeder Punkt mit jedem verbunden ist? Und eine Faltung?`, r`Normale Schicht: $65\,536 \cdot 65\,536 \approx 4{,}3$ Milliarden. Faltung mit einem Kanal: **9**. Der Trick beruht auf zwei Annahmen: Nachbarn gehören zusammen, und eine Kante sieht links oben genauso aus wie rechts unten.`],
    [r`Zeige: Verschiebt man das Bild um eine Spalte, verschiebt sich auch das Ergebnis nur um eine Spalte.`, r`Sei $x'_{i,j} = x_{i,j-1}$. Dann ist

$$y'_{ij} = \sum_{a,b} k_{ab}\, x'_{i+a,\,j+b} = \sum_{a,b} k_{ab}\, x_{i+a,\,(j-1)+b} = y_{i,\,j-1}$$

Das Netz muss also nicht für jede Position neu lernen, was eine Kante ist.`],
    [r`Wie weit „sieht“ ein Punkt nach $n$ Schichten mit $3 \times 3$?`, r`Jede Schicht fügt auf jeder Seite einen Punkt hinzu: $2n + 1$ Punkte Breite. Nach 10 Schichten sind das nur 21. Um ein ganzes Blatt zu überblicken, verkleinert man zwischendurch das Bild. Jede Halbierung **verdoppelt** die Reichweite aller späteren Schichten.`],
    [r`Angenommen, nur 2 % der Punkte sind Kante. Ein Netz, das immer „keine Kante“ sagt, hat 98 % Trefferquote. Welcher Verlust lässt sich davon nicht täuschen?`, r`Zum Beispiel der **Dice-Verlust**. Er vergleicht Überlappung statt Trefferzahl:

$$L = 1 - \frac{2 \sum p_i y_i}{\sum p_i + \sum y_i}$$

Wer nirgends Kante sagt, hat $\sum p_i y_i = 0$ und bekommt den vollen Verlust 1. Das Blattmodell benutzt ihn zusammen mit der Kreuzentropie, bei der Kantenpunkte zusätzlich stärker zählen (Einheit 18b).`]
  ],
  merk: [['Faltung', r`y_{ij} = \sum_{a,b} k_{ab}\, x_{i+a,\,j+b}`, 'Ein wanderndes Skalarprodukt mit immer denselben Gewichten.'], ['Dice-Verlust', r`1 - \frac{2\sum p_i y_i}{\sum p_i + \sum y_i}`, 'Misst Überlappung, gut bei seltenen Klassen.']],
  a: [
    { g: R => { const a = [8, 16, 32, 64][ganz(R, 0, 3)], b = a * [1, 2][ganz(R, 0, 1)]; return { q: r`Eine Faltung mit $3 \times 3$-Kernen macht aus ${a} Kanälen ${b}. Wie viele Parameter hat sie (mit einem Bias pro Ausgangskanal)?`, a: 9 * a * b + b, l: r`$9 \cdot ${a} \cdot ${b} + ${b} = ${9 * a * b + b}$` }; }, q: '', h: [r`$9 \cdot C_{\text{ein}} \cdot C_{\text{aus}} + C_{\text{aus}}$`] },
    { q: r`Das Bildstück ist $${Mx([[0, 0, 1], [0, 0, 1], [0, 0, 1]])}$, der Kern $${Mx([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])}$. Was kommt heraus?`, a: 3, h: ['Nur die rechte Spalte des Bildes ist nicht null.'], l: r`$1 + 1 + 1 = 3$, eine starke Meldung: Hier geht es von dunkel nach hell.`, r: () => falte([[0, 0, 1], [0, 0, 1], [0, 0, 1]], KERNE[0][1])[0][0] },
    { q: r`Vier Bildpunkte, Vorhersage $\vec p = (0,8;\ 0,6;\ 0,2;\ 0)$, Wahrheit $\vec y = (1;\ 1;\ 0;\ 0)$. Wie groß ist der Dice-Verlust?`, a: 1 - 2.8 / 3.6, tol: .002, h: [r`$\sum p_i y_i = 1,4$`, r`$\sum p_i + \sum y_i = 1,6 + 2$`], l: r`$1 - \frac{2,8}{3,6} \approx 0,222$`, r: () => { const p = [.8, .6, .2, 0], y = [1, 1, 0, 0]; return 1 - 2 * p.reduce((s, v, i) => s + v * y[i], 0) / (1.6 + 2); } },
    { k: 1, q: co(r`Schreib die Faltung selbst, ohne Rand. ~X~ ist das Bild als Tafel, ~K~ ein $3 \times 3$-Kern. Das Ergebnis ist zwei Zeilen und zwei Spalten kleiner.`), code: { start: `function falte(X, K) {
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
  ],
  q: ['[Ronneberger u. a., U-Net: Convolutional Networks for Biomedical Image Segmentation (2015)](https://arxiv.org/abs/1505.04597)']
});

const CB = ['Hund am Strand', 'rotes Auto', 'Pizza', 'Eiffelturm'], CI = ['🐕', '🚗', '🍕', '🗼'], CS0 = [[.31, .12, .09, .14], [.13, .29, .1, .15], [.11, .08, .33, .1], [.17, .14, .11, .3]];
einheit({
  t: 'Bilder und Sprache verbinden', kurz: 'CLIP und ViT', l: 'Ein Bild und seine Beschreibung sollen am selben Ort landen. Dann kann eine KI Bilder verstehen, ohne dass jemand Etiketten klebt.',
  p: r`Jedes Bild und jeder Text ist ein Vektor. Die Tafel zeigt, wie ähnlich sie sich sind (Kosinus). Für jede **Zeile** soll der richtige Text gewinnen.

Die Unterschiede sind klein. Dreh an der Temperatur und beobachte, wie der Softmax sie verstärkt.`,
  fig: {
    h: 270, s: { T: .5, a: 0 }, ctl: [['T', 'Temperatur', .02, .5, .01]], knopf: [['Ähnlichkeit oder Chance zeigen', s => { s.a = 1 - s.a; }]],
    zeig: (g, s) => { const b = Math.min(130, (g.W - 60) / 4), M = s.a ? CS0.map(z => soft(z, s.T)) : CS0; g.tafel(M, 50, 40, { b, h: 52, max: s.a ? 1 : .4, n: 2, fs: 16, an: (i, j) => i === j }); CB.forEach((t, j) => g.text(50 + j * b + b / 2, 28, g.W < 560 ? t.split(' ').pop() : t, { a: 'middle', fs: 14 })); CI.forEach((t, i) => g.text(20, 74 + i * 52, t, { a: 'middle', fs: 26 })); },
    aus: s => { const M = CS0.map(z => soft(z, s.T)); return `Verlust (Kreuzentropie der Diagonale): <big>${zahl(-M.reduce((a, z, i) => a + Math.log(z[i]), 0) / 4, 3)}</big>`; },
    ziel: ['Ziel: Verlust unter 0,2', s => -CS0.map(z => soft(z, s.T)).reduce((a, z, i) => a + Math.log(z[i]), 0) / 4 < .2, 'Geschafft. CLIP lernt die Temperatur beim Training selbst, sie begann bei 0,07.']
  },
  f: r`### Bilder als Tokens: der Vision Transformer

Ein Bild wird in Kacheln zerschnitten, zum Beispiel $16 \times 16$ Punkte. Jede Kachel wird flach geklopft und mit einer Matrix in einen Vektor verwandelt. Danach kommt ein ganz normaler Transformer.

$$\text{Zahl der Tokens} = \left(\frac{\text{Bildbreite}}{\text{Kachelbreite}}\right)^2$$

### CLIP: Bilder und Texte zusammenbringen

Zwei Netze, eins für Bilder, eins für Texte. Beide geben einen Vektor der Länge 1 aus. In einem Stapel von $B$ Paaren gehört zu jedem Bild genau ein Text. Die anderen $B - 1$ dienen als falsche Antworten:

$$s_{ij} = \frac{\vec b_i \cdot \vec t_j}{T}, \qquad L = \frac12\Big(\text{Kreuzentropie über die Zeilen} + \text{über die Spalten}\Big)$$

OpenAI trainierte 2021 mit 400 Millionen Bild-Text-Paaren aus dem Internet und Stapeln von 32 768 Paaren.

Danach kann das Modell Bilder einordnen, die in keiner Liste vorkamen: Man schreibt „Foto eines Dackels“, „Foto eines Mopses“ und nimmt den Text mit der größten Ähnlichkeit. Solche Text- und Bildvektoren stecken auch in vielen Bildgeneratoren.`,
  her: [
    [r`Warum Vektoren der **Länge 1**? Was wäre sonst ein billiger Ausweg?`, r`Beim Skalarprodukt zählt auch die Länge (Einheit 21). Ein Netz könnte einfach alle Vektoren länger machen, um den Softmax zu schärfen, ohne irgendetwas über Bilder zu lernen. Mit Länge 1 zählt nur die Richtung. Die Schärfe regelt eine einzige gelernte Zahl, die Temperatur.`],
    [r`Der Verlust, wenn das Modell nur rät: Wie groß ist er bei $B$ Paaren? Und was nützt ein großer Stapel?`, r`$L = \ln B$, denn alle $B$ Texte sind gleich wahrscheinlich. Bei $B = 32\,768$ sind das 10,4. Je größer der Stapel, desto schwerer die Aufgabe: Unter 32 768 Texten sind sicher einige, die fast passen. Aus schwierigen Verwechslungen lernt man am meisten.`],
    [r`Warum funktioniert ein Transformer auf Bildern, obwohl er nichts von Nachbarschaft weiß?`, r`Er bekommt für jede Kachel einen Positionsvektor und **lernt** Nachbarschaft aus den Daten. Eine Faltung hat dieses Wissen eingebaut. Mit wenig Daten gewinnt deshalb die Faltung, mit sehr viel Daten der freiere Transformer. Für einen kleinen Scanner ist das U-Netz die bessere Wahl.`]
  ],
  merk: [['Kontrastives Lernen', r`s_{ij} = \vec b_i \cdot \vec t_j / T`, 'Zusammengehörige Paare auf die Diagonale.'], ['Vision Transformer', r`(\text{Breite} / \text{Kachel})^2 \text{ Tokens}`, 'Ein Bild ist eine Folge von Kacheln.']],
  a: [
    { g: R => { const [w, k] = [[224, 16], [224, 14], [336, 14], [384, 16], [448, 32]][ganz(R, 0, 4)]; return { q: r`Ein Bild hat ${w} × ${w} Punkte, die Kacheln ${k} × ${k}. Wie viele Tokens entstehen?`, a: (w / k) ** 2, l: r`$\left(\frac{${w}}{${k}}\right)^2 = ${w / k}^2 = ${(w / k) ** 2}$` }; }, q: '', h: ['Kacheln pro Zeile mal Kacheln pro Spalte.'] },
    { q: r`Eine Kachel mit $16 \times 16$ Punkten und drei Farben soll zu einem Vektor mit 768 Zahlen werden. Wie viele Gewichte hat die Matrix dafür (ohne Bias)?`, a: 589824, h: [r`Eingabe: $16 \cdot 16 \cdot 3$ Zahlen.`], l: r`$768 \cdot 768 = 589\,824$. Dass $16 \cdot 16 \cdot 3$ auch genau 768 ergibt, ist ein hübscher Zufall: Die Breite 768 stammt vom Sprachmodell BERT.`, r: () => 16 * 16 * 3 * 768 },
    { q: r`Ähnlichkeiten in einer Zeile: richtig $0,3$, falsch $0,1$ (nur zwei Texte). Wie wahrscheinlich ist der richtige bei Temperatur $0,1$?`, a: .8808, tol: .002, h: [r`$\sigma\left(\frac{0,3 - 0,1}{0,1}\right)$`], l: r`$\sigma(2) \approx 0,881$. Bei Temperatur 1 wären es nur 55 %.`, r: () => soft([.3, .1], .1)[0] },
    { k: 1, q: r`Ein Stapel hat $B$ Paare. Für jeden falschen Text ist die Ähnlichkeit $0,1$, für den richtigen $0,4$, und $T = 0,05$. Bei welchem $B$ hat der richtige Text genau noch 50 %? (Ganze Zahl, $e^6 \approx 403,4$)`, a: 404, tol: 1.1, h: [r`$\frac{e^{8}}{e^{8} + (B-1) e^{2}} = \frac12$`, r`$B - 1 = e^{8 - 2}$`], l: r`$B - 1 = e^6 \approx 403$, also $B \approx 404$. Größere Stapel verlangen immer deutlichere Unterschiede zwischen richtig und falsch.`, r: () => { let B = 2; while (Math.exp(8) / (Math.exp(8) + (B - 1) * Math.exp(2)) > .5) B++; return B; } }
  ],
  q: ['[Radford u. a., Learning Transferable Visual Models From Natural Language Supervision (CLIP, 2021)](https://arxiv.org/abs/2103.00020)', '[Dosovitskiy u. a., An Image is Worth 16x16 Words (2020)](https://arxiv.org/abs/2010.11929)']
});

const HERZ = Array.from({ length: 160 }, (_, i) => { const t = i / 160 * 2 * Math.PI; return [Math.sin(t) ** 3 * 1.5, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 11.3 + .15]; });
const RAU = HERZ.map((_, i) => { const R = Zufall(i * 97 + 3), n = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.2832 * R()); return [n(), n()]; });
einheit({
  t: 'Bilder aus Rauschen', kurz: 'Diffusion', l: 'Zerstören ist leicht. Ein Bildgenerator lernt, das Zerstören rückwärts abzuspielen.',
  p: r`160 Punkte bilden ein Herz. Der Regler mischt Rauschen dazu, bis nichts mehr zu erkennen ist.

Ab wann würdest du das Herz nicht mehr erkennen? Genau an dieser Stelle muss das Netz später die wichtigen Entscheidungen treffen.`,
  fig: {
    h: 390, gleich: 1, x: [-3, 3], y: [-2.4, 2.4], s: { t: 0, r: 0 }, ctl: [['t', 'Rauschen, Zeit t', 0, 1, .01]], knopf: [['Rauschen einzeichnen', s => { s.r = 1 - s.r; }]],
    zeig: (g, s) => { const a = Math.cos(s.t * Math.PI / 2), b = Math.sin(s.t * Math.PI / 2); HERZ.forEach((p, i) => { const x = a * p[0] + b * RAU[i][0], y = a * p[1] + b * RAU[i][1]; if (s.r && i % 5 === 0) g.linie(a * p[0], a * p[1], x, y, { c: 'line', w: 1.5 }); g.pt(x, y, { c: i % 2 ? 'acc' : 'apr', r: 4, s: 'no' }); }); },
    aus: s => { const a = Math.cos(s.t * Math.PI / 2) ** 2; return `Anteil Bild ${zahl(100 * a, 0)} %, Anteil Rauschen ${zahl(100 - 100 * a, 0)} % (gemessen als Varianz)`; }
  },
  f: r`### Vorwärts: verrauschen

Aus einem sauberen Bild $\vec x_0$ und reinem Zufall $\vec\varepsilon$ (jede Zahl normalverteilt, Mittelwert 0, Varianz 1) entsteht das Bild zur Zeit $t$:

$$\vec x_t = \sqrt{\bar\alpha_t}\; \vec x_0 + \sqrt{1 - \bar\alpha_t}\; \vec\varepsilon$$

$\bar\alpha_t$ läuft von 1 (nur Bild) bis fast 0 (nur Rauschen).

### Lernen: das Rauschen erraten

Das Netz bekommt das verrauschte Bild und die Zeit und soll sagen, welches Rauschen darin steckt:

$$L = |\vec\varepsilon - \vec\varepsilon_\theta(\vec x_t, t)|^2$$

Das ist der ganze Trainingsverlust. Kein Gegenspieler, keine Tricks, nur ein quadratischer Fehler wie in Einheit 2.

### Rückwärts: malen

Beginne mit reinem Rauschen. Lass das Netz das Rauschen schätzen, zieh einen kleinen Teil davon ab, wiederhole das. Nach 20 bis 1000 Schritten steht ein Bild da, das es nie gab. Ein Text steuert dabei, wohin es geht, oft über Attention auf Textvektoren.`,
  her: [
    [r`Beim schrittweisen Verrauschen gilt $x_1 = \sqrt{\alpha}\, x_0 + \sqrt{1 - \alpha}\, \varepsilon_1$. Mach einen zweiten Schritt mit demselben $\alpha$. Wie groß ist die Varianz des Rauschens in $x_2$?`, r`$$x_2 = \sqrt\alpha\, x_1 + \sqrt{1-\alpha}\, \varepsilon_2 = \alpha\, x_0 + \sqrt{\alpha(1 - \alpha)}\, \varepsilon_1 + \sqrt{1 - \alpha}\, \varepsilon_2$$

Varianzen unabhängiger Größen addieren sich: $\alpha(1-\alpha) + (1 - \alpha) = 1 - \alpha^2$.`],
    [r`Was folgt daraus für viele Schritte?`, r`Zwei Schritte wirken wie **ein** Schritt mit $\alpha^2$. Nach $n$ Schritten mit verschiedenen $\alpha$ zählt nur das Produkt

$$\bar\alpha = \alpha_1 \alpha_2 \cdots \alpha_n$$

Man kann also direkt zu jedem $t$ springen, ohne die Zwischenschritte zu rechnen. Nur dadurch ist das Training bezahlbar.`],
    [r`Zeige: Hat $x_0$ die Varianz 1, bleibt die Varianz von $x_t$ immer 1.`, r`$$\bar\alpha_t \cdot 1 + (1 - \bar\alpha_t) \cdot 1 = 1$$

Dafür sind die Wurzeln da. Das Netz bekommt Zahlen in immer derselben Größenordnung, egal wie viel Rauschen darin steckt. Es ist dieselbe Sorge wie bei $\sqrt{d_k}$.`],
    [r`Warum lässt man das Netz das **Rauschen** vorhersagen und nicht das Bild?`, r`Beides ist gleichwertig, denn aus dem einen folgt das andere:

$$\hat{x}_0 = \frac{x_t - \sqrt{1 - \bar\alpha_t}\; \varepsilon_\theta}{\sqrt{\bar\alpha_t}}$$

Praktisch ist das Rauschen immer gleich groß und dadurch ein bequemes Ziel. Inzwischen sagen viele Modelle eine Mischung aus beidem voraus.`]
  ],
  merk: [['Verrauschen', r`x_t = \sqrt{\bar\alpha_t}\, x_0 + \sqrt{1 - \bar\alpha_t}\, \varepsilon`, 'Direkt zu jeder Zeit springen.'], ['Diffusionsverlust', r`|\varepsilon - \varepsilon_\theta(x_t, t)|^2`, 'Errate das Rauschen.']],
  a: [
    { g: R => { const a = [.64, .36, .8464, .1296][ganz(R, 0, 3)], x = nz(R, -5, 5), e = nz(R, -2, 2), u = Math.sqrt(a), v = Math.sqrt(1 - a), w = u * x + v * e; return { q: r`Ein Bildpunkt hat $x_0 = ${x}$, das Rauschen ist $\varepsilon = ${e}$, und $\bar\alpha_t = ${zahl(a, 4)}$. Wie groß ist $x_t$?`, a: w, tol: .006, l: r`$${zahl(u)} \cdot ${x < 0 ? `(${x})` : x} + ${zahl(v, 3)} \cdot ${e < 0 ? `(${e})` : e} \approx ${zahl(w, 3)}$` }; }, q: '', h: [r`$\sqrt{\bar\alpha_t}$ und $\sqrt{1 - \bar\alpha_t}$ zuerst ausrechnen.`] },
    { q: r`Jeder von 100 Schritten hat $\alpha = 0,98$. Wie groß ist $\bar\alpha$ am Ende?`, a: .1326, tol: .002, h: [r`$0,98^{100}$`, r`$\approx e^{-2}$`], l: r`$0,98^{100} \approx 0,133$. Vom Bild ist noch gut ein Achtel der Varianz übrig.`, r: () => { let a = 1; for (let i = 0; i < 100; i++) a *= .98; return a; } },
    { q: r`$x_t = 2$, das Netz schätzt $\varepsilon = 0,5$, und $\bar\alpha_t = 0,64$. Welches $\hat x_0$ folgt daraus?`, a: 2.125, tol: .002, h: [r`$\frac{2 - 0,6 \cdot 0,5}{0,8}$`], l: r`$\frac{1,7}{0,8} = 2,125$`, r: () => (2 - Math.sqrt(.36) * .5) / Math.sqrt(.64) },
    { k: 1, q: r`Ein Trainingsdatensatz besteht aus nur zwei „Bildern“: $x_0 = 1$ und $x_0 = -1$, beide gleich häufig. Du siehst $x_t = 0,5$ bei $\bar\alpha_t = 0,36$. Wie wahrscheinlich war das Original $+1$? (Tipp: Die Dichte der Normalverteilung ist proportional zu $e^{-d^2 / (2 s^2)}$ mit Abstand $d$ und Varianz $s^2 = 0,64$.)`, a: .7186, tol: .004, h: [r`Erwartete Orte: $0,6 \cdot 1$ und $0,6 \cdot (-1)$. Abstände: $0,1$ und $1,1$.`, r`Bayes: $\frac{e^{-0,01/1,28}}{e^{-0,01/1,28} + e^{-1,21/1,28}}$`, r`Das ist $\sigma\left(\frac{1,21 - 0,01}{1,28}\right)$.`], l: r`$\sigma(0,9375) \approx 0,719$. Das beste Netz würde als sauberes Bild $\hat x_0 = 0,719 - 0,281 = 0,44$ schätzen, also den **Durchschnitt** der möglichen Originale. Darum sehen frühe Schätzungen verschwommen aus.`, r: () => { const f = d => Math.exp(-d * d / 1.28); return f(.1) / (f(.1) + f(1.1)); } }
  ],
  q: ['[Ho, Jain, Abbeel, Denoising Diffusion Probabilistic Models (2020)](https://arxiv.org/abs/2006.11239)']
});

/* exakter Entrauscher für einen Datensatz aus endlich vielen Punkten: ein Softmax über alle Originale */
const ZPKT = HERZ.filter((_, i) => i % 5 === 0);
const entrausch = (x, y, a, b) => { const z = ZPKT.map(q => -((x - a * q[0]) ** 2 + (y - a * q[1]) ** 2) / (2 * b * b)), w = soft(z); return [w.reduce((s, v, i) => s + v * ZPKT[i][0], 0), w.reduce((s, v, i) => s + v * ZPKT[i][1], 0)]; };
const odeStart = () => { const R = Zufall(Math.floor(Math.random() * 1e6)), n = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.2832 * R()); return Array.from({ length: 90 }, () => { const p = [n(), n()]; return { p, w: [p] }; }); };
const odeSchritt = s => { const h = 1 / s.n, t = 1 - s.i * h; if (s.i >= s.n) return false; const f = u => [Math.cos(u * Math.PI / 2), Math.max(.012, Math.sin(u * Math.PI / 2))], [a, b] = f(Math.min(.995, t)), [a2, b2] = f(Math.max(0, t - h)); for (const q of s.P) { const [x, y] = q.p, [cx, cy] = entrausch(x, y, a, b), ex = (x - a * cx) / b, ey = (y - a * cy) / b; q.p = [a2 * cx + b2 * ex, a2 * cy + b2 * ey]; q.w.push(q.p); } s.i++; return s.i < s.n; };
einheit({
  t: 'Diffusion als Bewegung', kurz: 'Differentialgleichung', l: 'Jeder Punkt des Rauschens schwimmt auf einer Strömung zum fertigen Bild. Das ist eine Differentialgleichung, und du kannst sie lösen.',
  p: r`90 zufällige Punkte. Drück auf **Entrauschen** und sieh zu, wie sie auf ihren Bahnen ein Herz formen.

Verringere dann die Zahl der Schritte und starte neu. Mit wie wenigen Schritten erkennst du das Herz noch? Weniger Schritte bedeuten schnellere Bildgeneratoren.`,
  fig: {
    h: 390, gleich: 1, x: [-3, 3], y: [-2.4, 2.4], s: { n: 40, i: 0, P: null }, ctl: [['n', 'Anzahl Schritte', 1, 80, 1]], nach: s => { s.P = odeStart(); s.i = 0; },
    lauf: ['Entrauschen', s => { if (!s.P || s.i >= s.n) { s.P = odeStart(); s.i = 0; } return odeSchritt(s); }], knopf: [['Ein Schritt', s => { if (!s.P || s.i >= s.n) { s.P = odeStart(); s.i = 0; } odeSchritt(s); }], ['Neues Rauschen', s => { s.P = odeStart(); s.i = 0; }]],
    zeig: (g, s) => { if (!s.P) s.P = odeStart(); s.P.forEach((q, i) => { if (i % 6 === 0 && q.w.length > 1) g.weg(q.w, { c: 'apr2', w: 1.2 }); g.pt(...q.p, { c: 'acc', r: 4, s: 'no' }); }); },
    aus: s => `Schritt ${s.i} von ${s.n}`
  },
  f: r`Eine **Differentialgleichung** sagt nicht, wo etwas ist, sondern wie es sich gerade bewegt:

$$\frac{dx}{dt} = v(x, t)$$

Ein Startpunkt und das Geschwindigkeitsfeld $v$ legen die ganze Bahn fest. Der Computer löst sie in kleinen Schritten (**Euler-Verfahren**):

$$x(t + h) \approx x(t) + h \cdot v(x(t), t)$$

Das Entrauschen lässt sich genau so schreiben. Das Netz liefert zu jedem Ort und jeder Zeit die Geschwindigkeit. Bei **Flow Matching**, einer beliebten neueren Form, ist die Bahn beim Training einfach eine Gerade von Rauschen $\varepsilon$ zum Bild $x_0$:

$$x_t = (1 - t)\, \varepsilon + t\, x_0, \qquad v = x_0 - \varepsilon$$

Das Netz lernt $v$ mit dem quadratischen Fehler.

### Dieselbe Gleichung, ganz woanders

Wie ein Medikament aus dem Blut verschwindet, beschreibt $\frac{dc}{dt} = -k\,c$: Je mehr da ist, desto schneller wird es abgebaut. Medizinische Körpermodelle koppeln viele solche Gleichungen, eine pro Organ, und lösen sie mit demselben Verfahren wie ein Bildgenerator.`,
  her: [
    [r`Löse $\frac{dc}{dt} = -k\,c$ mit Startwert $c_0$. Welche Funktion ist bis auf einen Faktor ihre eigene Ableitung?`, r`$c(t) = c_0\, e^{-kt}$, denn $c' = -k \cdot c_0 e^{-kt} = -k\,c$. Der Startwert stimmt auch: $c(0) = c_0$.`],
    [r`Löse dieselbe Gleichung mit Euler: $n$ Schritte der Länge $h = \frac tn$. Was kommt heraus, und was passiert für $n \to \infty$?`, r`Jeder Schritt multipliziert mit $(1 - kh)$:

$$c_n = c_0 \left(1 - \frac{kt}{n}\right)^n \xrightarrow{n \to \infty} c_0\, e^{-kt}$$

Euler nähert die e-Funktion an. Bei zu großen Schritten ($kh > 2$) schießt er über das Ziel hinaus und explodiert, genau wie eine zu große Lernrate. Gradientenabstieg **ist** das Euler-Verfahren für $\frac{dw}{dt} = -\nabla L$.`],
    [r`In der Grafik kennt der Entrauscher alle Originale. Was rechnet er? (Denk an den Knacker der letzten Einheit.)`, r`Die Wahrscheinlichkeit jedes Originals $x_i$, gegeben das verrauschte $x_t$:

$$w_i = \text{softmax}_i\!\left(-\frac{|x_t - \sqrt{\bar\alpha_t}\, x_i|^2}{2(1 - \bar\alpha_t)}\right), \qquad \hat x_0 = \sum_i w_i x_i$$

Schau genau hin: Punkte, Softmax, gewichtete Summe. Das ist **Attention**, mit $x_t$ als Frage und den Bildern als Keys und Values!`],
    [r`Wenn der perfekte Entrauscher nur Trainingsbilder nachmalt, woher kommen dann **neue** Bilder?`, r`Gerade daher, dass das Netz nicht perfekt ist. Es kann sich nicht Milliarden Bilder merken und lernt stattdessen Regeln wie „Kanten sind durchgehend“ oder „Gesichter haben zwei Augen“. Diese Regeln setzt es neu zusammen. Bei zu wenigen Daten beginnt es tatsächlich zu kopieren, wie dein Ortsnamen-Modell.`]
  ],
  merk: [['Euler-Verfahren', r`x(t+h) \approx x(t) + h\, v(x, t)`, 'Kleiner Schritt in die aktuelle Richtung.'], ['Zerfall', r`c' = -kc \;\Rightarrow\; c = c_0 e^{-kt}`, 'Je mehr, desto schneller weg.'], ['Flow Matching', r`v = x_0 - \varepsilon`, 'Geradeaus vom Rauschen zum Bild.']],
  a: [
    { q: r`Ein Medikament hat $k = 0,2$ pro Stunde. Nach wie vielen Stunden ist die Hälfte abgebaut? ($\ln 2 \approx 0,693$)`, a: 3.466, tol: .01, h: [r`$e^{-0,2t} = 0,5$`], l: r`$t = \frac{0,693}{0,2} \approx 3,47$ Stunden. Diese Zeit heißt Halbwertszeit, und sie hängt nicht von der Startmenge ab.`, r: () => { let c = 1, t = 0; while (c > .5) { c -= 1e-5 * .2 * c; t += 1e-5; } return t; } },
    { g: R => { const k = ganz(R, 1, 4) / 10, h = [1, 2][ganz(R, 0, 1)], c = ganz(R, 2, 9) * 10, e = c * (1 - k * h) ** 2; return { q: r`$c' = -${zahl(k)}\,c$ mit $c(0) = ${c}$. Mach **zwei** Euler-Schritte mit $h = ${h}$. Welcher Wert kommt heraus?`, a: e, tol: .01, l: r`Jeder Schritt mal $(1 - ${zahl(k * h)}) = ${zahl(1 - k * h)}$: $${c} \cdot ${zahl(1 - k * h)}^2 = ${zahl(e, 3)}$. Exakt wären es $${zahl(c * Math.exp(-2 * k * h), 3)}$.` }; }, q: '', h: [r`$c_{\text{neu}} = c + h \cdot (-k\,c)$`] },
    { q: r`Flow Matching: Rauschen $\varepsilon = -1$, Bildpunkt $x_0 = 3$. Wo ist $x_t$ bei $t = 0,25$, und wie groß ist die Geschwindigkeit $v$? (Zwei Werte)`, a: [0, 4], h: [r`$(1 - 0,25) \cdot (-1) + 0,25 \cdot 3$`], l: r`$-0,75 + 0,75 = 0$ und $v = 3 - (-1) = 4$. Kontrolle: Von $0$ aus kommt man in der Restzeit $0,75$ mit Tempo 4 genau bei 3 an.`, r: () => [.75 * -1 + .25 * 3, 3 + 1] },
    { k: 1, q: co(r`Schreib einen allgemeinen Euler-Löser. ~v(x, t)~ ist die Geschwindigkeit. Starte bei ~x0~ zur Zeit ~0~ und laufe in ~n~ gleichen Schritten bis zur Zeit ~T~.`), code: { start: `function euler(v, x0, T, n) {

}`, loesung: `function euler(v, x0, T, n) {
  const h = T / n;
  let x = x0;
  for (let i = 0; i < n; i++) {
    x = x + h * v(x, i * h);
  }
  return x;
}`, tests: [['euler((x, t) => 2, 1, 3, 5)', 7], ['euler((x, t) => -x, 1, 1, 2)', .25], ['euler((x, t) => t, 0, 2, 2)', 1], ['Math.round(1000 * euler((x, t) => -x, 1, 1, 100000))', 368]] }, h: ['`const h = T / n;`', 'In der Schleife ist die aktuelle Zeit `i * h`.', '`x = x + h * v(x, i * h);`'], l: 'Mit dieser Funktion könntest du Planetenbahnen, Medikamente und Bildgeneratoren simulieren. Der letzte Test liefert übrigens 1/e.' }
  ],
  q: ['[Song u. a., Score-Based Generative Modeling through Stochastic Differential Equations (2020)](https://arxiv.org/abs/2011.13456)', '[Lipman u. a., Flow Matching for Generative Modeling (2022)](https://arxiv.org/abs/2210.02747)']
});

const ZUEGE = [['Zug A', .45, .42], ['Zug B', .3, .5], ['Zug C', .15, .48], ['Zug D', .07, .74], ['Zug E', .03, .3]];
const mStart = () => ({ N: [0, 0, 0, 0, 0], W: [0, 0, 0, 0, 0] });
const mU = (s, i) => { const n = s.N.reduce((a, b) => a + b, 0); return s.c * ZUEGE[i][1] * Math.sqrt(n + 1) / (1 + s.N[i]); };
const mQ = (s, i) => s.N[i] ? s.W[i] / s.N[i] : .4;
const mSim = s => { let b = 0; for (let i = 1; i < 5; i++) if (mQ(s, i) + mU(s, i) > mQ(s, b) + mU(s, b)) b = i; s.N[b]++; s.W[b] += Math.random() < ZUEGE[b][2] ? 1 : 0; s.l = b; };
einheit({
  t: 'AlphaGo: vorausdenken', kurz: 'AlphaGo', l: 'Ein Netz mit Bauchgefühl und eine Suche, die nachprüft. Zusammen schlugen sie die besten Menschen im Go.',
  p: r`Fünf mögliche Züge. Das **Bauchgefühl** des Netzes (Prozentzahl) hält Zug A für den besten. In Wahrheit ist es ein anderer, aber das weiß noch niemand.

Lass Probespiele laufen. Die Suche verteilt sie selbst: erst auf Züge mit gutem Bauchgefühl, dann auf solche, die gut laufen. Findet sie den besten Zug? Stell die Neugier auf 0 und versuche es noch einmal.`,
  fig: {
    h: 240, s: { c: 1.5, ...mStart(), l: -1 }, ctl: [['c', 'Neugier c', 0, 4, .1]], lauf: ['Probespiele', s => { for (let i = 0; i < 3; i++) mSim(s); return s.N.reduce((a, b) => a + b, 0) < 600; }], knopf: [['Ein Probespiel', mSim], ['Von vorn', s => { Object.assign(s, mStart()); s.l = -1; }]],
    zeig: (g, s) => { const n = Math.max(1, s.N.reduce((a, b) => a + b, 0)); g.text(0, 16, 'Zug, Gefühl', { c: 'mut', fs: 13 }); g.text(130, 16, 'Anteil der Probespiele', { c: 'mut', fs: 13 }); g.text(g.W, 16, 'gewonnen', { a: 'end', c: 'mut', fs: 13 }); ZUEGE.forEach(([t, p], i) => { const y = 28 + i * 40; g.text(0, y + 22, `${t}  ${zahl(100 * p, 0)} %`, { b: i === s.l }); g.kasten(130, y + 5, Math.max(2, (g.W - 200) * s.N[i] / n), 26, { f: i === s.N.indexOf(Math.max(...s.N)) ? 'acc' : 'apr2' }); g.text(g.W, y + 22, s.N[i] ? zahl(100 * mQ(s, i), 0) + ' %' : '–', { a: 'end' }); }); },
    aus: s => { const n = s.N.reduce((a, b) => a + b, 0); return `${n} Probespiele. Gespielt würde <big>${n ? ZUEGE[s.N.indexOf(Math.max(...s.N))][0] : '–'}</big>`; },
    ziel: ['Ziel: Die Suche soll sich nach mindestens 200 Probespielen für den wirklich besten Zug entscheiden.', s => s.N.reduce((a, b) => a + b, 0) >= 200 && s.N.indexOf(Math.max(...s.N)) === 3, 'Gefunden: Zug D gewinnt in 74 % der Fälle, obwohl das Bauchgefühl ihm nur 7 % gab.']
  },
  f: r`Go hat mehr mögliche Stellungen, als es Atome im sichtbaren Universum gibt. Alles durchzurechnen ist unmöglich. AlphaGo Zero (2017) verbindet zwei Dinge.

**Ein Netz** mit zwei Ausgängen: $p_a$, wie vielversprechend ist Zug $a$ (Bauchgefühl), und $v$, die Einschätzung der Stellung zwischen $-1$ (sicher verloren) und $+1$ (sicher gewonnen).

**Eine Suche** (Monte Carlo Tree Search), die immer den Zug weiter untersucht, bei dem dieser Wert am größten ist:

$$Q_a + c \cdot p_a \cdot \frac{\sqrt{N}}{1 + N_a}$$

- $Q_a$: bisheriges mittleres Ergebnis (**Ausnutzen**)
- der zweite Teil: Bonus für gutes Bauchgefühl und wenig Besuche (**Erkunden**)
- $N_a$: Besuche von Zug $a$, $N$: Besuche insgesamt

### Lernen gegen sich selbst

Nach der Suche hat man bessere Zugwahrscheinlichkeiten $\pi$ als vorher, nämlich die Anteile der Besuche. Und am Ende der Partie kennt man das Ergebnis $z$. Beides ist der Lernstoff:

$$L = (z - v)^2 - \sum_a \pi_a \ln p_a + \lambda |\vec w|^2$$

Quadratischer Fehler, Kreuzentropie und ein Dämpfer für große Gewichte. Ohne eine einzige menschliche Partie besiegte AlphaGo Zero die Version, die Weltklassespieler Lee Sedol geschlagen hatte, mit 100 zu 0.`,
  her: [
    [r`Was passiert mit dem Bonus eines Zugs, der nie besucht wird, während $N$ wächst?`, r`$N_a = 0$ bleibt, aber $\sqrt N$ wächst. Der Bonus $c \cdot p_a \sqrt N$ wird also irgendwann größer als jedes $Q$, und der Zug kommt doch einmal dran. So bekommt jeder Zug mit $p_a > 0$ eine Chance.`],
    [r`Und der Bonus eines Zugs, der sehr oft besucht wird ($N_a \approx N$)?`, r`$\frac{\sqrt N}{1 + N} \approx \frac{1}{\sqrt N} \to 0$. Am Ende zählt nur noch die Erfahrung $Q$, das Bauchgefühl verblasst. Das ist wie bei Bayes: Mit genug Beobachtungen wird die Vormeinung unwichtig.`],
    [r`Die Suche verbessert das Netz, und das Netz verbessert die Suche. Woher kommt der Fortschritt, wenn niemand etwas vormacht?`, r`Aus den Spielregeln. Am Ende jeder Partie steht unbestechlich fest, wer gewonnen hat. Die Suche rechnet ein paar Züge voraus und ist darum etwas klüger als das Netz allein. Das Netz lernt, sofort so gut zu raten, wie die Suche mit Nachdenken war. Dann beginnt die nächste Runde auf höherem Niveau.`],
    [r`Was hat das mit Sprachmodellen zu tun?`, r`Sehr viel. Nachdenkende Modelle (Einheit 41) lernen ebenfalls aus überprüfbaren Ergebnissen und ohne Vorbild. Der Unterschied: Bei Go gibt es immer einen eindeutigen Sieger. Bei „Schreib einen guten Aufsatz“ gibt es ihn nicht. Darum klappt es bei Mathematik und Code bisher am besten.`]
  ],
  merk: [['Auswahl in der Suche (PUCT)', r`Q_a + c\, p_a \frac{\sqrt N}{1 + N_a}`, 'Erfahrung plus Neugier.'], ['AlphaGo-Zero-Verlust', r`(z - v)^2 - \sum_a \pi_a \ln p_a`, 'Gewinner vorhersagen und die Suche nachahmen.']],
  a: [
    { q: r`$N = 100$ Besuche, $c = 1$. Zug A: $Q = 0,5$, $p = 0,6$, $N_A = 59$. Zug B: $Q = 0,4$, $p = 0,3$, $N_B = 14$. Berechne beide Werte. Welcher Zug wird als Nächstes untersucht?`, a: [.6, .6], tol: .002, h: [r`A: $0,5 + 0,6 \cdot \frac{10}{60}$`, r`B: $0,4 + 0,3 \cdot \frac{10}{15}$`], l: r`A: $0,5 + 0,1 = 0,6$. B: $0,4 + 0,2 = 0,6$. Gleichstand! B ist schlechter gelaufen, wurde aber viel seltener probiert.`, r: () => [.5 + .6 * Math.sqrt(100) / 60, .4 + .3 * Math.sqrt(100) / 15] },
    { q: co(r`Schreib die Auswahl. ~Q~, ~p~, ~n~ sind Listen (ein Eintrag pro Zug). Gib die Nummer des Zugs mit dem größten Wert zurück. $N$ ist die Summe aller ~n~.`), code: { start: `function waehle(Q, p, n, c) {
  const N = n.reduce((a, b) => a + b, 0);

}`, loesung: `function waehle(Q, p, n, c) {
  const N = n.reduce((a, b) => a + b, 0);
  let bester = 0, max = -Infinity;
  for (let a = 0; a < Q.length; a++) {
    const wert = Q[a] + c * p[a] * Math.sqrt(N) / (1 + n[a]);
    if (wert > max) { max = wert; bester = a; }
  }
  return bester;
}`, tests: [['waehle([0.5, 0.4], [0.5, 0.5], [90, 10], 1)', 1], ['waehle([0.5, 0.4], [0.5, 0.5], [90, 10], 0)', 0], ['waehle([0, 0, 0], [0.2, 0.7, 0.1], [1, 1, 1], 1)', 1]] }, h: ['Größtes Element suchen wie in Einheit 31, nur mit der neuen Formel.', '`Q[a] + c * p[a] * Math.sqrt(N) / (1 + n[a])`'], l: 'Mit dieser Funktion entscheidet das Programm Zehntausende Male pro Zug, wohin es weiterdenkt.' },
    { q: r`Das Netz sagt $v = 0,2$, die Partie wird gewonnen ($z = 1$). Die Suche ergab $\pi = (0,5;\ 0,5)$, das Netz hatte $p = (0,25;\ 0,75)$. Wie groß ist $L$ ohne den Dämpfer?`, a: 1.477, tol: .003, h: [r`$(1 - 0,2)^2 = 0,64$`, r`$-0,5 \ln 0,25 - 0,5 \ln 0,75$`], l: r`$0,64 + 0,693 + 0,144 = 1,477$`, r: () => .64 - .5 * Math.log(.25) - .5 * Math.log(.75) },
    { k: 1, q: r`Ein Zug mit $p_a = 0,01$ wird nie besucht. Alle anderen haben den Gesamtwert $0,55$, und sein $Q$ wird mit $0$ angesetzt. Mit $c = 1,5$: Nach wie vielen Besuchen $N$ der anderen kommt er zum ersten Mal dran?`, a: 1344.4, tol: 1.5, h: [r`$1,5 \cdot 0,01 \cdot \sqrt N = 0,55$`], l: r`$\sqrt N = \frac{0,55}{0,015} \approx 36,7$, also $N \approx 1344$. Ein völlig falsches Bauchgefühl kostet Zeit, aber es verhindert die Entdeckung nicht. AlphaGos berühmter Zug 37 gegen Lee Sedol galt als einer, den ein Mensch nur mit Wahrscheinlichkeit 1 zu 10 000 spielen würde.`, r: () => (.55 / .015) ** 2 }
  ],
  q: ['[Silver u. a., Mastering the game of Go without human knowledge (Nature, 2017)](https://www.nature.com/articles/nature24270)', '[Zusammenfassung mit Verlustformel, The Morning Paper](https://blog.acolyer.org/2017/11/17/mastering-the-game-of-go-without-human-knowledge/)']
});

const KETTE0 = [[-3, -1], [-2, -.2], [-1, .6], [0, .9], [1, .6], [2, -.2], [2.6, -1.1], [1.7, -1.6]];
const abst = P => P.map(a => P.map(b => Math.hypot(a[0] - b[0], a[1] - b[1])));
einheit({
  t: 'AlphaFold: Formen des Lebens', kurz: 'AlphaFold', l: 'Aus einer Kette von Buchstaben wird die räumliche Form eines Proteins. Fünfzig Jahre lang galt das als kaum lösbar.',
  p: r`Ein Protein ist eine Kette, die sich faltet. Zieh an den Kugeln und beobachte die Tafel: Sie zeigt den **Abstand** jedes Paars, dunkel heißt nah.

Bring den Anfang und das Ende der Kette zusammen. Wie sieht man das in der Tafel? Sagt die Tafel alles über die Form?`,
  fig: {
    h: 430, x: [-4, 4], y: [-6.6, 2.2], rand: [6, 6, 6, 6], gleich: 1, s: { P: KETTE0.map(p => [...p]) }, zieh: KETTE0.map((_, i) => [s => s.P[i], (s, x, y) => { s.P[i] = [x, Math.max(-2, Math.min(2, y))]; }]), knopf: [['Zurücksetzen', s => { s.P = KETTE0.map(p => [...p]); }]],
    zeig: (g, s) => { g.weg(s.P, { c: 'apr', w: 5 }); s.P.forEach((p, i) => { g.pt(...p, { c: i === 0 || i === 7 ? 'acc' : 'apr2', r: 13 }); g.text(...p, i + 1, { a: 'middle', dy: 5, fs: 14, c: i === 0 || i === 7 ? 'w' : 'ink' }); }); const D = abst(s.P), x = g.X(-2.05), y = g.Y(-2.5), b = (g.X(2.05) - x) / 8; D.forEach((z, i) => z.forEach((d, j) => g.roh(`<rect x="${x + j * b}" y="${y + i * b * .93}" width="${b - 1.5}" height="${b * .93 - 1.5}" rx="3" fill="rgba(176,35,79,${Math.max(.05, 1 - d / 4).toFixed(2)})"/>`))); for (let i = 0; i < 8; i++) { g.roh(`<text x="${x - 7}" y="${y + i * b * .93 + b * .6}" text-anchor="end" style="font-size:12px;fill:var(--mut)">${i + 1}</text>`); } },
    aus: s => `Abstand zwischen 1 und 8: <big>${zahl(abst(s.P)[0][7], 2)}</big>`,
    ziel: ['Ziel: Kugel 1 und 8 näher als 1 zusammenbringen', s => abst(s.P)[0][7] < 1, 'Geschafft. In der Tafel sind jetzt die Ecken oben rechts und unten links dunkel.']
  },
  f: r`Ein Protein ist eine Folge aus 20 Sorten von Aminosäuren, also ein Text aus 20 Buchstaben. Seine Funktion hängt an der räumlichen Form.

AlphaFold 2 (2020) rechnet im Kern mit zwei Darstellungen:

- **Verwandte Folgen** (ein Token pro Aminosäure und verwandtem Protein). Verändern sich zwei Stellen bei vielen Lebewesen immer **gemeinsam**, berühren sie sich vermutlich.
- **Paare** $z_{ij}$: ein Vektor für jedes Paar von Stellen, ähnlich wie die Tafel oben.

48 Blöcke tauschen zwischen beiden Information aus, mit einer Form von Attention. Eine Besonderheit sind die **Dreiecke**: Das Paar $(i, j)$ wird mit Hilfe jeder dritten Stelle $k$ korrigiert, denn für echte Abstände gilt immer

$$d_{ij} \le d_{ik} + d_{kj}$$

Am Ende baut ein weiterer Teil daraus Orte im Raum. Dann beginnt der Durchlauf mit dem eigenen Ergebnis noch einmal von vorn.

### Wie gut ist das?

Im Wettbewerb CASP14 lag der mittlere Fehler (Median) des Rückgrats bei 0,96 Ångström, beim nächstbesten Verfahren bei 2,8. Ein Kohlenstoffatom ist etwa 1,4 Ångström breit. 2024 ging der halbe Chemie-Nobelpreis dafür an Demis Hassabis und John Jumper.`,
  her: [
    [r`Warum arbeitet man mit Abständen statt gleich mit Koordinaten?`, r`Dreht oder verschiebt man das ganze Protein, ändern sich alle Koordinaten, aber **kein** Abstand. Das Netz muss dieselbe Form dann nicht in jeder Lage neu lernen. Es ist derselbe Gedanke wie bei der Faltung (Verschiebung) und bei RoPE (nur der Abstand der Positionen zählt).`],
    [r`Legen die Abstände die Form eindeutig fest?`, r`Fast. Drehen, Verschieben und **Spiegeln** lassen alle Abstände gleich. Deine linke und deine rechte Hand haben dieselbe Abstandstafel. Bei Proteinen ist das wichtig, denn in der Natur kommt praktisch nur eine der beiden Spiegelformen der Aminosäuren vor. AlphaFold muss die Händigkeit deshalb eigens lernen.`],
    [r`Gegeben sind Wunschabstände $D_{ij}$. Finde Orte $\vec x_i$ mit Gradientenabstieg auf $L = \sum_{i<j} (d_{ij} - D_{ij})^2$. Wie lautet der Gradient nach $\vec x_i$?`, r`Der Abstand $d_{ij} = |\vec x_i - \vec x_j|$ hat nach $\vec x_i$ den Gradienten $\frac{\vec x_i - \vec x_j}{d_{ij}}$, das ist der Einheitsvektor von $j$ nach $i$. Also

$$\nabla_{\vec x_i} L = \sum_{j \ne i} 2\,(d_{ij} - D_{ij}) \cdot \frac{\vec x_i - \vec x_j}{d_{ij}}$$

Wie Federn: zu weit auseinander zieht, zu nah drückt. So arbeiteten frühe Verfahren. AlphaFold 2 lernt diesen Schritt gleich mit.`]
  ],
  merk: [['Dreiecksungleichung', r`d_{ij} \le d_{ik} + d_{kj}`, 'Der Umweg ist nie kürzer.'], ['Abstand ableiten', r`\nabla_{\vec x_i} d_{ij} = \frac{\vec x_i - \vec x_j}{d_{ij}}`, 'Einheitsvektor, weg vom anderen Punkt.']],
  a: [
    { q: r`Das Netz schätzt $d_{12} = 3$, $d_{23} = 4$ und $d_{13} = 9$. Um wie viel muss $d_{13}$ mindestens sinken, damit es echte Punkte geben kann?`, a: 2, h: [r`$d_{13} \le d_{12} + d_{23}$`], l: r`Höchstens $7$ ist möglich, also um mindestens 2. Genau solche Widersprüche räumen die Dreiecks-Schritte aus.`, r: () => 9 - (3 + 4) },
    { g: R => { const [a, b, c] = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]][ganz(R, 0, 3)], u = nz(R, -5, 5), v = nz(R, -5, 5); return { q: r`Zwei Atome sitzen bei $(${u};\ ${v})$ und $(${u + a};\ ${v + b})$. Wie weit sind sie voneinander entfernt?`, a: c, l: r`$\sqrt{${a}^2 + ${b}^2} = ${c}$` }; }, q: '', h: ['Differenzvektor bilden, dann Pythagoras (Einheit 5b).'] },
    { q: r`Ein Protein hat 400 Aminosäuren. Wie viele **verschiedene** Paare $(i, j)$ mit $i < j$ gibt es? Und wie viele Dreiecke $(i, j, k)$ mit $i < j < k$, in Millionen?`, a: [79800, 10.5868], tol: .05, h: [r`$\frac{n(n-1)}{2}$`, r`$\frac{n(n-1)(n-2)}{6}$`], l: r`$\frac{400 \cdot 399}{2} = 79\,800$ und $\frac{400 \cdot 399 \cdot 398}{6} \approx 10,6$ Millionen. Der Aufwand wächst mit $n^3$. Darum sind sehr lange Proteine teuer.`, r: () => [400 * 399 / 2, 400 * 399 * 398 / 6e6] },
    { k: 1, q: co(r`Bau die Federn. ~X~ ist eine Liste von Punkten ~[x, y]~, ~D~ die Tafel der Wunschabstände. Mach **einen** Gradientenschritt für alle Punkte gleichzeitig und gib die neuen Punkte zurück.`), code: { start: `function schritt(X, D, eta) {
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
  q: ['[Jumper u. a., Highly accurate protein structure prediction with AlphaFold (Nature, 2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8371605/)', '[Nobelpreis für Chemie 2024](https://www.nobelprize.org/prizes/chemistry/2024/press-release/)']
});

const welle = (s, t) => s.a * Math.sin(2 * Math.PI * s.f * t) + s.b * Math.sin(2 * Math.PI * s.g * t);
einheit({
  t: 'Sprache hören: Whisper', kurz: 'Whisper', l: 'Schall ist eine Kurve. Fourier zerlegt sie in Töne, und ab da ist es wieder ein Bild und ein Transformer.',
  p: r`Oben siehst du, was ein Mikrofon aufnimmt: zwei Töne übereinander. Der Kurve sieht man kaum an, welche es sind. Unten steht, wie stark jede Frequenz enthalten ist.

Verändere die Töne. Kannst du die untere Grafik vorhersagen?`,
  fig: {
    h: 380, s: { f: 3, a: 1, g: 11, b: .5 }, ctl: [['f', 'Ton 1: Schwingungen', 1, 20, 1], ['a', 'Ton 1: Lautstärke', 0, 1, .05], ['g', 'Ton 2: Schwingungen', 1, 20, 1], ['b', 'Ton 2: Lautstärke', 0, 1, .05]],
    zeig: (g, s) => { const W = g.W - 20; g.text(0, 16, 'Aufnahme', { c: 'mut', fs: 14 }); g.linie(0, 105, g.W, 105, { c: 'line', w: 1 }); g.weg(Array.from({ length: 401 }, (_, i) => [10 + W * i / 400, 105 - 38 * welle(s, i / 400)]), { c: 'acc' }); g.text(0, 214, 'Enthaltene Töne', { c: 'mut', fs: 14 }); for (let k = 1; k <= 20; k++) { let S = 0; for (let i = 0; i < 400; i++) S += welle(s, i / 400) * Math.sin(2 * Math.PI * k * i / 400) / 200; const x = 10 + W * (k - .5) / 20, h = Math.max(1.5, Math.abs(S) * 60); g.kasten(x - W / 55, 350 - h, W / 27, h, { f: Math.abs(S) > .02 ? 'acc' : 'line' }); if (g.W > 500 || k % 2) g.text(x, 370, k, { a: 'middle', c: 'mut', fs: 13 }); } },
    ziel: ['Ziel: nur **einen** Balken mit der Höhe 1,5 erzeugen', s => (s.f === s.g && Math.abs(s.a + s.b - 1.5) < .01), 'Genau: Zwei gleiche Töne addieren sich zu einem lauteren.']
  },
  f: r`### Von der Kurve zum Bild

Ein Ton mit der Frequenz $f$ ist $\sin(2\pi f t)$. Jede Aufnahme lässt sich als Summe solcher Töne schreiben (**Fourier-Zerlegung**), wenn man auch zeitlich verschobene Wellen, also Kosinus, zulässt. Hier genügt der Sinus-Teil. Wie viel vom Ton $k$ steckt darin?

$$b_k = 2 \int_0^1 x(t)\, \sin(2\pi k t)\, dt$$

Das ist ein Skalarprodukt: Aufnahme und Testton werden Stelle für Stelle multipliziert und addiert.

Sprache ändert sich ständig. Darum schneidet man sie in kurze Fenster und zerlegt jedes einzeln. Nebeneinandergelegt entsteht ein Bild, das **Spektrogramm**: nach rechts die Zeit, nach oben die Tonhöhe.

### Whisper (OpenAI, 2022)

- 30 Sekunden Ton, Fenster von 25 Millisekunden, alle 10 Millisekunden eins
- 80 Tonhöhen-Stufen pro Fenster, abgestuft wie das menschliche Gehör
- ein Encoder (Transformer ohne Maske) hört alles auf einmal
- ein Decoder (Transformer mit Maske) schreibt den Text, Token für Token, und schaut mit Attention auf das Gehörte
- Training: Kreuzentropie auf 680 000 Stunden Ton mit Text

Hat er das Bild erst einmal, ist der Rest derselbe Transformer wie in Kapitel 5.`,
  her: [
    [r`Warum zeigt $b_k$ nur den passenden Ton an? Berechne die Fläche $\int_0^1 \sin(2\pi m t) \sin(2\pi k t)\, dt$ für $m \ne k$. Hilfe: $\sin\alpha \sin\beta = \frac12[\cos(\alpha - \beta) - \cos(\alpha + \beta)]$.`, r`$$\frac12 \int_0^1 \cos(2\pi(m-k)t) - \cos(2\pi(m+k)t)\; dt = 0$$

Beide Kosinuswellen machen in der Zeit von 0 bis 1 eine ganze Zahl von Schwingungen, und deren Fläche ist 0. Verschiedene Töne stehen also **senkrecht** aufeinander, wie Vektoren mit Skalarprodukt 0.`],
    [r`Und für $m = k$?`, r`$$\int_0^1 \sin^2(2\pi k t)\, dt = \frac12 \int_0^1 1 - \cos(4\pi k t)\, dt = \frac12$$

Deshalb steht vorn die 2. Für $x(t) = A \sin(2\pi k t)$ kommt genau $b_k = A$ heraus, die Lautstärke des Tons.`],
    [r`Warum darf der Encoder ohne Maske arbeiten, der Decoder aber nicht?`, r`Die Aufnahme liegt beim Zuhören fertig vor, der Encoder verrät mit einem Blick nach hinten nichts. Der Decoder schreibt den Text erst. Beim Training steht der richtige Text schon da, und ohne Maske könnte er einfach abschreiben (Einheit 24).`]
  ],
  merk: [['Fourier', r`b_k = 2\int_0^1 x(t) \sin(2\pi k t)\, dt`, 'Skalarprodukt mit einem Testton.'], ['Töne stehen senkrecht', r`\int_0^1 \sin(2\pi m t)\sin(2\pi k t)\, dt = 0`, 'Für m ungleich k. Darum lassen sie sich trennen.']],
  a: [
    { q: r`Whisper nimmt alle 10 Millisekunden ein Fenster und hört 30 Sekunden. Eine Faltung mit Schrittweite 2 halbiert danach die Zahl. Wie viele Tokens bekommt der Encoder?`, a: 1500, h: [r`$30\,000 : 10$`, 'Dann halbieren.'], l: r`$3000 : 2 = 1500$`, r: () => 30000 / 10 / 2 },
    { g: R => { const m = ganz(R, 1, 4), a = ganz(R, 2, 9), b = ganz(R, 1, 9), k = ganz(R, 1, 2) === 1 ? m : m + 3; return { q: r`$x(t) = ${a} \sin(2\pi \cdot ${m}\, t) + ${b} \sin(2\pi \cdot ${m + 3}\, t)$. Wie groß ist $b_{${k}}$?`, a: k === m ? a : b, l: r`Nur der Ton mit ${k} Schwingungen trägt bei: $b_{${k}} = ${k === m ? a : b}$.` }; }, q: '', h: ['Die Töne stehen senkrecht aufeinander, also stört der andere nicht.'] },
    { q: r`Das menschliche Gehör stuft Tonhöhen ungefähr logarithmisch ab. Die Mel-Skala rechnet $m = 2595 \cdot \log_{10}\left(1 + \frac{f}{700}\right)$. Wie viel Mel sind $f = 6300$ Hertz?`, a: 2595, tol: 1, h: [r`$1 + \frac{6300}{700} = 10$`], l: r`$\log_{10} 10 = 1$, also 2595 Mel. Zum Vergleich: 1000 Hertz sind rund 1000 Mel. Hohe Töne werden zusammengestaucht.`, r: () => 2595 * Math.log10(1 + 6300 / 700) },
    { k: 1, q: co(r`Schreib das Ohr. ~x~ ist eine Liste mit Messwerten aus einer Sekunde, gleichmäßig verteilt. Gib $b_k$ zurück. Aus dem Integral wird eine Summe über alle Messwerte, geteilt durch deren Anzahl.`), code: { start: `function ton(x, k) {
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
  ],
  q: ['[Radford u. a., Robust Speech Recognition via Large-Scale Weak Supervision (Whisper, 2022)](https://arxiv.org/abs/2212.04356)']
});
