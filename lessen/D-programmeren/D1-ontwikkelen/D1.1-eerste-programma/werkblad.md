# Werkblad D1.1: Je eerste programma

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij elke opdracht staat tussen haakjes wat je doet: traceren (nalopen wat de code doet), uitleggen (in woorden zeggen wat er gebeurt) of schrijven (zelf code maken of herstellen).

## Opdracht 1: vijf opdrachten door elkaar (tweetallen, zonder computer)

Deze vijf opdrachten horen bij één programma. Ze staan door elkaar.

| | |
| --- | --- |
| **A** | `print("Boe wie?")` |
| **B** | `print("Klop klop.")` |
| **C** | `print("Niet huilen, joh!")` |
| **D** | `print("Wie is daar?")` |
| **E** | `print("Boe.")` |

**a.** (schrijven) In welke volgorde moeten ze staan? Schrijf de letters op.

Volgorde: ....  ....  ....  ....  ....

**b.** (traceren) Wat denk je dat de computer op het scherm zet als hij jouw programma uitvoert? Schrijf het precies op, letter voor letter.

```
.....................................
.....................................
.....................................
.....................................
.....................................
```

**c.** (uitleggen, na de demonstratie) Schrijf twee dingen op die je nu weet over hoe de computer een programma uitvoert.

## Opdracht 2: samen je eerste programma uitvoeren (computer)

**a.** (schrijven) Open de editor. Typ dit programma precies over, bewaar het als `eerste.py` en voer het uit.

```python
print("Hallo, ik ben er!")
print("Dit is mijn eerste programma.")
```

Staat er dit op je scherm? Steek dan je duim op en help je buur.

```
Hallo, ik ben er!
Dit is mijn eerste programma.
```

**b.** (uitleggen) Haal het laatste aanhalingsteken van regel 2 weg en voer het programma uit.

1. Welk regelnummer staat in de foutmelding? ........
2. Wat staat er op de laatste regel van de melding?
3. Staat `Hallo, ik ben er!` nog op het scherm? ........
4. Zet het aanhalingsteken terug en voer opnieuw uit.

**c.** (uitleggen) Extra oefening. Haal nu het laatste haakje van regel 1 weg en voer uit. Welk regelnummer staat er, en wat zegt de laatste regel? Herstel de fout.

## Opdracht 3: voorspellen (havo: a en b, vwo: c)

Schrijf eerst op wat er volgens jou op het scherm komt. Typ het programma daarna over en controleer.

**a.** (traceren)

```python
print("Een")
print("Twee", "Drie")
print("Vier")
```

**b.** (traceren)

```python
# print("Goedemorgen")
print("Goedemiddag")
print("Sam", "en", "Noor")
```

**c.** (traceren en uitleggen)

```python
print("Regel 1")  # print("Regel 2")
print("# Regel 3")
print("Komma, in de tekst", "en erbuiten")
```

Leg bij c ook uit: waarom is het hekje in regel 2 geen commentaar?

## Opdracht 4: fouten opsporen (havo: a en b, vwo: a, b en c)

**a.** (uitleggen) Daan voert het programma `raadsel.py` uit.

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

1. In welke regel zit de fout?
2. Wat ontbreekt er?
3. Schrijf de regel op zoals hij moet zijn.
4. Wat stond er op het scherm vóór de foutmelding?

**b.** (schrijven) In dit programma zitten twee fouten. Typ het precies zo over (met de fouten), bewaar het als `brief.py` en voer het uit. Herstel de fout die Python meldt en voer opnieuw uit. Ga door tot het werkt.

```python
print("Beste Yara,")
print("Kom je zaterdag", "naar mijn feest?"
print("Het begint om acht uur.)
print("Groetjes, Daan")
```

1. Welke twee tekens ontbraken, en in welke regels?
2. Hoeveel fouten meldt Python per keer?

**c.** (traceren en uitleggen, vwo) Voorspel eerst: wat gebeurt er als je dit programma uitvoert? Let op de hoofdletter in regel 2.

```python
print("Een")
Print("Twee")
print("Drie")
```

1. Voer het uit. Wat staat er op het scherm vóór de foutmelding?
2. Bij de fout uit opdracht 2b kwam er geen enkele regel op het scherm. Hier wel. Bedenk een verklaring voor dat verschil.
3. Wat leert dit je over hoofdletters in Python?

## Opdracht 5: een eigen programma (havo: huiswerk, vwo: begin in de les)

Schrijf een programma dat een visitekaartje van jezelf of van een verzonnen persoon op het scherm zet. Bijvoorbeeld:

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

## Opdracht 6: extra uitzoeken

Voorspel steeds eerst en probeer het dan uit.

**a.** (traceren en uitleggen) Wat is het verschil tussen deze twee regels? Wat doen de aanhalingstekens dus?

```python
print("3 + 4")
print(3 + 4)
```

**b.** (schrijven) Je wilt dat er precies dit op het scherm komt, met de aanhalingstekens:

```
Zij zei: "Hoi!"
```

Met `print("Zij zei: "Hoi!"")` lukt het niet. Waarom niet? Python kent ook het enkele aanhalingsteken `'`. Gebruik dat om het wel voor elkaar te krijgen.

**c.** (uitleggen) Wat doet een `print()` zonder iets tussen de haakjes? Gebruik het in je visitekaartje.
