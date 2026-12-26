# Werkblad D1.1: Je eerste programma in Python

Naam: ............................................  Klas: ..............

**Dit leer je.** Je schrijft je eerste programma, voorspelt wat het doet en herstelt fouten.

## Opdracht 1: zet de opdrachten in de goede volgorde

Werk met je buur, zonder computer. Deze vijf opdrachten horen bij één programma, maar ze staan door elkaar. `print` zet de tekst tussen de aanhalingstekens (`" "`) op het scherm.

| | |
| --- | --- |
| **A** | `print("Boe wie?")` |
| **B** | `print("Klop klop.")` |
| **C** | `print("Niet huilen, joh!")` |
| **D** | `print("Wie is daar?")` |
| **E** | `print("Boe.")` |

**a.** In welke volgorde moeten ze staan? Schrijf de letters op.

Volgorde: ....  ....  ....  ....  ....

**b.** Wat zet de computer op het scherm als hij jouw programma uitvoert? Schrijf het precies op, letter voor letter.

```
.....................................
.....................................
.....................................
.....................................
.....................................
```

**c.** Kijk hoe je docent het programma uitvoert. Schrijf twee dingen op die je nu over de computer weet.

1. ....................................................................
2. ....................................................................

## Opdracht 2: voer je eerste programma uit

**a.** Open de editor (bijvoorbeeld Thonny). Typ dit programma precies over, bewaar het als `eerste.py` en voer het uit.

```python
print("Hallo, ik ben er!")
print("Dit is mijn eerste programma.")
```

Staat er dit op je scherm? Steek dan je duim op en help je buur.

```
Hallo, ik ben er!
Dit is mijn eerste programma.
```

> **Zo lees je een foutmelding.** Zoek eerst het regelnummer (`line 2`). Kijk dan waar het pijltje `^` naar wijst. De laatste regel zegt wat er mis is, in het Engels. `unterminated string literal` betekent: een stuk tekst is niet afgesloten.

**b.** Haal het laatste aanhalingsteken van regel 2 weg en voer het programma uit. Welk regelnummer staat in de foutmelding? ........

**c.** Schrijf de laatste regel van de foutmelding over. ............................................

**d.** Kijk alleen naar wat er nu bij kwam. Hoort `Hallo, ik ben er!` daarbij? ........

Zet het aanhalingsteken daarna terug en voer het programma opnieuw uit.

## Opdracht 3: wat komt er op het scherm?

Schrijf eerst op wat er volgens jou op het scherm komt. Typ het programma daarna over en controleer.

**a.**

```python
print("Een")
print("Twee", "Drie")
print("Vier")
```

**b.**

```python
# print("Goedemorgen")
print("Goedemiddag")
print("Sam", "en", "Noor")
```

**c.** (vwo)

```python
print("Regel 1")  # print("Regel 2")
print("# Regel 3")
print("Komma, in de tekst", "en erbuiten")
```

**d.** (vwo) Leg uit waarom het hekje in regel 2 van c geen commentaar is.

## Opdracht 4: lees een foutmelding

Daan voert het programma `raadsel.py` uit.

```python
print("Wat is het toppunt van geduld?")
print("Wachten tot een programma)
print("zichzelf verbetert.")
```

Python antwoordt:

```
  File "raadsel.py", line 2
    print("Wachten tot een programma)
          ^
SyntaxError: unterminated string literal (detected at line 2)
```

**a.** In welke regel zit de fout? ........

**b.** Schrijf die regel op zoals hij moet zijn.

**c.** Wat stond er op het scherm vóór de foutmelding? ........

## Opdracht 5: herstel de fouten

In dit programma zitten twee fouten.

```python
print("Beste Yara,")
print("Kom je zaterdag", "naar mijn feest?"
print("Het begint om acht uur.)
print("Groetjes, Daan")
```

**a.** Typ het precies zo over, met de fouten, en bewaar het als `brief.py`. Voer het uit, herstel de fout die Python meldt en voer het opnieuw uit. Ga door tot het werkt.

**b.** Welke twee tekens ontbraken, en in welke regels?

**c.** Hoeveel fouten meldt Python per keer? ........

Bij d, e en f gebruik je dit programma. Let op de hoofdletter in regel 2.

```python
print("Een")
Print("Twee")
print("Drie")
```

**d.** (vwo) Wat komt er op het scherm als je het uitvoert? Schrijf eerst je voorspelling op. Voer het daarna uit en controleer.

**e.** (vwo) Bij de fout in opdracht 2 kwam er geen enkele regel op het scherm. Hier wel. Hoe komt dat, denk je?

**f.** (vwo) Wat leert dit je over hoofdletters in Python?

## Opdracht 6: maak een visitekaartje

Schrijf een programma dat een visitekaartje op het scherm zet, van jezelf of van iemand anders. Bijvoorbeeld:

```
*********************
  Noor
  Klas 4B
  Houdt van hockey
*********************
```

Je programma voldoet aan deze eisen:

- De eerste regel is commentaar: wat doet het programma en wie heeft het gemaakt?
- Er staan minstens vijf `print`-opdrachten in.
- Minstens één `print` krijgt twee of meer stukken tekst, met een komma ertussen.
- Het programma werkt zonder foutmelding.

## Opdracht 7: zoek het uit (extra)

Voorspel steeds eerst en probeer het dan uit.

**a.** Wat is het verschil tussen wat deze twee regels op het scherm zetten?

```python
print("3 + 4")
print(3 + 4)
```

**b.** Je wilt dat er precies dit op het scherm komt, met de aanhalingstekens:

```
Zij zei: "Hoi!"
```

Waarom lukt dat niet met `print("Zij zei: "Hoi!"")`?

**c.** Python kent ook het enkele aanhalingsteken `'`. Schrijf daarmee een regel die `Zij zei: "Hoi!"` wel goed op het scherm zet.

**d.** Wat doet `print()` zonder iets tussen de haakjes?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Een klop-klopmop begint met kloppen. Wat zegt de ander dan?
- **Opdracht 1, hint 2.** Eerst B, dan D. Welk antwoord hoort daarna?
- **Opdracht 2, hint 1.** Lukt uitvoeren niet? Vergelijk elk haakje en aanhalingsteken met het voorbeeld.
- **Opdracht 3, hint 1.** Kijk per regel: staat er een hekje voor? Waar staan komma's?
- **Opdracht 3, hint 2.** Kijk naar elke komma. Staat die binnen of buiten de aanhalingstekens?
- **Opdracht 4, hint 1.** Zoek in de melding het woord `line`.
- **Opdracht 4, hint 2.** Tel in die regel de aanhalingstekens. Het zijn er altijd twee per tekst.
- **Opdracht 5, hint 1.** Lees het regelnummer en de laatste regel van de melding.
- **Opdracht 5, hint 2.** Controleer in die regel elk `(` en elk `"`. Heeft het een partner?
- **Opdracht 6, hint 1.** Begin met de commentaarregel. Die begint met `#`.
- **Opdracht 6, hint 2.** Typ eerst één `print` en voer uit. Werkt dat? Voeg dan de volgende toe.
- **Opdracht 7, hint 1.** Probeer elke regel los uit en kijk goed naar de uitvoer.
