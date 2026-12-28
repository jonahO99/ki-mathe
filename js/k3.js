kapitel(3, 'Neuronale Netze');
const relu = z => Math.max(0, z);
const co = t => t.replace(/~/g, '`');

einheit({
  t: 'Warum Geraden nicht reichen', kurz: 'ReLU', l: 'Ein einfacher Knick macht aus vielen Geraden jede beliebige Form. Ohne ihn wäre jedes Netz nutzlos.',
  p: r`Die gestrichelte Linie ist das Ziel: ein kleines Dach. Mit einer Geraden kommst du da nie hin.

Du hast drei Neuronen. Jedes liefert eine Linie, die erst flach ist und dann an einem **Knick** (bei −1, 0 und 1) losläuft. Mit den Reglern bestimmst du, wie stark jede nach oben oder unten zieht. Die Beere-Linie ist die Summe aller drei. Triff das Dach.`,
  fig: {
    h: 360, x: [-2.6, 2.6], y: [-1.4, 2.4], s: { a: 1.5, b: 0, c: 0 }, ctl: [['a', 'Neuron 1 (Knick bei −1)', -3, 3, .1], ['b', 'Neuron 2 (Knick bei 0)', -3, 3, .1], ['c', 'Neuron 3 (Knick bei 1)', -3, 3, .1]],
    zeig: (g, s) => { g.achsen('x', ''); g.kurve(x => s.a * relu(x + 1), { c: 'apr2', w: 1.6 }); g.kurve(x => s.b * relu(x), { c: 'apr2', w: 1.6 }); g.kurve(x => s.c * relu(x - 1), { c: 'apr2', w: 1.6 }); g.kurve(x => Math.max(0, 1 - Math.abs(x)), { c: 'ink', w: 2, d: '6 6' }); g.kurve(x => s.a * relu(x + 1) + s.b * relu(x) + s.c * relu(x - 1)); [-1, 0, 1].forEach(x => g.pt(x, 0, { r: 5, c: 'apr', s: 'no' })); },
    ziel: ['Ziel: das Dach genau treffen', s => Math.abs(s.a - 1) < .01 && Math.abs(s.b + 2) < .01 && Math.abs(s.c - 1) < .01, 'Geschafft: 1, −2, 1. Aus solchen Dächern lässt sich jede Kurve zusammensetzen, wenn man genug davon hat.']
  },
  f: r`Die beliebteste Knickfunktion heißt **ReLU** und ist denkbar simpel:

$$\text{ReLU}(z) = \max(0,\, z)$$

Negatives wird zu 0, Positives bleibt, wie es ist. Ihre Ableitung ist 0 für negative und 1 für positive $z$.

Ein Netz mit einer versteckten Schicht sieht damit so aus:

$$\vec h = \text{ReLU}(W_1 \vec x + \vec b_1) \qquad \vec y = W_2 \vec h + \vec b_2$$

- $\vec h$ heißt **versteckte Schicht** (englisch hidden), weil man sie von außen nicht sieht.
- Jedes Neuron darin steuert einen Knick bei.
- Funktionen wie ReLU oder $\sigma$ heißen **Aktivierungsfunktionen**.

Moderne Sprachmodelle nehmen meist geglättete Verwandte der ReLU, etwa GELU oder SiLU. Die Idee bleibt: Unter null fast nichts, darüber fast unverändert.`,
  her: [
    [r`Lass die ReLU weg und setz zwei Schichten direkt ineinander: $\vec y = W_2(W_1 \vec x + \vec b_1) + \vec b_2$. Multipliziere aus.`, r`$$\vec y = \underbrace{W_2 W_1}_{W}\,\vec x + \underbrace{W_2 \vec b_1 + \vec b_2}_{\vec b}$$

Das ist wieder nur **eine** Schicht mit einer anderen Matrix. Auch 100 Schichten ohne Knick fallen zu einer einzigen zusammen. Der Knick dazwischen verhindert genau das.`],
    [r`Wie entsteht das Dach aus 1, −2, 1? Verfolge die Steigung von links nach rechts.`, r`Jedes Neuron ändert ab seinem Knick die **Steigung**:

- links von −1: Steigung 0
- ab −1: $+1$, also Steigung 1
- ab 0: $-2$ dazu, also Steigung $-1$
- ab 1: $+1$ dazu, also wieder 0

Die Gewichte sind nichts anderes als Steigungsänderungen.`],
    [r`Warum kann man damit jede vernünftige Kurve annähern?`, r`Leg viele schmale Dächer nebeneinander und gib jedem die Höhe, die die Kurve dort hat. Dazwischen verbinden sie sich zu geraden Stücken. Je mehr Neuronen, desto feiner die Stücke.

Das ist der Kern des **universellen Approximationssatzes**. Er sagt, dass es passende Gewichte gibt. Er sagt nicht, dass das Training sie auch findet.`]
  ],
  merk: [['ReLU', r`\text{ReLU}(z) = \max(0, z)`, 'Der Knick zwischen den Schichten.'], ['Netz mit versteckter Schicht', r`\vec y = W_2\,\text{ReLU}(W_1 \vec x + \vec b_1) + \vec b_2`, 'Ohne ReLU wäre es nur eine einzige Schicht.']],
  a: [
    { g: R => { const w = [nz(R, -3, 3), nz(R, -3, 3)], x = [nz(R, -3, 3), nz(R, -3, 3)], b = nz(R, -4, 4), z = w[0] * x[0] + w[1] * x[1] + b; return { q: r`Ein ReLU-Neuron hat $\vec w = (${w.join(';\\,')})$ und $b = ${b}$. Was gibt es für $\vec x = (${x.join(';\\,')})$ aus?`, a: relu(z), l: r`$z = ${w[0] * x[0]} + (${w[1] * x[1]}) + (${b}) = ${z}$, also $\max(0, ${z}) = ${relu(z)}$.` }; }, q: '', h: ['Erst ganz normal das Skalarprodukt plus Verschiebung.', 'Ist das Ergebnis negativ, kommt 0 heraus.'] },
    { q: r`Zwei Schichten ohne Aktivierung: $h = 3x + 2$ und $y = -2h + 5$. Als eine einzige Schicht geschrieben ist das $y = wx + b$. Gib $w$ und $b$ an.`, a: [-6, 1], h: [r`Setz $h$ in die zweite Gleichung ein.`], l: r`$y = -2(3x + 2) + 5 = -6x + 1$`, r: () => { const f = x => -2 * (3 * x + 2) + 5; return [f(1) - f(0), f(0)]; } },
    { q: r`„Genau eins von beiden“ (XOR) kann kein einzelnes Neuron. Ein Netz schafft es: $h_1 = \text{ReLU}(a + b)$, $h_2 = \text{ReLU}(a + b - 1)$, Ausgabe $h_1 - 2h_2$. Berechne die Ausgaben für $(a;b) = (0;0),\ (1;0),\ (1;1)$.`, a: [0, 1, 0], h: [r`Für $(1;1)$: $h_1 = 2$ und $h_2 = 1$.`], l: r`$(0;0)$: $0 - 0 = 0$. $(1;0)$: $1 - 0 = 1$. $(1;1)$: $2 - 2 = 0$. Dass einfache Neuronen das nicht konnten, hat um 1970 die Begeisterung für neuronale Netze stark gebremst.`, r: () => [[0, 0], [1, 0], [1, 1]].map(([a, b]) => relu(a + b) - 2 * relu(a + b - 1)) },
    { k: 1, q: r`Bau ein Dach, das bei $x = 2$ startet, bei $x = 4$ die Höhe 3 erreicht und bei $x = 6$ wieder auf 0 ist. Die drei Neuronen haben ihre Knicke bei 2, 4 und 6. Welche Gewichte brauchst du?`, a: [1.5, -3, 1.5], h: ['Welche Steigung hat das Dach zwischen 2 und 4?', r`Steigung $\frac{3}{2}$. Danach muss sie auf $-\frac32$ wechseln.`, 'Am Ende muss die Steigung wieder 0 sein.'], l: r`Steigungen: $0 \to 1,5 \to -1,5 \to 0$. Die Änderungen sind $+1,5$, $-3$ und $+1,5$. Probe bei $x = 7$: $1,5 \cdot 5 - 3 \cdot 3 + 1,5 \cdot 1 = 0$, stimmt.`, r: () => { const s = [0, 3 / 2, -3 / 2, 0]; return [s[1] - s[0], s[2] - s[1], s[3] - s[2]]; } }
  ]
});

einheit({
  t: 'Rückwärts durch das Netz', kurz: 'Rückwärts rechnen', l: 'Backpropagation ist die Kettenregel, geschickt sortiert. Ein Durchgang liefert alle Ableitungen auf einmal.',
  p: r`Eine Rechnung als Fließband: $w$ mal $x$, plus $b$, Abstand zum Ziel $y$, quadriert. Oben stehen die Werte, die **vorwärts** nach rechts fließen.

Unten in Beere steht, wie stark sich der Verlust ändert, wenn man genau diese Stelle ein bisschen erhöht. Diese Zahlen entstehen von **rechts nach links**. Dreh an den Reglern und suche eine Einstellung, bei der alle Beere-Zahlen links null werden.`,
  fig: {
    h: 300, s: { w: 1, x: 2, b: .5, y: 1 }, ctl: [['w', 'w', -3, 3, .1], ['x', 'x', -3, 3, .1], ['b', 'b', -3, 3, .1], ['y', 'Ziel y', -3, 3, .1]],
    zeig: (g, s) => {
      const m = s.w * s.x, z = m + s.b, d = z - s.y, L = d * d, W = g.W, k = Math.min(1, W / 760), X = [.07, .3, .53, .75, .94].map(q => q * W), r2 = 25 * k + 5;
      const kn = (x, y, o, v, gr) => { g.pt(x, y, { r: r2, c: 'w' }); g.text(x, y, o, { a: 'middle', dy: 6, fs: 19 * Math.max(.8, k), se: 1 }); if (v != null) g.text(x, y, zahl(v, 1), { a: 'middle', dy: -r2 - 8, b: 1 }); if (gr != null) g.text(x, y, zahl(gr, 1), { a: 'middle', dy: r2 + 20, c: 'acc', b: 1 }); };
      const p = (a, b, c, e) => { const l = Math.hypot(c - a, e - b), u = (c - a) / l, v = (e - b) / l; g.pfeil(a + u * (r2 + 3), b + v * (r2 + 3), c - u * (r2 + 3), e - v * (r2 + 3), { w: 1.6, c: 'mut' }); };
      p(X[0], 70, X[1], 105); p(X[0], 190, X[1], 105); p(X[1], 105, X[2], 145); p(X[1], 240, X[2], 145); p(X[2], 145, X[3], 145); p(X[3], 145, X[4], 145);
      kn(X[0], 70, 'w', s.w, 2 * d * s.x); kn(X[0], 190, 'x', s.x, 2 * d * s.w); kn(X[1], 105, '·', m, 2 * d); kn(X[1], 240, 'b', s.b, 2 * d); kn(X[2], 145, '+', z, 2 * d); kn(X[3], 145, '−y', d, 2 * d); kn(X[4], 145, '²', L, 1);
    },
    ziel: ['Ziel: Ableitungen nach w, x und b alle null, mit w und x ungleich null', s => Math.abs(s.w * s.x + s.b - s.y) < .001 && s.w && s.x, 'Geschafft. Der Verlust ist 0, es gibt nichts mehr zu verbessern, also verschwinden alle Gradienten.']
  },
  f: r`Zerleg jede Rechnung in winzige Schritte. Jeder Schritt kennt nur seine **eigene, lokale** Ableitung:

| Schritt | Ergebnis | nach links weitergeben |
| Plus | $a + b$ | Gradient an beide unverändert |
| Mal | $a \cdot b$ | an $a$: mal $b$, an $b$: mal $a$ |
| Quadrat | $a^2$ | mal $2a$ |
| ReLU | $\max(0,a)$ | mal 1, wenn $a>0$, sonst 0 |

**Regel:** Was von rechts ankommt, mal lokale Ableitung, weiter nach links.

$$\frac{\partial L}{\partial a} = \frac{\partial L}{\partial \text{Ausgang}} \cdot \frac{\partial \text{Ausgang}}{\partial a}$$

Wird ein Wert an mehreren Stellen benutzt, **addieren** sich die Gradienten, die zu ihm zurückkommen.

Das Verfahren heißt **Backpropagation**, Rückwärtsausbreitung. Ganz rechts startet man mit 1, denn $\frac{\partial L}{\partial L} = 1$.`,
  her: [
    [r`Rechne das Fließband $L = (wx + b - y)^2$ einmal ganz normal mit der Kettenregel. Was ist $\frac{\partial L}{\partial w}$ und was $\frac{\partial L}{\partial b}$?`, r`Mit $d = wx + b - y$: 

$$\frac{\partial L}{\partial w} = 2d \cdot x \qquad \frac{\partial L}{\partial b} = 2d \cdot 1$$

Der Faktor $2d$ kommt in beiden vor. Wer rückwärts rechnet, rechnet ihn nur **einmal** aus und reicht ihn weiter.`],
    [r`Woher kommt die Regel „Gradienten addieren“? Nimm $L = a \cdot a$ und tu so, als wären es zwei verschiedene Eingänge.`, r`Der Mal-Schritt schickt an den ersten Eingang „mal $a$“ und an den zweiten ebenfalls „mal $a$“. Beide sind dieselbe Variable, also zusammen $a + a = 2a$. Das ist die bekannte Ableitung von $a^2$.`],
    [r`Alternative: Man wackelt an jedem Gewicht einzeln und schaut, wie sich $L$ ändert. Wie viele Durchgänge kostet das bei einer Milliarde Gewichten, und wie viele kostet Backpropagation?`, r`Einzeln wackeln: eine Milliarde Durchgänge durch das Netz, für einen einzigen Lernschritt.

Rückwärts: **ein** Durchgang vorwärts und **einer** zurück, der grob doppelt so viel Arbeit macht. Danach kennt man alle Milliarden Ableitungen.

Ohne diesen Trick gäbe es keine großen KIs.`]
  ],
  merk: [['Backpropagation', r`\frac{\partial L}{\partial a} = \frac{\partial L}{\partial o} \cdot \frac{\partial o}{\partial a}`, 'Was von rechts kommt, mal lokale Ableitung. Bei Verzweigungen addieren.']],
  a: [
    { g: R => { const a = nz(R, -5, 5), b = nz(R, -5, 5), G = nz(R, -4, 4); return { q: r`Ein Mal-Schritt hat die Eingänge $a = ${a}$ und $b = ${b}$. Von rechts kommt der Gradient $${G}$. Was geht an $a$, was an $b$?`, a: [G * b, G * a], l: r`An $a$: $${G} \cdot (${b}) = ${G * b}$. An $b$: $${G} \cdot (${a}) = ${G * a}$. Mal vertauscht die Eingänge.` }; }, q: '', h: [r`$\frac{\partial (ab)}{\partial a} = b$`] },
    { g: R => { const w = nz(R, -3, 3), x = nz(R, 1, 4), b = nz(R, -3, 3), y = nz(R, -5, 5), d = w * x + b - y; return { q: r`$L = (wx + b - y)^2$ mit $w = ${w},\ x = ${x},\ b = ${b},\ y = ${y}$. Berechne $\frac{\partial L}{\partial w}$ und $\frac{\partial L}{\partial b}$.`, a: [2 * d * x, 2 * d], l: r`$d = ${w * x} + (${b}) - (${y}) = ${d}$. Damit $2d \cdot x = ${2 * d * x}$ und $2d = ${2 * d}$.` }; }, q: '', h: [r`Rechne zuerst vorwärts bis $d = wx + b - y$.`, r`Dann $2d$ einmal ausrechnen und weiterreichen.`] },
    { q: r`Ein ReLU-Neuron bekommt für **alle** Trainingsbeispiele ein negatives $z$. Was passiert mit seinen Gewichten?`, o: ['Sie werden schnell größer.', 'Sie lernen nichts mehr, der Gradient ist immer 0.', 'Sie werden automatisch neu ausgelost.'], a: 1, h: ['Welche lokale Ableitung hat ReLU links vom Knick?'], l: 'Links vom Knick ist die Ableitung 0, also kommt nie ein Gradient bei den Gewichten an. Man sagt, das Neuron ist „tot“. Auch deshalb benutzt man heute oft geglättete Varianten.' },
    { k: 1, q: r`$L = (a \cdot b + a)^2$ mit $a = 2$ und $b = 3$. Achtung, $a$ wird zweimal benutzt. Berechne $\frac{\partial L}{\partial a}$ und $\frac{\partial L}{\partial b}$, rückwärts Schritt für Schritt.`, a: [64, 32], h: [r`Vorwärts: $ab = 6$, plus $a$ ist 8, Quadrat 64.`, r`Vor dem Quadrat ist der Gradient $2 \cdot 8 = 16$. Das Plus reicht ihn an beide Seiten weiter.`, r`An $a$ kommen zwei Beiträge an: $16 \cdot b$ über das Mal und $16$ direkt.`], l: r`$\frac{\partial L}{\partial a} = 16 \cdot 3 + 16 = 64$ und $\frac{\partial L}{\partial b} = 16 \cdot 2 = 32$.`, r: () => { const L = (a, b) => (a * b + a) ** 2, h = 1e-5; return [(L(2 + h, 3) - L(2 - h, 3)) / 2 / h, (L(2, 3 + h) - L(2, 3 - h)) / 2 / h]; } }
  ]
});

const N12 = { W1: [[1, -1], [.5, 2]], W2: [2, -1] };
const netz12 = (W1, W2, x, y) => { const z = W1.map(w => w[0] * x[0] + w[1] * x[1]), h = z.map(relu), o = W2[0] * h[0] + W2[1] * h[1], d = 2 * (o - y), dh = W2.map(w => d * w), dz = dh.map((v, i) => z[i] > 0 ? v : 0); return { z, h, o, L: (o - y) ** 2, d, dz, G2: h.map(v => d * v), G1: dz.map(v => x.map(q => v * q)) }; };
einheit({
  t: 'Backpropagation von Hand', kurz: 'Backpropagation', l: 'Einmal komplett selbst gerechnet: vorwärts, rückwärts, Gewichte ändern. Danach ist es kein Zauber mehr.',
  p: r`Ein vollständiges Mini-Netz: zwei Eingaben, zwei ReLU-Neuronen, eine Ausgabe. Es soll für die Eingabe $(2;\,1)$ den Zielwert treffen.

Schwarz stehen die Werte, in Beere die Gradienten. Drück ein paar Mal auf „Lernschritt“ und beobachte, wie der Verlust fällt. Was passiert mit den Beere-Zahlen, wenn das Netz fast am Ziel ist?`,
  fig: {
    h: 330, s: { W1: [[1, -1], [.5, 2]], W2: [2, -1], y: 3, n: 0 }, ctl: [['y', 'Ziel y', -4, 6, .5]],
    knopf: [['Lernschritt', s => { const e = netz12(s.W1, s.W2, [2, 1], s.y), l = .02; s.W1 = s.W1.map((z, i) => z.map((w, j) => w - l * e.G1[i][j])); s.W2 = s.W2.map((w, i) => w - l * e.G2[i]); s.n++; }], ['Zurücksetzen', s => { s.W1 = [[1, -1], [.5, 2]]; s.W2 = [2, -1]; s.n = 0; }]],
    zeig: (g, s) => { const e = netz12(s.W1, s.W2, [2, 1], s.y), x = [2, 1], A = Math.min(60, g.W * .08), B = g.W * .48, C = g.W - Math.min(70, g.W * .1), Y = [95, 235]; x.forEach((v, j) => s.W1.forEach((z, i) => { g.linie(A, Y[j], B, Y[i], { c: z[j] > 0 ? 'mut' : 'apr', w: 1 + Math.abs(z[j]) * 1.5 }); const t = i === j ? .5 : .27; g.kasten(A + (B - A) * t - 22, Y[j] + (Y[i] - Y[j]) * t - 13, 44, 25, { f: 'var(--bg)' }); g.text(A + (B - A) * t, Y[j] + (Y[i] - Y[j]) * t, zahl(z[j], 2), { a: 'middle', dy: 5, fs: 14 }); })); s.W2.forEach((w, i) => { g.linie(B, Y[i], C, 165, { c: w > 0 ? 'mut' : 'apr', w: 1 + Math.abs(w) * 1.5 }); g.kasten((B + C) / 2 - 22, (Y[i] + 165) / 2 - 13, 44, 25, { f: 'var(--bg)' }); g.text((B + C) / 2, (Y[i] + 165) / 2, zahl(w, 2), { a: 'middle', dy: 5, fs: 14 }); }); const k = (x, y, v, gr) => { g.pt(x, y, { c: 'w', r: 27 }); g.text(x, y, zahl(v, 1), { a: 'middle', dy: 5, b: 1 }); if (gr != null) g.text(x, y, zahl(gr, 1), { a: 'middle', dy: 48, c: 'acc', b: 1 }); }; x.forEach((v, j) => k(A, Y[j], v)); e.h.forEach((v, i) => k(B, Y[i], v, e.dz[i])); k(C, 165, e.o, e.d); },
    aus: s => { const e = netz12(s.W1, s.W2, [2, 1], s.y); return `Verlust <big>${zahl(e.L, 3)}</big> nach ${s.n} Schritten`; }
  },
  f: r`Für eine Schicht $\vec z = W\vec x + \vec b$ mit $\vec h = \text{ReLU}(\vec z)$ lautet der Rückweg in Matrixform:

**1. Der Fehler an der Schicht.** Von rechts kommt $\frac{\partial L}{\partial \vec h}$. Durch den Knick hindurch:

$$\vec\delta = \frac{\partial L}{\partial \vec h} \odot \text{ReLU}'(\vec z)$$

Das Zeichen $\odot$ heißt: Eintrag mal Eintrag. Wo $z \le 0$ war, wird es 0.

**2. Gradient der Gewichte.** Jedes Gewicht $w_{ij}$ verbindet Eingabe $j$ mit Neuron $i$:

$$\frac{\partial L}{\partial w_{ij}} = \delta_i \cdot x_j \qquad\text{als Matrix:}\qquad \frac{\partial L}{\partial W} = \vec\delta\, \vec x^{\,T}$$

**3. Weiter nach links.**

$$\frac{\partial L}{\partial \vec x} = W^T \vec\delta$$

Das kleine $T$ heißt **transponiert**: Zeilen und Spalten tauschen. Vorwärts verteilt $W$ die Eingaben auf die Neuronen, rückwärts sammelt $W^T$ die Fehler an denselben Leitungen wieder ein.`,
  her: [
    [r`Warum ist $\frac{\partial L}{\partial w_{ij}} = \delta_i x_j$?`, r`$w_{ij}$ kommt nur in **einer** Zeile vor: $z_i = \dots + w_{ij} x_j + \dots$. Also ist $\frac{\partial z_i}{\partial w_{ij}} = x_j$. Mal dem, was von rechts kommt, nämlich $\delta_i$. Fertig.

Merksatz: Ein Gewicht lernt viel, wenn seine Eingabe groß **und** der Fehler an seinem Neuron groß ist.`],
    [r`Und warum taucht beim Weitergeben $W^T$ auf?`, r`Die Eingabe $x_j$ fließt in **alle** Neuronen, also addieren sich die Beiträge:

$$\frac{\partial L}{\partial x_j} = \sum_i w_{ij}\,\delta_i$$

Hier läuft die Summe über den **ersten** Index, also über die Spalte $j$ von $W$. Spalten von $W$ sind Zeilen von $W^T$. Deshalb $W^T \vec\delta$.`],
    [r`Jetzt mit Zahlen: $W_1 = ${Mx([[1, -1], [.5, 2]])}$, Ausgabegewichte $(2;\,-1)$, Eingabe $(2;\,1)$, Ziel $y = 3$. Rechne zuerst vorwärts.`, r`$\vec z = (2 - 1;\ 1 + 2) = (1;\,3)$. Beide positiv, also $\vec h = (1;\,3)$.

Ausgabe: $2 \cdot 1 - 1 \cdot 3 = -1$. Verlust: $(-1 - 3)^2 = 16$.`],
    [r`Und jetzt rückwärts bis zu den Gradienten von $W_1$.`, r`Am Ausgang: $2 \cdot (-1 - 3) = -8$.

Ausgabegewichte: $-8 \cdot (1;\,3) = (-8;\,-24)$.

Zurück zu den Neuronen: $\vec\delta = -8 \cdot (2;\,-1) = (-16;\,8)$.

Gradient von $W_1$: $${Mx([['-16 \\cdot 2', '-16 \\cdot 1'], ['8 \\cdot 2', '8 \\cdot 1']])} = ${Mx([[-32, -16], [16, 8]])}$

Vergleiche mit den Beere-Zahlen in der Grafik. Genau das passiert in jedem Trainingsschritt, nur mit größeren Tabellen.`]
  ],
  merk: [['Gradient einer Schicht', r`\frac{\partial L}{\partial W} = \vec\delta\,\vec x^{\,T}`, 'Fehler am Neuron mal Eingabe.'], ['Fehler weitergeben', r`\frac{\partial L}{\partial \vec x} = W^T \vec\delta`, 'Dieselben Leitungen, rückwärts.']],
  a: [
    { g: R => { const d = [nz(R, -4, 4), nz(R, -4, 4)], x = [nz(R, -4, 4), nz(R, -4, 4)]; return { q: r`Der Fehler an zwei Neuronen ist $\vec\delta = (${d.join(';\\,')})$, die Eingabe war $\vec x = (${x.join(';\\,')})$. Wie lautet der Gradient der $2 \times 2$-Gewichtsmatrix? Zeilenweise angeben.`, a: [d[0] * x[0], d[0] * x[1], d[1] * x[0], d[1] * x[1]], l: r`$${Mx([[d[0] * x[0], d[0] * x[1]], [d[1] * x[0], d[1] * x[1]]])}$` }; }, q: '', h: [r`Eintrag in Zeile $i$, Spalte $j$: $\delta_i \cdot x_j$.`] },
    { g: R => { const W = [[nz(R, -3, 3), nz(R, -3, 3)], [nz(R, -3, 3), nz(R, -3, 3)]], d = [nz(R, -3, 3), nz(R, -3, 3)]; const a = [W[0][0] * d[0] + W[1][0] * d[1], W[0][1] * d[0] + W[1][1] * d[1]]; return { q: r`$W = ${Mx(W)}$ und $\vec\delta = (${d.join(';\\,')})$. Was kommt an den beiden Eingängen als Gradient an?`, a, l: r`$W^T\vec\delta = ${Mx([[W[0][0], W[1][0]], [W[0][1], W[1][1]]])}${V(...d)} = ${V(...a)}$` }; }, q: '', h: [r`Gesucht ist $W^T \vec\delta$.`, r`Für den ersten Eingang: erste **Spalte** von $W$ mal $\vec\delta$.`] },
    { q: r`Du setzt alle Gewichte eines Netzes zu Beginn auf genau 0. Was passiert beim Training mit einem Netz wie oben?`, o: ['Es lernt besonders sauber.', 'Es lernt etwas langsamer.', 'Der Gradient der ersten Schicht ist 0, sie lernt nichts.'], a: 2, h: [r`Der Fehler an den versteckten Neuronen ist $W_2^T$ mal irgendwas.`], l: r`Mit $W_2 = 0$ kommt an der versteckten Schicht der Gradient 0 an, und mit $W_1 = 0$ ist auch $\vec h = 0$, also bekommt $W_2$ ebenfalls nichts. Deshalb startet man mit kleinen **Zufallszahlen**.` },
    { k: 1, q: r`Dasselbe Netz ($W_1 = ${Mx([[1, -1], [.5, 2]])}$, Ausgabegewichte $(2;\,-1)$), aber mit der Eingabe $\vec x = (1;\,2)$ und Ziel $y = 0$. Rechne vorwärts und rückwärts: Wie lautet der Gradient von $W_1$, zeilenweise?`, a: [0, 0, 9, 18], h: [r`$\vec z = (1 - 2;\ 0,5 + 4) = (-1;\ 4,5)$. Was macht ReLU daraus?`, r`$\vec h = (0;\ 4,5)$, Ausgabe $-4,5$, Gradient am Ausgang $2 \cdot (-4,5) = -9$.`, r`$\frac{\partial L}{\partial \vec h} = (-18;\,9)$, aber das erste Neuron ist ausgeschaltet.`], l: r`$\vec\delta = (0;\,9)$ und damit $\vec\delta\,\vec x^T = ${Mx([[0, 0], [9, 18]])}$. Das ausgeschaltete Neuron lernt aus diesem Beispiel nichts.`, r: () => { const f = W => netz12(W, N12.W2, [1, 2], 0).L, h = 1e-6, o = []; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const p = N12.W1.map(z => [...z]), m = N12.W1.map(z => [...z]); p[i][j] += h; m[i][j] -= h; o.push((f(p) - f(m)) / 2 / h); } return o; } }
  ]
});

const AG = `// Ein Knoten merkt sich seinen Wert w, seinen Gradienten g
// und eine Funktion, die den Gradienten nach links weitergibt.
function knoten(w, eltern = [], zurueck = () => {}) {
  return { w, g: 0, eltern, zurueck };
}
function plus(a, b) {
  const o = knoten(a.w + b.w, [a, b]);
  o.zurueck = () => { a.g += o.g; b.g += o.g; };
  return o;
}`;
const AGMAL = `
function mal(a, b) {
  const o = knoten(a.w * b.w, [a, b]);
  o.zurueck = () => { a.g += b.w * o.g; b.g += a.w * o.g; };
  return o;
}`;
const AGR = `
function rueckwaerts(ende) {
  const reihe = [], besucht = new Set();
  const sammle = k => {
    if (besucht.has(k)) return;
    besucht.add(k);
    k.eltern.forEach(sammle);
    reihe.push(k);              // erst die Eltern, dann der Knoten
  };
  sammle(ende);
  ende.g = 1;
  for (const k of reihe.reverse()) k.zurueck();
}`;
einheit({
  t: 'Eigene Ableitungsmaschine', kurz: 'Autograd', l: 'Rund 30 Zeilen Code, die jede Rechnung automatisch ableiten. So arbeiten auch die großen Werkzeuge.',
  p: r`Diese kleine Maschine leitet $L = (a \cdot b + a)^2$ ganz von selbst ab, ohne dass jemand die Ableitung hingeschrieben hat.

Zum Vergleich steht daneben die Wackelprobe: Man erhöht $a$ um ein Tausendstel und schaut, wie stark sich $L$ ändert. Verändere $a$ und $b$ und prüfe, ob beide immer übereinstimmen.`,
  fig: {
    h: 270, s: { a: 2, b: 1 }, ctl: [['a', 'a', -3, 3, .1], ['b', 'b', -3, 3, .1]],
    zeig: (g, s) => { const L = (a, b) => (a * b + a) ** 2, u = s.a * s.b + s.a, ga = 2 * u * (s.b + 1), gb = 2 * u * s.a, h = .001, na = (L(s.a + h, s.b) - L(s.a - h, s.b)) / 2 / h, nb = (L(s.a, s.b + h) - L(s.a, s.b - h)) / 2 / h, m = Math.max(1, ...[ga, gb].map(Math.abs)); g.text(0, 22, 'Gradient nach a', { b: 1 }); g.balken([['Maschine', Math.abs(ga) / m, zahl(ga, 2)], ['Wackeln', Math.abs(na) / m, zahl(na, 2)]], { y: 32, h: 38 }); g.text(0, 152, 'Gradient nach b', { b: 1 }); g.balken([['Maschine', Math.abs(gb) / m, zahl(gb, 2)], ['Wackeln', Math.abs(nb) / m, zahl(nb, 2)]], { y: 162, h: 38 }); },
    aus: s => `L = <big>${zahl((s.a * s.b + s.a) ** 2, 2)}</big>`,
    ziel: ['Ziel: Finde a und b, beide ungleich 0, bei denen beide Gradienten 0 sind.', s => s.a !== 0 && s.b !== 0 && Math.abs(s.a * s.b + s.a) < 1e-9, 'Gefunden: Bei b = −1 ist die Klammer null, also auch der Verlust und alle Gradienten.']
  },
  f: co(r`Die Idee: Während man vorwärts rechnet, baut man nebenbei eine Kette aus **Knoten**. Jeder weiß, aus wem er entstanden ist und wie er einen Gradienten zurückreicht.

~~~
${AG}
~~~

Drei Dinge zum Lesen:

- ~a.w~ heißt: der Eintrag ~w~ des Knotens ~a~.
- ~() => { ... }~ ist eine Funktion, die erst **später** ausgeführt wird, nämlich beim Rückweg.
- ~+=~ statt ~=~, weil sich Gradienten bei mehrfach benutzten Werten addieren.

Am Ende geht man alle Knoten von hinten nach vorn durch und ruft ihr ~zurueck~ auf:

~~~
${AGR.trim()}
~~~

Dieses Prinzip heißt **Autograd**. Werkzeuge wie PyTorch und JAX machen dasselbe, nur mit ganzen Matrizen statt einzelner Zahlen.`),
  her: [
    [r`Warum muss man die Knoten rückwärts in genau dieser Reihenfolge abarbeiten?`, r`Ein Knoten darf seinen Gradienten erst weitergeben, wenn er **vollständig** ist, also wenn alle, die ihn benutzt haben, schon ihren Beitrag geliefert haben. Die Reihenfolge „erst alle Eltern, dann der Knoten“, umgedreht, garantiert das.`],
    [co(r`Was gehört in den Rückweg von ~mal(a, b)~?`), co(r`Die lokale Ableitung nach $a$ ist $b$. Also bekommt $a$: Wert von $b$ mal Gradient des Ergebnisses. In Code: ~a.g += b.w * o.g~, und für $b$ genauso mit vertauschten Rollen.`)],
    [r`Wie prüfst du, ob deine Maschine richtig ableitet, ohne die Ableitung zu kennen?`, r`Mit der Wackelprobe:

$$f'(a) \approx \frac{f(a + h) - f(a - h)}{2h} \quad\text{mit kleinem } h$$

Sie ist langsam, aber unbestechlich. Entwickler benutzen sie als Test für jeden neuen Baustein. Auch die Lösungen in dieser App wurden so geprüft.`]
  ],
  merk: [['Wackelprobe', r`f'(a) \approx \frac{f(a+h) - f(a-h)}{2h}`, 'Langsam, aber gut zum Prüfen.']],
  a: [
    { q: co(r`Fülle den Rückweg des Mal-Knotens aus.`), code: { start: AG + `
function mal(a, b) {
  const o = knoten(a.w * b.w, [a, b]);
  o.zurueck = () => { a.g += ___; b.g += ___; };
  return o;
}
// zum Testen: ein Mal-Knoten, der den Gradienten 10 bekommt
function probe(x, y) {
  const a = knoten(x), b = knoten(y), o = mal(a, b);
  o.g = 10; o.zurueck();
  return [a.g, b.g];
}`, loesung: AG + AGMAL + `
function probe(x, y) {
  const a = knoten(x), b = knoten(y), o = mal(a, b);
  o.g = 10; o.zurueck();
  return [a.g, b.g];
}`, tests: [['probe(2, 3)', [30, 20]], ['probe(-1, 4)', [40, -10]]] }, h: [r`Lokale Ableitung mal das, was von rechts kommt.`, 'Von rechts kommt `o.g`. Der Wert des anderen Eingangs ist `b.w`.'], l: 'Jeder Eingang bekommt den Wert des anderen, mal Gradient des Ergebnisses.' },
    { q: co(r`Jetzt alles zusammen. Bau mit ~plus~ und ~mal~ die Rechnung $L = (a \cdot b + a)^2$. Ein Quadrat ist einfach ein Knoten mal sich selbst.`), code: { start: AG + AGMAL + AGR + `
function test(x, y) {
  const a = knoten(x), b = knoten(y);
  const s = ___;          // a mal b, plus a
  const L = ___;          // s im Quadrat
  rueckwaerts(L);
  return [L.w, a.g, b.g];
}`, loesung: AG + AGMAL + AGR + `
function test(x, y) {
  const a = knoten(x), b = knoten(y);
  const s = plus(mal(a, b), a);
  const L = mal(s, s);
  rueckwaerts(L);
  return [L.w, a.g, b.g];
}`, tests: [['test(2, 3)', [64, 64, 32]], ['test(1, 1)', [4, 8, 4]]] }, h: ['Funktionen darf man ineinanderstecken: `plus(..., a)`.', 'Innen steht `mal(a, b)`.', 'Das Quadrat: `mal(s, s)`.'], l: 'Der erste Test ist genau der Knacker aus der letzten Rechen-Einheit: 64 und 32. Diesmal hat es die Maschine gemacht.' },
    { q: r`Wackelprobe von Hand: $f(a) = a^3$ an der Stelle $a = 2$ mit $h = 0,1$. Was liefert $\frac{f(a+h) - f(a-h)}{2h}$?`, a: 12.01, tol: .002, h: [r`$2,1^3 = 9,261$ und $1,9^3 = 6,859$`], l: r`$\frac{9,261 - 6,859}{0,2} = 12,01$. Die echte Ableitung ist $3a^2 = 12$. Selbst mit grobem $h$ liegt man nur um $h^2 = 0,01$ daneben.`, r: () => (2.1 ** 3 - 1.9 ** 3) / .2 },
    { k: 1, q: co(r`Der Maschine fehlt noch der Knick. Schreib ~relu(a)~ komplett selbst, nach dem Vorbild von ~plus~. Tipp: ~Math.max(0, x)~ gibt es fertig, und ~(x > 0 ? 1 : 0)~ bedeutet „1, falls $x > 0$, sonst 0“.`), code: { start: AG + AGMAL + AGR + `
function relu(a) {
  // hier ist deine Bühne
}

function neuron(w, x, b) {
  const W = knoten(w), X = knoten(x), B = knoten(b);
  const o = relu(plus(mal(W, X), B));
  rueckwaerts(o);
  return [o.w, W.g, B.g];
}`, loesung: AG + AGMAL + AGR + `
function relu(a) {
  const o = knoten(Math.max(0, a.w), [a]);
  o.zurueck = () => { a.g += (a.w > 0 ? 1 : 0) * o.g; };
  return o;
}

function neuron(w, x, b) {
  const W = knoten(w), X = knoten(x), B = knoten(b);
  const o = relu(plus(mal(W, X), B));
  rueckwaerts(o);
  return [o.w, W.g, B.g];
}`, tests: [['neuron(2, 3, 1)', [7, 3, 1]], ['neuron(-2, 3, 1)', [0, 0, 0]]] }, h: ['Drei Zeilen: Knoten anlegen, `zurueck` festlegen, Knoten zurückgeben.', 'Der Knoten: `knoten(Math.max(0, a.w), [a])`. Die eckigen Klammern enthalten die Eltern.', 'Der Rückweg: `a.g += (a.w > 0 ? 1 : 0) * o.g`.'], l: 'Mit plus, mal und relu kannst du jedes ReLU-Netz bauen und automatisch ableiten. Ein echter Meilenstein.' }
  ]
});

const TAL2 = { f: (x, y) => .5 * (.12 * x * x + 2.4 * y * y), g: (x, y) => [.12 * x, 2.4 * y] };
const laufe = (art, e, n) => { let x = -4.5, y = 1.8, m = [0, 0], v = [0, 0]; const P = [[x, y]]; for (let t = 1; t <= n; t++) { const g = TAL2.g(x, y); if (art === 0) { x -= e * g[0]; y -= e * g[1]; } else if (art === 1) { m = m.map((q, i) => .9 * q + .1 * g[i]); x -= e * 2.5 * m[0]; y -= e * 2.5 * m[1]; } else { m = m.map((q, i) => .9 * q + .1 * g[i]); v = v.map((q, i) => .99 * q + .01 * g[i] ** 2); const s = m.map((q, i) => .5 * e * (q / (1 - .9 ** t)) / (Math.sqrt(v[i] / (1 - .99 ** t)) + 1e-8)); x -= s[0]; y -= s[1]; } P.push([Math.max(-9, Math.min(9, x)), Math.max(-6, Math.min(6, y))]); } return P; };
einheit({
  t: 'Schwung und AdamW', kurz: 'AdamW', l: 'Reiner Gradientenabstieg ist zäh. Mit Gedächtnis und eigener Schrittweite pro Gewicht geht es viel schneller.',
  p: r`Ein langes, enges Tal. In der einen Richtung ist es steil, in der anderen fast flach. Drei Verfahren starten am selben Ort:

- **schwarz:** einfacher Gradientenabstieg
- **Aprikose:** mit Schwung
- **Beere:** Adam

Erhöhe die Zahl der Schritte und beobachte, wer sich verzettelt. Probier danach andere Lernraten.`,
  fig: {
    h: 360, x: [-5.4, 2.4], y: [-2.4, 2.4], s: { n: 12, e: .5 }, ctl: [['n', 'Schritte', 0, 60, 1], ['e', 'Lernrate η', .05, 1, .05]],
    zeig: (g, s) => { [.1, .4, 1, 1.9, 3, 4.4].forEach(c => { const P = []; for (let k = 0; k <= 80; k++) { const t = k / 80 * 2 * Math.PI, a = Math.sqrt(2 * c / .12) * Math.cos(t), b = Math.sqrt(2 * c / 2.4) * Math.sin(t); if (a > -5.4 && a < 2.4) P.push([a, b]); } P.sort((p, q) => Math.atan2(p[1], p[0] + 1) - Math.atan2(q[1], q[0] + 1)); g.kurve(x => { const q = 2 * c - .12 * x * x; return q >= 0 ? Math.sqrt(q / 2.4) : NaN; }, { c: 'line', w: 1.4 }); g.kurve(x => { const q = 2 * c - .12 * x * x; return q >= 0 ? -Math.sqrt(q / 2.4) : NaN; }, { c: 'line', w: 1.4 }); }); ['ink', 'apr', 'acc'].forEach((c, i) => { const P = laufe(i, s.e, s.n); g.weg(P, { c, w: 2 }); P.forEach((q, k) => g.pt(...q, { c, r: k === P.length - 1 ? 7 : 2.5, s: 'no' })); }); g.pt(0, 0, { r: 4, c: 'w' }); g.text(0, 0, 'Tal', { dx: 9, dy: 5 }); },
    aus: s => ['einfach', 'Schwung', 'Adam'].map((t, i) => { const q = laufe(i, s.e, s.n).pop(); return `${t}: Fehler ${zahl(TAL2.f(...q), 3)}`; }).join(', ')
  },
  f: r`### Schwung

Statt nur dem aktuellen Gradienten $g$ folgt man einem gleitenden Mittelwert $m$:

$$m \leftarrow \beta_1 m + (1-\beta_1)\, g \qquad w \leftarrow w - \eta\, m$$

Mit $\beta_1 = 0{,}9$ zählt die Vergangenheit zu 90 %. Hin und Her hebt sich auf, eine gleichbleibende Richtung setzt sich durch.

### Adam

Adam merkt sich zusätzlich, wie groß die Gradienten **jedes einzelnen Gewichts** üblicherweise sind:

$$v \leftarrow \beta_2 v + (1-\beta_2)\, g^2$$

und teilt den Schritt durch diese typische Größe:

$$w \leftarrow w - \eta\,\frac{\hat m}{\sqrt{\hat v} + \varepsilon}$$

Flache Richtungen werden so beschleunigt, steile gebremst. $\varepsilon$ ist winzig und verhindert nur das Teilen durch 0. Die Dächer auf $\hat m$ und $\hat v$ korrigieren den Start, das leitest du gleich her.

### AdamW

Das W steht für **Weight Decay**: Jedes Gewicht schrumpft in jedem Schritt um einen winzigen Anteil, $w \leftarrow w - \eta\lambda w$. Was nicht gebraucht wird, verschwindet. AdamW und seine Verwandten sind das Standardwerkzeug beim Training großer Sprachmodelle.`,
  her: [
    [r`$m$ startet bei 0. Alle Gradienten sind gleich, sagen wir $g$. Wie groß ist $m$ nach dem ersten, zweiten und dritten Schritt?`, r`$m_1 = (1-\beta)\,g$

$m_2 = \beta(1-\beta)g + (1-\beta)g = (1-\beta)(1+\beta)\,g = (1-\beta^2)\,g$

$m_3 = \beta(1-\beta^2)g + (1-\beta)g = (1-\beta^3)\,g$

Allgemein $m_t = (1-\beta^t)\,g$.`],
    [r`Eigentlich sollte der Mittelwert $g$ sein. Wie korrigiert man das?`, r`Man teilt durch genau diesen Faktor:

$$\hat m = \frac{m_t}{1 - \beta^t}$$

Am Anfang ist die Korrektur stark (bei $\beta = 0{,}9$ und $t = 1$ mal 10), nach vielen Schritten verschwindet sie, weil $\beta^t$ gegen 0 geht.`],
    [r`Wie groß ist der allererste Adam-Schritt, wenn der Gradient $g = 0{,}0001$ ist? Und wenn $g = 1000$ ist?`, r`Nach der Korrektur ist $\hat m = g$ und $\hat v = g^2$. Also (ohne $\varepsilon$):

$$\eta \cdot \frac{g}{\sqrt{g^2}} = \eta \cdot \frac{g}{|g|} = \pm\,\eta$$

In beiden Fällen genau $\eta$! Adam ist es egal, in welcher Größenordnung die Gradienten liegen. Bei Netzen mit Milliarden sehr verschiedener Gewichte ist das Gold wert.`]
  ],
  merk: [['Schwung', r`m \leftarrow \beta m + (1-\beta)\,g`, 'Gleitender Mittelwert der Gradienten.'], ['Adam', r`w \leftarrow w - \eta\,\frac{\hat m}{\sqrt{\hat v} + \varepsilon}`, 'Jedes Gewicht bekommt seine eigene Schrittweite.']],
  a: [
    { g: R => { const m = nz(R, -5, 5), g2 = nz(R, -9, 9), v = .9 * m + .1 * g2; return { q: r`Der Schwung ist gerade $m = ${m}$, der neue Gradient $g = ${g2}$, dazu $\beta = 0,9$. Wie groß ist $m$ danach?`, a: v, l: r`$0,9 \cdot (${m}) + 0,1 \cdot (${g2}) = ${zahl(v)}$` }; }, q: '', h: [r`$\beta m + (1-\beta) g$`] },
    { q: r`Der Gradient eines Gewichts wechselt in jedem Schritt das Vorzeichen: $+8, -8, +8, -8, \dots$ Was macht Schwung daraus?`, o: ['Große Schritte in beide Richtungen.', 'Kleine Schritte, das Hin und Her hebt sich weitgehend auf.', 'Immer größere Schritte in eine Richtung.'], a: 1, h: ['Was ist der Mittelwert von +8 und −8?'], l: 'Der gleitende Mittelwert bleibt nahe 0. Das ist genau das Zickzack in der steilen Richtung des Tals, das der Schwung beruhigt.' },
    { q: r`Erster Adam-Schritt überhaupt: $w = 5$, Gradient $g = -300$, $\eta = 0,01$. Wo steht $w$ danach? ($\varepsilon$ darfst du weglassen.)`, a: 5.01, tol: .0011, h: ['Wie groß ist der erste Schritt bei Adam immer?', 'Der Gradient ist negativ, also geht es nach oben.'], l: r`$\hat m = -300$, $\sqrt{\hat v} = 300$, Schritt $= 0,01 \cdot (-1)$. Also $w = 5 + 0,01 = 5,01$.`, r: () => { const g = -300, m = .1 * g / .1, v = .001 * g * g / .001; return 5 - .01 * m / Math.sqrt(v); } },
    { k: 1, q: r`Du vergisst die Startkorrektur. Mit $\beta_1 = 0,9$, $\beta_2 = 0,99$ und einem festen Gradienten $g > 0$: Um welchen Faktor weicht der **erste** Schritt $\eta\,\frac{m}{\sqrt v}$ vom richtigen Wert $\eta$ ab?`, a: 1, tol: .001, h: [r`$m_1 = (1 - 0,9)\,g = 0,1\,g$`, r`$v_1 = (1 - 0,99)\,g^2 = 0,01\,g^2$`, r`Vergiss die Wurzel nicht.`], l: r`$\frac{0,1\,g}{\sqrt{0,01\,g^2}} = \frac{0,1}{0,1} = 1$. Überraschung: Bei genau dieser Wahl heben sich beide Fehler im ersten Schritt auf! Mit dem üblichen $\beta_2 = 0,999$ wäre es $\frac{0,1}{\sqrt{0,001}} \approx 3,2$, also ein gut dreimal zu großer erster Schritt. Deshalb die Korrektur.`, r: () => .1 / Math.sqrt(1 - .99) }
  ]
});
