kapitel(10, 'Das große Ganze');

const LKS = ['Scanner', 'Chatbot', 'CLIP', 'Bildgenerator', 'Go', 'Protein', 'Whisper'];
const LKB = ['Gradientenabstieg', 'Restverbindung', 'Attention', 'Faltung', 'Kreuzentropie', 'Quadr. Fehler', 'Rückmeldung (RL)', 'Suche', 'Diffusion'];
/* 1 = Kern, .45 = kommt vor oder je nach Bauart, 0 = nein */
const LK = [[1, 1, 0, 1, 1, 0, 0, 0, 0], [1, 1, 1, 0, 1, 0, 1, 0, 0], [1, 1, 1, .45, 1, 0, 0, 0, 0], [1, 1, 1, .45, 0, 1, 0, 0, 1], [1, 1, 0, 1, 1, 1, 1, 1, 0], [1, 1, 1, 0, 1, 0, 0, 0, .45], [1, 1, 1, .45, 1, 0, 0, 0, 0]];
const LKT = { '0,3': 'Im U-Netz des Scanners sucht ein wanderndes Fenster nach Kanten (Einheit 45).', '0,4': 'Für jeden Bildpunkt: Blatt oder nicht? Seltene Kantenpunkte zählen mehr (Einheit 18b).', '1,2': 'Jedes Token holt sich, was es braucht (Einheit 23).', '1,4': 'Überraschung über das nächste Token (Einheit 18b).', '1,6': 'Menschliche oder automatische Rückmeldung formt das Verhalten (Einheiten 39 bis 41).', '2,2': 'Beide Hälften, Text und Bild, können Transformer sein (Einheit 46).', '2,3': 'Eine Variante von CLIP nutzt für Bilder ein Faltungsnetz statt eines Transformers.', '2,4': 'Der passende Text muss unter Tausenden gewinnen (Einheit 46b).', '3,2': 'Darüber redet der Text beim Malen mit.', '3,3': 'Ältere Bildgeneratoren sind U-Netze mit Faltungen, neuere oft reine Transformer.', '3,5': 'Errate das Rauschen (Einheit 47b).', '3,8': 'Das Grundprinzip (Einheiten 47 bis 48b).', '4,3': 'Das Brett ist ein Bild mit 19 × 19 Punkten.', '4,4': 'Das Netz ahmt die Ergebnisse der eigenen Suche nach (Einheit 49b).', '4,5': 'Das Netz sagt voraus, wer gewinnt.', '4,6': 'Belohnung ist der Sieg im Spiel gegen sich selbst.', '4,7': 'Probespiele prüfen das Bauchgefühl.', '5,2': 'Attention zwischen verwandten Proteinen und zwischen Paaren von Stellen (Einheit 50).', '5,4': 'Ein Teil des Verlusts: In welchem Bereich liegt der Abstand eines Paars?', '5,8': 'Erst der Nachfolger AlphaFold 3 baut die Form mit Diffusion.', '6,2': 'Der Decoder hört mit Attention in die Aufnahme hinein (Einheit 51b).', '6,3': 'Zwei kleine Faltungen am Eingang, danach nur noch Transformer.', '6,4': 'Wie beim Chatbot: das nächste Token.' };
einheit({
  v: 2, t: 'Die Landkarte', l: 'Sieben ganz verschiedene KIs, aber fast nur dieselben neun Bausteine. Du kennst sie jetzt alle.',
  p: r`Zeilen sind KI-Systeme, Spalten sind Bausteine. Dunkel heißt: gehört zum Kern. Hell heißt: kommt je nach Bauart vor.

Tipp auf ein Feld, um zu sehen, **wofür** der Baustein dort gebraucht wird. Welche Spalten sind bei allen dunkel?`,
  fig: {
    h: 400, s: { i: 1, j: 2 }, tipp: (s, x, y) => { const j = Math.floor((x - s.x) / s.b), i = Math.floor((y - 120) / 39); if (i >= 0 && i < 7 && j >= 0 && j < 9) { s.i = i; s.j = j; } },
    zeig: (g, s) => { const x = s.x = 104, b = s.b = Math.min(80, (g.W - 140) / 9); LKB.forEach((t, j) => g.roh(`<text transform="translate(${x + j * b + b / 2 + 4},112) rotate(-52)" style="font-size:${g.W < 560 ? 12 : 14}px;fill:${j === s.j ? 'var(--acc)' : 'var(--ink)'}">${t}</text>`)); LK.forEach((z, i) => { g.text(0, 144 + i * 39, LKS[i], { c: i === s.i ? 'acc' : 'ink', b: i === s.i }); z.forEach((v, j) => g.roh(`<rect x="${x + j * b}" y="${120 + i * 39}" width="${b - 3}" height="36" rx="5" fill="${v === 1 ? 'var(--acc)' : v ? 'var(--apr2)' : 'var(--line)'}" fill-opacity="${v ? 1 : .55}"${i === s.i && j === s.j ? ' stroke="var(--ink)" stroke-width="2.5"' : ''}/>`)); }); },
    aus: s => `<b>${LKS[s.i]}, ${LKB[s.j]}:</b> ${LK[s.i][s.j] ? LKT[s.i + ',' + s.j] || ['So lernen sie alle: Verlust ableiten, Regler ein kleines Stück verschieben (Einheiten 3b und 14b).', 'Damit der Gradient durch viele Schichten kommt (Einheit 26).'][s.j] : 'Gehört hier nicht zum üblichen Bauplan.'}`
  },
  z: [[r`\vec w`, 'alle Gewichte des Modells'], [r`\eta`, 'die Lernrate'], [r`\nabla L`, 'der Gradient: alle Ableitungen des Verlusts']],
  f: r`Jede dieser KIs lässt sich mit **vier Fragen** beschreiben. Damit kannst du auch jede neue einordnen.

**1. Was geht hinein, was kommt heraus?** Tokens, Bildkacheln, Tonfenster, Aminosäuren: Alles wird zu Vektoren.

**2. Welche Annahme steckt im Aufbau?** Faltung: Nachbarn gehören zusammen. Attention: Alles kann mit allem zu tun haben.

**3. Was wird belohnt?**

| Verlust | Bedeutung |
| Kreuzentropie | Sag voraus, welche Möglichkeit eintritt |
| Quadratischer Fehler | Triff eine Zahl |
| Belohnung | Tu etwas, das am Ende gut ausgeht |

**4. Woher kommen die Daten?** Aus dem Internet, aus Messungen oder aus Spielen gegen sich selbst.

Der Rest ist überall gleich:

$$\vec w \leftarrow \vec w - \eta\, \nabla L$$

Diese Zeile kennst du seit Einheit 4b, damals mit zwei Reglern. Bei den größten Modellen sind es Hunderte Milliarden, aber es ist dieselbe Zeile.`,
  b: r`Eine KI soll Vogelstimmen erkennen.

1. **Hinein** eine Tonaufnahme, **heraus** die Vogelart
2. **Aufbau:** Spektrogramm, dann Faltung oder Transformer
3. **Belohnung:** Kreuzentropie, denn es ist eine Auswahl unter Arten
4. **Daten:** Aufnahmen, bei denen jemand die Art dazugeschrieben hat`,
  her: [
    [r`Jetzt du: Eine KI soll aus Röntgenbildern vorhersagen, wie alt ein Mensch ist. Beantworte die vier Fragen.`, r`**Hinein** ein Bild, **heraus** eine Zahl. **Aufbau:** Faltung oder, mit sehr vielen Bildern, ein Vision Transformer. **Belohnung:** quadratischer Fehler, denn 60 statt 61 ist fast richtig. **Daten:** Aufnahmen mit bekanntem Alter.

Eine wichtige fünfte Frage: Dürfen diese Daten überhaupt benutzt werden?`],
    [r`Warum hat sich gerade der Transformer in so vielen Gebieten durchgesetzt?`, r`Er macht wenig Annahmen und passt darum auf fast alles, was sich in Tokens zerlegen lässt. Er lässt sich gut parallel berechnen. Und er wird mit mehr Daten verlässlich besser (Einheit 32b). Bei wenig Daten ist ein Netz mit eingebautem Wissen oft klüger, wie der kleine Scanner zeigt.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Eine KI soll die Temperatur von morgen vorhersagen. Welcher Verlust passt?`, o: ['quadratischer Fehler', 'Kreuzentropie', 'Belohnung im Spiel gegen sich selbst'], a: 0, h: ['Ist 19 Grad fast richtig, wenn es 20 werden?'], l: 'Eine Zahl soll getroffen werden, und knapp daneben ist besser als weit daneben.' },
    { id: 'o52_0', e: 1, q: r`Eine KI soll aus dem bisherigen Verlauf vorhersagen, welche von 12 Tasten jemand als Nächstes drückt. Welcher Verlust passt?`, o: ['quadratischer Fehler auf die Nummer der Taste', 'Kreuzentropie über 12 Möglichkeiten', 'Belohnung am Ende des Tages'], a: 1, h: ['Ist Taste 7 „fast richtig“, wenn Taste 8 gedrückt wurde?'], l: 'Die Nummern sind nur Namen. Beim quadratischen Fehler wäre die Vorhersage „6“ ein Kompromiss zwischen 1 und 11, und das ergibt keinen Sinn.' },
    { id: 'o52_1', q: r`Ordne zu: Welche Annahme steckt in der **Faltung**, die in der Attention nicht steckt?`, o: ['Alle Eingaben sind gleich wichtig.', 'Nahe Punkte gehören zusammen, und ein Muster sieht überall gleich aus.', 'Die Zukunft ist unbekannt.'], a: 1, h: ['Einheit 45: Fenster und dieselben Gewichte überall.'], l: 'Dieses Vorwissen spart Daten, kostet aber Freiheit.' },
    { id: 'o52_3', k: 1, k: 1, q: r`Entwirf eine KI für etwas, das **dich** interessiert. Beantworte die vier Fragen, schätze grob die Zahl der Tokens oder Beispiele und nenne die Stelle, an der es am ehesten schiefgeht.`, frei: 1, h: ['Fang mit Eingabe und Ausgabe an. Sind es Zahlen, Bilder, Text, Ton?', 'Woher kämen tausend Beispiele? Wer weiß die richtige Antwort?'], l: r`Eine Musterlösung gibt es nicht, aber eine Prüfliste:

- Lässt sich die Ausgabe wirklich in Zahlen fassen?
- Passt der Verlust zu dem, was du **meinst**, oder kann man ihn austricksen (Einheit 39b)?
- Hast du Testdaten beiseitegelegt (Einheit 28b)?
- Wie gut wäre die dümmste Lösung, etwa „immer den Durchschnitt raten“? Schlägt deine KI die?
- Was passiert, wenn sie sich irrt, und wer merkt es?

Der letzte Punkt wird am häufigsten vergessen.` }
  ]
});

einheit({
  id: '52b', v: 2, t: 'Zwei Verluste, ein Gedanke', kurz: 'Überraschung', l: 'Quadratischer Fehler und Kreuzentropie sehen ganz verschieden aus. Dahinter steckt dieselbe Idee.',
  p: r`Eine KI sagt 20 Grad voraus. Die Glockenkurve zeigt, was sie für wahrscheinlich hält. Der Punkt ist die Temperatur, die es wirklich wurde.

Verschieb den Punkt. Wann ist die Überraschung groß? Mach die KI dann unsicherer, also die Glocke breiter. Was ändert sich?`,
  fig: {
    h: 270, x: [10, 30], y: [0, 1.15], s: { y: 22, s: 1.5 }, ctl: [['y', 'Wirkliche Temperatur', 12, 28, .5], ['s', 'Unsicherheit s', 1, 5, .5]],
    zeig: (g, s) => { g.achsen('Grad'); g.skala([15, 20, 25]); const f = y => Math.exp(-((y - 20) ** 2) / (2 * s.s ** 2)); g.kurve(f, { c: 'acc' }); g.linie(s.y, 0, s.y, f(s.y), { c: 'apr', w: 2, d: 1 }); g.pt(s.y, f(s.y), { c: 'apr', r: 9 }); },
    aus: s => `Überraschung <big>${zahl((s.y - 20) ** 2 / (2 * s.s ** 2))}</big>`,
    ziel: ['Ziel: Es werden 26 Grad, aber die Überraschung bleibt unter 1.', s => s.y === 26 && 36 / (2 * s.s ** 2) < 1, 'Wer zugibt, unsicher zu sein, wird weniger überrascht. Dafür ist die Vorhersage auch weniger wert.']
  },
  z: [[r`\hat y`, 'die Vorhersage'], ['y', 'was wirklich herauskam'], ['s', 'die Unsicherheit: wie breit die Glocke ist']],
  f: r`Überraschung ist $-\ln p$. Das kennst du seit Kapitel 4. **Beide** Verluste sind Überraschung:

- **Auswahl** (welches Wort?): $-\ln p$ der richtigen Möglichkeit, das ist die Kreuzentropie.
- **Zahl** (wie viel Grad?): Man nimmt eine Glockenkurve um die Vorhersage. Ihre Formel enthält $e^{-(y - \hat y)^2 / (2s^2)}$.

Nimmt man davon $-\ln$, verschwindet das $e$:

$$\text{Überraschung} = \frac{(y - \hat y)^2}{2 s^2}$$

(Dazu kommt noch ein Teil, der nur von $s$ abhängt. Bei festem $s$ ändert er nichts.)

Das ist der **quadratische Fehler**. Lernen heißt also immer dasselbe: Sei möglichst wenig überrascht von der Welt.`,
  b: r`Vorhersage 20 Grad, Unsicherheit $s = 2$. Es werden 24.

1. Fehler: $24 - 20 = 4$
2. Zum Quadrat: 16
3. Durch $2 \cdot 2^2 = 8$: Überraschung 2`,
  her: [
    [r`Rechne $-\ln\left(e^{-8}\right)$.`, r`$\ln$ macht $e$ rückgängig, also $-(-8) = 8$. Genau so wird aus der Glockenkurve der quadratische Fehler.`],
    [r`Warum kann eine KI nicht einfach immer „sehr unsicher“ sagen und so jede Überraschung vermeiden?`, r`Wegen des weggelassenen Teils. Eine breite Glocke muss flacher sein, damit die Fläche darunter 1 bleibt. Sie gibt also **jedem** Wert nur wenig Wahrscheinlichkeit. Am besten ist es, genau so unsicher zu sein, wie man wirklich danebenliegt.`]
  ],
  merk: [['Ein Prinzip hinter beiden Verlusten', r`L = -\ln p(\text{was wirklich passiert ist})`, 'Glockenkurve ergibt den quadratischen Fehler, Auswahl die Kreuzentropie.']],
  a: [
    { id: 'n1', e: 1, q: r`Vorhersage 10, wirklich 12, $s = 1$. Wie groß ist die Überraschung?`, a: 2, h: [r`$\frac{2^2}{2 \cdot 1^2}$`], l: r`$\frac42 = 2$`, r: () => (12 - 10) ** 2 / 2 },
    { id: 'n2', e: 1, q: r`Der Fehler verdoppelt sich, $s$ bleibt gleich. Auf das Wievielfache steigt die Überraschung?`, a: 4, h: ['Der Fehler wird quadriert.'], l: r`$2^2 = 4$`, r: () => 2 ** 2 },
    { id: 'o52_2', g: R => { const s = [1, 2, 3][ganz(R, 0, 2)], d = ganz(R, 1, 4) * s, e = d * d / (2 * s * s); return { q: r`Ein Modell sagt $\hat y = 10$ mit Streuung $s = ${s}$ voraus. Beobachtet wird $${10 + d}$. Wie groß ist die Überraschung $-\ln p$, wenn man die Konstante weglässt?`, a: e, tol: .002, l: r`$\frac{${d}^2}{2 \cdot ${s}^2} = ${zahl(e, 3)}$. Es zählt der Abstand in Einheiten der Streuung: hier $${d / s}$.` }; }, q: '', h: [r`$\frac{(y - \hat y)^2}{2s^2}$`] }
  ]
});

einheit({
  v: 2, t: 'Einen Bauplan lesen', kurz: 'Bauplan', l: 'dim, n_heads, hidden_dim: In Forschungsaufsätzen steht ein Modell in acht kurzen Zeilen. Du kennst jede davon.',
  p: r`Die Balken zeigen, wie viele Parameter in **einem** Block eines echten Modells stecken: oben die vier Matrizen der Attention, unten das MLP.

Verändere die drei Werte einzeln. Welcher macht das MLP größer, welcher nur die Attention?`,
  fig: {
    h: 150, s: { d: 4096, kv: 8, h: 14336 }, ctl: [['d', 'dim', 1024, 8192, 1024], ['kv', 'n_kv_heads', 1, 32, 1], ['h', 'hidden_dim', 2048, 28672, 2048]],
    zeig: (g, s) => { const L = [['Frage + Ausgabe', 2 * s.d * 4096, 'acc'], ['Key + Value', 2 * s.d * s.kv * 128, 'acc'], ['MLP', 3 * s.d * s.h, 'apr2']], m = Math.max(3e8, ...L.map(z => z[1])); g.balken(L.map(([t, v, c]) => [t, v / m, zahl(v / 1e6, 0) + ' Mio.', c]), { y: 6, h: 46, n: 122, r: 76 }); },
    aus: s => `Attention zusammen <big>${zahl((2 * s.d * 4096 + 2 * s.d * s.kv * 128) / 1e6, 0)} Mio.</big>`,
    ziel: ['Ziel: Halbiere die Parameter für Key und Value, ohne sonst etwas zu ändern.', s => s.kv === 4 && s.d === 4096 && s.h === 14336, 'Genau: 4 statt 8 Köpfe für Key und Value. Das spart vor allem Platz im KV-Cache.']
  },
  z: [['d', 'dim: wie viele Zahlen jeder Wortvektor hat'], ['h', 'n_heads: Zahl der Köpfe'], [r`h_{KV}`, 'n_kv_heads: Köpfe für Key und Value'], ['d_k', 'head_dim: Zahlen pro Kopf'], ['m', 'hidden_dim: Breite im MLP']],
  f: r`| Name im Aufsatz | Bedeutung | Wo |
| dim | Länge der Wortvektoren | Einheit 21 |
| n_layers | Zahl der Blöcke | Einheit 26b |
| n_heads, head_dim | Köpfe und ihre Größe | Einheit 24b |
| n_kv_heads | Köpfe für Key und Value | Einheit 35b |
| hidden_dim | Breite im MLP | Einheit 26b |
| num_experts, top_k | Experten, davon aktiv | Einheit 36 |
| vocab_size | Zahl der Tokens | Einheit 20 |

Jede Matrix hat **Zeilen mal Spalten** Parameter. Mehr braucht man nicht:

$$\text{Attention} = \underbrace{2 \cdot d \cdot h \cdot d_k}_{\text{Frage und Ausgabe}} + \underbrace{2 \cdot d \cdot h_{KV} \cdot d_k}_{\text{Key und Value}}$$

$$\text{MLP} = 3 \cdot d \cdot m$$

Warum 3? Viele neue Modelle haben im MLP drei Matrizen statt zwei (**SwiGLU**): Eine erzeugt Werte, eine erzeugt Schalter dazu, die dritte fasst zusammen.`,
  b: r`Ein winziges Modell: $d = 8$, 2 Köpfe mit $d_k = 4$, davon 1 für Key und Value, $m = 20$.

1. Frage und Ausgabe: $2 \cdot 8 \cdot 2 \cdot 4 = 128$
2. Key und Value: $2 \cdot 8 \cdot 1 \cdot 4 = 64$
3. MLP: $3 \cdot 8 \cdot 20 = 480$
4. Ein Block: 672 Parameter`,
  her: [
    [r`Rechne die Attention von **Mixtral** aus: $d = 4096$, 32 Köpfe mit $d_k = 128$, 8 Köpfe für Key und Value.`, r`Frage und Ausgabe: $2 \cdot 4096 \cdot 32 \cdot 128 \approx 33{,}6$ Millionen. Key und Value: $2 \cdot 4096 \cdot 8 \cdot 128 \approx 8{,}4$ Millionen. Zusammen rund **41,9 Millionen**.`],
    [r`Und ein MLP von Mixtral mit $m = 14\,336$?`, r`$3 \cdot 4096 \cdot 14\,336 \approx 176{,}2$ Millionen. Das ist viermal so viel wie die ganze Attention. Und Mixtral hat **acht** davon in jedem Block, denn es ist eine Mischung von Experten.`]
  ],
  merk: [['Parameter in einem Block', r`2d\,d_k\,(h + h_{KV}) + 3dm`, 'Attention plus MLP mit SwiGLU.']],
  a: [
    { id: 'n1', e: 1, q: r`Eine Matrix macht aus Vektoren mit 100 Zahlen Vektoren mit 50 Zahlen. Wie viele Parameter hat sie (ohne Bias)?`, a: 5000, h: ['Zeilen mal Spalten.'], l: r`$100 \cdot 50 = 5000$`, r: () => 100 * 50 },
    { id: 'n2', e: 1, q: r`dim ist 10, hidden_dim ist 40. Wie viele Parameter hat das MLP mit SwiGLU?`, a: 1200, h: [r`$3 \cdot d \cdot m$`], l: r`$3 \cdot 10 \cdot 40 = 1200$`, r: () => 3 * 10 * 40 },
    { id: 'n3', q: r`$d = 16$, 4 Köpfe mit $d_k = 4$, davon 2 für Key und Value. Wie viele Parameter hat die Attention?`, a: 768, h: [r`Frage und Ausgabe: $2 \cdot 16 \cdot 4 \cdot 4$`, r`Key und Value: $2 \cdot 16 \cdot 2 \cdot 4$`], l: r`$512 + 256 = 768$`, r: () => { const s = { d: 16, qk: 4, kv: 2, dk: 4, h: 0, n: 1, e: 1, k: 1, V: 0 }; return mixZ(s).at; } }
  ],
  q: ['[Jiang u. a., Mixtral of Experts (2024), Tabelle 1](https://arxiv.org/abs/2401.04088)', '[Shazeer, GLU Variants Improve Transformer (2020)](https://arxiv.org/abs/2002.05202)']
});

const MIX = { d: 4096, n: 32, qk: 32, kv: 8, dk: 128, h: 14336, e: 8, k: 2, V: 32000 };
const mixZ = s => { const at = s.d * s.qk * s.dk * 2 + s.d * s.kv * s.dk * 2, ex = 3 * s.d * s.h; return { at, ex, ges: s.n * (at + s.e * ex) + 2 * s.V * s.d, akt: s.n * (at + s.k * ex) + 2 * s.V * s.d }; };
einheit({
  id: '53b', v: 2, t: 'Ein echtes Modell nachrechnen', kurz: 'Mixtral nachrechnen', l: 'Im Aufsatz steht: 47 Milliarden Parameter. Stimmt das? Du kannst es prüfen.',
  p: r`Das ist **Mixtral 8x7B** mit den Werten aus dem Aufsatz: 32 Blöcke, in jedem 8 Experten, von denen für jedes Token nur 2 arbeiten.

Verändere einen Wert und sag **vorher**, welche Zahl sich wie stark ändert. Zum Beispiel: Was passiert, wenn du num_experts halbierst?`,
  fig: {
    h: 170, s: { ...MIX }, ctl: [['d', 'dim', 1024, 8192, 1024], ['n', 'n_layers', 8, 80, 8], ['h', 'hidden_dim', 2048, 28672, 2048], ['e', 'num_experts', 1, 16, 1], ['k', 'top_k_experts', 1, 4, 1], ['kv', 'n_kv_heads', 1, 32, 1]], knopf: [['Mixtral wiederherstellen', s => Object.assign(s, MIX)]], nach: s => { s.k = Math.min(s.k, s.e); },
    zeig: (g, s) => { const z = mixZ(s), m = Math.max(z.ges, 6e10); const L = [['Experten', s.n * s.e * z.ex], ['davon aktiv', s.n * s.k * z.ex], ['Attention', s.n * z.at], ['Embedding', 2 * s.V * s.d]]; g.balken(L.map(([t, v], i) => [t, v / m, zahl(v / 1e9, 2) + ' Mrd.', i === 1 ? 'acc' : 'apr2']), { h: 40, n: 100, r: 86 }); },
    aus: s => { const z = mixZ(s); return `gesamt <big>${zahl(z.ges / 1e9, 1)}</big> Milliarden Parameter, aktiv ${zahl(z.akt / 1e9, 1)} Milliarden. Im Aufsatz stehen 47 und 13.`; }
  },
  z: [['N', 'n_layers: die Zahl der Blöcke'], ['E', 'num_experts: Experten pro Block'], ['V', 'vocab_size: die Zahl der Tokens'], ['d', 'dim: die Länge der Wortvektoren']],
  f: r`Ein Modell besteht aus $N$ gleichen Blöcken. Dazu kommen zwei große Tabellen: eine am Eingang, die Tokens in Vektoren verwandelt, und eine am Ausgang für den Rückweg.

$$\text{gesamt} = N \cdot (\text{Attention} + E \cdot \text{Experte}) + 2 \cdot V \cdot d$$

Für die **aktiven** Parameter setzt man statt $E$ nur die Zahl der Experten ein, die wirklich arbeiten.

- **Gesamt** entscheidet, wie viel Speicher man braucht.
- **Aktiv** entscheidet, wie viel gerechnet wird.`,
  b: r`Mixtral, in Millionen: Attention 41,9 und ein Experte 176,2.

1. Ein Block: $41{,}9 + 8 \cdot 176{,}2 = 1451{,}5$
2. 32 Blöcke: $32 \cdot 1451{,}5 \approx 46\,448$
3. Tabellen: $2 \cdot 32\,000 \cdot 4096 \approx 262$
4. Zusammen: rund 46 700 Millionen, also **46,7 Milliarden**

Im Aufsatz steht gerundet 47. Du hast gerade ein Forschungsergebnis nachgerechnet.`,
  her: [
    [r`Und wie viele Parameter sind bei jedem Token **aktiv**?`, r`$32 \cdot (41{,}9 + 2 \cdot 176{,}2) + 262 \approx 12\,900$ Millionen, also 12,9 Milliarden. Im Aufsatz steht 13.`],
    [r`Warum heißt das Modell „8x7B“, wenn $8 \cdot 7 = 56$ und nicht 47 ist?`, r`Weil nur die MLPs verachtfacht sind. Attention und Embedding gibt es einmal. Ein Modell mit nur einem Experten hätte rund 7 Milliarden Parameter. Namen sind Werbung, Tabellen sind Auskunft.`]
  ],
  merk: [['Parameter nachrechnen', r`N\,(\text{Attention} + E \cdot 3dm) + 2Vd`, 'E Experten, m Breite im MLP, V Vokabular.']],
  a: [
    { id: 'n1', e: 1, q: r`Ein Modell hat 10 Blöcke. In jedem stecken 2 Millionen Parameter für Attention und 6 Millionen für das MLP. Die Tabellen haben zusammen 20 Millionen. Wie viele Millionen sind es insgesamt?`, a: 100, h: [r`$10 \cdot (2 + 6) + 20$`], l: r`$80 + 20 = 100$`, r: () => 10 * (2 + 6) + 20 },
    { id: 'n2', e: 1, q: r`Ein Modell hat 8 Experten, aktiv ist immer nur einer. Was wird dadurch **nicht** kleiner?`, o: ['die Rechenarbeit pro Token', 'der Speicherplatz', 'die Zahl der aktiven Parameter'], a: 1, h: ['Welcher Experte drankommt, weiß man vorher nicht.'], l: 'Alle acht müssen im Speicher bereitliegen.' },
    { id: 'o53_0', q: r`Rechne ein erfundenes, gewöhnliches Modell nach (kein MoE): dim 2048, n_layers 24, n_heads 16, head_dim 128, n_kv_heads 16, hidden_dim 6144 mit SwiGLU, vocab_size 50 000. Wie viele Milliarden Parameter hat es?`, a: 1.513, tol: .012, h: [r`Attention: $4 \cdot 2048^2 \approx 16,8$ Mio.`, r`MLP: $3 \cdot 2048 \cdot 6144 \approx 37,7$ Mio.`, r`Dazu $2 \cdot 50\,000 \cdot 2048 \approx 205$ Mio.`], l: r`$24 \cdot (16,8 + 37,7) \approx 1309$ Mio., plus 205 Mio. ergibt rund $1,51$ Milliarden.`, r: () => mixZ({ d: 2048, n: 24, qk: 16, kv: 16, dk: 128, h: 6144, e: 1, k: 1, V: 5e4 }).ges / 1e9 },
    { id: 'o53_1', q: r`Mixtral mit 46,7 Milliarden Parametern bei 4 Bit pro Gewicht: Passt es auf ein Gerät mit 24 GB Speicher? Gib den Bedarf in GB an.`, a: 23.35, tol: .06, h: [r`$46,7 \cdot \frac48$`], l: r`$23,35$ GB. Die Gewichte passen gerade so, aber KV-Cache und alles andere nicht mehr. In der Praxis: nein.`, r: () => mixZ(MIX).ges / 1e9 / 2 },
    { id: 'o53_3', k: 1, k: 1, q: co(r`Schreib den Rechner aus der Grafik. ~c~ ist ein Objekt mit den Namen aus dem Aufsatz. Gib ~[gesamt, aktiv]~ zurück.`), code: { start: `function parameter(c) {

}

const mixtral = { dim: 4096, n_layers: 32, head_dim: 128, hidden_dim: 14336, n_heads: 32, n_kv_heads: 8, vocab_size: 32000, num_experts: 8, top_k: 2 };`, loesung: `function parameter(c) {
  const att = 2 * c.dim * c.n_heads * c.head_dim + 2 * c.dim * c.n_kv_heads * c.head_dim;
  const experte = 3 * c.dim * c.hidden_dim;
  const emb = 2 * c.vocab_size * c.dim;
  const mit = e => c.n_layers * (att + e * experte) + emb;
  return [mit(c.num_experts), mit(c.top_k)];
}
const mixtral = { dim: 4096, n_layers: 32, head_dim: 128, hidden_dim: 14336, n_heads: 32, n_kv_heads: 8, vocab_size: 32000, num_experts: 8, top_k: 2 };`, tests: [['parameter({ dim: 1, n_layers: 1, head_dim: 1, hidden_dim: 1, n_heads: 1, n_kv_heads: 1, vocab_size: 1, num_experts: 2, top_k: 1 })', [12, 9]], ['parameter(mixtral).map(x => Math.round(x / 1e8) / 10)', [46.7, 12.9]]] }, h: ['Einen Wert liest man mit `c.dim`, `c.n_layers` und so weiter.', 'Rechne erst Attention, einen Experten und das Embedding einzeln aus.', '`return [ … mit c.num_experts …, … mit c.top_k … ];`'], l: 'In Einheit 1 war es eine Gerade mit zwei Reglern. Jetzt liest du die Baupläne von Modellen mit Milliarden davon und rechnest sie nach.' }
  ],
  q: ['[Jiang u. a., Mixtral of Experts (2024), Tabelle 1](https://arxiv.org/abs/2401.04088)']
});

const jahre = s => 6 * s.n * 1e9 * s.t * 1e12 / (s.g * 1e3 * 3e14) / 3.156e7;
einheit({
  id: '53c', v: 2, t: 'Kann das stimmen?', kurz: 'Meldungen prüfen', l: 'Die letzte Einheit: Mit einer Zeile Rechnung prüfst du, ob eine Meldung über KI überhaupt möglich ist.',
  p: r`Ein Modell soll trainiert werden. Wie lange dauert das? (Angenommen: Jeder Chip schafft wirklich $3 \cdot 10^{14}$ Rechnungen pro Sekunde.)

Bring das große Modell in unter drei Monaten fertig. Woran drehst du? Was müsstest du dafür kaufen?`,
  fig: {
    h: 90, s: { n: 200, t: 20, g: 2 }, ctl: [['n', 'Aktive Parameter in Milliarden', 10, 500, 10], ['t', 'Trainings-Tokens in Billionen', 1, 40, 1], ['g', 'Chips in Tausend', 1, 40, 1]],
    zeig: (g, s) => { const m = jahre(s) * 12; g.kasten(0, 30, g.W, 26, { f: 'line', rx: 6 }); g.kasten(0, 30, g.W * Math.min(1, m / 24), 26, { f: m < 3 ? 'apr2' : 'acc', rx: 6 }); g.linie(g.W / 8, 22, g.W / 8, 64, { c: 'ink', w: 2 }); g.text(g.W / 8, 82, '3 Monate', { a: 'middle', c: 'mut', fs: 13 }); g.text(g.W, 82, '2 Jahre', { a: 'end', c: 'mut', fs: 13 }); },
    aus: s => { const m = jahre(s) * 12; return `Dauer: <big>${zahl(m, 1)} Monate</big>`; },
    ziel: ['Ziel: 200 Milliarden Parameter und 20 Billionen Tokens in unter 3 Monaten', s => s.n === 200 && s.t === 20 && jahre(s) * 12 < 3, 'Über 10 000 Chips. Darum trainieren nur wenige Firmen so große Modelle.']
  },
  z: [['N', 'aktive Parameter'], ['D', 'Trainings-Tokens'], ['C', 'alle Rechnungen im Training zusammen (Einheit 32)']],
  f: r`Die Faustregel aus Kapitel 7 genügt:

$$C = 6 \cdot N \cdot D \qquad \text{Dauer} = \frac{C}{\text{Chips} \cdot \text{Rechnungen pro Sekunde}}$$

### Vier Fragen an jede Meldung

1. **Gesamte oder aktive Parameter?** Nur die aktiven bestimmen die Rechenkosten.
2. **Wie viele Trainings-Tokens?** Damit siehst du, wie groß das Projekt war.
3. **Womit verglichen?** Mit dem besten Gegner oder einem schwachen? Wer hat gemessen?
4. **Was fehlt?** Was nicht dasteht, ist oft die interessanteste Auskunft.

### Du bist am Ziel

In Einheit 1 war es eine Gerade mit zwei Reglern. Jetzt kennst du jeden Baustein, aus dem die großen Modelle gemacht sind, und kannst ihre Baupläne lesen und nachrechnen.`,
  b: r`10 Milliarden Parameter, 1 Billion Tokens, 1000 Chips.

1. $C = 6 \cdot 10^{10} \cdot 10^{12} = 6 \cdot 10^{22}$
2. Alle Chips zusammen: $1000 \cdot 3 \cdot 10^{14} = 3 \cdot 10^{17}$ pro Sekunde
3. Dauer: $\frac{6 \cdot 10^{22}}{3 \cdot 10^{17}} = 200\,000$ Sekunden, gut 2 Tage`,
  her: [
    [r`„Unser Modell ist doppelt so gut wie der Marktführer!“ Welche Fragen stellst du?`, r`Zum Beispiel: Doppelt so gut **worin**? Auf welchem Test? Kannte das Modell die Aufgaben vielleicht aus dem Training (Einheit 28b)? Welcher Marktführer, in welcher Fassung? Hat jemand Unabhängiges nachgemessen?`],
    [r`Warum sind die eigenen Überschlagsrechnungen fast nie genau und trotzdem so nützlich?`, r`Viele falsche Behauptungen liegen nicht um 20 % daneben, sondern um das Hundertfache. Das sieht man auch mit grob gerundeten Zahlen sofort.`]
  ],
  a: [
    { id: 'n1', e: 1, q: r`Ein Training dauert mit 1000 Chips 40 Tage. Wie viele Tage dauert es mit 4000 Chips, wenn alles perfekt parallel läuft?`, a: 10, h: ['Viermal so viele Chips.'], l: r`$40 : 4 = 10$. In Wirklichkeit etwas länger, weil die Chips aufeinander warten.`, r: () => 40 * 1000 / 4000 },
    { id: 'n2', e: 1, q: r`Rechne $6 \cdot 10^{9} \cdot 10^{12}$ als $6 \cdot 10^{\square}$. Welche Hochzahl gehört ins Kästchen?`, a: 21, h: ['Hochzahlen addieren.'], l: r`$9 + 12 = 21$`, r: () => Math.floor(Math.log10(6e9 * 1e12)) },
    { id: 'o53_2', q: r`Eine Meldung lautet: „Unser Modell mit 200 Milliarden Parametern wurde in zwei Wochen auf 100 GPUs mit 20 Billionen Tokens trainiert.“ Nimm $3 \cdot 10^{14}$ Rechenschritte pro Sekunde und GPU an. Wie viele **Jahre** bräuchte man tatsächlich, wenn alle Parameter aktiv sind?`, a: 25.4, tol: .5, h: [r`$C = 6 \cdot 2 \cdot 10^{11} \cdot 2 \cdot 10^{13} = 2,4 \cdot 10^{25}$`, r`100 GPUs schaffen $3 \cdot 10^{16}$ pro Sekunde. Ein Jahr hat rund $3,15 \cdot 10^7$ Sekunden.`], l: r`$\frac{2,4 \cdot 10^{25}}{3 \cdot 10^{16}} = 8 \cdot 10^8$ Sekunden, also etwa 25 Jahre. An der Meldung stimmt etwas nicht. Ein Bierdeckel genügt, um das zu sehen.`, r: () => 6 * 200e9 * 20e12 / (100 * 3e14) / 3.156e7 },
    { id: 'n3', k: 1, q: r`Such dir eine aktuelle Meldung über ein KI-Modell und stell ihr die vier Fragen. Rechne mindestens **eine** Zahl daraus nach.`, frei: 1, h: ['Gut geeignet: Zahl der Parameter und die Behauptung, auf welchem Gerät es läuft (Einheit 37).'], l: r`Eine Musterlösung gibt es nicht. Prüf deinen Text so:

- Steht dabei, wer die Zahlen gemessen hat?
- Hast du Vermutung und Beleg getrennt?
- Kommt deine Überschlagsrechnung in dieselbe Größenordnung?

Wenn ja, liest du KI-Nachrichten genauer als die meisten Leute, die sie schreiben.` }
  ]
});
