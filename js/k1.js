kapitel(1, 'Lernen heißt: Fehler verkleinern');
const sig = z => 1 / (1 + Math.exp(-z));
const ganz = (R, a, b) => a + Math.floor(R() * (b - a + 1));
const nz = (R, a, b) => { let v; do v = ganz(R, a, b); while (!v); return v; };
const FOTO = [[-2.8, 0], [-2.3, 0], [-1.9, 0], [-1.4, 0], [-1, 0], [-.6, 0], [-.1, 1], [.2, 0], [.5, 1], [.9, 1], [1.3, 1], [1.7, 1], [2.2, 1], [2.7, 1]];
const fotoFehler = (w, b) => FOTO.reduce((s, [x, y]) => s + (sig(w * x + b) - y) ** 2, 0) / FOTO.length;
const fotoSchritt = s => { let gw = 0, gb = 0; for (const [x, y] of FOTO) { const p = sig(s.w * x + s.b), g = 2 * (p - y) * p * (1 - p) / FOTO.length; gw += g * x; gb += g; } s.w -= 2 * gw; s.b -= 2 * gb; s.n++; };

einheit({
  t: 'Dein erstes Neuron', l: 'Papier oder Tisch? Du stellst ein künstliches Neuron von Hand ein. Danach lernt es von selbst.',
  p: r`Jeder Punkt ist ein Bildpunkt aus dem Foto eines Blatts auf einem Tisch. Rechts sind helle, links dunkle. Oben liegen die, die wirklich **Papier** sind, unten die vom **Tisch**.

Die Kurve ist die Meinung des Neurons: Wie sicher ist es, dass ein Punkt mit dieser Helligkeit Papier ist? Die gestrichelten Linien zeigen, wie weit es danebenliegt.

Zieh an den Reglern und drück den Fehler unter 0,07. Lass danach das Neuron selbst lernen und schau, ob es dich schlägt.`,
  fig: {
    h: 340, x: [-3.2, 3.2], y: [-.05, 1.05], s: { w: .2, b: 1.5, n: 0 }, rand: [16, 34, 16, 40],
    ctl: [['w', 'Steilheit w', -4, 6, .05], ['b', 'Verschiebung b', -4, 4, .05]], nach: s => { s.n = 0; },
    lauf: ['Selbst lernen lassen', s => { fotoSchritt(s); fotoSchritt(s); return s.n < 400; }], knopf: [['Ein Schritt', fotoSchritt], ['Zurücksetzen', s => { s.w = .2; s.b = 1.5; s.n = 0; }]],
    zeig: (g, s) => {
      g.linie(-3.2, 0, 3.2, 0, { c: 'line' }); g.linie(-3.2, 1, 3.2, 1, { c: 'line' });
      g.text(-3.2, 1, 'Papier', { dy: -16 }); g.text(3.2, 0, 'Tisch', { a: 'end', dy: -14 }); g.text(-3.2, 0, 'dunkel', { dy: 32, c: 'mut' }); g.text(3.2, 0, 'hell', { a: 'end', dy: 32, c: 'mut' });
      for (const [x, y] of FOTO) g.linie(x, y, x, sig(s.w * x + s.b), { c: 'mut', w: 1, d: '3 4' });
      g.kurve(x => sig(s.w * x + s.b)); for (const [x, y] of FOTO) g.pt(x, y, { c: y ? 'ink' : 'apr2', r: g.mini ? 5 : 8 });
    },
    aus: s => `Fehler <big>${zahl(fotoFehler(s.w, s.b), 3)}</big>${s.n ? ` nach ${s.n} Lernschritten` : ''}`,
    ziel: ['Ziel: Fehler unter 0,07', s => fotoFehler(s.w, s.b) < .07, 'Geschafft. Genau so hat auch das Neuron gelernt: in kleinen Schritten, die den Fehler senken.']
  },
  f: r`Ein Neuron rechnet in zwei Schritten. Zuerst eine Gerade, wie du sie kennst:

$$z = w \cdot x + b$$

- $x$ ist die Eingabe, hier die Helligkeit.
- $w$ heißt **Gewicht**: Wie stark zählt die Eingabe?
- $b$ heißt **Verschiebung** (englisch Bias): Wo liegt die Grenze?

Dann presst die **S-Kurve** $\sigma$ (Sigma) das Ergebnis zwischen 0 und 1, damit man es als Sicherheit lesen kann:

$$p = \sigma(z) = \frac{1}{1 + e^{-z}}$$

| $z$ | −4 | −2 | 0 | 2 | 4 |
| $\sigma(z)$ | 0,02 | 0,12 | 0,5 | 0,88 | 0,98 |

Mehr musst du über $\sigma$ noch nicht wissen: Große negative Zahlen werden fast 0, große positive fast 1, und bei $z = 0$ steht es genau auf der Kippe. Was es mit dem $e$ auf sich hat, kommt in Einheit 15.

Ein modernes Sprachmodell besteht aus Milliarden solcher Zahlen $w$ und $b$. „Lernen“ heißt immer dasselbe: diese Zahlen so verschieben, dass der Fehler sinkt.`,
  z: [['x', 'die Eingabe'], ['w', 'das Gewicht: wie stark die Eingabe zählt'], ['b', 'die Verschiebung: wo die Grenze liegt'], ['z', 'das Zwischenergebnis der Geraden'], [r`\sigma`, 'Sigma, die S-Kurve'], ['p', 'die Antwort des Neurons zwischen 0 und 1']],
  b: r`Ein Neuron schätzt, ob du eine Klausur bestehst. Die Eingabe $x$ sind deine Lernstunden, dazu $w = 2$ und $b = -6$. Du lernst 4 Stunden.

1. Gerade: $z = 2 \cdot 4 + (-6) = 2$
2. S-Kurve, aus der Tabelle: $\sigma(2) = 0{,}88$

Das Neuron ist sich zu 88 % sicher, dass du bestehst. Bei 3 Stunden wäre $z = 0$, also genau 50 %. Ohne Lernen startet es bei $-6$, jede Stunde schiebt $z$ um 2 nach oben.`,
  her: [
    [r`Bei welcher Helligkeit $x$ ist das Neuron unentschieden, also $p = 0{,}5$?`, r`Unentschieden heißt $\sigma(z) = 0{,}5$, und das passiert genau bei $z = 0$. Also:

$$w x + b = 0 \quad\Rightarrow\quad x = -\frac{b}{w}$$

Das ist der **Kipppunkt**. Links davon sagt das Neuron „Tisch“, rechts „Papier“ (wenn $w$ positiv ist).`],
    [r`Was macht $w$ mit der Kurve, wenn der Kipppunkt gleich bleibt?`, r`Schreib $z$ um, indem du $w$ ausklammerst:

$$z = w\left(x + \tfrac{b}{w}\right) = w\,(x - x_{\text{Kipp}})$$

Die Klammer misst den Abstand zum Kipppunkt. $w$ verstärkt diesen Abstand. Bei großem $w$ reicht ein kleiner Schritt nach rechts, und das Neuron ist sich schon sicher: Die Kurve wird steil.`],
    [r`Woher weiß das Neuron beim Selbstlernen, in welche Richtung es $w$ drehen soll?`, r`Aus der **Ableitung**. Der Fehler $E$ hängt von $w$ ab. Ist $E'(w)$ positiv, steigt der Fehler, wenn $w$ wächst, also muss $w$ kleiner werden. Ist $E'(w)$ negativ, ist es umgekehrt.

Das ist schon die ganze Idee hinter dem Training jeder modernen KI. In den nächsten Einheiten baust du sie Stück für Stück zusammen.`]
  ],
  merk: [['Neuron', r`p = \sigma(w x + b)`, 'Gewichten, verschieben, zwischen 0 und 1 pressen.'], ['Kipppunkt', r`x = -\frac{b}{w}`, 'Dort ist das Neuron unentschieden.']],
  a: [
    { id: 'a', e: 1, q: r`Das Klausur-Neuron mit $w = 2$ und $b = -6$: Du lernst $x = 5$ Stunden. Wie groß ist $z$?`, a: 4, h: [r`$z = w \cdot x + b$`, r`$2 \cdot 5 - 6$`], l: r`$z = 2 \cdot 5 - 6 = 4$. Laut Tabelle ist $\sigma(4) = 0,98$, das sieht gut aus.`, r: () => 2 * 5 - 6 },
    { id: 'b', e: 1, q: r`Ein Neuron kommt auf $z = -4$. Was sagt es?`, o: ['Fast sicher nein, p ist nahe 0.', 'Unentschieden, p ist 0,5.', 'Fast sicher ja, p ist nahe 1.'], a: 0, h: [r`Schau in die Tabelle bei der Formel.`], l: r`$\sigma(-4) = 0,02$. Stark negative Zahlen werden fast 0.` },
    { g: R => { const w = nz(R, -4, 5), x = nz(R, -3, 4), b = nz(R, -6, 6); return { q: r`Ein Neuron hat $w = ${w}$ und $b = ${b}$. Wie groß ist $z$ für die Eingabe $x = ${x}$?`, a: w * x + b, l: r`$$z = ${w} \cdot (${x}) + (${b}) = ${w * x + b}$$` }; }, q: '', h: [r`Setz in $z = w \cdot x + b$ ein.`, 'Erst das Produkt, dann die Verschiebung dazu.'] },
    { g: R => { const w = nz(R, 1, 5), k = nz(R, -4, 4), b = -w * k; return { q: r`Ein Neuron hat $w = ${w}$ und $b = ${b}$. Bei welchem $x$ ist es genau unentschieden?`, a: k, l: r`$$x = -\frac{b}{w} = -\frac{${b}}{${w}} = ${k}$$` }; }, q: '', h: [r`Unentschieden heißt $z = 0$.`, r`Löse $w x + b = 0$ nach $x$ auf.`] },
    { q: r`Du verdoppelst $w$ **und** $b$. Was passiert mit der Kurve?`, o: ['Sie rückt nach rechts.', 'Der Kipppunkt bleibt, sie wird steiler.', 'Gar nichts.', 'Sie wird flacher.'], a: 1, h: [r`Rechne den Kipppunkt $-\frac{b}{w}$ vorher und nachher aus.`], l: r`$-\frac{2b}{2w} = -\frac{b}{w}$: Der Kipppunkt bleibt. Aber $z$ ist überall doppelt so groß, also ist sich das Neuron überall sicherer. Die Kurve wird steiler.` },
    { k: 1, q: r`Bau selbst ein Neuron: Es soll bei $x = 2$ unentschieden sein und bei $x = 3$ den Wert $z = 4$ liefern (also etwa 98 % sicher sein). Gib $w$ und $b$ an.`, a: [4, -8], h: [r`Du hast zwei Bedingungen: $2w + b = 0$ und $3w + b = 4$.`, 'Zieh die erste Gleichung von der zweiten ab.', r`Übrig bleibt $w = 4$. Setz das in die erste Gleichung ein.`], l: r`$3w + b - (2w + b) = 4 - 0$, also $w = 4$. Dann $2 \cdot 4 + b = 0$, also $b = -8$.`, r: () => { const w = (4 - 0) / (3 - 2); return [w, -2 * w]; } }
  ]
});

const PKT = [[1, 1.6], [2, 2.2], [3, 4.1], [4, 4.3], [5, 6.4]];
einheit({
  t: 'Fehler messen', l: 'Bevor etwas lernen kann, braucht es eine einzige Zahl, die sagt, wie falsch es liegt.',
  p: r`Eine Gerade $\hat y = w \cdot x$ soll die Punkte möglichst gut treffen. Zwischen Punkt und Gerade hängt je ein Quadrat: Seine Seite ist der Abstand, seine Fläche der **quadrierte** Fehler.

Dreh am Regler, bis alle Quadrate zusammen möglichst wenig Fläche haben. Achte darauf, welche Quadrate am stärksten wachsen, wenn du dich vom besten Wert entfernst.`,
  fig: {
    h: 360, x: [0, 9], y: [0, 7.4], s: { w: .5 }, ctl: [['w', 'Steigung w', 0, 2, .01]],
    zeig: (g, s) => { g.achsen('x', 'y'); PKT.forEach(([x, y]) => { const d = g.Y(s.w * x) - g.Y(y), a = Math.abs(d); g.roh(`<rect x="${g.X(x)}" y="${Math.min(g.Y(y), g.Y(s.w * x))}" width="${a}" height="${a}" fill="var(--t1)" stroke="var(--apr)"/>`); }); g.kurve(x => s.w * x, { von: [0, 6] }); PKT.forEach(([x, y]) => g.pt(x, y)); },
    aus: s => `Mittlerer quadratischer Fehler <big>${zahl(PKT.reduce((a, [x, y]) => a + (s.w * x - y) ** 2, 0) / 5, 3)}</big>`,
    ziel: ['Ziel: Fehler unter 0,17', s => PKT.reduce((a, [x, y]) => a + (s.w * x - y) ** 2, 0) / 5 < .17, 'Geschafft. Ganz auf null geht es nicht, weil die Punkte nicht auf einer Geraden liegen.']
  },
  f: r`Für jeden Datenpunkt vergleichst du die Vorhersage $\hat y_i$ („y Dach“) mit der Wahrheit $y_i$. Dann quadrierst du und bildest den Mittelwert:

$$E = \frac{1}{n} \sum_{i=1}^{n} (\hat y_i - y_i)^2$$

Das große $\sum$ (Sigma) ist nur eine Kurzschreibweise: Setz $i = 1$, dann $i = 2$ und so weiter bis $n$ ein und addiere alles.

$E$ heißt **mittlerer quadratischer Fehler**. Allgemein nennt man so eine Zahl **Verlust** (englisch Loss). Jede KI hat eine Verlustfunktion, und Training heißt: diesen einen Wert kleiner machen. Sprachmodelle benutzen eine andere als diese hier, die lernst du in Einheit 18 kennen.`,
  z: [[r`y_i`, 'der wahre Wert beim Punkt Nummer i'], [r`\hat y_i`, 'gesprochen „y Dach“: was die Gerade dort vorhersagt'], ['n', 'wie viele Punkte es gibt'], [r`\sum`, 'alles addieren'], ['E', 'der Fehler, eine einzige Zahl']],
  b: r`Wahre Werte 3 und 5, Vorhersagen 4 und 3.

1. Abstände: $4 - 3 = 1$ und $3 - 5 = -2$
2. Quadrieren: $1$ und $4$
3. Addieren und durch 2 teilen: $\frac{1 + 4}{2} = 2{,}5$`,
  her: [
    [r`Warum nicht einfach alle Fehler $\hat y_i - y_i$ addieren?`, r`Weil sich Plus und Minus aufheben. Einmal 10 zu hoch und einmal 10 zu tief ergäbe zusammen 0, also „perfekt“. Durch das Quadrat wird jeder Fehler positiv.`],
    [r`Der Betrag $|\hat y_i - y_i|$ wäre auch positiv. Was spricht für das Quadrat?`, r`Zwei Dinge:

- Der Betrag hat bei 0 einen Knick und dort keine Ableitung. Das Quadrat ist überall glatt, und wir wollen gleich ableiten.
- Das Quadrat bestraft große Fehler überproportional: Doppelt so weit daneben kostet viermal so viel.`],
    [r`Nimm $\hat y = w x$. Was für eine Funktion ist $E(w)$, wenn man die Daten festhält?`, r`$$E(w) = \frac1n \sum (w x_i - y_i)^2 = \frac1n \sum \left(x_i^2 w^2 - 2 x_i y_i w + y_i^2\right)$$

Die $x_i$ und $y_i$ sind feste Zahlen. Es bleibt etwas mit $w^2$, etwas mit $w$ und eine Konstante: eine nach oben offene **Parabel**. Sie hat genau einen tiefsten Punkt.`],
    [r`Wo liegt der tiefste Punkt? Leite ab (Kettenregel) und setz null.`, r`$$E'(w) = \frac{2}{n} \sum x_i\,(w x_i - y_i)$$

Null setzen und nach $w$ auflösen:

$$w \sum x_i^2 = \sum x_i y_i \quad\Rightarrow\quad w = \frac{\sum x_i y_i}{\sum x_i^2}$$

Für eine Gerade kann man das beste $w$ also direkt ausrechnen. Für ein Netz mit Millionen Gewichten gibt es so eine Formel nicht. Darum brauchen wir in der nächsten Einheit einen anderen Weg nach unten.`]
  ],
  merk: [['Mittlerer quadratischer Fehler', r`E = \frac{1}{n} \sum_i (\hat y_i - y_i)^2`, 'Der einfachste Verlust.'], ['Beste Ursprungsgerade', r`w = \frac{\sum x_i y_i}{\sum x_i^2}`, 'Dort ist die Ableitung des Fehlers null.']],
  a: [
    { id: 'a', e: 1, q: r`Die Vorhersage ist 7, wahr ist 4. Wie groß ist der quadrierte Fehler für diesen einen Punkt?`, a: 9, h: ['Erst der Abstand, dann quadrieren.'], l: r`$(7 - 4)^2 = 3^2 = 9$`, r: () => (7 - 4) ** 2 },
    { g: R => { const y = [ganz(R, 1, 6), ganz(R, 1, 6), ganz(R, 1, 6)], d = [nz(R, -3, 3), nz(R, -3, 3), nz(R, -3, 3)], v = y.map((a, i) => a + d[i]), S = d.reduce((a, b) => a + b * b, 0); return { q: r`Wahre Werte: $${y.join(';\\ ')}$. Vorhersagen: $${v.join(';\\ ')}$. Wie groß ist der mittlere quadratische Fehler?`, a: S / 3, l: r`Abstände: $${d.join(';\\ ')}$. Quadriert: $${d.map(x => x * x).join(' + ')} = ${S}$. Geteilt durch 3 ergibt $${zahl(S / 3)}$.` }; }, q: '', h: ['Bilde zuerst für jedes Paar den Abstand.', 'Quadriere jeden Abstand, addiere, teile durch die Anzahl.'] },
    { q: r`Ein einziger Messwert ist völlig falsch notiert und liegt weit weg von allen anderen. Was macht der quadratische Fehler?`, o: ['Er ignoriert ihn, weil es nur einer ist.', 'Er behandelt ihn wie jeden anderen.', 'Er zieht die Gerade stark zu diesem Punkt hin.'], a: 2, h: ['Was passiert mit einem Abstand von 10, wenn du ihn quadrierst?'], l: 'Abstand 10 kostet 100, Abstand 1 kostet 1. Der Ausreißer dominiert die Summe, und die Gerade biegt sich zu ihm hin. Das ist eine echte Schwäche dieses Verlusts.' },
    { q: r`Zwei Punkte: $(1;\,2)$ und $(2;\,3)$. Welches $w$ macht $\hat y = w x$ am besten?`, a: 1.6, h: [r`Benutze $w = \frac{\sum x_i y_i}{\sum x_i^2}$.`, r`Oben steht $1 \cdot 2 + 2 \cdot 3$, unten $1^2 + 2^2$.`], l: r`$$w = \frac{2 + 6}{1 + 4} = \frac{8}{5} = 1,6$$`, r: () => (1 * 2 + 2 * 3) / 5 },
    { k: 1, q: r`Jetzt ganz ohne Steigung: Die Vorhersage ist für alle Punkte dieselbe Zahl, $\hat y = c$. Leite her, welches $c$ den quadratischen Fehler für die Werte $2;\ 3;\ 7;\ 8$ am kleinsten macht. Welche bekannte Größe ist das?`, a: 5, h: [r`$E(c) = \frac14\left[(c-2)^2 + (c-3)^2 + (c-7)^2 + (c-8)^2\right]$. Leite nach $c$ ab.`, r`$E'(c) = \frac24\left[(c-2)+(c-3)+(c-7)+(c-8)\right]$`, r`Null setzen: $4c = 20$.`], l: r`$E'(c) = \frac24 (4c - 20) = 0$ ergibt $c = 5$. Das ist der **Mittelwert**. Der Mittelwert ist also genau die Zahl, die den quadratischen Fehler minimiert.`, r: () => (2 + 3 + 7 + 8) / 4 }
  ]
});

const berg = w => .5 * (w - 2) ** 2 + .6;
const tangente = (g, f, m, x, o = {}) => g.kurve(t => f(x) + m * (t - x), { von: [x - 1.5, x + 1.5], c: 'apr', w: 3, ...o });
einheit({
  v: 2, t: 'Die Steigung lesen', l: 'Woher weiß eine KI, ob ein Regler hoch oder runter muss? Aus der Ableitung.',
  p: r`Die Kurve zeigt, wie groß der Fehler $E$ für jede Stellung des Reglers $w$ ist. Am tiefsten Punkt der Kurve, dem **Minimum**, ist der Fehler am kleinsten.

Schieb den Punkt und achte auf die kleine Tangente. Steigt sie, ist die Ableitung positiv. Fällt sie, ist sie negativ. Finde die Stelle, an der sie ganz flach liegt.`,
  fig: {
    h: 340, x: [-4, 8], y: [0, 14], s: { w: -2 }, ctl: [['w', 'Regler w', -3, 7, .1]],
    zeig: (g, s) => { g.achsen('w', 'E'); g.kurve(berg, { c: 'ink', w: 2.5 }); tangente(g, berg, s.w - 2, s.w); g.pt(s.w, berg(s.w), { r: 10, s: 'no' }); },
    aus: s => { const m = Math.round((s.w - 2) * 10) / 10; return `Ableitung <big>${zahl(m)}</big> ${m > 0 ? 'positiv, also muss w kleiner werden' : m < 0 ? 'negativ, also muss w größer werden' : 'null, der Fehler ist am kleinsten'}`; },
    ziel: ['Ziel: Finde die Stelle mit Ableitung 0.', s => Math.abs(s.w - 2) < .05, 'Gefunden. Hier ist die Steigung null und der Fehler am kleinsten.']
  },
  z: [['E', 'der Fehler, wie in Einheit 2'], ['w', 'das Gewicht, also der Regler'], ["E'(w)", 'die Ableitung: wie steil der Fehler an der Stelle w ist']],
  f: r`Das ist die Ableitung, die du aus der Schule kennst. Neu ist nur, wofür wir sie benutzen: Sie verrät, in welche Richtung der Fehler kleiner wird.

| Ableitung $E'(w)$ | Was heißt das? | Was tun? |
| positiv | Wird $w$ größer, wächst der Fehler. | $w$ kleiner machen |
| negativ | Wird $w$ größer, sinkt der Fehler. | $w$ größer machen |
| null | Der Fehler ist am kleinsten. | fertig |

Merksatz: **Immer gegen das Vorzeichen der Ableitung.**`,
  b: r`Der Fehler ist $E(w) = (w - 3)^2$. Der Regler steht auf $w = 5$.

1. Ableiten (Kettenregel): $E'(w) = 2\,(w - 3)$
2. Einsetzen: $E'(5) = 2 \cdot (5 - 3) = 4$
3. Lesen: 4 ist positiv, also muss $w$ kleiner werden. Stimmt, bei 3 ist der Fehler am kleinsten.`,
  her: [
    [r`Warum ist die Ableitung von $(w-3)^2$ gleich $2(w-3)$?`, r`Das ist die Kettenregel. Außen steht „etwas hoch 2“, das wird zu „2 mal etwas“. Innen steht $w - 3$, das abgeleitet ist 1:

$$E'(w) = 2\,(w-3) \cdot 1$$`],
    [r`Prüf die andere Seite: Was sagt die Ableitung bei $w = 1$?`, r`$E'(1) = 2 \cdot (1 - 3) = -4$. Negativ, also muss $w$ größer werden. Auch das führt zur 3.

Die Regel klappt also von beiden Seiten.`]
  ],
  merk: [['Steigung lesen', r`E'(w) > 0 \;\Rightarrow\; w \text{ kleiner}`, 'Bei negativer Ableitung umgekehrt.']],
  a: [
    { id: 'a', e: 1, q: r`An deiner Stelle ist die Ableitung $E'(w) = 6$. Was machst du mit $w$?`, o: ['Größer machen', 'Kleiner machen', 'Nichts'], a: 1, h: ['Ist 6 positiv oder negativ?'], l: 'Positiv heißt: Mit größerem w wächst der Fehler. Also muss w kleiner werden.' },
    { id: 'b', e: 1, g: R => { const m = ganz(R, 1, 6), w = m + nz(R, -4, 5); return { q: r`Die Ableitung ist $E'(w) = 2\,(w - ${m})$. Wie groß ist sie bei $w = ${w}$?`, a: 2 * (w - m), l: r`$$2 \cdot (${w} - ${m}) = 2 \cdot (${w - m}) = ${2 * (w - m)}$$` }; }, q: '', h: [r`Setz die Zahl für $w$ ein und rechne zuerst die Klammer aus.`] },
    { id: 'c', q: r`Der Fehler ist $E(w) = (w - 4)^2$. Wie groß ist die Ableitung bei $w = 1$?`, a: -6, h: [r`Leite ab wie im Beispiel: $E'(w) = 2\,(w - 4)$.`, r`Setz $w = 1$ ein.`], l: r`$E'(1) = 2 \cdot (1 - 4) = -6$. Negativ, also muss $w$ größer werden.`, r: () => ((1.001 - 4) ** 2 - (.999 - 4) ** 2) / .002 },
    { id: 'd', q: r`Bei welchem $w$ liegt das Minimum von $E(w) = (w - 7)^2 + 2$?`, a: 7, h: [r`Im Minimum ist die Ableitung null.`, r`Löse $2\,(w - 7) = 0$.`], l: r`$2\,(w-7) = 0$ ergibt $w = 7$. Die $+2$ hebt die ganze Kurve nur an und verschwindet beim Ableiten.`, r: () => 7 },
    { id: 'e', q: r`Auf derselben Kurve hat Stelle A die Ableitung 8 und Stelle B die Ableitung 0,5. Welche liegt näher am Minimum?`, o: ['A', 'B', 'Das kann man nicht sagen.'], a: 1, h: ['Schieb oben den Punkt Richtung Minimum. Was passiert mit der Ableitung?'], l: 'Bei so einer Parabel wird die Kurve zum Minimum hin immer flacher. Eine kleine Ableitung heißt also: fast da.' },
    { id: 'k', k: 1, q: r`$E(w) = w^2 - 6w + 10$. Wo liegt das Minimum, und wie groß ist der Fehler dort? Gib zuerst $w$, dann $E$ an.`, a: [3, 1], h: [r`Leite jeden Teil einzeln ab: $E'(w) = 2w - 6$.`, r`Null setzen, dann das gefundene $w$ in $E$ einsetzen.`], l: r`$2w - 6 = 0$ ergibt $w = 3$. Dann $E(3) = 9 - 18 + 10 = 1$.`, r: () => { let b = 0; for (let w = 0; w <= 6; w += .5) if (w * w - 6 * w + 10 < b * b - 6 * b + 10) b = w; return [b, b * b - 6 * b + 10]; } }
  ]
});

einheit({
  id: '3b', v: 2, t: 'Ein Lernschritt', l: 'Der Trick, mit dem jede große KI trainiert wird. Es ist eine einzige kurze Rechnung.',
  p: r`Du weißt jetzt, in welche Richtung der Regler muss. Jetzt verschieben wir ihn wirklich.

Drück mehrmals auf „Ein Schritt“. Unter dem Bild steht jedes Mal die ganze Rechnung. Achte darauf, was mit der Länge der Schritte passiert.`,
  fig: {
    h: 340, x: [-4, 8], y: [0, 14], s: { w: -2, P: [-2] },
    knopf: [['Ein Schritt', s => { s.w -= .3 * (s.w - 2); s.P.push(s.w); }], ['Von links starten', s => { s.w = -2; s.P = [-2]; }], ['Von rechts starten', s => { s.w = 6.5; s.P = [6.5]; }]],
    zeig: (g, s) => { g.achsen('w', 'E'); g.kurve(berg, { c: 'ink', w: 2.5 }); tangente(g, berg, s.w - 2, s.w); s.P.slice(-14).forEach((w, i, L) => g.pt(w, berg(w), { c: i === L.length - 1 ? 'acc' : 'apr2', r: i === L.length - 1 ? 10 : 5, s: 'no' })); },
    aus: s => { const n = s.P.length, a = s.P[n - 2]; return n < 2 ? `Start bei w = <big>${zahl(s.w)}</big>` : `${zahl(a)} − 0,3 · (${zahl(a - 2)}) = <big>${zahl(s.w)}</big>`; },
    ziel: ['Ziel: Bring den Regler bis auf 0,1 an w = 2 heran, dort ist der Fehler am kleinsten.', s => Math.abs(s.w - 2) < .1, 'Angekommen. Die Schritte wurden von selbst kleiner, weil die Kurve zum Minimum hin flacher wird.']
  },
  z: [['w', 'der Regler, an dem du drehst'], ["E'(w)", 'die Steigung der Fehlerkurve beim jetzigen w'], [r`\eta`, 'Eta, die Lernrate: eine kleine feste Zahl, die sagt, wie groß die Schritte sind']],
  f: r`In Worten:

**neuer Wert = alter Wert − Lernrate · Steigung**

Als Formel:

$$w_{\text{neu}} = w - \eta \cdot E'(w)$$

Der Buchstabe $\eta$ (Eta) ist das einzige Neue. Er steht einfach für eine Zahl, die man vorher festlegt, oben im Bild 0,3.

Das Minus sorgt dafür, dass der Fehler kleiner wird und nicht größer. Das ganze Verfahren heißt **Gradientenabstieg**. „Abstieg“ meint nur: Der Fehler sinkt.`,
  b: r`Der Regler steht auf $w = 5$, die Steigung ist $E'(5) = 4$, die Lernrate ist $\eta = 0{,}1$.

1. Lernrate mal Steigung: $0{,}1 \cdot 4 = 0{,}4$
2. Vom alten Wert abziehen: $5 - 0{,}4 = 4{,}6$

Der neue Regler steht bei $4{,}6$.

Mit negativer Steigung, zum Beispiel $-4$ bei $w = 1$: $1 - 0{,}1 \cdot (-4) = 1 + 0{,}4 = 1{,}4$. Minus mal Minus wird Plus, und $w$ wächst.`,
  her: [
    [r`Warum steht in der Formel ein Minus?`, r`Die Ableitung sagt, in welche Richtung der Fehler **wächst**. Wir wollen, dass er sinkt, also in die Gegenrichtung. Genau das macht das Minus.`],
    [r`Warum werden die Schritte zum Minimum hin kleiner, obwohl $\eta$ gleich bleibt?`, r`Weil die Steigung mit in der Rechnung steht. Bei großem Fehler ist die Kurve steil, also ist $\eta \cdot E'(w)$ groß. Nahe am Minimum ist sie fast flach, also ist auch der Schritt winzig.`],
    [r`In Einheit 2 gab es eine Formel, die das beste $w$ sofort ausrechnet. Warum rechnen wir trotzdem in Schritten?`, r`So eine Formel gibt es nur für einfache Fälle wie die Gerade. Bei einer KI mit Milliarden Reglern gibt es keine. Die Steigung bei der jetzigen Einstellung kann man aber immer ausrechnen.`]
  ],
  merk: [['Gradientenabstieg', r`w_{\text{neu}} = w - \eta \cdot E'(w)`, 'Alter Wert minus Lernrate mal Steigung.']],
  a: [
    { id: 'a', e: 1, g: R => { const w = ganz(R, 3, 9), d = 2 * ganz(R, 1, 5); return { q: r`Der Regler steht auf $w = ${w}$. Die Steigung ist $${d}$, die Lernrate $0,1$. Wo steht $w$ nach einem Schritt?`, a: w - .1 * d, l: r`$$${w} - 0,1 \cdot ${d} = ${w} - ${zahl(.1 * d)} = ${zahl(w - .1 * d)}$$` }; }, q: '', h: ['Zuerst Lernrate mal Steigung.', 'Das Ergebnis vom alten Wert abziehen.'] },
    { id: 'b', e: 1, g: R => { const w = ganz(R, 0, 5), d = -2 * ganz(R, 1, 5); return { q: r`Jetzt ist die Steigung negativ: $w = ${w}$, Steigung $${d}$, Lernrate $0,5$. Wo steht $w$ nach einem Schritt?`, a: w - .5 * d, l: r`$$${w} - 0,5 \cdot (${d}) = ${w} + ${-.5 * d} = ${w - .5 * d}$$` }; }, q: '', h: ['Minus mal Minus ergibt Plus.'] },
    { id: 'c', g: R => { const m = ganz(R, 1, 5), w = m + nz(R, -4, 4); return { q: r`Diesmal rechnest du die Steigung selbst aus. $E(w) = (w - ${m})^2$, der Regler steht auf $w = ${w}$, die Lernrate ist $0,1$. Wo steht $w$ nach einem Schritt?`, a: w - .2 * (w - m), l: r`Steigung: $2 \cdot (${w} - ${m}) = ${2 * (w - m)}$. Schritt: $${w} - 0,1 \cdot (${2 * (w - m)}) = ${zahl(w - .2 * (w - m))}$` }; }, q: '', h: [r`Leite zuerst ab: $E'(w) = 2\,(w - \dots)$, wie in Einheit 3.`, r`Setz dein $w$ ein. Das ist die Steigung.`, 'Dann alter Wert minus Lernrate mal Steigung.'] },
    { id: 'd', q: r`Was passiert, wenn du das Minus in der Formel aus Versehen durch ein Plus ersetzt?`, o: ['Der Fehler wächst mit jedem Schritt.', 'Das Lernen geht schneller.', 'Der Regler bleibt stehen.'], a: 0, h: ['Was passiert mit dem Fehler, wenn die Ableitung positiv ist und w größer wird?'], l: 'Die Ableitung zeigt, wo der Fehler wächst. Mit Plus verschiebst du den Regler genau dorthin.' },
    { id: 'e', q: r`Zwei Schritte hintereinander: $E(w) = w^2$, also $E'(w) = 2w$. Start bei $w = 4$, Lernrate $0,25$. Wo steht $w$ nach dem zweiten Schritt?`, a: 1, h: [r`Erster Schritt: Die Steigung bei 4 ist $2 \cdot 4 = 8$.`, r`$4 - 0,25 \cdot 8 = 2$. Rechne von dort noch einmal, mit neuer Steigung.`], l: r`Erst $4 - 0,25 \cdot 8 = 2$. Dann ist die Steigung $2 \cdot 2 = 4$, also $2 - 0,25 \cdot 4 = 1$.`, r: () => { let w = 4; for (let i = 0; i < 2; i++) w -= .25 * 2 * w; return w; } },
    { id: 'k', k: 1, q: r`$E(w) = (w-2)^2$. Der Regler steht auf $w = 6$ und soll nach genau einem Schritt bei $w = 5$ stehen. Welche Lernrate brauchst du?`, a: .125, h: [r`Die Steigung bei 6 ist $2 \cdot (6 - 2) = 8$.`, r`Löse $6 - \eta \cdot 8 = 5$ nach $\eta$ auf.`], l: r`$6 - 8\eta = 5$, also $8\eta = 1$ und $\eta = \frac18 = 0,125$.`, r: () => (6 - 5) / (2 * (6 - 2)) }
  ]
});

const rutsch = s => { s.w = Math.max(-60, Math.min(60, s.w - s.e * (s.w - 2))); s.P.push(s.w); };
einheit({
  id: '3c', v: 2, t: 'Zu groß, zu klein', kurz: 'Die Lernrate', l: 'Eine einzige Zahl entscheidet, ob das Lernen klappt oder explodiert.',
  p: r`Denk an den Hahn einer Dusche: Drehst du zu wenig, bleibt es ewig kalt. Drehst du zu weit, wird es erst zu heiß, dann wieder zu kalt. Wie weit pro Schritt gedreht wird, bestimmt die **Lernrate**.

Jetzt stellst du sie selbst ein. Probier zuerst eine ganz kleine, dann eine mittlere und dann eine große. Drück nach jeder Änderung ein paarmal auf „Ein Schritt“.

Irgendwann geht es schief. Findest du die Stelle?`,
  fig: {
    h: 360, x: [-4, 8], y: [0, 14], s: { w: -3, e: .3, P: [-3] }, ctl: [['e', 'Lernrate η', .05, 2.3, .05]],
    knopf: [['Ein Schritt', rutsch], ['Zehn Schritte', s => { for (let i = 0; i < 10; i++) rutsch(s); }], ['Neu starten', s => { s.w = -3; s.P = [-3]; }]], nach: s => { s.w = -3; s.P = [-3]; },
    zeig: (g, s) => { g.achsen('w', 'E'); g.kurve(berg, { c: 'ink', w: 2.5 }); s.P.slice(-14).forEach((w, i, L) => { if (i) g.linie(L[i - 1], berg(L[i - 1]), w, berg(w), { c: 'acc', w: 1.2, d: '3 4' }); if (Math.abs(w) < 9) g.pt(w, berg(w), { c: i === L.length - 1 ? 'acc' : 'apr2', r: i === L.length - 1 ? 10 : 5, s: 'no' }); }); },
    aus: s => `Schritt ${s.P.length - 1}, w = <big>${Math.abs(s.w) > 50 ? 'aus dem Bild' : zahl(s.w, 3)}</big>`,
    ziel: ['Ziel: Finde eine Lernrate, bei der der Fehler wächst statt sinkt.', s => s.P.length > 3 && berg(s.w) > berg(-3) + .01, 'Gefunden. Jeder Schritt schießt über das Ziel hinaus, und der Fehler wird größer als vorher.']
  },
  z: [[r`\eta`, 'Eta, die Lernrate, wie in Einheit 3b']],
  f: r`Die Formel bleibt dieselbe wie eben. Wir ändern nur die Lernrate und schauen, was passiert:

| Lernrate | Was passiert? |
| sehr klein | Kommt an, braucht aber ewig. |
| passend | Kommt schnell an. |
| etwas zu groß | Springt hin und her, wie zwischen zu heiß und zu kalt. |
| viel zu groß | Der Fehler wird mit jedem Sprung größer. Das Training „explodiert“. |

Bei echten KIs kennt niemand die perfekte Lernrate vorher. Man probiert sie aus, genau wie du gerade.`,
  b: r`Der Fehler ist $E(w) = w^2$, also ist die Steigung $2w$. Am kleinsten ist der Fehler bei 0. Start immer bei $w = 4$, dort ist die Steigung 8.

| Lernrate | Rechnung | Neues $w$ | |
| 0,1 | $4 - 0{,}1 \cdot 8$ | 3,2 | kleiner Schritt |
| 0,5 | $4 - 0{,}5 \cdot 8$ | 0 | genau getroffen |
| 0,9 | $4 - 0{,}9 \cdot 8$ | −3,2 | drüber, aber näher dran |
| 1,5 | $4 - 1{,}5 \cdot 8$ | −8 | weiter weg als vorher |`,
  her: [
    [r`Bleib bei $E(w) = w^2$. Was macht ein Schritt mit irgendeinem $w$?`, r`Setz die Steigung $2w$ in die Formel ein und klammere $w$ aus:

$$w_{\text{neu}} = w - \eta \cdot 2w = (1 - 2\eta) \cdot w$$

Ein Schritt ist also nichts anderes als **malnehmen** mit der Zahl $1 - 2\eta$.`],
    [r`Prüf das mit der Tabelle: Welche Zahl ist $1 - 2\eta$ bei $\eta = 0{,}1$ und bei $\eta = 1{,}5$?`, r`Bei 0,1: $1 - 0{,}2 = 0{,}8$. Und $0{,}8 \cdot 4 = 3{,}2$. Passt.

Bei 1,5: $1 - 3 = -2$. Und $-2 \cdot 4 = -8$. Passt auch. Beim nächsten Schritt wären es 16, dann −32. Das ist die Explosion.`],
    [r`Ab welcher Lernrate wird es hier gefährlich?`, r`Sobald der Faktor kleiner als $-1$ wird, wächst der Abstand mit jedem Schritt. Das passiert bei $1 - 2\eta = -1$, also bei $\eta = 1$.

Bei steileren Kurven liegt diese Grenze früher.`]
  ],
  a: [
    { id: 'a', e: 1, q: r`Der Fehler sinkt zwar, aber nach tausend Schritten bist du immer noch fast am Anfang. Was probierst du?`, o: ['Lernrate größer machen', 'Lernrate kleiner machen', 'Ein Plus in die Formel schreiben'], a: 0, h: ['Sind die Schritte zu groß oder zu klein?'], l: 'Es geht in die richtige Richtung, nur zu langsam. Größere Schritte helfen.' },
    { id: 'b', e: 1, q: r`Der Fehler springt wild hin und her und wird immer größer. Was probierst du zuerst?`, o: ['Einfach länger warten', 'Lernrate größer machen', 'Lernrate kleiner machen'], a: 2, h: ['Denk an die Kurve oben mit großer Lernrate.'], l: 'Das ist das typische Bild einer zu großen Lernrate: Die Schritte schießen über das Ziel hinaus.' },
    { id: 'c', q: r`$E(w) = w^2$ mit der Steigung $2w$. Der Regler steht auf $w = 10$, die Lernrate ist $0,1$. Wo steht er nach einem Schritt?`, a: 8, h: [r`Steigung bei 10: $2 \cdot 10 = 20$.`, r`$10 - 0,1 \cdot 20$`], l: r`$10 - 0,1 \cdot 20 = 10 - 2 = 8$`, r: () => 10 * (1 - .2) },
    { id: 'd', q: r`Dieselbe Kurve, wieder Start bei $w = 10$, aber Lernrate $1,2$. Wo steht $w$ jetzt? Ist es näher am Minimum oder weiter weg?`, a: -14, h: [r`Die Steigung ist wieder 20.`, r`$10 - 1,2 \cdot 20$`], l: r`$10 - 24 = -14$. Vorher war $w$ 10 vom Minimum entfernt, jetzt 14. Diese Lernrate ist zu groß.`, r: () => 10 * (1 - 2.4) },
    { id: 'e', q: r`Ein Schritt nimmt $w$ mit $1 - 2\eta$ mal (siehe Herleitung). Mit welcher Zahl wird bei $\eta = 0,2$ malgenommen?`, a: .6, h: [r`Setz $0,2$ für $\eta$ ein.`], l: r`$1 - 2 \cdot 0,2 = 0,6$. Nach jedem Schritt sind also noch 60 % des Abstands übrig.`, r: () => { const w = 1; return w - .2 * 2 * w; } },
    { id: 'k', k: 1, q: r`$E(w) = 3\,(w-5)^2$. Ab welcher Lernrate entfernt sich $w$ mit jedem Schritt vom Minimum? Gib die Grenze an.`, a: 1 / 3, h: [r`$E'(w) = 6\,(w-5)$.`, r`Der Abstand zum Minimum wird pro Schritt mit $(1 - 6\eta)$ malgenommen.`, r`Kritisch wird es bei $1 - 6\eta = -1$.`], l: r`$1 - 6\eta = -1$ ergibt $6\eta = 2$, also $\eta = \frac13$. Die Kurve ist steiler als $w^2$, darum liegt die Grenze niedriger.`, r: () => { let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const e = (lo + hi) / 2; Math.abs((6 - e * 6 * (6 - 5)) - 5) > 1 ? hi = e : lo = e; } return lo; } }
  ]
});

const E2 = (w, b) => .4 * w * w + .3 * w * b + .4 * b * b + .5;
einheit({
  v: 2, t: 'Zwei Regler, zwei Steigungen', l: 'Ein Neuron hat w und b. Man leitet einfach nach jedem einzeln ab.',
  p: r`Bisher gab es nur einen Regler. Ein Neuron hat aber zwei: $w$ und $b$.

Links siehst du den Fehler, wenn nur $w$ gedreht wird. Rechts, wenn nur $b$ gedreht wird. Jede Seite hat ihre eigene Steigung. Bring beide Tangenten flach.`,
  fig: {
    h: 330, x: [-4, 13], y: [0, 12], s: { w: 3, b: 2 }, ctl: [['w', 'Regler w', -4, 4, .1], ['b', 'Regler b', -4, 4, .1]],
    zeig: (g, s) => { const L = w => E2(w, s.b), Q = x => E2(s.w, x - 9), e = E2(s.w, s.b); g.linie(-4, 0, 4, 0, { c: 'mut' }); g.linie(5, 0, 13, 0, { c: 'mut' }); g.kurve(L, { von: [-4, 4], c: 'ink', w: 2.5 }); g.kurve(Q, { von: [5, 13], c: 'ink', w: 2.5 }); tangente(g, L, .8 * s.w + .3 * s.b, s.w); tangente(g, Q, .3 * s.w + .8 * s.b, s.b + 9); g.pt(s.w, e, { r: 9, s: 'no' }); g.pt(s.b + 9, e, { r: 9, s: 'no' }); g.text(-4, 12, 'nur w', { dy: 4 }); g.text(5, 12, 'nur b', { dy: 4 }); },
    aus: s => `Steigung nach w: <big>${zahl(.8 * s.w + .3 * s.b)}</big> &nbsp; nach b: <big>${zahl(.3 * s.w + .8 * s.b)}</big>`,
    ziel: ['Ziel: Beide Steigungen auf null.', s => Math.abs(s.w) < .05 && Math.abs(s.b) < .05, 'Geschafft. Erst wenn beide null sind, ist der Fehler am kleinsten.']
  },
  z: [['E(w, b)', 'der Fehler, der jetzt von zwei Zahlen abhängt'], [r`\frac{\partial E}{\partial w}`, 'Ableitung nach w, während b fest bleibt. Man sagt „E partiell nach w“'], [r`\frac{\partial E}{\partial b}`, 'Ableitung nach b, während w fest bleibt']],
  f: r`Leite nach einem Regler ab und tu so, als wäre der andere eine **ganz normale Zahl**. Das ist die ganze Regel.

Damit man sieht, nach welchem Regler abgeleitet wird, schreibt man statt des Strichs $E'$ ein rundes $\partial$:

$$\frac{\partial E}{\partial w} \quad\text{heißt: nach } w \text{ ableiten, } b \text{ ist fest}$$

$$\frac{\partial E}{\partial b} \quad\text{heißt: nach } b \text{ ableiten, } w \text{ ist fest}$$

Das heißt **partielle Ableitung**. Das ist keine neue Rechnung, nur eine neue Schreibweise: $\frac{\partial E}{\partial w}$ ist dein altes $E'(w)$. Bei zwei Reglern muss man eben dazusagen, nach welchem man ableitet.`,
  b: r`$E = w^2 + 5b$

- Nach $w$: Aus $w^2$ wird $2w$. Der Teil $5b$ enthält kein $w$, ist also eine feste Zahl und fällt weg. Ergebnis: $\frac{\partial E}{\partial w} = 2w$
- Nach $b$: $w^2$ ist jetzt die feste Zahl und fällt weg. Aus $5b$ wird 5. Ergebnis: $\frac{\partial E}{\partial b} = 5$

Wenn beide zusammenhängen, etwa $E = 4wb$, bleibt der andere Buchstabe stehen: Nach $w$ abgeleitet ist das $4b$, so wie $4 \cdot 7 \cdot w$ abgeleitet $4 \cdot 7$ ist.

### Beide Regler in einer Klammer

So sieht der Fehler später fast immer aus: $E = (3w + b - 5)^2$, hier bei $w = 1$ und $b = 4$.

1. Klammer ausrechnen: $3 \cdot 1 + 4 - 5 = 2$
2. Nach $w$: $2 \cdot \text{Klammer} \cdot 3 = 2 \cdot 2 \cdot 3 = 12$. Die 3 ist die innere Ableitung, denn sie steht vor dem $w$.
3. Nach $b$: $2 \cdot \text{Klammer} \cdot 1 = 2 \cdot 2 \cdot 1 = 4$. Vor dem $b$ steht nur eine 1.

Achtung: Die Klammer bleibt zusammen. $(3w + b - 5)^2$ ist **nicht** $9w^2 + b^2 - 25$. Einzeln quadrieren geht nur bei Mal, nicht bei Plus und Minus.`,
  her: [
    [r`$E = 3w^2 + 2wb$. Leite zuerst nach $w$ ab.`, r`Denk dir für $b$ eine feste Zahl. Aus $3w^2$ wird $6w$, aus $2b \cdot w$ wird $2b$:

$$\frac{\partial E}{\partial w} = 6w + 2b$$`],
    [r`Und jetzt dasselbe $E$ nach $b$.`, r`$3w^2$ enthält kein $b$ und fällt weg. Aus $2w \cdot b$ wird $2w$:

$$\frac{\partial E}{\partial b} = 2w$$`]
  ],
  merk: [['Partielle Ableitung', r`\frac{\partial E}{\partial w}`, 'Nach einem Regler ableiten, alle anderen festhalten.']],
  a: [
    { id: 'a', e: 1, q: r`Du leitest $E = w^2 + 7b$ nach $w$ ab. Was wird aus dem Teil $7b$?`, o: ['Er wird zu 7.', 'Er fällt weg.', 'Er bleibt stehen.'], a: 1, h: [r`Kommt in $7b$ ein $w$ vor?`], l: r`Beim Ableiten nach $w$ ist $7b$ eine feste Zahl. Feste Zahlen fallen beim Ableiten weg.` },
    { id: 'b', e: 1, g: R => { const c = ganz(R, 2, 9), w = ganz(R, 1, 6); return { q: r`$E = w^2 + ${c}b$. Wie groß ist $\frac{\partial E}{\partial w}$ bei $w = ${w}$?`, a: 2 * w, l: r`$\frac{\partial E}{\partial w} = 2w = 2 \cdot ${w} = ${2 * w}$. Der Teil mit $b$ fällt weg.` }; }, q: '', h: [r`Aus $w^2$ wird $2w$.`] },
    { id: 'c', e: 1, q: r`Dasselbe $E = w^2 + 6b$, diesmal nach $b$. Wie groß ist $\frac{\partial E}{\partial b}$?`, a: 6, h: [r`Jetzt ist $w^2$ die feste Zahl.`], l: r`$w^2$ fällt weg, aus $6b$ wird 6.`, r: () => (6 * 2 - 6 * 1) / 1 },
    { id: 'g', e: 1, q: r`Jetzt eine Klammer: $E = (4w + b - 3)^2$. Du leitest nach $w$ ab. Außen wird es „2 mal Klammer“. Mit welcher Zahl nimmst du danach noch mal?`, o: ['mit 1', 'mit 3', 'mit 4', 'mit gar keiner'], a: 2, h: [r`Leite nur das Innere $4w + b - 3$ nach $w$ ab.`], l: r`Innen steht $4w + b - 3$. Nach $w$ abgeleitet bleibt die 4, denn $b$ und $-3$ sind feste Zahlen. Also $\frac{\partial E}{\partial w} = 2 \cdot (4w + b - 3) \cdot 4$.` },
    { id: 'd', q: r`$E = 3wb$. Wie groß ist $\frac{\partial E}{\partial w}$ bei $w = 2$ und $b = 5$?`, a: 15, h: [r`$b$ bleibt als Zahl stehen: $\frac{\partial E}{\partial w} = 3b$.`], l: r`$\frac{\partial E}{\partial w} = 3b = 15$. Der Wert von $w$ spielt hier gar keine Rolle.`, r: () => (3 * 2.5 * 5 - 3 * 1.5 * 5) },
    { id: 'e', g: R => { const a = ganz(R, 2, 4), c = ganz(R, 1, 5), w = ganz(R, 1, 4), b = ganz(R, 1, 4); return { q: r`$E = ${a}w^2 + ${c}wb$. Berechne bei $w = ${w}$ und $b = ${b}$ zuerst $\frac{\partial E}{\partial w}$, dann $\frac{\partial E}{\partial b}$.`, a: [2 * a * w + c * b, c * w], l: r`$\frac{\partial E}{\partial w} = ${2 * a}w + ${c}b = ${2 * a * w + c * b}$ und $\frac{\partial E}{\partial b} = ${c}w = ${c * w}$` }; }, q: '', h: [r`Nach $w$: Aus dem ersten Teil wird „2 mal Vorzahl mal $w$“, im zweiten bleibt das $b$ stehen.`, r`Nach $b$: Der erste Teil fällt weg, im zweiten bleibt das $w$ stehen.`] },
    { id: 'h', g: R => { const c = ganz(R, 2, 5), w = ganz(R, 1, 3), b = ganz(R, 1, 4), k = nz(R, -3, 3), y = c * w + b - k, m = y < 0 ? `+ ${-y}` : `- ${y}`; return { q: r`$E = (${c}w + b ${m})^2$. Berechne bei $w = ${w}$ und $b = ${b}$ zuerst $\frac{\partial E}{\partial w}$, dann $\frac{\partial E}{\partial b}$.`, a: [2 * k * c, 2 * k], l: r`Die Klammer ist $${c} \cdot ${w} + ${b} ${m} = ${k}$. Nach $w$: $2 \cdot ${k < 0 ? `(${k})` : k} \cdot ${c} = ${2 * k * c}$. Nach $b$: $2 \cdot ${k < 0 ? `(${k})` : k} \cdot 1 = ${2 * k}$.` }; }, q: '', h: ['Rechne zuerst die Klammer aus, noch ohne zu quadrieren.', r`Dann „2 mal Klammer mal innere Ableitung“. Die innere Ableitung ist die Zahl vor dem Regler.`] },
    { id: 'k', k: 1, q: r`$E = (w + 2b - 1)^2$. Berechne bei $w = 1$, $b = 1$ zuerst $\frac{\partial E}{\partial w}$, dann $\frac{\partial E}{\partial b}$.`, a: [4, 8], h: [r`Kettenregel: außen „2 mal Klammer“.`, r`Die innere Ableitung ist nach $w$ gleich 1, nach $b$ gleich 2.`], l: r`Die Klammer ist $1 + 2 - 1 = 2$. Nach $w$: $2 \cdot 2 \cdot 1 = 4$. Nach $b$: $2 \cdot 2 \cdot 2 = 8$.`, r: () => { const f = (w, b) => (w + 2 * b - 1) ** 2, h = 1e-4; return [(f(1 + h, 1) - f(1 - h, 1)) / 2 / h, (f(1, 1 + h) - f(1, 1 - h)) / 2 / h]; } }
  ]
});

const TAL = (w, b) => .5 * (w - 1) ** 2 + 1.6 * (b + .5) ** 2;
einheit({
  id: '4b', v: 2, t: 'Der Gradient', l: 'Alle Steigungen zusammen ergeben einen Pfeil. Er zeigt, wohin die Regler müssen.',
  p: r`Jetzt drehst du an beiden Reglern zugleich: nach rechts wird $w$ größer, nach oben $b$. Auf jeder Linie ist der Fehler überall gleich groß. In der Mitte ist er am kleinsten.

Zieh den Punkt an verschiedene Stellen. Der Pfeil zeigt, wo der Fehler am schnellsten **sinkt**. In welchem Winkel steht er zu den Linien? Lass den Punkt dann laufen.`,
  fig: {
    h: 400, gleich: 1, x: [-4, 5], y: [-3, 2.4], s: { w: -3, b: 1.4, P: [[-3, 1.4]], e: .1 }, ctl: [['e', 'Lernrate η', .02, .6, .02]],
    zieh: [[s => [s.w, s.b], (s, x, y) => { s.w = x; s.b = y; s.P = [[x, y]]; }]],
    lauf: ['Laufen lassen', s => { if ((s.t = (s.t || 0) + 1) % 4) return; s.w -= s.e * (s.w - 1); s.b = Math.max(-9, Math.min(9, s.b - s.e * 3.2 * (s.b + .5))); s.P.push([s.w, s.b]); return s.P.length < 90 && TAL(s.w, s.b) > .0004; }], knopf: [['Zurücksetzen', s => { s.w = -3; s.b = 1.4; s.P = [[-3, 1.4]]; }]],
    zeig: (g, s) => { [.15, .6, 1.4, 2.6, 4.2, 6.4, 9, 13].reverse().forEach((c, i) => { const P = []; for (let k = 0; k <= 72; k++) { const t = k / 72 * 2 * Math.PI; P.push([1 + Math.sqrt(2 * c) * Math.cos(t), -.5 + Math.sqrt(c / 1.6) * Math.sin(t)]); } g.weg(P, { zu: 1, c: 'apr2', w: 1.4 }); }); g.pt(1, -.5, { c: 'ink', r: 4 }); g.text(1, -.5, 'kleinster Fehler', { dx: 9, dy: 5 }); g.weg(s.P, { c: 'acc', w: 2 }); s.P.slice(0, -1).forEach(q => g.pt(...q, { r: 3, c: 'acc', s: 'no' })); const gw = s.w - 1, gb = 3.2 * (s.b + .5), l = Math.hypot(gw, gb); if (l > .1) g.pfeil(s.w, s.b, s.w - gw * .28, s.b - gb * .28, { c: 'ink' }); g.pt(s.w, s.b, { c: 'acc', r: 11, s: 'no' }); g.text(5, -3, 'w', { a: 'end', dy: 22, c: 'mut' }); g.text(-4, 2.4, 'b', { dx: -20, dy: 12, c: 'mut' }); },
    aus: s => `Fehler <big>${zahl(TAL(s.w, s.b), 3)}</big>, Steigung nach w: ${zahl(s.w - 1)}, nach b: ${zahl(3.2 * (s.b + .5))}`
  },
  z: [[r`\nabla E`, 'der Gradient, gesprochen „Nabla E“: die Liste aller Steigungen'], [r`\eta`, 'die Lernrate, für alle Regler dieselbe']],
  f: r`Der **Gradient** ist nur eine Liste. Darin stehen die Steigungen aller Regler, hier zwei:

$$\nabla E = \left(\frac{\partial E}{\partial w};\ \frac{\partial E}{\partial b}\right)$$

Der Lernschritt bleibt **dieselbe Formel** wie in Einheit 3b. Sie wird nur einmal für jeden Regler benutzt:

| | Lernschritt |
| bisher, ein Regler | $w_{\text{neu}} = w - \eta \cdot E'(w)$ |
| jetzt für $w$ | $w_{\text{neu}} = w - \eta \cdot \frac{\partial E}{\partial w}$ |
| jetzt für $b$ | $b_{\text{neu}} = b - \eta \cdot \frac{\partial E}{\partial b}$ |

In Worten steht überall das Gleiche: neuer Wert = alter Wert − Lernrate · Steigung. Der Gradient ist nur der Ort, an dem du die Steigungen abliest: für $w$ den ersten Eintrag, für $b$ den zweiten.

Bei einem großen Sprachmodell hat die Liste viele Milliarden Einträge. Jeder einzelne wird trotzdem so behandelt wie hier.`,
  b: r`Die Regler stehen auf $w = 1$ und $b = 2$. Der Gradient ist $(4;\ -2)$, die Lernrate $0{,}5$.

- $w$ benutzt den ersten Eintrag: $1 - 0{,}5 \cdot 4 = -1$
- $b$ benutzt den zweiten Eintrag: $2 - 0{,}5 \cdot (-2) = 3$

Neue Einstellung: $w = -1$, $b = 3$.`,
  her: [
    [r`Warum steht der Pfeil immer senkrecht auf den Linien?`, r`Entlang einer Linie bleibt der Fehler gleich, das bringt also nichts. Am schnellsten sinkt er, wenn du dich überhaupt nicht entlang der Linie bewegst, sondern quer dazu.`],
    [r`Warum läuft der Punkt manchmal im Bogen, statt direkt zur Mitte?`, r`Der Pfeil zeigt nur, wo der Fehler **hier** am schnellsten sinkt. Er kennt das Ziel nicht. Wirkt $b$ viel stärker auf den Fehler als $w$, wird zuerst fast nur $b$ verbessert und erst danach langsam $w$.`]
  ],
  merk: [['Gradient', r`\nabla E = \left(\frac{\partial E}{\partial w};\ \frac{\partial E}{\partial b}\right)`, 'Alle Steigungen als Liste. Er zeigt, wo der Fehler wächst, also gehen wir in die Gegenrichtung.']],
  a: [
    { id: 'a', e: 1, q: r`Ein Modell hat 1000 Regler. Wie viele Zahlen stehen in seinem Gradienten?`, a: 1000, h: ['Jeder Regler bekommt seine eigene Steigung.'], l: 'Für jeden Regler eine, also 1000.', r: () => 1000 },
    { id: 'b', e: 1, g: R => { const w = ganz(R, 1, 6), b = ganz(R, 1, 6), gw = 2 * ganz(R, 1, 4), gb = -2 * ganz(R, 1, 4); return { q: r`Die Regler stehen auf $w = ${w}$ und $b = ${b}$. Der Gradient ist $(${gw};\ ${gb})$, die Lernrate $0,5$. Wo stehen $w$ und $b$ nach einem Schritt?`, a: [w - .5 * gw, b - .5 * gb], l: r`$w$: $${w} - 0,5 \cdot ${gw} = ${w - .5 * gw}$. $b$: $${b} - 0,5 \cdot (${gb}) = ${b - .5 * gb}$.` }; }, q: '', h: [r`Der erste Eintrag gehört zu $w$, der zweite zu $b$.`, 'Beide Male: alter Wert minus Lernrate mal Steigung.'] },
    { id: 'c', q: r`$E = w^2 + b^2$. Wie lautet der Gradient bei $w = 3$, $b = 4$? Gib zuerst den Eintrag für $w$ an.`, a: [6, 8], h: [r`$\frac{\partial E}{\partial w} = 2w$ und $\frac{\partial E}{\partial b} = 2b$`], l: r`$(2 \cdot 3;\ 2 \cdot 4) = (6;\ 8)$`, r: () => { const f = (w, b) => w * w + b * b, h = 1e-4; return [(f(3 + h, 4) - f(3 - h, 4)) / 2 / h, (f(3, 4 + h) - f(3, 4 - h)) / 2 / h]; } },
    { id: 'd', q: r`Mach von dort, also $w = 3$, $b = 4$ mit Gradient $(6;\ 8)$, einen Schritt mit Lernrate $0,25$. Wo stehen $w$ und $b$ danach?`, a: [1.5, 2], h: [r`$3 - 0,25 \cdot 6$ und $4 - 0,25 \cdot 8$`], l: r`$w = 3 - 1,5 = 1,5$ und $b = 4 - 2 = 2$. Beide sind halb so weit vom Minimum bei 0 entfernt wie vorher.`, r: () => [3 * .5, 4 * .5] },
    { id: 'e', q: r`Der Gradient ist $(0;\ 5)$. Was ändert der nächste Schritt?`, o: [r`Nur $w$`, r`Nur $b$`, 'Beide', 'Keinen'], a: 1, h: [r`Welche Steigung ist null?`], l: r`Nach $w$ ist die Steigung null, da gibt es nichts zu verbessern. Nur $b$ bewegt sich.` },
    { id: 'k', k: 1, q: r`$E = w^2 + 10b^2$. Start bei $w = 10$, $b = 1$, Lernrate $0,1$. Wo stehen $w$ und $b$ nach einem Schritt? Schau dir danach an, was mit $w$ und was mit $b$ passiert ist.`, a: [8, -1], h: [r`Der Gradient ist $(2w;\ 20b)$.`, r`An dieser Stelle also $(20;\ 20)$.`], l: r`$w = 10 - 2 = 8$ und $b = 1 - 2 = -1$. $b$ springt schon über das Minimum hinweg, während $w$ noch schleicht. Eine Lernrate für alle ist also ein Kompromiss. Wie man das besser macht, zeigt Einheit 14.`, r: () => [10 * (1 - .2), 1 * (1 - 2)] }
  ]
});

einheit({
  id: '4c', v: 2, t: 'Wie steil ist die S-Kurve?', kurz: 'Steilheit der S-Kurve', l: 'Eine Ableitung, die man fast geschenkt bekommt.',
  p: r`Damit das Neuron lernen kann, brauchen wir die Steigung seiner S-Kurve $\sigma$.

Schieb den Punkt. Wo ist die Kurve am steilsten? Und was passiert ganz außen, wo sich das Neuron sehr sicher ist?`,
  fig: {
    h: 320, x: [-6, 6], y: [-.05, 1.05], s: { z: 2 }, ctl: [['z', 'z', -5, 5, .1]],
    zeig: (g, s) => { g.linie(-6, 0, 6, 0, { c: 'line' }); g.linie(-6, 1, 6, 1, { c: 'line' }); g.kurve(sig, { c: 'ink', w: 2.5 }); const p = sig(s.z); tangente(g, sig, p * (1 - p), s.z); g.pt(s.z, p, { r: 10, s: 'no' }); },
    aus: s => { const p = sig(s.z); return `p = ${zahl(p)}, Steilheit ${zahl(p)} · ${zahl(1 - p)} = <big>${zahl(p * (1 - p), 3)}</big>`; },
    ziel: ['Ziel: Finde die steilste Stelle.', s => Math.abs(s.z) < .05, 'Genau in der Mitte. Dort ist das Neuron unentschieden, und die Steilheit ist 0,25.']
  },
  z: [['z', r`die Zahl, die in die S-Kurve hineingeht, also $w x + b$`], ['p', r`was herauskommt, eine Zahl zwischen 0 und 1`], [r`\sigma'(z)`, 'die Steilheit der S-Kurve an der Stelle z']],
  f: r`Wenn du $p$ schon kennst, ist die Steilheit der S-Kurve ganz einfach:

$$\text{Steilheit} = p \cdot (1 - p)$$

Mehr brauchst du ab jetzt nicht. Als Formel geschrieben heißt das $\sigma'(z) = \sigma(z)\,(1 - \sigma(z))$, denn $p$ ist ja $\sigma(z)$.

| $p$ | 0,01 | 0,1 | 0,5 | 0,9 | 0,99 |
| Steilheit | 0,0099 | 0,09 | 0,25 | 0,09 | 0,0099 |

In der Mitte ist die Kurve am steilsten. An den Rändern ist sie fast flach.`,
  b: r`Ein Neuron gibt $p = 0{,}9$ aus. Wie steil ist seine S-Kurve dort?

1. Das Gegenstück: $1 - 0{,}9 = 0{,}1$
2. Malnehmen: $0{,}9 \cdot 0{,}1 = 0{,}09$`,
  her: [
    [r`Wer es genau wissen will: Woher kommt $p(1-p)$? Schreib die S-Kurve zuerst als Potenz, damit du sie ableiten kannst.`, r`$$\sigma(z) = \frac{1}{1 + e^{-z}} = (1 + e^{-z})^{-1}$$

„Eins durch etwas“ ist dasselbe wie „etwas hoch minus eins“.`],
    [r`Leite die äußere Funktion ab: $(\dots)^{-1}$.`, r`Nach der Potenzregel wird daraus $-1 \cdot (\dots)^{-2}$, also

$$-\frac{1}{(1 + e^{-z})^2}$$`],
    [r`Leite die innere Funktion ab: $1 + e^{-z}$.`, r`Die 1 fällt weg. Aus $e^{-z}$ wird $-e^{-z}$.`],
    [r`Nimm beides mal (Kettenregel).`, r`Minus mal Minus ist Plus:

$$\sigma'(z) = \frac{e^{-z}}{(1 + e^{-z})^2}$$`],
    [r`Warum ist das dasselbe wie $p(1-p)$? Rechne $1 - p$ aus.`, r`$$1 - p = 1 - \frac{1}{1 + e^{-z}} = \frac{e^{-z}}{1 + e^{-z}}$$

Nimmst du das mit $p = \frac{1}{1 + e^{-z}}$ mal, steht genau der Bruch von eben da. Fertig.`]
  ],
  merk: [['Steilheit der S-Kurve', r`\sigma'(z) = p\,(1 - p)`, 'Höchstens 0,25, und zwar bei p = 0,5.']],
  a: [
    { id: 'a', e: 1, q: r`Das Neuron ist unentschieden, $p = 0,5$. Wie steil ist seine S-Kurve dort?`, a: .25, h: [r`$p \cdot (1 - p)$`], l: r`$0,5 \cdot 0,5 = 0,25$`, r: () => (sig(1e-4) - sig(-1e-4)) / 2e-4 },
    { id: 'b', e: 1, g: R => { const p = [.1, .2, .3, .4, .6, .7, .8][ganz(R, 0, 6)]; return { q: r`Jetzt ist $p = ${zahl(p)}$. Wie steil ist die Kurve?`, a: p * (1 - p), l: r`$${zahl(p)} \cdot ${zahl(1 - p)} = ${zahl(p * (1 - p))}$` }; }, q: '', h: [r`Rechne zuerst $1 - p$ aus.`] },
    { id: 'c', q: r`Wo ist die S-Kurve am flachsten?`, o: ['Ganz außen, wo sich das Neuron sehr sicher ist', 'In der Mitte, wo es unentschieden ist', 'Überall gleich'], a: 0, h: ['Schieb den Punkt oben ganz nach rechts.'], l: 'Bei p nahe 0 oder nahe 1 ist einer der beiden Faktoren fast null, also auch die Steilheit.' },
    { id: 'd', q: r`Ein Neuron ist sich mit $p = 0,99$ sehr sicher. Wie steil ist die Kurve? Runde nicht.`, a: .0099, tol: .00005, h: [r`$0,99 \cdot 0,01$`], l: r`$0,99 \cdot 0,01 = 0,0099$. Das ist rund 25-mal flacher als in der Mitte.`, r: () => { const z = Math.log(99); return (sig(z + 1e-4) - sig(z - 1e-4)) / 2e-4; } },
    { id: 'k', k: 1, q: r`Bei welchen beiden Werten von $p$ ist die Steilheit genau $0,21$? Gib den kleineren zuerst an.`, a: [.3, .7], h: [r`$p\,(1-p) = 0,21$ ist eine quadratische Gleichung.`, r`$p^2 - p + 0,21 = 0$. Mitternachtsformel oder gezielt probieren.`], l: r`$p = \frac{1 \pm \sqrt{1 - 0,84}}{2} = \frac{1 \pm 0,4}{2}$, also $0,3$ und $0,7$. Beide liegen gleich weit von der Mitte entfernt, denn die Kurve ist symmetrisch.`, r: () => [(1 - Math.sqrt(1 - .84)) / 2, (1 + Math.sqrt(1 - .84)) / 2] }
  ]
});

const EINS = s => { const z = s.w * 2 + s.b, p = sig(z), d = 2 * (p - 1), st = p * (1 - p); return { z, p, d, st, gw: d * st * 2, gb: d * st }; };
einheit({
  id: '4d', v: 2, t: 'Dein Neuron lernt', l: 'Jetzt setzt du alles zusammen, was du schon kannst. Dann hast du das Selbstlernen aus Einheit 1 verstanden.',
  p: r`Ein Neuron sieht nur einen einzigen Punkt: Eingabe $x = 2$, richtig wäre $y = 1$. Am Anfang sind $w$ und $b$ null, es hat also keine Ahnung.

Drück auf „Ein Schritt“ und schau, wie $p$ auf die 1 zuläuft.`,
  fig: {
    h: 320, x: [-3.2, 4.2], y: [-.05, 1.05], s: { w: 0, b: 0, n: 0 },
    knopf: [['Ein Schritt', s => { const e = EINS(s); s.w -= 2 * e.gw; s.b -= 2 * e.gb; s.n++; }], ['Von vorn', s => { s.w = 0; s.b = 0; s.n = 0; }]],
    zeig: (g, s) => { const e = EINS(s); g.linie(-3.2, 0, 4.2, 0, { c: 'line' }); g.linie(-3.2, 1, 4.2, 1, { c: 'line' }); g.linie(2, e.p, 2, 1, { c: 'apr', w: 3, d: '4 4' }); g.kurve(x => sig(s.w * x + s.b)); g.pt(2, 1, { c: 'ink', r: 8 }); g.pt(2, e.p, { r: 8, s: 'no' }); g.text(2, 1, 'y = 1', { dx: 14, dy: 20 }); g.text(2, e.p, 'p', { dx: 14, dy: 20, c: 'acc' }); },
    aus: s => { const e = EINS(s); return `Schritt ${s.n}: w = ${zahl(s.w)}, b = ${zahl(s.b)}, p = <big>${zahl(e.p)}</big><br>Steigung nach w: ${zahl(e.d)} · ${zahl(e.st)} · 2 = ${zahl(e.gw, 3)}`; },
    ziel: ['Ziel: p über 0,95.', s => EINS(s).p > .95, 'Gelernt. Und jede Zahl in dieser Rechnung kannst du gleich selbst nachrechnen.']
  },
  z: [['x', 'die Eingabe'], ['y', 'die richtige Antwort, 0 oder 1'], ['z', r`$w \cdot x + b$`], ['p', r`$\sigma(z)$, die Antwort des Neurons`], ['E', r`$(p - y)^2$, der Fehler. Das $p$ ist hier die Vorhersage, in Einheit 2 hieß sie $\hat y$`]],
  f: r`Das Neuron rechnet $p = \sigma(w x + b)$. Der Fehler ist der aus Einheit 2: Vorhersage minus Wahrheit, zum Quadrat. Weil es nur einen Datenpunkt gibt, fallen Summe und Mittelwert weg. Setz beides zusammen, dann steht da der Fehler mit beiden Reglern:

$$E(w, b) = \big(\underbrace{\sigma(w x + b)}_{p} - y\big)^2$$

$x$ und $y$ sind feste Zahlen aus den Daten. Drehen kannst du nur an $w$ und $b$. Die Reihenfolge ist immer: erst ableiten, dann die jetzigen Werte von $w$ und $b$ einsetzen.

### Ableiten

Wir suchen die Steigung nach $w$. Zwischen $w$ und dem Fehler liegen drei Stationen, wie bei hintereinandergeschalteten Zahnrädern:

$$w \;\to\; z \;\to\; p \;\to\; E$$

Die Kettenregel sagt: Rechne die Steigung jeder Station einzeln aus und nimm alles mal.

| Station | Frage | Steigung |
| $p \to E$ | Wie weit daneben? | $2\,(p - y)$ |
| $z \to p$ | Wie steil ist die S-Kurve? | $p\,(1 - p)$ |
| $w \to z$ | Wie stark zählt die Eingabe? | $x$ |

Zusammen:

$$\frac{\partial E}{\partial w} = 2\,(p-y) \cdot p\,(1-p) \cdot x$$

Für $b$ ist es dasselbe, nur ohne das $x$ am Ende.

Danach kommt der Lernschritt, den du schon kennst: neuer Wert = alter Wert − Lernrate · Steigung.`,
  b: r`Eingabe $x = 3$, richtig wäre $y = 0$. Die Regler stehen auf $w = 1$ und $b = -3$, die Lernrate ist $0{,}4$.

Die Gleichung mit beiden Reglern: $E(w, b) = (\sigma(3w + b) - 0)^2$

1. Jetzige Werte einsetzen: $z = 3 \cdot 1 - 3 = 0$, also $p = 0{,}5$
2. Wie weit daneben? $2 \cdot (0{,}5 - 0) = 1$
3. Wie steil? $0{,}5 \cdot 0{,}5 = 0{,}25$
4. Steigung nach $w$, mit der Eingabe 3: $1 \cdot 0{,}25 \cdot 3 = 0{,}75$
5. Steigung nach $b$, ohne die Eingabe: $1 \cdot 0{,}25 = 0{,}25$
6. Lernschritt: $w_{\text{neu}} = 1 - 0{,}4 \cdot 0{,}75 = 0{,}7$ und $b_{\text{neu}} = -3 - 0{,}4 \cdot 0{,}25 = -3{,}1$

Kontrolle: Jetzt ist $z = 3 \cdot 0{,}7 - 3{,}1 = -1$, also $p = 0{,}27$. Vorher war es $0{,}5$, richtig wäre 0. Das Neuron ist besser geworden.`,
  her: [
    [r`Station 1: Woher kommt $2(p-y)$?`, r`Der Fehler ist $E = (p - y)^2$. Das ist dieselbe Form wie $(w - 3)^2$ aus Einheit 3, nur mit anderen Buchstaben. Die Ableitung nach $p$ ist also $2\,(p-y)$.

Die beiden Formeln haben verschiedene Aufgaben: $(p-y)^2$ sagt, **wie groß** der Fehler ist. $2\,(p-y)$ ist seine Ableitung und sagt, **wohin** $p$ muss. Bei mehreren Datenpunkten rechnest du die Steigung für jeden Punkt aus und nimmst den Mittelwert, genau wie beim Fehler in Einheit 2.`],
    [r`Station 2: Woher kommt $p(1-p)$?`, r`Das ist die Steilheit der S-Kurve aus Einheit 4c.`],
    [r`Station 3: Leite $z = w x + b$ nach $w$ ab, dann nach $b$.`, r`Nach $w$: $x$ ist eine feste Zahl, $b$ fällt weg. Es bleibt $x$.

Nach $b$: $wx$ fällt weg, aus $b$ wird 1. Darum steht bei $b$ kein weiterer Faktor.`]
  ],
  merk: [['So lernt ein Neuron', r`\frac{\partial E}{\partial w} = 2\,(p-y) \cdot p\,(1-p) \cdot x`, 'Wie weit daneben, wie steil, wie stark zählt die Eingabe. Für b ohne das x.']],
  a: [
    { id: 'a', e: 1, q: r`Ein Neuron hat $w = 2$, $b = -2$ und bekommt $x = 1$. Was gibt es aus? Rechne zuerst $z$, dann $p$.`, a: .5, h: [r`$z = 2 \cdot 1 - 2 = 0$`, r`Bei $z = 0$ steht die S-Kurve genau in der Mitte.`], l: r`$z = 0$, also $p = \sigma(0) = 0,5$.`, r: () => sig(2 * 1 - 2) },
    { id: 'b', e: 1, q: r`Station 1: Das Neuron sagt $p = 0,8$, richtig wäre $y = 1$. Wie groß ist $2\,(p - y)$?`, a: -.4, h: [r`Zuerst die Klammer: $0,8 - 1$`], l: r`$2 \cdot (0,8 - 1) = 2 \cdot (-0,2) = -0,4$. Negativ, weil $p$ zu klein ist.`, r: () => (((.8 + 1e-4) - 1) ** 2 - ((.8 - 1e-4) - 1) ** 2) / 2e-4 },
    { id: 'c', e: 1, q: r`Station 2: Wie steil ist die S-Kurve bei $p = 0,8$?`, a: .16, h: [r`$p\,(1-p)$, wie in Einheit 4c.`], l: r`$0,8 \cdot 0,2 = 0,16$`, r: () => { const z = Math.log(4); return (sig(z + 1e-4) - sig(z - 1e-4)) / 2e-4; } },
    { id: 'd', q: r`Jetzt alles zusammen: Station 1 ist $-0,4$, Station 2 ist $0,16$, die Eingabe ist $x = 3$. Wie groß ist die Steigung nach $w$?`, a: -.192, tol: .001, h: ['Einfach alle drei malnehmen.'], l: r`$-0,4 \cdot 0,16 \cdot 3 = -0,192$. Negativ, also wird $w$ größer. Das passt, denn $p$ soll steigen.`, r: () => { const b = Math.log(4), E = w => (sig(w * 3 + b) - 1) ** 2; return (E(1e-4) - E(-1e-4)) / 2e-4; } },
    { id: 'e', q: r`Mach es einmal ganz allein: $w = 0$, $b = 0$, Eingabe $x = 2$, richtig wäre $y = 1$. Wie groß ist die Steigung nach $w$?`, a: -.5, h: [r`Zuerst vorwärts: $z = 0$, also $p = 0,5$.`, r`Station 1: $2 \cdot (0,5 - 1) = -1$. Station 2: $0,5 \cdot 0,5 = 0,25$.`, r`Dann mal $x = 2$.`], l: r`$-1 \cdot 0,25 \cdot 2 = -0,5$. Das ist genau die erste Zahl aus dem Bild oben.`, r: () => { const E = w => (sig(w * 2) - 1) ** 2, h = 1e-5; return (E(h) - E(-h)) / 2 / h; } },
    { id: 'f', q: r`Ein Neuron ist sich extrem sicher und liegt trotzdem falsch: $p = 0,999$, richtig wäre $y = 0$. Wie schnell lernt es?`, o: ['Sehr schnell, der Fehler ist ja riesig.', 'Sehr langsam, weil die S-Kurve dort fast flach ist.'], a: 1, h: [r`Wie groß ist $p\,(1-p)$ bei $0,999$?`], l: r`Station 2 ist nur etwa $0,001$. Weil alles malgenommen wird, ist auch die Steigung winzig. Das ist ein echtes Problem, und in Einheit 19 löst du es.` },
    { id: 'k', k: 1, q: r`Dasselbe Neuron ($w = 0$, $b = 0$, $x = 2$, $y = 1$) macht einen Lernschritt mit $\eta = 2$. Wie groß ist seine Ausgabe $p$ danach? Für $\sigma$ darfst du den Taschenrechner nehmen.`, a: 1 / (1 + Math.exp(-2.5)), tol: .006, h: [r`Die Steigung nach $w$ ist $-0,5$. Nach $b$ fehlt nur das $x$, also $-0,25$.`, r`Neu: $w = 0 + 2 \cdot 0,5 = 1$ und $b = 0 + 2 \cdot 0,25 = 0,5$.`, r`$z = 1 \cdot 2 + 0,5 = 2,5$`], l: r`$w = 1$, $b = 0,5$, $z = 2,5$ und $p = \frac{1}{1 + e^{-2,5}} \approx 0,924$. Ein einziger Schritt, und aus „keine Ahnung“ wird „ziemlich sicher“.`, r: () => { const g = 2 * (.5 - 1) * .25; return sig((0 - 2 * g * 2) * 2 + (0 - 2 * g)); } }
  ]
});
