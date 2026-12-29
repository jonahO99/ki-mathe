kapitel(7, 'Wie Modelle groß werden');

const zehn = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${zahl(m, 1)} · 10<sup>${e}</sup>`; };
const chin = (N, D) => 1.8172 + 482.01 / N ** .3478 + 2085.43 / D ** .3658;
einheit({
  v: 2, t: 'Was kostet ein Training?', kurz: 'Trainingskosten', l: 'Drei Zahlen malnehmen, und du weißt, wie viel Rechenarbeit in einem Riesenmodell steckt.',
  p: r`Beide Regler springen in **Zehnerschritten**: Jeder Schritt nach rechts heißt zehnmal so viel.

Stell zuerst dein Modell aus Kapitel 6 ein: rund $10^4$ Parameter. Geh dann hoch bis zu einem Riesenmodell. Wie lange bräuchte ein einzelner Chip dafür?`,
  fig: {
    h: 150, s: { n: 4, d: 7 }, ctl: [['n', 'Parameter: 10 hoch', 4, 12, 1], ['d', 'Übungs-Tokens: 10 hoch', 6, 14, 1]],
    zeig: (g, s) => { g.balken([['Parameter', s.n / 27, '10^' + s.n, 'apr'], ['Tokens', s.d / 27, '10^' + s.d, 'apr'], ['Rechnungen', (s.n + s.d + .78) / 27, 'ca. 10^' + Math.round(s.n + s.d + .78), 'acc']].map(x => [x[0], x[1], x[2].replace(/\^(\d+)/, (_, e) => [...e].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')), x[3]]), { y: 6, h: 46, n: 100, r: 84 }); },
    aus: s => { const t = 6 * 10 ** (s.n + s.d) / 5e14; const [v, e] = t < 1 ? [0, 'weniger als eine Sekunde'] : t < 3600 ? [t, 'Sekunden'] : t < 86400 * 3 ? [t / 3600, 'Stunden'] : t < 3.15e7 * 2 ? [t / 86400, 'Tage'] : [t / 3.15e7, 'Jahre']; return `Ein einzelner Chip bräuchte dafür <big>${v ? Math.round(v).toLocaleString('de-DE') + ' ' : ''}${e}</big>`; },
    ziel: ['Ziel: mehr als tausend Jahre für einen Chip', s => 6 * 10 ** (s.n + s.d) / 5e14 / 3.15e7 > 1000, 'Darum rechnen beim Training Tausende Chips gleichzeitig, wochenlang.']
  },
  z: [['N', 'Zahl der Parameter'], ['D', 'Zahl der Übungs-Tokens'], ['C', 'Zahl der Rechnungen (Plus oder Mal) für das ganze Training'], [r`10^9`, 'eine 1 mit neun Nullen, also eine Milliarde']],
  f: r`Ab hier werden die Zahlen riesig. Man schreibt sie mit **Zehnerpotenzen**:

| | | |
| Million | $10^6$ | 1 mit 6 Nullen |
| Milliarde | $10^9$ | 1 mit 9 Nullen |
| Billion | $10^{12}$ | 1 mit 12 Nullen |

Malnehmen ist dann ganz leicht, denn die Hochzahlen werden addiert: $10^9 \cdot 10^3 = 10^{12}$.

Ein Training kostet ungefähr so viele Rechnungen:

$$C \approx 6 \cdot N \cdot D$$

Jeder Parameter wird für jedes Token etwa 6-mal angefasst: 2-mal beim Hinweg, 4-mal beim Rückweg.`,
  b: r`Ein Modell hat 2 Milliarden Parameter und übt mit 5 Billionen Tokens.

1. $N = 2 \cdot 10^9$ und $D = 5 \cdot 10^{12}$
2. Vordere Zahlen: $6 \cdot 2 \cdot 5 = 60$
3. Hochzahlen: $9 + 12 = 21$
4. $C = 60 \cdot 10^{21} = 6 \cdot 10^{22}$ Rechnungen`,
  her: [
    [r`Woher kommen die 2 Rechnungen beim Hinweg?`, r`In $w_1 x_1 + w_2 x_2 + \dots$ gehört zu jedem Gewicht einmal Malnehmen und einmal Addieren. Das sind 2.`],
    [r`Und warum kostet der Rückweg doppelt so viel?`, r`Er muss zwei Dinge ausrechnen: das Gefälle für jedes Gewicht und das Delta, das an die Schicht davor weitergeht (Einheit 12c). Jedes davon kostet ungefähr so viel wie ein Hinweg. Zusammen also $2 + 2 + 2 = 6$.`]
  ],
  merk: [['Trainingskosten', r`C \approx 6\,N\,D`, 'Parameter mal Tokens mal 6.']],
  a: [
    { id: 'n1', e: 1, g: R => { const a = ganz(R, 3, 12), b = ganz(R, 3, 12); return { q: r`$10^{${a}} \cdot 10^{${b}} = 10^{?}$ Welche Zahl gehört in den Exponenten?`, a: a + b, l: r`$${a} + ${b} = ${a + b}$` }; }, q: '', h: ['Beim Malnehmen werden die Hochzahlen addiert.'] },
    { id: 'n2', e: 1, q: r`Wie viele Nullen hat eine Billion?`, a: 12, h: ['Million 6, Milliarde 9, …'], l: r`$10^{12}$: zwölf Nullen.`, r: () => Math.log10(1e12) },
    { id: 'n3', e: 1, q: r`Ein Mini-Modell hat 1000 Parameter und übt mit 5000 Tokens. Wie viele **Millionen** Rechnungen kostet das?`, a: 30, h: [r`$6 \cdot 1000 \cdot 5000$`], l: r`$30\,000\,000$, also 30 Millionen.`, r: () => 6 * 1000 * 5000 / 1e6 },
    { id: 'o32_0', q: r`Chinchilla: $N = 70$ Milliarden, $D = 1,4$ Billionen Tokens. Wie viele Rechenschritte sind das? Gib die Zahl vor der Zehnerpotenz an: $C = \dots \cdot 10^{23}$`, a: 5.88, tol: .03, h: [r`$6 \cdot 7 \cdot 10^{10} \cdot 1,4 \cdot 10^{12}$`], l: r`$6 \cdot 7 \cdot 1,4 = 58,8$ und $10^{10 + 12} = 10^{22}$. Also $5,88 \cdot 10^{23}$.`, r: () => 6 * 7e10 * 1.4e12 / 1e23 },
    { id: 'n4', k: 1, q: r`Ein Training kostet $6 \cdot 10^{23}$ Rechnungen. Ein Chip schafft $5 \cdot 10^{14}$ pro Sekunde, und du hast 1000 Chips. Wie viele Tage dauert es? (Ein Tag hat 86 400 Sekunden.)`, a: 13.9, tol: .15, h: [r`Zusammen schaffen sie $5 \cdot 10^{17}$ pro Sekunde.`, 'Teilen, dann durch 86 400.'], l: r`$\frac{6 \cdot 10^{23}}{5 \cdot 10^{17}} = 1\,200\,000$ Sekunden, das sind knapp 14 Tage.`, r: () => 6e23 / 5e17 / 86400 }
  ]
});

einheit({
  id: '32b', v: 2, t: 'Skalierungsgesetze', l: 'Wie gut wird ein Modell, wenn man es zehnmal so groß macht? Das lässt sich vorher ausrechnen.',
  p: r`Jeder Schritt nach rechts macht das Modell **zehnmal** so groß. Der Verlust fällt, aber jedes Mal nur um denselben Anteil.

Um wie viel Prozent sinkt er pro Zehnerschritt? Und wie viele Schritte brauchst du, bis er halbiert ist?`,
  fig: {
    h: 330, x: [0, 6], y: [0, 1.08], s: { e: 1 }, ctl: [['e', 'Zehnerschritte', 0, 6, 1]],
    zeig: (g, s) => { g.achsen('', 'Verlust, Start = 1'); [0, 1, 2, 3, 4, 5, 6].forEach(i => { const v = 10 ** (-.076 * i); g.kasten(i - .3, 0, .6, v, { f: i === s.e ? 'acc' : 'apr2', o: i <= s.e ? 1 : .3 }); g.text(i, 0, ['1', '10', '100', '10³', '10⁴', '10⁵', '10⁶'][i], { dy: 22, a: 'middle', c: 'mut', fs: 14 }); }); g.linie(0, .5, 6, .5, { c: 'mut', d: 1, w: 1.5 }); g.text(6, .5, 'halb', { dy: -6, dx: 14, a: 'end', c: 'mut', fs: 14 }); },
    aus: s => `Modell ${(10 ** s.e).toLocaleString('de-DE')}-mal so groß: Verlust noch <big>${zahl(100 * 10 ** (-.076 * s.e), 0)} %</big> vom Anfang`,
    ziel: ['Ziel: Verlust höchstens halb so groß wie am Anfang', s => s.e > 3, 'Dafür musste das Modell zehntausendmal so groß werden.']
  },
  z: [['N', 'Zahl der Parameter'], ['L', 'der Verlust, also die Kreuzentropie'], [r`\approx`, 'ungefähr gleich']],
  f: r`2020 fanden Forscher bei OpenAI eine erstaunlich einfache Regel: **Jedes Mal, wenn das Modell zehnmal so groß wird, sinkt der Verlust auf etwa 84 %.** Das galt über viele Größenordnungen hinweg.

$$L_{\text{neu}} \approx 0{,}84 \cdot L_{\text{alt}} \quad \text{bei zehnfacher Größe}$$

Zwei Zehnerschritte sind $0{,}84 \cdot 0{,}84 \approx 0{,}70$. Drei sind $0{,}84^3 \approx 0{,}59$.

Als Formel heißt das **Potenzgesetz**: $L$ ist proportional zu $N^{-0{,}076}$. Die Zahl $0{,}84$ ist nichts anderes als $10^{-0{,}076}$.

16 % weniger Verlust klingt nach wenig. Aber die Regel ist verlässlich, und schon kleine Verbesserungen können neue Fähigkeiten bringen.`,
  b: r`Ein Modell hat den Verlust 3,0. Du machst es 100-mal so groß. Welchen Verlust erwartest du?

1. 100-mal sind zwei Zehnerschritte.
2. $0{,}84^2 \approx 0{,}71$
3. $3{,}0 \cdot 0{,}71 \approx 2{,}1$`,
  her: [
    [r`Warum ist so eine Regel für Firmen Gold wert?`, r`Man trainiert mehrere kleine, billige Modelle und trägt ihren Verlust auf. Dann rechnet man hoch, was ein riesiges Modell schaffen würde. So weiß man vorher, ob sich Millionen lohnen.`],
    [r`Geht das ewig so weiter?`, r`Nein. Irgendwann stößt man an die Entropie der Sprache (Einheit 30b), denn unter die kommt kein Modell. Genauere Formeln haben deshalb eine feste Untergrenze. Außerdem braucht ein größeres Modell auch mehr Text, das ist das Thema der nächsten Einheit.`]
  ],
  merk: [['Skalierungsgesetz', r`L \propto N^{-0{,}076}`, 'Zehnfache Größe: Verlust sinkt auf etwa 84 %.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Modell hat den Verlust 2,0. Wie groß ist er ungefähr bei zehnfacher Größe?`, a: 1.68, tol: .02, h: [r`mal $0,84$`], l: r`$2,0 \cdot 0,84 = 1,68$`, r: () => 2 * 10 ** -.076 },
    { id: 'n2', e: 1, q: r`Von 1 Milliarde auf 1000 Milliarden Parameter: Wie viele Zehnerschritte sind das?`, a: 3, h: [r`$1000 = 10^3$`], l: 'Drei.', r: () => Math.log10(1000) },
    { id: 'n3', q: r`Ein Modell hat den Verlust 2,5. Du machst es 1000-mal so groß. Welcher Verlust ist zu erwarten?`, a: 1.48, tol: .03, h: [r`$0,84^3 \approx 0,59$`], l: r`$2,5 \cdot 0,59 \approx 1,48$`, r: () => 2.5 * 10 ** (-.076 * 3) },
    { id: 'n4', q: r`Warum sucht man trotz dieser Regel nach klügeren Wegen als bloßer Größe?`, o: ['Weil große Modelle nicht lernen können.', 'Weil jeder weitere Fortschritt zehnmal so viel kostet.', 'Weil die Regel nur für Bilder gilt.'], a: 1, h: ['Was muss man für weitere 16 % bezahlen?'], l: 'Jeder gleiche Schritt nach vorn braucht ein zehnmal so großes Modell. Das wird schnell unbezahlbar.' },
    { id: 'o32_3', k: 1, k: 1, q: r`Nach $L \propto N^{-0,076}$: Um welchen Faktor muss ein Modell wachsen, damit sich der Verlust **halbiert**? Gib den Zehner-Exponenten an, also $x$ in „Faktor $10^x$“. ($\log_{10} 2 \approx 0,301$)`, a: 3.96, tol: .03, h: [r`$f^{-0,076} = \frac12$`, r`Logarithmus zur Basis 10: $0,076 \cdot \log_{10} f = \log_{10} 2$`], l: r`$\log_{10} f = \frac{0,301}{0,076} \approx 3,96$. Fast das **Zehntausendfache**. Deshalb werden Rechenzentren so groß, und deshalb sucht man nach klügeren Wegen als bloßer Größe.`, r: () => Math.log10(2) / .076 }
  ],
  q: ['[Kaplan u. a., Scaling Laws for Neural Language Models (2020)](https://arxiv.org/abs/2001.08361)']
});

einheit({
  id: '32c', v: 2, t: 'Größer oder mehr lesen?', kurz: 'Die Chinchilla-Regel', l: 'Dein Budget reicht für ein großes Modell oder für viel Text. Was ist besser?',
  p: r`Du bekommst ein festes Budget an Rechenleistung. Du kannst es für ein **größeres Modell** ausgeben oder für **mehr Text**, aber nicht für beides.

Suche mit dem zweiten Regler die Aufteilung mit dem kleinsten Verlust. Bei wie vielen Tokens pro Parameter liegt sie ungefähr?`,
  fig: {
    h: 360, x: [-1, 3], y: [0, 1], rand: [54, 14, 20, 40], s: { c: 23.5, r: 0 }, ctl: [['c', 'Budget: Rechenschritte, 10 hoch', 21, 26, .1], ['r', 'Tokens pro Parameter, 10 hoch', -1, 3, .05]],
    zeig: (g, s) => { g.linie(-1, 0, 3, 0, { c: 'mut', w: 1 }); g.linie(-1, 0, -1, 1, { c: 'mut', w: 1 }); for (const [x, t] of [[-1, '0,1'], [0, '1'], [1, '10'], [2, '100'], [3, '1000']]) g.text(x, 0, t, { dy: 22, a: 'middle', c: 'mut', fs: 14 }); const f = r => { const N = Math.sqrt(10 ** s.c / 6 / 10 ** r); return chin(N, N * 10 ** r); }; let lo = 99, hi = 0; for (let r = -1; r <= 3; r += .05) { lo = Math.min(lo, f(r)); hi = Math.max(hi, f(r)); } const y = v => .12 + .8 * (v - lo) / (hi - lo); for (const v of [lo, (lo + hi) / 2, hi]) { g.text(-1, y(v), zahl(v, 2), { dx: -8, dy: 5, a: 'end', c: 'mut', fs: 14 }); g.linie(-1, y(v), 3, y(v), { c: 'line', w: 1 }); } g.text(-1, 1, 'Verlust', { dx: 8, dy: 4, c: 'mut', fs: 14 }); g.kurve(r => y(f(r))); g.pt(s.r, y(f(s.r)), { c: 'acc', r: 10, s: 'no' }); },
    aus: s => { const N = Math.sqrt(10 ** s.c / 6 / 10 ** s.r), D = N * 10 ** s.r; return `${zahl(N / 1e9, N < 1e10 ? 1 : 0)} Milliarden Parameter, ${zahl(D / 1e9, 0)} Milliarden Tokens, Verlust <big>${zahl(chin(N, D), 3)}</big>`; },
    ziel: ['Ziel: für Budget 23,5 die beste Aufteilung finden (Verlust höchstens 2,007)', s => { const N = Math.sqrt(10 ** s.c / 6 / 10 ** s.r); return Math.abs(s.c - 23.5) < .01 && chin(N, N * 10 ** s.r) <= MINCHIN; }, 'Gefunden. Rund um das Minimum ist die Kurve flach, es kommt also nur auf die Größenordnung an: grob 10 bis 50 Tokens pro Parameter.']
  },
  z: [['N', 'Zahl der Parameter'], ['D', 'Zahl der Übungs-Tokens']],
  f: r`Ein riesiges Modell mit wenig Text lernt auswendig. Ein winziges Modell mit viel Text ist zu klein für alles, was darin steht. Das Beste liegt dazwischen.

2022 trainierte DeepMind über 400 Modelle, um die Mitte zu finden. Das Ergebnis: Modell und Text sollen **im gleichen Maß** wachsen. Als Faustregel blieb:

$$D \approx 20 \cdot N$$

Also **etwa 20 Tokens pro Parameter**. Ihr Modell hieß Chinchilla. Mit 70 Milliarden Parametern schlug es ein viermal so großes, bei gleichen Kosten.

Die Kurve oben stammt aus einer späteren Nachrechnung derselben Daten. Rund um das Minimum ist sie flach. Es kommt also nur auf die Größenordnung an.`,
  b: r`Du willst ein Modell mit 5 Milliarden Parametern trainieren. Wie viel Text brauchst du, und was kostet das?

1. $D = 20 \cdot 5 = 100$ Milliarden Tokens
2. $C = 6 \cdot N \cdot D = 6 \cdot 5 \cdot 10^9 \cdot 10^{11} = 30 \cdot 10^{20}$
3. Das sind $3 \cdot 10^{21}$ Rechnungen.`,
  her: [
    [r`Woran erkennt man das Minimum einer solchen Kurve rechnerisch?`, r`Wie in Kapitel 1: Dort ist die Ableitung null. Etwas mehr Modell bringt dann genau so viel, wie der fehlende Text schadet.`],
    [r`Setz $D = 20N$ in $C = 6ND$ ein. Was kommt heraus?`, r`$$C = 6 \cdot N \cdot 20N = 120\,N^2$$

Das $N$ steht im Quadrat. Ein doppelt so großes Modell kostet also das **Vierfache**, weil auch der Text mitwachsen muss.`],
    [r`Heute trainiert man oft mit viel mehr als 20 Tokens pro Parameter. Ist das ein Fehler?`, r`Nein. Die Regel fragt nur nach den **Trainingskosten**. Ein kleineres Modell, das mehr gelesen hat, ist später bei jeder Antwort billiger. Wer Milliarden Antworten liefern will, trainiert deshalb lieber etwas länger.`]
  ],
  merk: [['Chinchilla-Regel', r`D \approx 20\,N`, 'Etwa 20 Tokens pro Parameter.']],
  a: [
    { id: 'n1', e: 1, g: R => { const n = ganz(R, 2, 40); return { q: r`Ein Modell soll ${n} Milliarden Parameter haben. Wie viele Milliarden Tokens Text empfiehlt die Regel?`, a: 20 * n, l: r`$20 \cdot ${n} = ${20 * n}$` }; }, q: '', h: [r`$D = 20N$`] },
    { id: 'n2', e: 1, q: r`Ein Modell mit 100 Milliarden Parametern hat nur 200 Milliarden Tokens gelesen. Wie viele Tokens pro Parameter sind das?`, a: 2, h: ['Teilen.'], l: '2 statt 20. Das Modell ist für seinen Text viel zu groß.', r: () => 200 / 100 },
    { id: 'o32_1', q: r`GPT-3 hatte 175 Milliarden Parameter und wurde mit etwa 300 Milliarden Tokens trainiert. Was hätte die Chinchilla-Regel empfohlen, in **Billionen** Tokens?`, a: 3.5, h: [r`$20 \cdot 175 \cdot 10^9$`], l: r`$3,5$ Billionen, also mehr als das Zehnfache. GPT-3 war für seine Daten viel zu groß. 2020 wusste das noch niemand.`, r: () => 20 * 175e9 / 1e12 },
    { id: 'o32_2', k: 1, g: R => { const e = ganz(R, 20, 26), N = Math.sqrt(10 ** e / 120); const n = N / 1e9; return { q: r`Du hast $C = 10^{${e}}$ Rechenschritte und hältst dich an $D = 20N$. Wie viele **Milliarden** Parameter soll dein Modell haben?`, a: n, tol: n * .015, l: r`$C = 6N \cdot 20N = 120N^2$, also $N = \sqrt{\frac{10^{${e}}}{120}} \approx ${zahl(n, n < 10 ? 2 : 0)}$ Milliarden. Hundertfaches Budget ergibt nur ein zehnmal so großes Modell.` }; }, q: '', h: [r`$D = 20N$ in $C = 6ND$ einsetzen.`, r`$N = \sqrt{\frac{C}{120}}$`] }
  ],
  q: ['[Hoffmann u. a., Training Compute-Optimal Large Language Models (Chinchilla, 2022)](https://arxiv.org/abs/2203.15556)', '[Besiroglu u. a., Chinchilla Scaling: A replication attempt (2024)](https://arxiv.org/abs/2404.10102)']
});
/* kleinster Verlust bei Budget 23,5 plus etwas Spielraum */
const MINCHIN = (() => { let m = 9; for (let r = -1; r <= 3; r += .01) { const N = Math.sqrt(10 ** 23.5 / 6 / 10 ** r); m = Math.min(m, chin(N, N * 10 ** r)); } return m + .003; })();
EINHEITEN[EINHEITEN.length - 1].fig.ziel[0] = `Ziel: für Budget 23,5 die beste Aufteilung finden (Verlust höchstens ${zahl(MINCHIN, 3)})`;

einheit({
  v: 2, t: 'Was kostet eine Antwort?', kurz: 'Rechenkosten', l: 'Eine Milliarde Tokens klingt nach viel. Du rechnest aus, was dabei wirklich passiert.',
  p: r`Ein großes Programmierprojekt mit KI kann in wenigen Tagen **eine Milliarde Tokens** verbrauchen. Die Regler schätzen, was das für ein erfundenes Modell bedeutet.

Beobachte vor allem den letzten Regler. Viele Tokens wurden schon einmal gelesen und liegen in einem Zwischenspeicher bereit. Wie viel spart das?`,
  fig: {
    h: 190, s: { n: 100, t: 1000, c: 90 }, ctl: [['n', 'Aktive Parameter in Milliarden', 5, 500, 5], ['t', 'Tokens in Millionen', 10, 3000, 10], ['c', 'davon aus dem Zwischenspeicher, in %', 0, 98, 1]],
    zeig: (g, s) => { const F = 2 * s.n * 1e9, a = F * s.t * 1e6, b = a * (1 - s.c / 100), h = v => v / 5e14 / 3600; const m = 300; g.balken([['alles neu gerechnet', Math.min(1, h(a) / m), zahl(h(a), h(a) < 10 ? 1 : 0) + ' h', 'apr2'], ['mit Speicher', Math.min(1, h(b) / m), zahl(h(b), h(b) < 10 ? 1 : 0) + ' h', 'acc']], { y: 30, h: 56, n: 150, r: 80 }); g.text(0, 20, 'Stunden für einen einzelnen Rechenchip', { c: 'mut' }); },
    aus: s => { const F = 2 * s.n * 1e9 * s.t * 1e6 * (1 - s.c / 100); return `${zehn(F)} Rechenschritte, etwa <big>${zahl(F / 5e14 / 3600, 1)}</big> Kilowattstunden`; }
  },
  z: [[r`N_{\text{aktiv}}`, 'wie viele Parameter bei einem Token wirklich mitrechnen']],
  f: r`Beim Antworten gibt es nur den Hinweg, keinen Rückweg. Pro Token wird jedes Gewicht einmal malgenommen und einmal addiert:

$$\text{Rechnungen pro Token} \approx 2 \cdot N_{\text{aktiv}}$$

Das ist nur ein Drittel von dem, was ein Token beim Training kostet.

Anbieter unterscheiden drei Arten von Tokens:

- **Gelesene** Tokens laufen alle gleichzeitig durch das Modell. Das geht schnell.
- **Geschriebene** Tokens entstehen nacheinander, jedes braucht einen eigenen Durchlauf. Darum sind sie teurer.
- **Gespeicherte** Tokens wurden schon einmal gelesen. Sie kosten am wenigsten.

Die Schätzung oben nimmt an, dass ein Chip $5 \cdot 10^{14}$ Rechnungen pro Sekunde schafft und 1000 Watt braucht. Das sind **runde Zahlen zum Üben**, keine Angaben eines Anbieters.`,
  b: r`Ein Modell hat 50 Milliarden aktive Parameter und schreibt 200 Tokens.

1. Pro Token: $2 \cdot 50 \cdot 10^9 = 10^{11}$ Rechnungen
2. 200 Tokens: $200 \cdot 10^{11} = 2 \cdot 10^{13}$ Rechnungen`,
  her: [
    [r`Warum können gelesene Tokens gleichzeitig verarbeitet werden, geschriebene aber nicht?`, r`Beim Lesen steht der ganze Text schon da. Beim Schreiben hängt jedes Token vom vorigen ab, das erst noch gewählt werden muss.`],
    [r`In der Praxis dauert eine Antwort viel länger, als die reine Rechenzeit vermuten lässt. Woran liegt das?`, r`Für jedes Token müssen alle Gewichte aus dem Speicher zum Rechenwerk gebracht werden. Dieses Holen dauert meistens länger als das Rechnen. Darum bearbeitet ein Chip viele Anfragen gleichzeitig: Einmal geholt, werden die Gewichte für alle benutzt.`]
  ],
  merk: [['Antwortkosten', r`\approx 2\,N_{\text{aktiv}} \text{ pro Token}`, 'Ein Drittel der Trainingskosten pro Token.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Modell hat 30 Milliarden aktive Parameter. Wie viele **Milliarden** Rechnungen braucht ein Token?`, a: 60, h: [r`$2 \cdot N$`], l: r`$2 \cdot 30 = 60$ Milliarden`, r: () => 2 * 30 },
    { id: 'n2', e: 1, q: r`Welche Tokens sind für den Anbieter am teuersten?`, o: ['gelesene', 'geschriebene', 'gespeicherte'], a: 1, h: ['Welche müssen einzeln nacheinander entstehen?'], l: 'Jedes geschriebene Token braucht einen eigenen Durchlauf durch das ganze Modell.' },
    { id: 'o33_1', q: r`Ein Modell hat 100 Milliarden aktive Parameter und schreibt 500 Tokens. Der Chip schafft $5 \cdot 10^{14}$ Rechenschritte pro Sekunde. Wie viele Sekunden reine Rechenzeit sind das?`, a: .2, tol: .002, h: [r`Pro Token $2 \cdot 10^{11}$ Schritte.`], l: r`$\frac{500 \cdot 2 \cdot 10^{11}}{5 \cdot 10^{14}} = \frac{10^{14}}{5 \cdot 10^{14}} = 0,2$ Sekunden. In Wirklichkeit dauert es viel länger, weil die Chips die meiste Zeit darauf warten, dass die Gewichte aus dem Speicher kommen. Deshalb bearbeiten sie viele Anfragen gleichzeitig.`, r: () => 500 * 2 * 1e11 / 5e14 },
    { id: 'o33_2', k: 1, q: r`Training braucht 6 Rechenschritte pro Parameter und Token, eine Antwort 2. Ein Modell mit $D = 15$ Billionen Trainings-Tokens beantwortet pro Tag 1 Billion Tokens. Nach wie vielen Tagen hat das Antworten mehr gekostet als das Training?`, a: 45, h: [r`$6 \cdot 15 = 2 \cdot 1 \cdot t$`], l: r`$t = \frac{90}{2} = 45$ Tage. Bei beliebten Modellen überholt der Betrieb das Training schnell.`, r: () => 6 * 15 / 2 }
  ]
});

einheit({
  id: '33b', v: 2, t: 'Warum Agenten so viel lesen', kurz: 'Agenten lesen viel', l: 'Ein Programm mit KI liest bei jedem Schritt den ganzen Verlauf noch einmal. Das summiert sich gewaltig.',
  p: r`Ein KI-Agent arbeitet in Schritten. Jede Zeile ist ein Schritt. Beere ist das Neue, Aprikose der alte Verlauf, der noch einmal gelesen wird.

Geh von 5 auf 10 Schritte. Verdoppelt sich die Summe?`,
  fig: {
    h: 290, s: { k: 5 }, ctl: [['k', 'Schritte', 1, 20, 1]],
    zeig: (g, s) => { const h = Math.min(26, 280 / s.k), b = Math.min(30, (g.W - 4) / s.k); for (let i = 0; i < s.k; i++) for (let j = 0; j <= i; j++) g.kasten(2 + j * b, 4 + i * h, b - 2, h - 2, { f: i === j ? 'acc' : 'apr2', rx: 2 }); },
    aus: s => `Neu: ${s.k} Pakete. Gelesen insgesamt: <big>${s.k * (s.k + 1) / 2}</big> Pakete`,
    ziel: ['Ziel: Es wird zehnmal so viel gelesen wie neu dazukommt.', s => s.k >= 19, 'Ab 19 Schritten ist das so. Bei 200 Schritten wäre es das Hundertfache.']
  },
  z: [['k', 'Zahl der Schritte'], ['m', 'wie viele Tokens in jedem Schritt neu dazukommen']],
  f: r`Im ersten Schritt liest der Agent $m$ Tokens, im zweiten $2m$, im dritten $3m$. Es ist dieselbe Treppe wie in Einheit 20b:

$$m + 2m + \dots + km = m \cdot \frac{k(k+1)}{2}$$

So kommen Milliarden Tokens zusammen, ohne dass jemand Milliarden Wörter geschrieben hätte.

**Zwei Dinge helfen:**

- Ein **Zwischenspeicher**: Der alte Verlauf muss nicht neu gerechnet werden.
- **Aufteilen**: Viele kurze Läufe lesen viel weniger als ein langer.`,
  b: r`Ein Agent macht 10 Schritte und fügt jedes Mal 200 Tokens hinzu.

1. Treppe: $\frac{10 \cdot 11}{2} = 55$
2. Mal 200: $55 \cdot 200 = 11\,000$ gelesene Tokens
3. Neu waren nur $10 \cdot 200 = 2000$.`,
  her: [
    [r`Wie viel wird mit Zwischenspeicher neu gerechnet?`, r`Nur das Neue: $k \cdot m$ Tokens. Ohne Speicher sind es $m \cdot \frac{k(k+1)}{2}$. Teilt man beides, bleibt $\frac{k+1}{2}$. Bei 200 Schritten spart der Speicher also rund das 100-Fache.`],
    [r`Welchen Nachteil hat das Aufteilen in kurze Läufe?`, r`Jeder neue Lauf fängt ohne Überblick an. Er muss manches noch einmal herausfinden. Man braucht gute Notizen, die von Lauf zu Lauf weitergegeben werden.`]
  ],
  merk: [['Agent ohne Speicher', r`m \cdot \frac{k(k+1)}{2}`, 'Gelesene Tokens nach k Schritten.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Agent macht 4 Schritte mit je 100 neuen Tokens. Wie viele Tokens liest er insgesamt, wenn er immer alles neu liest?`, a: 1000, h: [r`$100 + 200 + 300 + 400$`], l: '1000 Tokens.', r: () => 100 * (1 + 2 + 3 + 4) },
    { id: 'o33_0', g: R => { const k = [10, 20, 50, 100][ganz(R, 0, 3)], m = [200, 500, 1000, 2000][ganz(R, 0, 3)], t = m * k * (k + 1) / 2; return { q: r`Ein Agent macht ${k} Schritte und fügt jedes Mal ${m} Tokens hinzu. Wie viele Tokens liest er insgesamt, wenn er jedes Mal alles neu liest?`, a: t, tol: 1, l: r`$${m} \cdot \frac{${k} \cdot ${k + 1}}{2} = ${zahl(t, 0)}$` }; }, q: '', h: [r`$1 + 2 + \dots + k = \frac{k(k+1)}{2}$`] },
    { id: 'n2', q: r`Du verdoppelst die Zahl der Schritte. Auf ungefähr das Wievielfache wächst die gelesene Menge?`, o: ['das Doppelte', 'das Vierfache', 'das Zehnfache'], a: 1, h: [r`Es geht ungefähr nach $k^2$.`], l: r`$2^2 = 4$` },
    { id: 'o33_3', k: 1, k: 1, q: r`Ein Agent soll 100 Schritte zu je 1000 Tokens machen. Statt eines langen Laufs teilst du die Arbeit auf 5 frische Läufe zu je 20 Schritten auf. Auf wie viel Prozent sinken die gelesenen Tokens (ohne Speicher)?`, a: 20.79, tol: .15, h: [r`Ein Lauf: $1000 \cdot \frac{100 \cdot 101}{2}$. Fünf Läufe: $5 \cdot 1000 \cdot \frac{20 \cdot 21}{2}$.`], l: r`$\frac{5 \cdot 210}{5050} = \frac{1050}{5050} \approx 20,8\,\%$. Aufteilen spart fast vier Fünftel. Dafür fehlt jedem Lauf der Überblick, und er muss manches neu herausfinden.`, r: () => { let a = 0, b = 0; for (let i = 1; i <= 100; i++) a += i; for (let i = 1; i <= 20; i++) b += 5 * i; return 100 * b / a; } }
  ]
});

const LUECKE = [['Die Hauptstadt von Portugal ist …', 'Erdkunde', [['Lissabon', .93], ['Porto', .05], ['schön', .02]]], ['12 mal 12 ist …', 'Rechnen', [['144', .95], ['124', .03], ['122', .02]]], ['Sie nahm den Schirm mit, denn es …', 'Alltagswissen', [['regnete', .88], ['nieselte', .09], ['brannte', .03]]], ['The cat, auf Deutsch: Die …', 'Übersetzen', [['Katze', .96], ['Karte', .02], ['Kuh', .02]]], ['for (let i = 0; i &lt; n; …', 'Programmieren', [['i++', .94], ['i--', .04], ['n++', .02]]]];
einheit({
  v: 2, t: 'Vortraining', l: 'Monatelang nur das nächste Wort vorhersagen. Und dabei nebenbei die Welt lernen.',
  p: r`Das Modell übt nur eines: das nächste Wort vorhersagen. Blättere durch die Beispiele. Überleg jedes Mal: Was muss man **wissen**, um hier richtig zu liegen?`,
  fig: {
    h: 210, s: { i: 0, w: 1 }, knopf: [['Nächstes Beispiel', s => { s.i = (s.i + 1) % LUECKE.length; s.w++; }]],
    zeig: (g, s) => { const [t, , L] = LUECKE[s.i]; g.text(2, 32, t, { fs: g.W < 480 ? 17 : 24, se: 1 }); g.balken(L.map(([w, p], i) => [w, p, zahl(p * 100, 0) + ' %', i ? 'apr2' : 'acc']), { y: 64, h: 44, n: 96, r: 56 }); },
    aus: s => `Dafür braucht man: <big>${LUECKE[s.i][1]}</big> (die Chancen sind ausgedachte Beispiele)`,
    ziel: ['Ziel: Sieh dir alle fünf Beispiele an.', s => s.w > 4, 'Fünfmal dieselbe Aufgabe, fünfmal anderes Wissen. Genau so lernt ein Sprachmodell fast alles, was es kann.']
  },
  z: [[r`\text{GPU}`, 'ein Rechenchip, wie er auch in Grafikkarten steckt'], [r`\text{GPU-Stunde}`, 'ein solcher Chip rechnet eine Stunde lang']],
  f: r`**Vortraining** heißt: Ein Modell mit zufälligen Zahlen sagt für gewaltige Textmengen immer nur das nächste Token voraus. Genau wie dein Modell in Einheit 30, nur viel länger.

Ein gut dokumentiertes Beispiel ist DeepSeek-V3 von Ende 2024:

| | |
| Parameter | 671 Milliarden, davon 37 pro Token aktiv |
| Übungstext | 14,8 Billionen Tokens |
| Rechenzeit | 2,8 Millionen GPU-Stunden |
| Kosten laut Autoren | 5,6 Millionen Dollar |

Der Betrag gilt nur für den letzten Trainingslauf, nicht für Forschung und Fehlversuche davor. Das schreiben die Autoren selbst dazu.

**Woraus besteht der Text?** Aus Webseiten, Büchern, Programmcode und wissenschaftlichen Texten. Vorher wird aufwendig sortiert: Doppeltes, Werbung und Kaputtes fliegen raus.`,
  b: r`Ein Training braucht 240 000 GPU-Stunden. Du hast 500 Chips.

1. Stunden pro Chip: $240\,000 : 500 = 480$
2. Tage: $480 : 24 = 20$

Es dauert also 20 Tage.`,
  her: [
    [r`Warum lernt ein Modell **Fakten**, wenn es nur Wörter vorhersagt?`, r`Wissen macht die Vorhersage besser. Wer weiß, dass Lissabon die Hauptstadt ist, wird bei diesem Satz weniger überrascht. Der Gradient belohnt also alles Wissen, das beim Vorhersagen hilft.`],
    [r`Und warum erfindet es manchmal Fakten?`, r`Belohnt wird, was **wahrscheinlich klingt**. Meistens ist das auch wahr, aber nicht immer. Fehlt das Wissen, kommt trotzdem ein flüssiger Satz heraus.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Ein Training braucht 48 000 GPU-Stunden. Wie viele Stunden dauert es mit 1000 Chips?`, a: 48, h: ['Gleichmäßig verteilen.'], l: r`$48\,000 : 1000 = 48$`, r: () => 48000 / 1000 },
    { id: 'n2', e: 1, q: r`Was ist die Übungsaufgabe beim Vortraining?`, o: ['Fragen von Nutzern beantworten', 'das nächste Token vorhersagen', 'Texte nach Themen sortieren'], a: 1, h: ['Wie in Einheit 30.'], l: 'Nur das nächste Token. Fragen beantworten lernt es erst danach, in Kapitel 8.' },
    { id: 'o34_0', q: r`DeepSeek-V3: 2,788 Millionen GPU-Stunden auf 2048 GPUs. Wie viele Tage dauert das?`, a: 56.7, tol: .5, h: [r`Stunden pro GPU: $\frac{2\,788\,000}{2048}$`, 'Durch 24 teilen.'], l: r`$\frac{2\,788\,000}{2048} \approx 1361$ Stunden, das sind knapp 57 Tage.`, r: () => 2788000 / 2048 / 24 },
    { id: 'o34_1', k: 1, q: r`Prüfe die Angaben mit $C = 6ND$. Bei gemischten Experten zählen die **aktiven** Parameter: $N = 37$ Milliarden, $D = 14,8$ Billionen. $C = \dots \cdot 10^{24}$`, a: 3.29, tol: .02, h: [r`$6 \cdot 3,7 \cdot 10^{10} \cdot 1,48 \cdot 10^{13}$`], l: r`$\approx 3,3 \cdot 10^{24}$. Geteilt durch die GPU-Sekunden ($2,788 \cdot 10^6 \cdot 3600 \approx 10^{10}$) sind das rund $3,3 \cdot 10^{14}$ Schritte pro Sekunde und GPU. Das ist plausibel, die Angaben passen also zusammen.`, r: () => 6 * 37e9 * 14.8e12 / 1e24 }
  ],
  q: ['[DeepSeek-AI, DeepSeek-V3 Technical Report (2024)](https://arxiv.org/abs/2412.19437)']
});

const plan = (t, w) => t < w ? t / w : .5 * (1 + Math.cos(Math.PI * (t - w) / (1 - w)));
einheit({
  id: '34b', v: 2, t: 'Der Plan für die Lernrate', kurz: 'Lernratenplan', l: 'Erst vorsichtig, dann mutig, dann immer behutsamer. So landet man sicher im Tal.',
  p: r`Beim großen Training ist die Lernrate nicht konstant. Sie folgt einem Plan: erst **aufwärmen**, dann langsam ausklingen.

Stell die Lernrate und die Länge des Aufwärmens ein. Finde einen Plan, bei dem der Verlust weder explodiert noch zu früh stehen bleibt.`,
  fig: {
    h: 400, x: [0, 1], y: [0, 1], rand: [10, 10, 10, 10], s: { e: 1.6, w: .02 }, ctl: [['e', 'Höchste Lernrate', .1, 3, .05], ['w', 'Anteil Aufwärmen', 0, .4, .02]],
    zeig: (g, s) => { const W = g.W, H = g.H; const K = lauf34(s.e, s.w); g.text(0, 1, 'Lernrate', { dx: 6, dy: 10, c: 'mut', fs: 13 }); g.weg(Array.from({ length: 101 }, (_, i) => [i / 100, .6 + .33 * plan(i / 100, s.w) * s.e / 3]), { c: 'apr' }); g.linie(0, .6, 1, .6, { c: 'line', w: 1 }); g.text(0, .53, 'Verlust', { dx: 6, c: 'mut', fs: 13 }); g.weg(K.map((v, i) => [i / (K.length - 1), .04 + .42 * Math.min(1.12, v / K[0])]), { c: 'acc', w: 3 }); g.linie(0, .04, 1, .04, { c: 'line', w: 1 }); },
    aus: s => { const K = lauf34(s.e, s.w), v = K[K.length - 1]; return v > 8 ? 'Hinausgeflogen: Das Training ist explodiert.' : `Verlust am Ende: <big>${zahl(v, 3)}</big> (Start ${zahl(K[0], 1)})`; },
    ziel: ['Ziel: Endverlust unter 0,036', s => { const K = lauf34(s.e, s.w); return K[K.length - 1] < .036; }, 'Geschafft. Das Aufwärmen verhindert, dass die ersten, noch wilden Schritte alles zerstören.']
  },
  z: [[r`\eta_{\max}`, 'die höchste Lernrate'], ['w', 'wie lange aufgewärmt wird, als Anteil des Trainings'], ['t', 'wie weit das Training schon ist: 0 am Anfang, 1 am Ende']],
  f: r`Der Plan hat zwei Teile:

**1. Aufwärmen.** Die Lernrate steigt gleichmäßig von 0 bis zum Höchstwert, meist nur ein paar Prozent der Zeit:

$$\eta = \eta_{\max} \cdot \frac{t}{w}$$

**2. Ausklingen.** Danach sinkt sie sanft auf 0, in der Form einer halben Kosinuswelle:

| Weg durch den zweiten Teil | Anfang | halb | Ende |
| Lernrate | $\eta_{\max}$ | $\frac12 \eta_{\max}$ | 0 |

Auch das kleine Netz im Dokumentenscanner Flauve hat mit so einer Kosinus-Lernrate gelernt.`,
  b: r`Aufgewärmt wird bis $w = 0{,}2$, die höchste Lernrate ist 0,01. Wie groß ist die Lernrate bei $t = 0{,}05$?

1. $0{,}05$ liegt noch vor $0{,}2$, also Aufwärmen.
2. Anteil: $\frac{0{,}05}{0{,}2} = 0{,}25$
3. $0{,}01 \cdot 0{,}25 = 0{,}0025$`,
  her: [
    [r`Warum ist gerade der **Anfang** so heikel?`, r`Ein zufälliges Netz macht grobe Fehler, die Gradienten sind groß und ändern sich ständig. Ein zu großer Schritt wirft dann alles durcheinander, wie in Einheit 3c.`],
    [r`Und warum am Ende so klein?`, r`Jeder Stapel zeigt in eine etwas andere Richtung (Einheit 28b). Mit großen Schritten zittert man um das Tal herum. Werden die Schritte kleiner, beruhigt sich das, und man sinkt auf den Grund.`],
    [r`Für Neugierige: Wie sieht das Ausklingen als Formel aus?`, r`$$\eta = \eta_{\max} \cdot \frac12\left(1 + \cos\left(\pi \cdot \frac{t - w}{1 - w}\right)\right)$$

Am Anfang ist $\cos 0 = 1$, also $\frac12 \cdot 2 = 1$. Am Ende ist $\cos\pi = -1$, also $\frac12 \cdot 0 = 0$.`]
  ],
  merk: [['Lernratenplan', r`\eta_{\max} \cdot \tfrac12\left(1 + \cos \pi t\right)`, 'Erst aufwärmen, dann als halbe Kosinuswelle ausklingen.']],
  a: [
    { id: 'n1', e: 1, q: r`Die höchste Lernrate ist 0,004. Wie groß ist die Lernrate genau in der Mitte des Ausklingens?`, a: .002, h: ['Schau in die Tabelle.'], l: r`$\frac12 \cdot 0,004 = 0,002$`, r: () => .004 * plan(.5, 0) },
    { id: 'n2', e: 1, q: r`Aufgewärmt wird bis $w = 0,1$, die höchste Lernrate ist 1. Wie groß ist die Lernrate bei $t = 0,05$?`, a: .5, h: [r`$\frac{t}{w}$`], l: r`$\frac{0,05}{0,1} = 0,5$`, r: () => plan(.05, .1) },
    { id: 'n3', q: r`Der Verlust springt gleich in den ersten Schritten auf riesige Werte. Was probierst du zuerst?`, o: ['länger aufwärmen oder die Lernrate senken', 'die Lernrate erhöhen', 'mehr Text besorgen'], a: 0, h: ['Zu große Schritte am Anfang …'], l: 'Das Training explodiert, weil die ersten Schritte zu groß sind.' },
    { id: 'o34_2', k: 1, q: r`Aufwärmen bis $w = 0,1$, höchste Lernrate 1. Wie groß ist die Lernrate bei $t = 0,55$?`, a: .5, tol: .002, h: [r`$\frac{0,55 - 0,1}{0,9} = 0,5$`, r`$\cos\frac{\pi}{2} = 0$`], l: r`$\frac12(1 + 0) = 0,5$. Genau auf halber Strecke ist die Lernrate halb so groß.`, r: () => plan(.55, .1) },
    { id: 'o34_3', k: 1, k: 1, q: co(r`Schreib den Lernratenplan als Funktion. ~Math.cos~ und ~Math.PI~ sind da.`), code: { start: `function lernrate(t, w, max) {

}`, loesung: `function lernrate(t, w, max) {
  if (t < w) return max * t / w;
  return max * 0.5 * (1 + Math.cos(Math.PI * (t - w) / (1 - w)));
}`, tests: [['lernrate(0.05, 0.1, 2)', 1], ['lernrate(0.1, 0.1, 2)', 2], ['lernrate(0.55, 0.1, 2)', 1], ['lernrate(1, 0.1, 2)', 0]] }, h: ['`if (t < w) return …;` für das Aufwärmen.', 'Danach die Kosinusformel abschreiben, Klammer für Klammer.'], l: 'Dieser Plan gehört zu den am häufigsten benutzten überhaupt.' }
  ]
});
/* Rinne mit steiler Wand: Am Anfang ist sie steil, unterwegs wird sie flacher. Wer zu weit springt, ist draußen. */
function lauf34(e, w) { const n = 60, K = []; let x = 4, y = 1, raus = false; for (let i = 0; i <= n; i++) { const k = 1 + 2.6 * Math.exp(-i / 6); K.push(raus ? 9 : .5 * (.03 * x * x + k * y * y) + .02); const h = e * plan((i + .5) / (n + 1), w); x -= h * .03 * x; y -= h * k * y; if (Math.abs(y) > 2.5) raus = true; } return K; }

einheit({
  v: 2, t: 'Der KV-Cache', l: 'Der Trick, ohne den jeder Chat unbezahlbar wäre: nichts zweimal ausrechnen.',
  p: r`Das Modell schreibt ein Token nach dem anderen. Jedes Kästchen ist ein Blick eines Tokens (Zeile) auf ein früheres (Spalte).

Lass schreiben. **Beere** ist neue Arbeit, blass ist schon Erledigtes. Schalte den Speicher aus und vergleiche die Summen.`,
  fig: {
    h: 330, s: { n: 4, c: 1 }, ctl: [['n', 'Geschriebene Tokens', 1, 16, 1]], knopf: [['Speicher an oder aus', s => { s.c = 1 - s.c; }]],
    zeig: (g, s) => { const b = 20; for (let i = 0; i < s.n; i++) for (let j = 0; j <= i; j++) g.kasten(j * b, i * b, b - 2, b - 2, { f: !s.c || i === s.n - 1 ? 'acc' : 'apr2', o: !s.c || i === s.n - 1 ? 1 : .35 }); const x = 16 * b + 24; if (g.W - x > 150) { g.text(x, 30, 'Arbeit für dieses Token', { c: 'mut' }); g.text(x, 58, zahl(s.c ? s.n : s.n * (s.n + 1) / 2, 0) + ' Blicke', { fs: 22, se: 1, c: 'acc' }); g.text(x, 104, 'Summe bisher', { c: 'mut' }); let S = 0; for (let i = 1; i <= s.n; i++) S += s.c ? i : i * (i + 1) / 2; g.text(x, 132, zahl(S, 0) + ' Blicke', { fs: 22, se: 1 }); } },
    aus: s => { let S = 0; for (let i = 1; i <= s.n; i++) S += s.c ? i : i * (i + 1) / 2; return (s.c ? 'Speicher an: Nur die letzte Zeile ist neu.' : 'Speicher aus: Bei jedem Token wird alles neu berechnet.') + ` Summe aller Blicke: <big>${S}</big>`; }
  },
  z: [['K', 'die Schilder (Keys) aller bisherigen Wörter'], ['V', 'die Inhalte (Values) aller bisherigen Wörter']],
  f: r`Dank der Maske (Einheit 24) schaut kein Wort in die Zukunft. Schild und Inhalt eines alten Wortes ändern sich also nie mehr. Darum hebt man sie einfach auf. Dieser Speicher heißt **KV-Cache**.

Für ein neues Token bleibt dann wenig zu tun:

1. **eine** neue Frage, **ein** neues Schild, **einen** neuen Inhalt ausrechnen
2. Schild und Inhalt in den Speicher legen
3. die Frage mit allen gespeicherten Schildern vergleichen

Ohne Speicher müsste man bei jedem Token die **ganze** Treppe neu rechnen.

| Tokens | mit Speicher | ohne Speicher |
| 4 | 10 Blicke | 20 Blicke |
| 10 | 55 | 220 |
| 100 | 5050 | 171 700 |`,
  b: r`Wie viele Blicke braucht ein Text aus 3 Tokens?

1. **Mit** Speicher: $1 + 2 + 3 = 6$
2. **Ohne:** Bei Token 1 ist es 1 Blick. Bei Token 2 die ganze Treppe mit $1 + 2 = 3$. Bei Token 3 die ganze Treppe mit $1 + 2 + 3 = 6$.
3. Zusammen ohne Speicher: $1 + 3 + 6 = 10$`,
  her: [
    [r`Warum braucht man beim Schreiben mit Speicher gar keine Maske mehr?`, r`Die Zukunft steht einfach noch nicht im Speicher. Es gibt nichts, wohin man verbotenerweise schauen könnte.`],
    [r`Warum hilft der Speicher auch zwischen **verschiedenen** Anfragen?`, r`Beginnen zwei Anfragen mit genau demselben Text, dann sind auch Schilder und Inhalte genau gleich. Anbieter nutzen das als „Prompt Caching“. Ändert sich vorn aber nur ein Wort, ist ab dort alles anders. Darum gehört Festes nach vorn und Wechselndes nach hinten.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Der Speicher ist an, und das Modell schreibt gerade Token Nummer 50. Wie viele Blicke sind dafür nötig?`, a: 50, h: ['Es schaut auf alle davor und auf sich selbst.'], l: '50 Blicke.', r: () => 50 },
    { id: 'n2', e: 1, q: r`Wie viele Blicke braucht ein Text aus 5 Tokens **mit** Speicher insgesamt?`, a: 15, h: [r`$1 + 2 + 3 + 4 + 5$`], l: '15', r: () => 5 * 6 / 2 },
    { id: 'o35_2', q: r`Du schreibst jeden Tag denselben langen Text plus eine neue Frage. Wie ordnest du an, damit der Speicher möglichst viel hilft?`, o: ['Frage zuerst, dann der lange Text', 'Langer Text zuerst, dann die Frage', 'Egal, die Tokens sind ja dieselben'], a: 1, h: ['Ab welcher Stelle ist alles anders?'], l: 'Nur ein exakt gleicher **Anfang** kann wiederverwendet werden.' },
    { id: 'n3', q: r`Und wie viele Blicke braucht der Text aus 5 Tokens **ohne** Speicher?`, a: 35, h: [r`Bei jedem Token die ganze Treppe: $1 + 3 + 6 + 10 + 15$`], l: r`$1 + 3 + 6 + 10 + 15 = 35$`, r: () => { let s = 0; for (let i = 1; i <= 5; i++) s += i * (i + 1) / 2; return s; } },
    { id: 'o35_3', k: 1, k: 1, q: co(r`Schreib den Schritt mit Speicher. ~cache~ ist ein Objekt mit zwei Listen, ~cache.K~ und ~cache.V~. Häng ~k~ und ~v~ an und gib dann das Ergebnis der Attention für ~q~ zurück. ~attention(q, K, V)~ aus Einheit 23 ist da.`), code: { start: `const punkt = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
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

einheit({
  id: '35b', v: 2, t: 'Wie viel Platz braucht ein Chat?', kurz: 'Speicher pro Chat', l: 'Jedes Wort im Gespräch belegt Speicher. Du rechnest aus, wann der Chip voll ist.',
  p: r`Ein Chip hat 80 Gigabyte Speicher. Das Modell selbst belegt davon 40. Der Rest ist für Gespräche da, und jedes Gespräch braucht seinen eigenen Zwischenspeicher.

Wie viele Leute kann der Chip gleichzeitig bedienen? Was passiert bei langen Gesprächen?`,
  fig: {
    h: 120, s: { t: 4, n: 10 }, ctl: [['t', 'Länge jedes Gesprächs, in Tausend Tokens', 1, 32, 1], ['n', 'Gespräche gleichzeitig', 1, 60, 1]],
    zeig: (g, s) => { const e = s.t * .131, B = g.W - 4, p = v => v / 80 * B; g.kasten(2, 30, B, 56, { f: 'line', rx: 4 }); g.kasten(2, 30, p(40), 56, { f: 't3', rx: 4 }); g.text(12, 64, 'Modell'); for (let i = 0; i < s.n; i++) { const x = 40 + i * e; if (x >= 80) break; g.kasten(2 + p(x), 30, Math.max(.6, Math.min(p(e), B - p(x)) - 1), 56, { f: i % 2 ? 'apr' : 'acc' }); } g.text(2, 20, '80 GB', { c: 'mut', fs: 14 }); },
    aus: s => { const v = 40 + s.n * s.t * .131; return `Belegt: <big>${zahl(v, 1)} GB</big>${v > 80 ? '. Zu viel, der Chip ist voll!' : ''}`; },
    ziel: ['Ziel: 40 Gespräche gleichzeitig, und alles passt gerade noch', s => s.n >= 40 && 40 + s.n * s.t * .131 <= 80, 'Geschafft. Lange Gespräche und viele Leute gleichzeitig, beides zusammen geht nicht.']
  },
  z: [[r`n_{\text{Blöcke}}`, 'wie viele Blöcke das Modell hat'], [r`n_{\text{Köpfe}}`, 'wie viele Köpfe Schilder und Inhalte speichern'], ['d_k', 'wie viele Zahlen ein Schild hat'], [r`\text{GB}`, 'Gigabyte, eine Milliarde Byte']],
  f: r`In jedem Block speichert jeder Kopf für jedes Token ein Schild und einen Inhalt:

$$\text{Zahlen pro Token} = 2 \cdot n_{\text{Blöcke}} \cdot n_{\text{Köpfe}} \cdot d_k$$

Die 2 steht für Schild **und** Inhalt. Jede Zahl braucht meistens 2 Byte.

Bei dem offenen Modell Mixtral sind das 131 Kilobyte für **jedes einzelne Token** im Chat. Der Speicher und nicht die Rechenleistung begrenzt oft, wie viele Leute ein Chip gleichzeitig bedienen kann.

Um zu sparen, teilen sich in vielen Modellen mehrere Köpfe dieselben Schilder und Inhalte. Sie stellen dann nur noch verschiedene Fragen.`,
  b: r`Ein kleines Modell hat 10 Blöcke, 4 Köpfe und $d_k = 50$.

1. Zahlen pro Token: $2 \cdot 10 \cdot 4 \cdot 50 = 4000$
2. Bei 2 Byte pro Zahl: $8000$ Byte, also 8 Kilobyte
3. Ein Chat mit 1000 Tokens: $8$ Megabyte`,
  her: [
    [r`Wovon hängt der Speicher ab, und wovon nicht?`, r`Er wächst mit der Länge des Gesprächs, mit den Blöcken und mit den Köpfen. Das Vokabular kommt in der Formel nicht vor, das MLP auch nicht.`],
    [r`Bei Mixtral gibt es 32 Köpfe für Fragen, aber nur 8 für Schilder und Inhalte. Wie viel Speicher spart das?`, r`Gespeichert werden nur Schilder und Inhalte. $8$ statt $32$ ist ein Viertel. Der Speicher schrumpft also auf 25 %.`]
  ],
  merk: [['Größe des KV-Cache', r`2 \cdot n_{\text{Blöcke}} \cdot n_{\text{Köpfe}} \cdot d_k`, 'Zahlen pro Token. Mal Bytes, mal Textlänge.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Modell hat 4 Blöcke, 2 Köpfe und $d_k = 8$. Wie viele Zahlen speichert es pro Token?`, a: 128, h: [r`$2 \cdot 4 \cdot 2 \cdot 8$`], l: '128', r: () => 2 * 4 * 2 * 8 },
    { id: 'n2', e: 1, q: r`Ein Gespräch wird doppelt so lang. Was passiert mit dem Speicher dafür?`, o: ['Er bleibt gleich.', 'Er verdoppelt sich.', 'Er vervierfacht sich.'], a: 1, h: ['Jedes Token braucht gleich viel Platz.'], l: 'Doppelt so viele Tokens, doppelt so viel Speicher.' },
    { id: 'n3', q: r`Mixtral hat 32 Blöcke, 8 solche Köpfe und $d_k = 128$. Wie viele Zahlen speichert es pro Token?`, a: 65536, h: [r`$2 \cdot 32 \cdot 8 \cdot 128$`], l: '65 536 Zahlen, bei 2 Byte also 131 072 Byte.', r: () => 2 * 32 * 8 * 128 },
    { id: 'o35_0', k: 1, q: r`Mixtral braucht 131 072 Byte pro Token. Wie viele Gigabyte ($10^9$ Byte) belegt ein voller Kontext von 32 768 Tokens?`, a: 4.295, tol: .02, h: ['Einfach malnehmen.'], l: r`$131\,072 \cdot 32\,768 \approx 4,29 \cdot 10^9$, also 4,3 GB für ein einziges Gespräch. Der Speicher und nicht die Rechenleistung begrenzt oft, wie viele Leute ein Chip gleichzeitig bedient.`, r: () => 2 * 32 * 8 * 128 * 2 * 32768 / 1e9 }
  ]
});

const TOKW = ['der', 'function', 'Integral', 'und', '{ }', 'Goethe', '42', 'return'];
einheit({
  v: 2, t: 'Mischung von Experten', kurz: 'Experten', l: 'Ein riesiges Modell, von dem bei jedem Wort nur ein kleiner Teil arbeitet.',
  p: r`Ein **Router** (ein Wegweiser) entscheidet für jedes Token, welche Experten rechnen. Tipp auf ein Token und beobachte, wer angesprungen wird.

Erhöhe dann die Zahl der aktiven Experten. Was gewinnst du, was bezahlst du?`,
  fig: {
    h: 330, s: { i: 1, k: 2 }, ctl: [['k', 'Aktive Experten', 1, 8, 1]], tipp: (s, x, y) => { if (y < 60) s.i = Math.max(0, Math.min(7, Math.floor(x / s.b))); },
    zeig: (g, s) => { s.b = g.W / 8; TOKW.forEach((t, i) => { g.kasten(i * s.b + 2, 8, s.b - 4, 38, { f: i === s.i ? 'acc' : 't3' }); g.text(i * s.b + s.b / 2, 32, t, { a: 'middle', fs: g.W < 600 ? 11 : 15, c: i === s.i ? 'w' : 'ink' }); }); const z = Array.from({ length: 8 }, (_, e) => 2.6 * Math.sin((s.i + 1) * (e + 1.3) * 1.7) + 1), o = [...z.keys()].sort((a, b) => z[b] - z[a]).slice(0, s.k), p = soft(o.map(e => z[e])); for (let e = 0; e < 8; e++) { const n = o.indexOf(e), x = e * s.b + s.b / 2; if (n >= 0) g.linie(s.i * s.b + s.b / 2, 46, x, 170, { c: 'acc', w: 1 + 9 * p[n] }); g.kasten(e * s.b + 4, 170, s.b - 8, 92, { f: n >= 0 ? 't1' : 'line', o: n >= 0 ? 1 : .5 }); g.text(x, 208, g.W < 600 ? e + 1 : 'Experte ' + (e + 1), { a: 'middle', fs: 14, c: n >= 0 ? 'ink' : 'mut' }); if (n >= 0) g.text(x, 240, zahl(100 * p[n], 0) + ' %', { a: 'middle', c: 'acc', b: 1 }); } },
    aus: s => `Gerechnet wird mit <big>${zahl(100 * s.k / 8, 0)} %</big> der Experten-Parameter, gespeichert werden immer 100 %.`
  },
  z: [['k', 'wie viele Experten pro Token arbeiten'], ['g_i', 'das Gewicht von Experte i, also wie stark sein Ergebnis zählt']],
  f: r`Der größte Teil eines Blocks ist das MLP, das „Nachdenken“ (Einheit 26b). Statt eines MLPs kann man **viele** einbauen, die Experten. Für jedes Token arbeiten aber nur wenige davon:

1. Der Router gibt jedem Experten eine Punktzahl (Skalarprodukt).
2. Nur die besten $k$ bleiben übrig, alle anderen bekommen $-\infty$.
3. Softmax macht daraus Gewichte $g_i$.
4. Die Ergebnisse werden damit gemischt, wie bei der Attention.

So kann ein Modell sehr viel **wissen**, aber bei jedem Wort wenig **rechnen**:

| Modell | Parameter gesamt | aktiv pro Token |
| Mixtral | 47 Milliarden | 13 Milliarden |
| DeepSeek-V3 | 671 Milliarden | 37 Milliarden |

Der Preis ist Speicher, denn alle Experten müssen bereitliegen.`,
  b: r`Vier Experten bekommen die Punkte 2, 5, 1 und 5. Es sollen $k = 2$ arbeiten.

1. Die besten zwei sind Nummer 2 und Nummer 4.
2. Die anderen bekommen $-\infty$, also Gewicht 0.
3. Beide haben 5 Punkte, also teilen sie sich die Arbeit: Gewichte $0;\ 0{,}5;\ 0;\ 0{,}5$`,
  her: [
    [r`Sind die Experten nach Fächern sortiert, also einer für Mathe und einer für Geschichte?`, r`Meistens nicht. Die Autoren von Mixtral fanden kein solches Muster nach Themen. Eher sortiert sich etwas nach der Art der Tokens, zum Beispiel Satzzeichen oder Programmcode.`],
    [r`Was geht schief, wenn ein Experte am Anfang zufällig etwas besser ist?`, r`Er wird öfter gewählt, bekommt mehr Übung, wird noch besser und noch öfter gewählt. Am Ende macht einer alles. Darum bestraft man beim Training, wenn die Arbeit sehr ungleich verteilt ist.`]
  ],
  merk: [['Mischung von Experten', r`\vec y = \sum_{i \in \text{Top}_k} g_i \cdot \text{MLP}_i(\vec x)`, 'Viele Parameter speichern, wenige benutzen.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Modell hat 16 gleich große Experten, 4 davon arbeiten. Wie viel Prozent der Experten-Parameter rechnen pro Token mit?`, a: 25, h: [r`$\frac{4}{16}$`], l: '25 %', r: () => 100 * 4 / 16 },
    { id: 'n2', e: 1, q: r`Die Punkte sind 3, 1, 4 und 2. Zwei Experten sollen arbeiten. Welche?`, o: ['Nummer 1 und 3', 'Nummer 2 und 4', 'Nummer 3 und 4'], a: 0, h: ['Die zwei größten Punktzahlen.'], l: 'Nummer 3 hat 4 Punkte, Nummer 1 hat 3 Punkte.' },
    { id: 'o36_1', q: r`Die Routerpunkte sind $(1;\ 3;\ 0;\ 3)$ und $k = 2$. Welche vier Gewichte $g_i$ entstehen?`, a: [0, .5, 0, .5], tol: .002, h: [r`Alles außer den zwei größten wird $-\infty$.`], l: 'Die beiden gleich starken Experten teilen sich die Arbeit, die anderen bekommen genau 0.', r: () => soft([-1e9, 3, -1e9, 3]) },
    { id: 'o36_2', q: r`Warum lohnt sich MoE auf einem einzelnen Handy oft **nicht**?`, o: ['Handys können keinen Softmax.', 'Alle Experten müssen in den Speicher passen, auch die untätigen.', 'MoE braucht immer mehr Rechenschritte.'], a: 1, h: ['Was ist bei einem Handy knapper, Speicher oder Rechenleistung?'], l: 'Bei vielen gleichzeitigen Anfragen im Rechenzentrum sind alle Experten ständig beschäftigt. Bei einem einzelnen Nutzer liegen die meisten herum und belegen Platz.' },
    { id: 'o36_0', k: 1, q: r`Mixtral: 47 Milliarden Parameter gesamt, 13 aktiv, 2 von 8 Experten. Der Rest (Attention, Embedding) ist immer aktiv. Wie viele Milliarden hat **ein** Satz Experten-MLPs, also ein Achtel aller Experten? (Eine Nachkommastelle)`, a: 5.67, tol: .08, h: [r`Rest $r$, ein Achtel $e$: $r + 8e = 47$ und $r + 2e = 13$.`, 'Die Gleichungen voneinander abziehen.'], l: r`$6e = 34$, also $e \approx 5,7$ und $r \approx 1,7$ Milliarden. Fast das ganze Modell besteht aus Experten.`, r: () => (47 - 13) / 6 },
    { id: 'o36_3', k: 1, k: 1, q: co(r`Schreib den Router: ~route(z, k)~ bekommt die Punkte und gibt die Gewichte zurück, 0 für alle nicht gewählten. Bei Gleichstand gewinnt der vordere Experte.`), code: { start: `const softmax = z => { const m = Math.max(...z); const e = z.map(v => Math.exp(v - m)); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };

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
  v: 2, t: 'Kleiner machen durch Runden', kurz: 'Quantisierung', l: 'Wie ein Modell, das ein Rechenzentrum brauchte, auf ein Tablet passt.',
  p: r`Die Kurve zeigt, wie sich die Gewichte eines Netzes verteilen. Bei $b$ Bit gibt es nur $2^b$ erlaubte Werte, die Striche. Jedes Gewicht springt auf den nächsten.

Verringere die Bits. Ab wann wird der Fehler deutlich? Und was passiert mit dem Fehler, wenn du ein Bit wegnimmst?`,
  fig: {
    h: 300, x: [-3.2, 3.2], y: [0, 1.15], rand: [12, 12, 12, 34], s: { b: 3 }, ctl: [['b', 'Bits pro Gewicht', 1, 8, 1]],
    zeig: (g, s) => { g.skala([-3, -2, -1, 0, 1, 2, 3]); g.linie(-3.2, 0, 3.2, 0, { c: 'mut', w: 1 }); const n = 2 ** s.b, D = 6 / n, H = Array(n).fill(0); QW.forEach(v => { H[Math.min(n - 1, Math.floor((v + 3) / D))]++; }); for (let i = 0; i < n; i++) { const h = H[i] / 400 / D / .44; g.kasten(-3 + i * D, 0, D * .96, Math.min(1.1, h), { f: 't1' }); g.linie(-3 + (i + .5) * D, 0, -3 + (i + .5) * D, Math.min(1.1, h), { c: 'acc', w: s.b > 6 ? 1 : 2 }); } g.kurve(x => Math.exp(-x * x / 2) * .907, { c: 'ink', w: 2 }); },
    aus: s => { let e = 0; for (const v of QW) e += (v - quant(v, s.b)) ** 2; return `${2 ** s.b} Werte, typischer Fehler <big>${zahl(Math.sqrt(e / 400), 4)}</big>, Modell mit 70 Milliarden Parametern: ${zahl(70 * s.b / 8, 0)} GB`; },
    ziel: ['Ziel: Das 70-Milliarden-Modell soll in 40 GB passen, der Fehler aber unter 0,12 bleiben.', s => s.b === 4, 'Geschafft: 4 Bit, 35 GB. Genau diese Stufe ist in der Praxis sehr beliebt.']
  },
  z: [['b', 'Bits pro Gewicht. Ein Bit ist eine 0 oder eine 1'], ['2^b', 'so viele verschiedene Werte sind damit möglich'], [r`\Delta`, 'Delta, der Abstand zwischen zwei erlaubten Werten'], ['B', 'die Breite des ganzen Wertebereichs']],
  f: r`Jedes Gewicht ist eine Zahl, und jede Zahl braucht Speicher. Trainiert wird meist mit 16 Bit pro Zahl. Zum Benutzen reichen oft 8 oder sogar 4. Das grobe Runden heißt **Quantisierung**.

**Speicher:** 8 Bit sind 1 Byte.

$$\text{Gigabyte} = \text{Milliarden Parameter} \cdot \frac{b}{8}$$

**Abstand der erlaubten Werte:** Mit $b$ Bit gibt es $2^b$ Werte, verteilt auf die Breite $B$.

$$\Delta = \frac{B}{2^b}$$

Jedes Bit weniger **verdoppelt** den Abstand und damit den typischen Fehler.`,
  b: r`Die Gewichte liegen zwischen $-1$ und $1$, und du hast 2 Bit.

1. Breite: $B = 2$
2. Zahl der Werte: $2^2 = 4$
3. Abstand: $\Delta = \frac24 = 0{,}5$
4. Es gibt vier Fächer. Jedes Gewicht springt in die Mitte seines Fachs, also auf $-0{,}75$, $-0{,}25$, $0{,}25$ oder $0{,}75$.`,
  her: [
    [r`Warum halbiert jedes zusätzliche Bit den Fehler?`, r`Ein Bit mehr verdoppelt die Zahl der erlaubten Werte: $2^{b+1} = 2 \cdot 2^b$. Doppelt so viele Werte auf derselben Breite liegen halb so weit auseinander.`],
    [r`Warum funktioniert ein Netz mit so grob gerundeten Zahlen überhaupt noch?`, r`Ein Skalarprodukt addiert sehr viele Produkte. Manche Gewichte wurden aufgerundet, andere abgerundet. Beim Addieren heben sich diese Fehler zum großen Teil auf. Je breiter das Netz, desto besser klappt das.`]
  ],
  merk: [['Speicher eines Modells', r`\text{GB} = N \cdot \frac{b}{8}`, 'N in Milliarden Parametern, b Bits pro Gewicht.'], ['Quantisierung', r`\Delta = \frac{B}{2^b}`, 'Ein Bit weniger verdoppelt den Abstand der Werte.']],
  a: [
    { id: 'n1', e: 1, q: r`Wie viele verschiedene Werte sind mit 3 Bit möglich?`, a: 8, h: [r`$2^3$`], l: r`$2 \cdot 2 \cdot 2 = 8$`, r: () => 2 ** 3 },
    { id: 'o37_0', e: 1, g: R => { const N = [7, 13, 34, 70, 405][ganz(R, 0, 4)], b = [4, 8, 16][ganz(R, 0, 2)]; return { q: r`Wie viele Gigabyte braucht ein Modell mit ${N} Milliarden Parametern bei ${b} Bit? (8 Bit sind 1 Byte)`, a: N * b / 8, l: r`$${N} \cdot \frac{${b}}{8} = ${zahl(N * b / 8, 1)}$ GB` }; }, q: '', h: ['Bits durch 8 ergibt Bytes. Milliarden Bytes sind Gigabyte.'] },
    { id: 'o37_2', q: r`Runde ein Gewicht selbst: Wertebereich $-1$ bis $1$, 2 Bit, also vier gleich breite Fächer. Jeder Wert springt in die **Mitte** seines Fachs. Wohin springt $0,3$?`, a: .25, h: [r`$\Delta = \frac{2}{4} = 0,5$. Die Fächer: $-1$ bis $-0,5$, $-0,5$ bis $0$, …`], l: r`$0,3$ liegt im Fach von $0$ bis $0,5$, dessen Mitte ist $0,25$.`, r: () => (Math.floor((.3 + 1) / .5) + .5) * .5 - 1 },
    { id: 'n2', q: r`Ein Tablet hat 6 GB Speicher frei. Welches Modell passt bei 4 Bit gerade noch hinein?`, o: ['7 Milliarden Parameter', '13 Milliarden Parameter', '70 Milliarden Parameter'], a: 0, h: ['4 Bit sind ein halbes Byte.'], l: '7 Milliarden brauchen 3,5 GB. 13 Milliarden brauchen 6,5 GB, das ist schon zu viel.' },
    { id: 'n3', k: 1, q: r`Der typische Rundungsfehler ist $\frac{\Delta}{\sqrt{12}}$. Die Gewichte liegen zwischen $-1$ und $1$, und du hast 8 Bit. Wie groß ist er? (Vier Nachkommastellen)`, a: .00226, tol: .00006, h: [r`$\Delta = \frac{2}{256}$`, r`$\sqrt{12} \approx 3,46$`], l: r`$\frac{0,0078}{3,46} \approx 0,0023$`, r: () => 2 / 256 / Math.sqrt(12) }
  ]
});

const LEHR = [['Matte', 3], ['Couch', 2.4], ['Bank', 1.5], ['Wolke', -1]];
einheit({
  id: '37b', v: 2, t: 'Vom Lehrer lernen', kurz: 'Destillation', l: 'Ein kleines Modell schaut einem großen beim Vorhersagen zu und lernt dabei mehr als aus Texten.',
  p: r`„Die Katze liegt auf der …“ Oben siehst du, was ein großes Modell, der **Lehrer**, für jedes Wort hält.

Erhöhe die Temperatur. Was erfährt der Schüler dann über „Couch“ und „Bank“, das er aus dem Text allein nie erfahren würde?`,
  fig: {
    h: 190, s: { T: 1 }, ctl: [['T', 'Temperatur', .2, 4, .1]],
    zeig: (g, s) => { const p = soft(LEHR.map(x => x[1]), s.T); g.balken(LEHR.map(([t], i) => [t, p[i], zahl(p[i] * 100, 1) + ' %', i ? 'apr2' : 'acc']), { y: 6, h: 44, n: 70, r: 66 }); },
    aus: s => { const p = soft(LEHR.map(x => x[1]), s.T); return `Im Text stand nur: „Matte“. Der Lehrer verrät zusätzlich: Couch ist ${zahl(p[1] / p[3], 0)}-mal so passend wie Wolke.`; },
    ziel: ['Ziel: „Matte“ bekommt weniger als 40 %.', s => soft(LEHR.map(x => x[1]), s.T)[0] < .4, 'So weich gemacht werden auch kleine Unterschiede sichtbar, und der Schüler kann daraus lernen.']
  },
  z: [[r`p_{\text{Lehrer}}`, 'die Chancen, die das große Modell ausgibt'], [r`p_{\text{Schüler}}`, 'die Chancen, die das kleine Modell ausgibt'], [r`\text{KL}`, 'der Abstand aus Einheit 30c']],
  f: r`Beim normalen Training erfährt ein Modell pro Stelle nur eines: „Das richtige Wort war Matte.“

Bei der **Destillation** bekommt der Schüler viel mehr zu sehen, nämlich **alle** Chancen des Lehrers: Matte 55 %, Couch 30 %, Bank 12 %. Daraus lernt er auch, dass Couch gut gepasst hätte und Wolke nicht.

Der Schüler soll dieselben Chancen ausgeben. Man macht also den Abstand klein:

$$L = \text{KL}(p_{\text{Lehrer}} \,\|\, p_{\text{Schüler}})$$

Oft erhöht man dabei die Temperatur, damit auch kleine Chancen gut sichtbar werden.`,
  b: r`Lehrer: 60 %, 40 %. Schüler: 50 %, 50 %. In welche Richtung lernt der Schüler?

Der Gradient ist wieder „geglaubt minus richtig“, nur steht jetzt der Lehrer für „richtig“:

1. Erstes Wort: $0{,}5 - 0{,}6 = -0{,}1$, also Punktzahl **hoch**
2. Zweites Wort: $0{,}5 - 0{,}4 = +0{,}1$, also Punktzahl **runter**`,
  her: [
    [r`Warum braucht der Schüler weniger Text als der Lehrer damals?`, r`Jede einzelne Stelle verrät ihm viel mehr: nicht ein Wort, sondern die Bewertung aller Wörter. Er muss Ähnlichkeiten nicht mühsam selbst herausfinden.`],
    [r`Darf man einfach jedes fremde Modell als Lehrer benutzen?`, r`Technisch geht das oft, rechtlich nicht immer. Viele Anbieter verbieten in ihren Nutzungsbedingungen, mit ihren Antworten Konkurrenzmodelle zu trainieren. Vorher nachlesen gehört dazu.`]
  ],
  merk: [['Destillation', r`\text{KL}(p_{\text{Lehrer}} \| p_{\text{Schüler}})`, 'Der Schüler lernt alle Chancen des Lehrers.']],
  a: [
    { id: 'n1', e: 1, q: r`Was bekommt der Schüler zu sehen, das im Text nicht steht?`, o: ['die Gewichte des Lehrers', 'die Chancen aller Wörter', 'die Namen der Autoren'], a: 1, h: ['Nicht nur das eine richtige Wort, sondern …'], l: 'Die ganze Verteilung über alle Wörter.' },
    { id: 'n2', e: 1, q: r`Der Lehrer gibt einem Wort 0,3, der Schüler 0,8. Wie groß ist „geglaubt minus richtig“?`, a: .5, h: ['Schüler minus Lehrer.'], l: r`$0,8 - 0,3 = 0,5$. Positiv, also muss die Punktzahl runter.`, r: () => .8 - .3 },
    { id: 'n3', q: r`Lehrer und Schüler geben genau dieselben Chancen aus. Wie groß ist der Verlust?`, a: 0, h: ['Wann ist KL null?'], l: 'Null. Der Schüler kann hier nichts mehr lernen.', r: () => klm(.3, .3) },
    { id: 'o37_3', k: 1, k: 1, q: r`Lehrer: $(0,7;\ 0,2;\ 0,1)$ bei Temperatur 1. Welche Wahrscheinlichkeit hat das erste Wort, wenn man mit Temperatur 2 weicher macht? (Tipp: Temperatur 2 heißt Wurzel ziehen.)`, a: .5229, tol: .003, h: [r`$e^{z/2} = \sqrt{e^z}$, also wird $p_i$ zu $\sqrt{p_i}$, danach neu durch die Summe teilen.`, r`$\sqrt{0,7} \approx 0,837$, $\sqrt{0,2} \approx 0,447$, $\sqrt{0,1} \approx 0,316$`], l: r`$\frac{0,837}{0,837 + 0,447 + 0,316} \approx 0,523$. Die unwahrscheinlichen Wörter treten deutlicher hervor.`, r: () => soft([.7, .2, .1].map(Math.log), 2)[0] }
  ],
  q: ['[Hinton, Vinyals, Dean, Distilling the Knowledge in a Neural Network (2015)](https://arxiv.org/abs/1503.02531)']
});
