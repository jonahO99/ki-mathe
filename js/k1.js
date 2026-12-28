kapitel(1, 'Lernen heißt bergab');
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
  her: [
    [r`Bei welcher Helligkeit $x$ ist das Neuron unentschieden, also $p = 0{,}5$?`, r`Unentschieden heißt $\sigma(z) = 0{,}5$, und das passiert genau bei $z = 0$. Also:

$$w x + b = 0 \quad\Rightarrow\quad x = -\frac{b}{w}$$

Das ist der **Kipppunkt**. Links davon sagt das Neuron „Tisch“, rechts „Papier“ (wenn $w$ positiv ist).`],
    [r`Was macht $w$ mit der Kurve, wenn der Kipppunkt gleich bleibt?`, r`Schreib $z$ um, indem du $w$ ausklammerst:

$$z = w\left(x + \tfrac{b}{w}\right) = w\,(x - x_{\text{Kipp}})$$

Die Klammer misst den Abstand zum Kipppunkt. $w$ verstärkt diesen Abstand. Bei großem $w$ reicht ein kleiner Schritt nach rechts, und das Neuron ist sich schon sicher: Die Kurve wird steil.`],
    [r`Woher weiß das Neuron beim Selbstlernen, in welche Richtung es $w$ drehen soll?`, r`Aus der **Ableitung**. Der Fehler $E$ hängt von $w$ ab. Ist $E'(w)$ positiv, steigt der Fehler, wenn $w$ wächst, also muss $w$ kleiner werden. Ist $E'(w)$ negativ, ist es umgekehrt.

Das ist schon die ganze Idee hinter dem Training jeder modernen KI. In den nächsten drei Einheiten baust du sie genau zusammen.`]
  ],
  merk: [['Neuron', r`p = \sigma(w x + b)`, 'Gewichten, verschieben, zwischen 0 und 1 pressen.'], ['Kipppunkt', r`x = -\frac{b}{w}`, 'Dort ist das Neuron unentschieden.']],
  a: [
    { g: R => { const w = nz(R, -4, 5), x = nz(R, -3, 4), b = nz(R, -6, 6); return { q: r`Ein Neuron hat $w = ${w}$ und $b = ${b}$. Wie groß ist $z$ für die Eingabe $x = ${x}$?`, a: w * x + b, l: r`$$z = ${w} \cdot (${x}) + (${b}) = ${w * x + b}$$` }; }, q: '', h: [r`Setz in $z = w \cdot x + b$ ein.`, 'Erst das Produkt, dann die Verschiebung dazu.'] },
    { g: R => { const w = nz(R, 1, 5), k = nz(R, -4, 4), b = -w * k; return { q: r`Ein Neuron hat $w = ${w}$ und $b = ${b}$. Bei welchem $x$ ist es genau unentschieden?`, a: k, l: r`$$x = -\frac{b}{w} = -\frac{${b}}{${w}} = ${k}$$` }; }, q: '', h: [r`Unentschieden heißt $z = 0$.`, r`Löse $w x + b = 0$ nach $x$ auf.`] },
    { q: r`Du verdoppelst $w$ **und** $b$. Was passiert mit der Kurve?`, o: ['Sie wandert nach rechts.', 'Der Kipppunkt bleibt, sie wird steiler.', 'Gar nichts.', 'Sie wird flacher.'], a: 1, h: [r`Rechne den Kipppunkt $-\frac{b}{w}$ vorher und nachher aus.`], l: r`$-\frac{2b}{2w} = -\frac{b}{w}$: Der Kipppunkt bleibt. Aber $z$ ist überall doppelt so groß, also ist sich das Neuron überall sicherer. Die Kurve wird steiler.` },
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
    { g: R => { const y = [ganz(R, 1, 6), ganz(R, 1, 6), ganz(R, 1, 6)], d = [nz(R, -3, 3), nz(R, -3, 3), nz(R, -3, 3)], v = y.map((a, i) => a + d[i]), S = d.reduce((a, b) => a + b * b, 0); return { q: r`Wahre Werte: $${y.join(';\\ ')}$. Vorhersagen: $${v.join(';\\ ')}$. Wie groß ist der mittlere quadratische Fehler?`, a: S / 3, l: r`Abstände: $${d.join(';\\ ')}$. Quadriert: $${d.map(x => x * x).join(' + ')} = ${S}$. Geteilt durch 3 ergibt $${zahl(S / 3)}$.` }; }, q: '', h: ['Bilde zuerst für jedes Paar den Abstand.', 'Quadriere jeden Abstand, addiere, teile durch die Anzahl.'] },
    { q: r`Ein einziger Messwert ist völlig falsch notiert und liegt weit weg von allen anderen. Was macht der quadratische Fehler?`, o: ['Er ignoriert ihn, weil es nur einer ist.', 'Er behandelt ihn wie jeden anderen.', 'Er zieht die Gerade stark zu diesem Punkt hin.'], a: 2, h: ['Was passiert mit einem Abstand von 10, wenn du ihn quadrierst?'], l: 'Abstand 10 kostet 100, Abstand 1 kostet 1. Der Ausreißer dominiert die Summe, und die Gerade biegt sich zu ihm hin. Das ist eine echte Schwäche dieses Verlusts.' },
    { q: r`Zwei Punkte: $(1;\,2)$ und $(2;\,3)$. Welches $w$ macht $\hat y = w x$ am besten?`, a: 1.6, h: [r`Benutze $w = \frac{\sum x_i y_i}{\sum x_i^2}$.`, r`Oben steht $1 \cdot 2 + 2 \cdot 3$, unten $1^2 + 2^2$.`], l: r`$$w = \frac{2 + 6}{1 + 4} = \frac{8}{5} = 1,6$$`, r: () => (1 * 2 + 2 * 3) / 5 },
    { k: 1, q: r`Jetzt ganz ohne Steigung: Die Vorhersage ist für alle Punkte dieselbe Zahl, $\hat y = c$. Leite her, welches $c$ den quadratischen Fehler für die Werte $2;\ 3;\ 7;\ 8$ am kleinsten macht. Welche bekannte Größe ist das?`, a: 5, h: [r`$E(c) = \frac14\left[(c-2)^2 + (c-3)^2 + (c-7)^2 + (c-8)^2\right]$. Leite nach $c$ ab.`, r`$E'(c) = \frac24\left[(c-2)+(c-3)+(c-7)+(c-8)\right]$`, r`Null setzen: $4c = 20$.`], l: r`$E'(c) = \frac24 (4c - 20) = 0$ ergibt $c = 5$. Das ist der **Mittelwert**. Der Mittelwert ist also genau die Zahl, die den quadratischen Fehler minimiert.`, r: () => (2 + 3 + 7 + 8) / 4 }
  ]
});

const berg = w => .5 * (w - 2) ** 2 + .6;
einheit({
  t: 'Bergab gehen', l: 'Der Trick, mit dem jede große KI trainiert wird: dem Gefälle folgen, Schritt für Schritt.',
  p: r`Die Kurve zeigt den Fehler $E$ für jedes mögliche Gewicht $w$. Der Punkt steht irgendwo am Hang und sieht nur das Gefälle direkt unter sich, also die Tangente.

Mach ein paar Schritte. Dann dreh die **Lernrate** hoch und beobachte, wie sich die Schritte verändern. Irgendwann geht es schief. Findest du die Stelle?`,
  fig: {
    h: 360, x: [-4, 8], y: [0, 14], s: { w: -3, e: .3, P: [-3] }, ctl: [['e', 'Lernrate η', .05, 2.3, .05]],
    knopf: [['Ein Schritt', s => { s.w = Math.max(-60, Math.min(60, s.w - s.e * (s.w - 2))); s.P.push(s.w); }], ['Zehn Schritte', s => { for (let i = 0; i < 10; i++) { s.w = Math.max(-60, Math.min(60, s.w - s.e * (s.w - 2))); s.P.push(s.w); } }], ['Neu starten', s => { s.w = -3; s.P = [-3]; }]], nach: s => { s.w = -3; s.P = [-3]; },
    zeig: (g, s) => { g.achsen('w', 'E'); g.kurve(berg, { c: 'ink', w: 2.5 }); const m = s.w - 2; if (Math.abs(s.w) < 9) g.kurve(x => berg(s.w) + m * (x - s.w), { von: [s.w - 1.6, s.w + 1.6], c: 'apr', w: 3 }); s.P.slice(-14).forEach((w, i, L) => { if (i) g.linie(L[i - 1], berg(L[i - 1]), w, berg(w), { c: 'acc', w: 1.2, d: '3 4' }); if (Math.abs(w) < 9) g.pt(w, berg(w), { c: i === L.length - 1 ? 'acc' : 'apr2', r: i === L.length - 1 ? 10 : 5, s: 'no' }); }); },
    aus: s => `Schritt ${s.P.length - 1}, w = <big>${Math.abs(s.w) > 50 ? 'aus dem Bild' : zahl(s.w, 3)}</big>`,
    ziel: ['Ziel: Finde eine Lernrate, bei der es bergauf statt bergab geht.', s => s.P.length > 3 && berg(s.w) > berg(-3) + .01, 'Gefunden. Die Schritte sind so groß, dass jeder über das Tal hinausschießt und höher landet als vorher.']
  },
  f: r`Du stehst bei $w$ und kennst die Ableitung $E'(w)$. Ein Schritt bergab ist:

$$w_{\text{neu}} = w - \eta \cdot E'(w)$$

- $E'(w)$ sagt die **Richtung** und wie steil es ist.
- Das **Minus** dreht die Richtung um: Die Ableitung zeigt bergauf, wir wollen bergab.
- $\eta$ (Eta) ist die **Lernrate**: Wie mutig ist ein Schritt?

Das Verfahren heißt **Gradientenabstieg**. Nahe am Tal wird die Ableitung klein, also werden auch die Schritte von selbst kleiner. Man braucht keine Formel für den tiefsten Punkt, nur das Gefälle an der Stelle, an der man gerade steht. Genau deshalb klappt es auch mit Milliarden Gewichten.`,
  her: [
    [r`Prüfe an einem Beispiel, dass das Minus in beiden Hanglagen stimmt: $E(w) = (w-3)^2$, einmal bei $w = 5$, einmal bei $w = 1$.`, r`$E'(w) = 2(w-3)$.

Bei $w = 5$: $E' = 4 > 0$. Neues $w = 5 - 4\eta$, also kleiner, Richtung 3. Gut.

Bei $w = 1$: $E' = -4 < 0$. Neues $w = 1 + 4\eta$, also größer, Richtung 3. Auch gut.`],
    [r`Nimm die Kurve von oben, $E(w) = \frac12 (w-2)^2 + 0{,}6$. Wie weit ist man nach einem Schritt vom Tal entfernt?`, r`$E'(w) = w - 2$, das ist genau der Abstand zum Tal. Nenn ihn $d$. Nach dem Schritt:

$$d_{\text{neu}} = w - \eta\,(w-2) - 2 = (1 - \eta)\, d$$

Jeder Schritt multipliziert den Abstand mit $(1-\eta)$.`],
    [r`Für welche Lernraten kommt man also an, für welche nicht?`, r`Der Abstand schrumpft, wenn $|1-\eta| < 1$, also für $0 < \eta < 2$.

- $\eta = 1$: Faktor 0, ein einziger Sprung genau ins Tal.
- $1 < \eta < 2$: Der Faktor ist negativ, man springt hin und her, kommt aber an.
- $\eta > 2$: Der Abstand wächst mit jedem Schritt. Das Training „explodiert“.

Bei einer steileren Kurve liegt die Grenze niedriger. Weil man die Steilheit bei echten Netzen nicht kennt, ist die Lernrate eine der wichtigsten Einstellungen beim Training.`]
  ],
  merk: [['Gradientenabstieg', r`w_{\text{neu}} = w - \eta \cdot E'(w)`, 'Ein Schritt gegen die Steigung, so weit wie die Lernrate erlaubt.']],
  a: [
    { g: R => { const m = nz(R, -3, 4), w = m + nz(R, -5, 5), e = [.1, .2, .25][ganz(R, 0, 2)], v = w - e * 2 * (w - m); return { q: r`$E(w) = (w - (${m}))^2$. Du stehst bei $w = ${w}$, die Lernrate ist $${zahl(e)}$. Wo stehst du nach einem Schritt?`, a: v, l: r`$E'(${w}) = 2 \cdot (${w - m}) = ${2 * (w - m)}$. Schritt: $${w} - ${zahl(e)} \cdot (${2 * (w - m)}) = ${zahl(v)}$` }; }, q: '', h: [r`Leite zuerst ab: $E'(w) = 2(w - \dots)$.`, r`Dann $w - \eta \cdot E'(w)$.`] },
    { q: r`Der Fehler sinkt erst, springt dann wild hin und her und wird schließlich riesig. Was probierst du zuerst?`, o: ['Die Lernrate verkleinern.', 'Die Lernrate vergrößern.', 'Einfach länger warten.'], a: 0, h: ['Denk an die Kurve oben mit großer Lernrate.'], l: 'Das ist das typische Bild einer zu großen Lernrate: Die Schritte schießen über das Tal hinaus.' },
    { q: r`$E(w) = (w - 7)^2$. Mit welcher Lernrate landest du von **jedem** Startpunkt aus in einem einzigen Schritt genau im Tal?`, a: .5, h: [r`$E'(w) = 2(w-7)$. Wie groß ist der Abstand zum Tal nach einem Schritt?`, r`Der neue Abstand ist $(1 - 2\eta)(w - 7)$.`], l: r`$(1 - 2\eta) = 0$ ergibt $\eta = 0,5$.`, r: () => { const w = 3; return (w - 7) / (2 * (w - 7)); } },
    { k: 1, q: r`$E(w) = 3\,(w-5)^2$. Ab welcher Lernrate entfernt man sich mit jedem Schritt vom Tal? Gib die Grenze an.`, a: 1 / 3, h: [r`$E'(w) = 6\,(w-5)$.`, r`Der Abstand wird pro Schritt mit $(1 - 6\eta)$ multipliziert.`, r`Kritisch wird es bei $1 - 6\eta = -1$.`], l: r`Der Abstand wächst, wenn $|1 - 6\eta| > 1$, also $6\eta > 2$. Die Grenze ist $\eta = \frac13$. Allgemein gilt für $E = a(w-m)^2$ die Grenze $\frac1a$: je steiler das Tal, desto vorsichtiger die Schritte.`, r: () => { let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const e = (lo + hi) / 2; Math.abs((6 - e * 6 * (6 - 5)) - 5) > 1 ? hi = e : lo = e; } return lo; } }
  ]
});

const TAL = (w, b) => .5 * (w - 1) ** 2 + 1.6 * (b + .5) ** 2;
einheit({
  t: 'Viele Regler zugleich', l: 'Echte Netze haben Millionen Regler. Du leitest einfach nach jedem einzeln ab.',
  p: r`Jetzt gibt es zwei Regler, $w$ und $b$. Du schaust von oben auf eine Landschaft: Jede Linie verbindet Orte mit gleichem Fehler, wie auf einer Wanderkarte.

Zieh den Punkt an verschiedene Stellen. Der Pfeil zeigt die Richtung, in die es am steilsten **bergab** geht. In welchem Winkel steht er zu den Höhenlinien? Lass dann den Punkt laufen.`,
  fig: {
    h: 400, gleich: 1, x: [-4, 5], y: [-3, 2.4], s: { w: -3, b: 1.4, P: [[-3, 1.4]], e: .1 }, ctl: [['e', 'Lernrate η', .02, .6, .02]],
    zieh: [[s => [s.w, s.b], (s, x, y) => { s.w = x; s.b = y; s.P = [[x, y]]; }]],
    lauf: ['Laufen lassen', s => { if ((s.t = (s.t || 0) + 1) % 4) return; s.w -= s.e * (s.w - 1); s.b = Math.max(-9, Math.min(9, s.b - s.e * 3.2 * (s.b + .5))); s.P.push([s.w, s.b]); return s.P.length < 90 && TAL(s.w, s.b) > .0004; }], knopf: [['Zurücksetzen', s => { s.w = -3; s.b = 1.4; s.P = [[-3, 1.4]]; }]],
    zeig: (g, s) => { [.15, .6, 1.4, 2.6, 4.2, 6.4, 9, 13].reverse().forEach((c, i) => { const P = []; for (let k = 0; k <= 72; k++) { const t = k / 72 * 2 * Math.PI; P.push([1 + Math.sqrt(2 * c) * Math.cos(t), -.5 + Math.sqrt(c / 1.6) * Math.sin(t)]); } g.weg(P, { zu: 1, c: 'apr2', w: 1.4 }); }); g.pt(1, -.5, { c: 'ink', r: 4 }); g.text(1, -.5, 'Tal', { dx: 9, dy: 5 }); g.weg(s.P, { c: 'acc', w: 2 }); s.P.slice(0, -1).forEach(q => g.pt(...q, { r: 3, c: 'acc', s: 'no' })); const gw = s.w - 1, gb = 3.2 * (s.b + .5), l = Math.hypot(gw, gb); if (l > .1) g.pfeil(s.w, s.b, s.w - gw * .28, s.b - gb * .28, { c: 'ink' }); g.pt(s.w, s.b, { c: 'acc', r: 11, s: 'no' }); g.text(5, -3, 'w', { a: 'end', dy: 22, c: 'mut' }); g.text(-4, 2.4, 'b', { dx: -20, dy: 12, c: 'mut' }); },
    aus: s => `Fehler <big>${zahl(TAL(s.w, s.b), 3)}</big>, Ableitung nach w: ${zahl(s.w - 1)}, nach b: ${zahl(3.2 * (s.b + .5))}`
  },
  f: r`Hängt der Fehler von mehreren Zahlen ab, leitest du nach jeder **einzeln** ab und tust so, als wären alle anderen fest. Das heißt **partielle Ableitung**, geschrieben mit einem runden $\partial$:

$$\frac{\partial E}{\partial w} \qquad \frac{\partial E}{\partial b}$$

Alle zusammen, als Liste geschrieben, heißen **Gradient**:

$$\nabla E = \left(\frac{\partial E}{\partial w};\ \frac{\partial E}{\partial b}\right)$$

Der Gradient zeigt in die Richtung des steilsten Anstiegs. Er steht immer **senkrecht** auf den Höhenlinien, denn entlang einer Höhenlinie ändert sich der Fehler gar nicht. Also gehst du dagegen, für alle Regler im selben Moment:

$$w \leftarrow w - \eta\,\frac{\partial E}{\partial w} \qquad b \leftarrow b - \eta\,\frac{\partial E}{\partial b}$$

Bei einem Sprachmodell ist diese Liste viele Milliarden Zahlen lang. Die Rechnung für jede einzelne ist trotzdem nur das hier.`,
  her: [
    [r`Zum Warmwerden: $E(w, b) = w^2 b + 3b$. Wie lauten die beiden partiellen Ableitungen?`, r`Nach $w$: $b$ ist eine feste Zahl, also $\frac{\partial E}{\partial w} = 2wb$. Der Teil $3b$ enthält kein $w$ und fällt weg.

Nach $b$: $w^2$ ist fest, also $\frac{\partial E}{\partial b} = w^2 + 3$.`],
    [r`Jetzt das Neuron aus Einheit 1. Zuerst brauchst du die Ableitung der S-Kurve $\sigma(z) = (1 + e^{-z})^{-1}$. Kettenregel! (Vorweg aus Einheit 15: $e^x$ ist seine eigene Ableitung.)`, r`Äußere Funktion $u^{-1}$, innere $u = 1 + e^{-z}$ mit $u' = -e^{-z}$:

$$\sigma'(z) = -u^{-2} \cdot (-e^{-z}) = \frac{e^{-z}}{(1+e^{-z})^2}$$

Das lässt sich zerlegen:

$$= \underbrace{\frac{1}{1+e^{-z}}}_{\sigma} \cdot \underbrace{\frac{e^{-z}}{1+e^{-z}}}_{1-\sigma} = \sigma(z)\,(1-\sigma(z))$$

Wer $p = \sigma(z)$ schon ausgerechnet hat, bekommt die Ableitung geschenkt: $p\,(1-p)$.`],
    [r`Der Fehler für einen Punkt ist $E = (p - y)^2$ mit $p = \sigma(z)$ und $z = wx + b$. Wie lautet $\frac{\partial E}{\partial w}$?`, r`Drei Funktionen ineinander, also dreimal Kettenregel:

$$\frac{\partial E}{\partial w} = \underbrace{2(p-y)}_{\text{Fehler nach } p} \cdot \underbrace{p(1-p)}_{p \text{ nach } z} \cdot \underbrace{x}_{z \text{ nach } w}$$`],
    [r`Und nach $b$?`, r`Nur der letzte Faktor ändert sich, denn $z = wx + b$ nach $b$ abgeleitet ist 1:

$$\frac{\partial E}{\partial b} = 2(p-y) \cdot p(1-p)$$

Diese zwei Zeilen sind alles, was das Neuron in Einheit 1 beim Selbstlernen gerechnet hat, gemittelt über alle Punkte. Fast alles ist in beiden Formeln gleich. Dieses Wiederverwenden wird in Einheit 11 zur wichtigsten Idee überhaupt.`]
  ],
  merk: [['Gradient', r`\nabla E = \left(\frac{\partial E}{\partial w};\ \frac{\partial E}{\partial b}\right)`, 'Alle partiellen Ableitungen als Liste. Zeigt bergauf.'], ['Ableitung der S-Kurve', r`\sigma'(z) = \sigma(z)\,(1 - \sigma(z))`, 'Höchstens 0,25, und zwar bei z = 0.']],
  a: [
    { g: R => { const a = nz(R, 2, 4), c = nz(R, 1, 5), w = nz(R, -3, 3), b = nz(R, -3, 3); return { q: r`$E(w,b) = ${a}w^2 + ${c}\,w\,b$. Berechne an der Stelle $w = ${w}$, $b = ${b}$ zuerst $\frac{\partial E}{\partial w}$, dann $\frac{\partial E}{\partial b}$.`, a: [2 * a * w + c * b, c * w], l: r`$\frac{\partial E}{\partial w} = ${2 * a}w + ${c}b = ${2 * a * w + c * b}$ und $\frac{\partial E}{\partial b} = ${c}w = ${c * w}$` }; }, q: '', h: [r`Beim Ableiten nach $w$ ist $b$ eine ganz normale Zahl.`, r`Beim Ableiten nach $b$ fällt der Teil ohne $b$ weg.`] },
    { q: r`Ein Neuron ist sich schon extrem sicher: $p = 0,999$. Die Wahrheit ist aber $y = 0$. Wie schnell lernt es mit dem quadratischen Fehler aus dieser Einheit?`, o: ['Sehr schnell, der Fehler ist ja riesig.', r`Sehr langsam, weil $p(1-p)$ fast null ist.`, 'Gar nicht mehr, der Gradient ist exakt null.'], a: 1, h: [r`Setz $p = 0,999$ in $2(p-y) \cdot p(1-p)$ ein.`], l: r`$p(1-p) \approx 0,001$. Der Gradient ist winzig, obwohl das Neuron völlig falschliegt. Das ist ein echtes Problem, und in Einheit 19 löst du es: Mit der Kreuzentropie verschwindet genau dieser Faktor.` },
    { q: r`Ein Neuron mit $w = 0$, $b = 0$ sieht $x = 2$, richtig wäre $y = 1$. Wie groß ist $\frac{\partial E}{\partial w}$?`, a: -.5, h: [r`Zuerst vorwärts: $z = 0$, also $p = 0,5$.`, r`$2(p-y) \cdot p(1-p) \cdot x$`], l: r`$2 \cdot (0,5 - 1) \cdot 0,5 \cdot 0,5 \cdot 2 = -0,5$. Negativ, also wird $w$ größer. Das passt: Bei positivem $x$ soll $p$ steigen.`, r: () => { const E = w => (sig(w * 2) - 1) ** 2, h = 1e-5; return (E(h) - E(-h)) / 2 / h; } },
    { k: 1, q: r`Dasselbe Neuron ($w = 0$, $b = 0$, $x = 2$, $y = 1$) macht einen Lernschritt mit $\eta = 2$. Wie groß ist seine Ausgabe $p$ danach? Du darfst $\sigma$ mit dem Taschenrechner ausrechnen.`, a: 1 / (1 + Math.exp(-2.5)), tol: .006, h: [r`$\frac{\partial E}{\partial w} = -0,5$ kennst du. Für $b$ fehlt nur der Faktor $x$.`, r`Neu: $w = 0 + 2 \cdot 0,5 = 1$ und $b = 0 + 2 \cdot 0,25 = 0,5$.`, r`$z = 1 \cdot 2 + 0,5 = 2,5$`], l: r`$w = 1$, $b = 0,5$, $z = 2,5$ und $p = \frac{1}{1 + e^{-2,5}} \approx 0,924$. Ein einziger Schritt, und aus „keine Ahnung“ (0,5) wird „ziemlich sicher“ (0,92).`, r: () => { const g = 2 * (.5 - 1) * .25; return sig((0 - 2 * g * 2) * 2 + (0 - 2 * g)); } }
  ]
});
