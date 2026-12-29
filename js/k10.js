kapitel(10, 'Das große Ganze');

const LKS = ['Scanner', 'Chatbot', 'CLIP', 'Bildgenerator', 'Go', 'Protein', 'Whisper'];
const LKB = ['Gradientenabstieg', 'Restverbindung', 'Attention', 'Faltung', 'Kreuzentropie', 'Quadr. Fehler', 'Rückmeldung (RL)', 'Suche', 'Diffusion'];
/* 1 = Kern, .45 = kommt vor oder je nach Bauart, 0 = nein */
const LK = [[1, 1, 0, 1, 1, 0, 0, 0, 0], [1, 1, 1, 0, 1, 0, 1, 0, 0], [1, 1, 1, .45, 1, 0, 0, 0, 0], [1, 1, 1, .45, 0, 1, 0, 0, 1], [1, 1, 0, 1, 1, 1, 1, 1, 0], [1, 1, 1, 0, 1, 0, 0, 0, .45], [1, 1, 1, .45, 1, 0, 0, 0, 0]];
const LKT = { '0,3': 'Im U-Netz des Scanners sucht ein wanderndes Fenster nach Kanten (Einheit 45).', '0,4': 'Für jeden Bildpunkt: Blatt oder nicht? Seltene Kantenpunkte zählen mehr (Einheit 18b).', '1,2': 'Jedes Token holt sich, was es braucht (Einheit 23).', '1,4': 'Überraschung über das nächste Token (Einheit 18b).', '1,6': 'Menschliche oder automatische Rückmeldung formt das Verhalten (Einheiten 39 bis 41).', '2,2': 'Beide Hälften, Text und Bild, können Transformer sein (Einheit 46).', '2,3': 'Eine Variante von CLIP nutzt für Bilder ein Faltungsnetz statt eines Transformers.', '2,4': 'Der passende Text muss unter Tausenden gewinnen (Einheit 46).', '3,2': 'Darüber redet der Text beim Malen mit.', '3,3': 'Ältere Bildgeneratoren sind U-Netze mit Faltungen, neuere oft reine Transformer.', '3,5': 'Errate das Rauschen (Einheit 47).', '3,8': 'Das Grundprinzip (Einheiten 47 und 48).', '4,3': 'Das Brett ist ein Bild mit 19 × 19 Punkten.', '4,4': 'Das Netz ahmt die Ergebnisse der eigenen Suche nach (Einheit 49).', '4,5': 'Das Netz sagt voraus, wer gewinnt.', '4,6': 'Belohnung ist der Sieg im Spiel gegen sich selbst.', '4,7': 'Probespiele prüfen das Bauchgefühl.', '5,2': 'Attention zwischen verwandten Proteinen und zwischen Paaren von Stellen (Einheit 50).', '5,4': 'Ein Teil des Verlusts: In welchem Bereich liegt der Abstand eines Paars?', '5,8': 'Erst der Nachfolger AlphaFold 3 baut die Form mit Diffusion.', '6,2': 'Der Decoder hört mit Attention in die Aufnahme hinein (Einheit 51).', '6,3': 'Zwei kleine Faltungen am Eingang, danach nur noch Transformer.', '6,4': 'Wie beim Chatbot: das nächste Token.' };
einheit({
  t: 'Die Landkarte', l: 'Sieben ganz verschiedene KIs, aber fast nur dieselben neun Bausteine. Du kennst sie jetzt alle.',
  p: r`Zeilen sind KI-Systeme, Spalten sind Bausteine. Dunkel heißt: gehört zum Kern. Hell heißt: kommt je nach Bauart vor.

Tipp auf ein Feld, um zu sehen, **wofür** der Baustein dort gebraucht wird. Welche Spalten sind bei allen dunkel?`,
  fig: {
    h: 400, s: { i: 1, j: 2 }, tipp: (s, x, y) => { const j = Math.floor((x - s.x) / s.b), i = Math.floor((y - 120) / 39); if (i >= 0 && i < 7 && j >= 0 && j < 9) { s.i = i; s.j = j; } },
    zeig: (g, s) => { const x = s.x = 104, b = s.b = Math.min(80, (g.W - 140) / 9); LKB.forEach((t, j) => g.roh(`<text transform="translate(${x + j * b + b / 2 + 4},112) rotate(-52)" style="font-size:${g.W < 560 ? 12 : 14}px;fill:${j === s.j ? 'var(--acc)' : 'var(--ink)'}">${t}</text>`)); LK.forEach((z, i) => { g.text(0, 144 + i * 39, LKS[i], { c: i === s.i ? 'acc' : 'ink', b: i === s.i }); z.forEach((v, j) => g.roh(`<rect x="${x + j * b}" y="${120 + i * 39}" width="${b - 3}" height="36" rx="5" fill="${v === 1 ? 'var(--acc)' : v ? 'var(--apr2)' : 'var(--line)'}" fill-opacity="${v ? 1 : .55}"${i === s.i && j === s.j ? ' stroke="var(--ink)" stroke-width="2.5"' : ''}/>`)); }); },
    aus: s => `<b>${LKS[s.i]}, ${LKB[s.j]}:</b> ${LK[s.i][s.j] ? LKT[s.i + ',' + s.j] || ['So lernen sie alle: Verlust ableiten, kleiner Schritt bergab (Einheiten 3b und 14b).', 'Damit der Gradient durch viele Schichten kommt (Einheit 26).'][s.j] : 'Gehört hier nicht zum üblichen Bauplan.'}`
  },
  f: r`Jede dieser KIs lässt sich mit **vier Fragen** beschreiben. Damit kannst du auch jede neue einordnen.

**1. Was geht hinein, was kommt heraus?** Alles wird zu Vektoren: Tokens, Bildkacheln, Tonfenster, Aminosäuren.

**2. Welche Annahme steckt im Aufbau?** Faltung: Nachbarn gehören zusammen. Attention: Alles kann mit allem zu tun haben. Dreiecke: Es geht um echte Abstände im Raum.

**3. Was wird belohnt?**

| Verlust | Bedeutung |
|---|---|
| Kreuzentropie | Sag voraus, welche Möglichkeit eintritt |
| Quadratischer Fehler | Triff eine Zahl |
| Belohnung | Tu etwas, das am Ende gut ausgeht |

**4. Woher kommen die Daten?** Aus dem Internet, aus Messungen, aus Simulationen oder aus Spielen gegen sich selbst.

Der Rest ist überall gleich:

$$\vec w \leftarrow \vec w - \eta\, \nabla L$$

Mit dieser Zeile ging es in Einheit 4b los, mit zwei Parametern. Bei den größten Modellen sind es Hunderte Milliarden, aber es ist dieselbe Zeile.`,
  her: [
    [r`Jemand will aus Röntgenbildern vorhersagen, wie alt ein Mensch ist. Beantworte die vier Fragen.`, r`**Hinein** ein Bild, **heraus** eine Zahl. **Aufbau:** Faltung oder, mit sehr vielen Bildern, ein Vision Transformer. **Belohnung:** quadratischer Fehler, denn 60 statt 61 ist fast richtig. **Daten:** Aufnahmen mit bekanntem Alter. Eine wichtige fünfte Frage: Dürfen diese Daten überhaupt benutzt werden, und sind alle Gruppen von Menschen darin vertreten?`],
    [r`Quadratischer Fehler und Kreuzentropie wirken ganz verschieden. Zeige, dass beide aus **einem** Gedanken folgen: Mach die beobachteten Daten möglichst wahrscheinlich. Nimm für Zahlen eine Normalverteilung $p(y) \propto e^{-(y - \hat y)^2 / (2s^2)}$.`, r`$$-\ln p(y) = \frac{(y - \hat y)^2}{2 s^2} + \text{const}$$

Das ist der quadratische Fehler! Und für „welche von $n$ Möglichkeiten“ ist $-\ln p_{\text{richtig}}$ die Kreuzentropie. Beide Verluste sind **Überraschung**, nur mit einer anderen Annahme darüber, wie der Zufall aussieht.`],
    [r`Warum hat sich gerade der Transformer in so vielen Gebieten durchgesetzt?`, r`Er macht wenig Annahmen, und darum passt er auf fast alles, was sich in Tokens zerlegen lässt. Er lässt sich sehr gut parallel berechnen. Und er wird mit mehr Daten verlässlich besser (Einheit 32). Bei wenig Daten oder wenig Rechenleistung ist ein Netz mit eingebautem Vorwissen oft klüger, wie der kleine Scanner zeigt.`]
  ],
  merk: [['Ein Prinzip hinter beiden Verlusten', r`L = -\ln p(\text{beobachtete Daten})`, 'Normalverteilung ergibt den quadratischen Fehler, Auswahl die Kreuzentropie.']],
  a: [
    { q: r`Eine KI soll aus dem bisherigen Verlauf vorhersagen, welche von 12 Tasten jemand als Nächstes drückt. Welcher Verlust passt?`, o: ['quadratischer Fehler auf die Nummer der Taste', 'Kreuzentropie über 12 Möglichkeiten', 'Belohnung am Ende des Tages'], a: 1, h: ['Ist Taste 7 „fast richtig“, wenn Taste 8 gedrückt wurde?'], l: 'Die Nummern sind nur Namen. Beim quadratischen Fehler wäre die Vorhersage „6“ ein Kompromiss zwischen 1 und 11, und das ergibt keinen Sinn.' },
    { q: r`Ordne zu: Welche Annahme steckt in der **Faltung**, die in der Attention nicht steckt?`, o: ['Alle Eingaben sind gleich wichtig.', 'Nahe Punkte gehören zusammen, und ein Muster sieht überall gleich aus.', 'Die Zukunft ist unbekannt.'], a: 1, h: ['Einheit 45: Fenster und dieselben Gewichte überall.'], l: 'Dieses Vorwissen spart Daten, kostet aber Freiheit.' },
    { g: R => { const s = [1, 2, 3][ganz(R, 0, 2)], d = ganz(R, 1, 4) * s, e = d * d / (2 * s * s); return { q: r`Ein Modell sagt $\hat y = 10$ mit Streuung $s = ${s}$ voraus. Beobachtet wird $${10 + d}$. Wie groß ist die Überraschung $-\ln p$, wenn man die Konstante weglässt?`, a: e, tol: .002, l: r`$\frac{${d}^2}{2 \cdot ${s}^2} = ${zahl(e, 3)}$. Es zählt der Abstand in Einheiten der Streuung: hier $${d / s}$.` }; }, q: '', h: [r`$\frac{(y - \hat y)^2}{2s^2}$`] },
    { k: 1, q: r`Entwirf eine KI für etwas, das **dich** interessiert. Beantworte die vier Fragen, schätze grob die Zahl der Tokens oder Beispiele und nenne die Stelle, an der es am ehesten schiefgeht.`, frei: 1, h: ['Fang mit Eingabe und Ausgabe an. Sind es Zahlen, Bilder, Text, Ton?', 'Woher kämen tausend Beispiele? Wer weiß die richtige Antwort?'], l: r`Eine Musterlösung gibt es nicht, aber eine Prüfliste:

- Lässt sich die Ausgabe wirklich in Zahlen fassen?
- Passt der Verlust zu dem, was du **meinst**, oder kann man ihn austricksen (Einheit 39)?
- Hast du Testdaten beiseitegelegt (Einheit 28)?
- Wie gut wäre die dümmste Lösung, etwa „immer den Durchschnitt raten“? Schlägt deine KI die?
- Was passiert, wenn sie sich irrt, und wer merkt es?

Der letzte Punkt wird am häufigsten vergessen.` }
  ]
});

const MIX = { d: 4096, n: 32, qk: 32, kv: 8, dk: 128, h: 14336, e: 8, k: 2, V: 32000 };
const mixZ = s => { const at = s.d * s.qk * s.dk * 2 + s.d * s.kv * s.dk * 2, ex = 3 * s.d * s.h; return { at, ex, ges: s.n * (at + s.e * ex) + 2 * s.V * s.d, akt: s.n * (at + s.k * ex) + 2 * s.V * s.d }; };
einheit({
  t: 'Eine echte Modellbeschreibung lesen', kurz: 'Modellbeschreibung', l: 'Die Prüfung am Ende: Du nimmst die Tabelle aus einem echten Forschungsaufsatz und rechnest das Modell nach.',
  p: r`So steht es im Aufsatz zu **Mixtral 8x7B**: dim 4096, n_layers 32, head_dim 128, hidden_dim 14336, n_heads 32, n_kv_heads 8, vocab_size 32000, num_experts 8, top_k_experts 2.

Die Regler stehen schon richtig. Lies zuerst jede Zeile und sag dir, was sie bedeutet. Verändere dann einen Wert und sag **vorher**, welche Zahl sich wie stark ändert.`,
  fig: {
    h: 170, s: { ...MIX }, ctl: [['d', 'dim', 1024, 8192, 1024], ['n', 'n_layers', 8, 80, 8], ['h', 'hidden_dim', 2048, 28672, 2048], ['e', 'num_experts', 1, 16, 1], ['k', 'top_k_experts', 1, 4, 1], ['kv', 'n_kv_heads', 1, 32, 1]], knopf: [['Mixtral wiederherstellen', s => Object.assign(s, MIX)]], nach: s => { s.k = Math.min(s.k, s.e); },
    zeig: (g, s) => { const z = mixZ(s), m = Math.max(z.ges, 6e10); const L = [['Experten', s.n * s.e * z.ex], ['davon aktiv', s.n * s.k * z.ex], ['Attention', s.n * z.at], ['Embedding', 2 * s.V * s.d]]; g.balken(L.map(([t, v], i) => [t, v / m, zahl(v / 1e9, 2) + ' Mrd.', i === 1 ? 'acc' : 'apr2']), { h: 40, n: 100, r: 86 }); },
    aus: s => { const z = mixZ(s); return `gesamt <big>${zahl(z.ges / 1e9, 1)}</big> Milliarden Parameter, aktiv ${zahl(z.akt / 1e9, 1)} Milliarden. Im Aufsatz stehen 47 und 13.`; }
  },
  f: r`| Name im Aufsatz | Bedeutung | Einheit |
|---|---|---|
| dim | Breite $d$ der Vektoren | 21 |
| n_layers | Zahl der Blöcke $N$ | 26 |
| n_heads, head_dim | Köpfe $h$ und $d_k$ | 24 |
| n_kv_heads | Köpfe für Key und Value | 35 |
| hidden_dim | Breite $m$ im MLP | 26 |
| num_experts, top_k | Experten, davon aktiv | 36 |
| vocab_size | Zahl der Tokens $V$ | 20 |
| context_len | längster Text | 35 |

Daraus lässt sich alles ausrechnen (Bias-Werte gibt es hier nicht):

$$\text{Attention} = \underbrace{d \cdot h d_k}_{W_Q} + \underbrace{2 \cdot d \cdot h_{KV} d_k}_{W_K,\, W_V} + \underbrace{h d_k \cdot d}_{W_O}$$

$$\text{ein Experte} = 3 \cdot d \cdot m$$

Die 3 kommt von **SwiGLU**, einer Variante des MLP mit drei statt zwei Matrizen: Eine erzeugt Werte, eine erzeugt Schalter dazu, beide werden malgenommen, und die dritte fasst zusammen.

$$\text{gesamt} = N \cdot (\text{Attention} + 8 \cdot \text{Experte}) + 2 V d$$

### So liest du jede neue Modellmeldung

1. **Gesamte und aktive Parameter?** Nur die aktiven bestimmen die Rechenkosten.
2. **Wie viele Trainings-Tokens?** Mit $C = 6ND$ siehst du, wie groß das Projekt war.
3. **Womit verglichen?** Mit dem besten Gegner oder einem schwachen? Wer hat gemessen?
4. **Was fehlt?** Was nicht dasteht, ist oft die interessanteste Auskunft.`,
  her: [
    [r`Rechne die Attention eines Blocks von Mixtral aus.`, r`$h d_k = 32 \cdot 128 = 4096$ und $h_{KV} d_k = 8 \cdot 128 = 1024$.

$W_Q$ und $W_O$: je $4096 \cdot 4096 \approx 16{,}8$ Millionen. $W_K$ und $W_V$: je $4096 \cdot 1024 \approx 4{,}2$ Millionen. Zusammen rund **41,9 Millionen**.`],
    [r`Und ein Experte?`, r`$3 \cdot 4096 \cdot 14\,336 \approx 176{,}2$ Millionen. Ein einziger Experte ist viermal so groß wie die ganze Attention des Blocks.`],
    [r`Setz alles zusammen. Kommt die Zahl aus dem Aufsatz heraus?`, r`$$32 \cdot (41{,}9 + 8 \cdot 176{,}2) \text{ Mio.} + 2 \cdot 32\,000 \cdot 4096 \approx 46{,}4 + 0{,}3 = 46{,}7 \text{ Milliarden}$$

Im Aufsatz steht gerundet 47. Aktiv sind $32 \cdot (41{,}9 + 2 \cdot 176{,}2) + 262 \approx 12{,}9$ Milliarden, im Aufsatz 13. **Du kannst jetzt Forschungsergebnisse nachrechnen.**`],
    [r`Warum heißt das Modell „8x7B“, wenn $8 \cdot 7 = 56$ und nicht 47 ist?`, r`Weil nur die MLPs verachtfacht sind. Attention und Embedding gibt es einmal. Ein Modell mit nur einem Experten hätte rund 7 Milliarden Parameter. Namen sind Werbung, Tabellen sind Auskunft.`]
  ],
  merk: [['Parameter nachrechnen', r`N\,(\text{Attention} + E \cdot 3dm) + 2Vd`, 'E Experten, m Breite im MLP, V Vokabular.']],
  a: [
    { q: r`Rechne ein erfundenes, gewöhnliches Modell nach (kein MoE): dim 2048, n_layers 24, n_heads 16, head_dim 128, n_kv_heads 16, hidden_dim 6144 mit SwiGLU, vocab_size 50 000. Wie viele Milliarden Parameter hat es?`, a: 1.513, tol: .012, h: [r`Attention: $4 \cdot 2048^2 \approx 16,8$ Mio.`, r`MLP: $3 \cdot 2048 \cdot 6144 \approx 37,7$ Mio.`, r`Dazu $2 \cdot 50\,000 \cdot 2048 \approx 205$ Mio.`], l: r`$24 \cdot (16,8 + 37,7) \approx 1309$ Mio., plus 205 Mio. ergibt rund $1,51$ Milliarden.`, r: () => mixZ({ d: 2048, n: 24, qk: 16, kv: 16, dk: 128, h: 6144, e: 1, k: 1, V: 5e4 }).ges / 1e9 },
    { q: r`Mixtral mit 46,7 Milliarden Parametern bei 4 Bit pro Gewicht: Passt es auf ein Gerät mit 24 GB Speicher? Gib den Bedarf in GB an.`, a: 23.35, tol: .06, h: [r`$46,7 \cdot \frac48$`], l: r`$23,35$ GB. Die Gewichte passen gerade so, aber KV-Cache und alles andere nicht mehr. In der Praxis: nein.`, r: () => mixZ(MIX).ges / 1e9 / 2 },
    { q: r`Eine Meldung lautet: „Unser Modell mit 200 Milliarden Parametern wurde in zwei Wochen auf 100 GPUs mit 20 Billionen Tokens trainiert.“ Nimm $3 \cdot 10^{14}$ Rechenschritte pro Sekunde und GPU an. Wie viele **Jahre** bräuchte man tatsächlich, wenn alle Parameter aktiv sind?`, a: 25.4, tol: .5, h: [r`$C = 6 \cdot 2 \cdot 10^{11} \cdot 2 \cdot 10^{13} = 2,4 \cdot 10^{25}$`, r`100 GPUs schaffen $3 \cdot 10^{16}$ pro Sekunde. Ein Jahr hat rund $3,15 \cdot 10^7$ Sekunden.`], l: r`$\frac{2,4 \cdot 10^{25}}{3 \cdot 10^{16}} = 8 \cdot 10^8$ Sekunden, also etwa 25 Jahre. An der Meldung stimmt etwas nicht. Ein Bierdeckel genügt, um das zu sehen.`, r: () => 6 * 200e9 * 20e12 / (100 * 3e14) / 3.156e7 },
    { k: 1, q: co(r`Schreib den Rechner aus der Grafik. ~c~ ist ein Objekt mit den Namen aus dem Aufsatz. Gib ~[gesamt, aktiv]~ zurück.`), code: { start: `function parameter(c) {

}

const mixtral = { dim: 4096, n_layers: 32, head_dim: 128, hidden_dim: 14336, n_heads: 32, n_kv_heads: 8, vocab_size: 32000, num_experts: 8, top_k: 2 };`, loesung: `function parameter(c) {
  const att = 2 * c.dim * c.n_heads * c.head_dim + 2 * c.dim * c.n_kv_heads * c.head_dim;
  const experte = 3 * c.dim * c.hidden_dim;
  const emb = 2 * c.vocab_size * c.dim;
  const mit = e => c.n_layers * (att + e * experte) + emb;
  return [mit(c.num_experts), mit(c.top_k)];
}
const mixtral = { dim: 4096, n_layers: 32, head_dim: 128, hidden_dim: 14336, n_heads: 32, n_kv_heads: 8, vocab_size: 32000, num_experts: 8, top_k: 2 };`, tests: [['parameter({ dim: 1, n_layers: 1, head_dim: 1, hidden_dim: 1, n_heads: 1, n_kv_heads: 1, vocab_size: 1, num_experts: 2, top_k: 1 })', [12, 9]], ['parameter(mixtral).map(x => Math.round(x / 1e8) / 10)', [46.7, 12.9]]] }, h: ['Einen Wert liest man mit `c.dim`, `c.n_layers` und so weiter.', 'Rechne erst Attention, einen Experten und das Embedding einzeln aus.', '`return [ … mit c.num_experts …, … mit c.top_k … ];`'], l: 'Damit bist du am Ende der Reise. In Einheit 1 war es eine Gerade mit zwei Reglern. Jetzt liest du die Baupläne von Modellen mit Milliarden davon und rechnest sie nach.' }
  ],
  q: ['[Jiang u. a., Mixtral of Experts (2024), Tabelle 1](https://arxiv.org/abs/2401.04088)', '[Shazeer, GLU Variants Improve Transformer (2020)](https://arxiv.org/abs/2002.05202)']
});
