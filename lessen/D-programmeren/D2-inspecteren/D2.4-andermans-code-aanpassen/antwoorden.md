# Antwoorden D2.4: De code van iemand anders aanpassen

Alle programma's zijn uitgevoerd met Python 3.13 op 2026-12-06. De uitvoer is in elke versie van Python 3 gelijk; alleen de foutmelding bij opdracht 2e heeft in Python 3.10 en ouder geen regel met dakjes.

## Ontdekken

**a.** Eigen antwoord. Veel leerlingen kiezen A ("eerst kijken of het gratis is"). Goed is C.

**b.** (T1)

| test | verwacht | plek A | plek B | plek C |
| --- | --- | --- | --- | --- |
| `prijs(30, False)` | 6 | ✓ | ✓ | ✓ |
| `prijs(8, False)` | 4 | ✓ | ✓ | ✓ |
| `prijs(8, True)` | 3 | ✓ | ✓ | ✓ |
| `prijs(3, False)` | 0 | ✗ (gekregen 4) | ✓ | ✓ |
| `prijs(3, True)` | 0 | ✗ (gekregen 3) | ✗ (gekregen -1) | ✓ |

**c.** (I) Op plek A zet de regel `bedrag` op 0, maar de regel erna (`leeftijd < 12`) maakt er weer 4 van. Op plek B is `bedrag` 0, en daarna haalt de pas er nog 1 euro af: -1. Op plek C hebben alle regels ervoor `bedrag` al veranderd; de regel voor gratis komt als laatste en niets verandert `bedrag` daarna nog. Gratis moet alles overschrijven, dus hij moet als laatste.

Veelgemaakte fout: "C, want nieuwe regels horen onderaan." Dat klopt hier toevallig. In opdracht 1 is onderaan fout.

## Verkennen

**a.** (T1)

| functie | erin | eruit | roept aan |
| --- | --- | --- | --- |
| `bon(groep)` | een lijst met personen (dictionaries) | niets: hij print de bon | `prijs`, `totaal` |
| `totaal(groep)` | een lijst met personen | een getal: wat de hele groep betaalt | `prijs` (voor elke persoon één keer) |
| `prijs(leeftijd, heeft_pas)` | een getal en `True` of `False` | een getal: wat één persoon betaalt | niemand |

**b.** (T1) Het programma begint op regel 29: de lijst `familie` wordt gemaakt. Daarna draaien de tests van Sam (regel 36 tot en met 43), en daarom staat `Alle tests geslaagd` bovenaan de uitvoer. Regel 46 is het hoofdprogramma: die roept `bon` aan. De regels met `def` worden alleen opgeslagen (D2.1).

Uitvoer van `zwembad.py`:

```text
Alle tests geslaagd
Zwembad De Plons
Noor volwassene 5
Daan kind 4
Yara kind 0
Totaal: 9
```

Veelgemaakte fout: bij `bon` "eruit: de bon" of "het totaal" invullen. Wat op het scherm komt, is geen uitkomst: `bon` heeft geen `return` (controle 1).

## De slides: de groepskorting (slide 9 en 11)

De wens: een groep van 5 of meer personen krijgt 3 euro korting op het totaal. De plek is in `totaal`, na de lus en vóór de `return` (niet in de lus: dan gaat er per persoon 3 euro af).

```python
def totaal(groep):
    som = 0
    for persoon in groep:
        som = som + prijs(persoon["leeftijd"], persoon["pas"])
    if len(groep) >= 5:
        som = som - 3
    return som

vier = [
    {"naam": "Sam", "leeftijd": 30, "pas": False},
    {"naam": "Noor", "leeftijd": 30, "pas": False},
    {"naam": "Daan", "leeftijd": 30, "pas": False},
    {"naam": "Yara", "leeftijd": 30, "pas": False},
]
vijf = vier + [{"naam": "Lies", "leeftijd": 30, "pas": False}]

assert totaal([]) == 0
assert totaal(familie) == 9
assert totaal(vier) == 24
assert totaal(vijf) == 27
```

Vóór de verandering geeft `totaal(vijf)` 30; na de verandering kloppen alle vier de tests.

## Opdracht 1

**a.** (T1) In `prijs`: die functie maakt het bedrag van één persoon.

**b.** (T1)

| | soort | aanroep | verwacht |
| --- | --- | --- | --- |
| 1 | gewoon | `prijs(70, False)` | 5 |
| 2 | rand | `prijs(64, False)` | 6 |
| 3 | rand | `prijs(65, False)` | 5 |
| 4 | met pas | `prijs(70, True)` | 4 |

**c.** (T2) Na regel 6 (ook goed: na regel 4).

**d.** (T2) De regels erna moeten nog iets met het seniorenbedrag doen: de pas haalt er 1 euro af (regel 7 en 8). Daarom moeten de seniorenregels vóór de pas staan. Gratis (regel 9 en 10) kan een senior niet raken.

Zo werken de vier plekken (de tests van Sam slagen op elke plek):

| regels na regel … | `prijs(70, False)` | `prijs(64, False)` | `prijs(65, False)` | `prijs(70, True)` |
| --- | --- | --- | --- | --- |
| 4 | 5 | 6 | 5 | 4 |
| 6 | 5 | 6 | 5 | 4 |
| 8 | 5 | 6 | 5 | **5** |
| 10 | 5 | 6 | 5 | **5** |

Veelgemaakte fouten:

- "Na regel 10", net als bij gratis. Dan zet de seniorenregel `bedrag` op 5 nadat de pas er al 1 euro af had gehaald: de korting is weg.
- Bij test 4 verwacht 5 invullen: de tweede zin van de wens ("een pas geeft ook dan 1 euro korting") is niet gebruikt.
- Twee randgevallen aan dezelfde kant (65 en 66).
- `leeftijd > 65` in plaats van `leeftijd >= 65`: test 3 vangt dat.

## Opdracht 2

**b.** (T1) `Alle tests geslaagd`. Het programma werkte dus voordat je begon.

**c.** (T1) Met de tests erbij en nog zonder de nieuwe regels stopt het programma bij de eerste test die niet klopt: `assert prijs(70, False) == 5` (er komt 6 uit). Ook test 3 (er komt 6 uit) en test 4 (er komt 5 uit) kloppen nog niet; test 2 klopt al. Dat is niet erg: de wens is nog niet gebouwd. Het laat zien dat je test een fout kan vinden.

**d.** (T1) De functie na de verandering:

```python
def prijs(leeftijd, heeft_pas):
    bedrag = 6
    if leeftijd < 12:
        bedrag = 4
    if leeftijd >= 65:
        bedrag = 5
    if heeft_pas:
        bedrag = bedrag - 1
    if leeftijd < 4:
        bedrag = 0
    return bedrag
```

De tests onder die van Sam:

```python
assert prijs(70, False) == 5
assert prijs(64, False) == 6
assert prijs(65, False) == 5
assert prijs(70, True) == 4
```

De uitvoer begint weer met `Alle tests geslaagd`, en de bon van de familie is hetzelfde als eerst (niemand in de familie is 65 of ouder).

**e.** (T2) Alleen test 4, `prijs(70, True) == 4`: daar komt dan 5 uit. Geen enkele test van Sam vangt het, want Sam had geen tests met iemand van 65 of ouder. De melding (regels onderaan, tests na regel 44):

```text
Traceback (most recent call last):
  File "zwembad_senior.py", line 48, in <module>
    assert prijs(70, True) == 4
           ^^^^^^^^^^^^^^^^^^^^
AssertionError
```

Op het scherm staat bij `File` het volledige pad. In Python 3.10 en ouder ontbreekt de regel met dakjes.

Wat dit laat zien: het vangnet vangt alleen wat je test. Zonder test 4 had de fout erin gezeten terwijl alle tests slaagden.

**Papieren route.** (T1) Met de regels na regel 6: `prijs(70, True)`: `bedrag` 6, niet onder de 12, wel 65 of ouder: 5, pas: 4, niet onder de 4. Uitkomst 4. `prijs(64, False)`: 6, niet onder de 12, niet 65 of ouder, geen pas, niet onder de 4. Uitkomst 6.

## Opdracht 3

**a.** (T2)

```text
Zwembad De Plons
Lies senior 4
Daan kind 4
Totaal: 8
```

Lies betaalt 4: 5 als senior, min 1 voor de pas (opdracht 2 is al gebouwd).

**b.** (T2) In `bon`, tussen regel 23 en 24: een `elif` na de regel voor kinderen.

```python
        if persoon["leeftijd"] < 12:
            soort = "kind"
        elif persoon["leeftijd"] >= 65:
            soort = "senior"
        else:
            soort = "volwassene"
```

Ook goed: na regel 25 (nog in de lus, vóór de print op regel 26) een losse `if persoon["leeftijd"] >= 65:` met `soort = "senior"`. Fout: na regel 26, want dan is de regel al geprint. Fout is ook een verandering in `prijs`: die gaat over het bedrag, niet over de tekst op de bon.

**c en d.** (T1) De bon van 3a, met bovenaan `Alle tests geslaagd` en daaronder ook de bon van de familie.

**e.** (T2) Ja, de tests van `prijs` en `totaal` slagen nog; aan die functies is niets veranderd.

**f.** (T2) 65. Het getal 65 staat nu op twee plekken: in `prijs` en in `bon`. (Het getal 12 stond er al twee keer in: regel 5 en regel 22.) Daar gaat D2.5 over.

## Opdracht 4

**a.** (T1)

| functie | erin | eruit | roept aan |
| --- | --- | --- | --- |
| `tel_kinderen(groep)` | een lijst met personen | een getal: hoeveel personen jonger dan 12 zijn | niemand |

**b.** (T2)

```python
assert tel_kinderen(familie) == 2
assert tel_kinderen([{"naam": "Sem", "leeftijd": 11, "pas": False}]) == 1
assert tel_kinderen([{"naam": "Sem", "leeftijd": 12, "pas": False}]) == 0
assert tel_kinderen([]) == 0
```

Het paar randgevallen ligt bij de grens van `prijs` en `bon`: 11 is een kind, 12 niet. De grens haal je uit wat het programma al "kind" noemt.

**c.** (T2)

```python
def tel_kinderen(groep):
    aantal = 0
    for persoon in groep:
        if persoon["leeftijd"] < 12:
            aantal = aantal + 1
    return aantal
```

**d.** (T2) Na regel 26 (na de lus, vóór `print("Totaal:", ...)` op regel 27), ingesprongen zoals de regels van `bon` zelf:

```python
    print("Aantal kinderen:", tel_kinderen(groep))
```

Na regel 27 mag ook. In de lus (ingesprongen tot onder `for`) is fout: dan komt de regel bij elke persoon op de bon.

De bon van de familie wordt:

```text
Zwembad De Plons
Noor volwassene 5
Daan kind 4
Yara kind 0
Aantal kinderen: 2
Totaal: 9
```

**e.** (T1) Alle tests: die van Sam, die van opdracht 2 en de vier nieuwe. En de bon vergelijken met wat je verwacht.

Veelgemaakte fout: `tel_kinderen` laten printen in plaats van `return`. Dan kun je hem niet testen met `assert` en staat er `Aantal kinderen: None` op de bon (D1.11).

## Opdracht 5

**a.** (T2) Regel 5 (`if leeftijd < 12:` in `prijs`) en regel 22 (`if persoon["leeftijd"] < 12:` in `bon`). Wie opdracht 4 heeft gedaan: ook de regel in `tel_kinderen`. En als je het programma met de hand doorzoekt: de test op regel 38.

**b.** (T2) `assert prijs(12, False) == 6`. Na de wens is iemand van 12 een kind en betaalt 4. De test moet worden `assert prijs(12, False) == 4`.

**c.** (I) Dat mag nu, omdat de wens de eis verandert: de test volgt de eis. In de les ging het om een test die niet meer klopte terwijl de eis hetzelfde bleef; dan heeft de test gelijk en zit de fout in je verandering. Een goed paar voor de nieuwe grens is 12 en 13: `assert prijs(13, False) == 6` erbij.

**d.** (I) Regel 22. Een kind van 12 betaalt dan 4 euro (regel 5 is wel veranderd), maar staat op de bon als `volwassene`. Geen test merkt het: `bon` heeft geen asserts. Als hij regel 5 vergeet, vangt de veranderde test van 5b het wel. Les voor D2.5: wat op twee plekken staat, vergeet je op één plek.

## Opdracht 6

**a.** (T2) Na regel 8 (na de pas, vóór gratis), of na regel 6:

```python
    if maandag:
        bedrag = bedrag - 1
```

Na regel 10 is fout: dan betaalt een peuter op maandag -1 euro.

**b.** (T2) `prijs` wordt aangeroepen op regel 16 (in `totaal`), regel 26 (in `bon`) en in de vijf tests op regel 36 tot en met 40. Overal moet een derde argument bij. Maar `totaal` en `bon` weten zelf niet of het maandag is. Die krijgen dus ook een parameter `maandag` (regel 13 en 19), en dan veranderen hun aanroepen mee: regel 27 (`totaal` in `bon`), de twee tests van `totaal` (regel 41 en 42) en het hoofdprogramma (regel 46).

**c.** (T2) Twee nieuwe regels in `prijs` en ongeveer veertien veranderde regels: 3, 13, 16, 19, 26, 27, 36 tot en met 42 en 46. Tests, bijvoorbeeld:

```python
assert prijs(30, False, True) == 5
assert prijs(3, False, True) == 0
```

Wat dit laat zien: een verandering aan de "buitenkant" van een functie (wat erin gaat) werkt door in alles wat hem aanroept. Een verandering binnen een functie, zoals in opdracht 2, blijft in die functie. Een vakje `maandag` in het hoofdprogramma waar `prijs` naar kijkt, scheelt typwerk, maar dat is wat D1.12 afraadt: een functie krijgt zijn gegevens via parameters.

## Exit-ticket

```python
def bezorgkosten(afstand, spoed):
    kosten = 3
    if afstand > 10:
        kosten = 5
    if spoed:
        kosten = kosten + 2
    return kosten
```

De wens: binnen 1 kilometer is bezorgen gratis. Spoed kost ook dan 2 euro.

1. (T1) Erin: een afstand (een getal, in kilometers) en of het spoed is (`True` of `False`). Eruit: de kosten, een getal. (doel 1) Veelgemaakte fouten: spoed vergeten bij "erin", of bij "eruit" schrijven dat de functie de kosten print.
2. (T2) Na regel 4 (of na regel 2): vóór de regels over spoed, want spoed moet er daarna nog 2 euro bij kunnen doen. (doel 2) Onderaan, na regel 6, maakt ook spoed gratis. Veelgemaakte fout: "na regel 6", omdat onderaan bij de zwembadles goed was.
3. (T2) Bijvoorbeeld `assert bezorgkosten(0.5, True) == 2` of `assert bezorgkosten(0.5, False) == 0`. Daarna voer je alle tests uit, ook de oude. (doel 3) Veelgemaakte fouten: het verwachte getal uit de code halen in plaats van uit de wens, en alleen de nieuwe test uitvoeren.

De nieuwe regels: `if afstand < 1:` met daaronder `kosten = 0`. Wie "binnen 1 kilometer" leest als "1 kilometer of minder" en `<=` schrijft, is ook goed; dat is een vraag voor wie de wens stelde.

Nagerekend:

| nieuwe regels na regel … | `(5, False)` | `(12, True)` | `(0.5, False)` | `(0.5, True)` |
| --- | --- | --- | --- | --- |
| 2 | 3 | 7 | 0 | 2 |
| 4 | 3 | 7 | 0 | 2 |
| 6 | 3 | 7 | 0 | **0** |
