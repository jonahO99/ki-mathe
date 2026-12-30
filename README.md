# Wie KI rechnet

Eine Lern-App, die von der ersten Geraden bis zum eigenen kleinen Sprachmodell die Mathematik hinter moderner KI erklärt.

- Karte: Wie alles zusammenhängt, Begriffe mit beschrifteten Pfeilen, wächst mit dem Lernstand (`js/gefuege.js`)
- Begriffe: alle Fachwörter in einfachen Worten, mit Suche (`js/begriffe.js`; neue Fachwörter dort in der Reihenfolge der Einheiten eintragen)
- 112 Einheiten in 10 Kapiteln: Gradientenabstieg, Vektoren und Matrizen, neuronale Netze, Wahrscheinlichkeit, Transformer, ein eigenes Sprachmodell, Skalierung, RLHF und Nachdenken, spezialisierte KIs
- Jede Einheit in vier Schritten: ausprobieren, Formel, herleiten, Aufgaben (über 500, vom leichten Einstieg bis zum freiwilligen Knacker)
- In Kapitel 6 trainiert ein echter Transformer mit 12 800 Parametern direkt im Browser
- Läuft offline, speichert nur auf dem Gerät, sendet nichts

## Auf dem iPad benutzen

Seite in Safari öffnen, Teilen, „Zum Home-Bildschirm“, und die App immer über dieses Symbol starten. Der Fortschritt der Home-Bildschirm-App ist von dem in Safari getrennt.

## Aufbau

Keine Abhängigkeiten zur Laufzeit, kein Build. `js/k1.js` bis `js/k10.js` enthalten die Kapitel, `js/grafik.js` die Zeichenbibliothek, `js/mini-lm.js` das Sprachmodell samt Rückweg.

```
node tools/pruefe.mjs   # prüft Formeln, Zahlen, Lösungen und Übungscode
node tools/liste.mjs    # erneuert die Offline-Liste, vor jeder Veröffentlichung
```

Mitgeliefert: [KaTeX](https://katex.org) (MIT), Newsreader und Instrument Sans (SIL Open Font License).
