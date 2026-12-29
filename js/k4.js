kapitel(4, 'Wahrscheinlichkeit und Überraschung');

einheit({
  v: 2, t: 'Die e-Funktion', l: 'Eine Kurve, die überall genau so steil ist, wie sie hoch ist. Sie macht aus jeder Zahl etwas Positives.',
  p: r`Die Kurve ist $a^x$. Bei $x = 0$ ist sie immer genau 1 hoch, denn $a^0 = 1$. Aber sie ist dort verschieden **steil**.

Dreh an der Basis $a$, bis die Tangente bei $x = 0$ genau die Steigung 1 hat. Welche Zahl findest du? (Die Aprikose-Linie ist ein Vorgeschmack auf die nächste Einheit.)`,
  fig: {
    h: 400, x: [-3.4, 4.6], y: [-2.6, 4.6], s: { a: 1.6 }, ctl: [['a', 'Basis a', 1.2, 4, .01]],
    zeig: (g, s) => { g.achsen('x', ''); g.skala([1, 2, 3, 4, -1, -2, -3], [1, 2, 3, 4]); g.linie(-2.6, -2.6, 4.6, 4.6, { c: 'line', d: 1 }); g.kurve(x => 1 + Math.log(s.a) * x, { von: [-1.7, 1.7], c: 'ink', w: 2 }); g.kurve(x => s.a ** x); g.kurve(x => Math.log(x) / Math.log(s.a), { von: [.001, 4.6], c: 'apr' }); g.pt(0, 1, { c: 'acc', s: 'no' }); g.text(-3.3, .2, `${zahl(s.a)} hoch x`, { c: 'acc', dy: -16 }); g.text(4.6, Math.log(4.6) / Math.log(s.a), 'Logarithmus', { c: 'apr', a: 'end', dy: 26 }); },
    aus: s => `Steigung bei x = 0: <big>${zahl(Math.log(s.a), 3)}</big>`,
    ziel: ['Ziel: Steigung 1 (auf ein Hundertstel genau)', s => Math.abs(Math.log(s.a) - 1) < .004, 'Gefunden: a ≈ 2,72. Diese Zahl heißt e, genauer 2,71828…']
  },
  z: [['e', r`eine feste Zahl, ungefähr 2,718, so ähnlich wie $\pi$`], ['e^x', '„e hoch x“']],
  f: r`Die Ableitung kennst du schon: $e^x$ bleibt beim Ableiten gleich.

$$(e^x)' = e^x$$

Für KI sind drei weitere Dinge wichtig:

**1. $e^x$ ist immer positiv.** Auch für negative $x$ kommt nie eine negative Zahl heraus, nur eine kleine.

| $x$ | −3 | −1 | 0 | 1 | 3 |
| $e^x$ | 0,05 | 0,37 | 1 | 2,72 | 20,1 |

**2. Größer bleibt größer.** Ein höheres $x$ gibt immer ein höheres $e^x$.

**3. Die Potenzregeln gelten wie immer:** Beim Malnehmen werden die Hochzahlen addiert, beim Teilen abgezogen.

$$e^a \cdot e^b = e^{a+b} \qquad \frac{e^a}{e^b} = e^{a-b}$$`,
  b: r`Vereinfache $\dfrac{e^5 \cdot e^2}{e^4}$.

1. Oben malnehmen heißt addieren: $e^{5+2} = e^7$
2. Teilen heißt abziehen: $e^{7-4} = e^3$`,
  her: [
    [r`Warum ist $e^{-2}$ nicht negativ?`, r`Ein Minus in der Hochzahl heißt „eins durch“: $e^{-2} = \frac{1}{e^2} \approx \frac{1}{7{,}39} \approx 0{,}14$. Klein, aber positiv.`],
    [r`Jetzt kannst du die S-Kurve verstehen: $\sigma(z) = \frac{1}{1 + e^{-z}}$. Was passiert bei sehr großem $z$?`, r`$e^{-z}$ wird fast 0. Übrig bleibt $\frac{1}{1 + 0} = 1$. Das Neuron ist sich sicher.`],
    [r`Und bei stark negativem $z$, zum Beispiel $-5$?`, r`$e^{-(-5)} = e^5 \approx 148$. Also $\frac{1}{149}$, fast 0. Und weil $e^{-z}$ immer positiv ist, bleibt $\sigma$ immer zwischen 0 und 1.`]
  ],
  merk: [['e-Funktion', r`(e^x)' = e^x`, 'Überall so steil wie hoch, immer positiv.']],
  a: [
    { id: 'n1', e: 1, q: r`Was ist $e^0$?`, a: 1, h: ['Jede Zahl hoch 0 ergibt dasselbe.'], l: r`$e^0 = 1$`, r: () => Math.exp(0) },
    { id: 'n2', e: 1, g: R => { const a = ganz(R, 2, 7), b = ganz(R, 2, 7); return { q: r`$e^{${a}} \cdot e^{${b}} = e^{?}$ Welche Zahl gehört in den Exponenten?`, a: a + b, l: r`Addieren: $${a} + ${b} = ${a + b}$` }; }, q: '', h: ['Beim Malnehmen werden die Hochzahlen addiert.'] },
    { id: 'n3', q: r`Welche Aussage über $e^x$ stimmt?`, o: [r`Für negative $x$ ist es negativ.`, r`Es ist immer größer als 0.`, r`Es ist immer größer als 1.`], a: 1, h: [r`Schau in die Tabelle bei $x = -3$.`], l: r`$e^{-3} \approx 0,05$: klein, aber positiv.` },
    { id: 'n4', q: r`$\dfrac{e^{7}}{e^{5}} = e^{?}$ Welche Zahl gehört in den Exponenten?`, a: 2, h: ['Beim Teilen wird abgezogen.'], l: r`$7 - 5 = 2$. Merk dir das, es kommt beim Softmax wieder.`, r: () => 7 - 5 },
    { id: 'n5', k: 1, q: r`Wie groß ist die Steigung von $f(x) = e^{3x}$ bei $x = 0$?`, a: 3, h: [r`Kettenregel: $e^{3x}$ mal die innere Ableitung.`], l: r`$f'(x) = 3e^{3x}$, bei 0 also $3 \cdot 1 = 3$.`, r: () => (Math.exp(3e-4) - Math.exp(-3e-4)) / 2e-4 }
  ]
});

einheit({
  id: '15b', v: 2, t: 'Der Logarithmus', l: 'Er stellt die umgekehrte Frage: e hoch wie viel ergibt diese Zahl?',
  p: r`Diesmal liest du die e-Kurve **rückwärts**. Such dir links eine Höhe aus. Lauf waagerecht bis zur Kurve und dann nach unten. Die Zahl, bei der du landest, ist der Logarithmus.

Bei welcher Höhe landest du genau bei 0? Und wann wird das Ergebnis negativ?`,
  fig: {
    h: 360, x: [-3, 2.6], y: [0, 8], s: { y: 5 }, ctl: [['y', 'Höhe', .1, 8, .1]],
    zeig: (g, s) => { g.achsen('', ''); g.skala([-2, -1, 1, 2], [1, 2, 4, 6, 8]); g.kurve(Math.exp, { c: 'ink', w: 2.5 }); const x = Math.log(s.y); g.pfeil(0, s.y, x, s.y, { c: 'apr', w: 2.5 }); g.pfeil(x, s.y, x, 0, { c: 'acc', w: 2.5 }); },
    aus: s => `ln(${zahl(s.y, 1)}) = <big>${zahl(Math.log(s.y))}</big>, denn e hoch ${zahl(Math.log(s.y))} ergibt ${zahl(s.y, 1)}`,
    ziel: ['Ziel: Lande genau bei 0.', s => Math.abs(s.y - 1) < .001, r`Genau: $\ln(1) = 0$, denn $e^0 = 1$.`]
  },
  z: [[r`\ln(x)`, 'der natürliche Logarithmus: „e hoch wie viel ergibt x?“']],
  f: r`$\ln$ macht $e^x$ rückgängig, so wie die Wurzel das Quadrat rückgängig macht:

$$\ln(e^x) = x$$

$\ln(20)$ fragt: „$e$ hoch **wie viel** ergibt 20?“ Antwort: ungefähr 3.

Drei Dinge genügen:

- $\ln(1) = 0$, denn $e^0 = 1$.
- $\ln(e) = 1$, denn $e^1 = e$.
- Zwischen 0 und 1 ist $\ln$ **negativ**. Je näher an 0, desto stärker.

| $x$ | 0,01 | 0,1 | 0,5 | 1 | 10 |
| $\ln x$ | −4,61 | −2,30 | −0,69 | 0 | 2,30 |

Für 0 und negative Zahlen gibt es keinen Logarithmus, denn $e^x$ ist nie 0 oder negativ.`,
  b: r`Löse $e^x = 7$.

1. Auf beiden Seiten $\ln$ anwenden: $\ln(e^x) = \ln(7)$
2. Links bleibt nur $x$ übrig: $x = \ln(7)$
3. Taschenrechner: $x \approx 1{,}95$`,
  her: [
    [r`Warum ist $\ln(0{,}5)$ negativ?`, r`Weil $e$ hoch etwas Positives immer größer als 1 ist. Um auf 0,5 herunterzukommen, braucht man eine negative Hochzahl: $e^{-0{,}69} \approx 0{,}5$.`],
    [r`Wahrscheinlichkeiten liegen zwischen 0 und 1. Was heißt das für ihren Logarithmus?`, r`Er ist immer negativ oder 0. Darum steht in KI-Formeln oft ein Minus davor, damit etwas Positives herauskommt. Das siehst du in Einheit 18 wieder.`]
  ],
  merk: [['Logarithmus', r`\ln(e^x) = x \qquad e^{\ln x} = x`, 'Macht e hoch x rückgängig.']],
  a: [
    { id: 'n1', e: 1, q: r`Was ist $\ln(e^4)$?`, a: 4, h: ['Der Logarithmus macht „e hoch“ rückgängig.'], l: 'Es bleibt nur die Hochzahl 4.', r: () => Math.log(Math.exp(4)) },
    { id: 'n2', e: 1, q: r`Ist $\ln(0,2)$ positiv, null oder negativ?`, o: ['positiv', 'null', 'negativ'], a: 2, h: ['0,2 liegt zwischen 0 und 1.'], l: r`Negativ, $\ln(0,2) \approx -1,61$.` },
    { id: 'n3', q: r`Löse $e^x = 12$. Der Taschenrechner ist erlaubt.`, a: Math.log(12), tol: .01, h: [r`Auf beiden Seiten $\ln$.`], l: r`$x = \ln 12 \approx 2,48$`, r: () => { let a = 0, b = 5; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; Math.exp(m) < 12 ? a = m : b = m; } return a; } },
    { id: 'n4', q: r`Was ist $e^{\ln 9}$?`, a: 9, h: ['Beide machen einander rückgängig, in jeder Reihenfolge.'], l: r`$e^{\ln 9} = 9$`, r: () => Math.exp(Math.log(9)) },
    { id: 'n5', k: 1, q: r`Löse $3 \cdot e^{2x} = 30$. (Zwei Nachkommastellen)`, a: Math.log(10) / 2, tol: .01, h: ['Teile zuerst durch 3.', r`$e^{2x} = 10$, jetzt $\ln$ auf beiden Seiten.`], l: r`$2x = \ln 10 \approx 2,303$, also $x \approx 1,15$.`, r: () => { let a = 0, b = 5; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; 3 * Math.exp(2 * m) < 30 ? a = m : b = m; } return a; } }
  ]
});

einheit({
  id: '15c', v: 2, t: 'Rechnen mit ln', kurz: 'ln-Regeln', l: 'Der Logarithmus macht aus Mal ein Plus. Deshalb lieben ihn alle, die mit winzigen Wahrscheinlichkeiten rechnen.',
  p: r`Stell zwei Zahlen ein. Der untere Balken ist $\ln$ von ihrem Produkt. Die beiden oberen sind die einzelnen Logarithmen.

Leg sie im Kopf aneinander. Was fällt dir auf?`,
  fig: {
    h: 190, s: { a: 3, b: 5 }, ctl: [['a', 'a', 1, 10, .5], ['b', 'b', 1, 10, .5]],
    zeig: (g, s) => { const q = (g.W - 10) / 4.7, u = Math.log(s.a) * q, v = Math.log(s.b) * q; g.text(0, 20, `ln(${zahl(s.a, 1)}) und ln(${zahl(s.b, 1)}) aneinandergelegt`, { c: 'mut' }); g.kasten(0, 32, u, 40, { f: 't2' }); g.kasten(u, 32, v, 40, { f: 't4' }); g.text(0, 112, `ln(${zahl(s.a, 1)} · ${zahl(s.b, 1)}) = ln(${zahl(s.a * s.b, 1)})`, { c: 'mut' }); g.kasten(0, 124, Math.log(s.a * s.b) * q, 40, { f: 'apr2' }); },
    aus: s => `${zahl(Math.log(s.a))} + ${zahl(Math.log(s.b))} = <big>${zahl(Math.log(s.a * s.b))}</big>`
  },
  z: [[r`\ln(a \cdot b)`, 'erst malnehmen, dann den Logarithmus nehmen']],
  f: r`$$\ln(a \cdot b) = \ln a + \ln b$$

$$\ln\frac{a}{b} = \ln a - \ln b$$

$$\ln(a^n) = n \cdot \ln a$$

In Worten: Aus Mal wird Plus, aus Geteilt wird Minus, eine Hochzahl rutscht nach vorn.

Und die Ableitung ist überraschend einfach:

$$(\ln x)' = \frac{1}{x}$$

### Wozu das gut ist

Nimmt man 1000 Wahrscheinlichkeiten von je 0,1 mal, kommt eine Zahl mit 999 Nullen nach dem Komma heraus. Damit kann kein Computer rechnen. Der Logarithmus macht daraus eine einfache Summe: $1000 \cdot \ln(0{,}1) \approx -2303$.`,
  b: r`$\ln 2 \approx 0{,}69$ und $\ln 5 \approx 1{,}61$. Wie groß ist $\ln 20$, ohne Taschenrechner?

1. Zerlegen: $20 = 2 \cdot 2 \cdot 5$
2. Aus Mal wird Plus: $0{,}69 + 0{,}69 + 1{,}61 = 2{,}99$`,
  her: [
    [r`Warum wird aus Mal ein Plus? Schreib zwei Zahlen als $e^u$ und $e^v$.`, r`Malnehmen: $e^u \cdot e^v = e^{u+v}$. Der Logarithmus holt die Hochzahl heraus, also $u + v$. Und $u$ ist der Logarithmus der ersten Zahl, $v$ der der zweiten.`],
    [r`Woher kommt $\ln(a^n) = n \ln a$?`, r`$a^3$ ist $a \cdot a \cdot a$. Aus Mal wird Plus: $\ln a + \ln a + \ln a = 3 \ln a$.`],
    [r`Wie lautet die Ableitung von $\ln x$? Leite dazu $e^{\ln x} = x$ auf beiden Seiten ab.`, r`Links Kettenregel, rechts 1:

$$e^{\ln x} \cdot (\ln x)' = 1 \quad\Rightarrow\quad x \cdot (\ln x)' = 1 \quad\Rightarrow\quad (\ln x)' = \frac1x$$`]
  ],
  merk: [['Regeln für ln', r`\ln(ab) = \ln a + \ln b, \quad \ln\tfrac{a}{b} = \ln a - \ln b`, 'Mal wird Plus, Geteilt wird Minus.'], ['Ableitung', r`(\ln x)' = \frac1x`, 'Eins durch x.']],
  a: [
    { id: 'n1', e: 1, q: r`$\ln a = 2$ und $\ln b = 3$. Wie groß ist $\ln(a \cdot b)$?`, a: 5, h: ['Aus Mal wird Plus.'], l: r`$2 + 3 = 5$`, r: () => Math.log(Math.exp(2) * Math.exp(3)) },
    { id: 'n2', e: 1, q: r`Wieder $\ln a = 2$ und $\ln b = 3$. Wie groß ist $\ln\frac{a}{b}$?`, a: -1, h: ['Aus Geteilt wird Minus.'], l: r`$2 - 3 = -1$`, r: () => Math.log(Math.exp(2) / Math.exp(3)) },
    { id: 'o15_1', q: r`$\ln 2 \approx 0,693$ und $\ln 3 \approx 1,099$. Berechne damit $\ln 12$, ohne die ln-Taste.`, a: 2.485, tol: .006, h: [r`Zerlege 12 in Zweien und Dreien.`, r`$12 = 2 \cdot 2 \cdot 3$`], l: r`$\ln 12 = \ln 2 + \ln 2 + \ln 3 \approx 0,693 + 0,693 + 1,099 = 2,485$`, r: () => Math.log(12) },
    { id: 'o15_0', g: R => { const a = nz(R, 2, 6), b = nz(R, -5, 5), c = nz(R, 1, 4); return { q: r`Vereinfache ohne Taschenrechner: $\ln\!\left(\frac{e^{${a}} \cdot e^{${b}}}{e^{${c}}}\right)$`, a: a + b - c, l: r`Innen: $e^{${a} + (${b}) - ${c}} = e^{${a + b - c}}$. Der Logarithmus holt den Exponenten heraus: $${a + b - c}$.` }; }, q: '', h: ['Fass erst die Exponenten zusammen. Mal heißt addieren, Geteilt heißt abziehen.', r`$\ln(e^x) = x$`] },
    { id: 'n3', q: r`Wie steil ist $\ln x$ bei $x = 4$?`, a: .25, h: [r`Die Ableitung ist $\frac1x$.`], l: r`$\frac14 = 0,25$`, r: () => (Math.log(4.001) - Math.log(3.999)) / .002 },
    { id: 'o15_3', k: 1, q: r`Die Größe eines Modells wächst pro Jahr um den Faktor $e^{1,5}$. Nach wie vielen Jahren ist es 1000-mal so groß? (Zwei Nachkommastellen, $\ln 10 \approx 2,303$)`, a: 4.605, tol: .02, h: [r`Nach $t$ Jahren ist der Faktor $e^{1,5\,t}$.`, r`Löse $e^{1,5t} = 1000$: auf beiden Seiten $\ln$.`, r`$\ln 1000 = 3 \ln 10$`], l: r`$1,5\,t = \ln 1000 \approx 6,908$, also $t \approx 4,61$ Jahre.`, r: () => Math.log(1000) / 1.5 }
  ]
});

einheit({
  v: 2, t: 'Bedingte Wahrscheinlichkeit', l: 'Wie wahrscheinlich ist etwas, wenn du schon etwas anderes weißt?',
  p: r`100 Mails, jede ein Kasten. Beere ist Spam, grau ist normal. Ein Rand heißt: In der Mail steht „gratis“.

Drück auf „Nur gratis zeigen“. Wie groß ist der Spam-Anteil unter **diesen** Mails? Vergleiche mit dem Anteil unter allen.`,
  fig: {
    h: 270, s: { nur: 0, s: 20, t: 15, f: 10 }, ctl: [['t', 'Spam-Mails mit „gratis“ (von 20)', 0, 20, 1], ['f', 'normale Mails mit „gratis“ (von 80)', 0, 40, 1]], knopf: [['Nur gratis zeigen', s => { s.nur = 1 - s.nur; }]],
    zeig: (g, s) => { const n = 20, q = Math.min(g.W / n, 50); for (let i = 0; i < 100; i++) { const S = i < 20, w = S ? i < s.t : i - 20 < s.f, x = i % n * q, y = Math.floor(i / n) * q + 6; g.roh(`<rect x="${x + 2}" y="${y}" width="${q - 6}" height="${q - 6}" rx="4" fill="${S ? 'var(--acc)' : 'var(--line)'}" opacity="${s.nur && !w ? .12 : 1}"${w ? ' stroke="var(--ink)" stroke-width="2.5"' : ''}/>`); } },
    aus: s => s.nur ? `Unter den „gratis“-Mails: ${s.t} von ${s.t + s.f} sind Spam = <big>${s.t + s.f ? zahl(100 * s.t / (s.t + s.f), 0) : '–'} %</big>` : 'Unter allen Mails: 20 von 100 sind Spam = <big>20 %</big>',
    ziel: ['Ziel: Jede „gratis“-Mail ist Spam.', s => s.t > 0 && !s.f, 'Genau: Dafür darf das Wort in keiner normalen Mail vorkommen.']
  },
  z: [['P(A)', 'die Wahrscheinlichkeit von A, eine Zahl zwischen 0 und 1'], [r`P(A \mid B)`, 'die Wahrscheinlichkeit von A, wenn B schon feststeht. Der Strich heißt „gegeben“']],
  f: r`$P(\text{Spam} \mid \text{gratis})$ liest man: „Wahrscheinlichkeit für Spam, **gegeben** es steht *gratis* drin“.

Das Rezept: **Schau nur noch auf die Fälle, in denen die Bedingung stimmt.** Zähl darunter die passenden.

$$P(A \mid B) = \frac{\text{Fälle mit A und B}}{\text{alle Fälle mit B}}$$

### Was das mit Sprache zu tun hat

Ein Sprachmodell beantwortet ständig genau so eine Frage: Wie wahrscheinlich ist das nächste Wort, **gegeben** alles, was schon dasteht?`,
  b: r`In einem Text kommt „guten“ 50-mal vor. Danach steht 30-mal „Morgen“, 15-mal „Abend“ und 5-mal etwas anderes.

1. Nur die Fälle nach „guten“ zählen: 50
2. Davon „Morgen“: 30
3. $P(\text{Morgen} \mid \text{guten}) = \frac{30}{50} = 0{,}6$`,
  her: [
    [r`Ist $P(A \mid B)$ dasselbe wie $P(B \mid A)$? Denk an „groß“ und „Basketballprofi“.`, r`Nein. Fast jeder Basketballprofi ist groß, aber kaum ein großer Mensch ist Basketballprofi. Oben im Bruch steht zwar dasselbe, aber unten zählt man eine andere Gruppe.`],
    [r`Kann eine Bedingung etwas auch **un**wahrscheinlicher machen?`, r`Ja. Regen ist an einem beliebigen Tag vielleicht zu 30 % wahrscheinlich, bei blauem Himmel zu 2 %. Neue Information kann in beide Richtungen schieben.`]
  ],
  merk: [['Bedingte Wahrscheinlichkeit', r`P(A \mid B) = \frac{P(A \text{ und } B)}{P(B)}`, 'Nur noch die Fälle zählen, in denen B gilt.']],
  a: [
    { id: 'n1', e: 1, q: r`In einer Klasse sind 25 Leute, 10 davon spielen ein Instrument. Von diesen 10 singen 4 auch im Chor. Wie groß ist $P(\text{Chor} \mid \text{Instrument})$?`, a: .4, h: ['Nur die 10 mit Instrument zählen.'], l: r`$\frac{4}{10} = 0,4$. Die 25 spielen keine Rolle.`, r: () => 4 / 10 },
    { id: 'o16_0', e: 1, g: R => { const b = ganz(R, 4, 12) * 10, a = ganz(R, 1, b / 10 - 1) * 10; return { q: r`In einem Textberg folgt auf „guten“ insgesamt ${b}-mal irgendein Wort, davon ${a}-mal „Morgen“. Wie groß ist $P(\text{Morgen} \mid \text{guten})$?`, a: a / b, l: r`$\frac{${a}}{${b}} \approx ${zahl(a / b, 3)}$. Genau so entsteht das einfachste Sprachmodell: zählen und teilen.` }; }, q: '', h: ['Nur die Fälle nach „guten“ zählen. Wie viele davon sind „Morgen“?'] },
    { id: 'o16_2', q: r`Was stimmt im Allgemeinen?`, o: [r`$P(A \mid B) = P(B \mid A)$`, r`$P(A \mid B)$ ist immer kleiner als $P(A)$.`, r`$P(A \mid B)$ kann größer oder kleiner als $P(A)$ sein.`], a: 2, h: [r`Beispiel: $A$ = „nass“, $B$ = „es regnet“. Und dann $B$ = „die Sonne scheint“.`], l: 'Eine Information kann etwas wahrscheinlicher oder unwahrscheinlicher machen. Und die Richtung zählt: Fast jeder Profi-Basketballer ist groß, aber fast kein großer Mensch ist Profi.' },
    { id: 'n2', q: r`Von 200 Mails enthalten 40 das Wort „gratis“. 30 davon sind Spam. Insgesamt gibt es 50 Spam-Mails. Gib $P(\text{Spam} \mid \text{gratis})$ und $P(\text{gratis} \mid \text{Spam})$ an.`, a: [.75, .6], h: ['Beim ersten zählst du nur die 40 gratis-Mails.', 'Beim zweiten nur die 50 Spam-Mails.'], l: r`$\frac{30}{40} = 0,75$ und $\frac{30}{50} = 0,6$. Oben steht beide Male dieselbe 30.`, r: () => [30 / 40, 30 / 50] },
    { id: 'n3', k: 1, q: r`Jemand wirft verdeckt zwei Würfel und verrät dir nur: „Mindestens eine 6 ist dabei.“ Wie wahrscheinlich sind es zwei Sechsen?`, a: 1 / 11, tol: .003, h: ['Zähl alle Würfe, in denen wenigstens eine 6 vorkommt.', 'Es sind 11 von 36.'], l: r`Von den 36 Möglichkeiten enthalten 11 eine 6. Nur eine davon ist die Doppel-6: $\frac{1}{11} \approx 0,09$.`, r: () => { let n = 0, z = 0; for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) if (a === 6 || b === 6) { n++; if (a === b) z++; } return z / n; } }
  ]
});

einheit({
  id: '16b', v: 2, t: 'Ein Satz ist ein Produkt', l: 'Wort für Wort malnehmen: So berechnet ein Sprachmodell, wie wahrscheinlich ein ganzer Satz ist.',
  p: r`„Die Katze schläft“ entsteht Wort für Wort. Jedes Wort hat eine Wahrscheinlichkeit, **gegeben** die Wörter davor.

Verändere die Chancen. Was passiert mit dem ganzen Satz, wenn ein einziges Wort sehr unwahrscheinlich ist?`,
  fig: {
    h: 160, s: { a: .1, b: .05, c: .2 }, ctl: [['a', 'Die', .01, 1, .01], ['b', 'Katze, nach „Die“', .01, 1, .01], ['c', 'schläft, nach „Die Katze“', .01, 1, .01]],
    zeig: (g, s) => { g.balken([['Die', s.a, zahl(s.a)], ['Katze', s.b, zahl(s.b)], ['schläft', s.c, zahl(s.c)]]); },
    aus: s => `${zahl(s.a)} · ${zahl(s.b)} · ${zahl(s.c)} = <big>${zahl(s.a * s.b * s.c, 5)}</big>`,
    ziel: ['Ziel: Der ganze Satz soll über 50 % wahrscheinlich sein.', s => s.a * s.b * s.c > .5, 'Dafür muss jedes einzelne Wort fast sicher sein. Bei echten Sätzen ist das Produkt immer winzig.']
  },
  z: [[r`P(\text{Katze} \mid \text{Die})`, 'Wahrscheinlichkeit für „Katze“, wenn „Die“ schon dasteht'], [r`\prod`, 'großes Pi: alles malnehmen, so wie das große Sigma alles addiert']],
  f: r`Dass zwei Dinge **beide** passieren:

$$P(A \text{ und } B) = P(A) \cdot P(B \mid A)$$

In Worten: Erst muss A passieren, dann B, wenn A schon da ist. Das heißt **Produktregel**.

Mit mehr Wörtern geht es einfach weiter:

$$P(\text{Die Katze schläft}) = P(\text{Die}) \cdot P(\text{Katze} \mid \text{Die}) \cdot P(\text{schläft} \mid \text{Die Katze})$$

Wer das nächste Wort gut schätzen kann, kann also jeden ganzen Text bewerten. Und er kann neue Texte schreiben, immer ein Wort nach dem anderen. **Das ist ein Sprachmodell.**`,
  b: r`$P(\text{Guten}) = 0{,}02$ und $P(\text{Morgen} \mid \text{Guten}) = 0{,}6$.

Wie wahrscheinlich beginnt ein Text mit „Guten Morgen“? $0{,}02 \cdot 0{,}6 = 0{,}012$, also 1,2 %.`,
  her: [
    [r`Prüf die Produktregel durch Zählen: Von 100 Texten beginnen 20 mit „Ich“. Die Hälfte davon geht mit „bin“ weiter. Wie viele beginnen mit „Ich bin“?`, r`Die Hälfte von 20 sind 10, also 10 von 100. Mit der Regel: $0{,}2 \cdot 0{,}5 = 0{,}1$. Passt.`],
    [r`Warum sind lange Sätze immer unwahrscheinlicher als kurze?`, r`Weil mit jedem Wort eine Zahl unter 1 dazukommt. Das Produkt kann nur kleiner werden. Darum vergleicht man später den **Durchschnitt** pro Wort.`]
  ],
  merk: [['Sprache als Produkt', r`P(w_1 \dots w_n) = \prod_t P(w_t \mid w_1 \dots w_{t-1})`, 'Jedes Wort, gegeben alle davor. Das große Π heißt: alles multiplizieren.']],
  a: [
    { id: 'n1', e: 1, q: r`$P(\text{Ich}) = 0,1$ und $P(\text{bin} \mid \text{Ich}) = 0,3$. Wie wahrscheinlich ist der Anfang „Ich bin“?`, a: .03, tol: .0005, h: ['Beide malnehmen.'], l: r`$0,1 \cdot 0,3 = 0,03$`, r: () => .1 * .3 },
    { id: 'o16_1', e: 1, g: R => { const p = [.5, .2, .4, .1, .25].sort(() => R() - .5).slice(0, 3); return { q: r`$P(\text{Ich}) = ${zahl(p[0])}$, $P(\text{lerne} \mid \text{Ich}) = ${zahl(p[1])}$, $P(\text{Mathe} \mid \text{Ich lerne}) = ${zahl(p[2])}$. Wie wahrscheinlich ist „Ich lerne Mathe“?`, a: p[0] * p[1] * p[2], tol: 5e-5, l: r`$${p.map(x => zahl(x)).join(' \\cdot ')} = ${zahl(p[0] * p[1] * p[2], 4)}$` }; }, q: '', h: ['Die Produktregel, zweimal hintereinander.'] },
    { id: 'n2', q: r`Ein Satz hat 4 Wörter, jedes mit Wahrscheinlichkeit $0,1$. Wie wahrscheinlich ist der Satz? Als Dezimalzahl.`, a: .0001, tol: 1e-6, h: [r`$0,1 \cdot 0,1 \cdot 0,1 \cdot 0,1$`], l: r`$0,1^4 = 0,0001$`, r: () => .1 ** 4 },
    { id: 'n3', q: r`Satz A und Satz B haben gleich viele Wörter. Bei A sind alle Wörter mittelmäßig wahrscheinlich. Bei B sind alle sehr wahrscheinlich, nur eins ist fast unmöglich. Welcher Satz ist insgesamt wahrscheinlicher?`, o: ['Immer B, er hat mehr gute Wörter.', 'Das kommt auf die Zahlen an, aber ein fast unmögliches Wort kann alles verderben.', 'Beide gleich, weil sie gleich lang sind.'], a: 1, h: ['Was passiert mit einem Produkt, wenn ein Faktor fast 0 ist?'], l: 'Ein Faktor nahe 0 drückt das ganze Produkt gegen 0.' },
    { id: 'n4', k: 1, q: r`$P(\text{A und B}) = 0,12$ und $P(A) = 0,4$. Wie groß ist $P(B \mid A)$?`, a: .3, h: ['Stell die Produktregel um.'], l: r`$0,12 = 0,4 \cdot P(B \mid A)$, also $\frac{0,12}{0,4} = 0,3$.`, r: () => .12 / .4 }
  ]
});

einheit({
  id: '16c', v: 2, t: 'Bayes: die Frage umdrehen', kurz: 'Bayes', l: 'Warum ein Test mit 80 % Trefferquote trotzdem meistens danebenliegen kann.',
  p: r`Jetzt 1000 Mails. Beere ist Spam, ein Rand heißt „gratis“. Dein Filter schlägt bei „gratis“ an.

Stell den Spam-Anteil auf 2 %. Der Filter findet weiter 80 % des Spams. Schätze zuerst: Wie viele der **gemeldeten** Mails sind dann wirklich Spam? Lies danach unten nach.`,
  fig: {
    h: 330, s: { s: 20, t: 80, f: 10 }, ctl: [['s', 'Anteil Spam in %', 1, 60, 1], ['t', '„gratis“ in Spam, in %', 0, 100, 1], ['f', '„gratis“ in normalen, in %', 0, 60, .5]],
    zeig: (g, s) => { const sp = Math.round(s.s * 10), st = Math.round(sp * s.t / 100), nt = Math.round((1000 - sp) * s.f / 100), z = 50, q = Math.min(g.W / z, (g.H - 10) / 20); for (let i = 0; i < 1000; i++) { const x = Math.floor(i / 20), y = i % 20, S = i < sp, w = S ? i < st : i - sp < nt; g.roh(`<circle cx="${(x + .5) * q}" cy="${(y + .5) * q + 4}" r="${q * .33}" fill="${S ? 'var(--acc)' : 'var(--line)'}"${w ? ' stroke="var(--ink)" stroke-width="2"' : ''}/>`); } },
    aus: s => { const a = s.s / 100 * s.t / 100, b = (1 - s.s / 100) * s.f / 100; return `P(Spam | „gratis“) = ${zahl(a * 1000, 0)} von ${zahl((a + b) * 1000, 0)} umrandeten = <big>${a + b ? zahl(100 * a / (a + b), 1) : '–'} %</big>`; },
    ziel: ['Ziel: Spam-Anteil höchstens 5 %, und trotzdem ist eine umrandete Mail zu über 90 % Spam', s => s.s <= 5 && s.s / 100 * s.t / 100 > .9 * (s.s / 100 * s.t / 100 + (1 - s.s / 100) * s.f / 100) && s.t > 0, 'Geschafft. Entscheidend ist nicht, wie gut du Spam triffst, sondern wie selten der Fehlalarm ist.']
  },
  z: [[r`P(\text{Spam} \mid \text{gratis})`, 'das willst du wissen'], [r`P(\text{gratis} \mid \text{Spam})`, 'das kennst du aus der Vergangenheit']],
  f: r`Oft kennt man die eine Richtung und braucht die andere. Am einfachsten geht es mit **gedachten 1000 Fällen**:

1. Wie viele der 1000 sind Spam, wie viele normal?
2. Wie viele werden in jeder Gruppe gemeldet?
3. Teile: gemeldeter Spam durch **alle** Gemeldeten.

Als Formel heißt das **Satz von Bayes**:

$$P(A \mid B) = \frac{P(B \mid A) \cdot P(A)}{P(B)}$$

Rechne ruhig immer mit den 1000 Fällen. Das Ergebnis ist dasselbe, und man versteht, was passiert.`,
  b: r`2 % der Mails sind Spam. Der Filter findet 80 % davon, schlägt aber auch bei 10 % der normalen an.

1. Von 1000 Mails sind 20 Spam und 980 normal.
2. Gemeldet: 80 % von 20 sind 16. Und 10 % von 980 sind 98.
3. $\frac{16}{16 + 98} = \frac{16}{114} \approx 0{,}14$

Nur 14 % der Meldungen stimmen! Es gibt einfach so viele normale Mails, dass die Fehlalarme überwiegen.`,
  her: [
    [r`Woher kommt die Formel? Schreib $P(A \text{ und } B)$ auf zwei Arten mit der Produktregel.`, r`Erst A, dann B, oder andersherum:

$$P(B) \cdot P(A \mid B) = P(A) \cdot P(B \mid A)$$`],
    [r`Löse nach $P(A \mid B)$ auf.`, r`Durch $P(B)$ teilen, fertig:

$$P(A \mid B) = \frac{P(A) \cdot P(B \mid A)}{P(B)}$$`]
  ],
  merk: [['Satz von Bayes', r`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`, 'Dreht die Bedingung um. Tipp: mit 1000 gedachten Fällen rechnen.']],
  a: [
    { id: 'n1', e: 1, q: r`3 % von 1000 Mails sind Spam. Wie viele sind das, und wie viele sind normal?`, a: [30, 970], h: [r`$0,03 \cdot 1000$`], l: '30 Spam, 970 normal.', r: () => [.03 * 1000, .97 * 1000] },
    { id: 'n2', e: 1, q: r`Von 1000 Mails werden 27 Spam-Mails und 63 normale gemeldet. Welcher Anteil der Meldungen ist wirklich Spam?`, a: .3, h: [r`Gemeldet sind insgesamt $27 + 63$.`], l: r`$\frac{27}{90} = 0,3$`, r: () => 27 / (27 + 63) },
    { id: 'n3', q: r`Jetzt komplett: 10 % der Mails sind Spam. Der Filter meldet 90 % des Spams und 10 % der normalen Mails. Wie wahrscheinlich ist eine gemeldete Mail Spam?`, a: .5, h: ['Von 1000 Mails sind 100 Spam und 900 normal.', 'Gemeldet: 90 Spam und 90 normale.'], l: r`$\frac{90}{90 + 90} = 0,5$`, r: () => .1 * .9 / (.1 * .9 + .9 * .1) },
    { id: 'o16_3', q: r`Ein Detektor soll KI-Texte erkennen. Er findet 95 % der KI-Texte, schlägt aber auch bei 4 % der menschlichen an. In einer Schule sind 10 % der Aufsätze von einer KI. Ein Aufsatz wird gemeldet. Wie wahrscheinlich hat ihn trotzdem ein Mensch geschrieben? (als Dezimalzahl oder mit %-Zeichen)`, a: .036 / .131, tol: .004, h: ['Gesucht ist P(Mensch | gemeldet).', r`Gemeldet insgesamt: $0,1 \cdot 0,95 + 0,9 \cdot 0,04$`, r`Oben steht nur der menschliche Anteil davon: $0,9 \cdot 0,04 = 0,036$.`], l: r`$\frac{0,036}{0,095 + 0,036} = \frac{0,036}{0,131} \approx 27\,\%$. Mehr als jede vierte Meldung träfe jemanden zu Unrecht, trotz „95 % Trefferquote“. Ein guter Grund, solchen Detektoren nicht blind zu glauben.`, r: () => .9 * .04 / (.9 * .04 + .1 * .95) },
    { id: 'n4', k: 1, q: r`1 % der Mails sind Spam, und der Filter findet **jede** davon. Wie viel Prozent der normalen Mails darf er höchstens fälschlich melden, damit mindestens die Hälfte der Meldungen stimmt? Antworte in Prozent.`, a: 100 / 99, tol: .012, h: ['Von 1000 Mails: 10 Spam, 990 normale.', 'Es dürfen höchstens 10 normale gemeldet werden.'], l: r`$\frac{10}{990} \approx 1,01\,\%$. Bei seltenen Dingen muss der Fehlalarm extrem selten sein.`, r: () => 10 / 990 * 100 }
  ]
});

const KATZE = ['Matte', 'Couch', 'Bank', 'Straße'];
const soft = (z, T0 = 1) => { const m = Math.max(...z), e = z.map(v => Math.exp((v - m) / T0)), s = e.reduce((a, b) => a + b); return e.map(v => v / s); };
einheit({
  v: 2, t: 'Softmax', l: 'Aus beliebigen Punktzahlen werden Chancen, die zusammen 100 % ergeben.',
  p: r`„Die Katze liegt auf der …“ Das Modell gibt jedem Wort erst eine Punktzahl. Auch negative sind erlaubt. **Softmax** macht daraus Prozente.

Verändere nur eine Punktzahl. Warum bewegen sich **alle** Balken?`,
  fig: {
    h: 200, s: { z0: 2.6, z1: 2.1, z2: 1.2, z3: -.5 }, ctl: [['z0', 'Punkte Matte', -5, 5, .1], ['z1', 'Punkte Couch', -5, 5, .1], ['z2', 'Punkte Bank', -5, 5, .1], ['z3', 'Punkte Straße', -5, 5, .1]],
    zeig: (g, s) => { const p = soft([s.z0, s.z1, s.z2, s.z3]); g.balken(KATZE.map((t, i) => [t, p[i], zahl(p[i] * 100, 1) + ' %'])); },
    ziel: ['Ziel: Alle vier Wörter gleich wahrscheinlich (je 25 %, auf 1 % genau)', s => soft([s.z0, s.z1, s.z2, s.z3]).every(p => Math.abs(p - .25) < .01), 'Geschafft. Gleiche Punktzahlen ergeben gleiche Chancen, egal wie hoch die Punkte sind.']
  },
  z: [['z_i', 'die Punktzahl von Wort Nummer i. Der Fachname ist „Logit“'], ['p_i', 'die Wahrscheinlichkeit von Wort Nummer i'], [r`\sum_j e^{z_j}`, r`alle $e^{z}$ zusammengezählt`]],
  f: r`Zwei Schritte:

1. Mach jede Punktzahl positiv: rechne $e^z$.
2. Teile jede durch die Summe von allen.

$$p_i = \frac{e^{z_i}}{\text{Summe aller } e^{z}}$$

In Büchern steht unten $\sum_j e^{z_j}$. Das ist genau diese Summe.

Danach sind alle Werte zwischen 0 und 1, und zusammen ergeben sie 1. Es sind also echte Wahrscheinlichkeiten.`,
  b: r`Drei Wörter mit den Punktzahlen 2, 1 und 0.

1. $e^2 \approx 7{,}39$, $e^1 \approx 2{,}72$, $e^0 = 1$
2. Summe: $11{,}11$
3. Teilen: $\frac{7{,}39}{11{,}11} \approx 0{,}67$, $\frac{2{,}72}{11{,}11} \approx 0{,}24$, $\frac{1}{11{,}11} \approx 0{,}09$

Kontrolle: $0{,}67 + 0{,}24 + 0{,}09 = 1$`,
  her: [
    [r`Warum nicht einfach jede Punktzahl durch die Summe der Punktzahlen teilen?`, r`Weil Punktzahlen negativ sein dürfen. Dann kämen negative „Wahrscheinlichkeiten“ heraus. $e^z$ ist immer positiv, und wer mehr Punkte hat, bekommt trotzdem mehr.`],
    [r`Warum bewegen sich alle Balken, wenn man nur eine Punktzahl ändert?`, r`Weil unten die Summe von **allen** steht. Bekommt ein Wort mehr vom Kuchen, bleibt für die anderen weniger übrig.`],
    [r`Nur zwei Möglichkeiten mit Logits $z$ und $0$. Was wird aus Softmax?`, r`$$p_1 = \frac{e^z}{e^z + e^0} = \frac{1}{1 + e^{-z}} = \sigma(z)$$

Die S-Kurve aus Einheit 1! Sie ist der Softmax für „ja oder nein“.`]
  ],
  merk: [['Softmax', r`p_i = \frac{e^{z_i}}{\sum_j e^{z_j}}`, 'Erst e hoch, dann durch die Summe teilen.']],
  a: [
    { id: 'n1', e: 1, q: r`Nach Schritt 1 hast du die Werte 6, 3 und 1. Welche Wahrscheinlichkeit bekommt der erste?`, a: .6, h: ['Durch die Summe teilen.'], l: r`$\frac{6}{6 + 3 + 1} = 0,6$`, r: () => 6 / 10 },
    { id: 'n2', e: 1, q: r`Fünf Wörter haben alle genau dieselbe Punktzahl. Welche Wahrscheinlichkeit bekommt jedes?`, a: .2, h: ['Alle bekommen gleich viel vom Kuchen.'], l: r`$\frac15 = 0,2$`, r: () => soft([3, 3, 3, 3, 3])[0] },
    { id: 'n3', q: r`Zwei Wörter mit den Punktzahlen 1 und 0. Welche Wahrscheinlichkeit bekommt das erste? ($e \approx 2,72$)`, a: Math.E / (Math.E + 1), tol: .01, h: [r`$e^1 = 2,72$ und $e^0 = 1$`, r`$\frac{2,72}{2,72 + 1}$`], l: r`$\frac{2,72}{3,72} \approx 0,73$`, r: () => soft([1, 0])[0] },
    { id: 'o17_0', g: R => { const k = [1, 2, 3, 4, 5, 6, 7].sort(() => R() - .5).slice(0, 3), S = k[0] + k[1] + k[2]; return { q: r`Drei Logits sind $\ln ${k[0]}$, $\ln ${k[1]}$ und $\ln ${k[2]}$. Welche Wahrscheinlichkeit bekommt der erste?`, a: k[0] / S, l: r`$e^{\ln ${k[0]}} = ${k[0]}$ und so weiter. Also $\frac{${k[0]}}{${k.join(' + ')}} = \frac{${k[0]}}{${S}} \approx ${zahl(k[0] / S, 3)}$.` }; }, q: '', h: [r`$e^{\ln a} = a$`, 'Danach nur noch durch die Summe teilen.'] },
    { id: 'n4', k: 1, q: r`Drei Wörter haben die Wahrscheinlichkeiten $0,7$, $0,2$ und $0,1$. Zu **jeder** Punktzahl werden 100 Punkte addiert. Welche Wahrscheinlichkeit hat das erste Wort danach?`, a: .7, h: [r`$e^{z + 100} = e^{100} \cdot e^z$`, 'Der Faktor steht oben und unten.'], l: r`Immer noch $0,7$. Der Faktor $e^{100}$ kürzt sich weg. Es zählen nur die **Unterschiede** zwischen den Punktzahlen.`, r: () => soft([.7, .2, .1].map(p => Math.log(p) + 100))[0] }
  ]
});

einheit({
  id: '17b', v: 2, t: 'Temperatur', l: 'Ein Regler zwischen stur und verrückt. Du findest ihn bei vielen KI-Diensten.',
  p: r`Die Punktzahlen bleiben jetzt fest. Du drehst nur die **Temperatur**.

Wann antwortet das Modell immer gleich? Und wann wählt es fast zufällig?`,
  fig: {
    h: 200, s: { T: 1 }, ctl: [['T', 'Temperatur', .1, 5, .1]],
    zeig: (g, s) => { const p = soft([2.6, 2.1, 1.2, -.5], s.T); g.balken(KATZE.map((t, i) => [t, p[i], zahl(p[i] * 100, 1) + ' %'])); },
    ziel: ['Ziel: Matte bekommt über 90 %.', s => soft([2.6, 2.1, 1.2, -.5], s.T)[0] > .9, 'Bei niedriger Temperatur gewinnt fast immer das Wort mit den meisten Punkten.']
  },
  z: [['T', 'die Temperatur, eine positive Zahl'], [r`z_a - z_b`, 'der Vorsprung von Wort a vor Wort b in Punkten']],
  f: r`Vor dem Softmax teilt man alle Punktzahlen durch die Temperatur $T$. Sonst ändert sich nichts.

- **$T$ klein** (zum Beispiel 0,2): Die Unterschiede werden größer. Das beste Wort gewinnt fast immer.
- **$T = 1$**: wie gelernt.
- **$T$ groß**: Die Unterschiede schrumpfen. Alles wird ähnlich wahrscheinlich.

### Ein nützlicher Trick

Wie viel **mal** so wahrscheinlich ist Wort a wie Wort b? Dafür braucht man nur den Vorsprung in Punkten:

$$\frac{p_a}{p_b} = e^{\text{Vorsprung}}$$

Ein Punkt Vorsprung heißt immer: rund 2,7-mal so wahrscheinlich.`,
  b: r`Punktzahlen 4 und 2, Temperatur $T = 0{,}5$.

1. Durch $T$ teilen: $\frac{4}{0{,}5} = 8$ und $\frac{2}{0{,}5} = 4$
2. Der Vorsprung ist jetzt 4 statt 2.
3. Verhältnis: $e^4 \approx 55$ statt $e^2 \approx 7{,}4$

Halbe Temperatur, doppelter Vorsprung. Das erste Wort gewinnt viel deutlicher.`,
  her: [
    [r`Warum ist $\frac{p_a}{p_b} = e^{z_a - z_b}$?`, r`Beide Wahrscheinlichkeiten haben denselben Nenner, der kürzt sich. Übrig bleibt $\frac{e^{z_a}}{e^{z_b}}$, und Teilen heißt Hochzahlen abziehen.`],
    [r`Was passiert bei $T$ fast 0?`, r`Der Vorsprung wird durch eine winzige Zahl geteilt, also riesig. Das beste Wort bekommt praktisch 100 %. Das Modell gibt dann immer dieselbe Antwort.`]
  ],
  merk: [['Mit Temperatur', r`p_i = \frac{e^{z_i/T}}{\sum_j e^{z_j/T}}`, 'Kleines T: entschlossen. Großes T: beliebig.'], ['Verhältnis zweier Wörter', r`\frac{p_a}{p_b} = e^{z_a - z_b}`, 'Nur der Vorsprung zählt.']],
  a: [
    { id: 'n1', e: 1, q: r`Du willst, dass eine KI kreative, überraschende Gedichte schreibt. Welche Temperatur passt?`, o: ['fast 0', 'etwas über 1', '1000'], a: 1, h: ['Stur, etwas lockerer oder reiner Zufall?'], l: 'Etwas über 1 lockert auf. Bei 1000 wären alle Wörter gleich wahrscheinlich, und es käme Unsinn heraus.' },
    { id: 'n2', e: 1, q: r`Die Punktzahlen sind 6 und 3, die Temperatur ist $T = 3$. Wie lauten die geteilten Punktzahlen?`, a: [2, 1], h: ['Beide durch 3.'], l: r`$\frac63 = 2$ und $\frac33 = 1$`, r: () => [6 / 3, 3 / 3] },
    { id: 'o17_1', q: r`Wort A hat Logit 7, Wort B hat Logit 5. Wie viel Mal so wahrscheinlich ist A? (Es gibt noch 50 000 andere Wörter.)`, a: Math.E ** 2, tol: .06, h: [r`Die anderen Wörter stehen nur im Nenner, und der kürzt sich.`, r`$e^{7-5}$`], l: r`$e^{2} \approx 7,39$. Die anderen 50 000 Wörter sind für dieses Verhältnis egal.`, r: () => { const p = soft([7, 5, 1, 2, 3]); return p[0] / p[1]; } },
    { id: 'o17_2', q: r`Bei Temperatur 1 ist A genau 4-mal so wahrscheinlich wie B. Wie viel Mal so wahrscheinlich ist A bei Temperatur $0,5$?`, a: 16, h: [r`$e^{(z_a - z_b)/T}$. Was bewirkt $T = 0,5$ im Exponenten?`, r`Der Exponent verdoppelt sich, also wird das Verhältnis quadriert.`], l: r`$\left(e^{z_a - z_b}\right)^{1/0,5} = 4^2 = 16$. Halbe Temperatur quadriert jedes Verhältnis.`, r: () => { const p = soft([Math.log(4), 0], .5); return p[0] / p[1]; } },
    { id: 'o17_3', k: 1, q: r`Zwei Wörter, Logits $z_1 = 3$ und $z_2 = 1$. Mit welcher Temperatur bekommt das erste genau 90 %?`, a: 2 / Math.log(9), tol: .006, h: [r`90 % zu 10 % ist ein Verhältnis von 9.`, r`$e^{(3 - 1)/T} = 9$`, r`Logarithmus auf beiden Seiten: $\frac{2}{T} = \ln 9$.`], l: r`$T = \frac{2}{\ln 9} \approx \frac{2}{2,197} \approx 0,91$`, r: () => { let a = .1, b = 5; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; soft([3, 1], m)[0] > .9 ? a = m : b = m; } return a; } }
  ]
});

einheit({
  v: 2, t: 'Überraschung', l: 'Wie misst man, wie falsch ein Sprachmodell lag? Man fragt, wie überrascht es war.',
  p: r`Das Modell gab dem **richtigen** Wort die Wahrscheinlichkeit $p$. Die Kurve zeigt die Strafe dafür.

Schieb $p$ Richtung 0: Das Modell hielt das richtige Wort für fast unmöglich. Was passiert mit der Strafe? Zum Vergleich ist der quadratische Fehler gestrichelt.`,
  fig: {
    h: 360, x: [0, 1], y: [0, 5], rand: [40, 16, 20, 36], s: { p: .5 }, ctl: [['p', 'p für das richtige Wort', .01, 1, .01]],
    zeig: (g, s) => { g.achsen('p', 'Strafe'); g.skala([.25, .5, .75, 1], [1, 2, 3, 4]); g.kurve(p => (1 - p) ** 2, { c: 'mut', w: 2, d: 1 }); g.kurve(p => -Math.log(p), { von: [.005, 1] }); g.linie(s.p, 0, s.p, -Math.log(s.p), { c: 'apr', w: 2, d: 1 }); g.pt(s.p, -Math.log(s.p), { c: 'acc', r: 10, s: 'no' }); },
    aus: s => `−ln(${zahl(s.p)}) = <big>${zahl(-Math.log(s.p), 3)}</big>, quadratischer Fehler ${zahl((1 - s.p) ** 2, 3)}`,
    ziel: ['Ziel: Finde das p, bei dem die Strafe genau 1 ist (auf 0,02 genau).', s => Math.abs(-Math.log(s.p) - 1) < .02, r`Gefunden: $p = \frac1e \approx 0,37$. Denn $-\ln\frac1e = 1$.`]
  },
  z: [['p', 'die Wahrscheinlichkeit, die das Modell dem richtigen Wort gab'], [r`-\ln p`, 'die Überraschung, also die Strafe']],
  f: r`$$\text{Überraschung} = -\ln p$$

Das Minus steht da, weil $\ln p$ zwischen 0 und 1 negativ ist. So kommt etwas Positives heraus.

| $p$ für das richtige Wort | 1 | 0,5 | 0,1 | 0,01 |
| Überraschung | 0 | 0,69 | 2,30 | 4,61 |

- Das Modell war sicher und hatte recht: keine Strafe.
- Es hielt das richtige Wort für fast unmöglich: riesige Strafe.

Genau das wollen wir: Wer sich sicher irrt, soll am meisten lernen.`,
  b: r`„Die Katze liegt auf der …“ Richtig ist „Matte“. Das Modell gab: Matte 0,6, Couch 0,3, Bank 0,1.

1. Nur die Zahl beim **richtigen** Wort zählt: $0{,}6$
2. Überraschung: $-\ln(0{,}6) \approx 0{,}51$

Wäre „Bank“ richtig gewesen: $-\ln(0{,}1) \approx 2{,}30$.`,
  her: [
    [r`Warum nicht einfach $1 - p$ als Strafe nehmen?`, r`Bei $p = 0{,}01$ wäre die Strafe 0,99, bei $p = 0{,}0001$ fast genauso viel. Dabei ist das zweite Modell hundertmal schlechter. $-\ln p$ macht den Unterschied sichtbar: 4,6 gegen 9,2.`],
    [r`Was passt am Logarithmus noch so gut zu Sprache?`, r`Ein Satz ist ein **Produkt** von Wahrscheinlichkeiten. Der Logarithmus macht daraus eine **Summe**. Die Überraschung über einen ganzen Satz ist also einfach die Summe der Überraschungen über seine Wörter.`]
  ],
  merk: [['Überraschung', r`-\ln p`, 'p ist die Wahrscheinlichkeit, die das richtige Wort bekam.']],
  a: [
    { id: 'n1', e: 1, q: r`Das Modell gab dem richtigen Wort $p = 1$. Wie groß ist die Strafe?`, a: 0, h: [r`$\ln(1) = 0$`], l: 'Keine Überraschung, keine Strafe.', r: () => -Math.log(1) },
    { id: 'n2', e: 1, q: r`Chancen: Hund 0,2, Katze 0,5, Maus 0,3. Richtig ist **Maus**. Mit welcher Zahl rechnest du weiter?`, a: .3, h: ['Nur das richtige Wort zählt.'], l: r`Mit 0,3. Die Strafe wäre $-\ln(0,3) \approx 1,20$.`, r: () => .3 },
    { id: 'n3', q: r`Das Modell gab dem richtigen Wort $p = 0,25$. Wie groß ist die Strafe? Taschenrechner erlaubt.`, a: Math.log(4), tol: .01, h: [r`$-\ln(0,25)$, das Minus nicht vergessen.`], l: r`$-\ln(0,25) \approx 1,39$`, r: () => -Math.log(.25) },
    { id: 'n4', q: r`Modell A gab dem richtigen Wort $0,9$, Modell B gab $0,45$. Um wie viel ist die Strafe von B höher?`, a: Math.log(2), tol: .01, h: [r`$-\ln 0,45 - (-\ln 0,9)$`, 'Aus dem Minus zwischen zwei ln wird ein Geteilt.'], l: r`$\ln\frac{0,9}{0,45} = \ln 2 \approx 0,69$. Halbe Wahrscheinlichkeit kostet immer genau so viel mehr.`, r: () => -Math.log(.45) + Math.log(.9) },
    { id: 'o18_2', k: 1, q: r`Das Netz im Dokumentenscanner Flauve entscheidet für jeden Bildpunkt: Blattkante, ja oder nein? Kanten sind selten, darum zählt ein Kantenpunkt im Verlust fünffach, nämlich mit Gewicht $1 + 4y$. Wie hoch ist die Strafe für einen echten Kantenpunkt ($y = 1$), dem das Netz $p = 0,5$ gibt?`, a: 5 * Math.log(2), tol: .02, h: [r`Grundstrafe: $-\ln 0,5$.`], l: r`$5 \cdot 0,693 \approx 3,47$. Ohne das Gewicht könnte das Netz einfach überall „keine Kante“ sagen und hätte trotzdem fast immer recht. So lohnt sich das nicht.`, r: () => (1 + 4) * -Math.log(.5) }
  ]
});

const WOERTER = ['Heute', 'scheint', 'die', 'Sonne'];
einheit({
  id: '18b', v: 2, t: 'Kreuzentropie', l: 'Der Durchschnitt aller Überraschungen. Diese eine Zahl steuert das Training jedes Sprachmodells.',
  p: r`Vier Wörter, bei jedem hatte das Modell eine andere Chance für das richtige. Die Balken zeigen die Strafen, darunter steht der Durchschnitt.

Mach ein einziges Wort sehr unwahrscheinlich. Wie stark zieht es den Durchschnitt hoch?`,
  fig: {
    h: 200, s: { a: .3, b: .5, c: .8, d: .6 }, ctl: [['a', 'p für „Heute“', .01, 1, .01], ['b', 'p für „scheint“', .01, 1, .01], ['c', 'p für „die“', .01, 1, .01], ['d', 'p für „Sonne“', .01, 1, .01]],
    zeig: (g, s) => { g.balken([s.a, s.b, s.c, s.d].map((p, i) => [WOERTER[i], -Math.log(p) / 4.7, zahl(-Math.log(p)), 'apr2'])); },
    aus: s => { const L = -[s.a, s.b, s.c, s.d].reduce((x, p) => x + Math.log(p), 0) / 4; return `Durchschnitt <big>${zahl(L)}</big>, Perplexität ${zahl(Math.exp(L), 1)}`; },
    ziel: ['Ziel: Durchschnitt unter 0,2', s => -[s.a, s.b, s.c, s.d].reduce((x, p) => x + Math.log(p), 0) / 4 < .2, 'Geschafft. Dafür muss das Modell bei jedem Wort ziemlich sicher richtigliegen.']
  },
  z: [['L', 'die Kreuzentropie, der Verlust eines Sprachmodells'], ['n', 'wie viele Wörter es sind'], ['p_t', 'die Chance, die das richtige Wort an Stelle t bekam'], ['e^L', 'die Perplexität']],
  f: r`$$L = \text{Durchschnitt aller Überraschungen}$$

Als Formel:

$$L = -\frac1n \sum_t \ln p_t$$

Das $\sum$ kennst du aus Einheit 2: alles addieren. Das $\frac1n$ macht daraus den Durchschnitt.

Dieser Verlust heißt **Kreuzentropie**. Ein Sprachmodell zu trainieren heißt: diese eine Zahl kleiner machen.

### Was sagt mir die Zahl?

Rechne $e^L$. Das heißt **Perplexität** und bedeutet: Zwischen so vielen gleich wahrscheinlichen Wörtern schwankt das Modell im Schnitt.`,
  b: r`Die richtigen Wörter bekamen $0{,}5$ und $0{,}125$.

1. Überraschungen: $-\ln 0{,}5 \approx 0{,}69$ und $-\ln 0{,}125 \approx 2{,}08$
2. Durchschnitt: $\frac{0{,}69 + 2{,}08}{2} \approx 1{,}39$
3. Perplexität: $e^{1{,}39} \approx 4$

Das Modell ist so unsicher, als müsste es zwischen 4 Wörtern raten.`,
  her: [
    [r`Warum passt „zwischen $k$ Wörtern raten“ zu $e^L$?`, r`Wer zwischen $k$ gleich wahrscheinlichen Wörtern rät, gibt jedem $p = \frac1k$. Die Überraschung ist dann immer $-\ln\frac1k = \ln k$. Und $e^{\ln k} = k$.`],
    [r`Was hat die Kreuzentropie mit der Wahrscheinlichkeit des ganzen Textes zu tun?`, r`Der Text ist ein Produkt $p_1 \cdot p_2 \cdots p_n$. Davon der Logarithmus ist die Summe aller $\ln p_t$. Kreuzentropie klein machen heißt also: echten Texten eine möglichst hohe Wahrscheinlichkeit geben.`]
  ],
  merk: [['Kreuzentropie', r`L = -\frac1n \sum_t \ln p_t`, 'Durchschnittliche Überraschung über das richtige Wort.'], ['Perplexität', r`e^{L}`, 'Zwischen wie vielen Wörtern schwankt das Modell?']],
  a: [
    { id: 'n1', e: 1, q: r`Die Überraschungen bei drei Wörtern waren 1, 2 und 3. Wie groß ist die Kreuzentropie?`, a: 2, h: ['Der Durchschnitt.'], l: r`$\frac{1 + 2 + 3}{3} = 2$`, r: () => (1 + 2 + 3) / 3 },
    { id: 'n2', e: 1, q: r`Ein Modell rät bei jedem Wort blind zwischen 8 Möglichkeiten. Wie groß ist seine Perplexität?`, a: 8, h: ['Zwischen wie vielen Wörtern schwankt es?'], l: 'Genau 8.', r: () => Math.exp(-Math.log(1 / 8)) },
    { id: 'o18_1', g: R => { const p = [[.5, .25], [.5, .125], [.25, .25], [1, .25], [.5, .5]][ganz(R, 0, 4)], L = -(Math.log(p[0]) + Math.log(p[1])) / 2; return { q: r`Ein Modell gibt zwei richtigen Wörtern die Chancen $${zahl(p[0], 3)}$ und $${zahl(p[1], 3)}$. Wie groß ist die Kreuzentropie? ($\ln 2 \approx 0,693$)`, a: L, l: r`$-\frac12(\ln ${zahl(p[0], 3)} + \ln ${zahl(p[1], 3)}) = \frac{${zahl(-Math.log2(p[0]), 0)} + ${zahl(-Math.log2(p[1]), 0)}}{2} \cdot \ln 2 \approx ${zahl(L, 3)}$` }; }, q: '', h: [r`$0,25 = \frac{1}{2^2}$, also $-\ln 0,25 = 2 \ln 2$.`, 'Mittelwert bilden nicht vergessen.'] },
    { id: 'o18_0', q: r`Ein untrainiertes Modell kennt 50 000 Wörter und hält alle für gleich wahrscheinlich. Welchen Verlust hat es? ($\ln 5 \approx 1,609$, $\ln 10 \approx 2,303$)`, a: Math.log(5e4), tol: .02, h: [r`$p = \frac{1}{50\,000}$`, r`$L = \ln 50\,000 = \ln 5 + 4 \ln 10$`], l: r`$1,609 + 9,210 = 10,82$. Beim Start eines Trainings sollte der Verlust ziemlich genau diesen Wert haben. Liegt er weit daneben, steckt ein Fehler im Code. Das ist der erste Test, den man macht.`, r: () => -Math.log(1 / 5e4) },
    { id: 'o18_3', k: 1, q: r`Modell A gibt jedem richtigen Wort $p = 0,2$. Modell B gibt abwechselnd $0,8$ und $0,05$, also im Schnitt viel mehr. Wie groß ist die Perplexität von A, wie groß die von B? Wer gewinnt?`, a: [5, 5], tol: .02, h: [r`Perplexität von A: $e^{-\ln 0,2} = \frac{1}{0,2}$.`, r`Für B: $L = -\frac12 (\ln 0,8 + \ln 0,05) = -\frac12 \ln(0,8 \cdot 0,05)$`, r`$e^L = \frac{1}{\sqrt{0,04}}$`], l: r`A: 5. B: $\frac{1}{\sqrt{0,8 \cdot 0,05}} = \frac{1}{0,2} = 5$. Gleichstand! Die Kreuzentropie mittelt nicht die Chancen selbst, sondern vergleicht ihr **Produkt**. Ein einziger grober Patzer macht viele gute Treffer zunichte.`, r: () => [Math.exp(-Math.log(.2)), Math.exp(-(Math.log(.8) + Math.log(.05)) / 2)] }
  ]
});

einheit({
  v: 2, t: 'Vorhersage minus Wahrheit', l: 'Softmax und Überraschung zusammen haben eine verblüffend einfache Ableitung.',
  p: r`Drei Wörter, das richtige ist **Matte**. Links stehen die Chancen, rechts, wie stark jede Punktzahl gleich geschoben wird.

Mach einzelne Lernschritte. Erkennst du, wie die rechten Balken aus den linken entstehen?`,
  fig: {
    h: 190, s: { z: [0, 1.5, .5], n: 0 }, knopf: [['Lernschritt', s => { const p = soft(s.z); s.z = s.z.map((v, i) => v - (p[i] - (i ? 0 : 1))); s.n++; }], ['Neue Startwerte', s => { s.z = s.z.map(() => Math.random() * 5 - 2.5); s.n = 0; }]],
    zeig: (g, s) => { const p = soft(s.z), G = p.map((v, i) => v - (i ? 0 : 1)), m = g.W * .62, B = g.W - m - 10; g.text(0, 20, 'Chance p', { c: 'mut' }); g.text(m, 20, g.W < 500 ? 'Änderung' : 'Änderung des Logits', { c: 'mut' }); g.balken(['Matte', 'Couch', 'Bank'].map((t, i) => [t, p[i], zahl(p[i]), i ? 'apr2' : 'acc']), { y: 34, h: 48, b: m - 40, n: 70, r: 50 }); const mi = m + B * .5; g.linie(mi, 34, mi, 180, { c: 'line' }); G.forEach((v, i) => { const y = 34 + i * 48, w = -v * B * .5; g.kasten(Math.min(mi, mi + w), y + 9, Math.abs(w), 30, { f: w > 0 ? 'acc' : 'apr2' }); g.text(w > 0 ? mi - 8 : mi + 8, y + 29, (w > 0 ? '+' : '') + zahl(-v), { a: w > 0 ? 'end' : 'start' }); }); },
    aus: s => `Logits: ${s.z.map(v => zahl(v, 2)).join('; ')}, Verlust <big>${zahl(-Math.log(soft(s.z)[0]), 3)}</big>`
  },
  z: [['z_i', 'die Punktzahl (Logit) von Wort i'], ['p_i', 'was das Modell glaubte'], ['y_i', 'was richtig war: 1 für das richtige Wort, 0 für alle anderen'], [r`\frac{\partial L}{\partial z_i}`, 'der Gradient der Punktzahl von Wort i']],
  f: r`Der Gradient jeder Punktzahl ist einfach:

$$\text{Gradient} = \text{Vorhersage} - \text{Wahrheit} = p_i - y_i$$

- Beim **richtigen** Wort ist $y = 1$. Der Gradient ist negativ, die Punktzahl steigt.
- Bei allen **falschen** ist $y = 0$. Der Gradient ist positiv, die Punktzahl sinkt.

Jedes große Sprachmodell beginnt sein Lernen am Ausgang mit genau dieser Subtraktion. Warum das so einfach ist, zeigt die nächste Einheit.`,
  b: r`Das Modell sagt: Matte 0,6, Couch 0,3, Bank 0,1. Richtig ist „Matte“.

- Matte: $0{,}6 - 1 = -0{,}4$, also hoch
- Couch: $0{,}3 - 0 = 0{,}3$, also runter
- Bank: $0{,}1 - 0 = 0{,}1$, also ein bisschen runter`,
  her: [
    [r`Was ergeben alle Gradienten zusammen? Addiere im Beispiel $-0{,}4 + 0{,}3 + 0{,}1$.`, r`0. Was das richtige Wort dazubekommt, wird den anderen genau weggenommen.`],
    [r`In Einheit 4d gab es ein Problem: Ein Neuron, das sich ganz sicher irrt, lernte fast nichts. Wie ist das hier? Nimm $p = 0{,}999$ für ein falsches Wort.`, r`Der Gradient ist $0{,}999 - 0 = 0{,}999$, fast so groß wie möglich. Wer sich sicher irrt, lernt jetzt am meisten. Problem gelöst.`]
  ],
  merk: [['Softmax trifft Kreuzentropie', r`\frac{\partial L}{\partial z_i} = p_i - y_i`, 'Vorhersage minus Wahrheit.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein **falsches** Wort bekam $p = 0,2$. Wie groß ist sein Gradient?`, a: .2, h: [r`Bei falschen Wörtern ist $y = 0$.`], l: r`$0,2 - 0 = 0,2$`, r: () => .2 - 0 },
    { id: 'n2', e: 1, q: r`Das **richtige** Wort bekam $p = 0,9$. Wie groß ist sein Gradient?`, a: -.1, h: [r`Beim richtigen Wort ist $y = 1$.`], l: r`$0,9 - 1 = -0,1$. Nur noch ein kleiner Schubs nach oben.`, r: () => .9 - 1 },
    { id: 'o19_0', g: R => { const P = [[.7, .2, .1], [.1, .6, .3], [.25, .25, .5], [.05, .15, .8]][ganz(R, 0, 3)], k = ganz(R, 0, 2), G = P.map((v, i) => +(v - (i === k ? 1 : 0)).toFixed(3)); return { q: r`Das Modell sagt $\vec p = (${P.map(x => zahl(x)).join(';\\ ')})$. Richtig wäre Wort Nummer ${k + 1}. Wie lautet der Gradient für die drei Logits?`, a: G, l: r`$\vec p - \vec y = (${G.map(x => zahl(x)).join(';\\ ')})$` }; }, q: '', h: [r`$\vec y$ hat an der richtigen Stelle eine 1, sonst Nullen.`] },
    { id: 'o19_1', q: r`Egal wie die Logits stehen: Was ergibt die **Summe** aller Einträge von $\vec p - \vec y$?`, a: 0, tol: .001, h: ['Wie groß ist die Summe aller Wahrscheinlichkeiten? Und die Summe von y?'], l: r`$1 - 1 = 0$. Was das richtige Wort an Schub bekommt, wird den anderen genau weggenommen. Das passt dazu, dass ein gemeinsames Verschieben aller Logits nichts ändert.`, r: () => soft([1, 3, -2]).reduce((a, b) => a + b) - 1 },
    { id: 'n3', q: r`Wort „Bank“ hat die Punktzahl 2 und den Gradienten $0,5$. Die Lernrate ist $1$. Welche Punktzahl hat es nach dem Lernschritt?`, a: 1.5, h: ['Alter Wert minus Lernrate mal Gradient.'], l: r`$2 - 1 \cdot 0,5 = 1,5$`, r: () => 2 - .5 },
    { id: 'n4', k: 1, q: r`Zwei Wörter mit den Punktzahlen $(0;\,0)$, das erste ist richtig. Ein Lernschritt mit Lernrate 2. Welche Wahrscheinlichkeit hat das richtige Wort danach?`, a: 1 / (1 + Math.exp(-2)), tol: .006, h: [r`Vorher sind beide bei $0,5$. Die Gradienten sind $-0,5$ und $0,5$.`, r`Neue Punktzahlen: $1$ und $-1$.`], l: r`$\frac{e^1}{e^1 + e^{-1}} \approx \frac{2,72}{2,72 + 0,37} \approx 0,88$. Ein einziger Schritt, von 50 % auf 88 %.`, r: () => { const p = soft([0, 0]); return soft([0 - 2 * (p[0] - 1), 0 - 2 * p[1]])[0]; } }
  ]
});

einheit({
  id: '19b', v: 2, t: 'Der Beweis dazu', kurz: 'Beweis: p minus y', l: 'Die schönste Rechnung im ganzen Kurs, in kleinen Schritten. Danach schreibst du sie als Code.',
  p: r`Bevor du etwas beweist, prüf es. Links steht die Formel „Vorhersage minus Wahrheit“, rechts die Wackelprobe aus Einheit 13. Das richtige Wort ist das erste.

Verändere die Punktzahlen. Stimmen beide immer überein?`,
  fig: {
    h: 180, s: { a: 1, b: 2, c: 0 }, ctl: [['a', 'Punkte Wort 1 (richtig)', -3, 3, .1], ['b', 'Punkte Wort 2', -3, 3, .1], ['c', 'Punkte Wort 3', -3, 3, .1]],
    zeig: (g, s) => { const z = [s.a, s.b, s.c], p = soft(z), L = v => -Math.log(soft(v)[0]), h = 1e-3, b = Math.min(130, g.W / 3.4), r1 = z.map((_, i) => p[i] - (i ? 0 : 1)), r2 = z.map((_, i) => (L(z.map((v, j) => v + (i === j ? h : 0))) - L(z.map((v, j) => v - (i === j ? h : 0)))) / 2 / h); g.text(b, 22, 'Formel', { b: 1 }); g.text(2.1 * b, 22, 'gewackelt', { b: 1 }); [0, 1, 2].forEach(i => { const y = 60 + i * 42; g.text(0, y, `Wort ${i + 1}`, { c: 'mut' }); g.text(b, y, zahl(r1[i], 3), { fs: 20 }); g.text(2.1 * b, y, zahl(r2[i], 3), { fs: 20 }); }); },
    ziel: ['Ziel: Alle drei Gradienten fast 0 (unter 0,07)', s => { const p = soft([s.a, s.b, s.c]); return 1 - p[0] < .07; }, 'Das Modell ist sich beim richtigen Wort fast sicher. Es gibt kaum noch etwas zu lernen.']
  },
  z: [['k', 'die Nummer des richtigen Worts'], ['S', r`die Summe aller $e^{z}$, also der Nenner im Softmax`]],
  f: r`Wir starten mit dem Verlust $L = -\ln p_k$ und setzen den Softmax ein. $S$ steht für die Summe im Nenner:

$$L = -\ln\frac{e^{z_k}}{S}$$

Mit den Regeln aus Einheit 15c wird aus dem Bruch ein Minus, und $\ln$ und $e$ heben sich auf:

$$L = -z_k + \ln S$$

Das ist der ganze Trick. Kein Bruch mehr, kein $e$ mehr. Den Rest machst du bei „Herleiten“ in drei kleinen Schritten.`,
  b: r`Mit Zahlen: zwei Wörter, Punktzahlen 1 und 0, das erste ist richtig.

1. $S = e^1 + e^0 \approx 3{,}72$
2. $L = -1 + \ln(3{,}72) \approx -1 + 1{,}31 = 0{,}31$
3. Kontrolle auf dem alten Weg: $p = \frac{2{,}72}{3{,}72} \approx 0{,}73$ und $-\ln(0{,}73) \approx 0{,}31$. Passt.`,
  her: [
    [r`Leite zuerst $\ln S$ nach einer Punktzahl $z_i$ ab. Außen steht $\ln$. Was ist seine Ableitung?`, r`Eins durch das Innere, also $\frac1S$.`],
    [r`Jetzt die innere Ableitung: $S = e^{z_1} + e^{z_2} + \dots$, abgeleitet nach $z_i$.`, r`Nur ein Summand enthält $z_i$. Alle anderen fallen weg. Übrig bleibt $e^{z_i}$. Beides malgenommen:

$$\frac{e^{z_i}}{S} = p_i$$

Der Softmax taucht von selbst wieder auf.`],
    [r`Fehlt noch der vordere Teil $-z_k$. Was ergibt seine Ableitung?`, r`Beim richtigen Wort $-1$, bei allen anderen 0. Das ist genau $-y_i$. Zusammen:

$$\frac{\partial L}{\partial z_i} = p_i - y_i$$

Fertig bewiesen.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Welche Regel macht aus $-\ln\frac{e^{z_k}}{S}$ den Ausdruck $-(\ln e^{z_k} - \ln S)$?`, o: ['Aus Mal wird Plus.', 'Aus Geteilt wird Minus.', 'Die Hochzahl rutscht nach vorn.'], a: 1, h: ['Was steht zwischen Zähler und Nenner?'], l: r`$\ln\frac{a}{b} = \ln a - \ln b$` },
    { id: 'n2', e: 1, q: r`$S = e^{z_1} + e^{z_2} + e^{z_3}$. Was bleibt übrig, wenn man nach $z_2$ ableitet?`, o: [r`$S$`, r`$e^{z_2}$`, r`$e^{z_1} + e^{z_3}$`], a: 1, h: [r`Welche Summanden enthalten kein $z_2$?`], l: r`Die anderen beiden sind feste Zahlen und fallen weg.` },
    { id: 'n3', q: 'Schreib Softmax als Code. `Math.exp(x)` ist e hoch x. `z.map(v => …)` macht mit jedem Eintrag `v` der Liste dasselbe und gibt eine neue Liste zurück.', code: { start: `function softmax(z) {
  const e = z.map(v => ___);     // e hoch v
  let summe = 0;
  for (const v of e) summe += v; // alle addieren
  return e.map(v => ___);        // durch die Summe teilen
}`, loesung: `function softmax(z) {
  const e = z.map(v => Math.exp(v));
  let summe = 0;
  for (const v of e) summe += v;
  return e.map(v => v / summe);
}`, tests: [['softmax([0, 0])', [.5, .5]], ['softmax([Math.log(1), Math.log(3)])', [.25, .75]]] }, h: ['Erste Lücke: `Math.exp(v)`', 'Zweite Lücke: `v / summe`'], l: 'Diese fünf Zeilen sitzen am Ausgang jedes Sprachmodells.' },
    { id: 'o19_2', q: co(r`Schreib Softmax und den Gradienten als Code. ~Math.exp(x)~ ist $e^x$. ~z.map(f)~ wendet eine Funktion auf jeden Eintrag an und liefert eine neue Liste.`), code: { start: `function softmax(z) {
  const e = z.map(v => ___);
  let summe = 0;
  for (const v of e) summe += v;
  return e.map(v => ___);
}

// k ist die Nummer des richtigen Worts (ab 0 gezählt)
function gradient(z, k) {
  const p = softmax(z);
  return p.map((v, i) => i === k ? ___ : ___);
}`, loesung: `function softmax(z) {
  const e = z.map(v => Math.exp(v));
  let summe = 0;
  for (const v of e) summe += v;
  return e.map(v => v / summe);
}

function gradient(z, k) {
  const p = softmax(z);
  return p.map((v, i) => i === k ? v - 1 : v);
}`, tests: [['softmax([0, 0])', [.5, .5]], ['softmax([Math.log(1), Math.log(3)])', [.25, .75]], ['gradient([0, 0], 1)', [.5, -.5]]] }, h: ['`v => Math.exp(v)` macht aus jedem v ein e hoch v.', 'Danach jeden Eintrag durch `summe` teilen.', '`i === k ? a : b` heißt: a, falls i gleich k ist, sonst b.'], l: 'Diese paar Zeilen sitzen am Ausgang jedes Sprachmodells.' },
    { id: 'o19_3', k: 1, q: r`Leite selbst her: Bei der Ja-Nein-Entscheidung ist $p = \sigma(z)$ und $L = -y \ln p - (1-y)\ln(1-p)$. Zeige, dass auch hier $\frac{\partial L}{\partial z} = p - y$ gilt. (Du brauchst $\sigma' = p(1-p)$.)`, frei: 1, h: [r`Erst $L$ nach $p$ ableiten: $-\frac{y}{p} + \frac{1-y}{1-p}$. Achtung auf das Vorzeichen der inneren Ableitung von $1-p$.`, r`Dann mal $\frac{\partial p}{\partial z} = p(1-p)$ und die Klammern auflösen.`], l: r`$$\frac{\partial L}{\partial z} = \left(-\frac{y}{p} + \frac{1-y}{1-p}\right) \cdot p(1-p)$$

$$= -y(1-p) + (1-y)\,p = -y + yp + p - yp = p - y \qquad\blacksquare$$

Der störende Faktor $p(1-p)$ kürzt sich genau weg.` }
  ]
});
