kapitel(4, 'Wahrscheinlichkeit und Überraschung');

einheit({
  t: 'e-Funktion und Logarithmus', kurz: 'e und ln', l: 'Die eine Funktion, die ihre eigene Ableitung ist, und ihre Umkehrung. Beide stecken in jedem Sprachmodell.',
  p: r`Die Kurve ist $a^x$. Alle diese Kurven gehen durch den Punkt $(0;\,1)$, denn $a^0 = 1$. Aber sie sind dort verschieden **steil**.

Dreh an der Basis $a$, bis die Tangente bei $x = 0$ genau die Steigung 1 hat. Welche Zahl findest du? Schalte dann im Kopf um: Die Aprikose-Kurve ist die Umkehrung, gespiegelt an der Diagonalen.`,
  fig: {
    h: 400, x: [-3.4, 4.6], y: [-2.6, 4.6], s: { a: 1.6 }, ctl: [['a', 'Basis a', 1.2, 4, .01]],
    zeig: (g, s) => { g.achsen('x', ''); g.skala([1, 2, 3, 4, -1, -2, -3], [1, 2, 3, 4]); g.linie(-2.6, -2.6, 4.6, 4.6, { c: 'line', d: 1 }); g.kurve(x => 1 + Math.log(s.a) * x, { von: [-1.7, 1.7], c: 'ink', w: 2 }); g.kurve(x => s.a ** x); g.kurve(x => Math.log(x) / Math.log(s.a), { von: [.001, 4.6], c: 'apr' }); g.pt(0, 1, { c: 'acc', s: 'no' }); g.text(-3.3, .2, `${zahl(s.a)} hoch x`, { c: 'acc', dy: -16 }); g.text(4.6, Math.log(4.6) / Math.log(s.a), 'Logarithmus', { c: 'apr', a: 'end', dy: 26 }); },
    aus: s => `Steigung bei x = 0: <big>${zahl(Math.log(s.a), 3)}</big>`,
    ziel: ['Ziel: Steigung 1 (auf ein Hundertstel genau)', s => Math.abs(Math.log(s.a) - 1) < .004, 'Gefunden: a ≈ 2,72. Diese Zahl heißt e, genauer 2,71828…']
  },
  f: r`### Die e-Funktion

$e \approx 2{,}718$ ist die Basis, bei der $a^x$ überall so steil ist, wie sie hoch ist:

$$(e^x)' = e^x$$

Die üblichen Potenzregeln gelten auch hier:

$$e^{a} \cdot e^{b} = e^{a+b} \qquad \frac{e^a}{e^b} = e^{a-b} \qquad e^0 = 1$$

Außerdem ist $e^x$ **immer positiv**, egal wie negativ $x$ ist. Das wird gleich wichtig.

### Der natürliche Logarithmus

$\ln$ ist die Umkehrung. $\ln(5)$ fragt: „$e$ hoch **wie viel** ergibt 5?“

$$\ln(e^x) = x \qquad e^{\ln x} = x$$

Zwei Werte solltest du kennen: $\ln(1) = 0$ und $\ln(e) = 1$. Zwischen 0 und 1 ist der Logarithmus negativ, und für 0 gibt es ihn nicht.

Seine Superkraft: Er macht aus **Mal** ein **Plus**.

$$\ln(a \cdot b) = \ln a + \ln b \qquad \ln\frac{a}{b} = \ln a - \ln b \qquad \ln(a^n) = n \ln a$$`,
  her: [
    [r`Leite $a^x$ von Grund auf ab, mit dem Differenzenquotienten. Was lässt sich ausklammern?`, r`$$\frac{a^{x+h} - a^x}{h} = a^x \cdot \frac{a^h - 1}{h}$$

Der hintere Bruch hängt gar nicht von $x$ ab. Für $h \to 0$ ist er eine feste Zahl, nämlich die Steigung bei $x = 0$. Also ist die Ableitung von $a^x$ immer **sie selbst mal eine Konstante**. Bei $a = e$ ist die Konstante genau 1. So ist $e$ gemacht.`],
    [r`Warum gilt $\ln(ab) = \ln a + \ln b$?`, r`Schreib $a = e^{u}$ und $b = e^{v}$, also $u = \ln a$, $v = \ln b$. Dann ist

$$ab = e^u \cdot e^v = e^{u+v} \quad\Rightarrow\quad \ln(ab) = u + v = \ln a + \ln b$$`],
    [r`Wie lautet die Ableitung von $\ln x$? Leite dazu $e^{\ln x} = x$ auf beiden Seiten ab.`, r`Links Kettenregel, rechts 1:

$$e^{\ln x} \cdot (\ln x)' = 1 \quad\Rightarrow\quad x \cdot (\ln x)' = 1 \quad\Rightarrow\quad (\ln x)' = \frac1x$$`],
    [r`Wozu braucht eine KI Logarithmen? Stell dir vor, du multiplizierst 1000 Wahrscheinlichkeiten von je 0,1.`, r`Das Ergebnis ist $10^{-1000}$. So kleine Zahlen kann ein Computer nicht speichern, er rundet auf 0. Mit dem Logarithmus wird daraus eine harmlose Summe: $1000 \cdot \ln(0{,}1) \approx -2303$. Darum rechnen Sprachmodelle fast immer mit **Log-Wahrscheinlichkeiten**.`]
  ],
  merk: [['e-Funktion', r`(e^x)' = e^x`, 'Überall so steil wie hoch, immer positiv.'], ['Logarithmus', r`\ln(ab) = \ln a + \ln b, \quad (\ln x)' = \frac1x`, 'Umkehrung von e hoch x. Macht aus Mal ein Plus.']],
  a: [
    { g: R => { const a = nz(R, 2, 6), b = nz(R, -5, 5), c = nz(R, 1, 4); return { q: r`Vereinfache ohne Taschenrechner: $\ln\!\left(\frac{e^{${a}} \cdot e^{${b}}}{e^{${c}}}\right)$`, a: a + b - c, l: r`Innen: $e^{${a} + (${b}) - ${c}} = e^{${a + b - c}}$. Der Logarithmus holt den Exponenten heraus: $${a + b - c}$.` }; }, q: '', h: ['Fass erst die Exponenten zusammen. Mal heißt addieren, Geteilt heißt abziehen.', r`$\ln(e^x) = x$`] },
    { q: r`$\ln 2 \approx 0,693$ und $\ln 3 \approx 1,099$. Berechne damit $\ln 12$, ohne die ln-Taste.`, a: 2.485, tol: .006, h: [r`Zerlege 12 in Zweien und Dreien.`, r`$12 = 2 \cdot 2 \cdot 3$`], l: r`$\ln 12 = \ln 2 + \ln 2 + \ln 3 \approx 0,693 + 0,693 + 1,099 = 2,485$`, r: () => Math.log(12) },
    { q: r`Leite ab: $f(x) = \ln(1 + e^x)$. Diese Funktion heißt Softplus und ist eine geglättete ReLU. Was ist $f'(x)$?`, o: [r`$\frac{1}{1+e^x}$`, r`$\sigma(x)$`, r`$e^x$`, r`$\frac{1}{e^x}$`], a: 1, h: [r`Kettenregel: außen $\ln$, innen $1 + e^x$.`, r`$\frac{e^x}{1 + e^x}$. Erweitere mit $e^{-x}$.`], l: r`$f'(x) = \frac{e^x}{1+e^x} = \frac{1}{e^{-x} + 1} = \sigma(x)$. Die S-Kurve aus Einheit 1 ist also die Ableitung einer geglätteten ReLU.` },
    { k: 1, q: r`Die Größe eines Modells wächst pro Jahr um den Faktor $e^{1,5}$. Nach wie vielen Jahren ist es 1000-mal so groß? (Zwei Nachkommastellen, $\ln 10 \approx 2,303$)`, a: 4.605, tol: .02, h: [r`Nach $t$ Jahren ist der Faktor $e^{1,5\,t}$.`, r`Löse $e^{1,5t} = 1000$: auf beiden Seiten $\ln$.`, r`$\ln 1000 = 3 \ln 10$`], l: r`$1,5\,t = \ln 1000 \approx 6,908$, also $t \approx 4,61$ Jahre.`, r: () => Math.log(1000) / 1.5 }
  ]
});

einheit({
  t: 'Bedingte Wahrscheinlichkeit', l: 'Ein Sprachmodell tut nur eins: Es schätzt die Wahrscheinlichkeit des nächsten Worts, gegeben alles davor.',
  p: r`1000 Mails, jede ein Punkt. Beere ist Spam, grau ist normal. Ein Rand heißt: In der Mail steht das Wort „gratis“.

Dein Filter schlägt bei „gratis“ an. Wie viele der **angeschlagenen** Mails sind wirklich Spam? Stell den Spam-Anteil auf 2 % und schätze, bevor du unten nachliest.`,
  fig: {
    h: 330, s: { s: 20, t: 80, f: 10 }, ctl: [['s', 'Anteil Spam in %', 1, 60, 1], ['t', '„gratis“ in Spam, in %', 0, 100, 1], ['f', '„gratis“ in normalen, in %', 0, 60, .5]],
    zeig: (g, s) => { const sp = Math.round(s.s * 10), st = Math.round(sp * s.t / 100), nt = Math.round((1000 - sp) * s.f / 100), z = 50, q = Math.min(g.W / z, (g.H - 10) / 20); for (let i = 0; i < 1000; i++) { const x = Math.floor(i / 20), y = i % 20, S = i < sp, w = S ? i < st : i - sp < nt; g.roh(`<circle cx="${(x + .5) * q}" cy="${(y + .5) * q + 4}" r="${q * .33}" fill="${S ? 'var(--acc)' : 'var(--line)'}"${w ? ' stroke="var(--ink)" stroke-width="2"' : ''}/>`); } },
    aus: s => { const a = s.s / 100 * s.t / 100, b = (1 - s.s / 100) * s.f / 100; return `P(Spam | „gratis“) = ${zahl(a * 1000, 0)} von ${zahl((a + b) * 1000, 0)} umrandeten = <big>${a + b ? zahl(100 * a / (a + b), 1) : '–'} %</big>`; },
    ziel: ['Ziel: Spam-Anteil höchstens 5 %, und trotzdem ist eine umrandete Mail zu über 90 % Spam', s => s.s <= 5 && s.s / 100 * s.t / 100 > .9 * (s.s / 100 * s.t / 100 + (1 - s.s / 100) * s.f / 100) && s.t > 0, 'Geschafft. Entscheidend ist nicht, wie gut du Spam triffst, sondern wie selten der Fehlalarm ist.']
  },
  f: r`$P(A)$ ist die Wahrscheinlichkeit von $A$, eine Zahl zwischen 0 und 1.

$P(A \mid B)$ liest man „Wahrscheinlichkeit von $A$, **gegeben** $B$“. Man schaut nur noch auf die Fälle, in denen $B$ eingetreten ist:

$$P(A \mid B) = \frac{P(A \text{ und } B)}{P(B)}$$

Umgestellt ist das die **Produktregel**:

$$P(A \text{ und } B) = P(B) \cdot P(A \mid B)$$

### Warum das für Sprache alles ist

Ein Satz ist eine Folge von Wörtern. Wende die Produktregel immer wieder an:

$$P(\text{Die Katze schläft}) = P(\text{Die}) \cdot P(\text{Katze} \mid \text{Die}) \cdot P(\text{schläft} \mid \text{Die Katze})$$

Wer für jeden Anfang das nächste Wort gut schätzen kann, kann also die Wahrscheinlichkeit **jedes** Textes berechnen und auch neue Texte erzeugen. Das ist die Grundidee eines Sprachmodells, ohne jede Näherung.`,
  her: [
    [r`Schreib $P(A \text{ und } B)$ auf zwei Arten mit der Produktregel.`, r`$$P(B) \cdot P(A \mid B) = P(A \text{ und } B) = P(A) \cdot P(B \mid A)$$`],
    [r`Löse nach $P(A \mid B)$ auf.`, r`$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}$$

Das ist der **Satz von Bayes**. Er dreht die Bedingung um: Aus „Wie oft steht das Wort in Spam?“ wird „Wie oft ist es Spam, wenn das Wort dasteht?“.`],
    [r`$P(\text{gratis})$ steht nirgends. Wie rechnet man es aus Spam-Anteil 2 %, Treffern 80 % und Fehlalarmen 10 % aus?`, r`„gratis“ kommt auf zwei Wegen zustande, über Spam oder über normale Mails:

$$0{,}02 \cdot 0{,}8 + 0{,}98 \cdot 0{,}1 = 0{,}016 + 0{,}098 = 0{,}114$$

Also $P(\text{Spam} \mid \text{gratis}) = \frac{0{,}016}{0{,}114} \approx 14\,\%$. Obwohl der Filter 80 % des Spams findet, sind 86 % seiner Meldungen falsch. Seltenes bleibt eben selten.`]
  ],
  merk: [['Bedingte Wahrscheinlichkeit', r`P(A \mid B) = \frac{P(A \text{ und } B)}{P(B)}`, 'Nur noch die Fälle zählen, in denen B gilt.'], ['Satz von Bayes', r`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`, 'Dreht die Bedingung um.'], ['Sprache als Produkt', r`P(w_1 \dots w_n) = \prod_t P(w_t \mid w_1 \dots w_{t-1})`, 'Das große Π heißt: alles multiplizieren.']],
  a: [
    { g: R => { const b = ganz(R, 4, 12) * 10, a = ganz(R, 1, b / 10 - 1) * 10; return { q: r`In einem Textberg folgt auf „guten“ insgesamt ${b}-mal irgendein Wort, davon ${a}-mal „Morgen“. Wie groß ist $P(\text{Morgen} \mid \text{guten})$?`, a: a / b, l: r`$\frac{${a}}{${b}} \approx ${zahl(a / b, 3)}$. Genau so entsteht das einfachste Sprachmodell: zählen und teilen.` }; }, q: '', h: ['Nur die Fälle nach „guten“ zählen. Wie viele davon sind „Morgen“?'] },
    { g: R => { const p = [.5, .2, .4, .1, .25].sort(() => R() - .5).slice(0, 3); return { q: r`$P(\text{Ich}) = ${zahl(p[0])}$, $P(\text{lerne} \mid \text{Ich}) = ${zahl(p[1])}$, $P(\text{Mathe} \mid \text{Ich lerne}) = ${zahl(p[2])}$. Wie wahrscheinlich ist „Ich lerne Mathe“?`, a: p[0] * p[1] * p[2], tol: 5e-5, l: r`$${p.map(x => zahl(x)).join(' \\cdot ')} = ${zahl(p[0] * p[1] * p[2], 4)}$` }; }, q: '', h: ['Die Produktregel, zweimal hintereinander.'] },
    { q: r`Was stimmt im Allgemeinen?`, o: [r`$P(A \mid B) = P(B \mid A)$`, r`$P(A \mid B)$ ist immer kleiner als $P(A)$.`, r`$P(A \mid B)$ kann größer oder kleiner als $P(A)$ sein.`], a: 2, h: [r`Beispiel: $A$ = „nass“, $B$ = „es regnet“. Und dann $B$ = „die Sonne scheint“.`], l: 'Eine Information kann etwas wahrscheinlicher oder unwahrscheinlicher machen. Und die Richtung zählt: Fast jeder Profi-Basketballer ist groß, aber fast kein großer Mensch ist Profi.' },
    { k: 1, q: r`Ein Detektor soll KI-Texte erkennen. Er findet 95 % der KI-Texte, schlägt aber auch bei 4 % der menschlichen an. In einer Schule sind 10 % der Aufsätze von einer KI. Ein Aufsatz wird gemeldet. Wie wahrscheinlich hat ihn trotzdem ein Mensch geschrieben? (als Dezimalzahl oder mit %-Zeichen)`, a: .036 / .131, tol: .004, h: ['Gesucht ist P(Mensch | gemeldet).', r`Gemeldet insgesamt: $0,1 \cdot 0,95 + 0,9 \cdot 0,04$`, r`Oben steht nur der menschliche Anteil davon: $0,9 \cdot 0,04 = 0,036$.`], l: r`$\frac{0,036}{0,095 + 0,036} = \frac{0,036}{0,131} \approx 27\,\%$. Mehr als jede vierte Meldung träfe jemanden zu Unrecht, trotz „95 % Trefferquote“. Ein guter Grund, solchen Detektoren nicht blind zu glauben.`, r: () => .9 * .04 / (.9 * .04 + .1 * .95) }
  ]
});

const KATZE = ['Matte', 'Couch', 'Bank', 'Straße'];
const soft = (z, T0 = 1) => { const m = Math.max(...z), e = z.map(v => Math.exp((v - m) / T0)), s = e.reduce((a, b) => a + b); return e.map(v => v / s); };
einheit({
  t: 'Softmax', l: 'Aus beliebigen Zahlen werden Chancen, die zusammen 100 % ergeben. So wählt ein Sprachmodell sein nächstes Wort.',
  p: r`„Die Katze liegt auf der …“ Das Modell gibt jedem Wort erst eine beliebige Punktzahl, auch negative sind erlaubt. **Softmax** macht daraus Prozente.

Verändere eine Punktzahl und beobachte, dass sich **alle** Balken bewegen. Dreh dann an der Temperatur: Wann wird das Modell stur, wann wird es beliebig?`,
  fig: {
    h: 200, s: { z0: 2.6, z1: 2.1, z2: 1.2, z3: -.5, T: 1 }, ctl: [['T', 'Temperatur', .1, 5, .1], ['z0', 'Punkte Matte', -5, 5, .1], ['z1', 'Punkte Couch', -5, 5, .1], ['z2', 'Punkte Bank', -5, 5, .1], ['z3', 'Punkte Straße', -5, 5, .1]],
    zeig: (g, s) => { const p = soft([s.z0, s.z1, s.z2, s.z3], s.T); g.balken(KATZE.map((t, i) => [t, p[i], zahl(p[i] * 100, 1) + ' %'])); },
    ziel: ['Ziel: Alle vier Wörter gleich wahrscheinlich (je 25 %, auf 1 % genau)', s => soft([s.z0, s.z1, s.z2, s.z3], s.T).every(p => Math.abs(p - .25) < .01), 'Geschafft. Gleiche Punktzahlen ergeben gleiche Chancen, egal wie hoch die Punkte sind.']
  },
  f: r`Die rohen Punktzahlen $z_1, \dots, z_n$ heißen **Logits**. Softmax rechnet:

$$p_i = \frac{e^{z_i}}{e^{z_1} + e^{z_2} + \dots + e^{z_n}} = \frac{e^{z_i}}{\sum_j e^{z_j}}$$

Zwei Schritte: Erst wird jede Zahl durch $e^z$ positiv, dann wird durch die Summe geteilt, damit alles zusammen 1 ergibt.

### Temperatur

Vor dem Softmax kann man alle Logits durch eine Zahl $T$ teilen:

$$p_i = \frac{e^{z_i / T}}{\sum_j e^{z_j / T}}$$

- $T$ nahe 0: Das beste Wort bekommt fast 100 %. Die Antwort ist immer gleich.
- $T = 1$: wie gelernt.
- $T$ groß: Alles nähert sich dem Zufall.

Das ist derselbe Regler „Temperatur“, den viele KI-Dienste anbieten.`,
  her: [
    [r`Warum nicht einfach $p_i = \frac{z_i}{\sum z_j}$?`, r`Logits dürfen negativ sein, dann kämen negative „Wahrscheinlichkeiten“ heraus. Und bei $z = (1;\,-1)$ müsste man durch 0 teilen. $e^z$ ist immer positiv und behält die Reihenfolge bei: Größere Punktzahl, größere Chance.`],
    [r`Zähl zu **allen** Logits dieselbe Zahl $c$ dazu. Was passiert?`, r`$$\frac{e^{z_i + c}}{\sum_j e^{z_j + c}} = \frac{e^c\, e^{z_i}}{e^c \sum_j e^{z_j}} = p_i$$

Nichts. Es zählen nur die **Unterschiede** zwischen den Logits.`],
    [r`Wie hängt das Verhältnis zweier Chancen von den Logits ab?`, r`Der Nenner kürzt sich:

$$\frac{p_a}{p_b} = e^{z_a - z_b}$$

Ein Vorsprung von 1 Punkt bedeutet immer: $e \approx 2{,}7$-mal so wahrscheinlich. Mit Temperatur: $e^{(z_a - z_b)/T}$. Man sieht direkt, wie $T$ den Vorsprung staucht oder streckt.`],
    [r`Nur zwei Möglichkeiten mit Logits $z$ und $0$. Was wird aus Softmax?`, r`$$p_1 = \frac{e^z}{e^z + e^0} = \frac{1}{1 + e^{-z}} = \sigma(z)$$

Die S-Kurve aus Einheit 1! Sie ist der Softmax für „ja oder nein“.`]
  ],
  merk: [['Softmax', r`p_i = \frac{e^{z_i}}{\sum_j e^{z_j}}`, 'Aus Logits werden Wahrscheinlichkeiten.'], ['Mit Temperatur', r`p_i = \frac{e^{z_i/T}}{\sum_j e^{z_j/T}}`, 'Kleines T: entschlossen. Großes T: beliebig.']],
  a: [
    { g: R => { const k = [1, 2, 3, 4, 5, 6, 7].sort(() => R() - .5).slice(0, 3), S = k[0] + k[1] + k[2]; return { q: r`Drei Logits sind $\ln ${k[0]}$, $\ln ${k[1]}$ und $\ln ${k[2]}$. Welche Wahrscheinlichkeit bekommt der erste?`, a: k[0] / S, l: r`$e^{\ln ${k[0]}} = ${k[0]}$ und so weiter. Also $\frac{${k[0]}}{${k.join(' + ')}} = \frac{${k[0]}}{${S}} \approx ${zahl(k[0] / S, 3)}$.` }; }, q: '', h: [r`$e^{\ln a} = a$`, 'Danach nur noch durch die Summe teilen.'] },
    { q: r`Wort A hat Logit 7, Wort B hat Logit 5. Wie viel Mal so wahrscheinlich ist A? (Es gibt noch 50 000 andere Wörter.)`, a: Math.E ** 2, tol: .06, h: [r`Die anderen Wörter stehen nur im Nenner, und der kürzt sich.`, r`$e^{7-5}$`], l: r`$e^{2} \approx 7,39$. Die anderen 50 000 Wörter sind für dieses Verhältnis egal.`, r: () => { const p = soft([7, 5, 1, 2, 3]); return p[0] / p[1]; } },
    { q: r`Bei Temperatur 1 ist A genau 4-mal so wahrscheinlich wie B. Wie viel Mal so wahrscheinlich ist A bei Temperatur $0,5$?`, a: 16, h: [r`$e^{(z_a - z_b)/T}$. Was bewirkt $T = 0,5$ im Exponenten?`, r`Der Exponent verdoppelt sich, also wird das Verhältnis quadriert.`], l: r`$\left(e^{z_a - z_b}\right)^{1/0,5} = 4^2 = 16$. Halbe Temperatur quadriert jedes Verhältnis.`, r: () => { const p = soft([Math.log(4), 0], .5); return p[0] / p[1]; } },
    { k: 1, q: r`Zwei Wörter, Logits $z_1 = 3$ und $z_2 = 1$. Mit welcher Temperatur bekommt das erste genau 90 %?`, a: 2 / Math.log(9), tol: .006, h: [r`90 % zu 10 % ist ein Verhältnis von 9.`, r`$e^{(3 - 1)/T} = 9$`, r`Logarithmus auf beiden Seiten: $\frac{2}{T} = \ln 9$.`], l: r`$T = \frac{2}{\ln 9} \approx \frac{2}{2,197} \approx 0,91$`, r: () => { let a = .1, b = 5; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; soft([3, 1], m)[0] > .9 ? a = m : b = m; } return a; } }
  ]
});

einheit({
  t: 'Kreuzentropie', l: 'Wie überrascht war das Modell vom richtigen Wort? Diese eine Zahl steuert das Training jedes Sprachmodells.',
  p: r`Das Modell gab dem **richtigen** Wort die Wahrscheinlichkeit $p$. Die Kurve zeigt, wie stark es dafür bestraft wird.

Schieb $p$ in Richtung 0 und beobachte, was passiert, wenn das Modell sich sicher war und trotzdem falschlag. Vergleiche mit dem quadratischen Fehler (gestrichelt).`,
  fig: {
    h: 360, x: [0, 1], y: [0, 5], rand: [40, 16, 20, 36], s: { p: .5 }, ctl: [['p', 'p für das richtige Wort', .01, 1, .01]],
    zeig: (g, s) => { g.achsen('p', 'Strafe'); g.skala([.25, .5, .75, 1], [1, 2, 3, 4]); g.kurve(p => (1 - p) ** 2, { c: 'mut', w: 2, d: 1 }); g.kurve(p => -Math.log(p), { von: [.005, 1] }); g.linie(s.p, 0, s.p, -Math.log(s.p), { c: 'apr', w: 2, d: 1 }); g.pt(s.p, -Math.log(s.p), { c: 'acc', r: 10, s: 'no' }); },
    aus: s => `−ln(${zahl(s.p)}) = <big>${zahl(-Math.log(s.p), 3)}</big>, quadratischer Fehler ${zahl((1 - s.p) ** 2, 3)}`,
    ziel: ['Ziel: Finde das p, bei dem die Strafe genau 1 ist (auf 0,02 genau).', s => Math.abs(-Math.log(s.p) - 1) < .02, r`Gefunden: $p = \frac1e \approx 0,37$. Denn $-\ln\frac1e = 1$.`]
  },
  f: r`Die **Überraschung** über ein Ereignis mit Wahrscheinlichkeit $p$ ist

$$-\ln p$$

Sicher und richtig ($p = 1$): keine Überraschung, 0. Für unmöglich gehalten und doch passiert ($p \to 0$): unendlich.

Der Verlust eines Sprachmodells ist die **durchschnittliche Überraschung** über die richtigen nächsten Wörter:

$$L = -\frac1n \sum_{t=1}^n \ln p_t(\text{richtiges Wort})$$

Das heißt **Kreuzentropie**. In Büchern steht oft $-\sum_i y_i \ln p_i$ mit $y_i = 1$ für das richtige Wort und 0 für alle anderen. Dann bleibt von der Summe genau ein Summand übrig: derselbe Ausdruck.

### Eine anschauliche Umrechnung

$$\text{Perplexität} = e^{L}$$

Perplexität 10 bedeutet: Das Modell ist im Schnitt so unsicher, als müsste es zwischen 10 gleich wahrscheinlichen Wörtern raten.`,
  her: [
    [r`Was macht ein gutes Sprachmodell mit echten Texten? Formuliere ein Ziel mit der Produktregel.`, r`Es soll echten Texten eine **hohe** Wahrscheinlichkeit geben:

$$P(\text{Text}) = p_1 \cdot p_2 \cdots p_n \quad\text{möglichst groß}$$

Dabei ist $p_t$ die Chance, die das Modell dem richtigen Wort an Stelle $t$ gab. Das heißt **Maximum Likelihood**.`],
    [r`Ein Produkt aus Tausenden kleinen Zahlen ist unhandlich. Was hilft?`, r`Der Logarithmus. Er macht aus Mal ein Plus und behält die Reihenfolge bei (größer bleibt größer):

$$\ln P = \ln p_1 + \ln p_2 + \dots + \ln p_n$$`],
    [r`Beim Training wollen wir etwas **klein** machen. Wie wird daraus ein Verlust?`, r`Minus davor, und durch $n$ teilen, damit lange Texte nicht automatisch schlimmer sind:

$$L = -\frac1n \sum_t \ln p_t$$

Kreuzentropie klein machen und den echten Texten eine hohe Wahrscheinlichkeit geben ist also ein und dasselbe.`],
    [r`Warum ist $e^L$ die Zahl der „gleich wahrscheinlichen Wörter“?`, r`Würde das Modell immer zwischen $k$ Wörtern blind raten, wäre $p_t = \frac1k$ und $L = -\ln\frac1k = \ln k$. Also $e^L = k$.`]
  ],
  merk: [['Kreuzentropie', r`L = -\frac1n \sum_t \ln p_t`, 'Mittlere Überraschung über das richtige Wort.'], ['Perplexität', r`e^{L}`, 'Zwischen wie vielen Wörtern schwankt das Modell?']],
  a: [
    { q: r`Ein untrainiertes Modell kennt 50 000 Wörter und hält alle für gleich wahrscheinlich. Welchen Verlust hat es? ($\ln 5 \approx 1,609$, $\ln 10 \approx 2,303$)`, a: Math.log(5e4), tol: .02, h: [r`$p = \frac{1}{50\,000}$`, r`$L = \ln 50\,000 = \ln 5 + 4 \ln 10$`], l: r`$1,609 + 9,210 = 10,82$. Beim Start eines Trainings sollte der Verlust ziemlich genau diesen Wert haben. Liegt er weit daneben, steckt ein Fehler im Code. Das ist der erste Test, den man macht.`, r: () => -Math.log(1 / 5e4) },
    { g: R => { const p = [[.5, .25], [.5, .125], [.25, .25], [1, .25], [.5, .5]][ganz(R, 0, 4)], L = -(Math.log(p[0]) + Math.log(p[1])) / 2; return { q: r`Ein Modell gibt zwei richtigen Wörtern die Chancen $${zahl(p[0], 3)}$ und $${zahl(p[1], 3)}$. Wie groß ist die Kreuzentropie? ($\ln 2 \approx 0,693$)`, a: L, l: r`$-\frac12(\ln ${zahl(p[0], 3)} + \ln ${zahl(p[1], 3)}) = \frac{${zahl(-Math.log2(p[0]), 0)} + ${zahl(-Math.log2(p[1]), 0)}}{2} \cdot \ln 2 \approx ${zahl(L, 3)}$` }; }, q: '', h: [r`$0,25 = \frac{1}{2^2}$, also $-\ln 0,25 = 2 \ln 2$.`, 'Mittelwert bilden nicht vergessen.'] },
    { q: r`Das Netz im Dokumentenscanner Flauve entscheidet für jeden Bildpunkt: Blattkante, ja oder nein? Kanten sind selten, darum zählt ein Kantenpunkt im Verlust fünffach, nämlich mit Gewicht $1 + 4y$. Wie hoch ist die Strafe für einen echten Kantenpunkt ($y = 1$), dem das Netz $p = 0,5$ gibt?`, a: 5 * Math.log(2), tol: .02, h: [r`Grundstrafe: $-\ln 0,5$.`], l: r`$5 \cdot 0,693 \approx 3,47$. Ohne das Gewicht könnte das Netz einfach überall „keine Kante“ sagen und hätte trotzdem fast immer recht. So lohnt sich das nicht.`, r: () => (1 + 4) * -Math.log(.5) },
    { k: 1, q: r`Modell A gibt jedem richtigen Wort $p = 0,2$. Modell B gibt abwechselnd $0,8$ und $0,05$, also im Schnitt viel mehr. Wie groß ist die Perplexität von A, wie groß die von B? Wer gewinnt?`, a: [5, 5], tol: .02, h: [r`Perplexität von A: $e^{-\ln 0,2} = \frac{1}{0,2}$.`, r`Für B: $L = -\frac12 (\ln 0,8 + \ln 0,05) = -\frac12 \ln(0,8 \cdot 0,05)$`, r`$e^L = \frac{1}{\sqrt{0,04}}$`], l: r`A: 5. B: $\frac{1}{\sqrt{0,8 \cdot 0,05}} = \frac{1}{0,2} = 5$. Gleichstand! Die Kreuzentropie mittelt nicht die Chancen selbst, sondern vergleicht ihr **Produkt**. Ein einziger grober Patzer macht viele gute Treffer zunichte.`, r: () => [Math.exp(-Math.log(.2)), Math.exp(-(Math.log(.8) + Math.log(.05)) / 2)] }
  ]
});

einheit({
  t: 'Knacker: p minus y', l: 'Die schönste Rechnung im ganzen Kurs. Softmax und Kreuzentropie zusammen haben eine verblüffend einfache Ableitung.',
  p: r`Drei Wörter, das richtige ist **Matte**. Links die Wahrscheinlichkeiten, rechts der Gradient: In welche Richtung und wie stark wird jedes Logit gleich geschoben?

Mach einzelne Lernschritte. Erkennst du, wie die rechten Balken aus den linken entstehen, bevor du es herleitest?`,
  fig: {
    h: 190, s: { z: [0, 1.5, .5], n: 0 }, knopf: [['Lernschritt', s => { const p = soft(s.z); s.z = s.z.map((v, i) => v - (p[i] - (i ? 0 : 1))); s.n++; }], ['Neue Startwerte', s => { s.z = s.z.map(() => Math.random() * 5 - 2.5); s.n = 0; }]],
    zeig: (g, s) => { const p = soft(s.z), G = p.map((v, i) => v - (i ? 0 : 1)), m = g.W * .62, B = g.W - m - 10; g.text(0, 20, 'Chance p', { c: 'mut' }); g.text(m, 20, g.W < 500 ? 'Änderung' : 'Änderung des Logits', { c: 'mut' }); g.balken(['Matte', 'Couch', 'Bank'].map((t, i) => [t, p[i], zahl(p[i]), i ? 'apr2' : 'acc']), { y: 34, h: 48, b: m - 40, n: 70, r: 50 }); const mi = m + B * .5; g.linie(mi, 34, mi, 180, { c: 'line' }); G.forEach((v, i) => { const y = 34 + i * 48, w = -v * B * .5; g.kasten(Math.min(mi, mi + w), y + 9, Math.abs(w), 30, { f: w > 0 ? 'acc' : 'apr2' }); g.text(w > 0 ? mi - 8 : mi + 8, y + 29, (w > 0 ? '+' : '') + zahl(-v), { a: w > 0 ? 'end' : 'start' }); }); },
    aus: s => `Logits: ${s.z.map(v => zahl(v, 2)).join('; ')}, Verlust <big>${zahl(-Math.log(soft(s.z)[0]), 3)}</big>`
  },
  f: r`Das Ergebnis vorweg, herleiten wirst du es gleich selbst:

$$\frac{\partial L}{\partial z_i} = p_i - y_i$$

- $p_i$: was das Modell glaubte
- $y_i$: was richtig war (1 für das richtige Wort, 0 für alle anderen)

Der Gradient ist einfach **Vorhersage minus Wahrheit**. Das richtige Wort wird hochgeschoben, um genau das, was ihm bis 100 % fehlt. Jedes falsche wird heruntergedrückt, um genau so viel, wie es zu Unrecht bekam.

Jedes große Sprachmodell beginnt den Rückweg an seinem Ausgang mit genau dieser Subtraktion.`,
  her: [
    [r`Das richtige Wort hat die Nummer $k$. Setz den Softmax in $L = -\ln p_k$ ein und benutze die Logarithmusregeln.`, r`$$L = -\ln \frac{e^{z_k}}{\sum_j e^{z_j}} = -\ln e^{z_k} + \ln \sum_j e^{z_j} = -z_k + \ln \sum_j e^{z_j}$$

Der Bruch ist weg. Allein das macht die Ableitung leicht.`],
    [r`Leite den hinteren Teil $\ln \sum_j e^{z_j}$ nach irgendeinem $z_i$ ab.`, r`Kettenregel: außen $\ln$, also 1 durch das Innere. Innen bleibt von der Summe nur der Summand mit $z_i$ übrig:

$$\frac{1}{\sum_j e^{z_j}} \cdot e^{z_i} = p_i$$

Der Softmax taucht von selbst wieder auf.`],
    [r`Und der vordere Teil $-z_k$?`, r`Nach $z_k$ abgeleitet ergibt er $-1$, nach allen anderen 0. Das ist genau $-y_i$.

Zusammen:

$$\frac{\partial L}{\partial z_i} = p_i - y_i \qquad\blacksquare$$`],
    [r`In Einheit 4d hatten wir ein Problem: Ein Neuron, das sich ganz sicher irrt, lernte kaum, weil der Faktor $p(1-p)$ fast null war. Was ist jetzt damit?`, r`Er ist verschwunden. Bei $p = 0{,}999$ und $y = 0$ ist der Gradient $0{,}999$, also fast maximal. Wer sich sicher irrt, lernt am meisten. 

Das liegt daran, dass $\ln$ und $e$ sich gegenseitig aufheben. Softmax und Kreuzentropie sind füreinander gemacht.`]
  ],
  merk: [['Softmax trifft Kreuzentropie', r`\frac{\partial L}{\partial z_i} = p_i - y_i`, 'Vorhersage minus Wahrheit.']],
  a: [
    { g: R => { const P = [[.7, .2, .1], [.1, .6, .3], [.25, .25, .5], [.05, .15, .8]][ganz(R, 0, 3)], k = ganz(R, 0, 2), G = P.map((v, i) => +(v - (i === k ? 1 : 0)).toFixed(3)); return { q: r`Das Modell sagt $\vec p = (${P.map(x => zahl(x)).join(';\\ ')})$. Richtig wäre Wort Nummer ${k + 1}. Wie lautet der Gradient für die drei Logits?`, a: G, l: r`$\vec p - \vec y = (${G.map(x => zahl(x)).join(';\\ ')})$` }; }, q: '', h: [r`$\vec y$ hat an der richtigen Stelle eine 1, sonst Nullen.`] },
    { q: r`Egal wie die Logits stehen: Was ergibt die **Summe** aller Einträge von $\vec p - \vec y$?`, a: 0, tol: .001, h: ['Wie groß ist die Summe aller Wahrscheinlichkeiten? Und die Summe von y?'], l: r`$1 - 1 = 0$. Was das richtige Wort an Schub bekommt, wird den anderen genau weggenommen. Das passt dazu, dass ein gemeinsames Verschieben aller Logits nichts ändert.`, r: () => soft([1, 3, -2]).reduce((a, b) => a + b) - 1 },
    { q: co(r`Schreib Softmax und den Gradienten als Code. ~Math.exp(x)~ ist $e^x$. ~z.map(f)~ wendet eine Funktion auf jeden Eintrag an und liefert eine neue Liste.`), code: { start: `function softmax(z) {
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
    { k: 1, q: r`Leite selbst her: Bei der Ja-Nein-Entscheidung ist $p = \sigma(z)$ und $L = -y \ln p - (1-y)\ln(1-p)$. Zeige, dass auch hier $\frac{\partial L}{\partial z} = p - y$ gilt. (Du brauchst $\sigma' = p(1-p)$.)`, frei: 1, h: [r`Erst $L$ nach $p$ ableiten: $-\frac{y}{p} + \frac{1-y}{1-p}$. Achtung auf das Vorzeichen der inneren Ableitung von $1-p$.`, r`Dann mal $\frac{\partial p}{\partial z} = p(1-p)$ und die Klammern auflösen.`], l: r`$$\frac{\partial L}{\partial z} = \left(-\frac{y}{p} + \frac{1-y}{1-p}\right) \cdot p(1-p)$$

$$= -y(1-p) + (1-y)\,p = -y + yp + p - yp = p - y \qquad\blacksquare$$

Der störende Faktor $p(1-p)$ kürzt sich genau weg.` }
  ]
});
