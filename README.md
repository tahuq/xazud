# woxox

Dieses Repository enthält woxox, einen abhängigkeitsfreien Python-Helfer, der hyphen scan für Textzeichenketten vorhersagbar macht.

woxox: kompaktes Textwerkzeug für hyphen scan (Python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) und [Wiki](https://github.com/tahuq/xazud/wiki)

## Warum

Das Werkzeug gibt es, weil die Unicode-Normalisierung (NFC gegen NFD) Vergleiche auf Byte-Ebene verändert. Eine verwandte Falle ist, dass Case Folding bei manchen Schriften nicht dasselbe wie Kleinschreibung ist.

## Verwendung

```sh
python -m woxox input.txt
```

Oder aus dem Code heraus:

```python
from main import run

status = run(["--strict", "data.text"])
print(status)
```

Der Exit-Status ist 0, wenn jede Zeichenkette besteht, 1, wenn etwas Aufmerksamkeit braucht, und 2 bei fehlerhafter Eingabe.

## Randfälle, die abgedeckt sind

- Nutzer sehen als Zeichen Graphem-Cluster und nicht einzelne Codepoints.
- Die längste gemeinsame Teilfolge braucht ohne Beschneidung quadratische Zeit.
- Ein Ähnlichkeitsverhältnis braucht einen angegebenen Nenner, um vergleichbar zu sein.
- Leerraum umfasst in Unicode mehr als Leerzeichen und Tabulator.

## Installation

```sh
pip install git+https://github.com/tahuq/xazud
```

Keine Laufzeitabhängigkeiten. Getestet mit Python 3.10+.

## Optionen

| Flag | Was es bewirkt |
|---|---|
| `--quiet` | nichts ausgeben, nur den Exit-Code setzen |
| `--stdin` | von der Standardeingabe statt aus einer Datei lesen |
| `--fix` | eine korrigierte Kopie neben die Eingabe schreiben |
| `--max N` | nach N Zeichenketten anhalten |

## Einschränkungen

Bei pathologischen Eingaben bevorzugt es vorhersagbares Verhalten gegenüber Geschwindigkeit.

## Mitwirken

Issues mit einer minimalen fehlschlagenden Eingabe sind die nützlichste Art von Meldung.

## Hintergrund

Die Unicode-Normalisierung (NFC gegen NFD) verändert Vergleiche auf Byte-Ebene. Case Folding ist bei manchen Schriften nicht dasselbe wie Kleinschreibung. Nutzer sehen als Zeichen Graphem-Cluster und nicht einzelne Codepoints. Die längste gemeinsame Teilfolge braucht ohne Beschneidung quadratische Zeit. Ein Ähnlichkeitsverhältnis braucht einen angegebenen Nenner, um vergleichbar zu sein. Leerraum umfasst in Unicode mehr als Leerzeichen und Tabulator.

## Beispielbericht

```
woxox: string 1: ok - Unicode normalization (NFC vs NFD) changes byte-level compar
woxox: string 2: ok - case folding is not the same as lowercasing for some scripts
woxox: string 3: ok - grapheme clusters, not code points, are what users see as ch
woxox: string 4: warn - the longest common subsequence is quadratic in time without 
```

## Testen

Die Testsuite schickt jeden oben genannten Randfall durch den Einstiegspunkt main.py und vergleicht den Bericht Byte für Byte mit einer gespeicherten Erwartung. Fügen Sie für jeden behobenen Fehler eine Fixture und einen erwarteten Bericht hinzu.

## Designentscheidungen

Es gibt keine Konfigurationsdatei, nur Flags. Fehler gehen nach stderr und Befunde nach stdout. Befunde werden sortiert, damit die Ausgabe stabil bleibt.

## Changelog

- 0.1.0: erste Version.

## Umfang

woxox behandelt ausschließlich hyphen scan für Textzeichenketten. Alles darüber hinaus, etwa das Umwandeln von Formaten oder das Beheben fachfremder Probleme, überlassen wir anderen Werkzeugen, damit die Ausgabe klein und vorhersehbar bleibt.

## Status

Das Projekt ist noch jung, wird aber täglich benutzt. Jede Version steht mit Hinweisen auf der Releases-Seite, und die Changelog-Datei spiegelt diese Hinweise.
