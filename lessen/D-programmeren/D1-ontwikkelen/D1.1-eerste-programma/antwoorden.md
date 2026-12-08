# Antwoorden D1.1: Je eerste programma

Alle programma's zijn uitgevoerd met Python 3.13. De meldingen van `SyntaxError` zijn gelijk in Python 3.10 tot en met 3.14. Python 3.9 en ouder gebruikt andere woorden en soms een ander regelnummer; de verschillen staan in het lesplan onder Materiaal. In een melding staat bij `File` het volledige pad van het bestand van de leerling; hier staat alleen de bestandsnaam.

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

Veelgemaakte fouten: de aanhalingstekens mee opschrijven, of het woord `print` en de haakjes. Dat is hier niet erg: het is de ontdekking van de les.

**c.** (R) Bijvoorbeeld twee van deze:

- De computer voert de regels uit van boven naar beneden.
- De computer verandert de volgorde niet, ook niet als die onlogisch is.
- Alleen wat tussen de aanhalingstekens staat, komt op het scherm. De aanhalingstekens zelf, `print` en de haakjes niet.
- Elke `print` begint op een nieuwe regel.

## Opdracht 2

**a.** (R) Uitvoer:

```
Hallo, ik ben er!
Dit is mijn eerste programma.
```

**b.** (T1)

1. Regel 2.
2. `SyntaxError: unterminated string literal (detected at line 2)`. In gewoon Nederlands: de tekst is niet afgesloten.
3. Nee. Python leest eerst het hele programma. Bij deze fout voert hij geen enkele regel uit, ook regel 1 niet.

De hele melding:

```
  File "eerste.py", line 2
    print("Dit is mijn eerste programma.)
          ^
SyntaxError: unterminated string literal (detected at line 2)
```

**c.** (T1) Regel 1, met op de laatste regel `SyntaxError: '(' was never closed`: het haakje is nooit gesloten.

```
  File "eerste.py", line 1
    print("Hallo, ik ben er!"
         ^
SyntaxError: '(' was never closed
```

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

**c.** (I)

```
Regel 1
# Regel 3
Komma, in de tekst en erbuiten
```

- Regel 1: alles na het hekje is commentaar, ook al staat er een `print` in. `Regel 2` komt dus niet op het scherm.
- Regel 2: het hekje staat tussen de aanhalingstekens. Dan is het gewoon een teken in de tekst en geen commentaar.
- Regel 3: de komma binnen de aanhalingstekens hoort bij de tekst en komt op het scherm. De komma erbuiten scheidt twee stukken tekst en wordt een spatie.

## Opdracht 4

**a.** (T1)

1. Regel 2.
2. Het aanhalingsteken aan het eind van de tekst.
3. `print("Wachten tot een programma")`
4. Niets. Bij deze fout voert Python geen enkele regel uit.

**b.** (T2)

1. Regel 2: het haakje sluiten aan het eind. Regel 3: het aanhalingsteken aan het eind van de tekst.
2. Eén. Na het herstellen van de eerste fout komt de tweede pas in beeld. De leerling krijgt dus twee keer een melding.

Python 3.10 tot en met 3.14 meldt eerst de fout in regel 3 (`unterminated string literal (detected at line 3)`) en daarna pas die in regel 2 (`'(' was never closed`). Python begint dus niet altijd bij de bovenste fout. Wie eerst regel 2 herstelt omdat hij die zelf zag, krijgt alleen de melding van regel 3; dat is ook goed. Het punt is: lees de melding, herstel, voer opnieuw uit.

Het herstelde programma en de uitvoer:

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

**c.** (I)

1. Op het scherm staat `Een`, en daarna de melding:

   ```
   Een
   Traceback (most recent call last):
     File "hoofdletter.py", line 2, in <module>
       Print("Twee")
       ^^^^^
   NameError: name 'Print' is not defined. Did you mean: 'print'?
   ```

   `Drie` komt niet meer op het scherm. De streepjes `^^^^^` staan er vanaf Python 3.11, de hint `Did you mean` vanaf 3.10.

2. Voorbeeld van een goed antwoord: een ontbrekend aanhalingsteken ziet Python al als hij het programma doorleest, voordat hij begint. Dan voert hij niets uit. `Print("Twee")` ziet er wel uit als een goede opdracht. Pas als Python bij regel 2 aankomt, merkt hij dat hij `Print` niet kent. Regel 1 is dan al uitgevoerd.

   Punten om op te letten: de leerling noemt dat regel 1 al klaar was, en dat de ene fout vooraf wordt gevonden en de andere tijdens het uitvoeren. De namen (syntaxfout en fout tijdens het uitvoeren) hoeven niet.

3. Python let op hoofdletters: `Print` en `print` zijn twee verschillende namen. Python kent alleen `print`.

## Opdracht 5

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

## Opdracht 6

**a.** (I) Uitvoer:

```
3 + 4
7
```

Met aanhalingstekens is `3 + 4` tekst: Python zet het letterlijk op het scherm. Zonder aanhalingstekens rekent Python de som eerst uit. De aanhalingstekens zeggen dus: dit is tekst, niet uitrekenen. Rekenen komt terug in D1.4.

**b.** (T2) In `print("Zij zei: "Hoi!"")` denkt Python dat de tekst ophoudt bij het tweede aanhalingsteken, vlak voor `Hoi`. Wat daarna komt, snapt hij niet meer. Oplossing: zet de tekst tussen enkele aanhalingstekens.

```python
print('Zij zei: "Hoi!"')
```

Uitvoer: `Zij zei: "Hoi!"`

**c.** (T2) `print()` zet een lege regel op het scherm.

## Exit-ticket

1. (T1, doel 1) `Tot morgen` en daaronder `Sam`. De regel met het hekje wordt overgeslagen. Veelgemaakte fouten: `Doei` erbij (de leerling denkt dat `print` achter het hekje toch wordt uitgevoerd), `Totmorgen` zonder spatie (de spatie van de komma vergeten) en `Tot, morgen` (de komma hoort bij de tekst).
2. (T1, doel 3) Naar regel 4 gaan, kijken waar een tekst begint zonder dat hij wordt afgesloten, en het ontbrekende aanhalingsteken erbij zetten. Veelgemaakte fouten: "het programma opnieuw starten" of "regel 4 weghalen" (de leerling leest de melding niet als aanwijzing), of een haakje toevoegen (de leerling leest `unterminated string` niet).
3. (T1, doel 2) `print("Ik ben Noor")` of `print("Ik ben", "Noor")`. Let op: haakjes en aanhalingstekens compleet, `print` met kleine letter. Veelgemaakte fouten: `print(Ik ben Noor)` zonder aanhalingstekens, `Print("Ik ben Noor")` met hoofdletter, of alleen de tekst `Ik ben Noor` zonder `print`.
