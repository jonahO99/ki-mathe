kapitel(5, 'Wie ein Sprachmodell rechnet');

const bpeStart = () => ({ w: ['der', 'der', 'der', 'dieser', 'dieser', 'jeder', 'jeder', 'lieder', 'feder', 'leder'].map(t => [...t]), n: 0, letzte: '' });
const bpePaare = W => { const m = new Map(); for (const w of W) for (let i = 0; i + 1 < w.length; i++) { const k = w[i] + '|' + w[i + 1]; m.set(k, (m.get(k) || 0) + 1); } return [...m].sort((a, b) => b[1] - a[1]); };
einheit({
  v: 2, t: 'Text wird zu Tokens', kurz: 'Tokens', l: 'Ein Modell liest weder Buchstaben noch Wörter, sondern Stücke dazwischen. Welche das sind, lernt es durch Zählen.',
  p: r`Oben steht ein winziger Übungstext, in Buchstaben zerlegt. Unten siehst du, welche Nachbarn am häufigsten nebeneinander stehen.

Drück mehrmals auf „Häufigstes Paar verschmelzen“. Welches Stück entsteht zuerst, und warum gerade dieses?`,
  fig: {
    h: 330, s: bpeStart(), knopf: [['Häufigstes Paar verschmelzen', s => { const p = bpePaare(s.w)[0]; if (!p || p[1] < 2) return; const [a, b] = p[0].split('|'); s.w = s.w.map(w => { const o = []; for (let i = 0; i < w.length; i++) if (w[i] === a && w[i + 1] === b) { o.push(a + b); i++; } else o.push(w[i]); return o; }); s.n++; s.letzte = a + b; }], ['Von vorn', s => Object.assign(s, bpeStart())]],
    zeig: (g, s) => { let x = 4, y = 6; for (const w of s.w) { const b = w.reduce((q, t) => q + 16 + t.length * 11, 0); if (x + b > g.W - 4) { x = 4; y += 52; } for (const t of w) { const q = 14 + t.length * 11; g.kasten(x, y, q, 36, { f: t === s.letzte ? 'acc' : t.length > 1 ? 't1' : 't3' }); g.text(x + q / 2, y + 24, t, { a: 'middle', c: t === s.letzte ? 'w' : 'ink' }); x += q + 2; } x += 16; } const P = bpePaare(s.w).slice(0, 4); g.text(4, 212, 'Häufigste Nachbarn', { c: 'mut' }); g.balken(P.map(([k, n], i) => [k.replace('|', ' + '), n / 12, n + '-mal', i ? 'apr2' : 'acc']), { y: 222, h: 26, n: 110, r: 70 }); },
    aus: s => `${s.w.flat().length} Tokens, davon ${new Set(s.w.flat()).size} verschiedene, nach ${s.n} Verschmelzungen`,
    ziel: ['Ziel: den Text auf höchstens 20 Tokens zusammenschrumpfen', s => s.w.flat().length <= 20, 'Geschafft. Häufige Wörter sind jetzt ein einziges Stück, seltene bestehen aus mehreren.']
  },
  z: [[r`\text{Token}`, 'ein Textstück, mit dem das Modell arbeitet: ein Zeichen, eine Silbe oder ein ganzes Wort'], [r`\text{Vokabular}`, 'die Liste aller Tokens, die das Modell kennt']],
  f: r`Computer rechnen mit Zahlen, nicht mit Text. Also wird Text zuerst in Stücke zerlegt, und jedes Stück bekommt eine Nummer. So ein Stück heißt **Token**.

Die Stücke findet man durch Zählen. Das Verfahren heißt **Byte Pair Encoding**, kurz BPE:

1. Beginne mit einzelnen Zeichen.
2. Suche das Nachbarpaar, das am häufigsten vorkommt.
3. Mach daraus ein neues Token.
4. Wiederhole das, bis du genug Tokens hast.

Jedes Verschmelzen bringt genau **ein** neues Token ins Vokabular. Der Computer startet mit 256 Grundzeichen, also gilt:

$$\text{Größe des Vokabulars} = 256 + \text{Zahl der Verschmelzungen}$$`,
  b: r`Welches Paar verschmilzt BPE in „lalalu“ zuerst?

1. Alle Nachbarn aufschreiben: la, al, la, al, lu
2. Zählen: la 2-mal, al 2-mal, lu 1-mal
3. la und al stehen gleichauf. Man nimmt dann einfach das erste: **la**
4. Aus l, a, l, a, l, u wird la, la, l, u. Statt 6 Tokens sind es nur noch 4.`,
  her: [
    [r`Warum nimmt man nicht einfach **ganze Wörter** als Tokens?`, r`Weil es unendlich viele gibt: Namen, Tippfehler, neue Wörter, lange Zusammensetzungen. Ein unbekanntes Wort könnte das Modell weder lesen noch schreiben. Mit BPE lässt sich jeder Text zerlegen, notfalls in einzelne Zeichen.`],
    [r`Und warum gerade das **häufigste** Paar?`, r`Jedes Mal, wenn das Paar vorkommt, werden aus zwei Tokens eins. Das häufigste Paar macht den Text also am stärksten kürzer.`],
    [r`Warum können Chatbots manchmal nicht richtig zählen, wie viele „r“ in einem Wort stecken?`, r`Sie sehen die Buchstaben gar nicht. „Unglaublich“ kommt bei ihnen zum Beispiel als drei Nummern an. Welche Buchstaben darin stecken, müssen sie auswendig wissen.`]
  ],
  merk: [['Byte Pair Encoding', r`|V| = 256 + \text{Verschmelzungen}`, 'Häufigstes Nachbarpaar wird zum neuen Token. |V| ist die Größe des Vokabulars.']],
  a: [
    { id: 'n1', e: 1, q: r`„der Hund“ wird in die Tokens „der“, „ Hu“ und „nd“ zerlegt. Wie viele Zahlen bekommt das Modell zu sehen?`, a: 3, h: ['Jedes Token bekommt genau eine Nummer.'], l: 'Drei Tokens, also drei Nummern.', r: () => ['der', ' Hu', 'nd'].length },
    { id: 'o20_0', e: 1, g: R => { const w = ['banane', 'mississippi', 'papaya', 'kokosnuss', 'ananas'][ganz(R, 0, 4)], m = {}; for (let i = 0; i + 1 < w.length; i++) { const k = w.slice(i, i + 2); m[k] = (m[k] || 0) + 1; } const x = Math.max(...Object.values(m)), P = Object.keys(m).filter(k => m[k] === x); return { q: r`Wie oft kommt das häufigste Nachbarpaar in „${w}“ vor?`, a: x, l: r`${x}-mal, nämlich ${P.map(p => '„' + p + '“').join(' und ')}.` }; }, q: '', h: ['Schieb ein Fenster der Breite 2 über das Wort und führ eine Strichliste.'] },
    { id: 'n2', q: r`Der Text ist a, b, a, b, c. Du verschmilzt das Paar „ab“ überall. Wie viele Tokens hat der Text danach?`, a: 3, h: ['Schreib den Text neu auf, mit ab als einem Stück.'], l: 'ab, ab, c: Das sind 3 Tokens.', r: () => 'ababc'.replace(/ab/g, 'X').length },
    { id: 'o20_1', q: r`Ein Tokenizer beginnt mit 256 Bytes und endet bei 50 256 normalen Tokens. Wie viele Verschmelzungen hat er gelernt?`, a: 50000, h: ['Jede Verschmelzung fügt genau ein neues Token hinzu.'], l: r`$50\,256 - 256 = 50\,000$. So groß ist das Vokabular von GPT-2, dazu kommt noch ein Sonderzeichen für „Textende“.`, r: () => 50256 - 256 },
    { id: 'o20_2', k: 1, q: co(r`Schreib die wichtigste Zeile von BPE: Zähl, wie oft das Paar ~a~, ~b~ in der Liste ~t~ direkt nebeneinander steht. ~&&~ heißt „und“, ~===~ heißt „ist gleich“.`), code: { start: `function zaehlePaar(t, a, b) {
  let n = 0;
  for (let i = 0; i < t.length - 1; i++) {
    if (___ && ___) n = n + 1;
  }
  return n;
}`, loesung: `function zaehlePaar(t, a, b) {
  let n = 0;
  for (let i = 0; i < t.length - 1; i++) {
    if (t[i] === a && t[i + 1] === b) n = n + 1;
  }
  return n;
}`, tests: [["zaehlePaar(['d','e','r','d','e'], 'd', 'e')", 2], ["zaehlePaar(['a','b','c'], 'b', 'a')", 0]] }, h: ['Das Token an Stelle i heißt `t[i]`. Wie heißt sein rechter Nachbar?'], l: 'Die Schleife hört eine Stelle früher auf (`t.length - 1`), weil das letzte Token keinen rechten Nachbarn hat.' }
  ],
  q: ['[Sennrich u. a., Neural Machine Translation of Rare Words with Subword Units (2016)](https://arxiv.org/abs/1508.07909)']
});

einheit({
  id: '20b', v: 2, t: 'Warum Länge teuer ist', kurz: 'Länge kostet', l: 'Jedes Token wird mit allen früheren verglichen. Das wächst schneller, als man denkt.',
  p: r`Ein Text hat 24 Buchstaben. Stell ein, wie viele Buchstaben in ein Token passen. Jedes Kästchen ist ein Vergleich: Ein Token (Zeile) schaut auf sich selbst und alle Tokens davor.

Wie viele Vergleiche sparst du, wenn die Tokens doppelt so lang sind?`,
  fig: {
    h: 320, s: { c: 1 }, ctl: [['c', 'Buchstaben pro Token', 1, 6, 1]],
    zeig: (g, s) => { const n = Math.ceil(24 / s.c), b = Math.min((g.W - 10) / n, 300 / n, 46), x = (g.W - n * b) / 2; for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) g.kasten(x + j * b, 8 + i * b, b - 1.5, b - 1.5, { f: i === j ? 'apr' : 'acc', o: i === j ? 1 : .75, rx: 2 }); },
    aus: s => { const n = Math.ceil(24 / s.c); return `${n} Tokens, <big>${n * (n + 1) / 2}</big> Vergleiche`; },
    ziel: ['Ziel: weniger als 40 Vergleiche', s => { const n = Math.ceil(24 / s.c); return n * (n + 1) / 2 < 40; }, 'Geschafft. Aus 300 Vergleichen wurden 36, nur weil die Tokens länger sind.']
  },
  z: [['n', 'wie viele Tokens der Text hat']],
  f: r`Später siehst du: Jedes Token schaut auf sich selbst und auf alle davor. Das erste macht 1 Vergleich, das zweite 2, das dritte 3 und so weiter. Zusammen sind das

$$1 + 2 + 3 + \dots + n = \frac{n(n+1)}{2}$$

Bei großen $n$ ist das ungefähr die Hälfte von $n^2$:

| Tokens | 10 | 100 | 1000 |
| Vergleiche | 55 | 5050 | 500 500 |

**Merksatz: doppelt so lang heißt etwa viermal so viel Arbeit.**`,
  b: r`Ein Text hat 6 Tokens. Wie viele Vergleiche sind das?

1. Einsetzen: $\frac{6 \cdot 7}{2}$
2. Ausrechnen: $\frac{42}{2} = 21$
3. Probe: $1 + 2 + 3 + 4 + 5 + 6 = 21$`,
  her: [
    [r`Woher kommt die Formel $\frac{n(n+1)}{2}$? Schau dir die Treppe in der Grafik an.`, r`Leg zwei gleiche Treppen aneinander, eine davon umgedreht. Zusammen ergeben sie ein Rechteck mit $n$ Zeilen und $n + 1$ Spalten. Das sind $n(n+1)$ Kästchen, und die Hälfte davon gehört zu einer Treppe.`],
    [r`Warum nimmt man dann nicht einzelne Buchstaben als Tokens?`, r`Weil die Texte dann viel länger werden. Hat ein Token im Schnitt 4 Buchstaben, dann ist $n$ bei Buchstaben 4-mal so groß. Die Arbeit ist etwa $4^2 = 16$-mal so groß.`]
  ],
  a: [
    { id: 'n1', e: 1, g: R => { const n = ganz(R, 3, 9); return { q: r`Ein Text hat ${n} Tokens. Wie viele Vergleiche sind das?`, a: n * (n + 1) / 2, l: r`$\frac{${n} \cdot ${n + 1}}{2} = ${n * (n + 1) / 2}$` }; }, q: '', h: [r`Setz in $\frac{n(n+1)}{2}$ ein.`] },
    { id: 'n2', e: 1, q: r`Ein Text wird **dreimal** so lang. Auf ungefähr das Wievielfache wächst die Arbeit?`, a: 9, h: [r`Es geht nach $n^2$.`], l: r`$3^2 = 9$`, r: () => Math.round((3e6 * (3e6 + 1)) / (1e6 * (1e6 + 1))) },
    { id: 'n3', q: r`Ein Chatbot hat 1000 Tokens gelesen. Du schickst noch ein Token hinterher. Wie viele **neue** Vergleiche kommen dazu?`, a: 1001, h: ['Das neue Token ist Nummer 1001. Worauf schaut es?'], l: 'Es schaut auf alle 1000 davor und auf sich selbst: 1001.', r: () => 1001 * 1002 / 2 - 1000 * 1001 / 2 },
    { id: 'o20_3', k: 1, k: 1, q: r`Ein Text hat 1200 Tokens. Ein besserer Tokenizer braucht für denselben Text nur 900. Auf wie viel Prozent sinkt die Zahl der Vergleiche $\frac{n(n+1)}{2}$ ungefähr?`, a: 56.3, tol: .5, h: [r`Für große $n$ ist $\frac{n(n+1)}{2} \approx \frac{n^2}{2}$.`, r`$\left(\frac{900}{1200}\right)^2$`], l: r`$0,75^2 = 0,5625$, also auf gut 56 %. Ein Viertel weniger Tokens spart fast die Hälfte der Vergleiche.`, r: () => 100 * (900 * 901) / (1200 * 1201) }
  ]
});

const WO = { König: [3.2, 2.9], Königin: [1.3, 3.2], Mann: [3, .9], Frau: [1.1, 1.2], Hund: [-2.6, 1.1], Katze: [-3.1, .5], Paris: [-1.2, -2.6], Berlin: [-.5, -3], Auto: [2.7, -2.4], Fahrrad: [2.1, -3] };
einheit({
  v: 2, t: 'Embeddings: Bedeutung als Ort', kurz: 'Embeddings', l: 'Aus einer Tokennummer wird ein Vektor. Seine Richtung trägt die Bedeutung.',
  p: r`Jedes Wort ist ein Punkt auf einer Karte. Zieh den **Beere-Punkt** herum: Unten steht, welches Wort am ähnlichsten ist, gemessen am Winkel.

Der Pfeil in Aprikose ist immer $\text{König} - \text{Mann}$, angehängt an deinen Punkt. Leg deinen Punkt genau auf „Frau“. Wo landet der Pfeil?`,
  fig: {
    gleich: 1, h: 430, x: [-4.4, 4.8], y: [-3.8, 4.4], s: { p: [-1, 1] }, zieh: [[s => s.p, (s, x, y) => { s.p = [x, y]; }]],
    zeig: (g, s) => { g.gitter(); g.achsen(); for (const [w, [x, y]] of Object.entries(WO)) { g.pt(x, y, { c: 'mut', r: 4 }); g.text(x, y, w, { dx: 9, dy: 5 }); } const d = [WO.König[0] - WO.Mann[0], WO.König[1] - WO.Mann[1]]; g.pfeil(0, 0, s.p[0], s.p[1], { c: 'acc' }); g.pfeil(s.p[0], s.p[1], s.p[0] + d[0], s.p[1] + d[1], { c: 'apr' }); g.pt(s.p[0], s.p[1], { c: 'acc', r: 10, s: 'no' }); },
    aus: s => { const L = Math.hypot(...s.p) || 1, S = Object.entries(WO).map(([w, v]) => [w, (v[0] * s.p[0] + v[1] * s.p[1]) / L / Math.hypot(...v)]).sort((a, b) => b[1] - a[1]); return `Ähnlichste Richtung: <big>${S[0][0]}</big> (Kosinus ${zahl(S[0][1])}), dann ${S[1][0]} (${zahl(S[1][1])})`; },
    ziel: ['Ziel: den Pfeil mit der Spitze auf „Königin“ bringen', s => Math.hypot(s.p[0] + WO.König[0] - WO.Mann[0] - WO.Königin[0], s.p[1] + WO.König[1] - WO.Mann[1] - WO.Königin[1]) < .3, 'Frau + (König − Mann) ≈ Königin. Mit Bedeutungen kann man rechnen.']
  },
  z: [['E', 'die Embedding-Tabelle: eine Zeile für jedes Token'], ['d', 'wie viele Zahlen in jeder Zeile stehen']],
  f: r`Eine Tokennummer sagt nichts über die Bedeutung. Token 7214 ist nicht „größer“ als Token 12. Darum hat das Modell eine Tabelle. In Zeile 7214 steht der Vektor für Token 7214. Dieser Vektor heißt **Embedding**.

$$\text{Token Nummer } i \;\to\; \text{Zeile } i \text{ der Tabelle } E$$

Mehr passiert nicht, es ist nur Nachschlagen.

Auf der Karte oben hat jedes Wort $d = 2$ Zahlen. Echte Modelle haben Tausende. Am Anfang des Trainings sind alle Zahlen zufällig. Erst durch das Lernen rücken verwandte Wörter zusammen.

Die Größe der Tabelle ist einfach Zeilen mal Spalten:

$$\text{Zahl der Tokens} \cdot d$$`,
  b: r`König $= ${V(3, 3)}$, Mann $= ${V(3, 1)}$, Frau $= ${V(1, 1)}$. Was ist König − Mann + Frau?

1. König − Mann: $${V(3, 3)} - ${V(3, 1)} = ${V(0, 2)}$. Das ist die Richtung „königlich“.
2. Frau dazu: $${V(0, 2)} + ${V(1, 1)} = ${V(1, 3)}$
3. Dort in der Nähe liegt „Königin“.`,
  her: [
    [r`Woher weiß das Training, dass „Hund“ und „Katze“ ähnlich sind? Niemand sagt es ihm.`, r`Aus der Umgebung. „Der … frisst“, „… gefüttert“, „… streicheln“: Beide Wörter stehen an denselben Stellen. Um das nächste Wort vorherzusagen, muss das Modell nach beiden fast dasselbe tun. Der Gradient schiebt sie deshalb in die gleiche Richtung.`],
    [r`Warum ist es praktisch, dass Bedeutung eine **Richtung** ist?`, r`Weil man dann mit Bedeutungen rechnen kann. Der Unterschied zwischen „König“ und „Mann“ ist fast derselbe Pfeil wie zwischen „Königin“ und „Frau“. Das Netz muss „königlich“ nur einmal lernen. Bei echten Modellen klappt das nicht immer so sauber wie auf unserer Karte.`]
  ],
  merk: [['Embedding', r`\vec x = E_{\text{Token}}`, 'Eine Zeile der Tabelle, d Zahlen pro Token.']],
  a: [
    { id: 'n1', e: 1, q: r`Die Tabelle hat drei Zeilen: Token 1 ist $(2;\ 5)$, Token 2 ist $(0;\ 1)$, Token 3 ist $(4;\ 4)$. Welcher Vektor gehört zu Token 2? (Zwei Zahlen)`, a: [0, 1], h: ['Einfach nachschlagen.'], l: r`Zeile 2: $(0;\ 1)$`, r: () => [[2, 5], [0, 1], [4, 4]][1] },
    { id: 'n2', e: 1, q: r`Ein winziges Modell kennt 100 Tokens, jedes hat $d = 8$ Zahlen. Wie viele Zahlen stehen in der Tabelle?`, a: 800, h: ['Zeilen mal Spalten.'], l: r`$100 \cdot 8 = 800$`, r: () => 100 * 8 },
    { id: 'o21_0', g: R => { const a = [ganz(R, 1, 4), ganz(R, 1, 4)], m = [ganz(R, 1, 3), ganz(R, -3, 0)], f = [ganz(R, -4, 0), ganz(R, -2, 2)]; const e = [f[0] + a[0] - m[0], f[1] + a[1] - m[1]]; return { q: r`Wo liegt $\text{König} - \text{Mann} + \text{Frau}$, wenn $\text{König} = ${V(...a)}$, $\text{Mann} = ${V(...m)}$, $\text{Frau} = ${V(...f)}$?`, a: e, l: r`$${V(...a)} - ${V(...m)} + ${V(...f)} = ${V(...e)}$` }; }, q: '', h: ['Zeile für Zeile rechnen.'] },
    { id: 'o21_1', q: r`Ein Modell hat 50 000 Tokens im Vokabular und $d = 1000$. Wie viele Millionen Parameter stecken allein in der Embedding-Tabelle?`, a: 50, h: ['Eine Zeile pro Token, 1000 Zahlen pro Zeile.'], l: r`$50\,000 \cdot 1000 = 50$ Millionen. Bei kleinen Modellen ist das ein großer Teil des Ganzen, bei großen kaum der Rede wert.`, r: () => 5e4 * 1e3 / 1e6 },
    { id: 'n3', q: r`Zwei Wörter kommen in Texten fast immer an denselben Stellen vor. Was passiert im Training mit ihren Vektoren?`, o: ['Sie rücken zusammen.', 'Sie stoßen sich ab.', 'Sie bleiben, wo sie zufällig gestartet sind.'], a: 0, h: ['Das Modell muss nach beiden etwas Ähnliches vorhersagen.'], l: 'Wer ähnlich benutzt wird, bekommt einen ähnlichen Vektor.' }
  ],
  q: ['[Mikolov u. a., Efficient Estimation of Word Representations in Vector Space (2013)](https://arxiv.org/abs/1301.3781)']
});

const AUSW = [['ja', [2, 1]], ['nein', [-1, 2]], ['vielleicht', [1, .5]]];
einheit({
  id: '21b', v: 2, t: 'Zurück zu Wörtern', l: 'Am Ende hat das Modell einen Pfeil. Das Wort, auf das er zeigt, kommt als Nächstes.',
  p: r`Der Pfeil $\vec h$ in Beere ist das, was das Modell sich am Ende „gedacht“ hat. Die Pfeile in Aprikose gehören zu drei möglichen Wörtern.

Zieh $\vec h$ herum. Wann gewinnt „nein“? Und was ändert sich, wenn du $\vec h$ nur länger machst, ohne die Richtung zu ändern?`,
  fig: {
    gleich: 1, h: 430, x: [-3, 4], y: [-1.6, 4], rand: [10, 10, 10, 130], s: { h: [1, 2] }, zieh: [[s => s.h, (s, x, y) => { s.h = [x, y]; }]],
    zeig: (g, s) => { g.gitter(); g.achsen(); AUSW.forEach(([t, v]) => { g.pfeil(0, 0, ...v, { c: 'apr' }); g.text(...v, t, { dx: v[0] < 0 ? -34 : 10, dy: t === 'vielleicht' ? 18 : -6 }); }); g.pfeil(0, 0, ...s.h, { c: 'acc', w: 4 }); g.text(...s.h, 'h', { dx: 8, dy: -10, c: 'acc', fs: 18 }); const z = AUSW.map(([, v]) => v[0] * s.h[0] + v[1] * s.h[1]), p = soft(z); g.roh(''); const B = AUSW.map(([t], i) => [t, p[i], `${zahl(p[i] * 100, 0)} %`]); g.balken(B, { y: g.H - 112, h: 36, n: 90, r: 60 }); },
    aus: s => `Punkte: ${AUSW.map(([t, v]) => `${t} ${zahl(v[0] * s.h[0] + v[1] * s.h[1], 1)}`).join(', ')}`,
    ziel: ['Ziel: „nein“ bekommt über 95 %', s => soft(AUSW.map(([, v]) => v[0] * s.h[0] + v[1] * s.h[1]))[1] > .95, 'Geschafft. Der Pfeil zeigt jetzt klar in die Richtung von „nein“.']
  },
  z: [[r`\vec h`, 'der Vektor, der am Ende des Modells herauskommt'], [r`\vec u_i`, 'der Vektor von Wort Nummer i am Ausgang'], ['z_i', 'die Punktzahl von Wort i, wie in Einheit 17']],
  f: r`Am Ende hat das Modell einen Vektor $\vec h$. Wie wird daraus ein Wort? Mit zwei Dingen, die du schon kennst:

1. **Skalarprodukt** mit dem Vektor jedes Wortes. Das ergibt die Punktzahlen: $z_i = \vec u_i \cdot \vec h$
2. **Softmax** macht aus den Punktzahlen Wahrscheinlichkeiten.

Je besser $\vec h$ in die Richtung eines Wortes zeigt, desto mehr Punkte bekommt es.`,
  b: r`$\vec h = ${V(1, 1)}$. Zur Auswahl stehen „warm“ $= ${V(3, 0)}$ und „kalt“ $= ${V(-1, 2)}$.

1. Punkte für warm: $1 \cdot 3 + 1 \cdot 0 = 3$
2. Punkte für kalt: $1 \cdot (-1) + 1 \cdot 2 = 1$
3. Vorsprung 2, also $\frac{1}{1 + e^{-2}} \approx 0{,}88$

„warm“ kommt mit 88 % als Nächstes.`,
  her: [
    [r`Was passiert mit den Punkten, wenn $\vec h$ doppelt so lang wird, aber gleich zeigt?`, r`Jedes Skalarprodukt verdoppelt sich, also auch jeder Vorsprung. Softmax wird dadurch entschiedener. **Die Richtung sagt, welches Wort. Die Länge sagt, wie sicher.**`],
    [r`Bei 50 000 Wörtern sind das 50 000 Skalarprodukte. Geht das in einem Schritt?`, r`Ja. Alle Wortvektoren kommen als Zeilen in eine Matrix $U$. Dann ist $\vec z = U\vec h$ eine einzige Matrixrechnung wie in Einheit 7.`]
  ],
  merk: [['Punktzahlen am Ausgang', r`z_i = \vec u_i \cdot \vec h`, 'Skalarprodukt mit jedem Wort, danach Softmax.']],
  a: [
    { id: 'n1', e: 1, q: r`$\vec h = ${V(2, 1)}$ und „Hund“ $= ${V(1, 3)}$. Wie viele Punkte bekommt „Hund“?`, a: 5, h: ['Oben mal oben plus unten mal unten.'], l: r`$2 \cdot 1 + 1 \cdot 3 = 5$`, r: () => 2 * 1 + 1 * 3 },
    { id: 'n2', e: 1, q: r`Die Punkte sind: Haus 1,5; Baum 4; Auto 2. Welches Wort ist am wahrscheinlichsten?`, o: ['Haus', 'Baum', 'Auto'], a: 1, h: ['Softmax ändert die Reihenfolge nie.'], l: 'Die meisten Punkte heißt auch die größte Chance.' },
    { id: 'o21_2', q: r`$\vec h = ${V(1, 2)}$ kommt am Ende heraus. Die Ausgangsvektoren sind $\text{ja} = ${V(2, 1)}$, $\text{nein} = ${V(-1, 2)}$, $\text{vielleicht} = ${V(1, .5)}$. Welches Token ist am wahrscheinlichsten?`, o: ['ja', 'nein', 'vielleicht'], a: 0, h: ['Drei Skalarprodukte.'], l: r`$2 + 2 = 4$, $-1 + 4 = 3$, $1 + 1 = 2$. „ja“ gewinnt. „vielleicht“ zeigt in dieselbe Richtung wie „ja“, ist aber nur halb so lang. Beim Skalarprodukt zählt auch die Länge.` },
    { id: 'o21_3', k: 1, k: 1, q: r`Nimm die Logits aus der letzten Aufgabe: 4, 3 und 2. Wie wahrscheinlich ist „ja“? Und wie wahrscheinlich, wenn $\vec h$ doppelt so lang wäre? (Zwei Werte)`, a: [.6652, .8668], tol: .003, h: [r`Softmax: $\frac{e^4}{e^4 + e^3 + e^2} = \frac{1}{1 + e^{-1} + e^{-2}}$`, r`Doppelte Länge verdoppelt alle Logits.`], l: r`$\frac{1}{1 + 0,368 + 0,135} \approx 0,665$ und $\frac{1}{1 + e^{-2} + e^{-4}} \approx 0,867$. Die Richtung sagt **was**, die Länge sagt **wie sicher**. Ein längerer Vektor wirkt wie eine kleinere Temperatur.`, r: () => [soft([4, 3, 2])[0], soft([8, 6, 4])[0]] }
  ]
});

let BIG = null;
const bigramm = () => { if (BIG) return BIG; const n = ABC.length, Z = ABC.map(() => Array(n).fill(0)); for (const w of ORTE) { let a = 0; for (const c of [...w, '·']) { Z[a][NR[c]]++; a = NR[c]; } } return BIG = Z; };
const bigrammName = () => { const Z = bigramm(); let a = 0, w = ''; while (w.length < 16) { const S = Z[a].reduce((x, y) => x + y, 0); let u = Math.random() * S, i = 0; while ((u -= Z[a][i]) > 0) i++; if (!i) break; w += ABC[i]; a = i; } return w; };
einheit({
  v: 2, t: 'Das einfachste Sprachmodell', kurz: 'Bigramme', l: 'Nur zählen, nur ein Zeichen Gedächtnis. Es schreibt schon, aber wie ein Betrunkener.',
  p: r`Das Modell hat über 600 deutsche Ortsnamen gelesen und gezählt, welcher Buchstabe auf welchen folgt. Tipp auf eine Zeile, um einen Buchstaben auszuwählen. Der Punkt ist das Zeichen für Anfang und Ende.

Lass es dann neue Ortsnamen erfinden. Was machen sie falsch?`,
  fig: {
    h: 412, s: { a: 3, w: [] }, knopf: [['Drei Namen erfinden', s => { s.w = [1, 2, 3].map(() => gross(bigrammName())); }]], tipp: (s, x, y) => { const i = Math.floor((y - 4) / 13); if (i >= 0 && i < 31) s.a = i; },
    zeig: (g, s) => { const Z = bigramm(), b = Math.min(13, (g.W * .62 - 20) / 31); Z.forEach((z, i) => { const S = Math.max(1, z.reduce((x, y) => x + y, 0)); z.forEach((v, j) => { if (v) g.roh(`<rect x="${20 + j * b}" y="${4 + i * 13}" width="${b - 1}" height="12" fill="rgba(176,35,79,${Math.min(1, .08 + 1.6 * v / S).toFixed(2)})"/>`); }); g.text(8, 14 + i * 13, ABC[i], { a: 'middle', fs: 11, c: i === s.a ? 'acc' : 'mut', b: i === s.a }); }); g.roh(`<rect x="19" y="${3 + s.a * 13}" width="${31 * b + 1}" height="14" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`); const z = Z[s.a], S = z.reduce((x, y) => x + y, 0) || 1, x0 = 20 + 31 * b + 24; g.text(x0, 18, g.W < 500 ? `„${ABC[s.a]}“, dann` : `Nach „${ABC[s.a]}“ kommt`, { b: 1 }); z.map((v, i) => [v, i]).sort((p, q) => q[0] - p[0]).slice(0, 6).forEach(([v, i], n) => g.text(x0, 46 + n * 24, `${ABC[i]}  ${zahl(100 * v / S, 0)} %`, { c: n ? 'ink' : 'acc' })); s.w.forEach((w, i) => g.text(x0, 226 + i * 30, w, { fs: g.W < 500 ? 13 : 19, se: 1 })); }
  },
  z: [[r`P(b \mid a)`, 'die Chance, dass nach a als Nächstes b kommt'], ['N_{ab}', 'wie oft im Übungstext b direkt nach a kam'], ['N_a', 'wie oft nach a überhaupt etwas kam']],
  f: r`Dieses Modell schaut nur auf das **letzte** Zeichen und zählt, was danach meistens kam. Es heißt **Bigramm-Modell**, weil es Zweierpaare zählt.

$$P(b \mid a) = \frac{N_{ab}}{N_a} = \frac{\text{wie oft kam b nach a}}{\text{wie oft kam irgendetwas nach a}}$$

Das ist die bedingte Wahrscheinlichkeit aus Einheit 16, einfach ausgezählt.

Zum Schreiben würfelt das Modell mit diesen Chancen ein Zeichen, hängt es an und beginnt von vorn. **Genau diese Schleife benutzen auch ChatGPT und Claude.** Sie haben nur ein viel besseres Gedächtnis.`,
  b: r`Der Übungstext ist „lila“. Wie groß ist $P(i \mid l)$?

1. Was kommt nach l? Beim ersten l ein i, beim zweiten l ein a.
2. Nach l kam also 2-mal etwas, davon 1-mal i.
3. $P(i \mid l) = \frac12$`,
  her: [
    [r`Warum ergeben alle Chancen in einer Zeile zusammen 1?`, r`Alle Zahlen einer Zeile werden durch dieselbe Summe $N_a$ geteilt, und diese Summe ist genau die Summe der Zeile. Also bleibt $\frac{N_a}{N_a} = 1$.`],
    [r`Und wenn man statt zu zählen ein kleines Netz trainiert, mit Softmax und Kreuzentropie?`, r`Dann kommt am Ende dasselbe heraus. Der Gradient ist „geglaubt minus richtig“ (Einheit 19). Er wird erst null, wenn das Netz für jedes Zeichen genau die gezählte Häufigkeit ausgibt. Der Vorteil des Netzes: Man kann es ausbauen, eine Zähltabelle nicht.`]
  ],
  merk: [['Bigramm-Modell', r`P(b \mid a) = \frac{N_{ab}}{N_a}`, 'Zählen und teilen. Gedächtnis: ein Token.']],
  a: [
    { id: 'n1', e: 1, q: r`Nach dem Buchstaben q kam im Text 8-mal etwas, davon 6-mal ein u. Wie groß ist $P(u \mid q)$?`, a: .75, h: ['Teilen: wie oft u, durch wie oft insgesamt.'], l: r`$\frac68 = 0,75$`, r: () => 6 / 8 },
    { id: 'n2', e: 1, q: r`Der Text ist „mama“. Was kommt nach a? (Achte auf das Ende.)`, o: ['immer m', 'immer a', 'mal m, mal a'], a: 0, h: ['Das letzte a hat keinen Nachfolger.'], l: r`Nur das erste a hat einen Nachfolger, und das ist m. Also $P(m \mid a) = 1$.` },
    { id: 'o22_0', q: r`Trainingstext: „ababac“. Wie groß ist $P(b \mid a)$?`, a: 2 / 3, tol: .004, h: ['Auf welche Zeichen folgt etwas? Das letzte c hat keinen Nachfolger.', 'Nach a kommt: b, b, c.'], l: r`$\frac23$`, r: () => { const t = 'ababac'; let n = 0, m = 0; for (let i = 0; i < 5; i++) if (t[i] === 'a') { n++; if (t[i + 1] === 'b') m++; } return m / n; } },
    { id: 'o22_1', k: 1, q: co(r`Schreib die Tabelle in Code. ~z~ ist ein leeres Objekt, ein Nachschlagewerk. ~z[k] || 0~ heißt: der Eintrag, oder 0, falls es ihn noch nicht gibt.`), code: { start: `// zählt alle Zweierfolgen, zum Beispiel { ab: 2, ba: 2, ac: 1 }
function zaehle(text) {
  const z = {};
  for (let i = 0; i < text.length - 1; i++) {
    const paar = text[i] + ___;
    z[paar] = ___;
  }
  return z;
}

function chance(text, a, b) {
  const z = zaehle(text);
  let summe = 0;
  for (const paar in z) {
    if (paar[0] === a) summe += ___;
  }
  return (z[a + b] || 0) / summe;
}`, loesung: `function zaehle(text) {
  const z = {};
  for (let i = 0; i < text.length - 1; i++) {
    const paar = text[i] + text[i + 1];
    z[paar] = (z[paar] || 0) + 1;
  }
  return z;
}

function chance(text, a, b) {
  const z = zaehle(text);
  let summe = 0;
  for (const paar in z) {
    if (paar[0] === a) summe += z[paar];
  }
  return (z[a + b] || 0) / summe;
}`, tests: [["zaehle('ababac').ab", 2], ["chance('ababac', 'a', 'b')", 2 / 3], ["chance('hallo', 'l', 'o')", .5]] }, h: ['Der rechte Nachbar ist `text[i + 1]`.', '`(z[paar] || 0) + 1`: alter Stand plus eins.', 'In der zweiten Funktion wird die gezählte Anzahl `z[paar]` addiert.'], l: 'Das ist schon ein vollständiges Sprachmodell, in 15 Zeilen.' },
    { id: 'o22_3', k: 1, k: 1, q: r`Ein Bigramm-Modell kennt nur drei Zeichen a, b und Ende. $P(a \mid \text{Anfang}) = 1$, $P(a \mid a) = 0,5$, $P(b \mid a) = 0,3$, $P(\text{Ende} \mid a) = 0,2$, $P(\text{Ende} \mid b) = 1$. Wie wahrscheinlich ist es, dass das Modell ein Wort schreibt, das mit b endet?`, a: .6, tol: .004, h: ['b kann nur nach irgendeiner Zahl von a kommen, und nach b ist sofort Schluss.', r`Nach genau $n$ a's: $0,5^{n-1} \cdot 0,3$. Aufsummieren.`, r`Oder schlauer: Irgendwann verlässt das Modell die a-Schleife. Dann entweder zu b oder zum Ende, im Verhältnis 3 zu 2.`], l: r`$0,3 \cdot (1 + 0,5 + 0,25 + \dots) = 0,3 \cdot 2 = 0,6$. Der schnelle Weg: $\frac{0,3}{0,3 + 0,2} = 0,6$.`, r: () => { let s = 0; for (let n = 0; n < 60; n++) s += .5 ** n * .3; return s; } }
  ]
});

const kGramm = {}, kZaehl = k => { if (kGramm[k]) return kGramm[k]; const m = {}; for (const w of ORTE) { const t = '·'.repeat(k) + w + '·'; for (let i = k; i < t.length; i++) (m[t.slice(i - k, i)] ||= []).push(t[i]); } return kGramm[k] = m; };
const kName = k => { const m = kZaehl(k); let t = '·'.repeat(k); while (t.length < 24) { const L = m[t.slice(t.length - k)], c = L[Math.floor(Math.random() * L.length)]; if (c === '·') break; t += c; } return t.slice(k); };
einheit({
  id: '22b', v: 2, t: 'Mehr Gedächtnis', l: 'Schau auf mehr Zeichen zurück, dann wird es besser. Bis es plötzlich nur noch abschreibt.',
  p: r`Stell ein, auf wie viele Zeichen das Modell zurückschaut. Lass es dann jedes Mal fünf Namen erfinden.

Bei welchem Gedächtnis klingen die Namen echt? Und ab wann erfindet es gar nichts mehr, sondern schreibt nur noch ab?`,
  fig: {
    h: 230, s: { k: 1, w: [] }, ctl: [['k', 'Gedächtnis in Zeichen', 1, 5, 1]], nach: s => { s.w = []; }, knopf: [['Fünf Namen erfinden', s => { s.w = [1, 2, 3, 4, 5].map(() => kName(s.k)); }]],
    zeig: (g, s) => { if (!s.w.length) g.text(4, 40, 'Noch nichts erfunden.', { c: 'mut' }); s.w.forEach((w, i) => { const alt = ORTE.includes(w); g.text(4, 34 + i * 42, gross(w), { fs: 21, se: 1 }); g.text(g.W - 4, 34 + i * 42, alt ? 'abgeschrieben' : 'neu', { a: 'end', c: alt ? 'mut' : 'acc' }); }); },
    aus: s => `Mögliche Zeichenfolgen: ${(31 ** s.k).toLocaleString('de-DE')}. Davon im Übungstext gesehen: <big>${Object.keys(kZaehl(s.k)).length.toLocaleString('de-DE')}</big>`,
    ziel: ['Ziel: mindestens vier von fünf Namen abgeschrieben', s => s.w.length && s.w.filter(w => ORTE.includes(w)).length > 3, 'Genau das ist das Problem: Bei langem Gedächtnis gibt es für jede Folge nur noch ein einziges Vorbild.']
  },
  z: [['k', 'auf wie viele Zeichen oder Tokens das Modell zurückschaut']],
  f: r`Mehr Gedächtnis hilft, aber die Tabelle explodiert. Bei 31 Zeichen gibt es

$$31^k$$

mögliche Vorgeschichten der Länge $k$:

| $k$ | 1 | 2 | 3 | 5 |
| Zeilen | 31 | 961 | 29 791 | über 28 Millionen |

Fast alle davon kommen im Übungstext **nie** vor. Dann hat das Modell nichts gezählt und ist ratlos. Oder es gibt nur ein einziges Vorbild, und es schreibt ab.

**Zählen reicht nicht. Man muss verallgemeinern.** Also lernen, welche früheren Wörter gerade wichtig sind. Das macht die nächste Einheit.`,
  b: r`Ein Modell kennt 10 Zeichen und schaut auf 3 zurück. Wie viele Zeilen hat die Tabelle?

1. Für jede der drei Stellen gibt es 10 Möglichkeiten.
2. $10 \cdot 10 \cdot 10 = 10^3 = 1000$ Zeilen`,
  her: [
    [r`Wie schlimm ist es bei echten Sprachmodellen mit 50 000 Tokens und nur 5 Tokens Gedächtnis?`, r`$50\,000^5 \approx 3 \cdot 10^{23}$ Zeilen. So viele Texte gibt es auf der ganzen Welt nicht. Moderne Modelle schauen aber auf Tausende Tokens zurück. Mit Zählen ist das völlig unmöglich.`],
    [r`Was passiert mit der Strafe $-\ln p$, wenn eine Folge nie gezählt wurde?`, r`Dann ist $p = 0$, und $-\ln p$ wächst ins Unendliche. Ein Netz mit Softmax hat dieses Problem nicht, denn $e^z$ ist nie genau 0.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Ein Spielzeug-Modell kennt 4 Zeichen und schaut auf 2 zurück. Wie viele verschiedene Vorgeschichten gibt es?`, a: 16, h: [r`$4 \cdot 4$`], l: r`$4^2 = 16$`, r: () => 4 ** 2 },
    { id: 'n2', e: 1, q: r`Was passiert bei sehr langem Gedächtnis und wenig Übungstext?`, o: ['Das Modell erfindet wilden Unsinn.', 'Das Modell schreibt Bekanntes ab.', 'Das Modell wird kleiner.'], a: 1, h: ['Probier es oben mit 5 Zeichen aus.'], l: 'Jede lange Folge kam nur einmal vor. Es gibt also nur eine mögliche Fortsetzung.' },
    { id: 'n3', q: r`Jedes Zeichen mehr Gedächtnis macht die Tabelle bei 31 Zeichen wievielmal so groß?`, a: 31, h: [r`Vergleiche $31^2$ und $31^3$.`], l: r`$\frac{31^3}{31^2} = 31$`, r: () => 31 ** 3 / 31 ** 2 },
    { id: 'o22_2', q: r`Warum bekommt ein reines Zähl-Modell Probleme mit der Kreuzentropie auf **neuen** Texten?`, o: ['Es rechnet zu langsam.', r`Kommt eine Folge vor, die es nie gezählt hat, ist $p = 0$ und $-\ln p$ unendlich.`, 'Kreuzentropie funktioniert nur mit Netzen.'], a: 1, h: [r`Was ist $-\ln 0$?`], l: r`Ein einziges ungesehenes Paar macht den Verlust unendlich groß. Ein einfacher Trick: zu jeder Anzahl 1 dazuzählen. Netze haben das Problem nicht, denn Softmax gibt nie genau 0 aus.` }
  ]
});

const rnd2 = v => v.map(x => +x.toFixed(2));
einheit({
  v: 2, t: 'Attention', kurz: 'Attention: wohin schauen', l: 'Das Herz des Transformers. Jedes Wort sucht sich selbst aus, bei welchen anderen es nachschaut.',
  p: r`„Die **Bank** am **Fluss** war **nass**.“ Welche Bank ist gemeint? Das Wort „Bank“ stellt eine Frage: den Vektor $\vec q$ (Beere). Die Wörter halten Schilder hoch: ihre Vektoren $\vec k$ (Aprikose).

Zieh $\vec q$ und beobachte die Balken. Wer in die Richtung der Frage zeigt, bekommt die Aufmerksamkeit.`,
  fig: {
    gleich: 1, h: 420, x: [-3.4, 3.4], y: [-2.3, 4.2], rand: [10, 10, 10, 130], s: { q: [-1.5, 1], k: [[2.4, 1.2], [-.6, 2.2], [-2.3, -.9]] },
    zieh: [[s => s.q, (s, x, y) => { s.q = [x, y]; }], ...[0, 1, 2].map(i => [s => s.k[i], (s, x, y) => { s.k[i] = [x, y]; }])],
    zeig: (g, s) => { g.gitter(); g.achsen(); const N = ['Bank', 'Fluss', 'nass']; const z = s.k.map(k => (k[0] * s.q[0] + k[1] * s.q[1]) / Math.SQRT2), a = soft(z); s.k.forEach((k, i) => { g.pfeil(0, 0, k[0], k[1], { c: 'apr', w: 1.5 + 6 * a[i] }); g.text(k[0], k[1], N[i], { dx: 14, dy: -10 }); }); g.pfeil(0, 0, s.q[0], s.q[1], { c: 'acc', w: 3 }); g.text(s.q[0], s.q[1], 'q', { dx: -4, dy: -14, c: 'acc', fs: 18 }); g.balken(N.map((n, i) => [n, a[i], zahl(a[i] * 100, 0) + ' %']), { y: g.H - 112, h: 36, n: 60, r: 60 }); },
    aus: s => `Punkte: ${s.k.map(k => zahl((k[0] * s.q[0] + k[1] * s.q[1]) / Math.SQRT2, 2)).join('; ')}`,
    ziel: ['Ziel: „Bank“ schenkt dem Wort „Fluss“ mindestens 95 % Aufmerksamkeit', s => soft(s.k.map(k => (k[0] * s.q[0] + k[1] * s.q[1]) / Math.SQRT2))[1] > .95, 'Geschafft. „Bank“ holt sich jetzt fast nur Information von „Fluss“ und wird zur Bank am Wasser.']
  },
  z: [[r`\vec q`, 'die Frage eines Wortes (q wie „query“): Was suche ich?'], [r`\vec k`, 'das Schild eines Wortes (k wie „key“): Wofür bin ich zuständig?'], ['s', 'die Punktzahl: wie gut Frage und Schild zusammenpassen'], ['a', 'das Gewicht: wie viel Aufmerksamkeit ein Wort bekommt'], ['d_k', r`wie viele Zahlen in $\vec q$ und $\vec k$ stehen`]],
  f: r`**Attention** heißt Aufmerksamkeit. Jedes Wort entscheidet, wie stark es auf die anderen schaut. Beide Schritte kennst du schon:

**1. Punkte:** Skalarprodukt aus der Frage und jedem Schild. Danach teilt man durch eine feste Zahl, damit die Punkte nicht zu groß werden.

$$s = \frac{\vec q \cdot \vec k}{\sqrt{d_k}}$$

**2. Gewichte:** Softmax macht daraus Anteile, die zusammen 1 ergeben.

$$a = \text{softmax}(s)$$

Mehr ist es nicht: Skalarprodukt, teilen, Softmax.`,
  b: r`Frage $\vec q = ${V(2, 0)}$. Schilder: Fluss $${V(2, 1)}$, Bank $${V(0, 2)}$. Jeder Vektor hat 2 Zahlen, also $\sqrt{d_k} = \sqrt 2 \approx 1{,}41$.

1. Skalarprodukte: Fluss $2 \cdot 2 + 0 \cdot 1 = 4$, Bank $2 \cdot 0 + 0 \cdot 2 = 0$
2. Teilen: Fluss $4 : 1{,}41 \approx 2{,}83$, Bank $0$
3. Softmax: Fluss $\frac{1}{1 + e^{-2{,}83}} \approx 0{,}94$, Bank $0{,}06$

„Fluss“ bekommt 94 % der Aufmerksamkeit.`,
  her: [
    [r`Warum misst man mit dem Skalarprodukt, ob Frage und Schild passen?`, r`Es ist groß, wenn beide Pfeile in dieselbe Richtung zeigen, null, wenn sie senkrecht stehen, und negativ, wenn sie entgegengesetzt sind (Einheit 6). Genau das will man wissen.`],
    [r`Warum teilt man durch $\sqrt{d_k}$?`, r`Ein Skalarprodukt aus vielen Zahlen wird von allein größer, weil man mehr Summanden addiert. Bei 100 Zahlen kommen typischerweise Werte um 10 heraus, bei 10 000 Zahlen Werte um 100. Durch $\sqrt{d_k}$ geteilt landet man immer etwa bei 1.`],
    [r`Was wäre so schlimm an großen Punkten?`, r`Softmax gibt dann einem Wort fast alles und den anderen fast nichts. Dort ist die Kurve flach, die Ableitung fast null, und es wird kaum noch gelernt. Das ist dieselbe Falle wie bei der flachen S-Kurve in Einheit 4c.`]
  ],
  merk: [['Aufmerksamkeit', r`a = \text{softmax}\!\left(\frac{\vec q \cdot \vec k}{\sqrt{d_k}}\right)`, 'Frage trifft Schild, dann Softmax.']],
  a: [
    { id: 'n1', e: 1, q: r`$\vec q = ${V(1, 2)}$ und $\vec k = ${V(3, 1)}$. Wie groß ist das Skalarprodukt?`, a: 5, h: ['Oben mal oben plus unten mal unten.'], l: r`$1 \cdot 3 + 2 \cdot 1 = 5$`, r: () => 1 * 3 + 2 * 1 },
    { id: 'n2', e: 1, q: r`Zwei der drei Gewichte eines Wortes sind 0,7 und 0,2. Wie groß ist das dritte?`, a: .1, h: ['Alle Gewichte ergeben zusammen 1.'], l: r`$1 - 0,7 - 0,2 = 0,1$`, r: () => 1 - .7 - .2 },
    { id: 'n3', e: 1, q: r`Die Vektoren $\vec q$ und $\vec k$ haben je 16 Zahlen. Durch welche Zahl teilt man das Skalarprodukt?`, a: 4, h: [r`$\sqrt{d_k}$`], l: r`$\sqrt{16} = 4$`, r: () => Math.sqrt(16) },
    { id: 'o23_1', q: r`$\vec q = ${V(2, 0)}$, $\vec k_1 = ${V(1, 1)}$, $\vec k_2 = ${V(0, 3)}$, $\sqrt{d_k} = \sqrt 2$. Welches Gewicht bekommt Token 1?`, a: .8044, tol: .003, h: [r`Punkte: $\frac{2}{\sqrt 2} = 1,414$ und $0$.`, r`Bei zwei Möglichkeiten ist Softmax dasselbe wie $\sigma(s_1 - s_2)$.`], l: r`$\sigma(1,414) = \frac{1}{1 + e^{-1,414}} \approx 0,804$`, r: () => soft([2 / Math.SQRT2, 0])[0] },
    { id: 'o23_4', k: 1, k: 1, q: r`Leite die Ableitung des Softmax her: Zeige $\frac{\partial a_i}{\partial s_i} = a_i(1 - a_i)$ und $\frac{\partial a_i}{\partial s_j} = -a_i a_j$ für $i \neq j$.`, frei: 1, h: [r`Schreib $a_i = \frac{e^{s_i}}{N}$ mit $N = \sum_j e^{s_j}$. Dann ist $\frac{\partial N}{\partial s_j} = e^{s_j}$.`, r`Quotientenregel $\frac{u'v - uv'}{v^2}$. Im Fall $i \ne j$ ist $u' = 0$.`], l: r`Fall $i = j$:

$$\frac{e^{s_i} N - e^{s_i} e^{s_i}}{N^2} = a_i - a_i^2 = a_i(1 - a_i)$$

Fall $i \neq j$:

$$\frac{0 \cdot N - e^{s_i} e^{s_j}}{N^2} = -a_i a_j \qquad\blacksquare$$

Der erste Fall ist genau $\sigma' = \sigma(1 - \sigma)$ aus Kapitel 1. Der zweite sagt: Mehr Aufmerksamkeit für $j$ nimmt sie den anderen weg.` }
  ],
  q: ['[Vaswani u. a., Attention Is All You Need (2017)](https://arxiv.org/abs/1706.03762)']
});

einheit({
  id: '23b', v: 2, t: 'Mischen', kurz: 'Attention: mischen', l: 'Wer Aufmerksamkeit bekommt, gibt seinen Inhalt weiter. Heraus kommt eine Mischung.',
  p: r`Zwei Wörter haben je einen Inhalt, die Pfeile in Aprikose. Der Regler bestimmt, wie viel Aufmerksamkeit „Fluss“ bekommt. Der Rest geht an „Bank“.

Schieb den Regler und zieh an den Pfeilen. Auf welcher Linie bewegt sich das Ergebnis (Beere)?`,
  fig: {
    gleich: 1, h: 360, x: [-1, 6], y: [-.5, 5], s: { a: .3, v: [[1, 4], [5, 2]] }, ctl: [['a', 'Aufmerksamkeit für „Fluss“', 0, 1, .05]], zieh: [0, 1].map(i => [s => s.v[i], (s, x, y) => { s.v[i] = [Math.round(x * 2) / 2, Math.round(y * 2) / 2]; }]),
    zeig: (g, s) => { g.gitter(); g.achsen(); const [A, B] = s.v, n = [0, 1].map(i => s.a * A[i] + (1 - s.a) * B[i]); g.linie(...A, ...B, { c: 'mut', w: 1.5, d: 1 }); g.pfeil(0, 0, ...A, { c: 'apr' }); g.pfeil(0, 0, ...B, { c: 'apr' }); g.text(...A, 'Fluss', { dx: 10, dy: -8 }); g.text(...B, 'Bank', { dx: 10, dy: -8 }); g.pfeil(0, 0, ...n, { c: 'acc', w: 4 }); g.text(...n, 'neu', { dx: 4, dy: -14, c: 'acc' }); },
    aus: s => { const [A, B] = s.v; return `${zahl(s.a)} · Fluss + ${zahl(1 - s.a)} · Bank = <big>(${[0, 1].map(i => zahl(s.a * A[i] + (1 - s.a) * B[i])).join('; ')})</big>`; },
    ziel: ['Ziel: genau die Mitte zwischen beiden', s => Math.abs(s.a - .5) < .001, 'Genau. Gleich viel Aufmerksamkeit für beide ergibt den Durchschnitt.']
  },
  z: [[r`\vec v`, 'der Inhalt eines Wortes (v wie „value“): Was gebe ich weiter?'], ['a', 'das Gewicht aus der letzten Einheit']],
  f: r`Die Gewichte sagen, **wohin** ein Wort schaut. Jetzt holt es sich dort etwas ab: den Inhalt $\vec v$.

$$\vec{\text{neu}} = a_1 \vec v_1 + a_2 \vec v_2 + a_3 \vec v_3 + \dots$$

Jeder Inhalt wird mit seinem Gewicht malgenommen, dann wird addiert. Wer 90 % der Aufmerksamkeit hat, prägt das Ergebnis fast allein.

So weiß das Wort „Bank“ hinterher, dass „Fluss“ im Satz steht. Aus der Bank wird eine Bank am Wasser.`,
  b: r`Gewichte: 0,8 für „Fluss“, 0,2 für „Bank“. Inhalte: $\vec v_{\text{Fluss}} = ${V(10, 0)}$, $\vec v_{\text{Bank}} = ${V(0, 5)}$.

1. $0{,}8 \cdot ${V(10, 0)} = ${V(8, 0)}$
2. $0{,}2 \cdot ${V(0, 5)} = ${V(0, 1)}$
3. Addieren: $${V(8, 1)}$`,
  her: [
    [r`Warum hat ein Wort ein Schild $\vec k$ **und** einen Inhalt $\vec v$? Reicht nicht eins?`, r`Denk an ein Buch: Auf dem Rücken steht, worum es geht, damit man es findet. Drinnen steht, was man wissen will. Das Schild ist zum Finden da, der Inhalt zum Mitnehmen.`],
    [r`Und wozu noch eine eigene Frage $\vec q$?`, r`Weil Suchen und Gefundenwerden verschieden sind. „nass“ sucht ein Ding, das nass sein kann. Es sucht nicht andere Eigenschaften, obwohl es selbst eine ist.`]
  ],
  merk: [['Mischen', r`\vec{\text{neu}} = \sum_j a_j\, \vec v_j`, 'Inhalte nach Aufmerksamkeit gewichtet addieren.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Wort bekommt Gewicht 1, alle anderen 0. Was kommt heraus?`, o: ['genau der Inhalt dieses Wortes', 'der Durchschnitt aller Inhalte', 'null'], a: 0, h: ['Mal 0 fällt alles andere weg.'], l: 'Nur dieser eine Inhalt bleibt übrig.' },
    { id: 'n2', e: 1, q: r`$0,5 \cdot ${V(4, 2)} + 0,5 \cdot ${V(0, 6)}$ (Zwei Zahlen)`, a: [2, 4], h: ['Erst jeden Vektor halbieren, dann addieren.'], l: r`$${V(2, 1)} + ${V(0, 3)} = ${V(2, 4)}$`, r: () => [.5 * 4 + .5 * 0, .5 * 2 + .5 * 6] },
    { id: 'o23_0', g: R => { const w = [[.5, .5], [.25, .75], [.2, .8], [.9, .1]][ganz(R, 0, 3)], a = [ganz(R, 0, 5) * 4, ganz(R, 0, 5) * 4], b = [ganz(R, 0, 5) * 4, ganz(R, 0, 5) * 4], e = [0, 1].map(i => +(w[0] * a[i] + w[1] * b[i]).toFixed(4)); return { q: r`Die Gewichte sind $${zahl(w[0])}$ und $${zahl(w[1])}$, die Values $${V(...a)}$ und $${V(...b)}$. Was ist der neue Vektor?`, a: e, l: r`$${zahl(w[0])} \cdot ${V(...a)} + ${zahl(w[1])} \cdot ${V(...b)} = ${V(...e.map(x => zahl(x)))}$` }; }, q: '', h: ['Jeden Value mit seinem Gewicht strecken, dann addieren.'] },
    { id: 'o23_2', q: r`Alle Keys sind gleich. Was passiert?`, o: ['Das erste Token bekommt alles.', 'Jeder Value zählt gleich viel, es entsteht der Durchschnitt.', 'Alle Gewichte werden 0.'], a: 1, h: ['Gleiche Punkte im Softmax ergeben …'], l: 'Attention kann also im schlimmsten Fall immer noch den Mittelwert bilden. Zu Beginn des Trainings tut sie fast genau das.' },
    { id: 'o23_3', k: 1, q: co(r`Schreib Attention für **eine** Frage ~q~. ~K~ und ~V~ sind Listen von Vektoren. ~punkt(a, b)~ und ~softmax(z)~ sind schon da.`), code: { start: `const punkt = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const softmax = z => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };

function attention(q, K, V) {
  const wurzel = Math.sqrt(q.length);
  const punkte = K.map(k => ___);
  const a = softmax(___);
  const neu = V[0].map(() => 0);          // lauter Nullen
  for (let j = 0; j < V.length; j++)
    for (let l = 0; l < neu.length; l++)
      neu[l] += ___;
  return neu;
}`, loesung: `const punkt = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const softmax = z => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); };

function attention(q, K, V) {
  const wurzel = Math.sqrt(q.length);
  const punkte = K.map(k => punkt(q, k) / wurzel);
  const a = softmax(punkte);
  const neu = V[0].map(() => 0);
  for (let j = 0; j < V.length; j++)
    for (let l = 0; l < neu.length; l++)
      neu[l] += a[j] * V[j][l];
  return neu;
}`, tests: [['attention([0, 0], [[1, 2], [3, 4]], [[2, 0], [4, 8]])', [3, 4]], ['attention([1, 0, 0, 0], [[2 * Math.log(3), 0, 0, 0], [0, 5, 0, 0]], [[4], [0]])', [3]]] }, h: ['Punkte: `punkt(q, k)` geteilt durch `wurzel`.', '`a[j]` ist das Gewicht von Token j, `V[j][l]` die l-te Zahl seines Values.'], l: 'Mit einer Schleife über alle Fragen hast du die ganze Formel. Das kommt in Einheit 29.' }
  ]
});

const QK = { Q: [[1, 0], [0, 2], [1, 1]], K: [[1, 0], [2, 0], [0, 1]], N: ['Bank', 'Fluss', 'nass'] };
einheit({
  id: '23c', v: 2, t: 'Die berühmte Formel', kurz: 'Attention als Formel', l: 'Alle Wörter auf einmal, in einer einzigen Zeile. Du kennst schon jedes Zeichen darin.',
  p: r`Links stehen die Fragen aller drei Wörter als Zeilen, in der Mitte ihre Schilder. Rechts entsteht die Tafel mit allen Punktzahlen.

Wähl eine Zeile und eine Spalte. Rechne den umrandeten Wert im Kopf nach.`,
  fig: {
    h: 230, s: { i: 1, j: 2 }, ctl: [['i', 'Frage von Wort', 1, 3, 1], ['j', 'Schild von Wort', 1, 3, 1]],
    zeig: (g, s) => { const e = Math.min(1, g.W / 560), b = 46 * e, i = s.i - 1, j = s.j - 1, P = QK.Q.map(q => QK.K.map(k => q[0] * k[0] + q[1] * k[1])), x2 = 2 * b + 34 * e, x3 = 4 * b + 130 * e; const o = { b, h: 44, n: 0, fs: 16 }; g.text(b, 24, 'Q', { a: 'middle', b: 1 }); g.tafel(QK.Q, 0, 40, { ...o, fest: 't2', an: x => x === i }); g.text(x2 + b, 24, 'K', { a: 'middle', b: 1 }); g.tafel(QK.K, x2, 40, { ...o, fest: 't1', an: x => x === j }); g.text(x3 + 1.5 * b, 24, 'Punkte', { a: 'middle', b: 1 }); g.tafel(P, x3, 40, { ...o, an: (x, y) => x === i && y === j }); g.text(0, 206, `Zeile 1: Bank, Zeile 2: Fluss, Zeile 3: nass`, { c: 'mut', fs: 14 }); },
    aus: s => { const q = QK.Q[s.i - 1], k = QK.K[s.j - 1]; return `${QK.N[s.i - 1]} fragt ${QK.N[s.j - 1]}: ${q[0]} · ${k[0]} + ${q[1]} · ${k[1]} = <big>${q[0] * k[0] + q[1] * k[1]}</big>`; },
    ziel: ['Ziel: Wessen Schild passt am besten zur Frage von „Fluss“? Stell das Paar ein, bei dem mehr als 1 herauskommt.', s => s.i === 2 && s.j === 3, 'Gefunden. Die Tafel enthält alle Paare auf einmal.']
  },
  z: [['Q', 'alle Fragen untereinander, eine Zeile pro Wort'], ['K', 'alle Schilder untereinander'], ['V', 'alle Inhalte untereinander'], ['K^T', 'K mit vertauschten Zeilen und Spalten, damit „Zeile mal Spalte“ passt'], [r`W_Q,\ W_K,\ W_V`, 'drei gelernte Matrizen']],
  f: r`Schreibt man alle Fragen, Schilder und Inhalte in Matrizen, passt die ganze Attention in eine Zeile:

$$\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{Q K^T}{\sqrt{d_k}}\right) V$$

Von innen nach außen gelesen:

1. $Q K^T$: alle Fragen mal alle Schilder. Das ist die Tafel mit den Punktzahlen.
2. Durch $\sqrt{d_k}$ teilen, dann Softmax in jeder Zeile: Das sind die Gewichte.
3. Mal $V$: die Inhalte mischen.

**Woher kommen Frage, Schild und Inhalt?** Das Modell rechnet sie aus dem Vektor $\vec x$ jedes Wortes aus, mit drei Matrizen $W_Q$, $W_K$ und $W_V$. Nur diese Matrizen werden gelernt.

Diese Zeile ist die berühmteste Formel der modernen KI, und du kannst sie jetzt lesen.`,
  b: r`Ein Text hat 4 Wörter. Fragen und Schilder haben je 8 Zahlen. Welche Formen kommen vor?

1. $Q$ ist $4 \times 8$: vier Wörter, acht Zahlen.
2. $K$ ist auch $4 \times 8$, umgelegt wird $K^T$ zu $8 \times 4$.
3. $Q K^T$: $(4 \times 8)$ mal $(8 \times 4)$ gibt $4 \times 4$. Für jedes Paar von Wörtern eine Punktzahl.`,
  her: [
    [r`Warum steht in $Q K^T$ an Stelle (Zeile 2, Spalte 3) gerade die Frage von Wort 2 mal das Schild von Wort 3?`, r`Beim Malnehmen gilt „Zeile mal Spalte“ (Einheit 8). Zeile 2 von $Q$ ist die Frage von Wort 2. Spalte 3 von $K^T$ ist das umgelegte Schild von Wort 3. Das ergibt genau ihr Skalarprodukt.`],
    [r`Wie lernt das Modell, die richtigen Fragen zu stellen?`, r`Niemand sagt es ihm. $W_Q$, $W_K$ und $W_V$ starten zufällig. Sagt das Modell ein Wort schlecht voraus, läuft der Gradient rückwärts bis in diese drei Matrizen und verbessert sie. Mit der Zeit entstehen nützliche Fragen von selbst.`]
  ],
  merk: [['Attention', r`\text{softmax}\!\left(\frac{Q K^T}{\sqrt{d_k}}\right) V`, 'Fragen treffen Schilder, Softmax verteilt, Inhalte werden gemischt.']],
  a: [
    { id: 'n1', e: 1, q: r`Welcher Teil der Formel macht aus Punktzahlen Anteile, die zusammen 1 ergeben?`, o: [r`$Q K^T$`, 'softmax', r`$\sqrt{d_k}$`, 'V'], a: 1, h: ['Das kennst du aus Kapitel 4.'], l: 'Softmax, und zwar für jede Zeile einzeln.' },
    { id: 'n2', e: 1, g: R => { const n = ganz(R, 3, 12); return { q: r`Ein Text hat ${n} Wörter. Wie viele Punktzahlen stehen in $Q K^T$?`, a: n * n, l: r`Jedes Wort mit jedem: $${n} \cdot ${n} = ${n * n}$` }; }, q: '', h: ['Die Tafel hat für jedes Wort eine Zeile und eine Spalte.'] },
    { id: 'n3', q: r`Die Fragen sind $${V(1, 2)}$ für Wort 1 und $${V(0, 1)}$ für Wort 2. Die Schilder sind $${V(3, 0)}$ für Wort 1 und $${V(1, 1)}$ für Wort 2. Welche Zahl steht in $Q K^T$ in Zeile 1, Spalte 2?`, a: 3, h: ['Frage von Wort 1, Schild von Wort 2.'], l: r`$1 \cdot 1 + 2 \cdot 1 = 3$`, r: () => 1 * 1 + 2 * 1 },
    { id: 'n4', q: r`$W_Q$ macht aus einem Vektor mit 6 Zahlen eine Frage mit 2 Zahlen. $W_K$ und $W_V$ haben dieselbe Größe. Wie viele Zahlen werden zusammen gelernt?`, a: 36, h: [r`Eine Matrix hat $6 \cdot 2$ Zahlen.`], l: r`$3 \cdot 6 \cdot 2 = 36$`, r: () => 3 * 6 * 2 },
    { id: 'n5', k: 1, q: r`Ein Text wird von 1000 auf 4000 Wörter verlängert. Auf das Wievielfache wächst die Tafel $Q K^T$?`, a: 16, h: [r`$n \times n$`], l: r`$4^2 = 16$. Darum sind lange Texte für Sprachmodelle teuer.`, r: () => 4000 ** 2 / 1000 ** 2 }
  ]
});

const SATZ = ['Lena', 'gab', 'Tom', 'ihr', 'Buch'];
const KOPF = [[[2, 0, 0, 0, 0], [2.8, .4, 0, 0, 0], [0, 2.4, 1, 0, 0], [0, .4, 2.6, .5, 0], [0, 0, .3, 2.8, .6]], [[2, .5, .5, 1, .5], [2.6, .3, 2, .2, 1], [1.8, .2, 1.4, 0, 0], [3.4, 0, 1.6, .2, 0], [2.7, 1, 1.2, .6, .4]]];
einheit({
  v: 2, t: 'Nicht in die Zukunft schauen', kurz: 'Die Maske', l: 'Beim Üben steht die Lösung schon im Text. Eine Maske verhindert das Abschreiben.',
  p: r`Die Tafel zeigt: Welche **Zeile** (ein Wort) schaut wie stark auf welche **Spalte**? Alle Felder rechts oben sind leer, denn dort läge die Zukunft.

Schalte die Maske aus. Welche Blicke werden dadurch möglich? Warum wäre das beim Training Schummeln?`,
  fig: {
    h: 270, s: { k: 0, m: 1 }, knopf: [['Kopf wechseln', s => { s.k = 1 - s.k; }], ['Maske an oder aus', s => { s.m = 1 - s.m; }]],
    zeig: (g, s) => { const A = KOPF[s.k].map((z, i) => { const w = soft(z.map((v, j) => s.m && j > i ? -1e9 : v)); return w; }); const b = Math.min(84, (g.W - 70) / 5); g.tafel(A, 60, 30, { b, h: 44, max: 1, n: 2, zeilen: SATZ, spalten: SATZ, t: (v, i, j) => s.m && j > i ? '–' : zahl(v), an: (i, j) => !s.m && j > i }); },
    aus: s => s.k ? 'Kopf 2: „ihr“ schaut vor allem auf „Lena“. ' + (s.m ? '' : 'Umrandet: verbotene Blicke in die Zukunft.') : 'Kopf 1: Jedes Wort schaut auf seinen Vorgänger. ' + (s.m ? '' : 'Umrandet: verbotene Blicke in die Zukunft.')
  },
  z: [[r`-\infty`, 'minus unendlich: kleiner als jede Zahl']],
  f: r`Beim Training sagt das Modell an **jeder** Stelle gleichzeitig das nächste Wort voraus. Bei „Lena gab Tom ihr Buch“ übt es also vier Aufgaben auf einmal: Was kommt nach „Lena“? Was nach „Lena gab“? Und so weiter.

Dürfte „gab“ schon auf „Tom“ schauen, wäre die Lösung verraten. Darum verbietet man jeden Blick nach rechts: Die verbotenen Punktzahlen werden **vor** dem Softmax auf $-\infty$ gesetzt.

$$e^{-\infty} = 0$$

Das verbotene Wort bekommt so genau 0 % Aufmerksamkeit. Der Rest ergibt weiter 100 %.`,
  b: r`Die Punkte von Wort 2 sind 1, 1 und 5. Wort 3 liegt in der Zukunft.

1. Maske: aus 1, 1, 5 wird $1,\ 1,\ -\infty$
2. $e^1 = 2{,}72$, noch einmal $2{,}72$, und $0$
3. Durch die Summe teilen: 50 %, 50 %, 0 %

Ohne Maske hätte Wort 3 fast alles bekommen.`,
  her: [
    [r`Warum $-\infty$ **vor** dem Softmax und nicht einfach die Gewichte **danach** auf 0 setzen?`, r`Dann wäre die Summe der übrigen Gewichte kleiner als 1. Schlimmer noch: Die verbotenen Punkte stünden weiter im Nenner. Aus der Größe der übrigen Gewichte könnte das Modell also etwas über die Zukunft ablesen.`],
    [r`Warum ist die Kausalmaske auch beim Schreiben praktisch?`, r`Was für die ersten 100 Tokens berechnet wurde, hängt nie von späteren Tokens ab. Kommt Token 101 dazu, bleibt alles davor gültig und kann wiederverwendet werden. Daraus wird in Einheit 35 der KV-Cache, der Sprachmodelle erst bezahlbar macht.`]
  ],
  merk: [['Kausalmaske', r`s_{ij} = -\infty \text{ für } j > i`, 'Wort i darf nicht auf spätere Wörter j schauen.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Text hat 5 Wörter. Auf wie viele Wörter darf Wort Nummer 3 schauen (sich selbst eingeschlossen)?`, a: 3, h: ['Auf 1, 2 und sich selbst.'], l: 'Auf drei: 1, 2 und 3.', r: () => 3 },
    { id: 'n2', e: 1, q: r`Wie viel Aufmerksamkeit bekommt ein Wort mit der Punktzahl $-\infty$?`, o: ['genau 0 %', 'negative Aufmerksamkeit', 'den Durchschnitt'], a: 0, h: [r`Wohin geht $e^x$ für sehr negative $x$?`], l: r`$e^x$ geht gegen 0.` },
    { id: 'o24_1', q: r`Ein Text hat 10 Tokens. Wie viele der $10 \times 10$ Gewichte sind mit Kausalmaske **nicht** gezwungen, 0 zu sein?`, a: 55, h: ['Zeile 1 darf auf 1 Token schauen, Zeile 2 auf 2, …'], l: r`$1 + 2 + \dots + 10 = \frac{10 \cdot 11}{2} = 55$`, r: () => { let n = 0; for (let i = 0; i < 10; i++) for (let j = 0; j <= i; j++) n++; return n; } },
    { id: 'o24_2', q: r`Die Punkte eines Tokens sind $(\ln 2;\ \ln 6;\ \ln 8)$. Es ist das **zweite** Token im Text. Welche drei Gewichte entstehen mit Maske?`, a: [.25, .75, 0], tol: .002, h: ['Das dritte Token liegt in der Zukunft.', r`Übrig bleiben $2$ und $6$.`], l: r`$\left(\frac28;\ \frac68;\ 0\right) = (0,25;\ 0,75;\ 0)$`, r: () => soft([Math.log(2), Math.log(6), -1e9]) },
    { id: 'o24_3', k: 1, k: 1, q: co(r`Schreib die Maske selbst. ~S~ ist eine quadratische Tafel mit Punkten, ~S[i][j]~ heißt: Zeile i, Spalte j. Gib die maskierte Tafel zurück. In JavaScript heißt minus unendlich ~-Infinity~.`), code: { start: `function maske(S) {
  return S.map((zeile, i) => zeile.map((punkt, j) => {
    // hier fehlt deine Zeile
  }));
}

// zur Kontrolle: Softmax jeder Zeile
const gewichte = S => maske(S).map(z => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); });`, loesung: `function maske(S) {
  return S.map((zeile, i) => zeile.map((punkt, j) => {
    return j > i ? -Infinity : punkt;
  }));
}
const gewichte = S => maske(S).map(z => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b); return e.map(x => x / s); });`, tests: [['gewichte([[5, 9], [1, 1]])', [[1, 0], [.5, .5]]], ['gewichte([[0, 0, 0], [0, 0, 0], [0, 0, 0]])[1]', [.5, .5, 0]]] }, h: ['Die Spalte j liegt in der Zukunft, wenn j größer als i ist.', '`return bedingung ? wert1 : wert2;`'], l: 'Eine einzige Zeile macht aus Attention ein Sprachmodell, das man ehrlich trainieren kann.' }
  ]
});

einheit({
  id: '24b', v: 2, t: 'Mehrere Köpfe', l: 'Ein Wort hat viele Fragen gleichzeitig. Also bekommt es mehrere kleine Attentions nebeneinander.',
  p: r`Jedes Kästchen ist eine der 32 Zahlen eines Wortes. Stell ein, auf wie viele Köpfe sie verteilt werden. Jeder Kopf hat eine eigene Farbe und stellt seine eigene Frage.

Schau auf die Zahl der Parameter. Was passiert damit, wenn du mehr Köpfe nimmst?`,
  fig: {
    h: 170, s: { e: 1 }, ctl: [['e', 'Köpfe', 0, 4, 1, e => 2 ** e]],
    zeig: (g, s) => { const h = 2 ** s.e, F = ['acc', 'apr', 't3', 't4'], b = Math.min(48, (g.W - 4) / 16); for (let i = 0; i < 32; i++) { const k = Math.floor(i * h / 32); g.kasten(2 + (i % 16) * b, 20 + Math.floor(i / 16) * 60, b - 3, 48, { f: F[k % 4], rx: 4 }); if (!(i % (32 / h)) && g.W > 360) g.text(2 + (i % 16) * b + b / 2 - 1.5, 50 + Math.floor(i / 16) * 60, k + 1, { a: 'middle', fs: 14, c: k % 4 ? 'ink' : 'w' }); } },
    aus: s => { const h = 2 ** s.e; return `${h} ${h > 1 ? 'Köpfe' : 'Kopf'} mit je ${32 / h} Zahlen. Parameter zusammen: <big>${4 * 32 * 32}</big>`; },
    ziel: ['Ziel: Jeder Kopf soll genau 4 Zahlen haben.', s => s.e === 3, 'Genau: 8 Köpfe mit je 4 Zahlen. Die Zahl der Parameter blieb die ganze Zeit gleich.']
  },
  z: [['d', 'wie viele Zahlen ein Wort insgesamt hat'], ['h', 'die Zahl der Köpfe (h wie „heads“)'], ['d_k', 'wie viele Zahlen ein einzelner Kopf bekommt']],
  f: r`Ein Wort will vieles gleichzeitig wissen: Wer ist gemeint? Welches Verb gehört dazu? Was stand direkt davor? Mit einer einzigen Frage müsste es sich entscheiden.

Darum teilt man die $d$ Zahlen auf mehrere **Köpfe** auf:

$$d_k = \frac dh$$

Jeder Kopf macht seine eigene kleine Attention. Danach legt man die Ergebnisse wieder hintereinander und mischt sie mit einer weiteren Matrix $W_O$.

Zusammen haben alle Köpfe

$$4 d^2 \text{ Parameter,}$$

**egal wie viele Köpfe es sind.** Mehr Köpfe kosten nichts extra, jeder sieht dafür nur einen kleineren Ausschnitt.`,
  b: r`$d = 12$ und 3 Köpfe:

1. Jeder Kopf bekommt $12 : 3 = 4$ Zahlen.
2. Parameter: $4 \cdot 12^2 = 4 \cdot 144 = 576$`,
  her: [
    [r`Wie viele Zahlen hat **ein** Kopf? Er braucht drei Matrizen, die aus $d$ Zahlen $d_k$ Zahlen machen.`, r`Jede Matrix hat $d \cdot d_k$ Zahlen, drei davon also $3 \cdot d \cdot d_k$.`],
    [r`Und alle $h$ Köpfe zusammen? Setz $d_k = \frac dh$ ein.`, r`$$h \cdot 3 \cdot d \cdot \frac dh = 3 d^2$$

Das $h$ kürzt sich weg! Dazu kommt $W_O$ mit $d^2$ Zahlen. Macht zusammen $4d^2$.`],
    [r`Wer entscheidet, welcher Kopf wonach sucht?`, r`Niemand. Die Köpfe starten zufällig und spezialisieren sich beim Training. Forschende haben Köpfe gefunden, die auf das Wort davor schauen, und andere, die wiederholte Textstellen suchen. Viele Köpfe lassen sich aber nicht so einfach beschreiben.`]
  ],
  merk: [['Mehrere Köpfe', r`d_k = \frac dh, \quad 4d^2 \text{ Parameter}`, 'Mehr Köpfe kosten nichts extra.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Wort hat 24 Zahlen, das Modell 6 Köpfe. Wie viele Zahlen bekommt jeder Kopf?`, a: 4, h: ['Gleichmäßig aufteilen.'], l: r`$24 : 6 = 4$`, r: () => 24 / 6 },
    { id: 'n2', e: 1, q: r`Du verdoppelst die Zahl der Köpfe, $d$ bleibt gleich. Was passiert mit der Zahl der Parameter?`, o: ['Sie verdoppelt sich.', 'Sie bleibt gleich.', 'Sie halbiert sich.'], a: 1, h: [r`Kommt $h$ in $4d^2$ vor?`], l: r`In $4d^2$ kommt $h$ nicht vor.` },
    { id: 'n3', q: r`$d = 10$. Wie viele Parameter hat die Attention mit allen Köpfen?`, a: 400, h: [r`$4 d^2$`], l: r`$4 \cdot 100 = 400$`, r: () => 4 * 10 ** 2 },
    { id: 'o24_0', g: R => { const d = [512, 768, 1024, 4096][ganz(R, 0, 3)], h = [8, 16, 32][ganz(R, 0, 2)]; return { q: r`Ein Modell hat $d = ${d}$ und ${h} Köpfe. Wie groß ist $d_k$?`, a: d / h, l: r`$\frac{${d}}{${h}} = ${d / h}$` }; }, q: '', h: ['Die d Zahlen werden gleichmäßig auf die Köpfe verteilt.'] },
    { id: 'n4', k: 1, q: r`Die Attention eines Modells hat 36 Millionen Parameter pro Block. Wie groß ist $d$?`, a: 3000, h: [r`$4d^2 = 36\,000\,000$`, r`Erst durch 4 teilen, dann die Wurzel ziehen.`], l: r`$d^2 = 9\,000\,000$, also $d = 3000$.`, r: () => Math.sqrt(36e6 / 4) }
  ]
});

const dreh = (v, w) => [v[0] * Math.cos(w) - v[1] * Math.sin(w), v[0] * Math.sin(w) + v[1] * Math.cos(w)];
einheit({
  v: 2, t: 'Wo steht welches Wort?', kurz: 'Position', l: 'Attention kennt keine Reihenfolge. Die Lösung: Jede Position bekommt eine Uhrzeit.',
  p: r`„Hund beißt Mann“ und „Mann beißt Hund“ haben dieselben Wörter. Das Modell braucht also etwas, das ihm die Stelle verrät. Zum Beispiel Zeiger, die sich mit jeder Stelle ein Stück weiterdrehen.

Schieb die Position. Nach wie vielen Schritten steht der schnelle Zeiger wieder am Anfang? Woran erkennt man die Stelle dann trotzdem noch?`,
  fig: {
    h: 250, s: { m: 0 }, ctl: [['m', 'Position im Text', 0, 36, 1]],
    zeig: (g, s) => { const R = Math.min(92, g.W / 4 - 14); [[g.W / 4, 40, 'acc', 'schnell: 40° pro Stelle'], [3 * g.W / 4, 5, 'apr', 'langsam: 5° pro Stelle']].forEach(([x, t, c, l]) => { g.roh(`<circle cx="${x}" cy="112" r="${R}" fill="none" stroke="var(--line)" stroke-width="2"/>`); g.linie(x + R - 8, 112, x + R, 112, { c: 'mut' }); const w = s.m * t * Math.PI / 180; g.pfeil(x, 112, x + R * .86 * Math.cos(w), 112 - R * .86 * Math.sin(w), { c, w: 4 }); g.text(x, 236, g.W < 480 ? l.replace(/ pro Stelle/, '') : l, { a: 'middle', fs: 14, c: 'mut' }); }); },
    aus: s => `schneller Zeiger: ${s.m * 40 % 360}°, langsamer Zeiger: ${s.m * 5}°`,
    ziel: ['Ziel: Der schnelle Zeiger steht nach einer vollen Runde wieder auf 0°.', s => s.m && s.m % 9 === 0, 'Genau, nach 9 Schritten. Der langsame Zeiger steht dort aber woanders, also ist die Stelle trotzdem eindeutig.']
  },
  z: [['m', 'die Position: das wievielte Wort im Text'], [r`\theta`, 'Theta, der Drehwinkel pro Stelle']],
  f: r`Attention vergleicht nur Fragen und Schilder. Wo ein Wort steht, sieht sie nicht. Diese Information muss man dazugeben. Es gibt zwei Wege:

**Weg 1, einfach:** Zu jedem Embedding wird ein gelernter Vektor für die Stelle 1, 2, 3 … addiert. So machte es GPT-2, und so macht es dein Mini-Modell in Kapitel 6.

**Weg 2, heute sehr verbreitet:** Man **dreht** Frage und Schild je nach Position. An Stelle $m$ um den Winkel

$$m \cdot \theta$$

Das Verfahren heißt **RoPE**. Es benutzt viele Zeiger mit verschiedenem Tempo, wie Sekunden-, Minuten- und Stundenzeiger. Erst alle zusammen verraten die genaue Stelle.`,
  b: r`Ein Zeiger dreht sich um $\theta = 30°$ pro Stelle. Wo steht er an Position 14?

1. $14 \cdot 30° = 420°$
2. Eine volle Runde abziehen: $420° - 360° = 60°$

Er steht wie an Position 2. Dieser eine Zeiger reicht also nicht.`,
  her: [
    [r`Warum merkt Attention ohne diese Hilfe nichts von der Reihenfolge?`, r`Jedes Paar wird einzeln verglichen, und am Ende wird addiert. Beim Addieren ist die Reihenfolge egal: $2 + 3 = 3 + 2$. Vertauschst du die Wörter, kommt für jedes Wort dasselbe heraus (solange keine Maske im Spiel ist).`],
    [r`Warum reicht ein einziger Zeiger nicht?`, r`Nach einer vollen Runde sieht alles wieder gleich aus. Mit vielen verschiedenen Tempi wiederholt sich die Kombination praktisch nie. So wird auch die Uhrzeit erst durch mehrere Zeiger eindeutig.`]
  ],
  a: [
    { id: 'n1', e: 1, g: R => { const m = ganz(R, 2, 8), t = ganz(R, 2, 4) * 10; return { q: r`Ein Zeiger dreht sich um ${t}° pro Stelle. Um wie viel Grad ist er an Position ${m} gedreht?`, a: m * t, l: r`$${m} \cdot ${t}° = ${m * t}°$` }; }, q: '', h: [r`$m \cdot \theta$`] },
    { id: 'n2', e: 1, q: r`Warum braucht ein Sprachmodell Positionen?`, o: ['Damit es schneller rechnet.', 'Weil die Reihenfolge der Wörter den Sinn ändert.', 'Damit das Vokabular kleiner wird.'], a: 1, h: ['Denk an Hund und Mann.'], l: 'Ohne Position wären beide Sätze für die Attention gleich.' },
    { id: 'o25_0', q: r`Ein Zeiger dreht sich pro Position um 10°. Bei welchem kleinsten Abstand (größer als 0) steht er wieder genauso?`, a: 36, h: ['Volle Umdrehung: 360°'], l: r`$360 : 10 = 36$. Allein könnte dieser Zeiger die Abstände 1 und 37 nicht unterscheiden.`, r: () => 360 / 10 },
    { id: 'o25_1', q: r`$\vec q = ${V(1, 0)}$ steht an Position 2 und dreht sich um 45° pro Position. Wohin zeigt er dann?`, a: [0, 1], tol: .01, h: [r`$2 \cdot 45° = 90°$`, r`$\cos 90° = 0$, $\sin 90° = 1$`], l: r`Nach $${V(0, 1)}$, eine Vierteldrehung nach links.`, r: () => dreh([1, 0], Math.PI / 2) }
  ]
});

einheit({
  id: '25b', v: 2, t: 'Nur der Abstand zählt', l: 'Warum Drehen so ein guter Trick ist: „zwei Wörter davor“ bedeutet überall im Text dasselbe.',
  p: r`Frage $\vec q$ und Schild $\vec k$ werden je nach Position gedreht, hier 20° pro Stelle.

Verschiebe beide Positionen. Wann ändert sich das Skalarprodukt, und wann bleibt es gleich?`,
  fig: {
    gleich: 1, h: 380, x: [-2.6, 2.6], y: [-2.2, 2.2], s: { m: 2, n: 5 }, ctl: [['m', 'Position von q', 0, 30, 1], ['n', 'Position von k', 0, 30, 1]],
    zeig: (g, s) => { g.gitter(); g.achsen(); const w = Math.PI / 9, q = dreh([1.8, 0], s.m * w), k = dreh([1.4, .9], s.n * w); g.kurve(x => Math.sqrt(Math.max(0, 1.8 ** 2 - x * x)), { c: 'line', w: 1, von: [-1.8, 1.8] }); g.kurve(x => -Math.sqrt(Math.max(0, 1.8 ** 2 - x * x)), { c: 'line', w: 1, von: [-1.8, 1.8] }); g.pfeil(0, 0, ...q, { c: 'acc', w: 3 }); g.pfeil(0, 0, ...k, { c: 'apr', w: 3 }); g.text(...q, 'q', { dx: 10, c: 'acc', fs: 18 }); g.text(...k, 'k', { dx: 10, c: 'apr', fs: 18 }); },
    aus: s => { const w = Math.PI / 9, q = dreh([1.8, 0], s.m * w), k = dreh([1.4, .9], s.n * w); return `Abstand der Positionen: ${zahl(s.n - s.m, 0)}, Skalarprodukt <big>${zahl(q[0] * k[0] + q[1] * k[1], 3)}</big>`; },
    ziel: ['Ziel: Stell beide Positionen über 20 und erreiche dasselbe Skalarprodukt wie bei 2 und 5.', s => s.m > 20 && s.n > 20 && s.n - s.m === 3, 'Genau: Es zählt nur der Abstand 3. Wo im Text das Paar steht, ist egal.']
  },
  z: [['m', r`die Position von $\vec q$`], ['n', r`die Position von $\vec k$`], [r`\theta`, 'der Drehwinkel pro Stelle']],
  f: r`Das Skalarprodukt hängt nur von den Längen und vom Winkel **zwischen** den Pfeilen ab (Einheit 6b).

Beim Drehen bleiben die Längen gleich. Und der Winkel zwischen den Pfeilen ändert sich nur, wenn sich der eine weiter dreht als der andere, also um

$$(n - m) \cdot \theta$$

Darin steckt nur der **Abstand** $n - m$. Ob das Paar am Anfang oder am Ende des Textes steht, ist egal. So muss das Modell „das Wort direkt davor“ nur einmal lernen.`,
  b: r`$\theta = 20°$. Vor dem Drehen zeigen $\vec q$ und $\vec k$ in dieselbe Richtung, beide sind 1 lang. $\vec q$ steht an Position 4, $\vec k$ an Position 7.

1. Abstand: $7 - 4 = 3$
2. Winkel dazwischen: $3 \cdot 20° = 60°$
3. Skalarprodukt: $1 \cdot 1 \cdot \cos 60° = 0{,}5$

An den Positionen 104 und 107 käme genau dasselbe heraus.`,
  her: [
    [r`$\vec q$ hat vor dem Drehen den Winkel $\alpha$, $\vec k$ den Winkel $\beta$. Welche Winkel haben sie danach?`, r`$\vec q$ steht an Position $m$, also $\alpha + m\theta$. $\vec k$ steht an Position $n$, also $\beta + n\theta$.`],
    [r`Wie groß ist jetzt der Winkel dazwischen?`, r`$$(\beta + n\theta) - (\alpha + m\theta) = \underbrace{\beta - \alpha}_{\text{vorher}} + (n - m)\,\theta$$

Von den Positionen bleibt nur ihr Abstand übrig.`]
  ],
  merk: [['Drehen nach Position (RoPE)', r`\text{Winkel} = \text{vorher} + (n - m)\,\theta`, 'Es zählt nur der Abstand der beiden Wörter.']],
  a: [
    { id: 'n1', e: 1, q: r`$\vec q$ steht an Position 12, $\vec k$ an Position 15. Wie groß ist der Abstand $n - m$?`, a: 3, h: ['Einfach abziehen.'], l: r`$15 - 12 = 3$`, r: () => 15 - 12 },
    { id: 'n2', e: 1, q: r`Zwei Wörter stehen an den Positionen 2 und 5. Wo kommt dasselbe Skalarprodukt heraus, wenn dieselben Wörter dort stehen?`, o: ['an 20 und 23', 'an 20 und 50', 'an 5 und 5'], a: 0, h: ['Welches Paar hat denselben Abstand?'], l: 'Nur bei 20 und 23 ist der Abstand auch 3.' },
    { id: 'o25_2', q: r`Vor der Drehung ist der Winkel zwischen $\vec q$ und $\vec k$ gleich 0, beide haben die Länge 1. $\theta = 30°$. Position von $\vec q$: 7, Position von $\vec k$: 9. Wie groß ist das Skalarprodukt nach der Drehung?`, a: .5, tol: .002, h: [r`Nur der Abstand zählt: $9 - 7 = 2$.`, r`$\cos(2 \cdot 30°)$`], l: r`$\cos 60° = 0,5$`, r: () => { const t = Math.PI / 6, a = dreh([1, 0], 7 * t), b = dreh([1, 0], 9 * t); return a[0] * b[0] + a[1] * b[1]; } },
    { id: 'o25_3', k: 1, k: 1, q: r`Beweise mit Koordinaten statt mit Winkeln, dass eine Drehung die Länge nicht ändert: Zeige $(q_1 \cos w - q_2 \sin w)^2 + (q_1 \sin w + q_2 \cos w)^2 = q_1^2 + q_2^2$.`, frei: 1, h: ['Beide Klammern mit den binomischen Formeln auflösen.', r`$\sin^2 w + \cos^2 w = 1$`], l: r`Ausmultipliziert:

$$q_1^2 \cos^2 w - 2 q_1 q_2 \cos w \sin w + q_2^2 \sin^2 w + q_1^2 \sin^2 w + 2 q_1 q_2 \sin w \cos w + q_2^2 \cos^2 w$$

Die gemischten Glieder heben sich auf. Der Rest ist $q_1^2(\cos^2 w + \sin^2 w) + q_2^2(\sin^2 w + \cos^2 w) = q_1^2 + q_2^2$. $\blacksquare$

Das ist nützlich: RoPE verändert nie, wie laut ein Vektor ist, nur wohin er zeigt.` }
  ],
  q: ['[Su u. a., RoFormer: Enhanced Transformer with Rotary Position Embedding (2021)](https://arxiv.org/abs/2104.09864)']
});

einheit({
  v: 2, t: 'Dazuschreiben statt ersetzen', kurz: 'Restverbindung', l: 'Ein kleines Plus macht es möglich, hundert Schichten übereinander zu trainieren.',
  p: r`Beim Lernen läuft der Gradient rückwärts durch alle Schichten. In jeder wird er mit einer Zahl malgenommen. Beere zeigt, wie viel ohne das Plus ankommt, Aprikose, wie viel mit dem Plus ankommt.

Stell 30 Schichten ein. Was bleibt vom Gradienten ohne das Plus übrig?`,
  fig: {
    h: 330, x: [0, 30], y: [0, 3.2], s: { n: 5, f: .5 }, ctl: [['n', 'Schichten', 1, 30, 1], ['f', 'Faktor pro Schicht ohne Plus', .1, .9, .1]],
    zeig: (g, s) => { g.achsen('Schichten', ''); g.skala([10, 20], [1, 2, 3]); g.kurve(x => s.f ** x, { c: 'acc' }); g.kurve(x => 1.02 ** x, { c: 'apr' }); g.pt(s.n, s.f ** s.n, { c: 'acc' }); g.pt(s.n, 1.02 ** s.n, { c: 'apr' }); },
    aus: s => { const v = s.f ** s.n; return `Ohne Plus kommt an: <big>${v < .001 ? 'weniger als 0,001' : zahl(v, 3)}</big>, mit Plus: ${zahl(1.02 ** s.n, 2)}`; },
    ziel: ['Ziel: Ohne Plus soll weniger als ein Tausendstel ankommen.', s => s.f ** s.n < .001, 'So ging es tiefen Netzen früher: Die ersten Schichten lernten fast nichts.']
  },
  z: [[r`\vec x`, 'der Vektor eines Wortes auf dem Weg durch das Modell'], [r`f(\vec x)`, 'was eine Schicht ausrechnet'], [r`\leftarrow`, 'der alte Wert wird durch den neuen ersetzt']],
  f: r`Eine Schicht ersetzt den Vektor nicht, sie schreibt nur etwas **dazu**:

$$\vec x \leftarrow \vec x + f(\vec x)$$

Das nennt man **Restverbindung**. Stell dir eine Tafel vor, die durch das ganze Modell gereicht wird. Jede Schicht liest sie und ergänzt eine Notiz. Nichts wird weggewischt.

Der Vorteil zeigt sich beim Lernen. Die Ableitung von $x + f(x)$ ist

$$1 + f'(x)$$

Wegen der **1** kommt der Gradient immer durch, auch wenn $f'$ winzig ist.`,
  b: r`Eine Schicht hat die Ableitung $f' = 0{,}1$. Wie viel kommt nach 3 Schichten an?

1. Ohne Plus: $0{,}1 \cdot 0{,}1 \cdot 0{,}1 = 0{,}001$
2. Mit Plus ist der Faktor $1 + 0{,}1 = 1{,}1$, also $1{,}1^3 \approx 1{,}33$

Ohne Plus ist fast alles weg, mit Plus nicht.`,
  her: [
    [r`Warum werden die Faktoren überhaupt miteinander malgenommen?`, r`Das ist die Kettenregel. Schichten hintereinander sind verschachtelte Funktionen, und bei denen werden die Ableitungen malgenommen (Einheit 11b).`],
    [r`Was steht am Ende auf der Tafel?`, r`Das Embedding vom Anfang plus alle Notizen aller Schichten. Spätere Schichten können lesen, was frühere notiert haben. Forschende nennen die Tafel **Residual Stream**.`]
  ],
  merk: [['Restverbindung', r`\vec x \leftarrow \vec x + f(\vec x)`, 'Nur dazuschreiben. Die Ableitung ist 1 plus etwas.']],
  a: [
    { id: 'n1', e: 1, q: r`$\vec x = ${V(2, 5)}$, die Schicht rechnet $f(\vec x) = ${V(1, -1)}$ aus. Welcher Vektor geht weiter? (Zwei Zahlen)`, a: [3, 4], h: ['Addieren, nicht ersetzen.'], l: r`$${V(2, 5)} + ${V(1, -1)} = ${V(3, 4)}$`, r: () => [2 + 1, 5 - 1] },
    { id: 'n2', e: 1, q: r`Eine Schicht hat $f'(x) = 0,3$. Wie groß ist die Ableitung von $x + f(x)$?`, a: 1.3, h: [r`Die Ableitung von $x$ ist 1.`], l: r`$1 + 0,3 = 1,3$`, r: () => 1 + .3 },
    { id: 'n3', q: r`Ohne Plus: Jede Schicht nimmt den Gradienten mit 0,5 mal. Wie viel ist nach 4 Schichten übrig?`, a: .0625, tol: .0006, h: [r`$0,5^4$`], l: r`$0,5 \cdot 0,5 \cdot 0,5 \cdot 0,5 = 0,0625$`, r: () => .5 ** 4 },
    { id: 'n4', q: r`Eine Schicht hat nichts Sinnvolles zu sagen. Was sollte sie lernen, damit sie nicht stört?`, o: [r`$f(\vec x) = \vec 0$`, r`$f(\vec x) = \vec x$`, r`$f(\vec x) = -\vec x$`], a: 0, h: [r`$\vec x + f(\vec x)$ soll $\vec x$ bleiben.`], l: 'Sie addiert einfach nichts. Das ist leicht zu lernen: alle Gewichte klein halten.' },
    { id: 'o26_3', k: 1, k: 1, q: r`Ein Block ohne Restverbindung hat die Ableitung $0,9$, einer mit Restverbindung $1 + 0,01$. Wie groß ist der Gradient nach 100 Blöcken in beiden Fällen? (Zwei Werte. Eine Rundung auf zwei Stellen reicht.)`, a: [.9 ** 100, 1.01 ** 100], tol: .01, h: [r`$0,9^{100}$ und $1,01^{100}$. Hilft der Logarithmus?`, r`$0,9^{100} = e^{100 \ln 0,9} \approx e^{-10,5}$`], l: r`$0,9^{100} \approx 0,00003$ und $1,01^{100} \approx 2,70$. Der erste Block lernt praktisch nichts, der zweite problemlos. Der zweite Wert ist übrigens fast $e$, denn $(1 + \frac1n)^n \to e$.`, r: () => [Math.exp(100 * Math.log(.9)), Math.exp(100 * Math.log(1.01))] }
  ]
});

einheit({
  id: '26b', v: 2, t: 'Der Transformer-Block', l: 'Schauen, nachdenken, dazuschreiben. Und das Ganze viele Male übereinander.',
  p: r`So ist ein Sprachmodell gebaut. Lies das Bild von unten nach oben. Stell Breite und Zahl der Blöcke ein und beobachte, wo die Parameter stecken.

Finde heraus: Was wirkt stärker, doppelte Breite oder doppelt so viele Blöcke?`,
  fig: {
    h: 400, s: { d: 768, n: 12 }, ctl: [['d', 'Breite d', 64, 4096, 64], ['n', 'Blöcke', 1, 96, 1]],
    zeig: (g, s) => { const m = g.W < 560 ? g.W * .28 : g.W * .3, B = Math.min(230, g.W * .5); const K = (y, h, t, f) => { g.kasten(m - B / 2, y, B, h, { f }); g.text(m, y + h / 2 + 5, t, { a: 'middle' }); }; g.linie(m, 4, m, 396, { c: 'line', w: 3 }); K(6, 36, 'Logits, Softmax', 't4'); g.roh(`<rect x="${m - B / 2 - 14}" y="64" width="${B + 28}" height="246" rx="14" fill="none" stroke="var(--mut)" stroke-dasharray="4 5"/>`); K(92, 40, 'MLP: nachdenken', 't1'); g.text(m, 82, '⊕', { a: 'middle', fs: 18, c: 'acc' }); K(142, 28, 'Norm', 't3'); K(220, 40, 'Attention: schauen', 't2'); g.text(m, 210, '⊕', { a: 'middle', fs: 18, c: 'acc' }); K(270, 28, 'Norm', 't3'); K(346, 40, 'Embedding', 't4'); const x = m + B / 2 + 36, z = (t, y, v) => { g.text(x, y, t, { c: 'mut', fs: 13 }); g.text(x, y + 24, zahl(v / 1e6, v < 1e8 ? 1 : 0) + ' Mio.', { fs: 18 }); }; z('MLP', 104, 8 * s.d * s.d * s.n); z('Attention', 224, 4 * s.d * s.d * s.n); z(g.W < 500 ? 'Embedding' : 'Embedding (50 000 Tokens)', 350, 5e4 * s.d); g.text(x, 186, g.W < 500 ? `${s.n} Blöcke` : `${s.n} Blöcke übereinander`, { c: 'acc', fs: 14 }); },
    aus: s => { const p = 12 * s.d * s.d * s.n + 5e4 * s.d; return `zusammen <big>${p >= 1e9 ? zahl(p / 1e9, 1) + ' Milliarden' : zahl(p / 1e6, 0) + ' Millionen'}</big> Parameter`; },
    ziel: ['Ziel: Bau GPT-3 nach. Es hat etwa 175 Milliarden Parameter, d = 12 288 und 96 Blöcke. Hier gibt es nur d bis 4096: Wie viel schaffst du damit?', s => s.d === 4096 && s.n === 96, '19,5 Milliarden. Die dreifache Breite von GPT-3 bringt die neunfache Menge.']
  },
  z: [['d', 'die Breite: wie viele Zahlen jedes Wort hat'], ['N', 'wie viele Blöcke übereinander stehen'], [r`\text{MLP}`, 'das kleine Netz aus Kapitel 3'], [r`\text{Norm}`, 'bringt jeden Vektor auf eine einheitliche Größe']],
  f: r`Ein Block hat zwei Teile, und beide kennst du:

1. **Attention:** Jedes Wort holt sich etwas von den anderen Wörtern.
2. **MLP:** Ein kleines Netz denkt über jedes Wort einzeln nach.

Beide schreiben ihr Ergebnis nur dazu. Vorher sorgt eine **Norm** dafür, dass die Zahlen nicht immer größer werden.

Wie viele Parameter hat ein Block?

$$\underbrace{4d^2}_{\text{Attention}} + \underbrace{8d^2}_{\text{MLP}} = 12\,d^2$$

Und das ganze Modell mit $N$ Blöcken (ohne die Embedding-Tabelle):

$$12 \cdot N \cdot d^2$$

Das ist der Bauplan der ganzen Familie, zu der GPT und die anderen großen Sprachmodelle gehören. Die genauen Einzelheiten halten Firmen oft geheim.`,
  b: r`$d = 100$ und 2 Blöcke:

1. $d^2 = 10\,000$
2. Ein Block: $12 \cdot 10\,000 = 120\,000$
3. Zwei Blöcke: $240\,000$ Parameter`,
  her: [
    [r`Woher kommen die $8d^2$ im MLP? Üblich ist: Aus $d$ Zahlen werden $4d$ gemacht und dann wieder $d$.`, r`Die erste Matrix hat $d \cdot 4d = 4d^2$ Zahlen, die zweite noch einmal $4d \cdot d = 4d^2$. Zusammen $8d^2$.`],
    [r`Warum wirkt doppelte Breite stärker als doppelt so viele Blöcke?`, r`$N$ kommt einfach vor, $d$ zum Quadrat. Doppelt so viele Blöcke sind doppelt so viele Parameter, doppelte Breite sind viermal so viele.`]
  ],
  merk: [['Transformer-Block', r`\vec x \leftarrow \vec x + f(\text{Norm}(\vec x))`, 'Erst Attention, dann MLP, beide nur als Ergänzung.'], ['Parameter', r`\approx 12\,N d^2`, 'N Blöcke, Breite d. Doppelte Breite: vierfache Größe.']],
  a: [
    { id: 'n1', e: 1, q: r`$d = 10$. Wie viele Parameter hat ein einziger Block ungefähr?`, a: 1200, h: [r`$12 \cdot d^2$`], l: r`$12 \cdot 100 = 1200$`, r: () => 12 * 10 ** 2 },
    { id: 'o26_2', e: 1, q: r`Welcher Teil des Blocks lässt Information von einem Token zum anderen fließen?`, o: ['nur Attention', 'nur das MLP', 'beide'], a: 0, h: ['Das MLP bekommt immer nur einen einzigen Vektor zu sehen.'], l: 'Das MLP arbeitet an jeder Stelle einzeln und überall gleich. Nur Attention verbindet die Stellen.' },
    { id: 'n2', q: r`Du verdreifachst die Breite $d$. Auf das Wievielfache wächst die Zahl der Parameter?`, a: 9, h: [r`$d$ steht im Quadrat.`], l: r`$3^2 = 9$`, r: () => 3 ** 2 },
    { id: 'o26_0', g: R => { const d = [1000, 2000, 3000, 5000][ganz(R, 0, 3)], n = [10, 20, 50, 100][ganz(R, 0, 3)], p = 12 * n * d * d / 1e9; return { q: r`Schätze mit $12 N d^2$: Wie viele **Milliarden** Parameter hat ein Modell mit $d = ${d}$ und ${n} Blöcken (ohne Embedding)?`, a: p, tol: p * .001, l: r`$12 \cdot ${n} \cdot ${d}^2 = ${zahl(p, 2)}$ Milliarden` }; }, q: '', h: [r`$1000^2 = 10^6$`, 'Eine Milliarde ist 10 hoch 9.'] },
    { id: 'o26_1', k: 1, q: r`GPT-3 hat $N = 96$ und $d = 12\,288$. Was sagt die Schätzung $12 N d^2$ in Milliarden?`, a: 173.9, tol: 1, h: [r`$12\,288^2 \approx 1,51 \cdot 10^8$`], l: r`$12 \cdot 96 \cdot 1,51 \cdot 10^8 \approx 174$ Milliarden. Offiziell sind es 175. Du kannst jetzt die Größe eines der berühmtesten Modelle auf einem Zettel ausrechnen.`, r: () => 12 * 96 * 12288 ** 2 / 1e9 }
  ],
  q: ['[Brown u. a., Language Models are Few-Shot Learners (GPT-3, 2020)](https://arxiv.org/abs/2005.14165)']
});

const SCHREIB = { Die: [['Katze', 2.2], ['KI', 1.6], ['Sonne', 1]], Katze: [['schläft', 2], ['jagt', 1.2], ['rechnet', -1]], KI: [['rechnet', 2.2], ['schläft', -.5], ['jagt', -1]], Sonne: [['scheint', 2.4], ['schläft', -.4], ['rechnet', -1.5]], schläft: [['heute', 1.4], ['nie', .9], ['.', .7]], jagt: [['heute', 1.2], ['nie', .8], ['.', .4]], rechnet: [['heute', .9], ['nie', .2], ['.', 1.1]], scheint: [['heute', 1.8], ['nie', -.3], ['.', .9]], heute: [['nicht', .3], ['wieder', .9], ['.', 1.2]], nie: [['wieder', .8], ['heute', -1], ['.', 1.5]], nicht: [['.', 2], ['wieder', -.5], ['nie', -2]], wieder: [['.', 2], ['nicht', .4], ['nie', -1]] };
einheit({
  v: 2, t: 'Wort für Wort schreiben', kurz: 'Die Schreibschleife', l: 'Ein Sprachmodell sagt immer nur ein einziges Wort voraus. Ein ganzer Text entsteht durch Wiederholen.',
  p: r`Dieses Mini-Modell kennt nur ein paar Wörter. Drück auf „Nächstes Wort würfeln“, bis der Satz fertig ist. Fang dann von vorn an: Kommt derselbe Satz heraus?

Probier es noch einmal mit sehr niedriger und mit sehr hoher Temperatur.`,
  fig: {
    h: 200, s: { T: 1, w: ['Die'], n: 0 }, ctl: [['T', 'Temperatur', .1, 3, .1]],
    knopf: [['Nächstes Wort würfeln', s => { const L = SCHREIB[s.w[s.w.length - 1]]; if (!L || s.w.length > 9) return; const p = soft(L.map(x => x[1]), s.T); let u = Math.random(), i = 0; while (i < 2 && (u -= p[i]) > 0) i++; s.w = [...s.w, L[i][0]]; if (L[i][0] === '.') s.n++; }], ['Von vorn', s => { s.w = ['Die']; }]],
    zeig: (g, s) => { g.text(2, 34, s.w.join(' ').replace(' .', '.'), { fs: g.W < 480 ? 18 : 24, se: 1 }); const L = SCHREIB[s.w[s.w.length - 1]]; if (!L) return g.text(2, 90, 'Der Satz ist fertig.', { c: 'mut' }); const p = soft(L.map(x => x[1]), s.T); g.balken(L.map(([t], i) => [t === '.' ? 'Punkt' : t, p[i], zahl(p[i] * 100, 0) + ' %']), { y: 66, h: 40, n: 90, r: 60 }); },
    aus: s => s.w[s.w.length - 1] === '.' ? 'Satzende gewürfelt.' : `Bisher ${s.w.length} ${s.w.length > 1 ? 'Wörter' : 'Wort'}. Unten stehen die Chancen für das nächste.`,
    ziel: ['Ziel: drei fertige Sätze', s => s.n > 2, 'Geschafft. Jede Antwort eines Chatbots entsteht genau so.']
  },
  z: [['T', 'die Temperatur aus Einheit 17b']],
  f: r`Ein Sprachmodell schreibt in einer Schleife:

1. Den ganzen bisherigen Text hineingeben. Heraus kommen Punktzahlen für das nächste Token.
2. Punktzahlen durch $T$ teilen, Softmax, ein Token auswählen.
3. Das Token anhängen und wieder bei 1 beginnen.

Zum Auswählen gibt es zwei einfache Wege:

- **Immer das Wahrscheinlichste.** Das ist vorhersehbar, dreht sich bei langen Texten aber gern im Kreis.
- **Würfeln.** Die Temperatur regelt, wie mutig.

Das Würfeln erklärt, warum dieselbe Frage zweimal verschiedene Antworten bekommen kann.`,
  b: r`Ein Modell wählt an jeder Stelle mit 90 % Chance ein vernünftiges Wort. Wie wahrscheinlich sind 3 vernünftige Wörter hintereinander?

1. Nacheinander heißt malnehmen: $0{,}9 \cdot 0{,}9 \cdot 0{,}9$
2. $= 0{,}729$, also nur noch 73 %`,
  her: [
    [r`Was passiert, wenn die Temperatur fast 0 ist?`, r`Jeder Vorsprung wird durch eine winzige Zahl geteilt und dadurch riesig. Das beste Wort bekommt praktisch 100 %. Das ist dasselbe wie „immer das Wahrscheinlichste“.`],
    [r`Was, wenn das Modell mitten im Text ein schlechtes Wort würfelt?`, r`Es kann das Wort nicht zurücknehmen, denn es ist angehängt und gehört ab jetzt zum Text. Das Modell muss damit weiterschreiben. Darum sind kleine Fehlerraten bei langen Antworten so wichtig.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Eine Antwort hat 200 Tokens. Wie oft muss das Modell dafür die Schleife durchlaufen?`, a: 200, h: ['Ein Durchlauf bringt ein Token.'], l: '200-mal, einmal pro Token.', r: () => 200 },
    { id: 'o27_1', e: 1, q: r`Welche Einstellung passt zu „Rechne 17 mal 23 aus“?`, o: ['hohe Temperatur, damit es kreativ wird', 'niedrige Temperatur, denn es gibt eine richtige Antwort', 'egal, Temperatur ändert nur den Stil'], a: 1, h: ['Soll hier gewürfelt werden?'], l: 'Bei einer einzigen richtigen Antwort ist jede Streuung nur Risiko. Bei Gedichten oder Ideensammlungen ist es umgekehrt.' },
    { id: 'o27_2', g: R => { const p = [.9, .95, .99, .98][ganz(R, 0, 3)], n = [10, 20, 50, 100][ganz(R, 0, 3)]; return { q: r`Ein Modell wählt an jeder Stelle mit Wahrscheinlichkeit $${zahl(p)}$ ein vernünftiges Token. Wie wahrscheinlich ist ein Text aus ${n} Tokens **ganz ohne** Ausrutscher?`, a: p ** n, tol: .003, l: r`$${zahl(p)}^{${n}} \approx ${zahl(p ** n, 3)}$. Kleine Fehlerraten summieren sich bei langen Texten.` }; }, q: '', h: ['Produktregel: immer wieder mit derselben Zahl malnehmen.'] },
    { id: 'n2', k: 1, q: r`Ein Modell soll 100 Tokens schreiben und dabei mit mindestens 90 % Chance **keinen** Ausrutscher machen. Wie sicher muss es an jeder Stelle mindestens sein? (in Prozent)`, a: 99.89, tol: .012, h: [r`$p^{100} = 0,9$`, r`Logarithmus: $100 \ln p = \ln 0,9$`], l: r`$\ln p = \frac{\ln 0,9}{100} \approx -0,00105$, also $p \approx 0,9989$. Das sind 99,89 %.`, r: () => 100 * .9 ** .01 }
  ]
});

const NW = [['Matte', 3.1], ['Couch', 2.6], ['Fensterbank', 2.2], ['Heizung', 1.6], ['Lauer', 1.2], ['Straße', .5], ['Wolke', -.6], ['Steuererklärung', -1.4]];
const topp = (T0, P0) => { const p = soft(NW.map(x => x[1]), T0); let s = 0; const drin = p.map(v => { const d = s < P0 - 1e-9; s += v; return d; }), S = p.reduce((a, v, i) => a + (drin[i] ? v : 0), 0); return p.map((v, i) => drin[i] ? v / S : 0); };
einheit({
  id: '27b', v: 2, t: 'Top-p: den Unsinn abschneiden', kurz: 'Top-p', l: 'Jedes unsinnige Wort ist fast unmöglich. Aber es gibt sehr viele davon.',
  p: r`„Die Katze liegt auf der …“ Stell Temperatur und **Top-p** ein und lass dann 100-mal würfeln. Die dünnen Striche zeigen, was tatsächlich gewürfelt wurde.

Finde eine Einstellung, bei der es abwechslungsreich bleibt, aber die Katze nie auf der Steuererklärung liegt.`,
  fig: {
    h: 300, s: { T: 1.4, P: 1, w: null }, ctl: [['T', 'Temperatur', .1, 3, .1], ['P', 'Top-p', .05, 1, .05]], nach: s => { s.w = null; },
    knopf: [['100-mal würfeln', s => { const p = topp(s.T, s.P); s.w = p.map(() => 0); for (let n = 0; n < 100; n++) { let u = Math.random(), i = 0; while (i < 7 && (u -= p[i]) > 0) i++; s.w[i]++; } }]],
    zeig: (g, s) => { const p = topp(s.T, s.P); g.balken(NW.map(([t], i) => [t, p[i], p[i] ? zahl(p[i] * 100, 1) + ' %' : 'raus', i ? 'apr2' : 'acc']), { y: 4, h: 36, n: 130, r: 66 }); if (s.w) s.w.forEach((n, i) => { if (n) { const x = 130 + (g.W - 196) * n / 100; g.linie(x, 4 + i * 36, x, 34 + i * 36, { c: 'ink', w: 2.5 }); } }); },
    aus: s => s.w ? `Gewürfelt: ${NW.map(([t], i) => s.w[i] ? `${t} ${s.w[i]}` : '').filter(Boolean).join(', ')}` : 'Noch nicht gewürfelt.',
    ziel: ['Ziel: mindestens vier Wörter im Rennen, „Wolke“ und „Steuererklärung“ ganz ausgeschlossen', s => { const p = topp(s.T, s.P); return p[3] > 0 && !p[6] && !p[7]; }, 'Geschafft. Top-p schneidet den unsinnigen Rest ab, die Temperatur regelt die Abwechslung darüber.']
  },
  z: [['p', 'die Grenze: wie viel Wahrscheinlichkeit zusammenkommen soll, zum Beispiel 0,9']],
  f: r`**Top-p** schneidet die schlechten Kandidaten ab:

1. Sortiere alle Tokens, das wahrscheinlichste zuerst.
2. Zähl von oben zusammen, bis die Summe **mindestens** $p$ erreicht.
3. Wirf alle anderen weg.
4. Teile die übrigen durch ihre Summe. Dann ergeben sie wieder 1.

Ist sich das Modell sicher, bleiben von selbst nur ein oder zwei Kandidaten übrig. Ist vieles möglich, bleiben viele.`,
  b: r`Chancen: 0,6; 0,3; 0,1. Die Grenze ist $p = 0{,}8$.

1. Erstes Token: 0,6. Das reicht noch nicht.
2. Zweites dazu: $0{,}6 + 0{,}3 = 0{,}9 \ge 0{,}8$. Stopp.
3. Das dritte fliegt raus.
4. Neu verteilen: $\frac{0{,}6}{0{,}9} \approx 0{,}67$ und $\frac{0{,}3}{0{,}9} \approx 0{,}33$`,
  her: [
    [r`Warum reicht Temperatur allein oft nicht? Denk an 50 000 Tokens, von denen 49 900 unsinnig sind, jedes mit nur 0,0002 %.`, r`Zusammen sind das $49\,900 \cdot 0{,}000002 \approx 10\,\%$. In jedem zehnten Schritt käme also Unsinn heraus. Einzeln ist jedes Unsinnswort fast unmöglich, aber es gibt sehr viele davon. Top-p schneidet genau diesen langen Schwanz ab.`],
    [r`Warum nicht einfach immer die besten 10 Tokens nehmen (das hieße Top-k)?`, r`Weil es darauf ankommt, wie sicher das Modell ist. Nach „Die Hauptstadt von Frankreich ist“ gibt es nur ein vernünftiges Wort, nach „Ich mag“ Tausende. Top-p passt die Zahl der Kandidaten von selbst an, eine feste Zahl $k$ nicht.`]
  ],
  merk: [['Top-p', r`\sum_{\text{behalten}} p_i \ge p`, 'So wenige der besten Tokens wie nötig, dann neu auf 1 bringen.']],
  a: [
    { id: 'n1', e: 1, q: r`Die Chancen sind 0,7; 0,2; 0,1. Die Grenze ist $p = 0,6$. Wie viele Tokens bleiben übrig?`, a: 1, h: ['Reicht schon das erste?'], l: r`$0,7 \ge 0,6$, also bleibt nur das erste.`, r: () => { let s = 0, n = 0; for (const x of [.7, .2, .1]) { if (s >= .6) break; s += x; n++; } return n; } },
    { id: 'n2', e: 1, q: r`Die Chancen sind 0,4; 0,3; 0,2; 0,1. Die Grenze ist $p = 0,85$. Wie viele Tokens bleiben übrig?`, a: 3, h: ['0,4, dann 0,7, dann …'], l: r`$0,4 + 0,3 + 0,2 = 0,9 \ge 0,85$. Drei bleiben.`, r: () => { let s = 0, n = 0; for (const x of [.4, .3, .2, .1]) { if (s >= .85) break; s += x; n++; } return n; } },
    { id: 'n3', q: r`Zwei Tokens bleiben übrig, mit den Chancen 0,5 und 0,25. Welche Chance hat das erste nach dem Neuverteilen?`, a: 2 / 3, tol: .005, h: [r`Durch die Summe $0,75$ teilen.`], l: r`$\frac{0,5}{0,75} = \frac23 \approx 0,67$`, r: () => .5 / .75 },
    { id: 'o27_0', q: r`Die Chancen sind $0,5;\ 0,3;\ 0,15;\ 0,05$. Du benutzt Top-p mit $p = 0,75$. Welche Chance hat das erste Token danach?`, a: .625, tol: .002, h: [r`Wie viele Tokens braucht man, bis die Summe mindestens 0,75 ist?`, r`$0,5 + 0,3 = 0,8 \ge 0,75$. Zwei bleiben.`], l: r`$\frac{0,5}{0,8} = 0,625$`, r: () => .5 / (.5 + .3) },
    { id: 'o27_3', k: 1, k: 1, q: co(r`Schreib Top-p als Funktion. ~p~ ist schon absteigend sortiert. Gib eine gleich lange Liste zurück, in der Weggeworfenes 0 ist und der Rest zusammen 1 ergibt. Hier gibt es keine Lücken mehr, nur eine leere Funktion.`), code: { start: `function topP(p, grenze) {
  // 1. Von vorn aufsummieren, bis die Summe die Grenze erreicht
  // 2. Den Rest auf 0 setzen
  // 3. Alles durch die Summe teilen

}`, loesung: `function topP(p, grenze) {
  let summe = 0, n = 0;
  while (n < p.length && summe < grenze) {
    summe += p[n];
    n++;
  }
  return p.map((v, i) => i < n ? v / summe : 0);
}`, tests: [['topP([0.5, 0.25, 0.25], 0.7)', [2 / 3, 1 / 3, 0]], ['topP([0.5, 0.25, 0.25], 0.1)', [1, 0, 0]], ['topP([0.5, 0.25, 0.25], 1)', [.5, .25, .25]]] }, h: ['Merk dir zwei Zahlen: die Summe bisher und wie viele Tokens schon drin sind. `let summe = 0, n = 0;`', '`while (n < p.length && summe < grenze) { … }` läuft, solange die Grenze nicht erreicht ist.', 'Am Ende: `return p.map((v, i) => i < n ? v / summe : 0);`'], l: 'Das ist im Kern derselbe Code, der bei jedem Token eines KI-Dienstes mit Top-p läuft.' }
  ],
  q: ['[Holtzman u. a., The Curious Case of Neural Text Degeneration (2019)](https://arxiv.org/abs/1904.09751)']
});
