kapitel(5, 'Wie ein Sprachmodell rechnet');

const bpeStart = () => ({ w: ['der', 'der', 'der', 'dieser', 'dieser', 'jeder', 'jeder', 'lieder', 'feder', 'leder'].map(t => [...t]), n: 0, letzte: '' });
const bpePaare = W => { const m = new Map(); for (const w of W) for (let i = 0; i + 1 < w.length; i++) { const k = w[i] + '|' + w[i + 1]; m.set(k, (m.get(k) || 0) + 1); } return [...m].sort((a, b) => b[1] - a[1]); };
einheit({
  t: 'Text wird zu Tokens', kurz: 'Tokens', l: 'Ein Modell liest weder Buchstaben noch Wörter, sondern Stücke dazwischen. Welche das sind, lernt es durch Zählen.',
  p: r`Oben steht ein winziger Übungstext, in Buchstaben zerlegt. Unten siehst du, welche Nachbarn am häufigsten nebeneinander stehen.

Drück mehrmals auf „Häufigstes Paar verschmelzen“. Welches Stück entsteht zuerst, und warum gerade dieses?`,
  fig: {
    h: 330, s: bpeStart(), knopf: [['Häufigstes Paar verschmelzen', s => { const p = bpePaare(s.w)[0]; if (!p || p[1] < 2) return; const [a, b] = p[0].split('|'); s.w = s.w.map(w => { const o = []; for (let i = 0; i < w.length; i++) if (w[i] === a && w[i + 1] === b) { o.push(a + b); i++; } else o.push(w[i]); return o; }); s.n++; s.letzte = a + b; }], ['Von vorn', s => Object.assign(s, bpeStart())]],
    zeig: (g, s) => { let x = 4, y = 6; for (const w of s.w) { const b = w.reduce((q, t) => q + 16 + t.length * 11, 0); if (x + b > g.W - 4) { x = 4; y += 52; } for (const t of w) { const q = 14 + t.length * 11; g.kasten(x, y, q, 36, { f: t === s.letzte ? 'acc' : t.length > 1 ? 't1' : 't3' }); g.text(x + q / 2, y + 24, t, { a: 'middle', c: t === s.letzte ? 'w' : 'ink' }); x += q + 2; } x += 16; } const P = bpePaare(s.w).slice(0, 4); g.text(4, 212, 'Häufigste Nachbarn', { c: 'mut' }); g.balken(P.map(([k, n], i) => [k.replace('|', ' + '), n / 12, n + '-mal', i ? 'apr2' : 'acc']), { y: 222, h: 26, n: 110, r: 70 }); },
    aus: s => `${s.w.flat().length} Tokens, davon ${new Set(s.w.flat()).size} verschiedene, nach ${s.n} Verschmelzungen`,
    ziel: ['Ziel: den Text auf höchstens 20 Tokens zusammenschrumpfen', s => s.w.flat().length <= 20, 'Geschafft. Häufige Wörter sind jetzt ein einziges Stück, seltene bestehen aus mehreren.']
  },
  f: r`Dieses Verfahren heißt **Byte Pair Encoding** (BPE):

1. Beginne mit einzelnen Zeichen (genauer: mit Bytes, davon gibt es 256).
2. Suche das häufigste Nachbarpaar im Übungstext.
3. Mach daraus ein neues Stück und nimm es ins Vokabular auf.
4. Wiederhole das, bis das Vokabular groß genug ist.

$$\text{Größe des Vokabulars} = 256 + \text{Zahl der Verschmelzungen}$$

Echte Vokabulare haben grob 30 000 bis 250 000 Einträge. Jedes Stück heißt **Token** und bekommt eine Nummer. Das Modell sieht nur diese Nummern:

„Unglaublich!“ könnte zu ~Ungl~, ~aub~, ~lich~, ~!~ werden und dann zu 7214, 1066, 1534, 0.

Darum fällt es Sprachmodellen schwer, die Buchstaben in einem Wort zu zählen: Sie sehen die Buchstaben gar nicht.`.replace(/~/g, '`'),
  her: [
    [r`Warum nicht einfach **ganze Wörter** als Tokens?`, r`Weil es unendlich viele gibt: Namen, Tippfehler, neue Wörter, im Deutschen beliebig lange Zusammensetzungen. Ein unbekanntes Wort könnte das Modell weder lesen noch schreiben. Mit BPE lässt sich **jeder** Text zerlegen, notfalls in einzelne Bytes.`],
    [r`Warum dann nicht einzelne **Buchstaben**?`, r`Dann werden Texte sehr lang. Und Länge ist teuer: Später siehst du, dass jedes Token mit jedem früheren verglichen wird. Bei $n$ Tokens sind das $\frac{n(n+1)}{2}$ Vergleiche. Viermal so viele Tokens bedeuten etwa **16-mal** so viele Vergleiche.`],
    [r`Warum gerade das **häufigste** Paar?`, r`Eine Verschmelzung spart genau so viele Tokens, wie das Paar vorkommt. Das häufigste Paar spart also am meisten. BPE war ursprünglich ein Verfahren zum Komprimieren von Dateien. Ein guter Tokenizer ist ein guter Kompressor.`]
  ],
  merk: [['Byte Pair Encoding', r`|V| = 256 + \text{Verschmelzungen}`, 'Häufigstes Nachbarpaar wird zum neuen Token.']],
  a: [
    { g: R => { const w = ['banane', 'mississippi', 'papaya', 'kokosnuss', 'ananas'][ganz(R, 0, 4)], m = {}; for (let i = 0; i + 1 < w.length; i++) { const k = w.slice(i, i + 2); m[k] = (m[k] || 0) + 1; } const x = Math.max(...Object.values(m)), P = Object.keys(m).filter(k => m[k] === x); return { q: r`Wie oft kommt das häufigste Nachbarpaar in „${w}“ vor?`, a: x, l: r`${x}-mal, nämlich ${P.map(p => '„' + p + '“').join(' und ')}.` }; }, q: '', h: ['Schieb ein Fenster der Breite 2 über das Wort und führ eine Strichliste.'] },
    { q: r`Ein Tokenizer beginnt mit 256 Bytes und endet bei 50 256 normalen Tokens. Wie viele Verschmelzungen hat er gelernt?`, a: 50000, h: ['Jede Verschmelzung fügt genau ein neues Token hinzu.'], l: r`$50\,256 - 256 = 50\,000$. So groß ist das Vokabular von GPT-2, dazu kommt noch ein Sonderzeichen für „Textende“.`, r: () => 50256 - 256 },
    { q: co(r`Schreib die wichtigste Zeile von BPE: Zähl, wie oft das Paar ~a~, ~b~ in der Liste ~t~ direkt nebeneinander steht. ~&&~ heißt „und“, ~===~ heißt „ist gleich“.`), code: { start: `function zaehlePaar(t, a, b) {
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
}`, tests: [["zaehlePaar(['d','e','r','d','e'], 'd', 'e')", 2], ["zaehlePaar(['a','b','c'], 'b', 'a')", 0]] }, h: ['Das Token an Stelle i heißt `t[i]`. Wie heißt sein rechter Nachbar?'], l: 'Die Schleife hört eine Stelle früher auf (`t.length - 1`), weil das letzte Token keinen rechten Nachbarn hat.' },
    { k: 1, q: r`Ein Text hat 1200 Tokens. Ein besserer Tokenizer braucht für denselben Text nur 900. Auf wie viel Prozent sinkt die Zahl der Vergleiche $\frac{n(n+1)}{2}$ ungefähr?`, a: 56.3, tol: .5, h: [r`Für große $n$ ist $\frac{n(n+1)}{2} \approx \frac{n^2}{2}$.`, r`$\left(\frac{900}{1200}\right)^2$`], l: r`$0,75^2 = 0,5625$, also auf gut 56 %. Ein Viertel weniger Tokens spart fast die Hälfte der Vergleiche.`, r: () => 100 * (900 * 901) / (1200 * 1201) }
  ],
  q: ['[Sennrich u. a., Neural Machine Translation of Rare Words with Subword Units (2016)](https://arxiv.org/abs/1508.07909)']
});

const WO = { König: [3.2, 2.9], Königin: [1.3, 3.2], Mann: [3, .9], Frau: [1.1, 1.2], Hund: [-2.6, 1.1], Katze: [-3.1, .5], Paris: [-1.2, -2.6], Berlin: [-.5, -3], Auto: [2.7, -2.4], Fahrrad: [2.1, -3] };
einheit({
  t: 'Embeddings: Bedeutung als Ort', kurz: 'Embeddings', l: 'Aus einer Tokennummer wird ein Vektor. Seine Richtung trägt die Bedeutung.',
  p: r`Jedes Wort ist ein Punkt auf einer Karte. Zieh den **Beere-Punkt** herum: Unten steht, welches Wort am ähnlichsten ist, gemessen am Winkel.

Der Pfeil in Aprikose ist immer $\text{König} - \text{Mann}$, angehängt an deinen Punkt. Leg deinen Punkt genau auf „Frau“. Wo landet der Pfeil?`,
  fig: {
    gleich: 1, h: 430, x: [-4.4, 4.8], y: [-3.8, 4.4], s: { p: [-1, 1] }, zieh: [[s => s.p, (s, x, y) => { s.p = [x, y]; }]],
    zeig: (g, s) => { g.gitter(); g.achsen(); for (const [w, [x, y]] of Object.entries(WO)) { g.pt(x, y, { c: 'mut', r: 4 }); g.text(x, y, w, { dx: 9, dy: 5 }); } const d = [WO.König[0] - WO.Mann[0], WO.König[1] - WO.Mann[1]]; g.pfeil(0, 0, s.p[0], s.p[1], { c: 'acc' }); g.pfeil(s.p[0], s.p[1], s.p[0] + d[0], s.p[1] + d[1], { c: 'apr' }); g.pt(s.p[0], s.p[1], { c: 'acc', r: 10, s: 'no' }); },
    aus: s => { const L = Math.hypot(...s.p) || 1, S = Object.entries(WO).map(([w, v]) => [w, (v[0] * s.p[0] + v[1] * s.p[1]) / L / Math.hypot(...v)]).sort((a, b) => b[1] - a[1]); return `Ähnlichste Richtung: <big>${S[0][0]}</big> (Kosinus ${zahl(S[0][1])}), dann ${S[1][0]} (${zahl(S[1][1])})`; },
    ziel: ['Ziel: den Pfeil mit der Spitze auf „Königin“ bringen', s => Math.hypot(s.p[0] + WO.König[0] - WO.Mann[0] - WO.Königin[0], s.p[1] + WO.König[1] - WO.Mann[1] - WO.Königin[1]) < .3, 'Frau + (König − Mann) ≈ Königin. Mit Bedeutungen kann man rechnen.']
  },
  f: r`Das Modell besitzt eine große Tabelle, die **Embedding-Matrix** $E$. Sie hat für jedes Token des Vokabulars eine Zeile mit $d$ Zahlen. Token Nummer 7214 bekommt einfach die Zeile 7214:

$$\vec x = E_{7214}$$

Mehr passiert nicht. Die Karte oben hat $d = 2$, echte Modelle haben Tausende Richtungen. Die Zahlen darin sind Parameter und starten zufällig. Erst das Training rückt verwandte Wörter zusammen.

Ähnlichkeit misst man oft mit dem Kosinus aus Einheit 6b:

$$\cos\varphi = \frac{\vec a \cdot \vec b}{|\vec a|\,|\vec b|}$$

### Am anderen Ende: zurück zu Wörtern

Am Schluss hat das Modell wieder einen Vektor $\vec h$ mit $d$ Zahlen. Es bildet das Skalarprodukt mit einem Vektor für **jedes** Token des Vokabulars. Das sind die Logits aus Einheit 17:

$$z_i = \vec u_i \cdot \vec h$$

Das nächste Wort ist also am wahrscheinlichsten dort, wo der Pfeil $\vec h$ hinzeigt.`,
  her: [
    [r`Woher weiß das Training, dass „Hund“ und „Katze“ ähnlich sind? Niemand sagt es ihm.`, r`Aus der Umgebung. „Der … frisst“, „… gefüttert“, „… streicheln“: Beide Wörter stehen an denselben Stellen. Um das nächste Wort vorherzusagen, muss das Modell nach beiden fast dasselbe tun. Der Gradient schiebt sie deshalb in die gleiche Richtung.`],
    [r`Zeige: „Zeile $i$ aus der Tabelle holen“ ist auch nur eine Matrixmultiplikation.`, r`Nimm eine Zeile $\vec e$, die überall 0 ist, nur an Stelle $i$ eine 1. Das heißt **One-Hot-Vektor**. Dann bleibt in $\vec e\, E$ von jeder Summe nur der Summand mit der Eins stehen, also genau Zeile $i$.

Darum lässt sich die Tabelle ganz normal mit dem Rückweg trainieren. Der Gradient landet nur in der benutzten Zeile.`],
    [r`Wie passen in $d$ Richtungen viel mehr als $d$ verschiedene Bedeutungen?`, r`Genau senkrechte Richtungen gibt es nur $d$ Stück. **Fast** senkrechte gibt es aber gewaltig viele. Zwei zufällige Vektoren in $d$ Dimensionen haben im Schnitt einen Kosinus der Größe $\frac{1}{\sqrt d}$. Bei $d = 4096$ sind das nur etwa 0,016. Ein bisschen Überlappung stört kaum. In Einheit 43 kommt das unter dem Namen **Superposition** wieder.`]
  ],
  merk: [['Embedding', r`\vec x = E_{\text{Token}}`, 'Eine Zeile der Tabelle, d Zahlen pro Token.'], ['Logits am Ausgang', r`z_i = \vec u_i \cdot \vec h`, 'Skalarprodukt mit jedem Token.']],
  a: [
    { g: R => { const a = [ganz(R, 1, 4), ganz(R, 1, 4)], m = [ganz(R, 1, 3), ganz(R, -3, 0)], f = [ganz(R, -4, 0), ganz(R, -2, 2)]; const e = [f[0] + a[0] - m[0], f[1] + a[1] - m[1]]; return { q: r`Wo liegt $\text{König} - \text{Mann} + \text{Frau}$, wenn $\text{König} = ${V(...a)}$, $\text{Mann} = ${V(...m)}$, $\text{Frau} = ${V(...f)}$?`, a: e, l: r`$${V(...a)} - ${V(...m)} + ${V(...f)} = ${V(...e)}$` }; }, q: '', h: ['Zeile für Zeile rechnen.'] },
    { q: r`Ein Modell hat 50 000 Tokens im Vokabular und $d = 1000$. Wie viele Millionen Parameter stecken allein in der Embedding-Tabelle?`, a: 50, h: ['Eine Zeile pro Token, 1000 Zahlen pro Zeile.'], l: r`$50\,000 \cdot 1000 = 50$ Millionen. Bei kleinen Modellen ist das ein großer Teil des Ganzen, bei großen kaum der Rede wert.`, r: () => 5e4 * 1e3 / 1e6 },
    { q: r`$\vec h = ${V(1, 2)}$ kommt am Ende heraus. Die Ausgangsvektoren sind $\text{ja} = ${V(2, 1)}$, $\text{nein} = ${V(-1, 2)}$, $\text{vielleicht} = ${V(1, .5)}$. Welches Token ist am wahrscheinlichsten?`, o: ['ja', 'nein', 'vielleicht'], a: 0, h: ['Drei Skalarprodukte.'], l: r`$2 + 2 = 4$, $-1 + 4 = 3$, $1 + 1 = 2$. „ja“ gewinnt. „vielleicht“ zeigt in dieselbe Richtung wie „ja“, ist aber nur halb so lang. Beim Skalarprodukt zählt auch die Länge.` },
    { k: 1, q: r`Nimm die Logits aus der letzten Aufgabe: 4, 3 und 2. Wie wahrscheinlich ist „ja“? Und wie wahrscheinlich, wenn $\vec h$ doppelt so lang wäre? (Zwei Werte)`, a: [.6652, .8668], tol: .003, h: [r`Softmax: $\frac{e^4}{e^4 + e^3 + e^2} = \frac{1}{1 + e^{-1} + e^{-2}}$`, r`Doppelte Länge verdoppelt alle Logits.`], l: r`$\frac{1}{1 + 0,368 + 0,135} \approx 0,665$ und $\frac{1}{1 + e^{-2} + e^{-4}} \approx 0,867$. Die Richtung sagt **was**, die Länge sagt **wie sicher**. Ein längerer Vektor wirkt wie eine kleinere Temperatur.`, r: () => [soft([4, 3, 2])[0], soft([8, 6, 4])[0]] }
  ],
  q: ['[Mikolov u. a., Efficient Estimation of Word Representations in Vector Space (2013)](https://arxiv.org/abs/1301.3781)']
});

let BIG = null;
const bigramm = () => { if (BIG) return BIG; const n = ABC.length, Z = ABC.map(() => Array(n).fill(0)); for (const w of ORTE) { let a = 0; for (const c of [...w, '·']) { Z[a][NR[c]]++; a = NR[c]; } } return BIG = Z; };
const bigrammName = () => { const Z = bigramm(); let a = 0, w = ''; while (w.length < 16) { const S = Z[a].reduce((x, y) => x + y, 0); let u = Math.random() * S, i = 0; while ((u -= Z[a][i]) > 0) i++; if (!i) break; w += ABC[i]; a = i; } return w; };
einheit({
  t: 'Das einfachste Sprachmodell', kurz: 'Bigramme', l: 'Nur zählen, nur ein Zeichen Gedächtnis. Es schreibt schon, aber wie ein Betrunkener.',
  p: r`Das Modell hat über 600 deutsche Ortsnamen gelesen und gezählt, welcher Buchstabe auf welchen folgt. Tipp auf eine Zeile, um einen Buchstaben auszuwählen. Der Punkt ist das Zeichen für Anfang und Ende.

Lass es dann neue Ortsnamen erfinden. Was machen sie falsch?`,
  fig: {
    h: 412, s: { a: 3, w: [] }, knopf: [['Drei Namen erfinden', s => { s.w = [1, 2, 3].map(() => gross(bigrammName())); }]], tipp: (s, x, y) => { const i = Math.floor((y - 4) / 13); if (i >= 0 && i < 31) s.a = i; },
    zeig: (g, s) => { const Z = bigramm(), b = Math.min(13, (g.W * .62 - 20) / 31); Z.forEach((z, i) => { const S = Math.max(1, z.reduce((x, y) => x + y, 0)); z.forEach((v, j) => { if (v) g.roh(`<rect x="${20 + j * b}" y="${4 + i * 13}" width="${b - 1}" height="12" fill="rgba(176,35,79,${Math.min(1, .08 + 1.6 * v / S).toFixed(2)})"/>`); }); g.text(8, 14 + i * 13, ABC[i], { a: 'middle', fs: 11, c: i === s.a ? 'acc' : 'mut', b: i === s.a }); }); g.roh(`<rect x="19" y="${3 + s.a * 13}" width="${31 * b + 1}" height="14" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`); const z = Z[s.a], S = z.reduce((x, y) => x + y, 0) || 1, x0 = 20 + 31 * b + 24; g.text(x0, 18, g.W < 500 ? `„${ABC[s.a]}“, dann` : `Nach „${ABC[s.a]}“ kommt`, { b: 1 }); z.map((v, i) => [v, i]).sort((p, q) => q[0] - p[0]).slice(0, 6).forEach(([v, i], n) => g.text(x0, 46 + n * 24, `${ABC[i]}  ${zahl(100 * v / S, 0)} %`, { c: n ? 'ink' : 'acc' })); s.w.forEach((w, i) => g.text(x0, 226 + i * 30, w, { fs: g.W < 500 ? 13 : 19, se: 1 })); }
  },
  f: r`Ein **Bigramm-Modell** schätzt das nächste Zeichen nur aus dem letzten:

$$P(\text{nächstes} \mid \text{alles davor}) \approx P(\text{nächstes} \mid \text{letztes})$$

Und diese Wahrscheinlichkeit wird einfach ausgezählt:

$$P(b \mid a) = \frac{\text{Anzahl von } ab}{\text{Anzahl von } a \text{ mit irgendeinem Nachfolger}}$$

Zum Schreiben würfelt man mit diesen Chancen das nächste Zeichen, hängt es an und beginnt von vorn. Genau diese Schleife benutzen auch die größten Sprachmodelle, sie haben nur ein viel besseres Gedächtnis.`,
  her: [
    [r`Warum schaut man nicht auf die letzten 5 Wörter und zählt einfach weiter?`, r`Weil die Tabelle explodiert. Bei 50 000 Tokens gibt es $50\,000^2 = 2{,}5$ Milliarden Zweierfolgen und $50\,000^5 \approx 3 \cdot 10^{23}$ Fünferfolgen. Fast jede kommt in keinem Text der Welt vor. Ihre Zählung wäre 0, das Modell also hilflos. Man muss **verallgemeinern** statt zu zählen.`],
    [r`Hier kommt ein erstaunlicher Zusammenhang. Statt zu zählen, trainieren wir ein Netz: eine Zeile Logits pro Buchstabe, Softmax, Kreuzentropie. Was lernt es?`, r`Setz den Gradienten gleich null. Für den Buchstaben $a$ und alle Stellen, an denen er vorkommt, gilt nach Einheit 19

$$\sum_{\text{Stellen}} (p_b - y_b) = 0$$

$p_b$ ist an all diesen Stellen gleich, und $\sum y_b$ zählt, wie oft $b$ folgte. Also

$$N_a \cdot p_b = N_{ab} \quad\Rightarrow\quad p_b = \frac{N_{ab}}{N_a}$$

Der Gradientenabstieg findet von selbst genau die **ausgezählten Häufigkeiten**.`],
    [r`Und wozu dann ein Netz, wenn dasselbe herauskommt?`, r`Weil sich das Netz ausbauen lässt. Man kann ihm mehr Zusammenhang geben, ohne dass eine Tabelle explodiert. Es muss nur lernen, welche früheren Wörter gerade wichtig sind. Das ist die nächste Einheit.`]
  ],
  merk: [['Bigramm-Modell', r`P(b \mid a) = \frac{N_{ab}}{N_a}`, 'Zählen und teilen. Gedächtnis: ein Token.']],
  a: [
    { q: r`Trainingstext: „ababac“. Wie groß ist $P(b \mid a)$?`, a: 2 / 3, tol: .004, h: ['Auf welche Zeichen folgt etwas? Das letzte c hat keinen Nachfolger.', 'Nach a kommt: b, b, c.'], l: r`$\frac23$`, r: () => { const t = 'ababac'; let n = 0, m = 0; for (let i = 0; i < 5; i++) if (t[i] === 'a') { n++; if (t[i + 1] === 'b') m++; } return m / n; } },
    { q: co(r`Schreib die Tabelle in Code. ~z~ ist ein leeres Objekt, ein Nachschlagewerk. ~z[k] || 0~ heißt: der Eintrag, oder 0, falls es ihn noch nicht gibt.`), code: { start: `// zählt alle Zweierfolgen, zum Beispiel { ab: 2, ba: 2, ac: 1 }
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
    { q: r`Warum bekommt ein reines Zähl-Modell Probleme mit der Kreuzentropie auf **neuen** Texten?`, o: ['Es rechnet zu langsam.', r`Kommt eine Folge vor, die es nie gezählt hat, ist $p = 0$ und $-\ln p$ unendlich.`, 'Kreuzentropie funktioniert nur mit Netzen.'], a: 1, h: [r`Was ist $-\ln 0$?`], l: r`Ein einziges ungesehenes Paar macht den Verlust unendlich groß. Ein einfacher Trick: zu jeder Anzahl 1 dazuzählen. Netze haben das Problem nicht, denn Softmax gibt nie genau 0 aus.` },
    { k: 1, q: r`Ein Bigramm-Modell kennt nur drei Zeichen a, b und Ende. $P(a \mid \text{Anfang}) = 1$, $P(a \mid a) = 0,5$, $P(b \mid a) = 0,3$, $P(\text{Ende} \mid a) = 0,2$, $P(\text{Ende} \mid b) = 1$. Wie wahrscheinlich ist es, dass das Modell ein Wort schreibt, das mit b endet?`, a: .6, tol: .004, h: ['b kann nur nach irgendeiner Zahl von a kommen, und nach b ist sofort Schluss.', r`Nach genau $n$ a's: $0,5^{n-1} \cdot 0,3$. Aufsummieren.`, r`Oder schlauer: Irgendwann verlässt das Modell die a-Schleife. Dann entweder zu b oder zum Ende, im Verhältnis 3 zu 2.`], l: r`$0,3 \cdot (1 + 0,5 + 0,25 + \dots) = 0,3 \cdot 2 = 0,6$. Der schnelle Weg: $\frac{0,3}{0,3 + 0,2} = 0,6$.`, r: () => { let s = 0; for (let n = 0; n < 60; n++) s += .5 ** n * .3; return s; } }
  ]
});

const rnd2 = v => v.map(x => +x.toFixed(2));
einheit({
  t: 'Attention', l: 'Das Herz des Transformers. Jedes Wort sucht sich selbst aus, bei welchen anderen es nachschaut.',
  p: r`„Die **Bank** am **Fluss** war **nass**.“ Welche Bank ist gemeint? Das Wort „Bank“ stellt eine Frage: den Vektor $\vec q$ (Beere). Die anderen Wörter halten Schilder hoch: ihre Vektoren $\vec k$ (Aprikose).

Zieh $\vec q$ und beobachte die Balken. Wer in die Richtung der Frage zeigt, bekommt die Aufmerksamkeit.`,
  fig: {
    gleich: 1, h: 420, x: [-3.4, 3.4], y: [-2.3, 4.2], rand: [10, 10, 10, 130], s: { q: [-1.5, 1], k: [[2.4, 1.2], [-.6, 2.2], [-2.3, -.9]] },
    zieh: [[s => s.q, (s, x, y) => { s.q = [x, y]; }], ...[0, 1, 2].map(i => [s => s.k[i], (s, x, y) => { s.k[i] = [x, y]; }])],
    zeig: (g, s) => { g.gitter(); g.achsen(); const N = ['Bank', 'Fluss', 'nass']; const z = s.k.map(k => (k[0] * s.q[0] + k[1] * s.q[1]) / Math.SQRT2), a = soft(z); s.k.forEach((k, i) => { g.pfeil(0, 0, k[0], k[1], { c: 'apr', w: 1.5 + 6 * a[i] }); g.text(k[0], k[1], N[i], { dx: 14, dy: -10 }); }); g.pfeil(0, 0, s.q[0], s.q[1], { c: 'acc', w: 3 }); g.text(s.q[0], s.q[1], 'q', { dx: -4, dy: -14, c: 'acc', fs: 18 }); g.balken(N.map((n, i) => [n, a[i], zahl(a[i] * 100, 0) + ' %']), { y: g.H - 112, h: 36, n: 60, r: 60 }); },
    aus: s => `Punkte: ${s.k.map(k => zahl((k[0] * s.q[0] + k[1] * s.q[1]) / Math.SQRT2, 2)).join('; ')}`,
    ziel: ['Ziel: „Bank“ schenkt dem Wort „Fluss“ mindestens 95 % Aufmerksamkeit', s => soft(s.k.map(k => (k[0] * s.q[0] + k[1] * s.q[1]) / Math.SQRT2))[1] > .95, 'Geschafft. „Bank“ holt sich jetzt fast nur Information von „Fluss“ und wird zur Bank am Wasser.']
  },
  f: r`Jedes Token-Embedding $\vec x_i$ wird mit drei gelernten Matrizen in drei Rollen verwandelt:

- **Query** $\vec q_i = \vec x_i W_Q$: Was suche ich?
- **Key** $\vec k_i = \vec x_i W_K$: Wofür bin ich zuständig?
- **Value** $\vec v_i = \vec x_i W_V$: Was gebe ich weiter, wenn man mich fragt?

Dann drei Schritte, die du alle schon kennst:

1. **Punkte:** Skalarprodukt jeder Frage mit jedem Schild, $s_{ij} = \frac{\vec q_i \cdot \vec k_j}{\sqrt{d_k}}$
2. **Gewichte:** Softmax über $j$, also $a_{ij}$ mit Summe 1
3. **Mischen:** $\vec{\text{neu}}_i = \sum_j a_{ij}\, \vec v_j$

Alles auf einmal für den ganzen Text, als Matrizen:

$$\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{Q K^T}{\sqrt{d_k}}\right) V$$

$K^T$ ist $K$ mit vertauschten Zeilen und Spalten. $d_k$ ist die Länge von $\vec q$ und $\vec k$. Diese Zeile ist die berühmteste Formel der modernen KI. Du kennst jetzt jedes Zeichen darin.`,
  her: [
    [r`Warum steht in $Q K^T$ an Stelle $(i, j)$ gerade $\vec q_i \cdot \vec k_j$?`, r`Matrixmultiplikation heißt „Zeile mal Spalte“ (Einheit 8). Zeile $i$ von $Q$ ist $\vec q_i$. Spalte $j$ von $K^T$ ist Zeile $j$ von $K$, also $\vec k_j$. Fertig. Bei $n$ Tokens entsteht eine Tafel mit $n \times n$ Punkten.`],
    [r`Wozu das $\sqrt{d_k}$? Nimm an, alle Einträge von $\vec q$ und $\vec k$ sind zufällig, mit Mittelwert 0 und Varianz 1. Wie groß ist die Varianz von $\vec q \cdot \vec k$?`, r`Varianz ist der mittlere quadrierte Abstand vom Mittelwert. Jeder Summand $q_l k_l$ hat Mittelwert 0 und Varianz $1 \cdot 1 = 1$. Bei unabhängigen Summanden addieren sich die Varianzen:

$$\text{Var}(\vec q \cdot \vec k) = d_k$$

Die typische Größe ist also $\sqrt{d_k}$. Bei $d_k = 100$ kommen Punkte um $\pm 10$ heraus, bei $d_k = 10\,000$ um $\pm 100$. Teilt man durch $\sqrt{d_k}$, bleiben sie immer in der Größenordnung 1.`],
    [r`Was wäre so schlimm an großen Punkten?`, r`Der Softmax wird extrem: ein Gewicht fast 1, alle anderen fast 0. Die Ableitung eines Gewichts nach seinem eigenen Punkt ist $a(1-a)$, und das ist dann fast null. Kein Gradient, kein Lernen. Es ist dieselbe Falle wie bei der gesättigten S-Kurve in Einheit 4c.`],
    [r`Warum drei verschiedene Vektoren? Reicht nicht $\vec x_i \cdot \vec x_j$?`, r`Dann würde jedes Wort vor allem auf sich selbst und auf ähnliche Wörter schauen, und immer gegenseitig gleich stark. Aber „nass“ sucht ein Ding, das nass sein kann, und sucht nicht andere Eigenschaften. Mit getrennten Rollen darf A auf B schauen, ohne dass B auf A schaut. Und was ein Wort anbietet (Value), darf etwas anderes sein als das, womit es gefunden wird (Key).`]
  ],
  merk: [['Attention', r`\text{softmax}\!\left(\frac{Q K^T}{\sqrt{d_k}}\right) V`, 'Fragen treffen Schilder, Softmax verteilt, Values werden gemischt.']],
  a: [
    { g: R => { const w = [[.5, .5], [.25, .75], [.2, .8], [.9, .1]][ganz(R, 0, 3)], a = [ganz(R, 0, 5) * 4, ganz(R, 0, 5) * 4], b = [ganz(R, 0, 5) * 4, ganz(R, 0, 5) * 4], e = [0, 1].map(i => +(w[0] * a[i] + w[1] * b[i]).toFixed(4)); return { q: r`Die Gewichte sind $${zahl(w[0])}$ und $${zahl(w[1])}$, die Values $${V(...a)}$ und $${V(...b)}$. Was ist der neue Vektor?`, a: e, l: r`$${zahl(w[0])} \cdot ${V(...a)} + ${zahl(w[1])} \cdot ${V(...b)} = ${V(...e.map(x => zahl(x)))}$` }; }, q: '', h: ['Jeden Value mit seinem Gewicht strecken, dann addieren.'] },
    { q: r`$\vec q = ${V(2, 0)}$, $\vec k_1 = ${V(1, 1)}$, $\vec k_2 = ${V(0, 3)}$, $\sqrt{d_k} = \sqrt 2$. Welches Gewicht bekommt Token 1?`, a: .8044, tol: .003, h: [r`Punkte: $\frac{2}{\sqrt 2} = 1,414$ und $0$.`, r`Bei zwei Möglichkeiten ist Softmax dasselbe wie $\sigma(s_1 - s_2)$.`], l: r`$\sigma(1,414) = \frac{1}{1 + e^{-1,414}} \approx 0,804$`, r: () => soft([2 / Math.SQRT2, 0])[0] },
    { q: r`Alle Keys sind gleich. Was passiert?`, o: ['Das erste Token bekommt alles.', 'Jeder Value zählt gleich viel, es entsteht der Durchschnitt.', 'Alle Gewichte werden 0.'], a: 1, h: ['Gleiche Punkte im Softmax ergeben …'], l: 'Attention kann also im schlimmsten Fall immer noch den Mittelwert bilden. Zu Beginn des Trainings tut sie fast genau das.' },
    { q: co(r`Schreib Attention für **eine** Frage ~q~. ~K~ und ~V~ sind Listen von Vektoren. ~punkt(a, b)~ und ~softmax(z)~ sind schon da.`), code: { start: `const punkt = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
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
}`, tests: [['attention([0, 0], [[1, 2], [3, 4]], [[2, 0], [4, 8]])', [3, 4]], ['attention([1, 0, 0, 0], [[2 * Math.log(3), 0, 0, 0], [0, 5, 0, 0]], [[4], [0]])', [3]]] }, h: ['Punkte: `punkt(q, k)` geteilt durch `wurzel`.', '`a[j]` ist das Gewicht von Token j, `V[j][l]` die l-te Zahl seines Values.'], l: 'Mit einer Schleife über alle Fragen hast du die ganze Formel. Das kommt in Einheit 29.' },
    { k: 1, q: r`Leite die Ableitung des Softmax her: Zeige $\frac{\partial a_i}{\partial s_i} = a_i(1 - a_i)$ und $\frac{\partial a_i}{\partial s_j} = -a_i a_j$ für $i \neq j$.`, frei: 1, h: [r`Schreib $a_i = \frac{e^{s_i}}{N}$ mit $N = \sum_j e^{s_j}$. Dann ist $\frac{\partial N}{\partial s_j} = e^{s_j}$.`, r`Quotientenregel $\frac{u'v - uv'}{v^2}$. Im Fall $i \ne j$ ist $u' = 0$.`], l: r`Fall $i = j$:

$$\frac{e^{s_i} N - e^{s_i} e^{s_i}}{N^2} = a_i - a_i^2 = a_i(1 - a_i)$$

Fall $i \neq j$:

$$\frac{0 \cdot N - e^{s_i} e^{s_j}}{N^2} = -a_i a_j \qquad\blacksquare$$

Der erste Fall ist genau $\sigma' = \sigma(1 - \sigma)$ aus Kapitel 1. Der zweite sagt: Mehr Aufmerksamkeit für $j$ nimmt sie den anderen weg.` }
  ],
  q: ['[Vaswani u. a., Attention Is All You Need (2017)](https://arxiv.org/abs/1706.03762)']
});

const SATZ = ['Lena', 'gab', 'Tom', 'ihr', 'Buch'];
const KOPF = [[[2, 0, 0, 0, 0], [2.8, .4, 0, 0, 0], [0, 2.4, 1, 0, 0], [0, .4, 2.6, .5, 0], [0, 0, .3, 2.8, .6]], [[2, .5, .5, 1, .5], [2.6, .3, 2, .2, 1], [1.8, .2, 1.4, 0, 0], [3.4, 0, 1.6, .2, 0], [2.7, 1, 1.2, .6, .4]]];
einheit({
  t: 'Maske und mehrere Köpfe', kurz: 'Maske und Köpfe', l: 'Nicht in die Zukunft schauen. Und mehrere Fragen gleichzeitig stellen.',
  p: r`Die Tafel zeigt: Welche **Zeile** (ein Wort) schaut wie stark auf welche **Spalte**? Schalte zwischen zwei Köpfen um. Der eine sucht das Wort direkt davor, der andere sucht, **wer** gemeint ist.

Schalte dann die Maske aus. Warum wäre das beim Training Schummeln?`,
  fig: {
    h: 270, s: { k: 0, m: 1 }, knopf: [['Kopf wechseln', s => { s.k = 1 - s.k; }], ['Maske an oder aus', s => { s.m = 1 - s.m; }]],
    zeig: (g, s) => { const A = KOPF[s.k].map((z, i) => { const w = soft(z.map((v, j) => s.m && j > i ? -1e9 : v)); return w; }); const b = Math.min(84, (g.W - 70) / 5); g.tafel(A, 60, 30, { b, h: 44, max: 1, n: 2, zeilen: SATZ, spalten: SATZ, t: (v, i, j) => s.m && j > i ? '–' : zahl(v), an: (i, j) => !s.m && j > i }); },
    aus: s => s.k ? 'Kopf 2: „ihr“ schaut vor allem auf „Lena“. ' + (s.m ? '' : 'Umrandet: verbotene Blicke in die Zukunft.') : 'Kopf 1: Jedes Wort schaut auf seinen Vorgänger. ' + (s.m ? '' : 'Umrandet: verbotene Blicke in die Zukunft.')
  },
  f: r`### Die Maske

Beim Training sagt das Modell an **jeder** Stelle gleichzeitig das nächste Wort voraus. Dürfte „gab“ schon auf „Tom“ schauen, wäre die Lösung verraten. Deshalb setzt man alle Punkte rechts der Diagonalen auf $-\infty$:

$$s_{ij} = -\infty \text{ für } j > i \quad\Rightarrow\quad e^{-\infty} = 0$$

Diese Tokens bekommen exakt das Gewicht 0, und die übrigen Gewichte ergeben trotzdem zusammen 1. So wird aus einem Text mit 1000 Tokens auf einen Schlag eine Aufgabe mit 1000 Übungen.

### Mehrere Köpfe

Ein Wort hat viele Fragen auf einmal: Wer ist gemeint? Was war das Verb? Welche Sprache ist das? Ein einziger Softmax müsste sich entscheiden. Also teilt man die $d$ Zahlen auf $h$ **Köpfe** auf, jeder mit

$$d_k = \frac{d}{h}$$

Jeder Kopf rechnet seine eigene Attention. Danach legt man die Ergebnisse hintereinander und mischt sie mit einer weiteren Matrix $W_O$.`,
  her: [
    [r`Warum $-\infty$ **vor** dem Softmax und nicht einfach die Gewichte **danach** auf 0 setzen?`, r`Dann wäre die Summe der übrigen Gewichte kleiner als 1. Schlimmer noch: Die verbotenen Punkte stünden weiter im Nenner. Aus der Größe der übrigen Gewichte könnte das Modell also etwas über die Zukunft ablesen.`],
    [r`Wie viele Parameter haben $h$ Köpfe zusammen? Rechne mit $d$ und $d_k = d/h$.`, r`Ein Kopf hat drei Matrizen von $d$ nach $d_k$, also $3 \cdot d \cdot \frac{d}{h}$ Zahlen. Mal $h$ Köpfe:

$$h \cdot 3 \cdot d \cdot \frac dh = 3d^2$$

Dazu $W_O$ mit $d^2$. Insgesamt $4d^2$, **egal wie viele Köpfe** es sind. Mehr Köpfe kosten also nichts extra, jeder sieht dafür nur einen kleineren Ausschnitt.`],
    [r`Warum ist die Kausalmaske auch beim Schreiben praktisch?`, r`Was für die ersten 100 Tokens berechnet wurde, hängt nie von späteren Tokens ab. Kommt Token 101 dazu, bleibt alles davor gültig und kann wiederverwendet werden. Daraus wird in Einheit 35 der KV-Cache, der Sprachmodelle erst bezahlbar macht.`]
  ],
  merk: [['Kausalmaske', r`s_{ij} = -\infty \text{ für } j > i`, 'Kein Blick in die Zukunft.'], ['Mehrere Köpfe', r`d_k = \frac dh, \quad 4d^2 \text{ Parameter}`, 'Mehr Köpfe kosten nichts extra.']],
  a: [
    { g: R => { const d = [512, 768, 1024, 4096][ganz(R, 0, 3)], h = [8, 16, 32][ganz(R, 0, 2)]; return { q: r`Ein Modell hat $d = ${d}$ und ${h} Köpfe. Wie groß ist $d_k$?`, a: d / h, l: r`$\frac{${d}}{${h}} = ${d / h}$` }; }, q: '', h: ['Die d Zahlen werden gleichmäßig auf die Köpfe verteilt.'] },
    { q: r`Ein Text hat 10 Tokens. Wie viele der $10 \times 10$ Gewichte sind mit Kausalmaske **nicht** gezwungen, 0 zu sein?`, a: 55, h: ['Zeile 1 darf auf 1 Token schauen, Zeile 2 auf 2, …'], l: r`$1 + 2 + \dots + 10 = \frac{10 \cdot 11}{2} = 55$`, r: () => { let n = 0; for (let i = 0; i < 10; i++) for (let j = 0; j <= i; j++) n++; return n; } },
    { q: r`Die Punkte eines Tokens sind $(\ln 2;\ \ln 6;\ \ln 8)$. Es ist das **zweite** Token im Text. Welche drei Gewichte entstehen mit Maske?`, a: [.25, .75, 0], tol: .002, h: ['Das dritte Token liegt in der Zukunft.', r`Übrig bleiben $2$ und $6$.`], l: r`$\left(\frac28;\ \frac68;\ 0\right) = (0,25;\ 0,75;\ 0)$`, r: () => soft([Math.log(2), Math.log(6), -1e9]) },
    { k: 1, q: co(r`Schreib die Maske selbst. ~S~ ist eine quadratische Tafel mit Punkten, ~S[i][j]~ heißt: Zeile i, Spalte j. Gib die maskierte Tafel zurück. In JavaScript heißt minus unendlich ~-Infinity~.`), code: { start: `function maske(S) {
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

const dreh = (v, w) => [v[0] * Math.cos(w) - v[1] * Math.sin(w), v[0] * Math.sin(w) + v[1] * Math.cos(w)];
einheit({
  t: 'Wo steht welches Wort?', kurz: 'Position', l: 'Attention kennt keine Reihenfolge. Die elegante Lösung heißt: drehen.',
  p: r`Zwei Tokens, Frage $\vec q$ und Schild $\vec k$. Jede Stelle im Text dreht den Vektor um 20° weiter.

Verschiebe beide Positionen. Wann ändert sich das Skalarprodukt, und wann bleibt es gleich?`,
  fig: {
    gleich: 1, h: 380, x: [-2.6, 2.6], y: [-2.2, 2.2], s: { m: 2, n: 5 }, ctl: [['m', 'Position von q', 0, 30, 1], ['n', 'Position von k', 0, 30, 1]],
    zeig: (g, s) => { g.gitter(); g.achsen(); const w = Math.PI / 9, q = dreh([1.8, 0], s.m * w), k = dreh([1.4, .9], s.n * w); g.kurve(x => Math.sqrt(Math.max(0, 1.8 ** 2 - x * x)), { c: 'line', w: 1, von: [-1.8, 1.8] }); g.kurve(x => -Math.sqrt(Math.max(0, 1.8 ** 2 - x * x)), { c: 'line', w: 1, von: [-1.8, 1.8] }); g.pfeil(0, 0, ...q, { c: 'acc', w: 3 }); g.pfeil(0, 0, ...k, { c: 'apr', w: 3 }); g.text(...q, 'q', { dx: 10, c: 'acc', fs: 18 }); g.text(...k, 'k', { dx: 10, c: 'apr', fs: 18 }); },
    aus: s => { const w = Math.PI / 9, q = dreh([1.8, 0], s.m * w), k = dreh([1.4, .9], s.n * w); return `Abstand der Positionen: ${zahl(s.n - s.m, 0)}, Skalarprodukt <big>${zahl(q[0] * k[0] + q[1] * k[1], 3)}</big>`; },
    ziel: ['Ziel: Stell beide Positionen über 20 und erreiche dasselbe Skalarprodukt wie bei 2 und 5.', s => s.m > 20 && s.n > 20 && s.n - s.m === 3, 'Genau: Es zählt nur der Abstand 3. Wo im Text das Paar steht, ist egal.']
  },
  f: r`Vertausche die Wörter eines Satzes. Ohne Maske kommen bei Attention genau dieselben Vektoren heraus, nur mitvertauscht. „Hund beißt Mann“ und „Mann beißt Hund“ wären dasselbe. Die Position muss also irgendwie in die Vektoren hinein.

**Erster Weg:** Man addiert zu jedem Embedding einen gelernten Vektor für die Stelle 1, 2, 3 … So machte es GPT-2, und so macht es dein Mini-Modell in Kapitel 6.

**Zweiter Weg, heute sehr verbreitet:** RoPE (rotary position embedding). Man teilt $\vec q$ und $\vec k$ in Zahlenpaare auf und dreht jedes Paar um einen Winkel, der mit der Position $m$ wächst:

$$\begin{pmatrix} \cos m\theta & -\sin m\theta \\ \sin m\theta & \cos m\theta \end{pmatrix} \begin{pmatrix} q_1 \\ q_2 \end{pmatrix}$$

Jedes Paar hat ein eigenes Tempo $\theta$: schnelle Zeiger für die Nähe, langsame für weite Entfernungen, wie Sekunden-, Minuten- und Stundenzeiger.`,
  her: [
    [r`Beginne mit dem Bild: $\vec q$ hat den Winkel $\alpha$ und die Länge $|\vec q|$, $\vec k$ den Winkel $\beta$. Wie groß ist $\vec q \cdot \vec k$? (Einheit 6b)`, r`$$\vec q \cdot \vec k = |\vec q|\,|\vec k| \cos(\beta - \alpha)$$

Es zählt nur der Winkel **zwischen** beiden.`],
    [r`Jetzt dreht sich $\vec q$ um $m\theta$ und $\vec k$ um $n\theta$. Was wird daraus?`, r`Die Längen bleiben, die Winkel werden $\alpha + m\theta$ und $\beta + n\theta$:

$$\vec q^{\,\prime} \cdot \vec k^{\,\prime} = |\vec q|\,|\vec k| \cos\big(\beta - \alpha + (n - m)\theta\big)$$

Von den Positionen bleibt nur der **Abstand** $n - m$ übrig. Genau das will man: „zwei Wörter davor“ soll überall im Text dasselbe bedeuten.`],
    [r`Warum braucht man viele verschiedene Tempi $\theta$?`, r`Mit nur einem Zeiger wiederholt sich alles nach einer vollen Umdrehung. Bei 20° pro Schritt sähen Abstand 0 und Abstand 18 gleich aus. Mit vielen Zeigern in verschiedenem Tempo ist jede Kombination praktisch einmalig, so wie die Uhrzeit aus mehreren Zeigern eindeutig wird.`]
  ],
  merk: [['Rotary Position (RoPE)', r`\vec q^{\,\prime} \cdot \vec k^{\,\prime} = |\vec q||\vec k| \cos(\varphi + (n - m)\theta)`, 'Drehen nach Position. Es zählt nur der Abstand.']],
  a: [
    { q: r`Ein Zeiger dreht sich pro Position um 10°. Bei welchem kleinsten Abstand (größer als 0) steht er wieder genauso?`, a: 36, h: ['Volle Umdrehung: 360°'], l: r`$360 : 10 = 36$. Allein könnte dieser Zeiger die Abstände 1 und 37 nicht unterscheiden.`, r: () => 360 / 10 },
    { q: r`$\vec q = ${V(1, 0)}$ steht an Position 2 und dreht sich um 45° pro Position. Wohin zeigt er dann?`, a: [0, 1], tol: .01, h: [r`$2 \cdot 45° = 90°$`, r`$\cos 90° = 0$, $\sin 90° = 1$`], l: r`Nach $${V(0, 1)}$, eine Vierteldrehung nach links.`, r: () => dreh([1, 0], Math.PI / 2) },
    { q: r`Vor der Drehung ist der Winkel zwischen $\vec q$ und $\vec k$ gleich 0, beide haben die Länge 1. $\theta = 30°$. Position von $\vec q$: 7, Position von $\vec k$: 9. Wie groß ist das Skalarprodukt nach der Drehung?`, a: .5, tol: .002, h: [r`Nur der Abstand zählt: $9 - 7 = 2$.`, r`$\cos(2 \cdot 30°)$`], l: r`$\cos 60° = 0,5$`, r: () => { const t = Math.PI / 6, a = dreh([1, 0], 7 * t), b = dreh([1, 0], 9 * t); return a[0] * b[0] + a[1] * b[1]; } },
    { k: 1, q: r`Beweise mit Koordinaten statt mit Winkeln, dass eine Drehung die Länge nicht ändert: Zeige $(q_1 \cos w - q_2 \sin w)^2 + (q_1 \sin w + q_2 \cos w)^2 = q_1^2 + q_2^2$.`, frei: 1, h: ['Beide Klammern mit den binomischen Formeln auflösen.', r`$\sin^2 w + \cos^2 w = 1$`], l: r`Ausmultipliziert:

$$q_1^2 \cos^2 w - 2 q_1 q_2 \cos w \sin w + q_2^2 \sin^2 w + q_1^2 \sin^2 w + 2 q_1 q_2 \sin w \cos w + q_2^2 \cos^2 w$$

Die gemischten Glieder heben sich auf. Der Rest ist $q_1^2(\cos^2 w + \sin^2 w) + q_2^2(\sin^2 w + \cos^2 w) = q_1^2 + q_2^2$. $\blacksquare$

Das ist nützlich: RoPE verändert nie, wie laut ein Vektor ist, nur wohin er zeigt.` }
  ],
  q: ['[Su u. a., RoFormer: Enhanced Transformer with Rotary Position Embedding (2021)](https://arxiv.org/abs/2104.09864)']
});

einheit({
  t: 'Der Transformer-Block', l: 'Schauen, nachdenken, dazuaddieren. Und das Ganze viele Male übereinander.',
  p: r`So ist ein Sprachmodell gebaut. Stell Breite und Zahl der Blöcke ein und beobachte, wo die Parameter stecken.

Finde heraus: Was wirkt stärker, doppelte Breite oder doppelt so viele Blöcke?`,
  fig: {
    h: 400, s: { d: 768, n: 12 }, ctl: [['d', 'Breite d', 64, 4096, 64], ['n', 'Blöcke', 1, 96, 1]],
    zeig: (g, s) => { const m = g.W < 560 ? g.W * .28 : g.W * .3, B = Math.min(230, g.W * .5); const K = (y, h, t, f) => { g.kasten(m - B / 2, y, B, h, { f }); g.text(m, y + h / 2 + 5, t, { a: 'middle' }); }; g.linie(m, 4, m, 396, { c: 'line', w: 3 }); K(6, 36, 'Logits, Softmax', 't4'); g.roh(`<rect x="${m - B / 2 - 14}" y="64" width="${B + 28}" height="246" rx="14" fill="none" stroke="var(--mut)" stroke-dasharray="4 5"/>`); K(92, 40, 'MLP: nachdenken', 't1'); g.text(m, 82, '⊕', { a: 'middle', fs: 18, c: 'acc' }); K(142, 28, 'Norm', 't3'); K(220, 40, 'Attention: schauen', 't2'); g.text(m, 210, '⊕', { a: 'middle', fs: 18, c: 'acc' }); K(270, 28, 'Norm', 't3'); K(346, 40, 'Embedding', 't4'); const x = m + B / 2 + 36, z = (t, y, v) => { g.text(x, y, t, { c: 'mut', fs: 13 }); g.text(x, y + 24, zahl(v / 1e6, v < 1e8 ? 1 : 0) + ' Mio.', { fs: 18 }); }; z('MLP', 104, 8 * s.d * s.d * s.n); z('Attention', 224, 4 * s.d * s.d * s.n); z(g.W < 500 ? 'Embedding' : 'Embedding (50 000 Tokens)', 350, 5e4 * s.d); g.text(x, 186, g.W < 500 ? `${s.n} Blöcke` : `${s.n} Blöcke übereinander`, { c: 'acc', fs: 14 }); },
    aus: s => { const p = 12 * s.d * s.d * s.n + 5e4 * s.d; return `zusammen <big>${p >= 1e9 ? zahl(p / 1e9, 1) + ' Milliarden' : zahl(p / 1e6, 0) + ' Millionen'}</big> Parameter`; },
    ziel: ['Ziel: Bau GPT-3 nach. Es hat etwa 175 Milliarden Parameter, d = 12 288 und 96 Blöcke. Hier gibt es nur d bis 4096: Wie viel schaffst du damit?', s => s.d === 4096 && s.n === 96, '19,5 Milliarden. Die dreifache Breite von GPT-3 bringt die neunfache Menge.']
  },
  f: r`Ein Block hat zwei Teile, beide mit derselben Bauweise:

$$\vec x \leftarrow \vec x + \text{Attention}(\text{Norm}(\vec x))$$
$$\vec x \leftarrow \vec x + \text{MLP}(\text{Norm}(\vec x))$$

- **Attention** holt Information von anderen Tokens.
- **MLP** ist das kleine Netz aus Kapitel 3. Es denkt über jedes Token einzeln nach. Üblich ist: erst von $d$ auf $4d$ Zahlen aufblasen, Aktivierung, dann zurück auf $d$.
- **$\vec x + \dots$** ist die **Restverbindung**. Kein Block ersetzt den Vektor, jeder schreibt nur eine Ergänzung dazu.
- **Norm** bringt die Länge jedes Vektors auf ein einheitliches Maß, damit nichts explodiert.

Parameter pro Block, grob:

$$\underbrace{4d^2}_{\text{Attention}} + \underbrace{8d^2}_{\text{MLP}} = 12\,d^2$$

Mit $N$ Blöcken also rund $12 N d^2$, dazu die Embedding-Tabelle. Das ist der ganze Bauplan. GPT, Claude und die anderen großen Sprachmodelle stammen aus dieser Familie. Die genauen Varianten halten die Firmen heute oft geheim.`,
  her: [
    [r`Woher kommen die $8d^2$ im MLP?`, r`Eine Matrix von $d$ nach $4d$ hat $d \cdot 4d = 4d^2$ Zahlen. Die zweite von $4d$ zurück nach $d$ noch einmal $4d^2$. Die Bias-Werte ($5d$) fallen daneben nicht ins Gewicht.`],
    [r`Warum die Restverbindung? Leite $y = x + f(x)$ ab und denk an 96 Blöcke hintereinander.`, r`$$\frac{dy}{dx} = 1 + f'(x)$$

Ohne die 1 wäre der Gradient am Anfang ein Produkt aus vielen Faktoren $f'$. Ist jeder 0,5, bleiben nach 96 Blöcken $0{,}5^{96} \approx 10^{-29}$ übrig. Mit der 1 gibt es immer einen freien Weg, auf dem der Gradient ungedämpft zurückfließt. Das ist wie eine Autobahn quer durch das ganze Modell.`],
    [r`Man kann den Vektor $\vec x$ als gemeinsame Tafel sehen, auf die alle Blöcke schreiben. Was steht am Ende darauf?`, r`Alles summiert sich:

$$\vec x_{\text{Ende}} = \text{Embedding} + \sum_{\text{Blöcke}} (\text{Beitrag Attention} + \text{Beitrag MLP})$$

Ein späterer Block kann lesen, was ein früherer notiert hat. Forscher nennen die Tafel den **Residual Stream**. In Einheit 43 siehst du, wie man darin liest.`]
  ],
  merk: [['Transformer-Block', r`\vec x \leftarrow \vec x + f(\text{Norm}(\vec x))`, 'Erst Attention, dann MLP, beide nur als Ergänzung.'], ['Parameter', r`\approx 12\,N d^2`, 'N Blöcke, Breite d. Doppelte Breite: vierfache Größe.']],
  a: [
    { g: R => { const d = [1000, 2000, 3000, 5000][ganz(R, 0, 3)], n = [10, 20, 50, 100][ganz(R, 0, 3)], p = 12 * n * d * d / 1e9; return { q: r`Schätze mit $12 N d^2$: Wie viele **Milliarden** Parameter hat ein Modell mit $d = ${d}$ und ${n} Blöcken (ohne Embedding)?`, a: p, tol: p * .001, l: r`$12 \cdot ${n} \cdot ${d}^2 = ${zahl(p, 2)}$ Milliarden` }; }, q: '', h: [r`$1000^2 = 10^6$`, 'Eine Milliarde ist 10 hoch 9.'] },
    { q: r`GPT-3 hat $N = 96$ und $d = 12\,288$. Was sagt die Schätzung $12 N d^2$ in Milliarden?`, a: 173.9, tol: 1, h: [r`$12\,288^2 \approx 1,51 \cdot 10^8$`], l: r`$12 \cdot 96 \cdot 1,51 \cdot 10^8 \approx 174$ Milliarden. Offiziell sind es 175. Du kannst jetzt die Größe eines der berühmtesten Modelle auf einem Zettel ausrechnen.`, r: () => 12 * 96 * 12288 ** 2 / 1e9 },
    { q: r`Welcher Teil des Blocks lässt Information von einem Token zum anderen fließen?`, o: ['nur Attention', 'nur das MLP', 'beide'], a: 0, h: ['Das MLP bekommt immer nur einen einzigen Vektor zu sehen.'], l: 'Das MLP arbeitet an jeder Stelle einzeln und überall gleich. Nur Attention verbindet die Stellen.' },
    { k: 1, q: r`Ein Block ohne Restverbindung hat die Ableitung $0,9$, einer mit Restverbindung $1 + 0,01$. Wie groß ist der Gradient nach 100 Blöcken in beiden Fällen? (Zwei Werte. Eine Rundung auf zwei Stellen reicht.)`, a: [.9 ** 100, 1.01 ** 100], tol: .01, h: [r`$0,9^{100}$ und $1,01^{100}$. Hilft der Logarithmus?`, r`$0,9^{100} = e^{100 \ln 0,9} \approx e^{-10,5}$`], l: r`$0,9^{100} \approx 0,00003$ und $1,01^{100} \approx 2,70$. Der erste Block lernt praktisch nichts, der zweite problemlos. Der zweite Wert ist übrigens fast $e$, denn $(1 + \frac1n)^n \to e$.`, r: () => [Math.exp(100 * Math.log(.9)), Math.exp(100 * Math.log(1.01))] }
  ],
  q: ['[Brown u. a., Language Models are Few-Shot Learners (GPT-3, 2020)](https://arxiv.org/abs/2005.14165)']
});

const NW = [['Matte', 3.1], ['Couch', 2.6], ['Fensterbank', 2.2], ['Heizung', 1.6], ['Lauer', 1.2], ['Straße', .5], ['Wolke', -.6], ['Steuererklärung', -1.4]];
const topp = (T0, P0) => { const p = soft(NW.map(x => x[1]), T0); let s = 0; const drin = p.map(v => { const d = s < P0 - 1e-9; s += v; return d; }), S = p.reduce((a, v, i) => a + (drin[i] ? v : 0), 0); return p.map((v, i) => drin[i] ? v / S : 0); };
einheit({
  t: 'Das nächste Wort wählen', kurz: 'Temperatur, Top-p', l: 'Das Modell liefert nur Chancen. Wie man daraus wählt, entscheidet, ob der Text langweilig oder verrückt wird.',
  p: r`„Die Katze liegt auf der …“ Stell Temperatur und **Top-p** ein und lass dann 100-mal würfeln. Die dünnen Striche zeigen, was tatsächlich gewürfelt wurde.

Finde eine Einstellung, bei der es abwechslungsreich bleibt, aber die Katze nie auf der Steuererklärung liegt.`,
  fig: {
    h: 300, s: { T: 1.4, P: 1, w: null }, ctl: [['T', 'Temperatur', .1, 3, .1], ['P', 'Top-p', .05, 1, .05]], nach: s => { s.w = null; },
    knopf: [['100-mal würfeln', s => { const p = topp(s.T, s.P); s.w = p.map(() => 0); for (let n = 0; n < 100; n++) { let u = Math.random(), i = 0; while (i < 7 && (u -= p[i]) > 0) i++; s.w[i]++; } }]],
    zeig: (g, s) => { const p = topp(s.T, s.P); g.balken(NW.map(([t], i) => [t, p[i], p[i] ? zahl(p[i] * 100, 1) + ' %' : 'raus', i ? 'apr2' : 'acc']), { y: 4, h: 36, n: 130, r: 66 }); if (s.w) s.w.forEach((n, i) => { if (n) { const x = 130 + (g.W - 196) * n / 100; g.linie(x, 4 + i * 36, x, 34 + i * 36, { c: 'ink', w: 2.5 }); } }); },
    aus: s => s.w ? `Gewürfelt: ${NW.map(([t], i) => s.w[i] ? `${t} ${s.w[i]}` : '').filter(Boolean).join(', ')}` : 'Noch nicht gewürfelt.',
    ziel: ['Ziel: mindestens vier Wörter im Rennen, „Wolke“ und „Steuererklärung“ ganz ausgeschlossen', s => { const p = topp(s.T, s.P); return p[3] > 0 && !p[6] && !p[7]; }, 'Geschafft. Top-p schneidet den unsinnigen Rest ab, die Temperatur regelt die Abwechslung darüber.']
  },
  f: r`Ein Sprachmodell schreibt in einer Schleife:

1. Text hineingeben, Logits für das nächste Token berechnen.
2. Logits durch $T$ teilen, Softmax.
3. Ein Token auswählen, anhängen, zurück zu 1.

Für die Auswahl gibt es drei übliche Wege:

- **Greedy:** immer das wahrscheinlichste. Vorhersehbar, dreht sich bei langen Texten gern im Kreis.
- **Temperatur:** würfeln, $T$ regelt die Streuung (Einheit 17b).
- **Top-p** (nucleus sampling): Sortiere nach Wahrscheinlichkeit. Nimm so viele Tokens, bis ihre Summe mindestens $p$ erreicht. Wirf den Rest weg und teile durch die Summe der übrigen.

Der gewürfelte Teil erklärt, warum dieselbe Frage zweimal verschiedene Antworten bekommen kann.`,
  her: [
    [r`Warum reicht Temperatur allein oft nicht? Denk an 50 000 Tokens, von denen 49 900 unsinnig sind, jedes mit nur 0,0002 %.`, r`Zusammen sind das $49\,900 \cdot 0{,}000002 \approx 10\,\%$. In jedem zehnten Schritt käme also Unsinn heraus. Einzeln ist jedes Unsinnswort fast unmöglich, aber es gibt sehr viele davon. Top-p schneidet genau diesen langen Schwanz ab.`],
    [r`Warum nicht einfach immer die besten 10 Tokens nehmen (das hieße Top-k)?`, r`Weil es darauf ankommt, wie sicher das Modell ist. Nach „Die Hauptstadt von Frankreich ist“ gibt es nur ein vernünftiges Wort, nach „Ich mag“ Tausende. Top-p passt die Zahl der Kandidaten von selbst an, eine feste Zahl $k$ nicht.`],
    [r`Was passiert mit Softmax für $T \to 0$? Betrachte $\frac{p_a}{p_b} = e^{(z_a - z_b)/T}$ mit $z_a > z_b$.`, r`Der Exponent wächst gegen unendlich, das Verhältnis also auch. Das beste Token bekommt die gesamte Wahrscheinlichkeit. $T \to 0$ ist damit dasselbe wie Greedy.`]
  ],
  merk: [['Top-p', r`\sum_{\text{behalten}} p_i \ge p`, 'So wenige der besten Tokens wie nötig, dann neu auf 1 bringen.']],
  a: [
    { q: r`Die Chancen sind $0,5;\ 0,3;\ 0,15;\ 0,05$. Du benutzt Top-p mit $p = 0,75$. Welche Chance hat das erste Token danach?`, a: .625, tol: .002, h: [r`Wie viele Tokens braucht man, bis die Summe mindestens 0,75 ist?`, r`$0,5 + 0,3 = 0,8 \ge 0,75$. Zwei bleiben.`], l: r`$\frac{0,5}{0,8} = 0,625$`, r: () => .5 / (.5 + .3) },
    { q: r`Welche Einstellung passt zu „Rechne 17 mal 23 aus“?`, o: ['hohe Temperatur, damit es kreativ wird', 'niedrige Temperatur, denn es gibt eine richtige Antwort', 'egal, Temperatur ändert nur den Stil'], a: 1, h: ['Soll hier gewürfelt werden?'], l: 'Bei einer einzigen richtigen Antwort ist jede Streuung nur Risiko. Bei Gedichten oder Ideensammlungen ist es umgekehrt.' },
    { g: R => { const p = [.9, .95, .99, .98][ganz(R, 0, 3)], n = [10, 20, 50, 100][ganz(R, 0, 3)]; return { q: r`Ein Modell wählt an jeder Stelle mit Wahrscheinlichkeit $${zahl(p)}$ ein vernünftiges Token. Wie wahrscheinlich ist ein Text aus ${n} Tokens **ganz ohne** Ausrutscher?`, a: p ** n, tol: .003, l: r`$${zahl(p)}^{${n}} \approx ${zahl(p ** n, 3)}$. Kleine Fehlerraten summieren sich bei langen Texten.` }; }, q: '', h: ['Produktregel: immer wieder mit derselben Zahl malnehmen.'] },
    { k: 1, q: co(r`Schreib Top-p als Funktion. ~p~ ist schon absteigend sortiert. Gib eine gleich lange Liste zurück, in der Weggeworfenes 0 ist und der Rest zusammen 1 ergibt. Hier gibt es keine Lücken mehr, nur eine leere Funktion.`), code: { start: `function topP(p, grenze) {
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
