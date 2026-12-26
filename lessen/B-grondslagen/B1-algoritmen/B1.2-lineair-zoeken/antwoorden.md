# Antwoorden B1.2: Lineair zoeken: van voor naar achter

## Opdracht 1

De lijst: `[23, 8, 41, 15, 8, 62, 37, 4, 50, 19]`.

**a.** (T1) Zoek 15.

| plek | element | gelijk aan 15? |
| --- | --- | --- |
| 0 | 23 | nee |
| 1 | 8 | nee |
| 2 | 41 | nee |
| 3 | 15 | ja |

Uitvoer: **3**. Aantal vergelijkingen: **4**.

**b.** (T1) Zoek 37.

| plek | element | gelijk aan 37? |
| --- | --- | --- |
| 0 | 23 | nee |
| 1 | 8 | nee |
| 2 | 41 | nee |
| 3 | 15 | nee |
| 4 | 8 | nee |
| 5 | 62 | nee |
| 6 | 37 | ja |

Uitvoer: **6**. Aantal vergelijkingen: **7**.

**c.** (T1) Zoek 30: alle tien plekken geven "nee". Uitvoer: **-1**. Aantal vergelijkingen: **10**.

Veelgemaakte fouten: het aantal vergelijkingen gelijkstellen aan de plek (3 en 6), terwijl de plekken bij 0 beginnen. Bij c: 9 vergelijkingen (plek 9 vergeten), of geen -1 maar "niets".

## Opdracht 2

**a.** (T1)

| doel | uitvoer | aantal vergelijkingen |
| --- | --- | --- |
| 90 | 4 | 5 |
| 60 | 11 | 12 |
| 50 | -1 | 12 |
| 31 | 0 | 1 |

**b.** (T1) 31, het element op plek 0: één vergelijking.

**c.** (T1) Een doel op de laatste plek (60) en een doel dat er niet in zit (zoals 50). Allebei 12 vergelijkingen: zoveel als er elementen zijn.

**d.** (T2)

| aantal elementen | vergelijkingen in het ergste geval |
| --- | --- |
| 500 | 500 |
| 1000 | 1000 |
| 1 000 000 | 1 000 000 |

**e.** (T2) Er komen 1 000 000 vergelijkingen bij (2 000 000 in totaal).

## Opdracht 3

**a.** (T1)

```text
1
9
-1
```

Bij 8: de eerste 8 staat op plek 1. De functie stopt daar; de 8 op plek 4 bekijkt hij niet.

**b.** (T2)

```text
3
-1
```

Python vergelijkt tekst teken voor teken, en `"yara"` met een kleine y is niet gelijk aan `"Yara"`. Voor de computer zijn dat twee verschillende teksten.

**c.** (T2) Een ingevulde testtabel (de eerste en laatste plek mogen ook met andere waarden, zolang de verwachting klopt):

| soort | aanroep | verwacht | gekregen |
| --- | --- | --- | --- |
| gewoon | `lineair_zoeken(getallen, 62)` | 5 | 5 |
| rand: eerste plek | `lineair_zoeken(getallen, 23)` | 0 | 0 |
| rand: laatste plek | `lineair_zoeken(getallen, 19)` | 9 | 9 |
| rand: zit er niet in | `lineair_zoeken(getallen, 30)` | -1 | -1 |
| rand: lege lijst | `lineair_zoeken([], 5)` | -1 | -1 |

Bij de lege lijst levert `range(0)` niets: de lus begint niet en de functie geeft meteen -1, na nul vergelijkingen.

Veelgemaakte fout bij het overtypen: `return -1` een niveau te ver ingesprongen, in de lus. Dan geeft de functie al na plek 0 -1 terug: `lineair_zoeken(getallen, 62)` geeft -1.

## Opdracht 4

**a.** (T2) Eén mogelijke oplossing:

```python
def alle_plekken(lijst, doel):
    plekken = []
    for i in range(len(lijst)):
        if lijst[i] == doel:
            plekken.append(i)
    return plekken
```

Uitvoer: `[1, 4]` en `[]`. Veelgemaakte fout: `return plekken` in de lus laten staan. Dan geeft de functie alleen `[1]` (of `[]` na plek 0).

**b.** (T2) Altijd n. Er staat geen `return` in de lus, want de functie moet alle plekken langs. Er is dus geen beste of ergste geval: elk geval is even duur.

## Opdracht 5

**a.** (T2) Staat het doel op plek 0, 1, ..., 9, dan kost het 1, 2, ..., 10 vergelijkingen. Gemiddeld (1 + 2 + ... + 10) / 10 = 55 / 10 = **5,5**. Bij n elementen: (n + 1) / 2, ongeveer de helft. Het ergste geval blijft n.

**b.** (I) Stel dat het algoritme van Noor bij een bepaalde lijst een plek nooit bekijkt. Leg het doel juist daar neer: dan vindt haar algoritme het niet, en zegt het ten onrechte "zit er niet in". Of het bekijkt die plek wel, en dan heeft het alle n plekken bekeken. Omdat de rij door elkaar staat, zegt geen enkel ander element iets over die ene plek. Elk algoritme dat altijd klopt, heeft dus in het ergste geval n vergelijkingen nodig.

**c.** (I) Goede antwoorden zijn bijvoorbeeld: stoppen zodra je een getal tegenkomt dat groter is dan het doel, of in het midden beginnen en de helft overslaan. Alles wat de volgorde gebruikt, is goed. B1.3 werkt het tweede idee uit.

## Opdracht 6

**a.** (T2)

```python
def zoek_leerling(leerlingen, naam):
    for i in range(len(leerlingen)):
        if leerlingen[i]["naam"] == naam:
            return i
    return -1
```

`zoek_leerling(leerlingen, "Daan")` geeft 2 en `zoek_leerling(leerlingen, "Yara")` geeft -1.

**b.** (T2)

```python
plek = zoek_leerling(leerlingen, "Noor")
print(leerlingen[plek]["cijfer"])
```

Uitvoer: `5.0`. Let op: met een naam die er niet in zit, geeft `leerlingen[-1]` geen fout maar de laatste leerling. Wie dat ziet, verdient een compliment. Controleer dus eerst of de plek niet -1 is.

## Exit-ticket

1. (T1) Doel 1 en 2. 5, na zes vergelijkingen (plek 0 tot en met 5). Veelgemaakte antwoorden: 5 na vijf vergelijkingen (de plek geteld in plaats van de vergelijkingen) en 6 als uitvoer (het aantal vergelijkingen met de plek verward).
2. (T1) Doel 2 en 3. 1000. Dat gebeurt als het doel op de laatste plek staat of er niet in zit. Veelgemaakte antwoorden: 500 (het gemiddelde geval) en 1 (het beste geval).
3. Eigen antwoord, zonder label. Gebruik de antwoorden voor de start van B1.3.
