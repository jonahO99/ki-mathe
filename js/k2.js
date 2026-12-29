kapitel(2, 'Vektoren und Matrizen');
const V = (...a) => r`\begin{pmatrix}${a.join(r`\\`)}\end{pmatrix}`;
const Mx = M => r`\begin{pmatrix}${M.map(z => z.join('&')).join(r`\\`)}\end{pmatrix}`;

einheit({
  v: 2, t: 'Vektoren', l: 'Für eine KI ist alles eine Liste von Zahlen: ein Bild, ein Wort, ein Satz.',
  p: r`Zieh an den Spitzen der beiden Pfeile. Jeder Pfeil ist nichts weiter als zwei Zahlen: wie weit nach rechts, wie weit nach oben.

Der schwarze Pfeil ist die **Summe**. Schaffst du es, dass er verschwindet?`,
  fig: {
    gleich: 1, h: 400, x: [-6, 6], y: [-4, 4], s: { a: [3, 1], b: [1, 2] },
    zieh: [[s => s.a, (s, x, y) => { s.a = [Math.round(x * 2) / 2, Math.round(y * 2) / 2]; }], [s => s.b, (s, x, y) => { s.b = [Math.round(x * 2) / 2, Math.round(y * 2) / 2]; }]],
    zeig: (g, s) => { g.gitter(); g.achsen(); const c = [s.a[0] + s.b[0], s.a[1] + s.b[1]]; g.linie(...s.a, ...c, { c: 'mut', d: 1, w: 1.5 }); g.linie(...s.b, ...c, { c: 'mut', d: 1, w: 1.5 }); g.pfeil(0, 0, ...c, { c: 'ink' }); g.pfeil(0, 0, ...s.a, { c: 'acc' }); g.pfeil(0, 0, ...s.b, { c: 'apr' }); g.text(...s.a, 'a', { dx: 10, dy: -8, c: 'acc', b: 1 }); g.text(...s.b, 'b', { dx: 10, dy: -8, c: 'apr', b: 1 }); if (Math.hypot(...c) > .4) g.text(...c, 'a + b', { dx: 10, dy: -8, b: 1 }); },
    aus: s => `a = (${zahl(s.a[0], 1)}; ${zahl(s.a[1], 1)}), b = (${zahl(s.b[0], 1)}; ${zahl(s.b[1], 1)}), a + b = (${zahl(s.a[0] + s.b[0], 1)}; ${zahl(s.a[1] + s.b[1], 1)}), Länge von a = ${zahl(Math.hypot(...s.a))}`,
    ziel: ['Ziel: a + b = (0; 0), aber a nicht null', s => s.a[0] + s.b[0] === 0 && s.a[1] + s.b[1] === 0 && Math.hypot(...s.a) > 0, 'Genau. b ist jetzt das Gegenteil von a: gleich lang, umgekehrte Richtung.']
  },
  z: [[r`\vec a`, 'ein Vektor, also eine Liste von Zahlen. Der Pfeil darüber sagt nur: Das ist eine Liste'], ['a_1', 'die erste Zahl in der Liste, gesprochen „a eins“'], [r`${V('2', '5')}`, 'so schreibt man die Liste auf, erste Zahl oben']],
  f: r`Ein **Vektor** ist eine Liste von Zahlen. Mehr nicht. Hat sie zwei Zahlen, kann man sie als Pfeil zeichnen.

**Addieren:** oben plus oben, unten plus unten.

$$${V(3, 1)} + ${V(1, 2)} = ${V(4, 3)}$$

**Mit einer Zahl malnehmen:** jede Zahl in der Liste malnehmen. Der Pfeil wird dadurch länger.

$$3 \cdot ${V(2, 1)} = ${V(6, 3)}$$

In einer KI ist fast alles so eine Liste. Ein Bildpunkt sind drei Zahlen (Rot, Grün, Blau), ein Wort oft mehrere Tausend. Zeichnen kann man das nicht mehr, aber gerechnet wird genauso.`,
  b: r`$$2 \cdot ${V(3, -1)} + ${V(1, 4)}$$

1. Erst malnehmen: $${V('2 \\cdot 3', '2 \\cdot (-1)')} = ${V(6, -2)}$
2. Dann addieren, oben und unten getrennt: $${V('6 + 1', '-2 + 4')} = ${V(7, 2)}$`,
  her: [
    [r`Was macht das Addieren mit den Pfeilen?`, r`Es hängt sie aneinander: Lauf erst den einen Pfeil entlang, dann von dort den anderen. Wo du ankommst, zeigt der Summenpfeil hin.`],
    [r`Wie kommt man vom Punkt $\vec a$ zum Punkt $\vec b$?`, r`Mit dem Pfeil $\vec b - \vec a$, auch „Ziel minus Start“. Probe: Startest du bei $\vec a$ und gehst $\vec b - \vec a$ dazu, landest du bei $\vec b$.`]
  ],
  a: [
    { id: 'n1', e: 1, g: R => { const a = [ganz(R, 1, 6), ganz(R, 1, 6)], b = [ganz(R, 1, 6), ganz(R, 1, 6)]; return { q: r`Berechne $${V(...a)} + ${V(...b)}$. Gib zuerst die obere Zahl an.`, a: [a[0] + b[0], a[1] + b[1]], l: r`Oben $${a[0]} + ${b[0]} = ${a[0] + b[0]}$, unten $${a[1]} + ${b[1]} = ${a[1] + b[1]}$.` }; }, q: '', h: ['Oben und unten getrennt addieren.'] },
    { id: 'n2', e: 1, g: R => { const k = ganz(R, 2, 5), a = [ganz(R, 1, 5), -ganz(R, 1, 5)]; return { q: r`Berechne $${k} \cdot ${V(...a)}$.`, a: [k * a[0], k * a[1]], l: r`$${k} \cdot ${a[0]} = ${k * a[0]}$ und $${k} \cdot (${a[1]}) = ${k * a[1]}$` }; }, q: '', h: ['Beide Zahlen malnehmen.'] },
    { id: 'o5_0', g: R => { const a = [nz(R, -5, 5), nz(R, -5, 5)], b = [nz(R, -5, 5), nz(R, -5, 5)], k = ganz(R, 2, 4); return { q: r`Berechne $${k}\,${V(...a)} + ${V(...b)}$.`, a: [k * a[0] + b[0], k * a[1] + b[1]], l: r`Oben: $${k} \cdot (${a[0]}) + (${b[0]}) = ${k * a[0] + b[0]}$. Unten: $${k} \cdot (${a[1]}) + (${b[1]}) = ${k * a[1] + b[1]}$.` }; }, q: '', h: ['Rechne die oberen und die unteren Einträge getrennt.'] },
    { id: 'n3', q: r`Welcher Vektor führt vom Punkt $(2;\,1)$ zum Punkt $(5;\,7)$?`, a: [3, 6], h: ['Ziel minus Start.'], l: r`$(5 - 2;\ 7 - 1) = (3;\,6)$`, r: () => [5 - 2, 7 - 1] },
    { id: 'n4', k: 1, q: r`Welche Zahlen $x$ und $y$ passen? $$x \cdot ${V(1, 2)} + y \cdot ${V(1, -1)} = ${V(5, 4)}$$`, a: [3, 2], h: [r`Lies die obere und die untere Zeile als zwei Gleichungen: $x + y = 5$ und $2x - y = 4$.`, 'Addiere beide Gleichungen, dann fällt y weg.'], l: r`Addiert: $3x = 9$, also $x = 3$ und $y = 2$.`, r: () => { for (let x = -9; x < 10; x++) for (let y = -9; y < 10; y++) if (x + y === 5 && 2 * x - y === 4) return [x, y]; } }
  ]
});

einheit({
  id: '5b', v: 2, t: 'Länge und Abstand', l: 'Pythagoras sagt dir, wie lang ein Vektor ist und wie weit zwei auseinanderliegen.',
  p: r`Zieh an der Spitze. Der Pfeil ist die lange Seite eines rechtwinkligen Dreiecks. Die beiden kurzen Seiten sind genau seine zwei Zahlen.

Finde einen Pfeil, der genau 5 lang ist, aber nicht waagerecht oder senkrecht liegt.`,
  fig: {
    gleich: 1, h: 380, x: [-6, 6], y: [-4, 4.6], s: { a: [2, 1] }, zieh: [[s => s.a, (s, x, y) => { s.a = [Math.round(x), Math.round(y)]; }]],
    zeig: (g, s) => { g.gitter(); g.achsen(); g.linie(0, 0, s.a[0], 0, { c: 'apr', w: 4 }); g.linie(s.a[0], 0, s.a[0], s.a[1], { c: 'apr', w: 4 }); g.pfeil(0, 0, ...s.a, { c: 'acc' }); },
    aus: s => `√(${s.a[0] ** 2} + ${s.a[1] ** 2}) = <big>${zahl(Math.hypot(...s.a))}</big>`,
    ziel: ['Ziel: genau 5 lang, aber schräg', s => Math.hypot(...s.a) === 5 && s.a[0] && s.a[1], 'Gefunden. 3, 4 und 5 sind das bekannteste rechtwinklige Dreieck.']
  },
  z: [[r`|\vec a|`, 'die Länge des Vektors, mit Strichen wie beim Betrag'], [r`\vec b - \vec a`, 'der Pfeil von a nach b']],
  f: r`Quadrieren, addieren, Wurzel ziehen:

$$|\vec a| = \sqrt{a_1^2 + a_2^2}$$

Hat die Liste mehr Zahlen, kommen unter der Wurzel einfach weitere Quadrate dazu. Das klappt auch mit 1000 Zahlen.

**Abstand:** Wie weit liegen zwei Punkte auseinander? Zieh sie voneinander ab und nimm davon die Länge.`,
  b: r`Wie weit ist es von $(1;\,2)$ nach $(4;\,6)$?

1. Abziehen: $(4 - 1;\ 6 - 2) = (3;\,4)$
2. Quadrieren und addieren: $9 + 16 = 25$
3. Wurzel: $\sqrt{25} = 5$`,
  her: [
    [r`Warum ist die Länge in der Ebene $\sqrt{a_1^2 + a_2^2}$?`, r`Der Pfeil ist die lange Seite eines rechtwinkligen Dreiecks. Die kurzen Seiten sind $a_1$ (waagerecht) und $a_2$ (senkrecht). Pythagoras: $|\vec a|^2 = a_1^2 + a_2^2$.`],
    [r`Und mit drei Einträgen? Benutze Pythagoras zweimal.`, r`Erst in der Bodenebene: Die Diagonale $d$ erfüllt $d^2 = a_1^2 + a_2^2$. Dann steht $a_3$ senkrecht auf dem Boden, also

$$|\vec a|^2 = d^2 + a_3^2 = a_1^2 + a_2^2 + a_3^2$$

So geht es mit jedem weiteren Eintrag weiter. Darum gilt die Formel auch in 1000 Dimensionen, die sich niemand vorstellen kann.`],
    [r`Wo hast du „Abstand quadrieren und addieren“ schon einmal gesehen?`, r`Beim quadratischen Fehler in Einheit 2. Der Fehler misst also, wie weit die Liste der Vorhersagen von der Liste der wahren Werte entfernt ist.`]
  ],
  merk: [['Länge eines Vektors', r`|\vec a| = \sqrt{a_1^2 + \dots + a_n^2}`, 'Pythagoras, egal wie lang die Liste ist.'], ['Abstand', r`|\vec b - \vec a|`, 'Abziehen, dann die Länge nehmen.']],
  a: [
    { id: 'o5_1', e: 1, g: R => { const T3 = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]][ganz(R, 0, 3)], v = R() < .5 ? [T3[0], -T3[1]] : [-T3[1], T3[0]]; return { q: r`Wie lang ist $${V(...v)}$?`, a: T3[2], l: r`$\sqrt{${v[0] ** 2} + ${v[1] ** 2}} = \sqrt{${T3[2] ** 2}} = ${T3[2]}$` }; }, q: '', h: ['Quadrieren, addieren, Wurzel ziehen. Minuszeichen verschwinden beim Quadrieren.'] },
    { id: 'n1', e: 1, q: r`Wie lang ist der Vektor $(2;\,1;\,2)$ mit drei Zahlen?`, a: 3, h: ['Alle drei quadrieren und addieren, dann die Wurzel.'], l: r`$\sqrt{4 + 1 + 4} = \sqrt 9 = 3$`, r: () => Math.hypot(2, 1, 2) },
    { id: 'n2', q: r`Wie weit ist es von $(1;\,1)$ nach $(7;\,9)$?`, a: 10, h: ['Zuerst Ziel minus Start.', r`$(6;\,8)$`], l: r`$\sqrt{36 + 64} = \sqrt{100} = 10$`, r: () => Math.hypot(7 - 1, 9 - 1) },
    { id: 'o5_2', q: r`Zwei Bildpunkte haben die Farben $(200;\,180;\,170)$ und $(188;\,176;\,167)$ (Rot, Grün, Blau). Wie weit sind sie auseinander?`, a: 13, h: ['Bilde zuerst die Differenz: drei Zahlen.', r`Die Differenz ist $(12;\,4;\,3)$.`], l: r`$\sqrt{12^2 + 4^2 + 3^2} = \sqrt{144 + 16 + 9} = \sqrt{169} = 13$. Mit solchen Farbabständen erkennen Programme, ob zwei Flächen zusammengehören.`, r: () => Math.hypot(200 - 188, 180 - 176, 170 - 167) },
    { id: 'o5_3', k: 1, q: r`Ein Vektor hat 10 000 Einträge, und jeder einzelne ist $0,01$. Winzig, oder? Wie lang ist er?`, a: 1, h: [r`Unter der Wurzel stehen 10 000 gleiche Summanden.`, r`$0,01^2 = 0,0001$`], l: r`$\sqrt{10\,000 \cdot 0,0001} = \sqrt{1} = 1$. In hohen Dimensionen summieren sich viele kleine Abweichungen zu einer großen. Darum muss man in großen Netzen genau aufpassen, wie groß die Startwerte sind.`, r: () => Math.sqrt(1e4 * .01 ** 2) }
  ]
});

einheit({
  v: 2, t: 'Skalarprodukt', l: 'Zwei Listen rein, eine Zahl raus. Die wichtigste Rechnung in jeder KI.',
  p: r`Zieh an den Pfeilen. Die große Zahl ist das **Skalarprodukt**. Unter dem Bild siehst du, wie sie entsteht.

Wann ist sie positiv, wann negativ? Und wann genau null?`,
  fig: {
    gleich: 1, h: 400, x: [-6, 6], y: [-4, 4], s: { a: [4, 1], b: [2, 3] },
    zieh: [[s => s.a, (s, x, y) => { s.a = [Math.round(x * 2) / 2, Math.round(y * 2) / 2]; }], [s => s.b, (s, x, y) => { s.b = [Math.round(x * 2) / 2, Math.round(y * 2) / 2]; }]],
    zeig: (g, s) => { g.gitter(); g.achsen(); const d = s.a[0] * s.b[0] + s.a[1] * s.b[1], n = s.a[0] ** 2 + s.a[1] ** 2; if (n) { const f = [d / n * s.a[0], d / n * s.a[1]]; g.linie(...s.b, ...f, { c: 'mut', d: 1, w: 1.5 }); g.linie(0, 0, ...f, { c: d >= 0 ? 'apr2' : 'mut', w: 10, o: .45 }); } g.pfeil(0, 0, ...s.a, { c: 'acc' }); g.pfeil(0, 0, ...s.b, { c: 'apr' }); g.text(...s.a, 'a', { dx: 10, dy: -8, c: 'acc', b: 1 }); g.text(...s.b, 'b', { dx: 10, dy: -8, c: 'apr', b: 1 }); },
    aus: s => { const d = s.a[0] * s.b[0] + s.a[1] * s.b[1], l = Math.hypot(...s.a) * Math.hypot(...s.b); return `a · b = ${zahl(s.a[0], 1)} · ${zahl(s.b[0], 1)} + ${zahl(s.a[1], 1)} · ${zahl(s.b[1], 1)} = <big>${zahl(d, 2)}</big>${l ? `, Winkel ${zahl(Math.acos(Math.max(-1, Math.min(1, d / l))) * 180 / Math.PI, 0)}°` : ''}`; },
    ziel: ['Ziel: Skalarprodukt genau 0, beide Pfeile mindestens 2 lang', s => s.a[0] * s.b[0] + s.a[1] * s.b[1] === 0 && Math.hypot(...s.a) >= 2 && Math.hypot(...s.b) >= 2, 'Genau: Sie stehen senkrecht aufeinander. In Richtung von a hat b dann keinen Anteil.']
  },
  z: [[r`\vec a \cdot \vec b`, 'das Skalarprodukt der Listen a und b. Es kommt eine einzige Zahl heraus'], [r`\vec w`, 'die Gewichte eines Neurons, jetzt als Liste']],
  f: r`Nimm die ersten Zahlen miteinander mal, dann die zweiten und so weiter. Dann alles addieren:

$$${V('a_1', 'a_2')} \cdot ${V('b_1', 'b_2')} = a_1 b_1 + a_2 b_2$$

Das Ergebnis sagt, wie gut die beiden zusammenpassen:

- **positiv:** Sie zeigen ungefähr in dieselbe Richtung.
- **null:** Sie stehen senkrecht aufeinander.
- **negativ:** Sie zeigen auseinander.

### Wozu das gut ist

Ein Neuron mit mehreren Eingaben rechnet genau das: jede Eingabe mal ihr Gewicht, alles addieren, Verschiebung dazu.

$$z = \vec w \cdot \vec x + b$$`,
  b: r`$$${V(2, 3)} \cdot ${V(4, -1)}$$

1. Oben mal oben: $2 \cdot 4 = 8$
2. Unten mal unten: $3 \cdot (-1) = -3$
3. Addieren: $8 - 3 = 5$

Positiv, die beiden passen also ein bisschen zusammen.`,
  her: [
    [r`Was ergibt ein Vektor mit sich selbst, $\vec a \cdot \vec a$?`, r`$a_1^2 + a_2^2 + \dots = |\vec a|^2$. Die Länge steckt also schon im Skalarprodukt.`],
    [r`Warum ist es null, wenn die Pfeile senkrecht stehen? Probier $(3;\,0)$ und $(0;\,2)$.`, r`$3 \cdot 0 + 0 \cdot 2 = 0$. Der eine hat nur etwas nach rechts, der andere nur etwas nach oben. Sie haben nichts gemeinsam. Gedreht bleibt das so.`]
  ],
  merk: [['Skalarprodukt', r`\vec a \cdot \vec b = a_1 b_1 + a_2 b_2 + \dots`, 'Paarweise malnehmen, alles addieren.'], ['Neuron mit mehreren Eingaben', r`z = \vec w \cdot \vec x + b`, 'Passt die Eingabe zu meinem Muster w?']],
  a: [
    { id: 'n1', e: 1, g: R => { const a = [ganz(R, 1, 5), ganz(R, 1, 5)], b = [ganz(R, 1, 5), ganz(R, 1, 5)]; return { q: r`Berechne $${V(...a)} \cdot ${V(...b)}$.`, a: a[0] * b[0] + a[1] * b[1], l: r`$${a[0]} \cdot ${b[0]} + ${a[1]} \cdot ${b[1]} = ${a[0] * b[0]} + ${a[1] * b[1]} = ${a[0] * b[0] + a[1] * b[1]}$` }; }, q: '', h: ['Oben mal oben, unten mal unten, dann addieren.'] },
    { id: 'n2', e: 1, q: r`Das Skalarprodukt zweier Pfeile ist $-12$. Was weißt du?`, o: ['Sie zeigen ungefähr in dieselbe Richtung.', 'Sie stehen senkrecht.', 'Sie zeigen auseinander.'], a: 2, h: ['Zieh oben die Pfeile, bis die Zahl negativ ist.'], l: 'Negativ heißt: Der Winkel ist größer als 90°.' },
    { id: 'o6_0', g: R => { const a = [nz(R, -4, 5), nz(R, -4, 5), nz(R, -4, 5)], b = [nz(R, -4, 5), nz(R, -4, 5), nz(R, -4, 5)], P = a.map((x, i) => x * b[i]); return { q: r`Berechne $${V(...a)} \cdot ${V(...b)}$.`, a: P[0] + P[1] + P[2], l: r`$(${P[0]}) + (${P[1]}) + (${P[2]}) = ${P[0] + P[1] + P[2]}$` }; }, q: '', h: ['Oberes mal oberes, mittleres mal mittleres, unteres mal unteres. Dann addieren.'] },
    { id: 'n3', q: r`Ein Neuron schätzt, ob du die Klausur bestehst. Eingaben: 4 Lernstunden und 7 Stunden Schlaf. Gewichte $\vec w = (2;\,1)$, Verschiebung $b = -12$. Wie groß ist $z$?`, a: 3, h: [r`Zuerst das Skalarprodukt: $2 \cdot 4 + 1 \cdot 7$`, 'Dann die Verschiebung dazu.'], l: r`$2 \cdot 4 + 1 \cdot 7 - 12 = 15 - 12 = 3$. Positiv, das Neuron tippt also auf „bestanden“.`, r: () => 2 * 4 + 1 * 7 - 12 },
    { id: 'o6_1', k: 1, g: R => { const x = nz(R, 1, 4), y = nz(R, -4, 4), k = nz(R, -3, 3); return { q: r`Welche Zahl gehört an die Stelle $t$, damit $${V(x, y)}$ und $${V('t', k * x)}$ senkrecht aufeinander stehen?`, a: -k * y, l: r`Senkrecht heißt Skalarprodukt 0: $${x}\,t + (${y}) \cdot (${k * x}) = 0$, also $t = ${-k * y}$.` }; }, q: '', h: ['Senkrecht bedeutet: Das Skalarprodukt ist 0.', r`Stell die Gleichung auf und löse nach $t$ auf.`] }
  ]
});

einheit({
  id: '6b', v: 2, t: 'Wie ähnlich sind zwei Vektoren?', kurz: 'Ähnlichkeit', l: 'So merkt eine KI, dass „Katze“ und „Hund“ mehr gemeinsam haben als „Katze“ und „Auto“.',
  p: r`Beide Pfeile sind jetzt gleich lang, du drehst nur die Richtung. Die große Zahl heißt **Kosinus-Ähnlichkeit**.

Was kommt heraus, wenn beide genau gleich liegen? Und wenn sie in die Gegenrichtung zeigen?`,
  fig: {
    gleich: 1, h: 360, x: [-5, 5], y: [-3.4, 3.4], s: { a: 20, b: 80 }, ctl: [['a', 'Richtung a in Grad', 0, 360, 5], ['b', 'Richtung b in Grad', 0, 360, 5]],
    zeig: (g, s) => { g.achsen(); const q = w => [3 * Math.cos(w * Math.PI / 180), 3 * Math.sin(w * Math.PI / 180)]; const A = q(s.a), B = q(s.b); g.pfeil(0, 0, ...A, { c: 'acc' }); g.pfeil(0, 0, ...B, { c: 'apr' }); g.text(...A, 'a', { dx: 8, dy: -6, c: 'acc', b: 1 }); g.text(...B, 'b', { dx: 8, dy: -6, c: 'apr', b: 1 }); },
    aus: s => { let d = Math.abs(s.a - s.b); if (d > 180) d = 360 - d; return `Winkel ${zahl(d, 0)}°, Ähnlichkeit <big>${zahl(Math.cos(d * Math.PI / 180))}</big>`; },
    ziel: ['Ziel: Ähnlichkeit genau −1', s => Math.abs(Math.cos((s.a - s.b) * Math.PI / 180) + 1) < 1e-6, 'Genau entgegengesetzt. 1 heißt gleiche Richtung, 0 heißt senkrecht, −1 heißt Gegenteil.']
  },
  z: [[r`\alpha`, 'Alpha, der Winkel zwischen den beiden Pfeilen'], [r`\cos\alpha`, 'der Kosinus davon, eine Zahl zwischen −1 und 1']],
  f: r`Das Skalarprodukt hat einen Haken: Lange Pfeile bekommen automatisch große Zahlen. Will man nur wissen, ob die **Richtung** stimmt, teilt man durch beide Längen:

$$\cos\alpha = \frac{\vec a \cdot \vec b}{|\vec a| \cdot |\vec b|}$$

| Ergebnis | Bedeutung |
| 1 | gleiche Richtung |
| 0 | haben nichts miteinander zu tun |
| −1 | genau entgegengesetzt |

In einem Sprachmodell ist jedes Wort ein Vektor. Wörter mit ähnlicher Bedeutung zeigen in ähnliche Richtungen.`,
  b: r`$\vec a = (3;\,4)$ und $\vec b = (4;\,3)$.

1. Skalarprodukt: $3 \cdot 4 + 4 \cdot 3 = 24$
2. Längen: beide $\sqrt{9 + 16} = 5$
3. Teilen: $\frac{24}{5 \cdot 5} = 0{,}96$

Fast 1, also sehr ähnlich.`,
  her: [
    [r`Warum ist das wirklich der Kosinus? Wer den Kosinussatz kennt, kann es nachrechnen. Fang mit der dritten Dreiecksseite $\vec b - \vec a$ an.`, r`Ihre Länge zum Quadrat lässt sich ausmultiplizieren wie eine binomische Formel:

$$|\vec b - \vec a|^2 = |\vec b|^2 - 2\,\vec a \cdot \vec b + |\vec a|^2$$`],
    [r`Was sagt der Kosinussatz über dieselbe Seite?`, r`$$|\vec b - \vec a|^2 = |\vec a|^2 + |\vec b|^2 - 2\,|\vec a|\,|\vec b| \cos\alpha$$

Vergleich beide Zeilen. Fast alles ist gleich, übrig bleibt $\vec a \cdot \vec b = |\vec a|\,|\vec b| \cos\alpha$. Teilen durch die Längen, fertig.`]
  ],
  merk: [['Kosinus-Ähnlichkeit', r`\cos\alpha = \frac{\vec a \cdot \vec b}{|\vec a| \cdot |\vec b|}`, 'Nur die Richtung zählt, nicht die Länge.']],
  a: [
    { id: 'n1', e: 1, q: r`Zwei Wortvektoren haben die Ähnlichkeit $0,02$. Was heißt das?`, o: ['Sie bedeuten fast dasselbe.', 'Sie haben kaum etwas miteinander zu tun.', 'Sie sind Gegenteile.'], a: 1, h: ['Liegt 0,02 näher bei 1, bei 0 oder bei −1?'], l: 'Fast 0, die Pfeile stehen also beinahe senkrecht.' },
    { id: 'n2', e: 1, q: r`Das Skalarprodukt zweier Vektoren ist 10, ihre Längen sind 4 und 5. Wie groß ist die Ähnlichkeit?`, a: .5, h: [r`$\frac{10}{4 \cdot 5}$`], l: r`$\frac{10}{20} = 0,5$`, r: () => 10 / (4 * 5) },
    { id: 'n3', q: r`Jetzt komplett: Wie groß ist die Ähnlichkeit von $(3;\,4)$ und $(4;\,-3)$?`, a: 0, tol: .001, h: ['Rechne zuerst das Skalarprodukt aus.'], l: r`$3 \cdot 4 + 4 \cdot (-3) = 0$. Die Längen spielen dann keine Rolle mehr: Sie stehen senkrecht.`, r: () => (3 * 4 - 4 * 3) / 25 },
    { id: 'o6_2', q: r`Winzige Wortvektoren: Katze $(4;\,3)$, Hund $(3;\,4)$, Auto $(-4;\,3)$. Welches Paar hat Kosinus-Ähnlichkeit $0,96$?`, o: ['Katze und Auto', 'Hund und Auto', 'Katze und Hund'], a: 2, h: ['Alle drei Vektoren haben die Länge 5.', r`Teile das Skalarprodukt durch $5 \cdot 5 = 25$.`], l: r`Katze · Hund $= 12 + 12 = 24$, geteilt durch 25 ergibt $0,96$. Katze · Auto $= -16 + 9 = -7$, also $-0,28$. Hund · Auto $= 0$. Echte Sprachmodelle speichern Ähnlichkeit von Bedeutungen nach genau diesem Prinzip.` },
    { id: 'o6_3', k: 1, q: r`Du suchst einen Vektor der Länge 1, der zu $\vec g = (3;\,4)$ das **kleinste** mögliche Skalarprodukt hat. Gib ihn an. (Tipp fürs große Bild: $\vec g$ könnte ein Gradient sein.)`, a: [-.6, -.8], h: [r`$\vec u \cdot \vec g = 1 \cdot 5 \cdot \cos\alpha$. Wann ist $\cos\alpha$ am kleinsten?`, r`Bei $\alpha = 180°$, also genau entgegengesetzt zu $\vec g$.`, r`Teile $-\vec g$ durch seine Länge.`], l: r`$\cos\alpha = -1$, also $\vec u = -\frac{\vec g}{|\vec g|} = (-0,6;\,-0,8)$. Damit hast du gerade bewiesen, warum man beim Gradientenabstieg genau **gegen** den Gradienten läuft: Ein kleiner Schritt $\vec u$ ändert den Fehler etwa um $\nabla E \cdot \vec u$, und das ist in dieser Richtung am negativsten.`, r: () => { let m = 9, b; for (let i = 0; i < 36e4; i++) { const t = i / 36e4 * 2 * Math.PI, d = 3 * Math.cos(t) + 4 * Math.sin(t); if (d < m) { m = d; b = [Math.cos(t), Math.sin(t)]; } } return b; } }
  ]
});

einheit({
  v: 2, t: 'Matrix mal Vektor', l: 'Eine Matrix ist eine Zahlentabelle. Mal einen Vektor nehmen heißt: mehrere Skalarprodukte auf einmal.',
  p: r`Links steht eine Tabelle, das ist die **Matrix**. In der Mitte steht ein Vektor, rechts das Ergebnis.

Wähl eine Zeile aus. Die Zahlen dieser Zeile werden mit dem Vektor malgenommen, genau wie beim Skalarprodukt.`,
  fig: {
    h: 200, s: { i: 1, x: 2, y: 1 }, ctl: [['i', 'Zeile', 1, 2, 1], ['x', 'Vektor oben', -3, 3, 1], ['y', 'Vektor unten', -3, 3, 1]],
    zeig: (g, s) => { const M = [[3, 1], [2, 4]], e = M.map(z => z[0] * s.x + z[1] * s.y), b = Math.min(58, g.W / 7), o = { b, h: 46, n: 0 }; g.tafel(M, 2, 40, { ...o, fest: 't3', an: i => i === s.i - 1 }); g.text(2 * b + b * .5, 94, '·', { fs: 26, a: 'middle' }); g.tafel([[s.x], [s.y]], 3 * b, 40, { ...o, fest: 't4', an: () => 1 }); g.text(4 * b + b * .5, 94, '=', { fs: 24, a: 'middle' }); g.tafel(e.map(v => [v]), 5 * b, 40, { ...o, fest: 't1', an: i => i === s.i - 1 }); },
    aus: s => { const z = [[3, 1], [2, 4]][s.i - 1]; return `Zeile ${s.i}: ${z[0]} · (${s.x}) + ${z[1]} · (${s.y}) = <big>${z[0] * s.x + z[1] * s.y}</big>`; }
  },
  z: [['M', 'eine Matrix, also eine Tabelle aus Zahlen'], [r`M \vec x`, 'Matrix mal Vektor. Heraus kommt ein neuer Vektor']],
  f: r`Die Regel heißt **Zeile mal Spalte**:

$$${Mx([['a', 'b'], ['c', 'd']])} ${V('x', 'y')} = ${V('a x + b y', 'c x + d y')}$$

- Obere Zeile mal Vektor ergibt die obere Zahl.
- Untere Zeile mal Vektor ergibt die untere Zahl.

Jede Zeile ist also ein eigenes Skalarprodukt. Hat die Matrix drei Zeilen, kommen drei Zahlen heraus.`,
  b: r`$$${Mx([[3, 1], [2, 4]])} ${V(2, 1)}$$

1. Obere Zeile: $3 \cdot 2 + 1 \cdot 1 = 7$
2. Untere Zeile: $2 \cdot 2 + 4 \cdot 1 = 8$

Ergebnis: $${V(7, 8)}$`,
  her: [
    [r`Welche Matrix lässt jeden Vektor unverändert?`, r`Die obere Zahl soll $x$ bleiben, also $1 \cdot x + 0 \cdot y$. Die untere soll $y$ bleiben, also $0 \cdot x + 1 \cdot y$:

$$${Mx([[1, 0], [0, 1]])}$$

Sie heißt **Einheitsmatrix** und ist unter den Matrizen das, was die 1 unter den Zahlen ist.`],
    [r`Wie lang muss eine Zeile der Matrix sein, wenn der Vektor drei Zahlen hat?`, r`Auch drei, denn jede Zahl des Vektors braucht in der Zeile einen Partner. Die Anzahl der **Zeilen** darfst du dagegen frei wählen. Sie bestimmt, wie viele Zahlen herauskommen.`]
  ],
  merk: [['Matrix mal Vektor', r`\begin{pmatrix} a&b\\c&d \end{pmatrix}\begin{pmatrix} x\\y \end{pmatrix} = \begin{pmatrix} ax+by\\cx+dy \end{pmatrix}`, 'Jede Zeile ein Skalarprodukt.']],
  a: [
    { id: 'n1', e: 1, q: r`Nur die obere Zahl: $${Mx([[2, 5], [1, 1]])} ${V(3, 1)}$. Was kommt oben heraus?`, a: 11, h: [r`Obere Zeile mal Vektor: $2 \cdot 3 + 5 \cdot 1$`], l: r`$2 \cdot 3 + 5 \cdot 1 = 11$`, r: () => 2 * 3 + 5 },
    { id: 'n2', e: 1, g: R => { const M = [[ganz(R, 1, 4), ganz(R, 0, 4)], [ganz(R, 0, 4), ganz(R, 1, 4)]], v = [ganz(R, 1, 4), ganz(R, 1, 4)], e = M.map(z => z[0] * v[0] + z[1] * v[1]); return { q: r`Berechne $${Mx(M)} ${V(...v)}$.`, a: e, l: r`Oben: $${M[0][0]} \cdot ${v[0]} + ${M[0][1]} \cdot ${v[1]} = ${e[0]}$. Unten: $${M[1][0]} \cdot ${v[0]} + ${M[1][1]} \cdot ${v[1]} = ${e[1]}$.` }; }, q: '', h: ['Obere Zeile mal Vektor ergibt oben, untere Zeile mal Vektor ergibt unten.'] },
    { id: 'o7_0', g: R => { const M = [[nz(R, -4, 5), nz(R, -4, 5)], [nz(R, -4, 5), nz(R, -4, 5)]], v = [nz(R, -3, 4), nz(R, -3, 4)], e = M.map(z => z[0] * v[0] + z[1] * v[1]); return { q: r`Berechne $${Mx(M)} ${V(...v)}$.`, a: e, l: r`Oben: $${M[0][0]} \cdot (${v[0]}) + (${M[0][1]}) \cdot (${v[1]}) = ${e[0]}$. Unten: $${M[1][0]} \cdot (${v[0]}) + (${M[1][1]}) \cdot (${v[1]}) = ${e[1]}$.` }; }, q: '', h: ['Der obere Eintrag: obere Zeile mal Vektor, als Skalarprodukt.', 'Der untere Eintrag: untere Zeile mal Vektor.'] },
    { id: 'o7_2', q: r`Eine Matrix macht aus einem Vektor mit 3 Einträgen einen mit 2 Einträgen. Wie viele Zahlen stehen in ihr?`, a: 6, h: ['Jeder neue Eintrag braucht eine Zeile.', 'Jede Zeile muss so lang sein wie der Eingabevektor.'], l: r`2 Zeilen (eine pro Ausgabe) mal 3 Spalten (eine pro Eingabe) = 6. Man nennt sie eine $2 \times 3$-Matrix.`, r: () => 2 * 3 },
    { id: 'n3', k: 1, q: r`Welche Zahl gehört an die Stelle $t$? $$${Mx([[2, 't'], [1, 3]])} ${V(4, -1)} = ${V(5, 1)}$$`, a: 3, h: ['Nur die obere Zeile ist wichtig.', r`$2 \cdot 4 + t \cdot (-1) = 5$`], l: r`$8 - t = 5$, also $t = 3$.`, r: () => 2 * 4 - 5 }
  ]
});

const EFF = [[0, 0], [0, 3], [2, 3], [2, 2.4], [.7, 2.4], [.7, 1.8], [1.6, 1.8], [1.6, 1.2], [.7, 1.2], [.7, 0]];
einheit({
  id: '7b', v: 2, t: 'Matrizen als Maschinen', l: 'Drehen, strecken, spiegeln: Vier Zahlen verformen die ganze Ebene.',
  p: r`Eine Matrix nimmt einen Vektor und macht einen neuen daraus. Macht sie das mit jedem Punkt, verformt sich das ganze Bild, hier der Buchstabe F.

Achte auf die zwei Pfeile: Sie zeigen, wo „eins nach rechts“ und „eins nach oben“ landen. Stell das F auf den Kopf, ohne es zu spiegeln.`,
  fig: {
    gleich: 1, h: 420, x: [-5.4, 5.4], y: [-3.6, 3.6], s: { a: 1, b: 0, c: 0, d: 1 }, ctl: [['a', 'oben links', -2, 2, .25], ['b', 'oben rechts', -2, 2, .25], ['c', 'unten links', -2, 2, .25], ['d', 'unten rechts', -2, 2, .25]],
    zeig: (g, s) => { const f = (x, y) => [s.a * x + s.b * y, s.c * x + s.d * y]; for (let i = -6; i <= 6; i++) { g.weg([f(i, -6), f(i, 6)], { c: 'line', w: 1.2 }); g.weg([f(-6, i), f(6, i)], { c: 'line', w: 1.2 }); } g.achsen(); g.weg(EFF.map(q => f(q[0] * .9, q[1] * .9)), { zu: 1, f: 't1', c: 'apr', w: 2 }); g.pfeil(0, 0, ...f(1, 0), { c: 'acc' }); g.pfeil(0, 0, ...f(0, 1), { c: 'ink' }); },
    aus: s => T(r`$$${Mx([[zahl(s.a), zahl(s.b)], [zahl(s.c), zahl(s.d)]])}$$`),
    ziel: ['Ziel: F auf den Kopf drehen (180°)', s => s.a === -1 && !s.b && !s.c && s.d === -1, 'Geschafft. Beide Pfeile zeigen genau in die Gegenrichtung, das ist eine halbe Drehung.']
  },
  z: [[r`${V(1, 0)}`, 'ein Schritt nach rechts'], [r`${V(0, 1)}`, 'ein Schritt nach oben']],
  f: r`Schick den Schritt „eins nach rechts“ durch die Matrix:

$$${Mx([['a', 'b'], ['c', 'd']])} ${V(1, 0)} = ${V('a', 'c')}$$

Heraus kommt die **linke Spalte**. Mit „eins nach oben“ bekommst du die rechte Spalte.

Daraus folgt die wichtigste Leseregel für Matrizen:

- Linke Spalte: Hier landet „rechts“.
- Rechte Spalte: Hier landet „oben“.

Wer das weiß, sieht einer Matrix an, was sie tut.`,
  b: r`Was macht $${Mx([[2, 0], [0, 1]])}$?

1. Linke Spalte $${V(2, 0)}$: „Eins nach rechts“ wird zu „zwei nach rechts“.
2. Rechte Spalte $${V(0, 1)}$: „Oben“ bleibt, wie es ist.

Die Matrix zieht das Bild also doppelt so breit.`,
  her: [
    [r`Warum reicht es, nur diese zwei Schritte zu kennen?`, r`Jeder Punkt besteht aus ihnen. Der Punkt $(3;\,2)$ heißt: dreimal nach rechts, zweimal nach oben. Nach der Matrix heißt er: dreimal die linke Spalte plus zweimal die rechte Spalte.`],
    [r`Bau die Matrix, die alles um 90° gegen den Uhrzeigersinn dreht.`, r`Wohin wandern die Grundschritte? „Rechts“ wird zu „oben“: $${V(0, 1)}$. „Oben“ wird zu „links“: $${V(-1, 0)}$. Das sind die Spalten:

$$${Mx([[0, -1], [1, 0]])}$$

Stell sie oben ein und prüf es nach.`]
  ],
  merk: [['Matrix lesen', r`\begin{pmatrix} a&b\\c&d \end{pmatrix}: \text{ rechts} \to \begin{pmatrix} a\\c \end{pmatrix},\ \text{oben} \to \begin{pmatrix} b\\d \end{pmatrix}`, 'Die Spalten sind die Ziele der zwei Grundschritte.']],
  a: [
    { id: 'n1', e: 1, q: r`Wo landet „eins nach rechts“, also $${V(1, 0)}$, bei der Matrix $${Mx([[3, 5], [1, 2]])}$?`, a: [3, 1], h: ['Das ist einfach eine der beiden Spalten.'], l: r`Die linke Spalte: $(3;\,1)$.`, r: () => [3 * 1 + 5 * 0, 1 * 1 + 2 * 0] },
    { id: 'n2', e: 1, q: r`Was macht $${Mx([[3, 0], [0, 3]])}$ mit einem Bild?`, o: ['Es dreht sich.', 'Es wird dreimal so groß.', 'Es kippt um.'], a: 1, h: ['„Rechts“ landet drei nach rechts, „oben“ landet drei nach oben.'], l: 'Beide Richtungen werden verdreifacht, das Bild wächst gleichmäßig.' },
    { id: 'o7_1', q: r`Was macht $${Mx([[1, 0], [0, -1]])}$ mit einem Bild?`, o: ['Es dreht um 180°.', 'Es spiegelt oben und unten.', 'Es spiegelt links und rechts.', 'Es lässt alles, wie es ist.'], a: 1, h: ['Lies die Spalten: Wo landet „rechts“, wo landet „oben“?'], l: '„Rechts“ bleibt rechts, „oben“ wird zu unten. Das ist eine Spiegelung an der waagerechten Achse.' },
    { id: 'n3', q: r`Eine Matrix schickt „rechts“ nach $(0;\,1)$ und „oben“ nach $(1;\,0)$. Gib ihre vier Zahlen an: oben links; oben rechts; unten links; unten rechts.`, a: [0, 1, 1, 0], h: ['Schreib die beiden Ziele als Spalten nebeneinander.'], l: r`$${Mx([[0, 1], [1, 0]])}$. Rechts und oben tauschen die Plätze, das Bild wird an der Diagonalen gespiegelt.`, r: () => { const a = [0, 1], b = [1, 0]; return [a[0], b[0], a[1], b[1]]; } },
    { id: 'o7_3', k: 1, q: r`Eine Matrix schickt $${V(1, 0)}$ nach $${V(2, 1)}$ und $${V(1, 1)}$ nach $${V(0, 3)}$. Gib ihre vier Einträge an, in der Reihenfolge oben links; oben rechts; unten links; unten rechts.`, a: [2, -2, 1, 2], h: [r`Die erste Spalte kennst du sofort. Gesucht ist noch das Ziel von $${V(0, 1)}$.`, r`$${V(0, 1)} = ${V(1, 1)} - ${V(1, 0)}$`, r`Also liegt das Ziel bei $${V(0, 3)} - ${V(2, 1)}$.`], l: r`Zweite Spalte: $${V(-2, 2)}$. Die Matrix ist $${Mx([[2, -2], [1, 2]])}$. Probe: $${V('2 - 2', '1 + 2')} = ${V(0, 3)}$, stimmt.`, r: () => { const s1 = [2, 1], s2 = [0 - 2, 3 - 1]; return [s1[0], s2[0], s1[1], s2[1]]; } }
  ]
});

const MA = [[1, 2, 0], [3, 1, 2]], MB = [[2, 1], [0, 3], [4, 1]];
const mal = (A, B) => A.map(z => B[0].map((_, j) => z.reduce((s, v, k) => s + v * B[k][j], 0)));
einheit({
  v: 2, t: 'Matrizen multiplizieren', l: 'Lauter Skalarprodukte, Feld für Feld. Grafikkarten tun beim KI-Training fast nichts anderes.',
  p: r`Jedes Feld im Ergebnis entsteht aus einer **Zeile links** und einer **Spalte rechts**. Wähl mit den Reglern ein Feld aus und verfolge die Rechnung.

Kannst du das nächste Feld vorhersagen, bevor du es auswählst?`,
  fig: {
    h: 230, s: { i: 1, j: 1 }, ctl: [['i', 'Zeile links', 1, 2, 1], ['j', 'Spalte rechts', 1, 2, 1]],
    zeig: (g, s) => { const b = Math.min(52, g.W / 9.2), C = mal(MA, MB), x2 = 3 * b + b * .7, x3 = x2 + 2 * b + b * .9; g.tafel(MA, 2, 72, { b, h: 44, n: 0, fest: 't3', an: i => i === s.i - 1 }); g.text(3 * b + b * .28, 118, '·', { fs: 26 }); g.tafel(MB, x2, 50, { b, h: 44, n: 0, fest: 't4', an: (i, j) => j === s.j - 1 }); g.text(x2 + 2 * b + b * .2, 118, '=', { fs: 24 }); g.tafel(C, x3, 72, { b, h: 44, n: 0, fest: 't1', an: (i, j) => i === s.i - 1 && j === s.j - 1 }); },
    aus: s => `${MA[s.i - 1].map((v, k) => `${v} · ${MB[k][s.j - 1]}`).join(' + ')} = <big>${mal(MA, MB)[s.i - 1][s.j - 1]}</big>`
  },
  z: [['A B', 'Matrix A mal Matrix B. Zeilen laufen waagerecht, Spalten senkrecht']],
  f: r`Du kennst schon Matrix mal Vektor. Matrix mal Matrix ist dasselbe, nur mehrmals: einmal für jede Spalte der rechten Matrix.

**Das Feld in Zeile 1, Spalte 2** des Ergebnisses ist **Zeile 1 von links** mal **Spalte 2 von rechts**. Und so für jedes Feld.

$$${Mx([['a', 'b'], ['c', 'd']])} ${Mx([['e', 'f'], ['g', 'h']])} = ${Mx([['ae + bg', 'af + bh'], ['ce + dg', 'cf + dh']])}$$

Achtung: Die Reihenfolge ist wichtig. $AB$ und $BA$ sind meistens verschieden.`,
  b: r`$$${Mx([[1, 2], [3, 0]])} ${Mx([[4, 1], [0, 5]])}$$

- Oben links: Zeile $(1;\,2)$ mal Spalte $(4;\,0)$: $4 + 0 = 4$
- Oben rechts: Zeile $(1;\,2)$ mal Spalte $(1;\,5)$: $1 + 10 = 11$
- Unten links: Zeile $(3;\,0)$ mal Spalte $(4;\,0)$: $12 + 0 = 12$
- Unten rechts: Zeile $(3;\,0)$ mal Spalte $(1;\,5)$: $3 + 0 = 3$

Ergebnis: $${Mx([[4, 11], [12, 3]])}$`,
  her: [
    [r`Was bedeutet $AB$ für die Maschinen aus der letzten Einheit?`, r`Erst wird $B$ angewendet, dann $A$. Statt einen Vektor durch zwei Maschinen zu schicken, baut man eine einzige, die beides auf einmal macht. Das ist $AB$.`],
    [r`Warum kommt es auf die Reihenfolge an?`, r`Weil „erst drehen, dann spiegeln“ woanders endet als „erst spiegeln, dann drehen“. Probier es mit einem Blatt Papier.`]
  ],
  merk: [['Matrixprodukt', r`\text{Feld } (i, j) = \text{Zeile } i \text{ links} \cdot \text{Spalte } j \text{ rechts}`, 'Heißt: erst die rechte Matrix anwenden, dann die linke.']],
  a: [
    { id: 'n1', e: 1, q: r`Nur ein Feld: $${Mx([[2, 1], [0, 3]])} ${Mx([[5, 1], [4, 2]])}$. Was steht **oben links**?`, a: 14, h: [r`Obere Zeile links: $(2;\,1)$. Linke Spalte rechts: $(5;\,4)$.`], l: r`$2 \cdot 5 + 1 \cdot 4 = 14$`, r: () => 2 * 5 + 1 * 4 },
    { id: 'n2', e: 1, q: r`Dieselbe Rechnung: Was steht **unten rechts**?`, a: 6, h: [r`Untere Zeile links: $(0;\,3)$. Rechte Spalte rechts: $(1;\,2)$.`], l: r`$0 \cdot 1 + 3 \cdot 2 = 6$`, r: () => 0 * 1 + 3 * 2 },
    { id: 'n3', g: R => { const z = () => ganz(R, 0, 4), A = [[z(), z()], [z(), z()]], B = [[z(), z()], [z(), z()]], C = mal(A, B); return { q: r`Berechne $${Mx(A)} ${Mx(B)}$. Reihenfolge: oben links; oben rechts; unten links; unten rechts.`, a: C.flat(), l: r`$$${Mx(C)}$$ Zum Beispiel oben links: $${A[0][0]} \cdot ${B[0][0]} + ${A[0][1]} \cdot ${B[1][0]} = ${C[0][0]}$.` }; }, q: '', h: ['Mach es Feld für Feld, vier kleine Skalarprodukte.', 'Oben links: obere Zeile links mal linke Spalte rechts.'] },
    { id: 'n4', q: r`$B$ dreht ein Bild, $A$ spiegelt es. Was macht das Produkt $AB$?`, o: ['Erst drehen, dann spiegeln', 'Erst spiegeln, dann drehen', 'Beides gleichzeitig, die Reihenfolge ist egal'], a: 0, h: [r`In $A B \vec x$ steht $B$ direkt neben dem Vektor.`], l: r`$B$ steht dem Vektor am nächsten und ist zuerst dran.` },
    { id: 'o8_3', k: 1, q: r`Zwei Körperumrisse sollen aufeinandergelegt werden, wie beim Abgleich medizinischer 3D-Modelle. Umriss P hat die Punkte $(0;0),\ (4;0),\ (2;3)$. Umriss Q ist derselbe, nur verschoben und etwas verrauscht: $(5;1),\ (9;2),\ (7;3)$. Welche Verschiebung $\vec t$ macht die Summe der quadrierten Abstände $\sum |\vec p_i + \vec t - \vec q_i|^2$ am kleinsten?`, a: [5, 1], h: [r`Leite nach $t_x$ ab. Die $x$- und $y$-Richtung kannst du getrennt behandeln.`, r`$\sum 2\,(p_{x,i} + t_x - q_{x,i}) = 0$`, r`Also $t_x = $ Mittelwert von $q_x$ minus Mittelwert von $p_x$.`], l: r`Mittelpunkt von P: $(2;\,1)$. Mittelpunkt von Q: $(7;\,2)$. Verschiebung: $(5;\,1)$. Die beste Verschiebung legt immer die **Schwerpunkte** aufeinander. Das Verfahren ICP benutzt genau das: Es ordnet in jeder Runde jedem Punkt den nächsten Nachbarn zu, legt die Schwerpunkte aufeinander, sucht die beste Drehung und beginnt von vorn.`, r: () => { const P = [[0, 0], [4, 0], [2, 3]], Q = [[5, 1], [9, 2], [7, 3]], m = (L, k) => L.reduce((s, p) => s + p[k], 0) / 3; return [m(Q, 0) - m(P, 0), m(Q, 1) - m(P, 1)]; } }
  ]
});

einheit({
  id: '8b', v: 2, t: 'Welche Formen passen?', kurz: 'Formen', l: 'Mit einer kleinen Regel siehst du sofort, ob zwei Matrizen zusammenpassen. KI-Entwickler benutzen sie täglich.',
  p: r`Die Form einer Matrix ist „Zeilen mal Spalten“. Verändere die Größen der beiden Matrizen.

Wann passen sie zusammen? Und welche Form hat dann das Ergebnis?`,
  fig: {
    h: 230, s: { m: 2, n: 3, o: 4, p: 5 }, ctl: [['m', 'Zeilen links', 1, 6, 1], ['n', 'Spalten links', 1, 6, 1], ['o', 'Zeilen rechts', 1, 6, 1], ['p', 'Spalten rechts', 1, 6, 1]],
    zeig: (g, s) => { const q = Math.min(24, g.W / 21), k = (x, z, sp, f) => { for (let i = 0; i < z; i++) for (let j = 0; j < sp; j++) g.kasten(x + j * q, 100 - z * q / 2 + i * q, q - 2, q - 2, { f }); g.text(x + sp * q / 2, 205, `${z} × ${sp}`, { a: 'middle', b: 1 }); }, ok = s.n === s.o; k(0, s.m, s.n, 't3'); k(6.8 * q, s.o, s.p, 't4'); g.text(6.35 * q, 106, '·', { a: 'middle', fs: 22 }); if (ok) { g.text(13.3 * q, 106, '=', { a: 'middle', fs: 20 }); k(14 * q, s.m, s.p, 't1'); } else g.text(13.3 * q, 106, 'passt nicht', { c: 'acc', b: 1 }); },
    aus: s => `(${s.m} × ${s.n}) · (${s.o} × ${s.p}) ${s.n === s.o ? `ergibt <big>${s.m} × ${s.p}</big>` : `geht nicht, weil ${s.n} und ${s.o} verschieden sind`}`,
    ziel: ['Ziel: ein Ergebnis der Form 5 × 2', s => s.n === s.o && s.m === 5 && s.p === 2, 'Genau. Die inneren Zahlen müssen gleich sein und verschwinden, die äußeren bleiben.']
  },
  z: [[r`2 \times 3`, 'gesprochen „zwei mal drei“: 2 Zeilen, 3 Spalten']],
  f: r`Schreib die Formen nebeneinander:

$$(m \times \mathbf{n}) \cdot (\mathbf{n} \times p) \;\to\; (m \times p)$$

- Die **inneren** Zahlen müssen gleich sein. Dann verschwinden sie.
- Die **äußeren** Zahlen bleiben. Sie sind die Form des Ergebnisses.

Ein Vektor mit 3 Zahlen ist einfach eine $3 \times 1$-Matrix.`,
  b: r`Passt $(4 \times 7)$ mal $(7 \times 2)$?

1. Innen stehen 7 und 7. Gleich, also passt es.
2. Außen stehen 4 und 2. Das Ergebnis ist $4 \times 2$.

Andersherum, $(7 \times 2)$ mal $(4 \times 7)$: Innen stehen 2 und 4. Das geht nicht.`,
  her: [
    [r`Warum müssen die inneren Zahlen gleich sein?`, r`Jedes Feld ist eine Zeile von links mal eine Spalte von rechts. Eine Zeile links ist so lang wie die Anzahl der Spalten dort, eine Spalte rechts so lang wie die Anzahl der Zeilen. Beide brauchen gleich viele Zahlen, sonst fehlt ein Partner.`],
    [r`Wie viele Malrechnungen braucht $(m \times n) \cdot (n \times p)$?`, r`Das Ergebnis hat $m \cdot p$ Felder. Jedes braucht $n$ Malrechnungen. Zusammen $m \cdot p \cdot n$.

Alle Felder lassen sich gleichzeitig ausrechnen, weil keines auf das andere warten muss. Genau dafür sind Grafikkarten gebaut.`]
  ],
  merk: [['Formregel', r`(m \times n)(n \times p) \to (m \times p)`, 'Innen gleich, außen bleibt.']],
  a: [
    { id: 'n1', e: 1, q: r`Wie viele Zahlen stehen in einer $5 \times 3$-Matrix?`, a: 15, h: ['5 Zeilen mit je 3 Zahlen.'], l: r`$5 \cdot 3 = 15$`, r: () => 5 * 3 },
    { id: 'n2', e: 1, g: R => { const m = ganz(R, 2, 9), n = ganz(R, 2, 9), p = ganz(R, 2, 9); return { q: r`Welche Form hat $(${m} \times ${n}) \cdot (${n} \times ${p})$? Gib zuerst die Zeilen, dann die Spalten an.`, a: [m, p], l: r`Innen steht zweimal ${n} und verschwindet. Es bleibt $${m} \times ${p}$.` }; }, q: '', h: ['Die äußeren Zahlen bleiben.'] },
    { id: 'n3', q: r`Welches Produkt gibt es **nicht**?`, o: [r`$(2 \times 5) \cdot (5 \times 2)$`, r`$(3 \times 4) \cdot (3 \times 4)$`, r`$(6 \times 1) \cdot (1 \times 6)$`], a: 1, h: ['Vergleich jeweils die beiden inneren Zahlen.'], l: 'Innen stehen 4 und 3, das passt nicht zusammen.' },
    { id: 'o8_1', q: r`$A$ hat die Form $4 \times 768$, $B$ hat $768 \times 50$. Welche Form hat $AB$?`, o: [r`$768 \times 768$`, r`$50 \times 4$`, 'Das Produkt gibt es nicht.', r`$4 \times 50$`], a: 3, h: ['Schreib die Formen nebeneinander. Welche Zahlen stehen innen?'], l: r`Innen steht zweimal 768, das passt und verschwindet. Übrig bleibt $4 \times 50$. In Sprachmodellen sind solche Formen Alltag: 4 Wörter mit je 768 Zahlen werden zu 4 Wörtern mit je 50.` },
    { id: 'o8_2', k: 1, q: r`Zwei $1000 \times 1000$-Matrizen werden multipliziert. Wie viele Multiplikationen sind das? Antworte in Milliarden.`, a: 1, h: [r`$n^3$ mit $n = 1000$`], l: r`$1000^3 = 10^9$, eine Milliarde. Eine moderne Grafikkarte schafft davon viele Tausend pro Sekunde.`, r: () => 1000 ** 3 / 1e9 }
  ]
});

const SW = [[1.2, -.8, .5], [-.6, 1, 1.4]], SB = [.2, -.5];
einheit({
  v: 2, t: 'Eine Netzschicht', l: 'Viele Neuronen nebeneinander sind einfach eine Matrix.',
  p: r`Drei Eingaben links, zwei Neuronen rechts. Jede Linie ist ein Gewicht: Je dicker, desto stärker. Beere heißt positiv, Aprikose negativ.

Beide Neuronen sehen dieselben Eingaben, aber jedes hat eigene Gewichte. Finde Eingaben, bei denen das obere klar positiv und das untere klar negativ ist.`,
  fig: {
    h: 320, s: { x1: 1, x2: .5, x3: -1 }, ctl: [['x1', 'Eingabe 1', -2, 2, .1], ['x2', 'Eingabe 2', -2, 2, .1], ['x3', 'Eingabe 3', -2, 2, .1]],
    zeig: (g, s) => { const x = [s.x1, s.x2, s.x3], lx = Math.min(130, g.W * .2), rx = g.W - Math.min(170, g.W * .28), ey = [55, 160, 265], ny = [105, 215]; SW.forEach((z, i) => z.forEach((w, j) => g.linie(lx, ey[j], rx, ny[i], { c: w > 0 ? 'acc' : 'apr', w: Math.abs(w) * 6, o: .25 + .6 * Math.min(1, Math.abs(x[j]) / 2) }))); x.forEach((v, j) => { g.pt(lx, ey[j], { c: 'w', r: 27 }); g.text(lx, ey[j], zahl(v, 1), { a: 'middle', dy: 5 }); }); SW.forEach((z, i) => { const v = z.reduce((a, w, j) => a + w * x[j], SB[i]); g.pt(rx, ny[i], { c: v > 0 ? 't2' : 't4', r: 32 }); g.text(rx, ny[i], zahl(v, 2), { a: 'middle', dy: 5, b: 1 }); }); },
    aus: s => { const x = [s.x1, s.x2, s.x3]; return SW.map((z, i) => `Neuron ${i + 1}: ${z.map((w, j) => `${zahl(w, 1)} · ${zahl(x[j], 1)}`).join(' + ')} + ${zahl(SB[i], 1)}`).join('<br>'); },
    ziel: ['Ziel: oben über 2, unten unter −2', s => { const x = [s.x1, s.x2, s.x3], v = SW.map((z, i) => z.reduce((a, w, j) => a + w * x[j], SB[i])); return v[0] > 2 && v[1] < -2; }, 'Geschafft. Du hast eine Eingabe gefunden, die zum Muster des ersten Neurons passt und dem des zweiten widerspricht.']
  },
  z: [['W', 'die Gewichtsmatrix: eine Zeile pro Neuron'], [r`\vec x`, 'die Eingaben als Liste'], [r`\vec b`, 'die Verschiebungen, eine pro Neuron'], [r`\vec z`, 'die Ergebnisse, eins pro Neuron']],
  f: r`Ein Neuron rechnet $z = \vec w \cdot \vec x + b$. Bei zwei Neuronen macht man das zweimal, mit verschiedenen Gewichten.

Schreib die Gewichte untereinander, **eine Zeile pro Neuron**. Dann ist das Ganze eine Matrix mal Vektor:

$$\vec z = W \vec x + \vec b$$

Das ist nichts Neues, nur kürzer aufgeschrieben. So eine Gruppe von Neuronen heißt **Schicht**.

### Wie viele Regler hat eine Schicht?

Jedes Neuron hat ein Gewicht pro Eingabe und dazu eine Verschiebung. Alle diese Zahlen zusammen heißen **Parameter**. Wenn es heißt, ein Modell habe „70 Milliarden Parameter“, sind genau solche Zahlen gemeint.`,
  b: r`Zwei Neuronen, zwei Eingaben: $W = ${Mx([[2, 1], [-1, 3]])}$, $\vec x = ${V(3, 1)}$, $\vec b = ${V(-4, 2)}$

1. Neuron 1: $2 \cdot 3 + 1 \cdot 1 - 4 = 3$
2. Neuron 2: $-1 \cdot 3 + 3 \cdot 1 + 2 = 2$

Also $\vec z = ${V(3, 2)}$. Die Schicht hat 4 Gewichte und 2 Verschiebungen, zusammen 6 Parameter.`,
  her: [
    [r`3 Eingaben, 2 Neuronen. Welche Form hat $W$?`, r`Eine Zeile pro Neuron, eine Spalte pro Eingabe: $2 \times 3$. Probe mit der Formregel: $(2 \times 3) \cdot (3 \times 1) \to (2 \times 1)$, also zwei Ergebnisse. Passt.`],
    [r`Finde eine Formel für die Zahl der Parameter bei $n$ Eingaben und $m$ Neuronen.`, r`Jedes der $m$ Neuronen hat $n$ Gewichte und eine Verschiebung, also $n + 1$ Zahlen. Zusammen:

$$m \cdot (n + 1) = m \cdot n + m$$`]
  ],
  merk: [['Schicht', r`\vec z = W \vec x + \vec b`, 'Eine Zeile von W pro Neuron.'], ['Parameter einer Schicht', r`m \cdot n + m`, 'n Eingaben, m Neuronen, jedes mit eigener Verschiebung.']],
  a: [
    { id: 'n1', e: 1, q: r`Eine Schicht hat 5 Neuronen. Wie viele Zahlen kommen heraus?`, a: 5, h: ['Jedes Neuron liefert ein Ergebnis.'], l: 'Eine pro Neuron, also 5.', r: () => 5 },
    { id: 'n2', e: 1, q: r`Ein **einzelnes** Neuron hat 10 Eingaben. Wie viele Parameter hat es, mit Verschiebung?`, a: 11, tol: 0, h: ['Ein Gewicht pro Eingabe, plus eine Verschiebung.'], l: r`$10 + 1 = 11$`, r: () => 10 + 1 },
    { id: 'n3', g: R => { const W = [[ganz(R, 1, 3), ganz(R, -2, 3)], [ganz(R, -2, 3), ganz(R, 1, 3)]], x = [ganz(R, 1, 4), ganz(R, 1, 4)], b = [nz(R, -4, 4), nz(R, -4, 4)], z = W.map((w, i) => w[0] * x[0] + w[1] * x[1] + b[i]); return { q: r`$W = ${Mx(W)}$, $\vec x = ${V(...x)}$, $\vec b = ${V(...b)}$. Was gibt die Schicht aus?`, a: z, l: r`Neuron 1: $${W[0][0]} \cdot ${x[0]} + (${W[0][1]}) \cdot ${x[1]} + (${b[0]}) = ${z[0]}$. Neuron 2: $${W[1][0]} \cdot ${x[0]} + (${W[1][1]}) \cdot ${x[1]} + (${b[1]}) = ${z[1]}$.` }; }, q: '', h: ['Neuron 1 benutzt die obere Zeile und die obere Verschiebung.', 'Neuron 2 benutzt die untere Zeile und die untere Verschiebung.'] },
    { id: 'o9_0', g: R => { const n = ganz(R, 3, 12) * 10, m = ganz(R, 2, 9); return { q: r`Eine Schicht hat ${n} Eingaben und ${m} Neuronen. Wie viele Parameter sind das, mit Verschiebungen?`, a: n * m + m, tol: 0, l: r`$${m} \cdot ${n} + ${m} = ${n * m + m}$` }; }, q: '', h: ['Jedes Neuron hat ein Gewicht pro Eingabe und eine Verschiebung.'] },
    { id: 'o9_3', k: 1, q: r`Ein kleines Netz bekommt Bilder mit $28 \times 28$ Bildpunkten. Die erste Schicht hat 128 Neuronen, die zweite 10 (eins pro Ziffer). Wie viele Parameter hat das ganze Netz?`, a: 101770, tol: 0, h: [r`Eingaben: $28 \cdot 28 = 784$.`, r`Erste Schicht: $128 \cdot 784 + 128$.`, 'Die zweite Schicht hat 128 Eingaben, nämlich die Ausgaben der ersten.'], l: r`Erste Schicht: $100\,352 + 128 = 100\,480$. Zweite: $10 \cdot 128 + 10 = 1\,290$. Zusammen $101\,770$. Das klassische Netz, das handgeschriebene Ziffern liest.`, r: () => 128 * 784 + 128 + 10 * 128 + 10 }
  ]
});

einheit({
  id: '9b', v: 2, t: 'Dein erster Code', l: 'Eine Liste, eine Schleife, eine Summe. Mehr brauchst du nicht, um ein Neuron zu programmieren.',
  p: r`Eine **Schleife** tut dasselbe mehrmals hintereinander. Diese hier addiert alle Zahlen einer Liste.

Drück auf „Nächster Durchgang“ und verfolge, was mit \`i\` und \`summe\` passiert.`.replace(/\\`/g, '`'),
  fig: {
    h: 150, s: { i: -1 }, knopf: [['Nächster Durchgang', s => { s.i = Math.min(3, s.i + 1); }], ['Von vorn', s => { s.i = -1; }]],
    zeig: (g, s) => { const a = [3, 1, 2], b = Math.min(80, g.W / 5); a.forEach((v, j) => { g.kasten(j * (b + 8), 34, b, 56, { f: j === s.i ? 'acc' : j < s.i ? 't1' : 't3', rx: 8 }); g.text(j * (b + 8) + b / 2, 70, String(v), { a: 'middle', b: 1, fs: 20, c: j === s.i ? 'w' : 'ink' }); g.text(j * (b + 8) + b / 2, 112, `a[${j}]`, { a: 'middle', c: 'mut' }); }); },
    aus: s => { const a = [3, 1, 2], n = Math.min(s.i, 2), S = a.slice(0, n + 1).reduce((x, y) => x + y, 0); return s.i < 0 ? 'Vor der Schleife: summe = <big>0</big>' : s.i > 2 ? `i = 3 ist nicht mehr kleiner als 3. Ende, summe = <big>6</big>` : `i = ${s.i}: summe = ${S - a[s.i]} + ${a[s.i]} = <big>${S}</big>`; },
    ziel: ['Ziel: Lass die Schleife bis zum Ende laufen.', s => s.i > 2, 'Fertig. Gezählt wird ab 0, darum hat die dritte Zahl die Nummer 2.']
  },
  z: [['`a[0]`', 'die erste Zahl der Liste a. Computer zählen ab 0'], ['`+=`', 'dazuzählen: `summe += 5` macht summe um 5 größer'], ['`*`', 'malnehmen']],
  f: r`Die App führt JavaScript aus, das läuft auf jedem iPad. So sieht die Schleife von eben aus:

\`\`\`
const a = [3, 1, 2];     // eine Liste, also ein Vektor
let summe = 0;           // startet bei 0
for (let i = 0; i < a.length; i++) {
  summe += a[i];         // die Zahl Nummer i dazuzählen
}
\`\`\`

Zeile für Zeile:

- \`let i = 0\`: Fang bei Nummer 0 an.
- \`i < a.length\`: Mach weiter, solange die Liste nicht zu Ende ist.
- \`i++\`: Danach eine Nummer weiter.
- Alles hinter \`//\` ist nur eine Notiz für Menschen.

Eine **Funktion** ist ein Stück Code mit Namen. Vorn gibt man etwas hinein, bei \`return\` kommt das Ergebnis heraus.`.replace(/\\`/g, '`'),
  b: r`Was liefert \`verdopple(4)\`?

\`\`\`
function verdopple(x) {
  return 2 * x;
}
\`\`\`

1. Beim Aufruf wird \`x\` zu 4.
2. Gerechnet wird \`2 * 4\`.
3. Zurück kommt 8.`.replace(/\\`/g, '`'),
  her: [
    [r`Welches Zeichen aus den Formeln steckt in der Schleife?`, r`Das große $\sum$. „Setz $i$ nacheinander ein und addiere alles“ ist genau das, was die Schleife tut.`],
    [r`Übersetze $\sum_i a_i b_i$ in Code. Was steht vor der Schleife, was darin, was danach?`, r`Davor: eine Summe, die bei 0 startet. Darin: ein Produkt dazuzählen. Danach: das Ergebnis zurückgeben. Genau das füllst du gleich in den Aufgaben aus.`]
  ],
  a: [
    { id: 'n1', e: 1, q: 'Die Liste ist `const a = [4, 7, 2]`. Was ist `a[1]`?', a: 7, h: ['Gezählt wird ab 0.'], l: '`a[0]` ist 4, `a[1]` ist 7.', r: () => [4, 7, 2][1] },
    { id: 'n2', e: 1, q: 'Am Anfang ist `summe = 10`. Danach kommt `summe += 3` und dann `summe += 2`. Wie groß ist summe?', a: 15, h: ['`+=` heißt dazuzählen.'], l: '10, dann 13, dann 15.', r: () => 10 + 3 + 2 },
    { id: 'n3', e: 1, q: 'Ersetze die drei Unterstriche `___`, damit die Funktion alle Zahlen der Liste addiert.', code: { start: `function addiere(a) {
  let summe = 0;
  for (let i = 0; i < a.length; i++) {
    summe += ___;
  }
  return summe;
}`, loesung: `function addiere(a) {
  let summe = 0;
  for (let i = 0; i < a.length; i++) {
    summe += a[i];
  }
  return summe;
}`, tests: [['addiere([3, 1, 2])', 6], ['addiere([10, -4])', 6]] }, h: ['Es fehlt die Zahl Nummer i aus der Liste a.', 'Schreib `a[i]`.'], l: 'Bei jedem Durchgang kommt eine Zahl dazu.' },
    { id: 'o9_1', q: r`Fülle die Lücke. Die Funktion soll das Skalarprodukt zweier Listen ausrechnen.`, code: { start: `function skalar(a, b) {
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
    { id: 'o9_2', k: 1, q: r`Jetzt die ganze Matrix. \`W\` ist eine Liste von Zeilen, \`W[0]\` ist also die erste Zeile. Benutze die Funktion \`skalar\` von eben.`.replace(/\\`/g, '`'), code: { start: `function skalar(a, b) {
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
}`, tests: [['schicht([[1, 2], [3, 4]], [1, 1], [0, 0])', [3, 7]], ['schicht([[1, 0, 2]], [5, 9, 1], [-3])', [4]]] }, h: [r`Neuron $i$ rechnet: Zeile $i$ mal $\vec x$, plus $b_i$.`, 'Die Zeile ist `W[i]`, das Skalarprodukt also `skalar(W[i], x)`.', 'Vergiss die Verschiebung `b[i]` nicht.'], l: 'Das ist eine vollständige Netzschicht, nur ohne die Kurve am Ende.' }
  ]
});
