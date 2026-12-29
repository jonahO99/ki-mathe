kapitel(7, 'Wie Modelle groß werden');

const zehn = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${zahl(m, 1)} · 10<sup>${e}</sup>`; };
const chin = (N, D) => 1.8172 + 482.01 / N ** .3478 + 2085.43 / D ** .3658;
einheit({
  t: 'Skalierungsgesetze', l: 'Wie gut wird ein Modell, wenn man es zehnmal so groß macht? Erstaunlich: Das lässt sich vorher ausrechnen.',
  p: r`Du bekommst ein festes Budget an Rechenleistung. Du kannst es für ein **größeres Modell** ausgeben oder für **mehr Text**, aber nicht für beides.

Stell das Budget ein und suche mit dem zweiten Regler die Aufteilung mit dem kleinsten Verlust. Bei wie vielen Tokens pro Parameter liegt sie ungefähr?`,
  fig: {
    h: 360, x: [-1, 3], y: [0, 1], rand: [54, 14, 20, 40], s: { c: 23.5, r: 0 }, ctl: [['c', 'Budget: Rechenschritte, 10 hoch', 21, 26, .1], ['r', 'Tokens pro Parameter, 10 hoch', -1, 3, .05]],
    zeig: (g, s) => { g.linie(-1, 0, 3, 0, { c: 'mut', w: 1 }); g.linie(-1, 0, -1, 1, { c: 'mut', w: 1 }); for (const [x, t] of [[-1, '0,1'], [0, '1'], [1, '10'], [2, '100'], [3, '1000']]) g.text(x, 0, t, { dy: 22, a: 'middle', c: 'mut', fs: 14 }); const f = r => { const N = Math.sqrt(10 ** s.c / 6 / 10 ** r); return chin(N, N * 10 ** r); }; let lo = 99, hi = 0; for (let r = -1; r <= 3; r += .05) { lo = Math.min(lo, f(r)); hi = Math.max(hi, f(r)); } const y = v => .12 + .8 * (v - lo) / (hi - lo); for (const v of [lo, (lo + hi) / 2, hi]) { g.text(-1, y(v), zahl(v, 2), { dx: -8, dy: 5, a: 'end', c: 'mut', fs: 14 }); g.linie(-1, y(v), 3, y(v), { c: 'line', w: 1 }); } g.text(-1, 1, 'Verlust', { dx: 8, dy: 4, c: 'mut', fs: 14 }); g.kurve(r => y(f(r))); g.pt(s.r, y(f(s.r)), { c: 'acc', r: 10, s: 'no' }); },
    aus: s => { const N = Math.sqrt(10 ** s.c / 6 / 10 ** s.r), D = N * 10 ** s.r; return `${zahl(N / 1e9, N < 1e10 ? 1 : 0)} Milliarden Parameter, ${zahl(D / 1e9, 0)} Milliarden Tokens, Verlust <big>${zahl(chin(N, D), 3)}</big>`; },
    ziel: ['Ziel: für Budget 23,5 die beste Aufteilung finden (Verlust höchstens 2,007)', s => { const N = Math.sqrt(10 ** s.c / 6 / 10 ** s.r); return Math.abs(s.c - 23.5) < .01 && chin(N, N * 10 ** s.r) <= MINCHIN; }, 'Gefunden. Rund um das Minimum ist die Kurve flach, es kommt also nur auf die Größenordnung an: grob 10 bis 50 Tokens pro Parameter.']
  },
  f: r`2020 fanden Forscher bei OpenAI: Der Verlust fällt mit der Modellgröße $N$ nach einem **Potenzgesetz**.

$$L(N) \approx \left(\frac{N_c}{N}\right)^{0{,}076}$$

In einem Bild mit logarithmischen Achsen ist das eine Gerade, über viele Größenordnungen hinweg.

### Was kostet ein Training?

$$C \approx 6\,N\,D$$

$N$ Parameter, $D$ Trainings-Tokens, $C$ einzelne Rechenschritte (Plus oder Mal, englisch *FLOP*).

### Chinchilla (2022)

DeepMind trainierte über 400 Modelle und fragte: Wie teilt man ein festes $C$ am besten auf? Die Antwort: Modell und Daten sollen **im gleichen Maß** wachsen. Als Faustregel blieb

$$D \approx 20\,N$$

Ihr Modell Chinchilla mit 70 Milliarden Parametern schlug damit das viermal so große Gopher mit 280 Milliarden, bei gleichem Rechenaufwand. Die Kurve oben benutzt eine Formel, die Forscher von Epoch AI 2024 aus den Chinchilla-Daten neu berechnet haben:

$$L(N, D) = 1{,}82 + \frac{482}{N^{0{,}348}} + \frac{2085}{D^{0{,}366}}$$

Interessant daran: Die Formel im ursprünglichen Aufsatz hätte etwa 70 statt 20 Tokens pro Parameter empfohlen, sie passte nicht zur eigenen Faustregel. Auch berühmte Arbeiten muss man nachrechnen. Die 1,82 ist die geschätzte Untergrenze, also etwa die Entropie der Sprache aus Einheit 30.`,
  her: [
    [r`Woher kommt die 6 in $C = 6ND$? Denk an ein einziges Gewicht und ein einziges Token.`, r`Vorwärts wird jedes Gewicht einmal multipliziert und das Ergebnis einmal addiert: 2 Schritte. Der Rückweg braucht zwei solche Matrixmultiplikationen, nämlich $\bar A = \bar C B^T$ und $\bar B = A^T \bar C$ (Einheit 29): 4 Schritte. Zusammen 6 pro Gewicht und Token.`],
    [r`Wie viel bringt zehnmal größer? Nimm $L \propto N^{-0{,}076}$. (Das Zeichen $\propto$ heißt „proportional zu“.)`, r`$$\frac{L(10N)}{L(N)} = 10^{-0{,}076} \approx 0{,}84$$

Zehnfache Größe senkt den Verlust um 16 %. Das klingt nach wenig. Aber es geht verlässlich immer weiter, und schon kleine Fortschritte im Verlust können bedeuten, dass eine Fähigkeit plötzlich funktioniert.`],
    [r`Finde das beste $N$ für festes $C$. Setz $D = \frac{C}{6N}$ ein und leite $\frac{a}{N^{\alpha}} + \frac{b}{D^{\beta}}$ nach $N$ ab. Was gilt am Minimum?`, r`Mit $D = \frac{C}{6N}$ ist $D^{-\beta} = \left(\frac{6N}{C}\right)^{\beta}$. Ableitung gleich null:

$$-\alpha \frac{a}{N^{\alpha + 1}} + \beta \frac{b}{D^{\beta}} \cdot \frac1N = 0 \quad\Rightarrow\quad \alpha \cdot \frac{a}{N^\alpha} = \beta \cdot \frac{b}{D^\beta}$$

Am Optimum tragen „zu kleines Modell“ und „zu wenig Text“ fast gleich viel zum Verlust bei. Man soll nie nur eine Seite aufrüsten.`]
  ],
  merk: [['Trainingskosten', r`C \approx 6\,N\,D`, 'Parameter mal Tokens mal 6.'], ['Chinchilla-Regel', r`D \approx 20\,N`, 'Etwa 20 Tokens pro Parameter.'], ['Skalierungsgesetz', r`L(N) \approx (N_c / N)^{0{,}076}`, 'Gerade im doppelt logarithmischen Bild.']],
  a: [
    { q: r`Chinchilla: $N = 70$ Milliarden, $D = 1,4$ Billionen Tokens. Wie viele Rechenschritte sind das? Gib die Zahl vor der Zehnerpotenz an: $C = \dots \cdot 10^{23}$`, a: 5.88, tol: .03, h: [r`$6 \cdot 7 \cdot 10^{10} \cdot 1,4 \cdot 10^{12}$`], l: r`$6 \cdot 7 \cdot 1,4 = 58,8$ und $10^{10 + 12} = 10^{22}$. Also $5,88 \cdot 10^{23}$.`, r: () => 6 * 7e10 * 1.4e12 / 1e23 },
    { q: r`GPT-3 hatte 175 Milliarden Parameter und wurde mit etwa 300 Milliarden Tokens trainiert. Was hätte die Chinchilla-Regel empfohlen, in **Billionen** Tokens?`, a: 3.5, h: [r`$20 \cdot 175 \cdot 10^9$`], l: r`$3,5$ Billionen, also mehr als das Zehnfache. GPT-3 war für seine Daten viel zu groß. 2020 wusste das noch niemand.`, r: () => 20 * 175e9 / 1e12 },
    { g: R => { const e = ganz(R, 20, 26), N = Math.sqrt(10 ** e / 120); const n = N / 1e9; return { q: r`Du hast $C = 10^{${e}}$ Rechenschritte und hältst dich an $D = 20N$. Wie viele **Milliarden** Parameter soll dein Modell haben?`, a: n, tol: n * .015, l: r`$C = 6N \cdot 20N = 120N^2$, also $N = \sqrt{\frac{10^{${e}}}{120}} \approx ${zahl(n, n < 10 ? 2 : 0)}$ Milliarden. Hundertfaches Budget ergibt nur ein zehnmal so großes Modell.` }; }, q: '', h: [r`$D = 20N$ in $C = 6ND$ einsetzen.`, r`$N = \sqrt{\frac{C}{120}}$`] },
    { k: 1, q: r`Nach $L \propto N^{-0,076}$: Um welchen Faktor muss ein Modell wachsen, damit sich der Verlust **halbiert**? Gib den Zehner-Exponenten an, also $x$ in „Faktor $10^x$“. ($\log_{10} 2 \approx 0,301$)`, a: 3.96, tol: .03, h: [r`$f^{-0,076} = \frac12$`, r`Logarithmus zur Basis 10: $0,076 \cdot \log_{10} f = \log_{10} 2$`], l: r`$\log_{10} f = \frac{0,301}{0,076} \approx 3,96$. Fast das **Zehntausendfache**. Deshalb werden Rechenzentren so groß, und deshalb sucht man nach klügeren Wegen als bloßer Größe.`, r: () => Math.log10(2) / .076 }
  ],
  q: ['[Kaplan u. a., Scaling Laws for Neural Language Models (2020)](https://arxiv.org/abs/2001.08361)', '[Hoffmann u. a., Training Compute-Optimal Large Language Models (Chinchilla, 2022)](https://arxiv.org/abs/2203.15556)', '[Besiroglu u. a., Chinchilla Scaling: A replication attempt (2024)](https://arxiv.org/abs/2404.10102)']
});
/* kleinster Verlust bei Budget 23,5 plus etwas Spielraum */
const MINCHIN = (() => { let m = 9; for (let r = -1; r <= 3; r += .01) { const N = Math.sqrt(10 ** 23.5 / 6 / 10 ** r); m = Math.min(m, chin(N, N * 10 ** r)); } return m + .003; })();
EINHEITEN[EINHEITEN.length - 1].fig.ziel[0] = `Ziel: für Budget 23,5 die beste Aufteilung finden (Verlust höchstens ${zahl(MINCHIN, 3)})`;

einheit({
  t: 'Was kostet eine Antwort?', kurz: 'Rechenkosten', l: 'Eine Milliarde Tokens klingt nach viel. Du rechnest aus, was dabei wirklich passiert.',
  p: r`Ein großes Programmierprojekt mit KI-Agenten kann in wenigen Tagen **eine Milliarde Tokens** verbrauchen. Die Regler schätzen, was das für ein erfundenes Modell bedeutet.

Beobachte vor allem den letzten Regler: Der weitaus größte Teil solcher Tokens wird nicht geschrieben, sondern immer wieder **gelesen**.`,
  fig: {
    h: 190, s: { n: 100, t: 1000, c: 90 }, ctl: [['n', 'Aktive Parameter in Milliarden', 5, 500, 5], ['t', 'Tokens in Millionen', 10, 3000, 10], ['c', 'davon aus dem Zwischenspeicher, in %', 0, 98, 1]],
    zeig: (g, s) => { const F = 2 * s.n * 1e9, a = F * s.t * 1e6, b = a * (1 - s.c / 100), h = v => v / 5e14 / 3600; const m = 300; g.balken([['alles neu gerechnet', Math.min(1, h(a) / m), zahl(h(a), h(a) < 10 ? 1 : 0) + ' h', 'apr2'], ['mit Speicher', Math.min(1, h(b) / m), zahl(h(b), h(b) < 10 ? 1 : 0) + ' h', 'acc']], { y: 30, h: 56, n: 150, r: 80 }); g.text(0, 20, 'Stunden für einen einzelnen Rechenchip', { c: 'mut' }); },
    aus: s => { const F = 2 * s.n * 1e9 * s.t * 1e6 * (1 - s.c / 100); return `${zehn(F)} Rechenschritte, etwa <big>${zahl(F / 5e14 / 3600, 1)}</big> Kilowattstunden`; }
  },
  f: r`Für jedes Token, das durchs Modell läuft, wird jedes aktive Gewicht einmal multipliziert und addiert:

$$\text{Rechenschritte pro Token} \approx 2\,N_{\text{aktiv}}$$

Dazu kommt Attention, die mit der Textlänge wächst (Einheit 35).

Die Schätzung oben nimmt an: Ein Chip schafft in der Praxis $5 \cdot 10^{14}$ Rechenschritte pro Sekunde und braucht samt Kühlung rund 1000 Watt. Das sind **runde Annahmen zum Üben**, keine Angaben eines Anbieters.

### Lesen und Schreiben

- **Eingabe-Tokens** (lesen) können alle gleichzeitig durch das Modell laufen, denn der Text steht ja schon da.
- **Ausgabe-Tokens** (schreiben) entstehen nacheinander. Jedes braucht einen eigenen Durchgang.
- **Zwischengespeicherte Tokens** wurden schon einmal gelesen. Ihre Ergebnisse liegen bereit.

Darum verlangen Anbieter für diese drei Arten meist verschiedene Preise.`,
  her: [
    [r`Ein Agent arbeitet in Schritten. Bei jedem Schritt liest er den ganzen bisherigen Verlauf noch einmal und fügt $m$ Tokens hinzu. Wie viele Tokens hat er nach $k$ Schritten insgesamt gelesen?`, r`Beim ersten Schritt $m$, beim zweiten $2m$, …:

$$m + 2m + \dots + km = m \cdot \frac{k(k+1)}{2}$$

Das wächst **quadratisch**. 200 Schritte mit je 500 Tokens ergeben nur 100 000 Tokens Verlauf, aber $500 \cdot \frac{200 \cdot 201}{2} \approx 10$ Millionen gelesene Tokens.`],
    [r`Wie wird daraus eine Milliarde?`, r`Mit hundert solchen Arbeitsgängen, nacheinander oder verteilt auf mehrere Agenten. So kommen Milliarden zusammen, ohne dass jemand Milliarden Wörter geschrieben hätte.`],
    [r`Mit Zwischenspeicher muss pro Schritt nur das **Neue** gerechnet werden. Wie groß ist die Ersparnis?`, r`Gerechnet werden nur noch $k \cdot m$ Tokens statt $m \frac{k(k+1)}{2}$. Das Verhältnis ist $\frac{k+1}{2}$, bei 200 Schritten also rund **100-fach** weniger. (Ganz umsonst ist das Lesen aus dem Speicher nicht, Attention muss trotzdem alles anschauen.)`]
  ],
  merk: [['Antwortkosten', r`\approx 2\,N_{\text{aktiv}} \text{ Rechenschritte pro Token}`, 'Ein Drittel der Trainingskosten pro Token.'], ['Agent ohne Speicher', r`m \cdot \frac{k(k+1)}{2}`, 'Gelesene Tokens nach k Schritten.']],
  a: [
    { g: R => { const k = [10, 20, 50, 100][ganz(R, 0, 3)], m = [200, 500, 1000, 2000][ganz(R, 0, 3)], t = m * k * (k + 1) / 2; return { q: r`Ein Agent macht ${k} Schritte und fügt jedes Mal ${m} Tokens hinzu. Wie viele Tokens liest er insgesamt, wenn er jedes Mal alles neu liest?`, a: t, tol: 1, l: r`$${m} \cdot \frac{${k} \cdot ${k + 1}}{2} = ${zahl(t, 0)}$` }; }, q: '', h: [r`$1 + 2 + \dots + k = \frac{k(k+1)}{2}$`] },
    { q: r`Ein Modell hat 100 Milliarden aktive Parameter und schreibt 500 Tokens. Der Chip schafft $5 \cdot 10^{14}$ Rechenschritte pro Sekunde. Wie viele Sekunden reine Rechenzeit sind das?`, a: .2, tol: .002, h: [r`Pro Token $2 \cdot 10^{11}$ Schritte.`], l: r`$\frac{500 \cdot 2 \cdot 10^{11}}{5 \cdot 10^{14}} = \frac{10^{14}}{5 \cdot 10^{14}} = 0,2$ Sekunden. In Wirklichkeit dauert es viel länger, weil die Chips die meiste Zeit darauf warten, dass die Gewichte aus dem Speicher kommen. Deshalb bearbeiten sie viele Anfragen gleichzeitig.`, r: () => 500 * 2 * 1e11 / 5e14 },
    { q: r`Training braucht 6 Rechenschritte pro Parameter und Token, eine Antwort 2. Ein Modell mit $D = 15$ Billionen Trainings-Tokens beantwortet pro Tag 1 Billion Tokens. Nach wie vielen Tagen hat das Antworten mehr gekostet als das Training?`, a: 45, h: [r`$6 \cdot 15 = 2 \cdot 1 \cdot t$`], l: r`$t = \frac{90}{2} = 45$ Tage. Bei beliebten Modellen überholt der Betrieb das Training schnell.`, r: () => 6 * 15 / 2 },
    { k: 1, q: r`Ein Agent soll 100 Schritte zu je 1000 Tokens machen. Statt eines langen Laufs teilst du die Arbeit auf 5 frische Läufe zu je 20 Schritten auf. Auf wie viel Prozent sinken die gelesenen Tokens (ohne Speicher)?`, a: 20.79, tol: .15, h: [r`Ein Lauf: $1000 \cdot \frac{100 \cdot 101}{2}$. Fünf Läufe: $5 \cdot 1000 \cdot \frac{20 \cdot 21}{2}$.`], l: r`$\frac{5 \cdot 210}{5050} = \frac{1050}{5050} \approx 20,8\,\%$. Aufteilen spart fast vier Fünftel. Dafür fehlt jedem Lauf der Überblick, und er muss manches neu herausfinden.`, r: () => { let a = 0, b = 0; for (let i = 1; i <= 100; i++) a += i; for (let i = 1; i <= 20; i++) b += 5 * i; return 100 * b / a; } }
  ]
});

const plan = (t, w) => t < w ? t / w : .5 * (1 + Math.cos(Math.PI * (t - w) / (1 - w)));
einheit({
  t: 'Vortraining', l: 'Monatelang nur das nächste Wort vorhersagen. Und dabei nebenbei die Welt lernen.',
  p: r`Beim großen Training ist die Lernrate nicht konstant. Sie folgt einem Plan: erst **aufwärmen**, dann langsam ausklingen.

Stell die Lernrate und die Länge des Aufwärmens ein. Der Ball rollt eine Rinne hinunter. Finde einen Plan, bei dem er weder herausfliegt noch zu früh stehen bleibt.`,
  fig: {
    h: 400, x: [0, 1], y: [0, 1], rand: [10, 10, 10, 10], s: { e: 1.6, w: .02 }, ctl: [['e', 'Höchste Lernrate', .1, 3, .05], ['w', 'Anteil Aufwärmen', 0, .4, .02]],
    zeig: (g, s) => { const W = g.W, H = g.H; const K = lauf34(s.e, s.w); g.text(0, 1, 'Lernrate', { dx: 6, dy: 10, c: 'mut', fs: 13 }); g.weg(Array.from({ length: 101 }, (_, i) => [i / 100, .6 + .33 * plan(i / 100, s.w) * s.e / 3]), { c: 'apr' }); g.linie(0, .6, 1, .6, { c: 'line', w: 1 }); g.text(0, .53, 'Verlust', { dx: 6, c: 'mut', fs: 13 }); g.weg(K.map((v, i) => [i / (K.length - 1), .04 + .42 * Math.min(1.12, v / K[0])]), { c: 'acc', w: 3 }); g.linie(0, .04, 1, .04, { c: 'line', w: 1 }); },
    aus: s => { const K = lauf34(s.e, s.w), v = K[K.length - 1]; return v > 8 ? 'Hinausgeflogen: Das Training ist explodiert.' : `Verlust am Ende: <big>${zahl(v, 3)}</big> (Start ${zahl(K[0], 1)})`; },
    ziel: ['Ziel: Endverlust unter 0,036', s => { const K = lauf34(s.e, s.w); return K[K.length - 1] < .036; }, 'Geschafft. Das Aufwärmen verhindert, dass die ersten, noch wilden Schritte alles zerstören.']
  },
  f: r`**Vortraining** (Pretraining) heißt: Ein Modell mit zufälligen Gewichten sagt für gewaltige Textmengen immer nur das nächste Token voraus, genau wie dein Modell in Einheit 30. Was sich ändert, ist die Größenordnung. Ein gut dokumentiertes Beispiel ist DeepSeek-V3 (Ende 2024):

| | |
|---|---|
| Parameter | 671 Milliarden, davon 37 pro Token aktiv |
| Trainingstext | 14,8 Billionen Tokens |
| Rechenzeit | 2,788 Millionen GPU-Stunden |
| Kosten nach eigener Schätzung | 5,6 Millionen Dollar bei 2 Dollar pro GPU-Stunde |

Der Betrag umfasst nur den letzten Trainingslauf, nicht die Forschung und die Fehlversuche davor. Das schreiben die Autoren ausdrücklich dazu.

### Der Plan für die Lernrate

$$\eta(t) = \eta_{\max} \cdot \begin{cases} \frac{t}{w} & t < w \quad\text{(aufwärmen)} \\ \frac12\left(1 + \cos\left(\pi \frac{t - w}{1 - w}\right)\right) & \text{danach (ausklingen)} \end{cases}$$

$t$ läuft von 0 bis 1. Auch das kleine Netz im Dokumentenscanner Flauve benutzt eine solche Kosinus-Lernrate.

### Woraus besteht der Trainingstext?

Webseiten, Bücher, Code, wissenschaftliche Texte. Vorher wird aufwendig aussortiert: Doppeltes, Werbemüll, Kaputtes. Die Auswahl der Daten gilt als eines der bestgehüteten Geheimnisse der Branche.`,
  her: [
    [r`Warum lernt ein Modell **Fakten**, wenn es nur Wörter vorhersagt?`, r`„Die Hauptstadt von Portugal ist …“ Um hier eine kleine Kreuzentropie zu erreichen, muss das Modell „Lissabon“ wissen. Das Gleiche gilt für Rechenaufgaben, Schachzüge und den Schluss eines Krimis. Wissen, das bei der Vorhersage hilft, wird vom Gradienten belohnt.`],
    [r`Warum schadet eine große Lernrate gerade **am Anfang**? Denk an Adam (Einheit 14b).`, r`Adam teilt durch die Wurzel des laufenden Mittels der quadrierten Gradienten. In den ersten Schritten beruht dieses Mittel auf ganz wenigen Stapeln und ist unzuverlässig. Dazu sind die Gradienten eines zufälligen Netzes groß und ändern sich schnell. Kleine Schritte überbrücken diese Phase.`],
    [r`Und warum am Ende so klein?`, r`Jeder Stapel zeigt in eine etwas andere Richtung (Einheit 28). Mit fester Schrittweite zittert man um das Minimum herum, und zwar umso weiter, je größer $\eta$ ist. Werden die Schritte kleiner, beruhigt sich das Zittern und man sinkt auf den Grund.`]
  ],
  merk: [['Lernratenplan', r`\eta_{\max} \cdot \tfrac12\left(1 + \cos \pi t\right)`, 'Erst aufwärmen, dann als halbe Kosinuswelle ausklingen.']],
  a: [
    { q: r`DeepSeek-V3: 2,788 Millionen GPU-Stunden auf 2048 GPUs. Wie viele Tage dauert das?`, a: 56.7, tol: .5, h: [r`Stunden pro GPU: $\frac{2\,788\,000}{2048}$`, 'Durch 24 teilen.'], l: r`$\frac{2\,788\,000}{2048} \approx 1361$ Stunden, das sind knapp 57 Tage.`, r: () => 2788000 / 2048 / 24 },
    { q: r`Prüfe die Angaben mit $C = 6ND$. Bei gemischten Experten zählen die **aktiven** Parameter: $N = 37$ Milliarden, $D = 14,8$ Billionen. $C = \dots \cdot 10^{24}$`, a: 3.29, tol: .02, h: [r`$6 \cdot 3,7 \cdot 10^{10} \cdot 1,48 \cdot 10^{13}$`], l: r`$\approx 3,3 \cdot 10^{24}$. Geteilt durch die GPU-Sekunden ($2,788 \cdot 10^6 \cdot 3600 \approx 10^{10}$) sind das rund $3,3 \cdot 10^{14}$ Schritte pro Sekunde und GPU. Das ist plausibel, die Angaben passen also zusammen.`, r: () => 6 * 37e9 * 14.8e12 / 1e24 },
    { q: r`Aufwärmen bis $w = 0,1$, höchste Lernrate 1. Wie groß ist die Lernrate bei $t = 0,55$?`, a: .5, tol: .002, h: [r`$\frac{0,55 - 0,1}{0,9} = 0,5$`, r`$\cos\frac{\pi}{2} = 0$`], l: r`$\frac12(1 + 0) = 0,5$. Genau auf halber Strecke ist die Lernrate halb so groß.`, r: () => plan(.55, .1) },
    { k: 1, q: co(r`Schreib den Lernratenplan als Funktion. ~Math.cos~ und ~Math.PI~ sind da.`), code: { start: `function lernrate(t, w, max) {

}`, loesung: `function lernrate(t, w, max) {
  if (t < w) return max * t / w;
  return max * 0.5 * (1 + Math.cos(Math.PI * (t - w) / (1 - w)));
}`, tests: [['lernrate(0.05, 0.1, 2)', 1], ['lernrate(0.1, 0.1, 2)', 2], ['lernrate(0.55, 0.1, 2)', 1], ['lernrate(1, 0.1, 2)', 0]] }, h: ['`if (t < w) return …;` für das Aufwärmen.', 'Danach die Kosinusformel abschreiben, Klammer für Klammer.'], l: 'Dieser Plan gehört zu den am häufigsten benutzten überhaupt.' }
  ],
  q: ['[DeepSeek-AI, DeepSeek-V3 Technical Report (2024)](https://arxiv.org/abs/2412.19437)']
});
/* Rinne mit steiler Wand: Am Anfang ist sie steil, unterwegs wird sie flacher. Wer zu weit springt, ist draußen. */
function lauf34(e, w) { const n = 60, K = []; let x = 4, y = 1, raus = false; for (let i = 0; i <= n; i++) { const k = 1 + 2.6 * Math.exp(-i / 6); K.push(raus ? 9 : .5 * (.03 * x * x + k * y * y) + .02); const h = e * plan((i + .5) / (n + 1), w); x -= h * .03 * x; y -= h * k * y; if (Math.abs(y) > 2.5) raus = true; } return K; }

einheit({
  t: 'Der KV-Cache', l: 'Der Trick, ohne den jeder Chat unbezahlbar wäre: nichts zweimal ausrechnen.',
  p: r`Das Modell schreibt ein Token nach dem anderen. Jedes Kästchen ist ein Blick eines Tokens (Zeile) auf ein früheres (Spalte).

Lass schreiben. **Beere** ist neue Arbeit, blass ist schon Erledigtes. Schalte den Speicher aus und vergleiche die Summen.`,
  fig: {
    h: 330, s: { n: 4, c: 1 }, ctl: [['n', 'Geschriebene Tokens', 1, 16, 1]], knopf: [['Speicher an oder aus', s => { s.c = 1 - s.c; }]],
    zeig: (g, s) => { const b = 20; for (let i = 0; i < s.n; i++) for (let j = 0; j <= i; j++) g.kasten(j * b, i * b, b - 2, b - 2, { f: !s.c || i === s.n - 1 ? 'acc' : 'apr2', o: !s.c || i === s.n - 1 ? 1 : .35 }); const x = 16 * b + 24; if (g.W - x > 150) { g.text(x, 30, 'Arbeit für dieses Token', { c: 'mut' }); g.text(x, 58, zahl(s.c ? s.n : s.n * (s.n + 1) / 2, 0) + ' Blicke', { fs: 22, se: 1, c: 'acc' }); g.text(x, 104, 'Summe bisher', { c: 'mut' }); let S = 0; for (let i = 1; i <= s.n; i++) S += s.c ? i : i * (i + 1) / 2; g.text(x, 132, zahl(S, 0) + ' Blicke', { fs: 22, se: 1 }); } },
    aus: s => { let S = 0; for (let i = 1; i <= s.n; i++) S += s.c ? i : i * (i + 1) / 2; return (s.c ? 'Speicher an: Nur die letzte Zeile ist neu.' : 'Speicher aus: Bei jedem Token wird alles neu berechnet.') + ` Summe aller Blicke: <big>${S}</big>`; }
  },
  f: r`Dank der Kausalmaske (Einheit 24) hängen die Keys und Values früherer Tokens nie von späteren ab. Also bewahrt man sie auf. Für ein neues Token braucht man dann nur:

1. **ein** neues $\vec q$, $\vec k$, $\vec v$ berechnen,
2. $\vec k$ und $\vec v$ an den Speicher anhängen,
3. $\vec q$ mit allen gespeicherten Keys vergleichen.

### Wie viel Speicher ist das?

$$\text{Zahlen pro Token} = 2 \cdot n_{\text{Blöcke}} \cdot n_{\text{KV-Köpfe}} \cdot d_k$$

Die 2 steht für Key und Value. Bei Mixtral 8x7B sind es 32 Blöcke, 8 KV-Köpfe und $d_k = 128$, also $2 \cdot 32 \cdot 8 \cdot 128 = 65\,536$ Zahlen. Bei 2 Byte pro Zahl sind das 131 Kilobyte **für jedes einzelne Token** im Chat.

Darum teilen sich heute oft mehrere Query-Köpfe einen KV-Kopf (*grouped-query attention*). Bei Mixtral kommen 32 Query-Köpfe mit 8 KV-Köpfen aus.`,
  her: [
    [r`Wie viele Blicke braucht ein Text aus $n$ Tokens **mit** Speicher?`, r`Token $i$ schaut auf $i$ Tokens:

$$\sum_{i=1}^n i = \frac{n(n+1)}{2}$$`],
    [r`Und **ohne**? Benutze $\sum i^2 = \frac{n(n+1)(2n+1)}{6}$.`, r`Für jedes neue Token muss die ganze Tafel bis dahin neu gerechnet werden, das sind $\frac{i(i+1)}{2}$ Blicke:

$$\sum_{i=1}^n \frac{i(i+1)}{2} = \frac{n(n+1)(n+2)}{6}$$

Das wächst mit $n^3$ statt mit $n^2$. Der Quotient ist $\frac{n+2}{3}$. Bei 3000 Tokens spart der Speicher also den Faktor 1000.`],
    [r`Warum kann man den Anfang eines Gesprächs sogar zwischen **verschiedenen** Anfragen wiederverwenden?`, r`Beginnen zwei Anfragen mit exakt denselben Tokens, sind auch deren Keys und Values exakt gleich. Das nutzen Anbieter als *Prompt Caching*. Ändert man vorn aber nur ein einziges Token, ist ab dort alles anders und der Speicher wertlos. Deshalb gehören feste Anweisungen an den Anfang und Wechselndes ans Ende.`]
  ],
  merk: [['Größe des KV-Cache', r`2 \cdot n_{\text{Blöcke}} \cdot n_{\text{KV}} \cdot d_k`, 'Zahlen pro Token. Mal Bytes, mal Textlänge.']],
  a: [
    { q: r`Mixtral braucht 131 072 Byte pro Token. Wie viele Gigabyte ($10^9$ Byte) belegt ein voller Kontext von 32 768 Tokens?`, a: 4.295, tol: .02, h: ['Einfach malnehmen.'], l: r`$131\,072 \cdot 32\,768 \approx 4,29 \cdot 10^9$, also 4,3 GB für ein einziges Gespräch. Der Speicher und nicht die Rechenleistung begrenzt oft, wie viele Leute ein Chip gleichzeitig bedient.`, r: () => 2 * 32 * 8 * 128 * 2 * 32768 / 1e9 },
    { g: R => { const n = [10, 28, 100, 298][ganz(R, 0, 3)]; return { q: r`Wie viel Mal so viele Blicke braucht ein Text aus ${n} Tokens **ohne** Speicher?`, a: (n + 2) / 3, tol: .01, l: r`$\frac{n + 2}{3} = \frac{${n + 2}}{3} ${(n + 2) % 3 ? r`\approx` : '='} ${zahl((n + 2) / 3)}$` }; }, q: '', h: ['Den Quotienten hast du beim Herleiten ausgerechnet.'] },
    { q: r`Du schreibst jeden Tag denselben langen Text plus eine neue Frage. Wie ordnest du an, damit der Speicher möglichst viel hilft?`, o: ['Frage zuerst, dann der lange Text', 'Langer Text zuerst, dann die Frage', 'Egal, die Tokens sind ja dieselben'], a: 1, h: ['Ab welcher Stelle ist alles anders?'], l: 'Nur ein exakt gleicher **Anfang** kann wiederverwendet werden.' },
    { k: 1, q: co(r`Schreib den Schritt mit Speicher. ~cache~ ist ein Objekt mit zwei Listen, ~cache.K~ und ~cache.V~. Häng ~k~ und ~v~ an und gib dann das Ergebnis der Attention für ~q~ zurück. ~attention(q, K, V)~ aus Einheit 23 ist da.`), code: { start: `const punkt = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const softmax = z => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };
const attention = (q, K, V) => { const a = softmax(K.map(k => punkt(q, k) / Math.sqrt(q.length))); return V[0].map((_, l) => V.reduce((s, v, j) => s + a[j] * v[l], 0)); };

function schritt(cache, q, k, v) {

}

const probe = () => { const c = { K: [], V: [] }; const a = schritt(c, [0], [1], [4]); const b = schritt(c, [0], [2], [8]); return [a, b, c.K.length]; };`, loesung: `const punkt = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const softmax = z => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };
const attention = (q, K, V) => { const a = softmax(K.map(k => punkt(q, k) / Math.sqrt(q.length))); return V[0].map((_, l) => V.reduce((s, v, j) => s + a[j] * v[l], 0)); };
function schritt(cache, q, k, v) {
  cache.K.push(k);
  cache.V.push(v);
  return attention(q, cache.K, cache.V);
}
const probe = () => { const c = { K: [], V: [] }; const a = schritt(c, [0], [1], [4]); const b = schritt(c, [0], [2], [8]); return [a, b, c.K.length]; };`, tests: [['probe()', [[4], [6], 2]]] }, h: ['`cache.K.push(k)` hängt k an die Liste.', 'Erst anhängen, dann rechnen: Ein Token darf auch auf sich selbst schauen.'], l: 'Drei Zeilen, die im Betrieb den größten Teil der Rechenarbeit sparen. Eine Maske braucht man hier nicht mehr: Die Zukunft steht einfach noch nicht im Speicher.' }
  ],
  q: ['[Jiang u. a., Mixtral of Experts (2024)](https://arxiv.org/abs/2401.04088)', '[Ainslie u. a., GQA: Training Generalized Multi-Query Transformer Models (2023)](https://arxiv.org/abs/2305.13245)']
});

const TOKW = ['der', 'function', 'Integral', 'und', '{ }', 'Goethe', '42', 'return'];
einheit({
  t: 'Mischung von Experten', kurz: 'Experten', l: 'Ein riesiges Modell, von dem bei jedem Wort nur ein kleiner Teil arbeitet.',
  p: r`Ein **Router** entscheidet für jedes Token, welche Experten rechnen. Tipp auf ein Token und beobachte, wer angesprungen wird.

Erhöhe dann die Zahl der aktiven Experten. Was gewinnst du, was bezahlst du?`,
  fig: {
    h: 330, s: { i: 1, k: 2 }, ctl: [['k', 'Aktive Experten', 1, 8, 1]], tipp: (s, x, y) => { if (y < 60) s.i = Math.max(0, Math.min(7, Math.floor(x / s.b))); },
    zeig: (g, s) => { s.b = g.W / 8; TOKW.forEach((t, i) => { g.kasten(i * s.b + 2, 8, s.b - 4, 38, { f: i === s.i ? 'acc' : 't3' }); g.text(i * s.b + s.b / 2, 32, t, { a: 'middle', fs: g.W < 600 ? 11 : 15, c: i === s.i ? 'w' : 'ink' }); }); const z = Array.from({ length: 8 }, (_, e) => 2.6 * Math.sin((s.i + 1) * (e + 1.3) * 1.7) + 1), o = [...z.keys()].sort((a, b) => z[b] - z[a]).slice(0, s.k), p = soft(o.map(e => z[e])); for (let e = 0; e < 8; e++) { const n = o.indexOf(e), x = e * s.b + s.b / 2; if (n >= 0) g.linie(s.i * s.b + s.b / 2, 46, x, 170, { c: 'acc', w: 1 + 9 * p[n] }); g.kasten(e * s.b + 4, 170, s.b - 8, 92, { f: n >= 0 ? 't1' : 'line', o: n >= 0 ? 1 : .5 }); g.text(x, 208, g.W < 600 ? e + 1 : 'Experte ' + (e + 1), { a: 'middle', fs: 14, c: n >= 0 ? 'ink' : 'mut' }); if (n >= 0) g.text(x, 240, zahl(100 * p[n], 0) + ' %', { a: 'middle', c: 'acc', b: 1 }); } },
    aus: s => `Gerechnet wird mit <big>${zahl(100 * s.k / 8, 0)} %</big> der Experten-Parameter, gespeichert werden immer 100 %.`
  },
  f: r`Ein Transformer-Block besteht zu zwei Dritteln aus dem MLP (Einheit 26). Bei einer **Mischung von Experten** (Mixture of Experts, MoE) gibt es statt eines MLPs mehrere. Der Router ist nur eine kleine Matrix $W_g$:

$$\vec g = \text{softmax}\big(\text{Top}_k(\vec x\, W_g)\big), \qquad \vec y = \sum_{i \in \text{Top}_k} g_i \cdot \text{MLP}_i(\vec x)$$

Top-$k$ setzt alle Punkte außer den $k$ größten auf $-\infty$, genau wie die Maske aus Einheit 24.

Bei Mixtral 8x7B gibt es 8 Experten, 2 davon sind aktiv. Das Modell hat 47 Milliarden Parameter, rechnet pro Token aber nur mit 13 Milliarden. DeepSeek-V3 hat 671 Milliarden und benutzt 37.

Die Experten sind übrigens **nicht** ordentlich nach Fächern sortiert wie „Mathe“ und „Geschichte“. Die Autoren von Mixtral fanden kein solches Muster nach Themen, eher eines nach der Art der Tokens.`,
  her: [
    [r`Nach Einheit 32 hängt der Verlust an der Zahl der Parameter, die Kosten hängen an den **aktiven** Parametern. Was ist also der Reiz?`, r`Man kann Wissen (gespeicherte Parameter) und Rechenaufwand (aktive Parameter) trennen. Ein Modell mit 47 Milliarden Parametern, das pro Token wie eines mit 13 rechnet, ist deutlich besser als ein gewöhnliches mit 13. Der Preis ist der Speicher: Alle Experten müssen bereitliegen.`],
    [r`Die Auswahl „die besten zwei“ ist sprunghaft und hat keine Ableitung. Wie kann der Router trotzdem lernen?`, r`Über die Gewichte $g_i$. Sie sind ein normaler Softmax und multiplizieren die Ausgaben der gewählten Experten. War Experte 5 nützlich, zeigt der Gradient: $g_5$ soll größer werden. So steigt sein Punktestand für ähnliche Tokens. Nur die nicht gewählten Experten erfahren in diesem Schritt nichts.`],
    [r`Was geht schief, wenn ein Experte am Anfang zufällig etwas besser ist?`, r`Er wird öfter gewählt, bekommt mehr Übung, wird noch besser und noch öfter gewählt. Am Ende macht einer alles. Dagegen hilft ein zusätzlicher kleiner Verlust oder eine Korrektur der Punkte, die ungleiche Auslastung bestraft.`]
  ],
  merk: [['Mischung von Experten', r`\vec y = \sum_{i \in \text{Top}_k} g_i \cdot \text{MLP}_i(\vec x)`, 'Viele Parameter speichern, wenige benutzen.']],
  a: [
    { q: r`Mixtral: 47 Milliarden Parameter gesamt, 13 aktiv, 2 von 8 Experten. Der Rest (Attention, Embedding) ist immer aktiv. Wie viele Milliarden hat **ein** Satz Experten-MLPs, also ein Achtel aller Experten? (Eine Nachkommastelle)`, a: 5.67, tol: .08, h: [r`Rest $r$, ein Achtel $e$: $r + 8e = 47$ und $r + 2e = 13$.`, 'Die Gleichungen voneinander abziehen.'], l: r`$6e = 34$, also $e \approx 5,7$ und $r \approx 1,7$ Milliarden. Fast das ganze Modell besteht aus Experten.`, r: () => (47 - 13) / 6 },
    { q: r`Die Routerpunkte sind $(1;\ 3;\ 0;\ 3)$ und $k = 2$. Welche vier Gewichte $g_i$ entstehen?`, a: [0, .5, 0, .5], tol: .002, h: [r`Alles außer den zwei größten wird $-\infty$.`], l: 'Die beiden gleich starken Experten teilen sich die Arbeit, die anderen bekommen genau 0.', r: () => soft([-1e9, 3, -1e9, 3]) },
    { q: r`Warum lohnt sich MoE auf einem einzelnen Handy oft **nicht**?`, o: ['Handys können keinen Softmax.', 'Alle Experten müssen in den Speicher passen, auch die untätigen.', 'MoE braucht immer mehr Rechenschritte.'], a: 1, h: ['Was ist bei einem Handy knapper, Speicher oder Rechenleistung?'], l: 'Bei vielen gleichzeitigen Anfragen im Rechenzentrum sind alle Experten ständig beschäftigt. Bei einem einzelnen Nutzer liegen die meisten herum und belegen Platz.' },
    { k: 1, q: co(r`Schreib den Router: ~route(z, k)~ bekommt die Punkte und gibt die Gewichte zurück, 0 für alle nicht gewählten. Bei Gleichstand gewinnt der vordere Experte.`), code: { start: `const softmax = z => { const m = Math.max(...z); const e = z.map(v => Math.exp(v - m)); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };

function route(z, k) {

}`, loesung: `const softmax = z => { const m = Math.max(...z); const e = z.map(v => Math.exp(v - m)); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };
function route(z, k) {
  const reihe = z.map((_, i) => i).sort((a, b) => z[b] - z[a]);
  const drin = reihe.slice(0, k);
  return softmax(z.map((v, i) => drin.includes(i) ? v : -Infinity));
}`, tests: [['route([1, 3, 0, 3], 2)', [0, .5, 0, .5]], ['route([0, Math.log(3), -5], 2)', [.25, .75, 0]], ['route([2, 1], 1)', [1, 0]]] }, h: ['Zuerst eine Liste der Nummern: `z.map((_, i) => i)`.', 'Sortiere sie nach Punkten: `.sort((a, b) => z[b] - z[a])`. Die ersten k sind gewählt.', 'Danach wie bei der Maske: Nicht Gewählte auf `-Infinity`, dann Softmax. `liste.includes(i)` prüft, ob i dabei ist.'], l: 'Dieselbe Idee wie Top-p und Kausalmaske: erst aussortieren, dann Softmax.' }
  ],
  q: ['[Jiang u. a., Mixtral of Experts (2024)](https://arxiv.org/abs/2401.04088)', '[DeepSeek-AI, DeepSeek-V3 Technical Report (2024)](https://arxiv.org/abs/2412.19437)']
});

const QW = Array.from({ length: 400 }, (_, i) => { const R = Zufall(i * 31 + 5); return Math.max(-3, Math.min(3, Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.283 * R()))); });
const quant = (v, b) => { const n = 2 ** b, D = 6 / n; return Math.min(3 - D / 2, (Math.floor((v + 3) / D) + .5) * D - 3); };
einheit({
  t: 'Kleiner machen', kurz: 'Quantisierung', l: 'Wie ein Modell, das ein Rechenzentrum brauchte, auf ein Tablet passt.',
  p: r`Die Kurve zeigt, wie sich die Gewichte eines Netzes verteilen. Bei $b$ Bit gibt es nur $2^b$ erlaubte Werte, die Striche. Jedes Gewicht springt auf den nächsten.

Verringere die Bits. Ab wann wird der Fehler deutlich? Und was passiert mit dem Fehler pro Bit?`,
  fig: {
    h: 300, x: [-3.2, 3.2], y: [0, 1.15], rand: [12, 12, 12, 34], s: { b: 3 }, ctl: [['b', 'Bits pro Gewicht', 1, 8, 1]],
    zeig: (g, s) => { g.skala([-3, -2, -1, 0, 1, 2, 3]); g.linie(-3.2, 0, 3.2, 0, { c: 'mut', w: 1 }); const n = 2 ** s.b, D = 6 / n, H = Array(n).fill(0); QW.forEach(v => { H[Math.min(n - 1, Math.floor((v + 3) / D))]++; }); for (let i = 0; i < n; i++) { const h = H[i] / 400 / D / .44; g.kasten(-3 + i * D, 0, D * .96, Math.min(1.1, h), { f: 't1' }); g.linie(-3 + (i + .5) * D, 0, -3 + (i + .5) * D, Math.min(1.1, h), { c: 'acc', w: s.b > 6 ? 1 : 2 }); } g.kurve(x => Math.exp(-x * x / 2) * .907, { c: 'ink', w: 2 }); },
    aus: s => { let e = 0; for (const v of QW) e += (v - quant(v, s.b)) ** 2; return `${2 ** s.b} Werte, typischer Fehler <big>${zahl(Math.sqrt(e / 400), 4)}</big>, Modell mit 70 Milliarden Parametern: ${zahl(70 * s.b / 8, 0)} GB`; },
    ziel: ['Ziel: Das 70-Milliarden-Modell soll in 40 GB passen, der Fehler aber unter 0,12 bleiben.', s => s.b === 4, 'Geschafft: 4 Bit, 35 GB. Genau diese Stufe ist in der Praxis sehr beliebt.']
  },
  f: r`### Quantisierung

Trainiert wird meist mit 16 Bit pro Gewicht, benutzt wird oft mit 8 oder 4. Bei einem Wertebereich der Breite $B$ und $b$ Bit ist der Abstand der erlaubten Werte

$$\Delta = \frac{B}{2^b}, \qquad \text{typischer Fehler} = \frac{\Delta}{\sqrt{12}}$$

Jedes Bit weniger halbiert den Speicher nicht, aber es **verdoppelt** den Fehler. Dass Netze trotzdem mit 4 Bit funktionieren, liegt am Skalarprodukt: Die Fehler vieler Gewichte sind mal positiv, mal negativ und heben sich großenteils auf.

### Destillation

Der andere Weg: Ein kleines Modell (Schüler) lernt von einem großen (Lehrer). Es lernt nicht nur das richtige Wort, sondern **alle** Wahrscheinlichkeiten des Lehrers:

$$L = \text{KL}\big(\vec p_{\text{Lehrer}} \,\|\, \vec p_{\text{Schüler}}\big)$$

„Die Katze liegt auf der Matte (53 %), Couch (32 %), Bank (13 %)“ verrät viel mehr als nur „Matte“. Oft erhöht man dabei die Temperatur, damit auch die kleinen Chancen sichtbar werden.`,
  her: [
    [r`Woher kommt $\frac{\Delta}{\sqrt{12}}$? Der Rundungsfehler $x$ liegt gleichmäßig verteilt zwischen $-\frac\Delta2$ und $\frac\Delta2$. Berechne den Mittelwert von $x^2$ mit einem Integral, also mit der Fläche unter $x^2$. (Integrieren ist die Umkehrung des Ableitens: Aus $x^2$ wird $\frac{x^3}{3}$.)`, r`$$\frac1\Delta \int_{-\Delta/2}^{\Delta/2} x^2 \,dx = \frac1\Delta \left[\frac{x^3}{3}\right]_{-\Delta/2}^{\Delta/2} = \frac1\Delta \cdot \frac{2}{3} \cdot \frac{\Delta^3}{8} = \frac{\Delta^2}{12}$$

Die Wurzel daraus ist der typische Fehler $\frac{\Delta}{\sqrt{12}} \approx 0{,}29\,\Delta$.`],
    [r`Wie heben sich Fehler auf? In einem Skalarprodukt aus $d$ Summanden hat jeder einen zufälligen Fehler der Größe $f$.`, r`Varianzen addieren sich (Einheit 23), also wächst der Gesamtfehler nur mit $\sqrt d \cdot f$ und nicht mit $d \cdot f$. Zeigen alle echten Beiträge in dieselbe Richtung, wächst das Signal dagegen mit $d$. Je breiter das Netz, desto unempfindlicher ist es gegen Rundung.`],
    [r`Warum reicht dem Schüler bei der Destillation weniger Text?`, r`Beim normalen Training bekommt man pro Stelle eine Zahl: „Das war das richtige Wort.“ Vom Lehrer bekommt man die ganze Verteilung über Zehntausende Tokens. Der Gradient $\vec p_{\text{Schüler}} - \vec p_{\text{Lehrer}}$ ist auch viel weniger zufällig als $\vec p - \vec y$.`]
  ],
  merk: [['Rundungsfehler', r`\frac{\Delta}{\sqrt{12}}, \quad \Delta = \frac{B}{2^b}`, 'Ein Bit weniger verdoppelt den Fehler.'], ['Destillation', r`\text{KL}(\vec p_{\text{Lehrer}} \| \vec p_{\text{Schüler}})`, 'Der Schüler lernt alle Chancen des Lehrers.']],
  a: [
    { g: R => { const N = [7, 13, 34, 70, 405][ganz(R, 0, 4)], b = [4, 8, 16][ganz(R, 0, 2)]; return { q: r`Wie viele Gigabyte braucht ein Modell mit ${N} Milliarden Parametern bei ${b} Bit? (8 Bit sind 1 Byte)`, a: N * b / 8, l: r`$${N} \cdot \frac{${b}}{8} = ${zahl(N * b / 8, 1)}$ GB` }; }, q: '', h: ['Bits durch 8 ergibt Bytes. Milliarden Bytes sind Gigabyte.'] },
    { q: r`Wertebereich $-1$ bis $1$, 8 Bit. Wie groß ist der typische Rundungsfehler? (Vier Nachkommastellen)`, a: .00226, tol: .00006, h: [r`$\Delta = \frac{2}{256}$`, r`$\sqrt{12} \approx 3,46$`], l: r`$\frac{0,0078}{3,46} \approx 0,0023$`, r: () => 2 / 256 / Math.sqrt(12) },
    { q: r`Runde ein Gewicht selbst: Wertebereich $-1$ bis $1$, 2 Bit, also vier gleich breite Fächer. Jeder Wert springt in die **Mitte** seines Fachs. Wohin springt $0,3$?`, a: .25, h: [r`$\Delta = \frac{2}{4} = 0,5$. Die Fächer: $-1$ bis $-0,5$, $-0,5$ bis $0$, …`], l: r`$0,3$ liegt im Fach von $0$ bis $0,5$, dessen Mitte ist $0,25$.`, r: () => (Math.floor((.3 + 1) / .5) + .5) * .5 - 1 },
    { k: 1, q: r`Lehrer: $(0,7;\ 0,2;\ 0,1)$ bei Temperatur 1. Welche Wahrscheinlichkeit hat das erste Wort, wenn man mit Temperatur 2 weicher macht? (Tipp: Temperatur 2 heißt Wurzel ziehen.)`, a: .5229, tol: .003, h: [r`$e^{z/2} = \sqrt{e^z}$, also wird $p_i$ zu $\sqrt{p_i}$, danach neu durch die Summe teilen.`, r`$\sqrt{0,7} \approx 0,837$, $\sqrt{0,2} \approx 0,447$, $\sqrt{0,1} \approx 0,316$`], l: r`$\frac{0,837}{0,837 + 0,447 + 0,316} \approx 0,523$. Die unwahrscheinlichen Wörter treten deutlicher hervor.`, r: () => soft([.7, .2, .1].map(Math.log), 2)[0] }
  ],
  q: ['[Hinton, Vinyals, Dean, Distilling the Knowledge in a Neural Network (2015)](https://arxiv.org/abs/1503.02531)']
});
