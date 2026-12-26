# Antwoorden D1.1: Je eerste programma in Python

Alle programma's zijn uitgevoerd met Python 3.15. De meldingen van `SyntaxError` zijn gelijk vanaf Python 3.10; wat oudere versies anders doen, staat in het lesplan onder Materiaal. Bij `File` staat in een echte melding het volledige pad van het bestand; hier staat alleen de bestandsnaam.

## Opdracht 1

**a.** (T1) B D E A C.

```python
print("Klop klop.")
print("Wie is daar?")
print("Boe.")
print("Boe wie?")
print("Niet huilen, joh!")
```

**b.** (T1)

```
Klop klop.
Wie is daar?
Boe.
Boe wie?
Niet huilen, joh!
```

Veelgemaakte fout: de aanhalingstekens, het woord `print` of de haakjes mee opschrijven. Dat is hier niet erg: het is de ontdekking van de les.

**c.** (R) Bijvoorbeeld twee van deze:

- De computer voert de regels uit van boven naar beneden.
- De computer verandert de volgorde niet, ook niet als die onlogisch is.
- Alleen wat tussen de aanhalingstekens staat, komt op het scherm. De aanhalingstekens, `print` en de haakjes niet.
- Elke `print` begint op een nieuwe regel.

## Opdracht 2

**a.** (R) Uitvoer:

```
Hallo, ik ben er!
Dit is mijn eerste programma.
```

**b.** (T1) Regel 2. De hele melding:

```
  File "eerste.py", line 2
    print("Dit is mijn eerste programma.)
          ^
SyntaxError: unterminated string literal (detected at line 2)
```

**c.** (T1) `SyntaxError: unterminated string literal (detected at line 2)`. In gewoon Nederlands: de tekst is niet afgesloten.

**d.** (T1) Nee. Python leest eerst het hele programma. Bij deze fout voert hij geen enkele regel uit, ook regel 1 niet.

## Opdracht 3

**a.** (T1)

```
Een
Twee Drie
Vier
```

Veelgemaakte fout: `Twee` en `Drie` op twee regels, of `TweeDrie` zonder spatie.

**b.** (T1)

```
Goedemiddag
Sam en Noor
```

Regel 1 is commentaar en wordt overgeslagen. Veelgemaakte fout: `Goedemorgen` toch opschrijven.

**c.** (T2)

```
Regel 1
# Regel 3
Komma, in de tekst en erbuiten
```

In regel 1 is alles na het hekje commentaar, ook de `print`. `Regel 2` komt dus niet op het scherm. In regel 3 hoort de komma binnen de aanhalingstekens bij de tekst; de komma erbuiten scheidt twee stukken tekst en wordt een spatie.

**d.** (I) Het hekje staat tussen de aanhalingstekens. Dan is het gewoon een teken in de tekst en geen commentaar.

## Opdracht 4

**a.** (T1) Regel 2.

**b.** (T1) `print("Wachten tot een programma")`. Het aanhalingsteken aan het eind van de tekst ontbrak.

**c.** (T1) Niets. Bij deze fout voert Python geen enkele regel uit.

## Opdracht 5

**a.** (T2) Het herstelde programma en de uitvoer:

```python
print("Beste Yara,")
print("Kom je zaterdag", "naar mijn feest?")
print("Het begint om acht uur.")
print("Groetjes, Daan")
```

```
Beste Yara,
Kom je zaterdag naar mijn feest?
Het begint om acht uur.
Groetjes, Daan
```

**b.** (T2) Regel 2: het haakje sluiten aan het eind. Regel 3: het aanhalingsteken aan het eind van de tekst.

**c.** (T2) Eén. Pas na het herstellen van de eerste fout komt de tweede in beeld.

Python meldt eerst de fout in regel 3 (`unterminated string literal (detected at line 3)`) en daarna pas die in regel 2 (`'(' was never closed`). Python begint dus niet altijd bij de bovenste fout. Wie eerst zelf regel 2 herstelt, krijgt alleen de melding van regel 3; ook goed. Het punt is: lees de melding, herstel, voer opnieuw uit.

**d.** (T1) Op het scherm staat `Een`, en daarna de melding. `Drie` komt niet meer op het scherm.

```
Een
Traceback (most recent call last):
  File "hoofdletter.py", line 2, in <module>
    Print("Twee")
    ^^^^^
NameError: name 'Print' is not defined. Did you mean: 'print'?
```

**e.** (I) Een ontbrekend aanhalingsteken ziet Python al als hij het programma doorleest, voordat hij begint. Dan voert hij niets uit. `Print("Twee")` ziet eruit als een goede opdracht; pas bij regel 2 merkt Python dat hij `Print` niet kent, en dan is regel 1 al uitgevoerd.

Let op: de leerling noemt dat regel 1 al klaar was, en dat de ene fout vooraf wordt gevonden en de andere tijdens het uitvoeren. De vaktermen hoeven niet.

**f.** (T1) Python let op hoofdletters: `Print` en `print` zijn twee verschillende namen. Python kent alleen `print`.

## Opdracht 6

(T2) Eigen programma. Een voorbeeld dat aan alle eisen voldoet:

```python
# Visitekaartje van Noor, gemaakt door Noor
print("*********************")
print(" ", "Noor")
print(" ", "Klas 4B")
print(" ", "Houdt van hockey")
print("*********************")
```

Uitvoer:

```
*********************
  Noor
  Klas 4B
  Houdt van hockey
*********************
```

Nakijken: commentaar op regel 1, minstens vijf keer `print`, minstens één `print` met een komma tussen stukken tekst, geen foutmelding.

## Opdracht 7

**a.** (I) Uitvoer:

```
3 + 4
7
```

Met aanhalingstekens is `3 + 4` tekst: Python zet het letterlijk op het scherm. Zonder aanhalingstekens rekent Python de som eerst uit. Rekenen komt terug in D1.4.

**b.** (T2) Python denkt dat de tekst ophoudt bij het tweede aanhalingsteken, vlak voor `Hoi`. Wat daarna komt, snapt hij niet meer.

**c.** (T2)

```python
print('Zij zei: "Hoi!"')
```

Uitvoer: `Zij zei: "Hoi!"`

**d.** (T1) `print()` zet een lege regel op het scherm.

## Exit-ticket

1. (T1, doel 1) `Tot morgen` en daaronder `Sam`. De regel met het hekje wordt overgeslagen. Veelgemaakte fouten: `Doei` erbij (de leerling denkt dat `print` achter het hekje toch wordt uitgevoerd), `Totmorgen` zonder spatie (de spatie van de komma vergeten) en `Tot, morgen` (de komma hoort bij de tekst).
2. (T1, doel 3) Naar regel 4 gaan, kijken waar een tekst begint zonder dat hij wordt afgesloten, en het ontbrekende aanhalingsteken erbij zetten. Veelgemaakte fouten: "het programma opnieuw starten" of "regel 4 weghalen" (de leerling leest de melding niet als aanwijzing), of een haakje toevoegen (de leerling leest `unterminated string` niet).
3. (T1, doel 2) `print("Ik ben Noor")` of `print("Ik ben", "Noor")`. Let op: haakjes en aanhalingstekens compleet, `print` met kleine letter. Veelgemaakte fouten: `print(Ik ben Noor)` zonder aanhalingstekens, `Print("Ik ben Noor")` met hoofdletter, of alleen de tekst `Ik ben Noor` zonder `print`.
