kapitel(3, 'Neuronale Netze');
const relu = z => Math.max(0, z);
const co = t => t.replace(/~/g, '`');

einheit({
  v: 2, t: 'Der Knick: ReLU', kurz: 'ReLU', l: 'Die einfachste Funktion der KI: Negatives wird null, alles andere bleibt.',
  p: r`Die S-Kurve aus Einheit 1 kennst du. Große Netze benutzen lieber etwas noch Einfacheres: eine Linie mit einem **Knick**.

Dreh an $w$ und $b$. Was verändert die Steigung, was verschiebt den Knick?`,
  fig: {
    h: 320, x: [-4, 4], y: [-1, 5], s: { w: 1, b: 0 }, ctl: [['w', 'Gewicht w', -3, 3, .5], ['b', 'Verschiebung b', -3, 3, .5]],
    zeig: (g, s) => { g.achsen('x', ''); g.skala([-3, -2, -1, 1, 2, 3], [1, 2, 3, 4]); g.kurve(x => s.w * x + s.b, { c: 'mut', w: 1.5, d: 1 }); g.kurve(x => relu(s.w * x + s.b)); if (s.w) g.pt(-s.b / s.w, 0, { r: 7, c: 'apr', s: 'no' }); },
    aus: s => s.w ? `Der Knick liegt bei x = <big>${zahl(-s.b / s.w, 1)}</big>` : 'Ohne Gewicht gibt es keinen Knick.',
    ziel: ['Ziel: Knick bei x = 2, rechts davon Steigung 1', s => s.w === 1 && s.b === -2, r`Genau. Der Knick liegt immer dort, wo $wx + b = 0$ ist, wie der Kipppunkt aus Einheit 1.`]
  },
  z: [[r`\max(0, z)`, 'die größere der beiden Zahlen 0 und z'], [r`\text{ReLU}`, 'der Name dieser Funktion, gesprochen „Relu“']],
  f: r`$$\text{ReLU}(z) = \max(0,\, z)$$

In Worten: Ist $z$ negativ, kommt 0 heraus. Ist $z$ positiv, kommt $z$ selbst heraus.

| $z$ | −5 | −1 | 0 | 2 | 7 |
| ReLU | 0 | 0 | 0 | 2 | 7 |

Ein Neuron rechnet damit wie immer zuerst $z = w x + b$ und schickt das Ergebnis dann durch ReLU statt durch die S-Kurve.

Funktionen, die am Ende eines Neurons stehen, heißen **Aktivierungsfunktionen**. ReLU und die S-Kurve sind zwei davon.`,
  b: r`Ein Neuron mit $w = 2$, $b = -5$ und ReLU.

- Eingabe $x = 4$: $z = 2 \cdot 4 - 5 = 3$. Positiv, also Ausgabe **3**.
- Eingabe $x = 1$: $z = 2 \cdot 1 - 5 = -3$. Negativ, also Ausgabe **0**.`,
  her: [
    [r`Welche Steigung hat ReLU links vom Knick und welche rechts?`, r`Links ist die Linie flach: Steigung 0. Rechts ist sie die Gerade $z$ selbst: Steigung 1. Mehr Ableitung gibt es hier nicht.`],
    [r`Die S-Kurve wird ganz außen fast flach (Einheit 4c). Warum ist ReLU da besser?`, r`Rechts vom Knick bleibt die Steigung immer 1, egal wie groß $z$ wird. Das Neuron kann also weiterlernen, auch wenn es sich sehr sicher ist.`]
  ],
  merk: [['ReLU', r`\text{ReLU}(z) = \max(0, z)`, 'Negatives wird 0, Positives bleibt.']],
  a: [
    { id: 'n1', e: 1, q: r`Was ist $\text{ReLU}(-3)$?`, a: 0, h: ['Ist die Zahl negativ?'], l: 'Negativ, also 0.', r: () => relu(-3) },
    { id: 'n2', e: 1, q: r`Ein Neuron mit ReLU hat $w = 3$ und $b = -4$. Was gibt es für $x = 2$ aus?`, a: 2, h: [r`Zuerst $z = 3 \cdot 2 - 4$.`], l: r`$z = 2$, positiv, also bleibt es 2.`, r: () => relu(3 * 2 - 4) },
    { id: 'n3', q: r`Dasselbe Neuron ($w = 3$, $b = -4$). Ab welchem $x$ kommt etwas anderes als 0 heraus? Gib den Knick an.`, a: 4 / 3, h: [r`Löse $3x - 4 = 0$.`], l: r`$x = \frac43 \approx 1,33$`, r: () => 4 / 3 },
    { id: 'o10_0', g: R => { const w = [nz(R, -3, 3), nz(R, -3, 3)], x = [nz(R, -3, 3), nz(R, -3, 3)], b = nz(R, -4, 4), z = w[0] * x[0] + w[1] * x[1] + b; return { q: r`Ein ReLU-Neuron hat $\vec w = (${w.join(';\\,')})$ und $b = ${b}$. Was gibt es für $\vec x = (${x.join(';\\,')})$ aus?`, a: relu(z), l: r`$z = ${w[0] * x[0]} + (${w[1] * x[1]}) + (${b}) = ${z}$, also $\max(0, ${z}) = ${relu(z)}$.` }; }, q: '', h: ['Erst ganz normal das Skalarprodukt plus Verschiebung.', 'Ist das Ergebnis negativ, kommt 0 heraus.'] },
    { id: 'n4', k: 1, q: r`Ein Neuron mit ReLU soll bis $x = 3$ genau 0 ausgeben und bei $x = 5$ den Wert 8. Gib $w$ und $b$ an.`, a: [4, -12], h: ['Von 3 bis 5 steigt es um 8. Welche Steigung ist das?', r`Am Knick gilt $3w + b = 0$.`], l: r`Steigung $\frac82 = 4$, also $w = 4$. Dann $b = -3 \cdot 4 = -12$.`, r: () => [8 / 2, -3 * 8 / 2] }
  ]
});

einheit({
  id: '10b', v: 2, t: 'Aus Knicken wird jede Form', kurz: 'Formen aus Knicken', l: 'Mehrere Neuronen zusammen können Kurven bauen, die keines allein schafft.',
  p: r`Die gestrichelte Linie ist das Ziel: ein kleines Dach. Du hast drei Neuronen. Jedes liefert eine Linie, die an ihrem Knick losläuft (bei −1, 0 und 1).

Die Regler bestimmen, wie stark jede zieht. Die dicke Linie ist die Summe. Fang mit Neuron 1 an und arbeite dich nach rechts.`,
  fig: {
    h: 360, x: [-2.6, 2.6], y: [-1.4, 2.4], s: { a: 1.5, b: 0, c: 0 }, ctl: [['a', 'Neuron 1 (Knick bei −1)', -3, 3, .1], ['b', 'Neuron 2 (Knick bei 0)', -3, 3, .1], ['c', 'Neuron 3 (Knick bei 1)', -3, 3, .1]],
    zeig: (g, s) => { g.achsen('x', ''); g.kurve(x => s.a * relu(x + 1), { c: 'apr2', w: 1.6 }); g.kurve(x => s.b * relu(x), { c: 'apr2', w: 1.6 }); g.kurve(x => s.c * relu(x - 1), { c: 'apr2', w: 1.6 }); g.kurve(x => Math.max(0, 1 - Math.abs(x)), { c: 'ink', w: 2, d: '6 6' }); g.kurve(x => s.a * relu(x + 1) + s.b * relu(x) + s.c * relu(x - 1)); [-1, 0, 1].forEach(x => g.pt(x, 0, { r: 5, c: 'apr', s: 'no' })); },
    ziel: ['Ziel: das Dach genau treffen', s => Math.abs(s.a - 1) < .01 && Math.abs(s.b + 2) < .01 && Math.abs(s.c - 1) < .01, 'Geschafft: 1, −2, 1. Aus solchen Dächern lässt sich jede Kurve zusammensetzen, wenn man genug davon hat.']
  },
  z: [['h', 'die Ausgabe eines Neurons in der Mitte des Netzes (h wie „hidden“, versteckt)'], ['y', 'das Endergebnis des Netzes']],
  f: r`Ein kleines Netz arbeitet in zwei Schritten:

1. Mehrere Neuronen mit ReLU rechnen jeweils ihr $h$ aus. Sie heißen **versteckte Schicht**, weil man sie von außen nicht sieht.
2. Am Ausgang wird jedes $h$ mit einem Gewicht malgenommen und alles addiert.

$$y = w_1 h_1 + w_2 h_2 + w_3 h_3$$

Jedes Neuron steuert **einen Knick** bei. Ein Knick ändert die Steigung. Mit genug Knicken lässt sich jede Kurve nachbauen, so wie ein Kreis auf dem Bildschirm aus vielen kurzen Strichen besteht.`,
  b: r`Das Dach aus dem Bild hat die Gewichte 1, −2, 1. Verfolge die Steigung von links nach rechts:

- Bis −1: noch kein Neuron aktiv, Steigung 0
- Ab −1 kommt $+1$ dazu: Steigung 1, es geht hoch
- Ab 0 kommt $-2$ dazu: $1 - 2 = -1$, es geht runter
- Ab 1 kommt $+1$ dazu: $-1 + 1 = 0$, wieder flach`,
  her: [
    [r`Warum braucht man den Knick überhaupt? Setz zwei Neuronen **ohne** ReLU hintereinander: $h = 2x + 1$ und $y = 3h + 4$.`, r`Einsetzen: $y = 3\,(2x + 1) + 4 = 6x + 7$. Das ist wieder nur eine Gerade. Das zweite Neuron war umsonst.`],
    [r`Und wenn man 100 Schichten ohne Knick hintereinandersetzt?`, r`Immer noch eine Gerade. Erst der Knick zwischen den Schichten sorgt dafür, dass mehr Schichten auch mehr können.`]
  ],
  merk: [['Netz mit versteckter Schicht', r`\vec y = W_2\,\text{ReLU}(W_1 \vec x + \vec b_1) + \vec b_2`, 'Schicht, Knick, Schicht. Ohne Knick wäre es nur eine Gerade.']],
  a: [
    { id: 'n1', e: 1, q: r`Zwei versteckte Neuronen liefern $h_1 = 3$ und $h_2 = 2$. Die Gewichte am Ausgang sind $4$ und $-1$. Was ist $y$?`, a: 10, h: [r`$4 \cdot 3 + (-1) \cdot 2$`], l: r`$12 - 2 = 10$`, r: () => 4 * 3 - 2 },
    { id: 'n2', e: 1, q: r`Eine Linie hat die Steigung 2. An einem Knick kommt ein Neuron mit Gewicht $-3$ dazu. Welche Steigung hat sie danach?`, a: -1, h: ['Das Gewicht wird zur Steigung addiert.'], l: r`$2 - 3 = -1$`, r: () => 2 - 3 },
    { id: 'o10_1', q: r`Zwei Schichten ohne Aktivierung: $h = 3x + 2$ und $y = -2h + 5$. Als eine einzige Schicht geschrieben ist das $y = wx + b$. Gib $w$ und $b$ an.`, a: [-6, 1], h: [r`Setz $h$ in die zweite Gleichung ein.`], l: r`$y = -2(3x + 2) + 5 = -6x + 1$`, r: () => { const f = x => -2 * (3 * x + 2) + 5; return [f(1) - f(0), f(0)]; } },
    { id: 'o10_2', q: r`„Genau eins von beiden“ (XOR) kann kein einzelnes Neuron. Ein Netz schafft es: $h_1 = \text{ReLU}(a + b)$, $h_2 = \text{ReLU}(a + b - 1)$, Ausgabe $h_1 - 2h_2$. Berechne die Ausgaben für $(a;b) = (0;0),\ (1;0),\ (1;1)$.`, a: [0, 1, 0], h: [r`Für $(1;1)$: $h_1 = 2$ und $h_2 = 1$.`], l: r`$(0;0)$: $0 - 0 = 0$. $(1;0)$: $1 - 0 = 1$. $(1;1)$: $2 - 2 = 0$. Dass einfache Neuronen das nicht konnten, hat um 1970 die Begeisterung für neuronale Netze stark gebremst.`, r: () => [[0, 0], [1, 0], [1, 1]].map(([a, b]) => relu(a + b) - 2 * relu(a + b - 1)) },
    { id: 'o10_3', k: 1, q: r`Bau ein Dach, das bei $x = 2$ startet, bei $x = 4$ die Höhe 3 erreicht und bei $x = 6$ wieder auf 0 ist. Die drei Neuronen haben ihre Knicke bei 2, 4 und 6. Welche Gewichte brauchst du?`, a: [1.5, -3, 1.5], h: ['Welche Steigung hat das Dach zwischen 2 und 4?', r`Steigung $\frac{3}{2}$. Danach muss sie auf $-\frac32$ wechseln.`, 'Am Ende muss die Steigung wieder 0 sein.'], l: r`Steigungen: $0 \to 1,5 \to -1,5 \to 0$. Die Änderungen sind $+1,5$, $-3$ und $+1,5$. Probe bei $x = 7$: $1,5 \cdot 5 - 3 \cdot 3 + 1,5 \cdot 1 = 0$, stimmt.`, r: () => { const s = [0, 3 / 2, -3 / 2, 0]; return [s[1] - s[0], s[2] - s[1], s[3] - s[2]]; } }
  ]
});

einheit({
  v: 2, t: 'Rückwärts rechnen', l: 'Wie erfährt ein Gewicht ganz vorn im Netz, dass hinten etwas falsch war? Der Fehler wird zurückgereicht.',
  p: r`Zwei Zahlen werden erst malgenommen, dann kommt $c$ dazu. Oben steht das normale Ergebnis.

Unten in Beere steht für jede Stelle: **Wenn diese Zahl um 1 größer wäre, um wie viel stiege das Ergebnis?** Diese Zahl heißt Gradient. Verändere $a$ und beobachte den Gradienten von $b$.`,
  fig: {
    h: 270, s: { a: 3, b: 2, c: 4 }, ctl: [['a', 'a', -5, 5, 1], ['b', 'b', -5, 5, 1], ['c', 'c', -5, 5, 1]],
    zeig: (g, s) => { const W = g.W, X = [.1, .45, .85].map(q => q * W), k = (x, y, o, v, gr) => { g.pt(x, y, { r: 27, c: 'w' }); g.text(x, y, o, { a: 'middle', dy: 6, fs: 19, se: 1 }); g.text(x, y, String(v).replace('-', '−'), { a: 'middle', dy: -34, b: 1 }); g.text(x, y, String(gr).replace('-', '−'), { a: 'middle', dy: 47, c: 'acc', b: 1 }); }, p = (a, b, c, d) => { const l = Math.hypot(c - a, d - b), u = (c - a) / l, v = (d - b) / l; g.pfeil(a + u * 30, b + v * 30, c - u * 30, d - v * 30, { w: 1.6, c: 'mut' }); }; p(X[0], 45, X[1], 90); p(X[0], 160, X[1], 90); p(X[1], 90, X[2], 135); p(X[1], 215, X[2], 135); k(X[0], 45, 'a', s.a, s.b); k(X[0], 160, 'b', s.b, s.a); k(X[1], 90, '·', s.a * s.b, 1); k(X[1], 215, 'c', s.c, 1); k(X[2], 135, '+', s.a * s.b + s.c, 1); },
    ziel: ['Ziel: Der Gradient von b soll 5 oder −5 sein.', s => Math.abs(s.a) === 5, 'Genau: Der Gradient von b ist immer der Wert von a.']
  },
  z: [['L', 'das Endergebnis, meistens der Fehler (L wie „Loss“, Verlust)'], [r`\frac{\partial L}{\partial a}`, 'der Gradient von a: wie stark sich L ändert, wenn a wächst']],
  f: r`Jede große Rechnung besteht aus kleinen Schritten. Man fängt hinten an und reicht den Gradienten Schritt für Schritt nach vorn. Für zwei Schritte brauchst du nur diese Regeln:

| Schritt | Was nach vorn weitergereicht wird |
| **Plus** | Beide bekommen den Gradienten unverändert. |
| **Mal** | Jeder bekommt den Gradienten mal **den Wert des anderen**. |

Ganz hinten startet man mit 1.

Dieses Zurückreichen heißt **Backpropagation**. Es ist die Kettenregel, nur ordentlich sortiert.`,
  b: r`$L = a \cdot b + c$ mit $a = 3$, $b = 2$, $c = 4$.

1. Start hinten: Gradient 1.
2. **Plus** reicht die 1 an beide weiter: an $c$ und an das Produkt.
3. **Mal** bekommt die 1. An $a$ geht $1 \cdot b = 2$, an $b$ geht $1 \cdot a = 3$.

Probe: Mit $a = 4$ statt 3 wird $L$ zu 12 statt 10. Zwei mehr, genau wie der Gradient sagt.`,
  her: [
    [r`Warum bekommt beim Malnehmen jeder den Wert des anderen? Leite $a \cdot b$ nach $a$ ab.`, r`$b$ ist dabei eine feste Zahl. Die Ableitung von $a \cdot b$ nach $a$ ist $b$, wie bei $5a$, das abgeleitet 5 ergibt.`],
    [r`Warum reicht das Plus den Gradienten einfach durch?`, r`$a + b$ nach $a$ abgeleitet ist 1. Und mal 1 ändert nichts.`],
    [r`Warum fängt man hinten an und nicht vorn?`, r`Weil man so jede Zwischenzahl nur einmal ausrechnet. Ein einziger Durchgang von hinten nach vorn liefert die Gradienten **aller** Gewichte, auch wenn es Milliarden sind. Ohne diesen Trick gäbe es keine großen KIs.`]
  ],
  merk: [['Zurückreichen beim Mal', r`a \cdot b:\quad a \text{ bekommt } G \cdot b,\quad b \text{ bekommt } G \cdot a`, 'G ist der Gradient, der von hinten kommt. Beim Plus geht G unverändert an beide.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein **Plus** bekommt von hinten den Gradienten 5. Was gibt es an jeden der beiden Eingänge weiter?`, a: 5, h: ['Plus verändert nichts.'], l: 'Beide bekommen 5.', r: () => 5 * 1 },
    { id: 'n2', e: 1, g: R => { const a = ganz(R, 2, 7), b = ganz(R, 2, 7); return { q: r`Ein **Mal** hat die Eingänge $a = ${a}$ und $b = ${b}$. Von hinten kommt der Gradient 1. Was bekommt $a$, was bekommt $b$?`, a: [b, a], l: r`Jeder bekommt den Wert des anderen: $a$ bekommt ${b}, $b$ bekommt ${a}.` }; }, q: '', h: ['Jeder bekommt den Wert des anderen.'] },
    { id: 'o11_0', g: R => { const a = nz(R, -5, 5), b = nz(R, -5, 5), G = nz(R, -4, 4); return { q: r`Ein Mal-Schritt hat die Eingänge $a = ${a}$ und $b = ${b}$. Von rechts kommt der Gradient $${G}$. Was geht an $a$, was an $b$?`, a: [G * b, G * a], l: r`An $a$: $${G} \cdot (${b}) = ${G * b}$. An $b$: $${G} \cdot (${a}) = ${G * a}$. Mal vertauscht die Eingänge.` }; }, q: '', h: [r`$\frac{\partial (ab)}{\partial a} = b$`] },
    { id: 'n3', q: r`$L = a \cdot b + c$ mit $a = 4$, $b = -2$, $c = 1$. Gib die Gradienten von $a$, $b$ und $c$ an.`, a: [-2, 4, 1], h: ['Hinten startest du mit 1. Das Plus reicht sie weiter.', 'Dann kommt das Mal: jeweils der Wert des anderen.'], l: r`$a$ bekommt $b = -2$, $b$ bekommt $a = 4$, $c$ bekommt 1.`, r: () => { const L = (a, b, c) => a * b + c, h = 1e-4; return [(L(4 + h, -2, 1) - L(4 - h, -2, 1)) / 2 / h, (L(4, -2 + h, 1) - L(4, -2 - h, 1)) / 2 / h, (L(4, -2, 1 + h) - L(4, -2, 1 - h)) / 2 / h]; } },
    { id: 'n4', k: 1, q: r`$L = (a + b) \cdot c$ mit $a = 1$, $b = 2$, $c = 5$. Gib die Gradienten von $a$, $b$ und $c$ an.`, a: [5, 5, 3], h: ['Diesmal ist das Mal ganz hinten.', r`Die Klammer ist 3. Sie bekommt den Wert von $c$.`, 'Dann reicht das Plus weiter.'], l: r`$c$ bekommt den Wert der Klammer, 3. Die Klammer bekommt 5, und das Plus reicht die 5 an $a$ und $b$ weiter.`, r: () => { const L = (a, b, c) => (a + b) * c, h = 1e-4; return [(L(1 + h, 2, 5) - L(1 - h, 2, 5)) / 2 / h, (L(1, 2 + h, 5) - L(1, 2 - h, 5)) / 2 / h, (L(1, 2, 5 + h) - L(1, 2, 5 - h)) / 2 / h]; } }
  ]
});

einheit({
  id: '11b', v: 2, t: 'Bis zum Fehler und zurück', l: 'Mit Quadrat und ReLU hast du alle Regeln, die ein echtes Netz braucht.',
  p: r`Jetzt ein ganzes Neuron mit Fehler: $w$ mal $x$, plus $b$, minus Ziel $y$, dann quadrieren.

Oben fließen die Werte nach rechts, unten in Beere die Gradienten nach links. Finde eine Einstellung, bei der alle Gradienten links null sind.`,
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
  z: [['d', r`der Abstand zum Ziel, also $wx + b - y$`], ['L', r`der Fehler, $d^2$`]],
  f: r`Zwei Regeln kommen dazu:

| Schritt | Was nach vorn weitergereicht wird |
| Plus | Gradient unverändert an beide |
| Mal | Gradient mal Wert des anderen |
| **Quadrat** $d^2$ | Gradient mal $2d$ |
| **ReLU** | War der Eingang positiv: unverändert. War er negativ: 0. |

Und noch eine: Wird eine Zahl an **zwei Stellen** benutzt, bekommt sie von beiden etwas zurück. Diese Beiträge werden **addiert**.`,
  b: r`$L = (w x + b - y)^2$ mit $w = 2$, $x = 3$, $b = 1$, $y = 5$.

**Vorwärts:** $2 \cdot 3 = 6$, dann $6 + 1 = 7$, dann $d = 7 - 5 = 2$, dann $L = 4$.

**Rückwärts:**

1. Quadrat: $1 \cdot 2d = 4$
2. Minus $y$ und plus $b$ reichen die 4 weiter. Also bekommt $b$ den Gradienten **4**.
3. Mal: $w$ bekommt $4 \cdot x = 4 \cdot 3 =$ **12**.`,
  her: [
    [r`Woher kommt $2d$?`, r`Die Ableitung von $d^2$ ist $2d$. Mehr steckt nicht dahinter.`],
    [r`Woher kommt die Regel „Gradienten addieren“? Nimm $L = a \cdot a$ und tu so, als wären es zwei verschiedene Eingänge.`, r`Der Mal-Schritt schickt an den ersten Eingang „mal $a$“ und an den zweiten ebenfalls „mal $a$“. Beide sind dieselbe Variable, also zusammen $a + a = 2a$. Das ist die bekannte Ableitung von $a^2$.`],
    [r`Vergleich das mit „So lernt ein Neuron“ aus Einheit 4d. Was ist gleich?`, r`Dort hast du drei Stationen malgenommen: wie weit daneben, wie steil, Eingabe. Das war schon Backpropagation. Jetzt kannst du es für jede beliebige Rechnung.`]
  ],
  merk: [['Backpropagation', r`\frac{\partial L}{\partial a} = \frac{\partial L}{\partial o} \cdot \frac{\partial o}{\partial a}`, 'Was von hinten kommt, mal eigene Ableitung. An zwei Stellen benutzt heißt addieren.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein **Quadrat** hat den Eingang $d = 3$. Von hinten kommt der Gradient 1. Was geht nach vorn weiter?`, a: 6, h: [r`Mal $2d$.`], l: r`$1 \cdot 2 \cdot 3 = 6$`, r: () => (3.001 ** 2 - 2.999 ** 2) / .002 },
    { id: 'n2', e: 1, q: r`Ein **ReLU** hatte den Eingang $-2$. Von hinten kommt der Gradient 8. Was geht nach vorn weiter?`, a: 0, h: ['War der Eingang positiv oder negativ?'], l: 'Negativ, also ist die Linie dort flach. Es geht 0 weiter.', r: () => 8 * (relu(-1.999) - relu(-2.001)) },
    { id: 'n3', g: R => { const w = ganz(R, 1, 3), x = ganz(R, 1, 4), b = ganz(R, 0, 3), d = nz(R, -3, 3), y = w * x + b - d; return { q: r`$L = (wx + b - y)^2$ mit $w = ${w}$, $x = ${x}$, $b = ${b}$, $y = ${y}$. Gib den Gradienten von $w$ und den von $b$ an.`, a: [2 * d * x, 2 * d], l: r`Vorwärts: $d = ${w * x} + ${b} - (${y}) = ${d}$. Rückwärts: $2d = ${2 * d}$ geht an $b$. An $w$ geht $${2 * d} \cdot ${x} = ${2 * d * x}$.` }; }, q: '', h: [r`Rechne zuerst vorwärts bis $d$.`, r`$b$ bekommt $2d$.`, r`$w$ bekommt $2d$ mal den Wert von $x$.`] },
    { id: 'o11_2', q: r`Ein ReLU-Neuron bekommt für **alle** Trainingsbeispiele ein negatives $z$. Was passiert mit seinen Gewichten?`, o: ['Sie werden schnell größer.', 'Sie lernen nichts mehr, der Gradient ist immer 0.', 'Sie werden automatisch neu ausgelost.'], a: 1, h: ['Welche lokale Ableitung hat ReLU links vom Knick?'], l: 'Links vom Knick ist die Ableitung 0, also kommt nie ein Gradient bei den Gewichten an. Man sagt, das Neuron ist „tot“. Auch deshalb benutzt man heute oft geglättete Varianten.' },
    { id: 'o11_3', k: 1, q: r`$L = (a \cdot b + a)^2$ mit $a = 2$ und $b = 3$. Achtung, $a$ wird zweimal benutzt. Berechne $\frac{\partial L}{\partial a}$ und $\frac{\partial L}{\partial b}$, rückwärts Schritt für Schritt.`, a: [64, 32], h: [r`Vorwärts: $ab = 6$, plus $a$ ist 8, Quadrat 64.`, r`Vor dem Quadrat ist der Gradient $2 \cdot 8 = 16$. Das Plus reicht ihn an beide Seiten weiter.`, r`An $a$ kommen zwei Beiträge an: $16 \cdot b$ über das Mal und $16$ direkt.`], l: r`$\frac{\partial L}{\partial a} = 16 \cdot 3 + 16 = 64$ und $\frac{\partial L}{\partial b} = 16 \cdot 2 = 32$.`, r: () => { const L = (a, b) => (a * b + a) ** 2, h = 1e-5; return [(L(2 + h, 3) - L(2 - h, 3)) / 2 / h, (L(2, 3 + h) - L(2, 3 - h)) / 2 / h]; } }
  ]
});

const N12 = { W1: [[1, -1], [.5, 2]], W2: [2, -1] };
const netz12 = (W1, W2, x, y) => { const z = W1.map(w => w[0] * x[0] + w[1] * x[1]), h = z.map(relu), o = W2[0] * h[0] + W2[1] * h[1], d = 2 * (o - y), dh = W2.map(w => d * w), dz = dh.map((v, i) => z[i] > 0 ? v : 0); return { z, h, o, L: (o - y) ** 2, d, dz, G2: h.map(v => d * v), G1: dz.map(v => x.map(q => v * q)) }; };
einheit({
  v: 2, t: 'Ein ganzes Netz vorwärts', l: 'Zwei Eingaben, zwei Neuronen, eine Ausgabe. Rechne ein vollständiges Netz einmal komplett durch.',
  p: r`Das ist ein vollständiges kleines Netz. An den Linien stehen die Gewichte. Links kommen die Eingaben hinein, rechts kommt die Antwort heraus.

Verändere die Eingaben. Wann schaltet sich eines der beiden Neuronen in der Mitte ab?`,
  fig: {
    h: 330, s: { a: 2, b: 1 }, ctl: [['a', 'Eingabe oben', -3, 3, .5], ['b', 'Eingabe unten', -3, 3, .5]],
    zeig: (g, s) => { const e = netz12(N12.W1, N12.W2, [s.a, s.b], 0), x = [s.a, s.b], A = Math.min(60, g.W * .08), B = g.W * .48, C = g.W - Math.min(70, g.W * .1), Y = [85, 235], sch = (x1, y1, w) => { g.kasten(x1 - 22, y1 - 13, 44, 25, { f: 'var(--bg)' }); g.text(x1, y1, zahl(w, 1), { a: 'middle', dy: 5, fs: 14 }); }; x.forEach((v, j) => N12.W1.forEach((z, i) => { g.linie(A, Y[j], B, Y[i], { c: 'mut', w: 1.6 }); const t = i === j ? .5 : .27; sch(A + (B - A) * t, Y[j] + (Y[i] - Y[j]) * t, z[j]); })); N12.W2.forEach((w, i) => { g.linie(B, Y[i], C, 160, { c: 'mut', w: 1.6 }); sch((B + C) / 2, (Y[i] + 160) / 2, w); }); x.forEach((v, j) => { g.pt(A, Y[j], { c: 'w', r: 27 }); g.text(A, Y[j], zahl(v, 1), { a: 'middle', dy: 5, b: 1 }); }); e.h.forEach((v, i) => { g.pt(B, Y[i], { c: v ? 't2' : 'line', r: 27 }); g.text(B, Y[i], zahl(v, 1), { a: 'middle', dy: 5, b: 1 }); }); g.pt(C, 160, { c: 't1', r: 27 }); g.text(C, 160, zahl(e.o, 1), { a: 'middle', dy: 5, b: 1 }); },
    aus: s => { const e = netz12(N12.W1, N12.W2, [s.a, s.b], 0); return `Mitte vor ReLU: ${zahl(e.z[0], 1)} und ${zahl(e.z[1], 1)}, nach ReLU: ${zahl(e.h[0], 1)} und ${zahl(e.h[1], 1)}, Ausgabe <big>${zahl(e.o, 1)}</big>`; },
    ziel: ['Ziel: Beide Neuronen in der Mitte abschalten', s => netz12(N12.W1, N12.W2, [s.a, s.b], 0).z.every(v => v < 0), 'Geschafft. Beide Zwischenwerte sind negativ, ReLU macht daraus 0, und die Ausgabe ist 0.']
  },
  z: [['W_1', 'die Gewichte der ersten Schicht, eine Zeile pro Neuron'], ['W_2', 'die Gewichte am Ausgang'], [r`\vec z`, 'die Zwischenwerte vor dem Knick'], [r`\vec h`, 'dieselben Werte nach dem Knick']],
  f: r`Drei Schritte, die du alle schon kennst:

1. **Erste Schicht:** $\vec z = W_1 \vec x$
2. **Knick:** $\vec h = \text{ReLU}(\vec z)$, jede Zahl einzeln
3. **Ausgabe:** $o = W_2 \cdot \vec h$, ein Skalarprodukt

Die Verschiebungen $\vec b$ lassen wir hier weg, damit es übersichtlich bleibt.

Die Lernenden im Netz sind $W_1$ und $W_2$. Die Eingabe $\vec x$ kommt von außen.`,
  b: r`$W_1 = ${Mx([[1, -1], [.5, 2]])}$, $W_2 = (2;\,-1)$, Eingabe $\vec x = (2;\,1)$

1. Neuron 1: $1 \cdot 2 - 1 \cdot 1 = 1$. Neuron 2: $0{,}5 \cdot 2 + 2 \cdot 1 = 3$.
2. Beide positiv, also bleibt $\vec h = (1;\,3)$.
3. Ausgabe: $2 \cdot 1 + (-1) \cdot 3 = -1$`,
  her: [
    [r`Das Netz sollte 3 sagen, sagt aber −1. Wie groß ist der quadratische Fehler?`, r`$(-1 - 3)^2 = 16$. Diese Zahl soll beim Lernen kleiner werden.`],
    [r`Wie viele Gewichte hat dieses Netz?`, r`4 in $W_1$ und 2 in $W_2$, zusammen 6. Ein großes Sprachmodell hat Milliarden, aber es rechnet nach demselben Muster: Schicht, Knick, Schicht.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Nur Neuron 1: Es hat die Gewichte $(1;\,-1)$. Eingabe $\vec x = (5;\,2)$. Was ist sein Zwischenwert $z_1$?`, a: 3, h: [r`$1 \cdot 5 + (-1) \cdot 2$`], l: r`$5 - 2 = 3$`, r: () => 5 - 2 },
    { id: 'n2', e: 1, q: r`Die Zwischenwerte sind $\vec z = (-4;\,6)$. Was ist $\vec h$ nach ReLU?`, a: [0, 6], h: ['Jede Zahl einzeln durch ReLU.'], l: 'Aus −4 wird 0, die 6 bleibt.', r: () => [-4, 6].map(relu) },
    { id: 'n3', q: r`Weiter mit $\vec h = (0;\,6)$ und $W_2 = (2;\,-1)$. Was gibt das Netz aus?`, a: -6, h: ['Skalarprodukt.'], l: r`$2 \cdot 0 + (-1) \cdot 6 = -6$`, r: () => 2 * 0 - 6 },
    { id: 'n4', g: R => { const W = [[ganz(R, 1, 3), ganz(R, -2, 2)], [ganz(R, -2, 2), ganz(R, 1, 3)]], v = [nz(R, -2, 3), nz(R, -2, 3)], x = [ganz(R, 1, 3), ganz(R, 1, 3)], e = netz12(W, v, x, 0); return { q: r`Jetzt komplett: $W_1 = ${Mx(W)}$, $W_2 = (${v.join(';\\,')})$, Eingabe $\vec x = (${x.join(';\\,')})$. Was gibt das Netz aus?`, a: e.o, l: r`$\vec z = (${e.z.join(';\\ ')})$, nach ReLU $\vec h = (${e.h.join(';\\ ')})$. Ausgabe: $${v[0]} \cdot ${e.h[0]} + (${v[1]}) \cdot ${e.h[1]} = ${e.o}$.` }; }, q: '', h: ['Schritt 1: beide Zeilen von W₁ mal Eingabe.', 'Schritt 2: Negatives wird 0.', 'Schritt 3: mal die Ausgabegewichte, addieren.'] },
    { id: 'n5', k: 1, q: r`Das Netz aus dem Bild ($W_1 = ${Mx([[1, -1], [.5, 2]])}$, $W_2 = (2;\,-1)$) bekommt $\vec x = (4;\,t)$ mit einem positiven $t$. Für welches $t$ ist die Ausgabe genau 0? Beide Neuronen sollen dabei an sein.`, a: 1.5, h: [r`$z_1 = 4 - t$ und $z_2 = 2 + 2t$`, r`$2\,(4 - t) - (2 + 2t) = 0$`], l: r`$8 - 2t - 2 - 2t = 0$, also $4t = 6$ und $t = 1,5$. Kontrolle: $z_1 = 2,5$ und $z_2 = 5$, beide positiv.`, r: () => { let a = 0, b = 4; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; netz12(N12.W1, N12.W2, [4, m], 0).o > 0 ? a = m : b = m; } return a; } }
  ]
});

einheit({
  id: '12b', v: 2, t: 'Ein ganzes Netz rückwärts', kurz: 'Netz rückwärts', l: 'Vom Fehler zurück zu jedem einzelnen Gewicht. Danach ist Lernen kein Zauber mehr.',
  p: r`Dasselbe Netz mit der Eingabe $(2;\,1)$. Schwarz stehen die Werte, in Beere der Fehler an jedem Neuron.

Drück ein paar Mal auf „Lernschritt“ und beobachte, wie der Verlust fällt. Was passiert mit den Beere-Zahlen, wenn das Netz fast am Ziel ist?`,
  fig: {
    h: 330, s: { W1: [[1, -1], [.5, 2]], W2: [2, -1], y: 3, n: 0 }, ctl: [['y', 'Ziel y', -4, 6, .5]],
    knopf: [['Lernschritt', s => { const e = netz12(s.W1, s.W2, [2, 1], s.y), l = .02; s.W1 = s.W1.map((z, i) => z.map((w, j) => w - l * e.G1[i][j])); s.W2 = s.W2.map((w, i) => w - l * e.G2[i]); s.n++; }], ['Zurücksetzen', s => { s.W1 = [[1, -1], [.5, 2]]; s.W2 = [2, -1]; s.n = 0; }]],
    zeig: (g, s) => { const e = netz12(s.W1, s.W2, [2, 1], s.y), x = [2, 1], A = Math.min(60, g.W * .08), B = g.W * .48, C = g.W - Math.min(70, g.W * .1), Y = [95, 235]; x.forEach((v, j) => s.W1.forEach((z, i) => { g.linie(A, Y[j], B, Y[i], { c: z[j] > 0 ? 'mut' : 'apr', w: 1 + Math.abs(z[j]) * 1.5 }); const t = i === j ? .5 : .27; g.kasten(A + (B - A) * t - 22, Y[j] + (Y[i] - Y[j]) * t - 13, 44, 25, { f: 'var(--bg)' }); g.text(A + (B - A) * t, Y[j] + (Y[i] - Y[j]) * t, zahl(z[j], 2), { a: 'middle', dy: 5, fs: 14 }); })); s.W2.forEach((w, i) => { g.linie(B, Y[i], C, 165, { c: w > 0 ? 'mut' : 'apr', w: 1 + Math.abs(w) * 1.5 }); g.kasten((B + C) / 2 - 22, (Y[i] + 165) / 2 - 13, 44, 25, { f: 'var(--bg)' }); g.text((B + C) / 2, (Y[i] + 165) / 2, zahl(w, 2), { a: 'middle', dy: 5, fs: 14 }); }); const k = (x, y, v, gr) => { g.pt(x, y, { c: 'w', r: 27 }); g.text(x, y, zahl(v, 1), { a: 'middle', dy: 5, b: 1 }); if (gr != null) g.text(x, y, zahl(gr, 1), { a: 'middle', dy: 48, c: 'acc', b: 1 }); }; x.forEach((v, j) => k(A, Y[j], v)); e.h.forEach((v, i) => k(B, Y[i], v, e.dz[i])); k(C, 165, e.o, e.d); },
    aus: s => { const e = netz12(s.W1, s.W2, [2, 1], s.y); return `Verlust <big>${zahl(e.L, 3)}</big> nach ${s.n} Schritten`; }
  },
  z: [['o', 'die Ausgabe des Netzes'], [r`\delta`, 'Delta: der Gradient an einem Neuron, also sein Anteil am Fehler'], [r`\delta_1,\ \delta_2`, 'die Deltas der beiden mittleren Neuronen']],
  f: r`Von hinten nach vorn:

1. **Am Ausgang:** $\delta = 2 \cdot (o - y)$
2. **Zurück zu den mittleren Neuronen:** $\delta$ mal das Gewicht auf der Leitung. War das Neuron aus (ReLU gab 0), ist sein Delta 0.
3. **Gradient eines Gewichts:** Delta am Ende der Leitung **mal** Wert am Anfang der Leitung.

$$\text{Gradient} = \delta_{\text{Ende}} \cdot \text{Wert}_{\text{Anfang}}$$

Schritt 3 gilt für jedes Gewicht in jedem Netz. Danach kommt der gewohnte Lernschritt: alter Wert minus Lernrate mal Gradient.`,
  b: r`Aus der letzten Einheit: $\vec x = (2;\,1)$, $\vec h = (1;\,3)$, Ausgabe $o = -1$. Das Ziel ist $y = 3$.

1. Am Ausgang: $\delta = 2 \cdot (-1 - 3) = -8$
2. Ausgabegewichte sind $2$ und $-1$. Neuron 1: $-8 \cdot 2 = -16$. Neuron 2: $-8 \cdot (-1) = 8$.
3. Das Gewicht von Eingabe 1 zu Neuron 1: $-16 \cdot 2 = -32$. Das von Eingabe 2 zu Neuron 1: $-16 \cdot 1 = -16$.

Alle negativ heißt: Diese Gewichte sollen größer werden.`,
  her: [
    [r`Warum „Delta mal Wert am Anfang“? Benutz die Mal-Regel aus Einheit 11.`, r`Auf der Leitung steht Gewicht mal Wert. Beim Malnehmen bekommt jeder den Gradienten mal den Wert des anderen. Das Gewicht bekommt also Delta mal den Wert, der hineinging.`],
    [r`Wann lernt ein Gewicht besonders viel?`, r`Wenn beides groß ist: der Wert, der hineinging, **und** der Fehler am Ende. War der Eingang 0, trägt das Gewicht keine Schuld und bleibt, wie es ist.`]
  ],
  merk: [['Gradient eines Gewichts', r`\delta_{\text{Ende}} \cdot \text{Wert}_{\text{Anfang}}`, 'Fehler am Neuron mal das, was hineinging.']],
  a: [
    { id: 'n1', e: 1, q: r`Das Netz sagt $o = 5$, richtig wäre $y = 2$. Wie groß ist das Delta am Ausgang?`, a: 6, h: [r`$2 \cdot (o - y)$`], l: r`$2 \cdot 3 = 6$`, r: () => 2 * (5 - 2) },
    { id: 'n2', e: 1, q: r`Am Ausgang ist das Delta 6. Das Gewicht auf der Leitung zu einem mittleren Neuron ist $-2$, das Neuron war an. Wie groß ist sein Delta?`, a: -12, h: ['Delta mal Gewicht auf der Leitung.'], l: r`$6 \cdot (-2) = -12$`, r: () => 6 * -2 },
    { id: 'n3', e: 1, q: r`Ein Gewicht führt von einer Eingabe mit Wert 3 zu einem Neuron mit Delta $-12$. Wie groß ist sein Gradient?`, a: -36, h: ['Delta am Ende mal Wert am Anfang.'], l: r`$-12 \cdot 3 = -36$`, r: () => -12 * 3 },
    { id: 'n4', q: r`Zwei Neuronen haben die Deltas $(2;\,-3)$, die Eingaben waren $(5;\,1)$. Gib die vier Gradienten an: Neuron 1 mit Eingabe 1; Neuron 1 mit Eingabe 2; Neuron 2 mit Eingabe 1; Neuron 2 mit Eingabe 2.`, a: [10, 2, -15, -3], h: ['Jedes Delta einmal mit jeder Eingabe malnehmen.'], l: r`$2 \cdot 5,\ 2 \cdot 1,\ -3 \cdot 5,\ -3 \cdot 1$`, r: () => [2, -3].flatMap(d => [5, 1].map(x => d * x)) },
    { id: 'o12_2', q: r`Du setzt alle Gewichte eines Netzes zu Beginn auf genau 0. Was passiert beim Training mit einem Netz wie oben?`, o: ['Es lernt besonders sauber.', 'Es lernt etwas langsamer.', 'Der Gradient der ersten Schicht ist 0, sie lernt nichts.'], a: 2, h: [r`Das Delta eines mittleren Neurons ist Delta am Ausgang mal Gewicht. Und dieses Gewicht ist 0.`], l: r`Mit $W_2 = 0$ kommt an der versteckten Schicht der Gradient 0 an, und mit $W_1 = 0$ ist auch $\vec h = 0$, also bekommt $W_2$ ebenfalls nichts. Deshalb startet man mit kleinen **Zufallszahlen**.` },
    { id: 'o12_3', k: 1, q: r`Dasselbe Netz ($W_1 = ${Mx([[1, -1], [.5, 2]])}$, Ausgabegewichte $(2;\,-1)$), aber mit der Eingabe $\vec x = (1;\,2)$ und Ziel $y = 0$. Rechne vorwärts und rückwärts: Wie lautet der Gradient von $W_1$, zeilenweise?`, a: [0, 0, 9, 18], h: [r`$\vec z = (1 - 2;\ 0,5 + 4) = (-1;\ 4,5)$. Was macht ReLU daraus?`, r`$\vec h = (0;\ 4,5)$, Ausgabe $-4,5$, Gradient am Ausgang $2 \cdot (-4,5) = -9$.`, r`$\frac{\partial L}{\partial \vec h} = (-18;\,9)$, aber das erste Neuron ist ausgeschaltet.`], l: r`$\vec\delta = (0;\,9)$ und damit $\vec\delta\,\vec x^T = ${Mx([[0, 0], [9, 18]])}$. Das ausgeschaltete Neuron lernt aus diesem Beispiel nichts.`, r: () => { const f = W => netz12(W, N12.W2, [1, 2], 0).L, h = 1e-6, o = []; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const p = N12.W1.map(z => [...z]), m = N12.W1.map(z => [...z]); p[i][j] += h; m[i][j] -= h; o.push((f(p) - f(m)) / 2 / h); } return o; } }
  ]
});

einheit({
  id: '12c', v: 2, t: 'Dasselbe mit Matrizen', l: 'Die Rechnung von eben, kurz aufgeschrieben. So steht sie in jedem KI-Aufsatz.',
  p: r`Links stehen die Deltas der Neuronen, oben die Eingaben. Jedes Feld der Tabelle ist der Gradient eines Gewichts: Delta mal Eingabe.

Verändere die Zahlen. Was passiert mit einer ganzen Zeile, wenn ihr Delta 0 ist? Und mit einer Spalte, wenn ihre Eingabe 0 ist?`,
  fig: {
    h: 210, s: { d1: 2, d2: -3, x1: 1, x2: 2 }, ctl: [['d1', 'Delta 1', -4, 4, 1], ['d2', 'Delta 2', -4, 4, 1], ['x1', 'Eingabe 1', -4, 4, 1], ['x2', 'Eingabe 2', -4, 4, 1]],
    zeig: (g, s) => { const b = Math.min(74, g.W / 4.5), o = { b, h: 48, n: 0 }; g.tafel([[s.x1, s.x2]], b + 20, 24, { ...o, fest: 't4' }); g.tafel([[s.d1], [s.d2]], 0, 90, { ...o, fest: 't3' }); g.tafel([[s.d1 * s.x1, s.d1 * s.x2], [s.d2 * s.x1, s.d2 * s.x2]], b + 20, 90, { ...o, fest: 't1' }); g.text(0, 54, 'Eingabe', { c: 'mut', fs: 14 }); },
    ziel: ['Ziel: In der Tabelle steht nur Neuron 2 ungleich null.', s => !s.d1 && s.d2 && s.x1 && s.x2, 'Genau: Delta 1 ist null, also lernt Neuron 1 aus diesem Beispiel nichts.']
  },
  z: [[r`\vec\delta`, 'alle Deltas einer Schicht als Liste'], [r`\vec x^{\,T}`, 'die Eingabe, hingelegt: eine Zeile statt einer Spalte. Das T heißt „transponiert“'], ['W^T', 'die Gewichtsmatrix, bei der Zeilen und Spalten getauscht sind']],
  f: r`**Gradient aller Gewichte einer Schicht:** jedes Delta mal jede Eingabe.

$$\frac{\partial L}{\partial W} = \vec\delta\; \vec x^{\,T}$$

**Fehler zur Schicht davor weiterreichen:** jede Eingabe sammelt ein, was über ihre Leitungen zurückkommt.

$$\frac{\partial L}{\partial \vec x} = W^T\, \vec\delta$$

**Transponieren** heißt nur: Aus Zeilen werden Spalten.

$$${Mx([[1, 2], [3, 4]])}^T = ${Mx([[1, 3], [2, 4]])}$$

Vorwärts rechnet man mit $W$, rückwärts mit $W^T$. Es sind dieselben Leitungen, nur in die andere Richtung.`,
  b: r`$W = ${Mx([[1, 2], [3, 4]])}$ und $\vec\delta = (10;\,1)$. Was kommt an den Eingängen an?

1. Umdrehen: $W^T = ${Mx([[1, 3], [2, 4]])}$
2. Zeile 1 mal $\vec\delta$: $1 \cdot 10 + 3 \cdot 1 = 13$
3. Zeile 2 mal $\vec\delta$: $2 \cdot 10 + 4 \cdot 1 = 24$`,
  her: [
    [r`Warum die **Spalten** von $W$? Verfolge, wohin Eingabe 1 überall fließt.`, r`Eingabe 1 geht in jedes Neuron. Die Gewichte dieser Leitungen stehen in $W$ untereinander, in Spalte 1. Von jeder Leitung kommt „Delta mal Gewicht“ zurück, und alles wird addiert. Das ist Spalte 1 mal $\vec\delta$.`],
    [r`Prüf mit der Formregel, ob $\vec\delta\,\vec x^{\,T}$ dieselbe Form hat wie $W$. Nimm 2 Neuronen und 3 Eingaben.`, r`$(2 \times 1) \cdot (1 \times 3) \to (2 \times 3)$. Genau die Form von $W$. Jedes Gewicht bekommt seinen Gradienten.`]
  ],
  merk: [['Gradient einer Schicht', r`\frac{\partial L}{\partial W} = \vec\delta\,\vec x^{\,T}`, 'Jedes Delta mal jede Eingabe.'], ['Fehler weitergeben', r`\frac{\partial L}{\partial \vec x} = W^T \vec\delta`, 'Dieselben Leitungen, rückwärts.']],
  a: [
    { id: 'n1', e: 1, q: r`Transponiere $${Mx([[5, 6], [7, 8]])}$. Gib das Ergebnis zeilenweise an.`, a: [5, 7, 6, 8], h: ['Die erste Spalte wird zur ersten Zeile.'], l: r`$${Mx([[5, 7], [6, 8]])}$`, r: () => { const M = [[5, 6], [7, 8]]; return [M[0][0], M[1][0], M[0][1], M[1][1]]; } },
    { id: 'n2', e: 1, q: r`Eine Schicht hat 4 Neuronen und 6 Eingaben. Wie viele Zahlen stehen im Gradienten $\vec\delta\,\vec x^{\,T}$?`, a: 24, h: ['So viele, wie es Gewichte gibt.'], l: r`$4 \cdot 6 = 24$`, r: () => 4 * 6 },
    { id: 'o12_0', g: R => { const d = [nz(R, -4, 4), nz(R, -4, 4)], x = [nz(R, -4, 4), nz(R, -4, 4)]; return { q: r`Der Fehler an zwei Neuronen ist $\vec\delta = (${d.join(';\\,')})$, die Eingabe war $\vec x = (${x.join(';\\,')})$. Wie lautet der Gradient der $2 \times 2$-Gewichtsmatrix? Zeilenweise angeben.`, a: [d[0] * x[0], d[0] * x[1], d[1] * x[0], d[1] * x[1]], l: r`$${Mx([[d[0] * x[0], d[0] * x[1]], [d[1] * x[0], d[1] * x[1]]])}$` }; }, q: '', h: [r`Eintrag in Zeile $i$, Spalte $j$: $\delta_i \cdot x_j$.`] },
    { id: 'o12_1', g: R => { const W = [[nz(R, -3, 3), nz(R, -3, 3)], [nz(R, -3, 3), nz(R, -3, 3)]], d = [nz(R, -3, 3), nz(R, -3, 3)]; const a = [W[0][0] * d[0] + W[1][0] * d[1], W[0][1] * d[0] + W[1][1] * d[1]]; return { q: r`$W = ${Mx(W)}$ und $\vec\delta = (${d.join(';\\,')})$. Was kommt an den beiden Eingängen als Gradient an?`, a, l: r`$W^T\vec\delta = ${Mx([[W[0][0], W[1][0]], [W[0][1], W[1][1]]])}${V(...d)} = ${V(...a)}$` }; }, q: '', h: [r`Gesucht ist $W^T \vec\delta$.`, r`Für den ersten Eingang: erste **Spalte** von $W$ mal $\vec\delta$.`] },
    { id: 'n3', k: 1, q: r`$W = ${Mx([[1, 0, 2], [0, 3, 1]])}$ und $\vec\delta = (2;\,-1)$. Was kommt an den **drei** Eingängen an?`, a: [2, -3, 3], h: [r`$W^T$ hat drei Zeilen.`, r`Spalte für Spalte von $W$ mal $\vec\delta$.`], l: r`$1 \cdot 2 + 0 = 2$, $0 + 3 \cdot (-1) = -3$, $2 \cdot 2 + 1 \cdot (-1) = 3$`, r: () => [0, 1, 2].map(j => [[1, 0, 2], [0, 3, 1]].reduce((s, z, i) => s + z[j] * [2, -1][i], 0)) }
  ]
});

einheit({
  v: 2, t: 'Die Wackelprobe', l: 'Ein einfacher Trick, mit dem du jede Ableitung prüfen kannst, auch ohne sie herzuleiten.',
  p: r`Du willst wissen, wie steil die Kurve im roten Punkt ist, kennst aber keine Ableitungsregel. Also wackelst du: ein Stück nach links, ein Stück nach rechts, und verbindest die beiden Punkte.

Mach den Abstand $h$ kleiner. Wie nah kommst du an die echte Steigung heran?`,
  fig: {
    h: 340, x: [-1, 3.4], y: [-1, 10], s: { a: 1.5, h: 1 }, ctl: [['a', 'Stelle a', .5, 2, .1], ['h', 'Wackeln h', .05, 1, .05]],
    zeig: (g, s) => { const f = x => x ** 3; g.achsen('a', ''); g.kurve(f, { c: 'ink', w: 2.5 }); const u = s.a - s.h, v = s.a + s.h, m = (f(v) - f(u)) / 2 / s.h; g.kurve(x => f(u) + m * (x - u), { c: 'apr', w: 2.5 }); g.pt(u, f(u), { c: 'apr', s: 'no' }); if (f(v) < 11) g.pt(v, f(v), { c: 'apr', s: 'no' }); g.pt(s.a, f(s.a), { c: 'acc', s: 'no' }); },
    aus: s => { const f = x => x ** 3; return `Gewackelt: <big>${zahl((f(s.a + s.h) - f(s.a - s.h)) / 2 / s.h, 3)}</big>, echte Ableitung 3a² = ${zahl(3 * s.a ** 2, 3)}`; },
    ziel: ['Ziel: Weniger als 0,01 daneben', s => s.h ** 2 < .01, 'Geschafft. Je kleiner das Wackeln, desto genauer.']
  },
  z: [['h', 'das Wackeln: eine kleine Zahl, zum Beispiel 0,1'], ['f(a)', 'irgendeine Rechnung mit der Zahl a'], [r`\approx`, 'ungefähr gleich']],
  f: r`$$\text{Steigung} \approx \frac{f(a + h) - f(a - h)}{2h}$$

In Worten: Wie stark ändert sich das Ergebnis, geteilt durch wie weit bin ich gelaufen? Das ist der Differenzenquotient aus der Schule, nur nach beiden Seiten.

Das ist langsam: Für jedes Gewicht muss man das ganze Netz zweimal durchrechnen. Zum Lernen taugt es nicht. Aber es ist die beste **Kontrolle**, ob eine schnelle Rechnung stimmt. Auch die Lösungen in dieser App wurden so geprüft.`,
  b: r`$f(a) = a^2$ an der Stelle $a = 3$, mit $h = 0{,}1$.

1. Rechts: $3{,}1^2 = 9{,}61$
2. Links: $2{,}9^2 = 8{,}41$
3. Unterschied: $9{,}61 - 8{,}41 = 1{,}2$
4. Durch $2h = 0{,}2$ teilen: $6$

Die echte Ableitung ist $2a = 6$. Passt.`,
  her: [
    [r`Warum teilt man durch $2h$ und nicht durch $h$?`, r`Von $a - h$ bis $a + h$ ist es zweimal das Stück $h$. Steigung ist Höhenunterschied durch Strecke, und die Strecke ist $2h$.`],
    [r`Wie sieht das als Code aus?`, 'Eine einzige Zeile: `(f(a + h) - f(a - h)) / (2 * h)`. Genau wie die Formel, nur mit geraden Klammern.']
  ],
  merk: [['Wackelprobe', r`f'(a) \approx \frac{f(a+h) - f(a-h)}{2h}`, 'Langsam, aber gut zum Prüfen.']],
  a: [
    { id: 'n1', e: 1, q: r`Rechts gewackelt kommt 10,4 heraus, links 9,6. Das Wackeln war $h = 0,1$. Wie groß ist die Steigung?`, a: 4, h: ['Unterschied durch 2h.', r`$\frac{0,8}{0,2}$`], l: r`$\frac{10,4 - 9,6}{0,2} = \frac{0,8}{0,2} = 4$`, r: () => (10.4 - 9.6) / .2 },
    { id: 'n2', e: 1, q: r`Du hast für ein Gewicht rückwärts den Gradienten 5 ausgerechnet. Die Wackelprobe liefert 2,5. Was heißt das?`, o: ['Alles richtig, die Wackelprobe ist ungenau.', 'In der Rechnung steckt ein Fehler.', 'Das Gewicht ist zu klein.'], a: 1, h: ['Wie ungenau ist die Probe bei kleinem h?'], l: 'Ein paar Hundertstel Abweichung wären normal. Die Hälfte ist ein echter Fehler, zum Beispiel ein vergessener Faktor 2.' },
    { id: 'o13_2', q: r`Wackelprobe von Hand: $f(a) = a^3$ an der Stelle $a = 2$ mit $h = 0,1$. Was liefert $\frac{f(a+h) - f(a-h)}{2h}$?`, a: 12.01, tol: .002, h: [r`$2,1^3 = 9,261$ und $1,9^3 = 6,859$`], l: r`$\frac{9,261 - 6,859}{0,2} = 12,01$. Die echte Ableitung ist $3a^2 = 12$. Selbst mit grobem $h$ liegt man nur um $h^2 = 0,01$ daneben.`, r: () => (2.1 ** 3 - 1.9 ** 3) / .2 },
    { id: 'n3', q: 'Schreib die Wackelprobe als Code. `f` ist eine Funktion, `f(3)` rechnet sie an der Stelle 3 aus.', code: { start: `function steigung(f, a) {
  const h = 0.001;
  const rechts = f(a + h);
  const links = ___;
  return (rechts - links) / ___;
}

// zum Testen: zwei Rechnungen, gerundet
function testQuadrat(a) {
  return Math.round(steigung(x => x * x, a) * 100) / 100;
}`, loesung: `function steigung(f, a) {
  const h = 0.001;
  const rechts = f(a + h);
  const links = f(a - h);
  return (rechts - links) / (2 * h);
}

function testQuadrat(a) {
  return Math.round(steigung(x => x * x, a) * 100) / 100;
}`, tests: [['testQuadrat(3)', 6], ['testQuadrat(-1)', -2]] }, h: ['Links heißt: einmal h abziehen.', 'Die Strecke ist `(2 * h)`. Die Klammern sind wichtig.'], l: 'Mit drei Zeilen kannst du jetzt jede Ableitung prüfen.' },
    { id: 'n4', k: 1, q: r`Rechne allgemein: Was liefert die Wackelprobe bei $f(a) = a^2$ für ein beliebiges $h$?`, o: [r`genau $2a$`, r`$2a + h$`, r`$2a + h^2$`], a: 0, h: [r`$(a+h)^2 - (a-h)^2$ ausmultiplizieren.`, r`Übrig bleibt $4ah$.`], l: r`$\frac{4ah}{2h} = 2a$. Bei Parabeln stimmt die Probe sogar exakt, egal wie groß $h$ ist.` }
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
  id: '13b', v: 2, t: 'Eigene Ableitungsmaschine', kurz: 'Autograd', l: 'Code, der jede Rechnung von selbst rückwärts durchgeht. So arbeiten auch die großen Werkzeuge.',
  p: r`Diese kleine Maschine leitet $L = (a \cdot b + a)^2$ von selbst ab. Niemand hat ihr die Ableitung verraten, sie benutzt nur die Regeln für Plus und Mal.

Daneben steht die Wackelprobe. Prüf, ob beide immer übereinstimmen.`,
  fig: {
    h: 270, s: { a: 2, b: 1 }, ctl: [['a', 'a', -3, 3, .1], ['b', 'b', -3, 3, .1]],
    zeig: (g, s) => { const L = (a, b) => (a * b + a) ** 2, u = s.a * s.b + s.a, ga = 2 * u * (s.b + 1), gb = 2 * u * s.a, h = .001, na = (L(s.a + h, s.b) - L(s.a - h, s.b)) / 2 / h, nb = (L(s.a, s.b + h) - L(s.a, s.b - h)) / 2 / h, m = Math.max(1, ...[ga, gb].map(Math.abs)); g.text(0, 22, 'Gradient nach a', { b: 1 }); g.balken([['Maschine', Math.abs(ga) / m, zahl(ga, 2)], ['Wackeln', Math.abs(na) / m, zahl(na, 2)]], { y: 32, h: 38 }); g.text(0, 152, 'Gradient nach b', { b: 1 }); g.balken([['Maschine', Math.abs(gb) / m, zahl(gb, 2)], ['Wackeln', Math.abs(nb) / m, zahl(nb, 2)]], { y: 162, h: 38 }); },
    aus: s => `L = <big>${zahl((s.a * s.b + s.a) ** 2, 2)}</big>`,
    ziel: ['Ziel: Finde a und b, beide ungleich 0, bei denen beide Gradienten 0 sind.', s => s.a !== 0 && s.b !== 0 && Math.abs(s.a * s.b + s.a) < 1e-9, 'Gefunden: Bei b = −1 ist die Klammer null, also auch der Verlust und alle Gradienten.']
  },
  z: [['`a.w`', 'der Wert von a'], ['`a.g`', 'der Gradient von a'], ['`o`', 'das Ergebnis des Schritts (o wie „output“)'], ['`() => { … }`', 'ein Stück Code, das erst später ausgeführt wird']],
  f: co(r`Stell dir jede Zahl als **Notizzettel** vor. Auf dem Zettel stehen ihr Wert ~w~ und ihr Gradient ~g~, der zuerst 0 ist. Im Code heißt so ein Zettel **Knoten**.

Rechnet man zwei Zettel zusammen, entsteht ein neuer. Er merkt sich, wie er den Gradienten später zurückreichen muss:

~~~
function plus(a, b) {
  const o = knoten(a.w + b.w, [a, b]);
  o.zurueck = () => { a.g += o.g; b.g += o.g; };
  return o;
}
~~~

- Zeile 2: neuer Zettel mit dem Wert ~a + b~. In den eckigen Klammern steht, woraus er entstanden ist.
- Zeile 3: die Plus-Regel. Beide bekommen den Gradienten ~o.g~ unverändert. Mit ~+=~ wird addiert, falls eine Zahl mehrmals benutzt wird.

Am Ende geht die Maschine alle Zettel von hinten nach vorn durch und ruft jedes Mal ~zurueck~ auf. Das heißt **Autograd**. Alle großen KI-Werkzeuge haben so etwas eingebaut.`),
  b: co(r`~a~ hat den Wert 3, ~b~ den Wert 4, ~o = plus(a, b)~.

1. Vorwärts: ~o.w~ ist 7. Alle Gradienten sind noch 0.
2. Von hinten kommt ~o.g = 10~.
3. ~o.zurueck()~ läuft: ~a.g~ wird 10, ~b.g~ wird 10.

Genau die Plus-Regel aus Einheit 11.`),
  her: [
    [co(r`Was gehört in den Rückweg von ~mal(a, b)~?`), co(r`Die lokale Ableitung nach $a$ ist $b$. Also bekommt $a$: Wert von $b$ mal Gradient des Ergebnisses. In Code: ~a.g += b.w * o.g~, und für $b$ genauso mit vertauschten Rollen.`)],
    [r`Warum muss man wirklich hinten anfangen?`, r`Ein Zettel darf erst weiterreichen, wenn sein Gradient fertig ist. Dafür müssen alle, die ihn benutzt haben, schon dran gewesen sein. Von hinten nach vorn klappt das immer.`]
  ],
  a: [
    { id: 'n1', e: 1, q: co(r`~a.w~ ist 5, ~b.w~ ist 2 und ~o = plus(a, b)~. Von hinten kommt ~o.g = 3~. Wie groß sind danach ~a.g~ und ~b.g~?`), a: [3, 3], h: ['Plus reicht den Gradienten unverändert weiter.'], l: 'Beide bekommen 3.', r: () => [3, 3] },
    { id: 'n2', e: 1, q: co(r`Jetzt ~o = mal(a, b)~ mit denselben Werten 5 und 2, und ~o.g = 3~. Wie groß sind ~a.g~ und ~b.g~?`), a: [6, 15], h: ['Jeder bekommt den Gradienten mal den Wert des anderen.'], l: r`$a$ bekommt $3 \cdot 2 = 6$, $b$ bekommt $3 \cdot 5 = 15$.`, r: () => [3 * 2, 3 * 5] },
    { id: 'o13_0', q: co(r`Fülle den Rückweg des Mal-Knotens aus.`), code: { start: AG + `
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
    { id: 'o13_1', q: co(r`Jetzt alles zusammen. Bau mit ~plus~ und ~mal~ die Rechnung $L = (a \cdot b + a)^2$. Ein Quadrat ist einfach ein Knoten mal sich selbst.`), code: { start: AG + AGMAL + AGR + `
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
}`, tests: [['test(2, 3)', [64, 64, 32]], ['test(1, 1)', [4, 8, 4]]] }, h: ['Funktionen darf man ineinanderstecken: `plus(..., a)`.', 'Innen steht `mal(a, b)`.', 'Das Quadrat: `mal(s, s)`.'], l: 'Der erste Test ist genau der Knacker aus Einheit 11b: 64 und 32. Diesmal hat es die Maschine gemacht.' },
    { id: 'o13_3', k: 1, q: co(r`Der Maschine fehlt noch der Knick. Schreib ~relu(a)~ komplett selbst, nach dem Vorbild von ~plus~. Tipp: ~Math.max(0, x)~ gibt es fertig, und ~(x > 0 ? 1 : 0)~ bedeutet „1, falls $x > 0$, sonst 0“.`), code: { start: AG + AGMAL + AGR + `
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
const ZITTER = [6, -4, 7, -3, 5, -5, 8, -2, 6, -4, 7, -3];
einheit({
  v: 2, t: 'Lernen mit Schwung', kurz: 'Schwung', l: 'Wer sich die letzten Schritte merkt, läuft nicht im Zickzack. So wird das Lernen ruhiger.',
  p: r`Jeder Balken ist der Gradient eines Schritts. Er springt ständig zwischen Plus und Minus hin und her.

Die Linie ist ein Mittelwert mit **Gedächtnis**. Dreh am Gedächtnis: Wie ruhig wird die Linie, und wie träge?`,
  fig: {
    h: 300, x: [0, 12.6], y: [-6, 9], s: { b: .5 }, ctl: [['b', 'Gedächtnis β', 0, .95, .05]],
    zeig: (g, s) => { g.linie(0, 0, 12.6, 0, { c: 'mut', w: 1 }); let m = 0; const P = []; ZITTER.forEach((v, i) => { g.kasten(i + .3, Math.min(0, v), .7, Math.abs(v), { f: 't1' }); m = s.b * m + (1 - s.b) * v; P.push([i + .65, m]); }); g.weg(P, { c: 'acc', w: 3 }); P.forEach(q => g.pt(...q, { c: 'acc', r: 4, s: 'no' })); },
    ziel: ['Ziel: Die Linie soll am Ende nicht mehr unter null fallen (Gedächtnis mindestens 0,8).', s => s.b >= .8, 'Ruhig genug. Das Hin und Her hebt sich auf, übrig bleibt die gemeinsame Richtung: leicht positiv.']
  },
  z: [['g', 'der Gradient von jetzt'], ['m', 'der Schwung: ein Mittelwert der letzten Gradienten'], [r`\beta`, 'Beta, das Gedächtnis: meistens 0,9']],
  f: r`Man geht nicht nach dem Gradienten von jetzt, sondern nach dem **Schwung** $m$. Er besteht aus viel Vergangenheit und ein bisschen Neuem:

$$m_{\text{neu}} = 0{,}9 \cdot m + 0{,}1 \cdot g$$

Der Lernschritt benutzt dann $m$ statt $g$:

$$w_{\text{neu}} = w - \eta \cdot m_{\text{neu}}$$

Die 0,9 heißt $\beta$ (Beta). Allgemein steht da $m_{\text{neu}} = \beta\, m + (1 - \beta)\, g$.`,
  b: r`Der Schwung ist $m = 5$, der neue Gradient $g = -10$, das Gedächtnis $\beta = 0{,}9$.

1. Vergangenheit: $0{,}9 \cdot 5 = 4{,}5$
2. Neues: $0{,}1 \cdot (-10) = -1$
3. Zusammen: $4{,}5 - 1 = 3{,}5$

Der neue Gradient zeigt zwar in die Gegenrichtung, aber der Schwung läuft noch weiter. Er ist nur langsamer geworden.`,
  her: [
    [r`Warum müssen sich 0,9 und 0,1 zu 1 ergänzen?`, r`Damit es ein Mittelwert bleibt. Ist der Gradient immer gleich, zum Beispiel 4, dann soll der Schwung auf Dauer auch 4 sein: $0{,}9 \cdot 4 + 0{,}1 \cdot 4 = 4$. Passt.`],
    [r`Der Schwung startet bei 0, und jeder Gradient ist 4. Wie groß ist er nach dem ersten und zweiten Schritt?`, r`Erster Schritt: $0{,}9 \cdot 0 + 0{,}1 \cdot 4 = 0{,}4$. Zweiter: $0{,}9 \cdot 0{,}4 + 0{,}1 \cdot 4 = 0{,}76$. Der Schwung muss sich erst aufbauen.`]
  ],
  merk: [['Schwung', r`m \leftarrow \beta m + (1-\beta)\,g`, 'Viel Vergangenheit, ein bisschen Neues.']],
  a: [
    { id: 'n1', e: 1, q: r`Schwung $m = 10$, neuer Gradient $g = 0$, Gedächtnis $0,9$. Wie groß ist der neue Schwung?`, a: 9, h: [r`$0,9 \cdot 10 + 0,1 \cdot 0$`], l: r`$9 + 0 = 9$. Der Regler bewegt sich weiter, obwohl der neue Gradient null ist.`, r: () => .9 * 10 },
    { id: 'o14_0', e: 1, g: R => { const m = nz(R, -5, 5), g2 = nz(R, -9, 9), v = .9 * m + .1 * g2; return { q: r`Der Schwung ist gerade $m = ${m}$, der neue Gradient $g = ${g2}$, dazu $\beta = 0,9$. Wie groß ist $m$ danach?`, a: v, l: r`$0,9 \cdot (${m}) + 0,1 \cdot (${g2}) = ${zahl(v)}$` }; }, q: '', h: [r`$\beta m + (1-\beta) g$`] },
    { id: 'o14_1', q: r`Der Gradient eines Gewichts wechselt in jedem Schritt das Vorzeichen: $+8, -8, +8, -8, \dots$ Was macht Schwung daraus?`, o: ['Große Schritte in beide Richtungen.', 'Kleine Schritte, das Hin und Her hebt sich weitgehend auf.', 'Immer größere Schritte in eine Richtung.'], a: 1, h: ['Was ist der Mittelwert von +8 und −8?'], l: 'Der gleitende Mittelwert bleibt nahe 0. Genau dieses Hin und Her beruhigt der Schwung.' },
    { id: 'n2', q: r`Der neue Schwung ist $m = 3$, das Gewicht steht bei $w = 2$, die Lernrate ist $0,1$. Wo steht $w$ nach dem Schritt?`, a: 1.7, h: ['Wie immer: alter Wert minus Lernrate mal …, nur diesmal mit dem Schwung.'], l: r`$2 - 0,1 \cdot 3 = 1,7$`, r: () => 2 - .1 * 3 },
    { id: 'n3', k: 1, q: r`Der Schwung startet bei 0, jeder Gradient ist 10, das Gedächtnis ist $0,5$. Nach wie vielen Schritten ist der Schwung zum ersten Mal größer als 9?`, a: 4, tol: 0, h: ['Rechne Schritt für Schritt: 5, dann 7,5, dann …'], l: r`$5;\ 7,5;\ 8,75;\ 9,375$. Nach 4 Schritten.`, r: () => { let m = 0, n = 0; while (m <= 9) { m = .5 * m + 5; n++; } return n; } }
  ]
});

einheit({
  id: '14b', v: 2, t: 'Adam: jeder Regler sein eigenes Tempo', kurz: 'AdamW', l: 'Das Lernverfahren, mit dem fast alle großen Sprachmodelle trainiert werden.',
  p: r`Zwei Regler: Der eine (hoch und runter) wirkt sehr stark auf den Fehler, der andere (links und rechts) kaum. Auf jeder Linie ist der Fehler gleich groß. Drei Verfahren starten mit derselben Einstellung:

- **schwarz:** einfacher Gradientenabstieg
- **Aprikose:** mit Schwung
- **Beere:** Adam

Erhöhe die Zahl der Schritte. Wer kommt zuerst an, wer verzettelt sich?`,
  fig: {
    h: 360, x: [-5.4, 2.4], y: [-2.4, 2.4], s: { n: 12, e: .5 }, ctl: [['n', 'Schritte', 0, 60, 1], ['e', 'Lernrate η', .05, 1, .05]],
    zeig: (g, s) => { [.1, .4, 1, 1.9, 3, 4.4].forEach(c => { const P = []; for (let k = 0; k <= 80; k++) { const t = k / 80 * 2 * Math.PI, a = Math.sqrt(2 * c / .12) * Math.cos(t), b = Math.sqrt(2 * c / 2.4) * Math.sin(t); if (a > -5.4 && a < 2.4) P.push([a, b]); } P.sort((p, q) => Math.atan2(p[1], p[0] + 1) - Math.atan2(q[1], q[0] + 1)); g.kurve(x => { const q = 2 * c - .12 * x * x; return q >= 0 ? Math.sqrt(q / 2.4) : NaN; }, { c: 'line', w: 1.4 }); g.kurve(x => { const q = 2 * c - .12 * x * x; return q >= 0 ? -Math.sqrt(q / 2.4) : NaN; }, { c: 'line', w: 1.4 }); }); ['ink', 'apr', 'acc'].forEach((c, i) => { const P = laufe(i, s.e, s.n); g.weg(P, { c, w: 2 }); P.forEach((q, k) => g.pt(...q, { c, r: k === P.length - 1 ? 7 : 2.5, s: 'no' })); }); g.pt(0, 0, { r: 4, c: 'w' }); g.text(0, 0, 'kleinster Fehler', { dx: 9, dy: 5 }); },
    aus: s => ['einfach', 'Schwung', 'Adam'].map((t, i) => { const q = laufe(i, s.e, s.n).pop(); return `${t}: Fehler ${zahl(TAL2.f(...q), 3)}`; }).join(', ')
  },
  z: [['m', 'der Schwung, wie in der letzten Einheit'], ['v', 'die übliche Größe der Gradienten (zum Quadrat) dieses Reglers'], [r`\sqrt v`, 'die übliche Größe selbst'], [r`\eta`, 'die Lernrate']],
  f: r`Manche Regler haben immer riesige Gradienten, andere winzige. Eine gemeinsame Lernrate passt dann nie für alle.

**Die Idee von Adam:** Merk dir für jeden Regler, wie groß seine Gradienten üblicherweise sind, und **teile dadurch**.

$$w_{\text{neu}} = w - \eta \cdot \frac{m}{\sqrt v}$$

- $m$ ist der Schwung.
- $\sqrt v$ ist die übliche Größe der Gradienten.

Der Bruch liegt dadurch meistens zwischen −1 und 1. Jeder Schritt ist also höchstens etwa so groß wie die Lernrate, egal ob die Gradienten Millionen oder Millionstel sind.

**AdamW** lässt zusätzlich jedes Gewicht in jedem Schritt ein winziges bisschen schrumpfen. Was nicht gebraucht wird, verschwindet mit der Zeit.`,
  b: r`Zwei Regler, beide mit Lernrate $0{,}01$.

- Regler A: $m = 200$, übliche Größe $\sqrt v = 200$. Schritt: $0{,}01 \cdot \frac{200}{200} = 0{,}01$
- Regler B: $m = 0{,}003$, übliche Größe $\sqrt v = 0{,}003$. Schritt: $0{,}01 \cdot 1 = 0{,}01$

Beide gehen gleich große Schritte, obwohl ihre Gradienten völlig verschieden sind.`,
  her: [
    [r`Warum merkt sich Adam das **Quadrat** der Gradienten und zieht später die Wurzel?`, r`Damit Plus und Minus sich nicht aufheben. Ein Regler mit den Gradienten $+8, -8, +8, -8$ hat den Mittelwert 0, aber seine übliche Größe ist 8. Quadriert sind alle 64, und die Wurzel davon ist wieder 8.`],
    [r`Was passiert bei genau diesem zappelnden Regler mit dem Schritt?`, r`Der Schwung $m$ ist fast 0, die übliche Größe ist 8. Der Bruch ist fast 0, also bleibt der Regler ruhig stehen. Ein Regler, der immer in dieselbe Richtung will, bekommt dagegen den vollen Schritt.`],
    [r`Für Neugierige: $m$ und $v$ starten bei 0 und sind am Anfang zu klein. Was macht man?`, r`Man teilt sie in den ersten Schritten durch einen passenden Ausgleich, $1 - \beta^t$ mit der Schrittnummer $t$. Nach vielen Schritten ist das fast 1 und spielt keine Rolle mehr.`]
  ],
  merk: [['Adam', r`w \leftarrow w - \eta\,\frac{m}{\sqrt{v}}`, 'Schwung geteilt durch die übliche Größe. Jeder Regler bekommt sein eigenes Tempo.']],
  a: [
    { id: 'n1', e: 1, q: r`$m = 6$, übliche Größe $\sqrt v = 12$, Lernrate $0,1$. Um wie viel ändert sich das Gewicht?`, a: .05, h: [r`$0,1 \cdot \frac{6}{12}$`], l: r`$0,1 \cdot 0,5 = 0,05$`, r: () => .1 * 6 / 12 },
    { id: 'n2', e: 1, q: r`Alle Gradienten eines Netzes werden plötzlich 1000-mal so groß. Was passiert bei Adam auf Dauer mit den Schritten?`, o: ['Sie werden 1000-mal so groß.', 'Sie bleiben etwa gleich groß.', 'Sie werden 1000-mal kleiner.'], a: 1, h: ['Oben und unten im Bruch steht dann beides 1000-mal so groß.'], l: 'Der Faktor 1000 kürzt sich weg.' },
    { id: 'n3', q: r`Ein Regler hatte die Gradienten $3$ und $-3$. Wie groß ist seine übliche Größe, also die Wurzel aus dem Mittelwert der Quadrate?`, a: 3, h: ['Quadrieren: 9 und 9.', 'Mittelwert, dann Wurzel.'], l: r`$\sqrt{\frac{9 + 9}{2}} = 3$, obwohl der normale Mittelwert 0 wäre.`, r: () => Math.sqrt((9 + 9) / 2) },
    { id: 'n4', q: r`$w = 5$, $m = -300$, $\sqrt v = 300$, Lernrate $0,01$. Wo steht $w$ nach dem Schritt?`, a: 5.01, tol: .0011, h: ['Der Bruch ist genau −1.', 'Minus mal Minus.'], l: r`$5 - 0,01 \cdot (-1) = 5,01$`, r: () => 5 - .01 * -300 / 300 },
    { id: 'o14_3', k: 1, q: r`Du vergisst die Startkorrektur. Mit $\beta_1 = 0,9$, $\beta_2 = 0,99$ und einem festen Gradienten $g > 0$: Um welchen Faktor weicht der **erste** Schritt $\eta\,\frac{m}{\sqrt v}$ vom richtigen Wert $\eta$ ab?`, a: 1, tol: .001, h: [r`$m_1 = (1 - 0,9)\,g = 0,1\,g$`, r`$v_1 = (1 - 0,99)\,g^2 = 0,01\,g^2$`, r`Vergiss die Wurzel nicht.`], l: r`$\frac{0,1\,g}{\sqrt{0,01\,g^2}} = \frac{0,1}{0,1} = 1$. Überraschung: Bei genau dieser Wahl heben sich beide Fehler im ersten Schritt auf! Mit dem üblichen $\beta_2 = 0,999$ wäre es $\frac{0,1}{\sqrt{0,001}} \approx 3,2$, also ein gut dreimal zu großer erster Schritt. Deshalb die Korrektur.`, r: () => .1 / Math.sqrt(1 - .99) }
  ]
});
