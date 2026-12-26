# Werkblad D2.4: De code van iemand anders aanpassen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je voegt iets nieuws toe aan een programma van een ander, zonder iets stuk te maken.

## Ontdekken: waar zet je de nieuwe regels?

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

**a.** Op welke plek zet jij de twee regels? Omcirkel: A / B / C

**b.** Je docent probeert de drie plekken. Zet bij elke test een ✓ als hij klopt en een ✗ als hij niet klopt.

| test | verwacht | plek A | plek B | plek C |
| --- | --- | --- | --- | --- |
| `prijs(30, False)` | 6 | | | |
| `prijs(8, False)` | 4 | | | |
| `prijs(8, True)` | 3 | | | |
| `prijs(3, False)` | 0 | | | |
| `prijs(3, True)` | 0 | | | |

**c.** Waarom werkt plek C wel? Schrijf op wat de regels vóór plek C met `bedrag` doen.

............................................................................................

## Het programma van Sam

> **Zo pas je andermans code aan.** Stap 3 tot en met 6 ken je uit het practicum. Je tests zijn je **vangnet**: ze vangen op wat je per ongeluk stukmaakt.
>
> 1. **Verkennen.** Voer het programma uit. Maak van elke functie de functiekaart: erin, eruit, welke functies hij aanroept.
> 2. **De plek zoeken.** Welke functie gaat over de wens? Spoor alleen die functie, en kijk wat de regels vóór en na jouw plek doen.
> 3. **Kopie.** Bewaar het bestand dat werkt onder een nieuwe naam.
> 4. **Eis en test.** Voer de tests uit die er al zijn. Schrijf nieuwe tests uit de wens erbij: verwacht haal je uit de wens, niet uit de code.
> 5. **Bouwen.** Verander één ding, en niets anders.
> 6. **Alle tests.** Voer alle tests opnieuw uit, ook de oude.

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

## Verkennen: vul de functiekaarten in

**a.** Vul de functiekaarten in. De kaart van `bon` is al ingevuld.

| functie | erin | eruit | roept aan |
| --- | --- | --- | --- |
| `bon(groep)` | een lijst met personen | niets: hij print de bon | `prijs`, `totaal` |
| `totaal(groep)` | | | |
| `prijs(leeftijd, heeft_pas)` | | | |

**b.** Op welke regel begint het programma? ........

## Opdracht 1: laat senioren 5 euro betalen

De wens: wie 65 jaar of ouder is, betaalt 5 euro. Een pas geeft ook dan 1 euro korting.

**a.** In welke functie komt de verandering? ........................

**b.** Vul de tests aan. Verwacht haal je uit de wens. Rij 1 is al ingevuld.

| | soort | aanroep | verwacht |
| --- | --- | --- | --- |
| 1 | gewoon | `prijs(70, False)` | 5 |
| 2 | rand | | |
| 3 | rand | | |
| 4 | met pas | | |

**c.** De nieuwe regels zijn `if leeftijd >= 65:` en daaronder `bedrag = 5`. Na welke regel van het programma zet je ze? ........

**d.** Leg uit waarom daar. Kijk naar wat de regels erna met `bedrag` doen.

............................................................................................

## Opdracht 2: bouw de seniorenprijs

Open `zwembad.py` op de computer.

**a.** Kopie: sla het bestand op als `zwembad_senior.py` en werk verder in de kopie.

**b.** Voer het programma uit voordat je iets verandert. Wat staat er bovenaan de uitvoer? ........................

**c.** Typ je vier tests van opdracht 1b als `assert` onder de tests van Sam (na regel 42). Voer uit. Bij welke test stopt het programma? De seniorenprijs is nog niet gebouwd. Welke van je vier tests kloppen daarom nog niet? Waarom is dat nu juist goed?

............................................................................................

**d.** Zet de twee nieuwe regels op de plek van opdracht 1c. Voer alle tests uit. Staat er weer `Alle tests geslaagd`? ........

**e.** Stel dat je de twee regels onderaan had gezet, na regel 10. Welke van je vier tests had dat gevangen? Had een test van Sam het ook gevangen?

............................................................................................

**Geen computer?** Schrijf de functie `prijs` over, met de twee nieuwe regels op jouw plek. Spoor `prijs(70, True)` en `prijs(64, False)`: schrijf bij elke regel wat er in `bedrag` zit. Klopt het met verwacht?

## Opdracht 3: zet senior op de bon

Heb je opdracht 4 al af, dan komt er ook een regel `Aantal kinderen` op de bon.

Op de bon staat bij iedereen `kind` of `volwassene`. Het zwembad wil `senior` zien bij 65 jaar en ouder. De prijs is al goed (opdracht 2).

`bon` geeft niets terug, dus testen met `assert` kan niet. Je test hem door vooraf op te schrijven wat er op het scherm moet komen.

**a.** Schrijf de bon op voor deze groep:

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

**b.** In welke functie komt de verandering, en tussen welke twee regels? Gebruik de regelnummers van het werkblad.

............................................................................................

**c.** Bouw het in je kopie. Zet `bon(uitje)` onderaan het hoofdprogramma.

**d.** Voer uit. Vergelijk de bon regel voor regel met wat je bij 3a opschreef.

**e.** Staat er nog steeds `Alle tests geslaagd`? ........

**f.** Welk getal staat er door deze opdracht nu ook op twee plekken? ........

............................................................................................

## Opdracht 4: tel de kinderen in een nieuwe functie (vwo)

Het zwembad wil onder de bon het aantal kinderen zien, zoals `Aantal kinderen: 2`. Daarvoor maak je een nieuwe functie `tel_kinderen(groep)`.

**a.** Vul de functiekaart in.

| functie | erin | eruit | roept aan |
| --- | --- | --- | --- |
| `tel_kinderen(groep)` | | | |

**b.** Schrijf vier tests als `assert`: een gewoon geval (`familie`), een paar randgevallen en een lege groep. Tip: een groep van één persoon schrijf je als `[{"naam": "Sem", "leeftijd": 11, "pas": False}]`.

............................................................................................

............................................................................................

**c.** Schrijf de functie in je kopie, tussen `totaal` en `bon`. Voer de tests uit.

**d.** Roep de functie aan in `bon`. Na welke regel? Welke regel typ je daar?

............................................................................................

**e.** Voer alles uit. Welke tests heb je uitgevoerd? ........................

## Opdracht 5: verlaag de kinderprijs (vwo)

Het zwembad verandert de prijs: kinderen onder de 12 betalen nog maar 3 euro. Je werkt in `zwembad.py`, zoals het op het werkblad staat.

**a.** Welke regel verander je? ........

**b.** Welke tests van Sam kloppen na deze wens niet meer? Schrijf ze op zoals ze worden.

............................................................................................

**c.** In de les leerde je dat je een oude test niet aanpast. Waarom mag je deze tests wel veranderen?

............................................................................................

**d.** Daan verandert alleen de regel van 5a en voert uit. Hoeveel foutmeldingen ziet hij? En wat weet hij dan over de andere tests?

............................................................................................

## Opdracht 6: geef maandagkorting (extra)

Op maandag betaalt iedereen 1 euro minder. Wie gratis is, blijft gratis. De functie `prijs` krijgt daarvoor een derde parameter: `prijs(leeftijd, heeft_pas, maandag)`.

**a.** Na welke regel van `prijs` komen de nieuwe regels? Na regel ........ Schrijf de regels op:

............................................................................................

**b.** Door de nieuwe parameter moet er op meer plekken iets veranderen. Noem alle regels van het programma waar `prijs` wordt aangeroepen. Wat moet daar veranderen?

............................................................................................

**c.** Bouw het in een kopie, met twee nieuwe tests. Hoeveel regels heb je in totaal veranderd? ........

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welke functie bepaalt wat één persoon betaalt?
- **Opdracht 1, hint 2.** Kijk bij 1c naar de regels na jouw plek. Mag de pas er nog 1 euro afhalen?
- **Opdracht 1, hint 3.** De rand is 65. Vul rij 2 in met `prijs(64, False)`.
- **Opdracht 2, hint 1.** Stopt het programma? Lees in de melding bij welke regel.
- **Opdracht 2, hint 2.** Spring de nieuwe `if` even ver in als `if heeft_pas:`.
- **Opdracht 3, hint 1.** Welke regels van `bon` kiezen het woord `kind` of `volwassene`?
- **Opdracht 3, hint 2.** Er komt een derde woord bij. Met welk woord zet je een extra vraag tussen `if` en `else`?
- **Opdracht 4, hint 1.** Kijk naar `totaal`. Ook daar loop je alle personen langs.
- **Opdracht 4, hint 2.** Begin vóór de lus met `aantal = 0`.
- **Opdracht 5, hint 1.** Reken elke test van Sam opnieuw uit met de nieuwe prijs.
- **Opdracht 5, hint 2.** Bij d: wat doet Python na de eerste test die niet klopt?
- **Opdracht 6, hint 1.** Stel dat de maandagkorting als laatste komt. Wat betaalt een peuter dan?
- **Opdracht 6, hint 2.** Zoek in het hele programma naar `prijs(`.
