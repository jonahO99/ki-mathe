/* „Wofür in der KI?“: ein kurzer Praxisbezug je Einheit, Schlüssel ist die id. Einheiten ohne Eintrag zeigen den Kasten nicht. */
Object.entries({
  '4c': r`**Beim Lernen:** Jede Korrektur wird mit dieser Steilheit malgenommen. Ist die S-Kurve flach, kommt fast nichts mehr an und das Neuron lernt kaum noch. Darum nehmen große Netze innen lieber andere Kurven.

**Am Ausgang:** Bei Ja-Nein-Fragen steht die S-Kurve bis heute ganz am Ende, zum Beispiel bei „Spam oder nicht?“.`,
  '4d': r`**Das ist Training.** Vorhersagen, Fehler messen, Steigungen ausrechnen, Regler verschieben: Sprachmodelle wie Claude oder ChatGPT werden mit genau dieser Schleife trainiert. Nur sind es dort Milliarden Regler statt zwei.

**Bei kleinen Aufgaben** reicht manchmal wirklich ein einziges Neuron. Es heißt dann „logistische Regression“ und schätzt etwa, ob ein Kunde kündigt.`,
  5: r`**So sieht jede KI die Welt:** als Liste von Zahlen. Ein Bild ist eine Liste von Helligkeiten, ein Wort eine Liste mit oft Tausenden Zahlen.

**Vektoren addieren** passiert in jedem Sprachmodell ständig: Jede Schicht zählt ihr Ergebnis zu der Liste dazu, die schon da ist.`,
  '5b': r`**Ähnliches finden:** Gesichtserkennung macht aus jedem Gesicht einen Vektor. Liegen zwei Vektoren nah beieinander, ist es vermutlich dieselbe Person.

**Empfehlungen** können genauso arbeiten: Gesucht werden Lieder oder Filme mit kleinem Abstand zu denen, die du magst.`,
  6: r`**Die häufigste Rechnung in der KI.** Jedes Neuron bildet ein Skalarprodukt aus Gewichten und Eingaben.

**In Sprachmodellen** misst es außerdem, wie gut zwei Wörter zusammenpassen. Daraus entscheidet das Modell, welche Wörter es beachtet (Attention, Kapitel 5).`,
  '6b': r`**Suche nach Bedeutung:** Wenn eine KI in deinen Dokumenten sucht, wird die Frage zu einem Vektor und jeder Absatz auch. Angezeigt wird, was den höchsten Kosinus hat. So findet „Auto reparieren“ auch einen Text über „Werkstatt“.`,
  7: r`**Eine ganze Schicht auf einmal:** Viele Neuronen nebeneinander sind eine Matrix. Der größte Teil der „Milliarden Parameter“ eines Sprachmodells sind Zahlen in solchen Tabellen.`,
  '7b': r`**Im Netz** dreht und streckt jede Schicht die Daten, bis sich zum Beispiel Hunde und Katzen leicht trennen lassen.

**Ohne KI** steckt dieselbe Rechnung in jedem 3D-Spiel und im Dokumentenscanner, der ein Blatt gerade dreht.`,
  8: r`**Dafür kauft man Grafikkarten.** Die Chips in KI-Rechenzentren sind darauf gebaut, Matrizen malzunehmen, viele Billionen Rechnungen pro Sekunde.

**In Sprachmodellen** werden so alle Wörter eines Textes gleichzeitig verarbeitet statt nacheinander.`,
  '8b': r`**Alltag beim Programmieren:** Passen die Formen nicht, bricht das Programm ab. Das gehört zu den häufigsten Fehlern, wenn man KI baut.

**Größe ablesen:** Aus den Formen der Matrizen rechnet man aus, wie viele Parameter ein Modell hat und wie viel Speicher es braucht.`,
  9: r`**Der Grundbaustein.** $W\vec x + \vec b$ steckt in Bilderkennung, Übersetzung, Sprachmodellen und AlphaFold. Programmierer nennen ihn „lineare Schicht“ und setzen ihn mit einer einzigen Zeile Code ein.`,
  '9b': r`**So steht es wirklich im Programm:** Schleifen, die malnehmen und addieren. Fertige Bibliotheken wie PyTorch machen dasselbe, nur auf Tausenden Rechenwerken gleichzeitig. In Kapitel 6 läuft so dein eigenes Modell.`,
  10: r`**Der Knick macht Netze schlau.** Ohne ihn wären hundert Schichten nicht besser als eine einzige.

**Im Einsatz:** ReLU ist in der Bilderkennung sehr verbreitet, auch im Netz des Dokumentenscanners Flauve. Sprachmodelle nutzen meist weichere Verwandte davon.`,
  '10b': r`**Kurven nachbauen, die niemand als Formel kennt:** Wie hängt der Preis einer Wohnung von Größe und Lage ab? Das Netz setzt sich die Antwort aus vielen Knicken zusammen. Mehr Neuronen heißt feinere Kurven.`,
  11: r`**Schuld verteilen:** Bei jeder falschen Vorhersage muss klar sein, welcher Regler wie viel dazu beigetragen hat. Programme wie PyTorch zeichnen dafür genau solche Rechenbäume auf und laufen sie rückwärts ab.`,
  '11b': r`**Backpropagation im Kleinen:** Deine Kettenregel aus der Schule ist das Verfahren, mit dem die Regler in Sprachmodellen und Bildgeneratoren ihre Steigung bekommen. Ohne sie wäre das Training unbezahlbar langsam.`,
  12: r`**Das passiert bei jeder Anfrage.** Tippst du etwas in einen Chatbot, laufen Zahlen nur vorwärts durch das Netz, Schicht für Schicht. Das nennt man „Inferenz“. Gelernt wird dabei nichts.`,
  '12b': r`**Lernen mit Zwischenschichten:** Früher wusste man nicht gut, wie man Neuronen in der Mitte trainiert, denn für sie gibt es keine richtige Antwort. Die Deltas lösen das. Erst damit wurden tiefe Netze möglich.`,
  '12c': r`**Warum Training so schnell ist:** Alle Gradienten einer Schicht kommen aus einer einzigen Matrixrechnung. Ein Rückweg kostet darum nur etwa zwei- bis dreimal so viel wie ein Hinweg, egal ob es tausend oder Milliarden Regler sind.`,
  13: r`**Fehlersuche:** Wer eine neue Schicht programmiert, prüft den Gradienten so nach. Stimmen beide Zahlen überein, ist die Ableitung richtig.

**Zum Trainieren** ist das Wackeln zu langsam: Man müsste für jeden der Milliarden Regler einzeln rechnen.`,
  '13b': r`**Das Herz von PyTorch und JAX.** Mit diesen Werkzeugen entstehen heute fast alle großen KIs. Man schreibt nur die Rechnung hin, die Ableitungen macht das Programm. Du hast jetzt eine Mini-Fassung davon gebaut.`,
  14: r`**Gegen das Zittern:** Beim Training sieht das Modell immer nur ein paar Beispiele, darum zeigt jeder Gradient etwas anders. Der Schwung mittelt das weg.

**Derselbe gleitende Mittelwert** glättet auch Aktienkurse und die Schrittzahlen deiner Uhr.`,
  '14b': r`**Der Standard beim Training:** Adam und seine Variante AdamW stecken hinter sehr vielen großen Modellen, zum Beispiel GPT-3 und Llama. Auch das Netz im Dokumentenscanner Flauve hat so gelernt.`,
  15: r`**Aus Punkten werden Chancen:** Sprachmodelle benutzen $e^x$ bei jedem einzelnen Wort, weil das Ergebnis immer positiv ist und größere Punktzahlen klar bevorzugt.

**Auch sonst** beschreibt es alles, was sich prozentual ändert: Zinsen, Bakterien, Zerfall.`,
  '15b': r`**Das Maß für Überraschung:** Der Fehler eines Sprachmodells ist ein Logarithmus. In den meisten Trainingskurven steht er auf der Achse.

**Umkehren:** Mit $\ln$ rechnest du aus, nach wie vielen Schritten etwas eine bestimmte Größe erreicht.`,
  '15c': r`**Damit der Computer nicht bei null landet:** Die Chance für einen langen Text ist ein Produkt aus Tausenden kleinen Zahlen, zu winzig für den Rechner. Mit dem Logarithmus wird eine harmlose Summe daraus. Praktisch jedes Sprachmodell rechnet so.`,
  16: r`**Mehr macht ein Sprachmodell nicht:** Es schätzt die Chance für das nächste Wort, **wenn** der Text davor feststeht. Deine Frage ist der Teil hinter dem Strich.`,
  '16b': r`**Ganze Texte bewerten:** Malnehmen der Wortchancen sagt, wie gut ein Satz passt. Spracherkennung nutzt das, um zwischen ähnlich klingenden Sätzen zu entscheiden, Übersetzer, um die beste Fassung zu wählen.`,
  '16c': r`**Spamfilter** haben lange genau so gearbeitet, manche tun es noch.

**Tests richtig lesen:** Meldet eine KI eine seltene Krankheit, ist die Meldung oft trotzdem falsch, weil es so viele Gesunde gibt. Wer das übersieht, vertraut einer KI zu viel.`,
  17: r`**Das letzte Bauteil jedes Chatbots:** Aus den Punkten für alle Wörter macht Softmax Chancen, die zusammen 100 % ergeben. Es steckt auch in der Bilderkennung („92 % Katze“) und mitten in der Attention.`,
  '17b': r`**Ein Regler, den du selbst einstellen kannst:** Wer KI über eine Programmierschnittstelle nutzt, kann die Temperatur oft festlegen. Niedrig passt zu Code und Fakten, höher zu Geschichten und Ideen.`,
  18: r`**Die Note für jede Vorhersage:** War das Modell beim richtigen Wort sicher, ist die Strafe klein. War es sich sicher und lag falsch, wird sie riesig. So lernt es, nicht grundlos selbstbewusst zu sein.`,
  '18b': r`**Die eine Zahl, um die sich im Training alles dreht.** Sprachmodelle lernen, indem sie die Kreuzentropie über riesige Textmengen senken. Auch Bilderkenner und Spamfilter trainiert man damit.`,
  19: r`**Der Startpunkt jedes Lernschritts:** „Geglaubt minus richtig“ ist das Erste, was beim Training eines Sprachmodells rückwärts durch das Netz läuft. Weil es so einfach ist, ist es schnell und zuverlässig.`,
  '19b': r`**Darum sind Softmax und Kreuzentropie ein festes Paar:** Zusammen ergeben sie diese einfache Ableitung. In PyTorch sind beide deshalb sogar in einer einzigen Funktion verbaut.`,
  20: r`**Danach wird abgerechnet:** Preise und Längengrenzen von Sprachmodellen zählen in Tokens, nicht in Wörtern.`,
  '20b': r`**Warum es Längengrenzen gibt:** Jeder Chatbot kann nur eine bestimmte Menge Text auf einmal lesen. Ein Grund ist diese Rechnung: Doppelt so viel Text macht beim Vergleichen etwa viermal so viel Arbeit.`,
  21: r`**Suchen nach Bedeutung:** Mit Embeddings baut man Suchmaschinen, die auch andere Wörter für dasselbe finden, und Chatbots, die vorher in eigenen Dokumenten nachschlagen („RAG“).`,
  '21b': r`**Der Ausgang jedes Sprachmodells:** Bei jedem Token werden alle Wörter des Vokabulars mit dem Pfeil verglichen. Manche Dienste zeigen Entwicklern diese Chancen an, damit sie sehen, wie sicher das Modell war.`,
  22: r`**Die Urform von ChatGPT:** Das nächste Zeichen vorhersagen, mehr nicht. Einfache Zählmodelle dieser Art steckten lange in Handytastaturen und Rechtschreibhilfen.`,
  '22b': r`**Auswendig lernen ist ein echtes Problem:** Auch große Modelle geben manchmal Übungstexte wörtlich wieder. Darum löscht man vor dem Training doppelte Texte. Das ist auch für Datenschutz und Urheberrecht wichtig.`,
  23: r`**Wort sucht Wort:** So findet ein Modell heraus, worauf sich „sie“ oder „Bank“ bezieht. Attention steckt in Chatbots, Übersetzern, Bildgeneratoren und AlphaFold.`,
  '23b': r`**Zusammenhang verstehen:** Durch das Mischen hat „Bank“ in jedem Satz einen anderen Vektor. Darum übersetzen heutige Programme mehrdeutige Wörter viel besser als früher.`,
  '23c': r`**Diese eine Zeile** stammt aus dem Aufsatz von 2017, der den Transformer vorstellte. Ein großer Teil der Rechenzeit moderner Sprachmodelle steckt in solchen Matrixrechnungen.`,
  24: r`**Tausende Übungen auf einmal:** Dank der Maske lernt ein Sprachmodell aus einem Text an allen Stellen zugleich, ohne abzuschreiben. Ohne diesen Trick wäre das Training viel zu langsam.

**Beim Chatten** sorgt sie dafür, dass alles schon Gelesene gültig bleibt und nicht neu berechnet werden muss.`,
  '24b': r`**Arbeitsteilung:** Große Modelle haben Dutzende Köpfe in jedem Block. In einem Programm achtet einer vielleicht auf offene Klammern, ein anderer auf den Namen der Variable. Forschende schalten einzelne Köpfe ab, um herauszufinden, was sie tun.`,
  25: r`**Ohne Position** wäre „Hund beißt Mann“ dasselbe wie „Mann beißt Hund“. Auch Bild-KIs brauchen das: Dort sagt die Position, wo im Foto ein Stück liegt.`,
  '25b': r`**Lange Texte:** Das Drehen (RoPE) steckt in vielen offenen Modellen, zum Beispiel in Llama. Weil nur Abstände zählen, lässt sich ein fertiges Modell mit etwas Nachtraining auf längere Texte erweitern.`,
  26: r`**Der Trick hinter allen tiefen Netzen:** Das Plus kam 2015 mit einem Bilderkenner namens ResNet. Heute steckt es in Sprachmodellen, Bildgeneratoren und AlphaFold.`,
  '26b': r`**Das T in GPT** steht für Transformer. Große Sprachmodelle bestehen fast ganz aus diesem einen Block, dutzendfach gestapelt. Mit $12Nd^2$ schätzt du die Größe eines Modells auf einem Zettel ab.`,
  27: r`**Warum der Text bei Chatbots nach und nach erscheint:** Er entsteht wirklich Stück für Stück. Und warum lange Antworten mehr kosten: Jedes Token ist ein kompletter Durchlauf durch das Modell.`,
  '27b': r`**Ein Regler für Entwickler:** Viele Programmierschnittstellen bieten neben der Temperatur auch Top-p an. Für verlässliche Antworten stellt man es niedriger, für Ideen höher.`,
  28: r`**Lernen ohne Lehrer:** Weil der Text seine eigene Lösung ist, können Firmen Sprachmodelle mit riesigen Mengen Text trainieren, ohne dass jemand Antworten aufschreibt. Das nennt man selbstüberwachtes Lernen.`,
  '28b': r`**In jedem KI-Projekt:** Daten in Stapel teilen und einen Teil zum Testen weglegen. Wer auf den Testdaten übt, glaubt an ein gutes Modell, das in Wahrheit nur auswendig gelernt hat.`,
  29: r`**Größe einschätzen:** Mit derselben Rechnung prüfst du bei jeder offenen KI nach, ob die beworbene Zahl der Parameter stimmt und wie viel Speicher sie braucht.`,
  '29b': r`**Dieselben Zeilen wie bei den Großen:** Die Kernrechnung in offenen Sprachmodellen ist kaum länger als deine. Ingenieure stecken viel Mühe hinein, genau diese paar Zeilen schneller zu machen.`,
  30: r`**So sieht ein Trainingslauf aus,** nur dauert er bei großen Modellen Wochen bis Monate. Auch dort schaut man auf dieselben zwei Kurven: Lernverlust und Testverlust.`,
  '30b': r`**Dateien kleiner machen:** Die Entropie sagt, wie stark man etwas ohne Verlust zusammenpacken kann. ZIP-Dateien stoßen an diese Grenze. Bei KI verrät sie, wann ein Modell kaum noch besser werden kann.`,
  '30c': r`**Modelle vergleichen:** KL steckt im Training von Assistenten (Kapitel 8). Und beim „Destillieren“: Ein kleines Modell lernt, dieselben Chancen auszugeben wie ein großes, indem man KL zwischen beiden senkt.`,
  31: r`**So entsteht jede Chat-Antwort:** ein Stück nach dem anderen, jedes hängt an allen davor. Darum erscheint der Text bei Chatbots nach und nach.`,
  32: r`**Kosten und Gesetze:** Mit dieser Schätzung planen Firmen ihre Rechenzentren. Auch das KI-Gesetz der EU benutzt sie: Ab $10^{25}$ Rechnungen beim Training geht es von einem besonderen Risiko aus, und es gelten strengere Pflichten.`,
  '32b': r`**Planen, bevor es Millionen kostet:** Firmen trainieren erst kleine Modelle und rechnen dann hoch, wie gut ein großes würde.`,
  '32c': r`**Kleiner, aber belesener:** Seit dieser Regel sind viele Modelle nicht mehr einfach nur größer geworden, sondern haben viel mehr Text gelesen. So wurden auch kleine Modelle erstaunlich gut.`,
  33: r`**Preise verstehen:** Aus dieser Rechnung ergibt sich, was eine Antwort ungefähr kostet, wie viele Chips man braucht und warum kleine Modelle schneller und billiger sind.`,
  '33b': r`**Tokens sparen im Alltag:** Ein sehr langer Chat wird mit jeder Nachricht teurer. Ein frischer Chat mit einer kurzen Zusammenfassung ist oft besser und billiger.`,
  34: r`**Hier entsteht das Wissen eines Chatbots.** Der größte Teil der Rechenarbeit fließt meist in diese Phase. Was nach dem letzten Trainingstext passiert ist, weiß das Modell nicht, außer es kann im Internet suchen.`,
  '34b': r`**Fast immer dabei:** Solche Pläne benutzen Sprachmodelle, Bilderkenner und Bildgeneratoren. Ein falscher Plan kann ein wochenlanges Training kaputt machen.`,
  35: r`**Darum antworten Chatbots flüssig.** Auf das erste Wort wartest du etwas, danach geht es schnell, weil alles Alte gespeichert ist.`,
  '35b': r`**Grenzen von Chats:** Dieser Speicher ist ein wichtiger Grund, warum Gespräche nicht beliebig lang werden können und warum KI-Chips so viel schnellen Speicher brauchen.`,
  36: r`**Groß, aber sparsam:** Offene Modelle wie Mixtral und DeepSeek-V3 arbeiten so. Sie haben sehr viele Parameter, rechnen pro Wort aber nur mit einem kleinen Teil davon.`,
  37: r`**KI auf dem eigenen Gerät:** Erst durch gröberes Runden passen Sprachmodelle auf Laptop, Tablet oder Handy. Auch in Rechenzentren spart man so Speicher und Strom.`,
  '37b': r`**Kleine Geschwister großer Modelle:** Viele schnelle, günstige Modelle sind so entstanden. Ein großes Modell bringt ihnen bei, was es selbst mühsam gelernt hat.`,
  38: r`**Der erste Schritt zum Chatbot:** So wird aus einem Textergänzer ein Assistent. Auch Firmen machen das im Kleinen, zum Beispiel mit Beispielantworten aus ihrem Kundendienst.`,
  '38b': r`**Ein eigenes Modell für wenig Geld:** Mit LoRA passt man offene Sprachmodelle an ein Fachgebiet an, oft auf einer einzelnen Grafikkarte. Bei Bildgeneratoren lernt man so einen bestimmten Zeichenstil dazu.`,
  39: r`**Dein Klick zählt:** Wenn du irgendwo „Welche Antwort ist besser?“ anklickst, entstehen genau solche Daten. Auch Ranglisten von KI-Modellen beruhen oft auf solchen Vergleichen.`,
  '39b': r`**Der Schritt, der ChatGPT hilfreich machte.** Das Problem mit den Lücken ist bis heute aktuell: 2025 nahm OpenAI eine Version von ChatGPT zurück, weil sie den Nutzern zu sehr nach dem Mund redete.`,
  40: r`**So wird Claude erzogen:** Das Verfahren spart sehr viele menschliche Urteile, und die Regeln stehen lesbar auf Papier. Jeder kann sie nachlesen und kritisieren.`,
  '40b': r`**KI bewertet KI:** Heute lassen viele Teams Antworten von Sprachmodellen bewerten, weil es schnell und billig ist. Gute Prüfer geben dabei an, wie sicher sie sind, und werden mit menschlichen Urteilen verglichen.`,
  41: r`**Modelle, die erst nachdenken und dann antworten,** werden so trainiert. Gut klappt das, wo man die Lösung prüfen kann: bei Mathematik und beim Programmieren.`,
  '41b': r`**Lernen ohne Musterlösung:** Dieselbe Idee steckt in Programmen, die Computerspiele meistern oder Roboter laufen lassen. Dort sagt auch niemand, welcher Schritt richtig war, nur ob es am Ende geklappt hat.`,
  42: r`**So arbeitet Claude Code,** das auch diese App geschrieben hat: Datei lesen, ändern, testen, Ergebnis ansehen, noch einmal. Bei Aufgaben mit Hunderten Schritten zählt jedes Prozent Zuverlässigkeit.`,
  '42b': r`**Beim Programmieren mit KI:** Automatische Tests sind der wichtigste Helfer, denn sie finden Fehler unabhängig vom Modell. Diese App wird vor jeder Änderung so geprüft: Ein Programm rechnet Hunderte Lösungen nach.`,
  43: r`**Warum KIs schwer zu verstehen sind:** Man kann nicht einfach ein Neuron nachschlagen und wissen, was es bedeutet. Wer das weiß, liest Schlagzeilen über „das Lügen-Neuron“ vorsichtiger.`,
  '43b': r`**Sicherheit:** Forschende suchen damit nach Mustern im Inneren, etwa für Täuschung, statt nur auf die Antworten zu schauen. Noch versteht man große Modelle so nur in Teilen.`,
  44: r`**Nachrichten über KI einordnen:** Mit dem, was du jetzt weißt, kannst du bei Werbung und Schlagzeilen trennen, was belegt ist und was nur behauptet wird.`,
  45: r`**Alles, was auf Bilder schaut:** Dokumentenscanner wie Flauve finden so den Blattrand, Autos erkennen Spuren, Ärzte bekommen Hinweise auf Röntgenbildern.`,
  '45b': r`**Bilder Punkt für Punkt verstehen:** Der Scanner Flauve findet so den Blattrand. Entwickelt wurde das U-Netz für die Medizin, um Zellen in Mikroskopbildern zu umranden.`,
  '45c': r`**Überall, wo Wichtiges selten ist:** Tumore auf Aufnahmen, Betrug bei Zahlungen, Risse in Brücken. Fragt jemand stolz nach 99 % Trefferquote, frag zurück, wie viele echte Fälle gefunden wurden.`,
  46: r`**Chatbots, die Bilder verstehen,** zerlegen dein Foto oft so ähnlich in Tokens. Darum kostet ein großes Bild mehr als ein kleines.`,
  '46b': r`**Fotos mit Worten suchen** („Hund am Strand“) geht so. Außerdem ist es die Brücke, über die viele Bildgeneratoren deinen Text verstehen.`,
  47: r`**Übungsmaterial zum Nulltarif:** Aus einem einzigen Bild entstehen so beliebig viele Aufgaben, denn man kann es immer neu verrauschen. Das ist das Trainingsfutter aller Bildgeneratoren dieser Art.`,
  '47b': r`**Bildgeneratoren** wie Stable Diffusion arbeiten so. Dieselbe Idee erzeugt heute auch Videos, Musik und Vorschläge für neue Moleküle.`,
  48: r`**Alles, was sich mit der Zeit ändert:** Wetter, Planetenbahnen, Medikamente im Körper. In kleinen Schritten rechnen auch Spiele ihre Physik. Und Bildgeneratoren malen damit, wie du gleich siehst.`,
  '48b': r`**Schneller zum Bild:** Auf geraden Wegen kommt man mit wenigen großen Schritten ans Ziel. Neuere Bildgeneratoren wie Stable Diffusion 3 nutzen diese Idee.`,
  49: r`**Planen statt raten:** Die Mischung aus Bauchgefühl und Suche half auch, schnellere Rechenverfahren zu finden (AlphaTensor). Überall, wo viele Züge möglich sind, ist die Idee nützlich.`,
  '49b': r`**Besser werden ohne Vorbild:** Dasselbe Verfahren lernte auch Schach und Shogi (AlphaZero). Es klappt überall, wo ein Computer selbst prüfen kann, wer gewonnen hat.`,
  50: r`**Medizin und Biologie:** Früher dauerte es oft Monate, die Form eines Proteins zu messen. Heute sind über 200 Millionen Vorhersagen frei abrufbar. Dafür gab es 2024 einen Teil des Chemie-Nobelpreises.`,
  '50b': r`**Aus Entfernungen wird eine Karte:** Mit derselben Rechnung bestimmen Handys ihren Ort, denn sie kennen nur die Abstände zu mehreren Satelliten. Und Computer zeichnen so übersichtliche Netzwerke.`,
  51: r`**Lieder erkennen, Musik komprimieren, Störgeräusche entfernen:** Alles beginnt mit dem Zerlegen in Töne. Auch MP3 lässt auf dieser Grundlage weg, was man kaum hört.`,
  '51b': r`**Untertitel, Diktieren, Sprachassistenten.** Whisper ist frei verfügbar und läuft in kleinen Fassungen sogar auf dem Handy.`,
  52: r`**Neue KIs schnell verstehen:** Kommt ein neues Modell heraus, musst du nur fragen: Welche dieser Bausteine nutzt es, und was ist wirklich neu?`,
  '52b': r`**Vorhersagen mit Unsicherheit:** Wetter-KIs und selbstfahrende Autos sagen nicht nur eine Zahl, sondern auch, wie sicher sie ist. Trainiert werden sie oft mit genau dieser Überraschung.`,
  53: r`**Baupläne offener Modelle** stehen frei im Netz, meist als kleine Liste mit solchen Namen. Wer sie lesen kann, versteht jedes neue Modell in einer Minute.`,
  '53b': r`**Läuft das auf meinem Gerät?** Aus der Tabelle folgen Größe, Speicherbedarf und ungefähre Kosten, ohne jemandem glauben zu müssen.`,
  '53c': r`**Werbung durchschauen:** Mit einer Überschlagsrechnung erkennst du in zwei Minuten, ob eine Meldung über ein neues Modell überhaupt stimmen kann.`,
}).forEach(([id, t]) => { if (!NACHID[id]) throw new Error('Praxis ohne Einheit: ' + id); NACHID[id].w = t; });
