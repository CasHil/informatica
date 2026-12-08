# Werkblad D2.4: Andermans code aanpassen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Je verandert een programma dat iemand anders heeft geschreven. Dat doe je in zes stappen. De laatste vier ken je uit het practicum (D1.24).

1. **Verkennen.** Voer het programma uit. Maak van elke functie de functiekaart: erin, eruit, welke functies hij aanroept. Je hoeft niet elke regel te sporen.
2. **De plek zoeken.** Welke functie gaat over de wens? Volg de aanroep. Spoor alleen die functie, en kijk wat de regels vóór en na jouw plek doen.
3. **Kopie.** Bewaar het bestand dat werkt onder een nieuwe naam.
4. **Eis en test.** Voer de tests uit die er al zijn. Schrijf de nieuwe tests uit de wens erbij: verwacht haal je uit de wens, niet uit de code.
5. **Bouwen.** Verander één ding. Niets anders, ook niet wat je zelf anders zou doen.
6. **Alle tests.** Voer alle tests opnieuw uit, ook de oude.

## Ontdekken: waar zet je het?

Sam heeft de kassa van zwembad De Plons geprogrammeerd. Een kaartje kost 6 euro. Kinderen onder de 12 betalen 4 euro. Met een pas gaat er 1 euro af.

```python
def prijs(leeftijd, heeft_pas):
    bedrag = 6
    # plek A
    if leeftijd < 12:
        bedrag = 4
    # plek B
    if heeft_pas:
        bedrag = bedrag - 1
    # plek C
    return bedrag
```

De wens van het zwembad: kinderen onder de 4 zijn gratis. De nieuwe regels zijn:

```python
    if leeftijd < 4:
        bedrag = 0
```

**a.** (traceren) Op welke plek zet jij de twee regels? Omcirkel: A / B / C

**b.** (traceren) Vul tijdens de demo in: klopt de test op deze plek? Zet een ✓ of een ✗.

| test | verwacht | plek A | plek B | plek C |
| --- | --- | --- | --- | --- |
| `prijs(30, False)` | 6 | | | |
| `prijs(8, False)` | 4 | | | |
| `prijs(8, True)` | 3 | | | |
| `prijs(3, False)` | 0 | | | |
| `prijs(3, True)` | 0 | | | |

**c.** (uitleggen) Waarom werkt plek C wel? Schrijf op wat de regels vóór plek C met `bedrag` doen.

............................................................................................

## Het programma van Sam

Sam heeft de wens gebouwd (op plek C) en er een bon omheen gemaakt. Dit is het hele programma, `zwembad.py`.

```text
 1  # Kassa van zwembad De Plons. Gemaakt door Sam.
 2
 3  def prijs(leeftijd, heeft_pas):
 4      bedrag = 6
 5      if leeftijd < 12:
 6          bedrag = 4
 7      if heeft_pas:
 8          bedrag = bedrag - 1
 9      if leeftijd < 4:
10          bedrag = 0
11      return bedrag
12
13  def totaal(groep):
14      som = 0
15      for persoon in groep:
16          som = som + prijs(persoon["leeftijd"], persoon["pas"])
17      return som
18
19  def bon(groep):
20      print("Zwembad De Plons")
21      for persoon in groep:
22          if persoon["leeftijd"] < 12:
23              soort = "kind"
24          else:
25              soort = "volwassene"
26          print(persoon["naam"], soort, prijs(persoon["leeftijd"], persoon["pas"]))
27      print("Totaal:", totaal(groep))
28
29  familie = [
30      {"naam": "Noor", "leeftijd": 41, "pas": True},
31      {"naam": "Daan", "leeftijd": 9, "pas": False},
32      {"naam": "Yara", "leeftijd": 2, "pas": False},
33  ]
34
35  # De tests van Sam
36  assert prijs(30, False) == 6
37  assert prijs(8, False) == 4
38  assert prijs(12, False) == 6
39  assert prijs(8, True) == 3
40  assert prijs(3, True) == 0
41  assert totaal([]) == 0
42  assert totaal(familie) == 9
43  print("Alle tests geslaagd")
44
45  # Hoofdprogramma
46  bon(familie)
```

## Verkennen: de functiekaarten

Voer het programma uit, of kijk op het bord. Vul de kaarten in (uitleggen). De kaart van `bon` doen we samen.

| functie | erin | eruit | roept aan |
| --- | --- | --- | --- |
| `bon(groep)` | | | |
| `totaal(groep)` | | | |
| `prijs(leeftijd, heeft_pas)` | | | |

Op welke regel begint het programma? (traceren) ........

## Opdracht 1: samen, senioren betalen 5 euro

De wens: wie 65 jaar of ouder is, betaalt 5 euro. Een pas geeft ook dan 1 euro korting.

**a.** (uitleggen) In welke functie komt de verandering? ........................

**b.** (schrijven) Schrijf de tests. Verwacht haal je uit de wens. De eerste doen we samen.

| | soort | aanroep | verwacht |
| --- | --- | --- | --- |
| 1 | gewoon | `prijs(70, False)` | |
| 2 | rand | | |
| 3 | rand | | |
| 4 | met pas | | |

**c.** (uitleggen) De nieuwe regels zijn `if leeftijd >= 65:` en daaronder `bedrag = 5`. Na welke regel van het programma zet je ze? ........

Waarom daar? Kijk naar wat de regels erna met `bedrag` doen.

............................................................................................

## Opdracht 2: bouw de wens van opdracht 1 (havo en vwo)

Op de computer. Open `zwembad.py`.

**a.** (schrijven) Kopie: sla het bestand op als `zwembad_senior.py` en werk verder in de kopie.

**b.** (traceren) Voer het programma uit voordat je iets verandert. Wat staat er bovenaan de uitvoer? ........................

**c.** (schrijven) Typ je vier tests van opdracht 1b als `assert` onder de tests van Sam (na regel 42). Voer uit. Welke tests kloppen nog niet, en is dat erg?

............................................................................................

**d.** (schrijven) Zet de twee nieuwe regels op de plek van opdracht 1c. Voer alle tests uit. Staat er weer `Alle tests geslaagd`? ........

**e.** (uitleggen) Stel dat je de twee regels onderaan had gezet, na regel 10. Welke van je vier tests had dat gevangen? En welke test van Sam?

............................................................................................

**Papieren route** (zonder computer). Schrijf de functie `prijs` over, met de twee nieuwe regels op jouw plek. Spoor `prijs(70, True)` en `prijs(64, False)`: schrijf bij elke regel wat er in `bedrag` zit. Klopt het met verwacht?

## Opdracht 3: senior op de bon (havo; vwo huiswerk)

Op de bon staat bij iedereen `kind` of `volwassene`. Het zwembad wil `senior` zien bij 65 jaar en ouder. De prijs is al goed (opdracht 2).

**a.** (traceren) Een bon kun je niet testen met `assert`: `bon` geeft niets terug. Je test hem door vooraf op te schrijven wat er op het scherm moet komen. Schrijf de bon op voor deze groep:

```python
uitje = [
    {"naam": "Lies", "leeftijd": 67, "pas": True},
    {"naam": "Daan", "leeftijd": 9, "pas": False},
]
```

```text
Zwembad De Plons
.........................................
.........................................
.........................................
```

**b.** (uitleggen) In welke functie komt de verandering, en tussen welke twee regels? Gebruik de regelnummers van het werkblad.

............................................................................................

**c.** (schrijven) Bouw het in je kopie. Zet `bon(uitje)` onderaan het hoofdprogramma.

**d.** (traceren) Voer uit. Vergelijk de bon regel voor regel met wat je bij 3a opschreef.

**e.** (uitleggen) Staat er nog steeds `Alle tests geslaagd`? Welk getal staat er na deze opdracht op twee plekken in het programma?

............................................................................................

## Opdracht 4: een nieuwe functie (vwo; havo extra)

Het zwembad wil onder de bon het aantal kinderen zien, zoals `Aantal kinderen: 2`. Daarvoor maak je een nieuwe functie `tel_kinderen(groep)`.

**a.** (uitleggen) Maak de functiekaart.

| functie | erin | eruit | roept aan |
| --- | --- | --- | --- |
| `tel_kinderen(groep)` | | | |

**b.** (schrijven) Schrijf vier tests als `assert`: een gewoon geval (`familie`), een paar randgevallen en een lege groep. Tip: een groep van één persoon schrijf je als `[{"naam": "Sem", "leeftijd": 11, "pas": False}]`.

............................................................................................

............................................................................................

**c.** (schrijven) Schrijf de functie in je kopie, tussen `totaal` en `bon`. Voer de tests uit.

**d.** (schrijven) Roep de functie aan in `bon`. Na welke regel? Welke regel typ je daar?

............................................................................................

**e.** (uitleggen) Voer alles uit. Welke tests heb je uitgevoerd?

## Opdracht 5: de kindergrens gaat omhoog (vwo huiswerk; havo extra)

Het zwembad verandert de regel: kinderen tot 13 jaar betalen 4 euro. Je werkt in `zwembad.py`, zoals het op het werkblad staat.

**a.** (traceren) Op welke regels staat de grens van 12? Noem ze allemaal.

............................................................................................

**b.** (uitleggen) Een van de tests van Sam klopt na deze wens niet meer. Welke? Mag je die test nu wel veranderen? Waarom wel, terwijl je in de les leerde dat je een oude test niet aanpast?

............................................................................................

**c.** (uitleggen) Daan bouwt de wens, maar vergeet één van de regels van 5a. Alle tests slagen. Welke regel vergat hij, en wat staat er dan op de bon bij een kind van 12?

............................................................................................

## Opdracht 6: extra, de maandagkorting

Op maandag betaalt iedereen 1 euro minder. Wie gratis is, blijft gratis. De functie `prijs` krijgt daarvoor een derde parameter: `prijs(leeftijd, heeft_pas, maandag)`.

**a.** (schrijven) Na welke regel van `prijs` komen de nieuwe regels? Schrijf ze op.

**b.** (traceren) Door de nieuwe parameter moet er op meer plekken iets veranderen. Noem alle regels van het programma waar `prijs` wordt aangeroepen. Wat moet daar veranderen?

**c.** (schrijven) Bouw het in een kopie, met twee nieuwe tests. Hoeveel regels heb je in totaal veranderd?

## Exit-ticket

Op het briefje dat je bij de deur inlevert.
