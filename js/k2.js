kapitel(2, 'Vektoren und Matrizen');
const V = (...a) => r`\begin{pmatrix}${a.join(r`\\`)}\end{pmatrix}`;
const Mx = M => r`\begin{pmatrix}${M.map(z => z.join('&')).join(r`\\`)}\end{pmatrix}`;

einheit({
  t: 'Vektoren', l: 'Für eine KI ist alles eine Liste von Zahlen: ein Bild, ein Wort, ein Satz. So rechnet man damit.',
  p: r`Zieh an den Spitzen der beiden Pfeile. Jeder Pfeil ist nichts weiter als zwei Zahlen: wie weit nach rechts, wie weit nach oben.

Der dritte Pfeil ist die **Summe**. Finde heraus, wie er aus den anderen beiden entsteht, und bring ihn genau auf den Ursprung zurück.`,
  fig: {
    gleich: 1, h: 400, x: [-6, 6], y: [-4, 4], s: { a: [3, 1], b: [1, 2] },
    zieh: [[s => s.a, (s, x, y) => { s.a = [Math.round(x * 2) / 2, Math.round(y * 2) / 2]; }], [s => s.b, (s, x, y) => { s.b = [Math.round(x * 2) / 2, Math.round(y * 2) / 2]; }]],
    zeig: (g, s) => { g.gitter(); g.achsen(); const c = [s.a[0] + s.b[0], s.a[1] + s.b[1]]; g.linie(...s.a, ...c, { c: 'mut', d: 1, w: 1.5 }); g.linie(...s.b, ...c, { c: 'mut', d: 1, w: 1.5 }); g.pfeil(0, 0, ...c, { c: 'ink' }); g.pfeil(0, 0, ...s.a, { c: 'acc' }); g.pfeil(0, 0, ...s.b, { c: 'apr' }); g.text(...s.a, 'a', { dx: 10, dy: -8, c: 'acc', b: 1 }); g.text(...s.b, 'b', { dx: 10, dy: -8, c: 'apr', b: 1 }); if (Math.hypot(...c) > .4) g.text(...c, 'a + b', { dx: 10, dy: -8, b: 1 }); },
    aus: s => `a = (${zahl(s.a[0], 1)}; ${zahl(s.a[1], 1)}), b = (${zahl(s.b[0], 1)}; ${zahl(s.b[1], 1)}), a + b = (${zahl(s.a[0] + s.b[0], 1)}; ${zahl(s.a[1] + s.b[1], 1)}), Länge von a = ${zahl(Math.hypot(...s.a))}`,
    ziel: ['Ziel: a + b = (0; 0), aber a nicht null', s => s.a[0] + s.b[0] === 0 && s.a[1] + s.b[1] === 0 && Math.hypot(...s.a) > 0, 'Genau. b ist jetzt das Gegenteil von a: gleich lang, umgekehrte Richtung.']
  },
  f: r`Ein **Vektor** ist eine Liste von Zahlen. Mit zwei Zahlen kann man ihn als Pfeil zeichnen. In einer KI hat er oft Hunderte oder Tausende Einträge, dann kann man ihn nicht mehr zeichnen, aber die Rechenregeln bleiben gleich.

$$\vec a = ${V('a_1', 'a_2')} \qquad \vec a + \vec b = ${V('a_1 + b_1', 'a_2 + b_2')} \qquad 3\,\vec a = ${V('3a_1', '3a_2')}$$

Addieren und Verlängern geht also einfach **Eintrag für Eintrag**.

Die **Länge** kommt vom Satz des Pythagoras:

$$|\vec a| = \sqrt{a_1^2 + a_2^2 + \dots + a_n^2}$$

### Was in KI alles ein Vektor ist

- Ein Bildpunkt: Rot, Grün, Blau, also drei Zahlen.
- Ein Wort in einem Sprachmodell: eine Liste mit oft mehreren Tausend Zahlen (Kapitel 5).
- Der Gradient aus der letzten Einheit: eine Zahl pro Gewicht.`,
  her: [
    [r`Warum ist die Länge in der Ebene $\sqrt{a_1^2 + a_2^2}$?`, r`Der Pfeil ist die lange Seite eines rechtwinkligen Dreiecks. Die kurzen Seiten sind $a_1$ (waagerecht) und $a_2$ (senkrecht). Pythagoras: $|\vec a|^2 = a_1^2 + a_2^2$.`],
    [r`Und mit drei Einträgen? Benutze Pythagoras zweimal.`, r`Erst in der Bodenebene: Die Diagonale $d$ erfüllt $d^2 = a_1^2 + a_2^2$. Dann steht $a_3$ senkrecht auf dem Boden, also

$$|\vec a|^2 = d^2 + a_3^2 = a_1^2 + a_2^2 + a_3^2$$

So geht es mit jedem weiteren Eintrag weiter. Darum gilt die Formel auch in 1000 Dimensionen, die sich niemand vorstellen kann.`],
    [r`Wie weit sind zwei Punkte $\vec a$ und $\vec b$ voneinander entfernt?`, r`Der Pfeil von $\vec a$ nach $\vec b$ ist $\vec b - \vec a$, denn $\vec a + (\vec b - \vec a) = \vec b$. Der Abstand ist seine Länge:

$$|\vec b - \vec a| = \sqrt{(b_1-a_1)^2 + \dots + (b_n-a_n)^2}$$

Schau genau hin: Unter der Wurzel steht dieselbe Summe von Quadraten wie beim quadratischen Fehler. Der Fehler misst also, wie weit der Vorhersage-Vektor vom Wahrheits-Vektor entfernt ist.`]
  ],
  merk: [['Länge eines Vektors', r`|\vec a| = \sqrt{a_1^2 + \dots + a_n^2}`, 'Pythagoras in beliebig vielen Dimensionen.'], ['Abstand', r`|\vec b - \vec a|`, 'Länge der Differenz.']],
  a: [
    { g: R => { const a = [nz(R, -5, 5), nz(R, -5, 5)], b = [nz(R, -5, 5), nz(R, -5, 5)], k = ganz(R, 2, 4); return { q: r`Berechne $${k}\,${V(...a)} + ${V(...b)}$.`, a: [k * a[0] + b[0], k * a[1] + b[1]], l: r`Oben: $${k} \cdot (${a[0]}) + (${b[0]}) = ${k * a[0] + b[0]}$. Unten: $${k} \cdot (${a[1]}) + (${b[1]}) = ${k * a[1] + b[1]}$.` }; }, q: '', h: ['Rechne die oberen und die unteren Einträge getrennt.'] },
    { g: R => { const T3 = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]][ganz(R, 0, 3)], v = R() < .5 ? [T3[0], -T3[1]] : [-T3[1], T3[0]]; return { q: r`Wie lang ist $${V(...v)}$?`, a: T3[2], l: r`$\sqrt{${v[0] ** 2} + ${v[1] ** 2}} = \sqrt{${T3[2] ** 2}} = ${T3[2]}$` }; }, q: '', h: ['Quadrieren, addieren, Wurzel ziehen. Minuszeichen verschwinden beim Quadrieren.'] },
    { q: r`Zwei Bildpunkte haben die Farben $(200;\,180;\,170)$ und $(188;\,176;\,167)$ (Rot, Grün, Blau). Wie weit sind sie auseinander?`, a: 13, h: ['Bilde zuerst die Differenz: drei Zahlen.', r`Die Differenz ist $(12;\,4;\,3)$.`], l: r`$\sqrt{12^2 + 4^2 + 3^2} = \sqrt{144 + 16 + 9} = \sqrt{169} = 13$. Mit solchen Farbabständen erkennen Programme, ob zwei Flächen zusammengehören.`, r: () => Math.hypot(200 - 188, 180 - 176, 170 - 167) },
    { k: 1, q: r`Ein Vektor hat 10 000 Einträge, und jeder einzelne ist $0,01$. Winzig, oder? Wie lang ist er?`, a: 1, h: [r`Unter der Wurzel stehen 10 000 gleiche Summanden.`, r`$0,01^2 = 0,0001$`], l: r`$\sqrt{10\,000 \cdot 0,0001} = \sqrt{1} = 1$. In hohen Dimensionen summieren sich viele kleine Abweichungen zu einer großen. Darum muss man in großen Netzen genau aufpassen, wie groß die Startwerte sind.`, r: () => Math.sqrt(1e4 * .01 ** 2) }
  ]
});

einheit({
  t: 'Skalarprodukt', l: 'Zwei Listen rein, eine Zahl raus: wie gut sie zueinander passen. Die wichtigste Rechnung in jeder KI.',
  p: r`Dreh die Pfeile, indem du an den Spitzen ziehst. Die große Zahl ist das **Skalarprodukt** $\vec a \cdot \vec b$.

Wann ist sie positiv, wann negativ? Und wann genau null? Schau dabei auf den Winkel.`,
  fig: {
    gleich: 1, h: 400, x: [-6, 6], y: [-4, 4], s: { a: [4, 1], b: [2, 3] },
    zieh: [[s => s.a, (s, x, y) => { s.a = [Math.round(x * 2) / 2, Math.round(y * 2) / 2]; }], [s => s.b, (s, x, y) => { s.b = [Math.round(x * 2) / 2, Math.round(y * 2) / 2]; }]],
    zeig: (g, s) => { g.gitter(); g.achsen(); const d = s.a[0] * s.b[0] + s.a[1] * s.b[1], n = s.a[0] ** 2 + s.a[1] ** 2; if (n) { const f = [d / n * s.a[0], d / n * s.a[1]]; g.linie(...s.b, ...f, { c: 'mut', d: 1, w: 1.5 }); g.linie(0, 0, ...f, { c: d >= 0 ? 'apr2' : 'mut', w: 10, o: .45 }); } g.pfeil(0, 0, ...s.a, { c: 'acc' }); g.pfeil(0, 0, ...s.b, { c: 'apr' }); g.text(...s.a, 'a', { dx: 10, dy: -8, c: 'acc', b: 1 }); g.text(...s.b, 'b', { dx: 10, dy: -8, c: 'apr', b: 1 }); },
    aus: s => { const d = s.a[0] * s.b[0] + s.a[1] * s.b[1], l = Math.hypot(...s.a) * Math.hypot(...s.b); return `a · b = ${zahl(s.a[0], 1)} · ${zahl(s.b[0], 1)} + ${zahl(s.a[1], 1)} · ${zahl(s.b[1], 1)} = <big>${zahl(d, 2)}</big>${l ? `, Winkel ${zahl(Math.acos(Math.max(-1, Math.min(1, d / l))) * 180 / Math.PI, 0)}°` : ''}`; },
    ziel: ['Ziel: Skalarprodukt genau 0, beide Pfeile mindestens 2 lang', s => s.a[0] * s.b[0] + s.a[1] * s.b[1] === 0 && Math.hypot(...s.a) >= 2 && Math.hypot(...s.b) >= 2, 'Genau: Sie stehen senkrecht aufeinander. In Richtung von a hat b dann keinen Anteil.']
  },
  f: r`Multipliziere Eintrag mit Eintrag und addiere alles:

$$\vec a \cdot \vec b = a_1 b_1 + a_2 b_2 + \dots + a_n b_n$$

Das Ergebnis ist **eine Zahl**. Sie hat eine zweite, anschauliche Bedeutung:

$$\vec a \cdot \vec b = |\vec a|\,|\vec b|\,\cos\alpha$$

- Gleiche Richtung: groß und positiv.
- Senkrecht: null, sie haben nichts miteinander zu tun.
- Entgegengesetzt: negativ.

Teilt man durch die Längen, bleibt nur der Winkel übrig, die **Kosinus-Ähnlichkeit** zwischen −1 und 1:

$$\cos\alpha = \frac{\vec a \cdot \vec b}{|\vec a|\,|\vec b|}$$

Das Neuron aus Einheit 1 war schon ein Skalarprodukt. Mit mehreren Eingaben rechnet es $z = \vec w \cdot \vec x + b$ und fragt damit: Wie gut passt die Eingabe zu meinem Muster $\vec w$?`,
  her: [
    [r`Was ergibt ein Vektor mit sich selbst, $\vec a \cdot \vec a$?`, r`$a_1^2 + a_2^2 + \dots = |\vec a|^2$. Die Länge steckt also schon im Skalarprodukt.`],
    [r`Rechne $|\vec b - \vec a|^2$ mit dem Skalarprodukt aus, wie eine binomische Formel.`, r`$$|\vec b - \vec a|^2 = (\vec b - \vec a)\cdot(\vec b - \vec a) = |\vec b|^2 - 2\,\vec a \cdot \vec b + |\vec a|^2$$

Das darf man, weil Ausmultiplizieren Eintrag für Eintrag ganz normal funktioniert.`],
    [r`Zeichne das Dreieck aus $\vec a$, $\vec b$ und $\vec b - \vec a$. Was sagt der Kosinussatz über die dritte Seite?`, r`Der Kosinussatz ist der Pythagoras für beliebige Dreiecke ($\alpha$ liegt zwischen $\vec a$ und $\vec b$):

$$|\vec b - \vec a|^2 = |\vec a|^2 + |\vec b|^2 - 2\,|\vec a|\,|\vec b| \cos\alpha$$`],
    [r`Vergleiche die beiden Ergebnisse.`, r`Links steht dasselbe, rechts auch fast alles. Übrig bleibt genau

$$\vec a \cdot \vec b = |\vec a|\,|\vec b| \cos\alpha$$

Aus einer stumpfen Rechenvorschrift (malnehmen, addieren) ist ein Winkelmesser geworden, der in beliebig vielen Dimensionen funktioniert.`]
  ],
  merk: [['Skalarprodukt', r`\vec a \cdot \vec b = \sum_i a_i b_i = |\vec a|\,|\vec b| \cos\alpha`, 'Misst, wie gut zwei Vektoren zueinander passen.'], ['Kosinus-Ähnlichkeit', r`\cos\alpha = \frac{\vec a \cdot \vec b}{|\vec a|\,|\vec b|}`, 'Nur die Richtung zählt, nicht die Länge.']],
  a: [
    { g: R => { const a = [nz(R, -4, 5), nz(R, -4, 5), nz(R, -4, 5)], b = [nz(R, -4, 5), nz(R, -4, 5), nz(R, -4, 5)], P = a.map((x, i) => x * b[i]); return { q: r`Berechne $${V(...a)} \cdot ${V(...b)}$.`, a: P[0] + P[1] + P[2], l: r`$(${P[0]}) + (${P[1]}) + (${P[2]}) = ${P[0] + P[1] + P[2]}$` }; }, q: '', h: ['Oberes mal oberes, mittleres mal mittleres, unteres mal unteres. Dann addieren.'] },
    { g: R => { const x = nz(R, 1, 4), y = nz(R, -4, 4), k = nz(R, -3, 3); return { q: r`Welche Zahl gehört an die Stelle $t$, damit $${V(x, y)}$ und $${V('t', k * x)}$ senkrecht aufeinander stehen?`, a: -k * y, l: r`Senkrecht heißt Skalarprodukt 0: $${x}\,t + (${y}) \cdot (${k * x}) = 0$, also $t = ${-k * y}$.` }; }, q: '', h: ['Senkrecht bedeutet: Das Skalarprodukt ist 0.', r`Stell die Gleichung auf und löse nach $t$ auf.`] },
    { q: r`Winzige Wortvektoren: Katze $(4;\,3)$, Hund $(3;\,4)$, Auto $(-4;\,3)$. Welches Paar hat Kosinus-Ähnlichkeit $0,96$?`, o: ['Katze und Auto', 'Hund und Auto', 'Katze und Hund'], a: 2, h: ['Alle drei Vektoren haben die Länge 5.', r`Teile das Skalarprodukt durch $5 \cdot 5 = 25$.`], l: r`Katze · Hund $= 12 + 12 = 24$, geteilt durch 25 ergibt $0,96$. Katze · Auto $= -16 + 9 = -7$, also $-0,28$. Hund · Auto $= 0$. Echte Sprachmodelle speichern Ähnlichkeit von Bedeutungen nach genau diesem Prinzip.` },
    { k: 1, q: r`Du suchst einen Vektor der Länge 1, der zu $\vec g = (3;\,4)$ das **kleinste** mögliche Skalarprodukt hat. Gib ihn an. (Tipp fürs große Bild: $\vec g$ könnte ein Gradient sein.)`, a: [-.6, -.8], h: [r`$\vec u \cdot \vec g = 1 \cdot 5 \cdot \cos\alpha$. Wann ist $\cos\alpha$ am kleinsten?`, r`Bei $\alpha = 180°$, also genau entgegengesetzt zu $\vec g$.`, r`Teile $-\vec g$ durch seine Länge.`], l: r`$\cos\alpha = -1$, also $\vec u = -\frac{\vec g}{|\vec g|} = (-0,6;\,-0,8)$. Damit hast du gerade bewiesen, warum man beim Gradientenabstieg genau **gegen** den Gradienten läuft: Ein kleiner Schritt $\vec u$ ändert den Fehler etwa um $\nabla E \cdot \vec u$, und das ist in dieser Richtung am negativsten.`, r: () => { let m = 9, b; for (let i = 0; i < 36e4; i++) { const t = i / 36e4 * 2 * Math.PI, d = 3 * Math.cos(t) + 4 * Math.sin(t); if (d < m) { m = d; b = [Math.cos(t), Math.sin(t)]; } } return b; } }
  ]
});

const EFF = [[0, 0], [0, 3], [2, 3], [2, 2.4], [.7, 2.4], [.7, 1.8], [1.6, 1.8], [1.6, 1.2], [.7, 1.2], [.7, 0]];
einheit({
  t: 'Matrizen als Maschinen', kurz: 'Matrizen', l: 'Eine Matrix nimmt einen Vektor und macht einen neuen daraus: drehen, strecken, kippen.',
  p: r`Eine **Matrix** ist eine Tabelle aus Zahlen. Hier sind es vier. Sie verformt die ganze Ebene auf einmal, auch den Buchstaben F.

Spiel mit den Reglern. Die zwei Pfeile sind der Trick: Sie zeigen, wo die Schritte „eins nach rechts“ und „eins nach oben“ landen. Schaffst du es, das F auf den Kopf zu stellen, ohne es zu spiegeln?`,
  fig: {
    gleich: 1, h: 420, x: [-5.4, 5.4], y: [-3.6, 3.6], s: { a: 1, b: 0, c: 0, d: 1 }, ctl: [['a', 'oben links', -2, 2, .25], ['b', 'oben rechts', -2, 2, .25], ['c', 'unten links', -2, 2, .25], ['d', 'unten rechts', -2, 2, .25]],
    zeig: (g, s) => { const f = (x, y) => [s.a * x + s.b * y, s.c * x + s.d * y]; for (let i = -6; i <= 6; i++) { g.weg([f(i, -6), f(i, 6)], { c: 'line', w: 1.2 }); g.weg([f(-6, i), f(6, i)], { c: 'line', w: 1.2 }); } g.achsen(); g.weg(EFF.map(q => f(q[0] * .9, q[1] * .9)), { zu: 1, f: 't1', c: 'apr', w: 2 }); g.pfeil(0, 0, ...f(1, 0), { c: 'acc' }); g.pfeil(0, 0, ...f(0, 1), { c: 'ink' }); },
    aus: s => T(r`$$${Mx([[zahl(s.a), zahl(s.b)], [zahl(s.c), zahl(s.d)]])}$$`),
    ziel: ['Ziel: F auf den Kopf drehen (180°)', s => s.a === -1 && !s.b && !s.c && s.d === -1, 'Geschafft. Beide Pfeile zeigen genau in die Gegenrichtung, das ist eine halbe Drehung.']
  },
  f: r`So wird ein Vektor durch eine Matrix geschickt:

$$${Mx([['a', 'b'], ['c', 'd']])} ${V('x', 'y')} = ${V('a x + b y', 'c x + d y')}$$

**Zeile mal Spalte:** Jeder neue Eintrag ist das Skalarprodukt einer Zeile der Matrix mit dem Vektor.

Lies es zusätzlich so, das ist die wichtigere Sicht:

$$= x\,${V('a', 'c')} + y\,${V('b', 'd')}$$

**Die Spalten der Matrix sind die Ziele der Grundschritte.** Die erste Spalte ist der Ort, an dem „eins nach rechts“ landet, die zweite der Ort von „eins nach oben“. Wer das weiß, kann jede Matrix ablesen.`,
  her: [
    [r`Schick $${V(1, 0)}$ durch die Matrix. Was kommt heraus?`, r`$${V('a \\cdot 1 + b \\cdot 0', 'c \\cdot 1 + d \\cdot 0')} = ${V('a', 'c')}$, die erste Spalte. Genauso liefert $${V(0, 1)}$ die zweite Spalte.`],
    [r`Warum reicht es, nur diese zwei Ziele zu kennen, um zu wissen, was mit **jedem** Vektor passiert?`, r`Jeder Vektor besteht aus Grundschritten: $${V('x', 'y')} = x\,${V(1, 0)} + y\,${V(0, 1)}$. Eine Matrix darf man hineinziehen, weil in jeder Zeile nur malgenommen und addiert wird:

$$M\left(x\,\vec e_1 + y\,\vec e_2\right) = x\,(M\vec e_1) + y\,(M\vec e_2)$$

Diese Eigenschaft heißt **linear**. Gerade Linien bleiben gerade, und der Ursprung bleibt am Platz.`],
    [r`Bau die Matrix, die alles um 90° gegen den Uhrzeigersinn dreht.`, r`Wohin wandern die Grundschritte? „Rechts“ wird zu „oben“: $${V(0, 1)}$. „Oben“ wird zu „links“: $${V(-1, 0)}$. Das sind die Spalten:

$$${Mx([[0, -1], [1, 0]])}$$

Stell sie oben ein und prüf es nach.`]
  ],
  merk: [['Matrix mal Vektor', r`\begin{pmatrix} a&b\\c&d \end{pmatrix}\begin{pmatrix} x\\y \end{pmatrix} = \begin{pmatrix} ax+by\\cx+dy \end{pmatrix}`, 'Zeile mal Spalte. Die Spalten sind die Ziele der Grundschritte.']],
  a: [
    { g: R => { const M = [[nz(R, -4, 5), nz(R, -4, 5)], [nz(R, -4, 5), nz(R, -4, 5)]], v = [nz(R, -3, 4), nz(R, -3, 4)], e = M.map(z => z[0] * v[0] + z[1] * v[1]); return { q: r`Berechne $${Mx(M)} ${V(...v)}$.`, a: e, l: r`Oben: $${M[0][0]} \cdot (${v[0]}) + (${M[0][1]}) \cdot (${v[1]}) = ${e[0]}$. Unten: $${M[1][0]} \cdot (${v[0]}) + (${M[1][1]}) \cdot (${v[1]}) = ${e[1]}$.` }; }, q: '', h: ['Der obere Eintrag: obere Zeile mal Vektor, als Skalarprodukt.', 'Der untere Eintrag: untere Zeile mal Vektor.'] },
    { q: r`Was macht $${Mx([[1, 0], [0, -1]])}$ mit einem Bild?`, o: ['Es dreht um 180°.', 'Es spiegelt oben und unten.', 'Es spiegelt links und rechts.', 'Es lässt alles, wie es ist.'], a: 1, h: ['Lies die Spalten: Wo landet „rechts“, wo landet „oben“?'], l: '„Rechts“ bleibt rechts, „oben“ wird zu unten. Das ist eine Spiegelung an der waagerechten Achse.' },
    { q: r`Eine Matrix macht aus einem Vektor mit 3 Einträgen einen mit 2 Einträgen. Wie viele Zahlen stehen in ihr?`, a: 6, h: ['Jeder neue Eintrag braucht eine Zeile.', 'Jede Zeile muss so lang sein wie der Eingabevektor.'], l: r`2 Zeilen (eine pro Ausgabe) mal 3 Spalten (eine pro Eingabe) = 6. Man nennt sie eine $2 \times 3$-Matrix.`, r: () => 2 * 3 },
    { k: 1, q: r`Eine Matrix schickt $${V(1, 0)}$ nach $${V(2, 1)}$ und $${V(1, 1)}$ nach $${V(0, 3)}$. Gib ihre vier Einträge an, in der Reihenfolge oben links; oben rechts; unten links; unten rechts.`, a: [2, -2, 1, 2], h: [r`Die erste Spalte kennst du sofort. Gesucht ist noch das Ziel von $${V(0, 1)}$.`, r`$${V(0, 1)} = ${V(1, 1)} - ${V(1, 0)}$`, r`Also liegt das Ziel bei $${V(0, 3)} - ${V(2, 1)}$.`], l: r`Zweite Spalte: $${V(-2, 2)}$. Die Matrix ist $${Mx([[2, -2], [1, 2]])}$. Probe: $${V('2 - 2', '1 + 2')} = ${V(0, 3)}$, stimmt.`, r: () => { const s1 = [2, 1], s2 = [0 - 2, 3 - 1]; return [s1[0], s2[0], s1[1], s2[1]]; } }
  ]
});

const MA = [[1, 2, 0], [3, 1, 2]], MB = [[2, 1], [0, 3], [4, 1]];
const mal = (A, B) => A.map(z => B[0].map((_, j) => z.reduce((s, v, k) => s + v * B[k][j], 0)));
einheit({
  t: 'Matrizen multiplizieren', l: 'Zwei Maschinen hintereinander ergeben eine neue. Grafikkarten tun beim KI-Training fast nichts anderes.',
  p: r`Jedes Feld im Ergebnis entsteht aus einer **Zeile links** und einer **Spalte rechts**. Wähl mit den Reglern ein Feld aus und verfolge, welche Zahlen miteinander malgenommen werden.

Geh alle vier Felder durch. Kannst du das nächste vorhersagen, bevor du es auswählst?`,
  fig: {
    h: 230, s: { i: 1, j: 1 }, ctl: [['i', 'Zeile links', 1, 2, 1], ['j', 'Spalte rechts', 1, 2, 1]],
    zeig: (g, s) => { const b = Math.min(52, g.W / 9.2), C = mal(MA, MB), x2 = 3 * b + b * .7, x3 = x2 + 2 * b + b * .9; g.tafel(MA, 2, 72, { b, h: 44, n: 0, fest: 't3', an: i => i === s.i - 1 }); g.text(3 * b + b * .28, 118, '·', { fs: 26 }); g.tafel(MB, x2, 50, { b, h: 44, n: 0, fest: 't4', an: (i, j) => j === s.j - 1 }); g.text(x2 + 2 * b + b * .2, 118, '=', { fs: 24 }); g.tafel(C, x3, 72, { b, h: 44, n: 0, fest: 't1', an: (i, j) => i === s.i - 1 && j === s.j - 1 }); },
    aus: s => `${MA[s.i - 1].map((v, k) => `${v} · ${MB[k][s.j - 1]}`).join(' + ')} = <big>${mal(MA, MB)[s.i - 1][s.j - 1]}</big>`
  },
  f: r`Der Eintrag in Zeile $i$ und Spalte $j$ des Produkts ist ein Skalarprodukt:

$$(A B)_{ij} = \text{Zeile } i \text{ von } A \;\cdot\; \text{Spalte } j \text{ von } B = \sum_k A_{ik} B_{kj}$$

### Welche Formen passen?

Die Zeilen links müssen so lang sein wie die Spalten rechts:

$$(m \times \mathbf{n}) \cdot (\mathbf{n} \times p) \;\to\; (m \times p)$$

Die inneren Zahlen müssen gleich sein und verschwinden, die äußeren bleiben.

### Achtung, Reihenfolge

$AB$ und $BA$ sind im Allgemeinen verschieden. Erst drehen und dann spiegeln ist etwas anderes als umgekehrt.`,
  her: [
    [r`Erst schickst du $\vec x$ durch $B$, das Ergebnis dann durch $A$. Wohin landet der Grundschritt $\vec e_1$ am Ende?`, r`Nach $B$ liegt er bei der ersten Spalte von $B$. Dann kommt $A$ dran:

$$A\,(B\,\vec e_1) = A \cdot (\text{1. Spalte von } B)$$`],
    [r`Wie sieht also die eine Matrix aus, die beide Schritte zusammen erledigt?`, r`Ihre Spalten sind die Ziele der Grundschritte, das weißt du aus der letzten Einheit. Also ist die $j$-te Spalte von $AB$ gleich $A$ mal $j$-te Spalte von $B$.

Und jeder Eintrag davon ist Zeile von $A$ mal Spalte von $B$. Die seltsame Regel „Zeile mal Spalte“ ist also keine Willkür: Sie ist genau das, was „hintereinander ausführen“ bedeutet.`],
    [r`Wie viele Multiplikationen braucht es, zwei $n \times n$-Matrizen zu multiplizieren?`, r`Das Ergebnis hat $n^2$ Felder, jedes braucht $n$ Multiplikationen: zusammen $n^3$. Bei doppelter Größe also achtmal so viele.

Alle Felder sind aber unabhängig voneinander und lassen sich **gleichzeitig** ausrechnen. Dafür sind Grafikkarten gebaut, und deshalb laufen KIs auf ihnen.`]
  ],
  merk: [['Matrixprodukt', r`(AB)_{ij} = \sum_k A_{ik} B_{kj}`, 'Zeile mal Spalte. Bedeutet: erst B, dann A.'], ['Formregel', r`(m \times n)(n \times p) \to (m \times p)`, 'Innen gleich, außen bleibt.']],
  a: [
    { g: R => { const A = [[nz(R, -3, 4), nz(R, -3, 4)], [nz(R, -3, 4), nz(R, -3, 4)]], B = [[nz(R, -3, 4), nz(R, -3, 4)], [nz(R, -3, 4), nz(R, -3, 4)]], C = mal(A, B); return { q: r`Berechne $${Mx(A)} ${Mx(B)}$. Gib die vier Einträge zeilenweise an: oben links; oben rechts; unten links; unten rechts.`, a: C.flat(), l: r`$$${Mx(C)}$$ Zum Beispiel oben links: $${A[0][0]} \cdot (${B[0][0]}) + (${A[0][1]}) \cdot (${B[1][0]}) = ${C[0][0]}$.` }; }, q: '', h: ['Oben links: obere Zeile links mal linke Spalte rechts.', 'Mach es Feld für Feld, vier Skalarprodukte.'] },
    { q: r`$A$ hat die Form $4 \times 768$, $B$ hat $768 \times 50$. Welche Form hat $AB$?`, o: [r`$768 \times 768$`, r`$50 \times 4$`, 'Das Produkt gibt es nicht.', r`$4 \times 50$`], a: 3, h: ['Schreib die Formen nebeneinander. Welche Zahlen stehen innen?'], l: r`Innen steht zweimal 768, das passt und verschwindet. Übrig bleibt $4 \times 50$. In Sprachmodellen sind solche Formen Alltag: 4 Wörter mit je 768 Zahlen werden zu 4 Wörtern mit je 50.` },
    { q: r`Zwei $1000 \times 1000$-Matrizen werden multipliziert. Wie viele Multiplikationen sind das? Antworte in Milliarden.`, a: 1, h: [r`$n^3$ mit $n = 1000$`], l: r`$1000^3 = 10^9$, eine Milliarde. Eine moderne Grafikkarte schafft davon viele Tausend pro Sekunde.`, r: () => 1000 ** 3 / 1e9 },
    { k: 1, q: r`Zwei Körperumrisse sollen aufeinandergelegt werden, wie beim Abgleich medizinischer 3D-Modelle. Umriss P hat die Punkte $(0;0),\ (4;0),\ (2;3)$. Umriss Q ist derselbe, nur verschoben und etwas verrauscht: $(5;1),\ (9;2),\ (7;3)$. Welche Verschiebung $\vec t$ macht die Summe der quadrierten Abstände $\sum |\vec p_i + \vec t - \vec q_i|^2$ am kleinsten?`, a: [5, 1], h: [r`Leite nach $t_x$ ab. Die $x$- und $y$-Richtung kannst du getrennt behandeln.`, r`$\sum 2\,(p_{x,i} + t_x - q_{x,i}) = 0$`, r`Also $t_x = $ Mittelwert von $q_x$ minus Mittelwert von $p_x$.`], l: r`Mittelpunkt von P: $(2;\,1)$. Mittelpunkt von Q: $(7;\,2)$. Verschiebung: $(5;\,1)$. Die beste Verschiebung legt immer die **Schwerpunkte** aufeinander. Das Verfahren ICP benutzt genau das: Es ordnet in jeder Runde jedem Punkt den nächsten Nachbarn zu, legt die Schwerpunkte aufeinander, sucht die beste Drehung und beginnt von vorn.`, r: () => { const P = [[0, 0], [4, 0], [2, 3]], Q = [[5, 1], [9, 2], [7, 3]], m = (L, k) => L.reduce((s, p) => s + p[k], 0) / 3; return [m(Q, 0) - m(P, 0), m(Q, 1) - m(P, 1)]; } }
  ]
});

const SW = [[1.2, -.8, .5], [-.6, 1, 1.4]], SB = [.2, -.5];
einheit({
  t: 'Eine Netzschicht', l: 'Viele Neuronen nebeneinander sind einfach eine Matrix. Und du schreibst deine erste Zeile Code.',
  p: r`Drei Eingaben links, zwei Neuronen rechts. Jede Linie ist ein Gewicht: Je dicker, desto stärker, Beere heißt positiv, Aprikose negativ.

Verändere die Eingaben. Jedes Neuron rechnet sein eigenes Skalarprodukt, aber beide benutzen dieselben Eingaben. Finde eine Einstellung, bei der das obere Neuron klar positiv und das untere klar negativ ist.`,
  fig: {
    h: 320, s: { x1: 1, x2: .5, x3: -1 }, ctl: [['x1', 'Eingabe 1', -2, 2, .1], ['x2', 'Eingabe 2', -2, 2, .1], ['x3', 'Eingabe 3', -2, 2, .1]],
    zeig: (g, s) => { const x = [s.x1, s.x2, s.x3], lx = Math.min(130, g.W * .2), rx = g.W - Math.min(170, g.W * .28), ey = [55, 160, 265], ny = [105, 215]; SW.forEach((z, i) => z.forEach((w, j) => g.linie(lx, ey[j], rx, ny[i], { c: w > 0 ? 'acc' : 'apr', w: Math.abs(w) * 6, o: .25 + .6 * Math.min(1, Math.abs(x[j]) / 2) }))); x.forEach((v, j) => { g.pt(lx, ey[j], { c: 'w', r: 27 }); g.text(lx, ey[j], zahl(v, 1), { a: 'middle', dy: 5 }); }); SW.forEach((z, i) => { const v = z.reduce((a, w, j) => a + w * x[j], SB[i]); g.pt(rx, ny[i], { c: v > 0 ? 't2' : 't4', r: 32 }); g.text(rx, ny[i], zahl(v, 2), { a: 'middle', dy: 5, b: 1 }); }); },
    aus: s => { const x = [s.x1, s.x2, s.x3]; return SW.map((z, i) => `Neuron ${i + 1}: ${z.map((w, j) => `${zahl(w, 1)} · ${zahl(x[j], 1)}`).join(' + ')} + ${zahl(SB[i], 1)}`).join('<br>'); },
    ziel: ['Ziel: oben über 2, unten unter −2', s => { const x = [s.x1, s.x2, s.x3], v = SW.map((z, i) => z.reduce((a, w, j) => a + w * x[j], SB[i])); return v[0] > 2 && v[1] < -2; }, 'Geschafft. Du hast eine Eingabe gefunden, die zum Muster des ersten Neurons passt und dem des zweiten widerspricht.']
  },
  f: r`Ein Neuron mit mehreren Eingaben rechnet $z = \vec w \cdot \vec x + b$. Bei mehreren Neuronen stapelt man die Gewichte: **eine Zeile pro Neuron**.

$$\vec z = W\,\vec x + \vec b \qquad ${V('z_1', 'z_2')} = ${Mx([['w_{11}', 'w_{12}', 'w_{13}'], ['w_{21}', 'w_{22}', 'w_{23}']])} ${V('x_1', 'x_2', 'x_3')} + ${V('b_1', 'b_2')}$$

Danach kommt noch eine Funktion wie $\sigma$ auf jeden Eintrag einzeln. Fertig ist eine **Schicht**.

Die Anzahl der lernbaren Zahlen (**Parameter**) einer Schicht mit $n$ Eingaben und $m$ Neuronen:

$$m \cdot n + m$$

### Dein erster Code

Die App führt JavaScript aus, das läuft ohne Installation auf jedem iPad. Mehr als das hier brauchst du am Anfang nicht:

\`\`\`
const a = [3, 1, 2];       // eine Liste, also ein Vektor
a[0]                       // der erste Eintrag: 3 (gezählt wird ab 0)
a.length                   // wie viele Einträge: 3

let summe = 0;             // eine Zahl, die sich ändern darf
for (let i = 0; i < a.length; i++) {
  summe += a[i];           // addiert a[0], dann a[1], dann a[2]
}
\`\`\`

Die \`for\`-Schleife ist das $\sum$ aus den Formeln: Zähl $i$ hoch und addiere jedes Mal etwas dazu.`.replace(/\\`/g, '`'),
  her: [
    [r`Eine Schicht mit 3 Eingaben und 2 Neuronen. Welche Form muss $W$ haben, damit $W\vec x$ zwei Zahlen ergibt?`, r`$(2 \times 3)\cdot(3 \times 1) \to (2 \times 1)$. Also 2 Zeilen, 3 Spalten. Zeile $i$ enthält die Gewichte von Neuron $i$.`],
    [r`Statt eines Beispiels willst du 100 auf einmal durchrechnen. Wie geht das ohne Schleife?`, r`Schreib die 100 Vektoren als Spalten nebeneinander in eine Matrix $X$ der Form $3 \times 100$. Dann ist

$$W X: \quad (2 \times 3)\cdot(3 \times 100) \to (2 \times 100)$$

100 Ergebnisse in einer einzigen Multiplikation. So einen Stapel nennt man **Batch**. Das ist der Grund, warum Training auf Grafikkarten so schnell ist.`],
    [r`Übersetze $\sum_i a_i b_i$ in Code. Was steht vor der Schleife, was darin, was danach?`, r`Davor: eine Summe, die bei 0 startet. Darin: ein Produkt dazuzählen. Danach: das Ergebnis zurückgeben. Genau das füllst du gleich in den Aufgaben aus.`]
  ],
  merk: [['Schicht', r`\vec z = W \vec x + \vec b`, 'Eine Zeile von W pro Neuron.'], ['Parameter einer Schicht', r`m \cdot n + m`, 'n Eingaben, m Neuronen, jedes mit eigener Verschiebung.']],
  a: [
    { g: R => { const n = ganz(R, 3, 12) * 10, m = ganz(R, 2, 9); return { q: r`Eine Schicht hat ${n} Eingaben und ${m} Neuronen. Wie viele Parameter sind das, mit Verschiebungen?`, a: n * m + m, tol: 0, l: r`$${m} \cdot ${n} + ${m} = ${n * m + m}$` }; }, q: '', h: ['Jedes Neuron hat ein Gewicht pro Eingabe und eine Verschiebung.'] },
    { q: r`Fülle die Lücke. Die Funktion soll das Skalarprodukt zweier Listen ausrechnen.`, code: { start: `function skalar(a, b) {
  let summe = 0;
  for (let i = 0; i < a.length; i++) {
    summe += ___;
  }
  return summe;
}`, loesung: `function skalar(a, b) {
  let summe = 0;
  for (let i = 0; i < a.length; i++) {
    summe += a[i] * b[i];
  }
  return summe;
}`, tests: [['skalar([1, 2], [3, 4])', 11], ['skalar([1, 0, -1], [5, 7, 5])', 0]] }, h: [r`In der Formel steht $a_i \cdot b_i$. Den Eintrag Nummer $i$ von \`a\` schreibt man \`a[i]\`.`.replace(/\\`/g, '`'), 'Malnehmen ist ein Sternchen: `*`.'], l: 'Eintrag mal Eintrag, und die Schleife addiert auf.' },
    { q: r`Jetzt die ganze Matrix. \`W\` ist eine Liste von Zeilen, \`W[0]\` ist also die erste Zeile. Benutze die Funktion \`skalar\` von eben.`.replace(/\\`/g, '`'), code: { start: `function skalar(a, b) {
  let summe = 0;
  for (let i = 0; i < a.length; i++) summe += a[i] * b[i];
  return summe;
}

function schicht(W, x, b) {
  const z = [];
  for (let i = 0; i < W.length; i++) {
    z.push(___);   // hängt einen Eintrag an z an
  }
  return z;
}`, loesung: `function skalar(a, b) {
  let summe = 0;
  for (let i = 0; i < a.length; i++) summe += a[i] * b[i];
  return summe;
}

function schicht(W, x, b) {
  const z = [];
  for (let i = 0; i < W.length; i++) {
    z.push(skalar(W[i], x) + b[i]);
  }
  return z;
}`, tests: [['schicht([[1, 2], [3, 4]], [1, 1], [0, 0])', [3, 7]], ['schicht([[1, 0, 2]], [5, 9, 1], [-3])', [4]]] }, h: [r`Neuron $i$ rechnet: Zeile $i$ mal $\vec x$, plus $b_i$.`, 'Die Zeile ist `W[i]`, das Skalarprodukt also `skalar(W[i], x)`.', 'Vergiss die Verschiebung `b[i]` nicht.'], l: 'Das ist eine vollständige Netzschicht, nur ohne die Kurve am Ende.' },
    { k: 1, q: r`Ein kleines Netz bekommt Bilder mit $28 \times 28$ Bildpunkten. Die erste Schicht hat 128 Neuronen, die zweite 10 (eins pro Ziffer). Wie viele Parameter hat das ganze Netz?`, a: 101770, tol: 0, h: [r`Eingaben: $28 \cdot 28 = 784$.`, r`Erste Schicht: $128 \cdot 784 + 128$.`, 'Die zweite Schicht hat 128 Eingaben, nämlich die Ausgaben der ersten.'], l: r`Erste Schicht: $100\,352 + 128 = 100\,480$. Zweite: $10 \cdot 128 + 10 = 1\,290$. Zusammen $101\,770$. Das klassische Netz, das handgeschriebene Ziffern liest.`, r: () => 128 * 784 + 128 + 10 * 128 + 10 }
  ]
});
