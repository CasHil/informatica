# Werkblad B1.1: Wat is een algoritme?

Naam: ............................................  Klas: ..............

Een **algoritme** is een stappenplan met drie eisen:

1. Elke stap is precies: je kunt hem maar op één manier uitvoeren.
2. Het werkt voor elke invoer: het geeft altijd de goede uitvoer.
3. Het stopt altijd.

De **invoer** is waar het algoritme mee begint. De **uitvoer** is wat eruit komt. Bij een algoritme spreek je af welke invoer mag. "Elke invoer" betekent: elke invoer die mag.

Een algoritme kun je op meer manieren opschrijven: als stappenplan, als **pseudocode** (vaste woorden zoals `ZOLANG` en `ALS`, zonder de regels van een programmeertaal), als **flowchart** (een tekening met vaste vormen) en als programma. Het blijft hetzelfde algoritme.

Het wisselgeld-algoritme uit de les. De invoer is een bedrag in centen (een veelvoud van 5). De munten in de la: 200, 100, 50, 20, 10 en 5 cent.

1. Neem de grootste munt.
2. Zolang er nog iets terug moet:
3. &nbsp;&nbsp;&nbsp;&nbsp;Past de munt? Geef hem en trek hem af.
4. &nbsp;&nbsp;&nbsp;&nbsp;Past hij niet? Neem de volgende munt.

Een munt past als hij niet groter is dan wat er nog terug moet.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: samen sporen

Voer het wisselgeld-algoritme uit voor **190 cent**. Schrijf een regel op elke keer dat je een munt bekijkt. Regel 1 en 2 doen we samen.

| | nog terug | munt in de hand | past hij? | gegeven |
| --- | --- | --- | --- | --- |
| 1 | 190 | 200 | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |
| 7 | | | | |
| 8 | | | | |

Uitvoer: ............................................

## Opdracht 2: algoritme of niet? (havo en vwo)

Is het stappenplan een algoritme? Zo niet: welke eis mist, en bij welke invoer gaat het mis?

**a.** Het grootste getal in een lijst vinden: kijk naar het eerste getal. Dat is het grootste.

**b.** Tot 10 tellen: begin bij 1. Tel er steeds 2 bij op. Stop als je bij 10 bent.

**c.** Je kamer opruimen: ruim alles op wat rondslingert.

**d.** Bepalen of een heel getal even is: deel het door 2. Is de rest 0, zeg dan "even". Anders zeg je "oneven".

| | algoritme? | welke eis mist? | invoer waarbij het misgaat |
| --- | --- | --- | --- |
| a | | | |
| b | | | |
| c | | | |
| d | | | |

## Opdracht 3: een ander algoritme sporen (havo en vwo)

De invoer is twee hele getallen `a` en `b`, allebei groter dan 0.

1. Zolang `a` en `b` niet gelijk zijn:
2. &nbsp;&nbsp;&nbsp;&nbsp;Trek het kleinste getal af van het grootste. Het grootste wordt de uitkomst.
3. De uitvoer is `a`.

**a.** Spoor het algoritme met `a` = 12 en `b` = 18.

| ronde | a | b |
| --- | --- | --- |
| start | 12 | 18 |
| 1 | | |
| 2 | | |
| 3 | | |

Uitvoer: ........

**b.** (havo) Spoor het algoritme met `a` = 21 en `b` = 15. Maak zelf een tabel.

**c.** (vwo) Iemand voert het algoritme uit met `a` = 0 en `b` = 5. Wat gebeurt er? Welke eis gaat mis? Waarom staat er bij de invoer "groter dan 0"?

**d.** (extra) Probeer ook 24 en 9, en 35 en 14. Wat rekent dit algoritme uit?

**e.** (schrijven, huiswerk) Schrijf dit algoritme op als **pseudocode**, zoals het wisselgeld in opdracht 4e, met `ZOLANG`, `ALS`, `ANDERS` en de pijl `←` voor "wordt". Teken er daarna de **flowchart** bij op een los papier. Gebruik de vormen van de tabel hieronder.

| vorm | betekenis |
| --- | --- |
| afgeronde balk | begin of einde |
| parallellogram (scheef) | invoer of uitvoer |
| rechthoek | een opdracht |
| ruit | een vraag met ja en nee |

## Opdracht 4: het algoritme in Python (havo en vwo)

```python
def wisselgeld(bedrag):
    munten = [200, 100, 50, 20, 10, 5]
    terug = []
    i = 0
    while bedrag > 0:
        if munten[i] <= bedrag:
            terug.append(munten[i])
            bedrag = bedrag - munten[i]
        else:
            i = i + 1
    return terug
```

De regels zijn genummerd van 1 (`def`) tot en met 11 (`return`).

**a.** (uitleggen) Welke regels horen bij welke stap?

| stap in woorden | regel(s) |
| --- | --- |
| 1. Neem de grootste munt. | |
| 2. Zolang er nog iets terug moet: | |
| 3. Past de munt? Geef hem en trek hem af. | |
| 4. Past hij niet? Neem de volgende munt. | |
| de uitvoer | |

**b.** (traceren) Voorspel wat deze regels printen:

```python
print(wisselgeld(65))
print(wisselgeld(245))
```

**c.** (traceren; vwo, havo extra) Wat gebeurt er bij `wisselgeld(3)`? Spoor tot het misgaat. Is 3 een gewoon geval, een randgeval of ongeldig?

**d.** (schrijven; huiswerk, computer) Typ de functie over en controleer je antwoorden bij b. Test ook met 0 en met 5. Wat verwacht je, en wat krijg je?

**e.** (uitleggen; huiswerk) Hier staat hetzelfde algoritme als **pseudocode**, met vier gaten. Vul ze in. Pseudocode is niet voor de computer maar voor mensen; er is geen vaste regel voor, als de stappen maar precies zijn.

```text
invoer: bedrag
i ← 0
ZOLANG ................
    ALS munten[i] ........ bedrag
        geef munten[i]
        bedrag ← ................
    ................
        i ← i + 1
uitvoer: de gegeven munten
```

Welke regel van deze pseudocode hoort bij de ruit "past de munt?" in de flowchart van de les, en welke regel bij het vierkant op de nee-tak?

## Opdracht 5: redeneren (vwo, huiswerk)

**a.** (traceren) Een ander land heeft munten van 4, 3 en 1 cent. Verander de lijst in de functie in `[4, 3, 1]`. Welke munten geeft het algoritme bij 6 cent?

**b.** Kan het met minder munten? Hoe?

**c.** (uitleggen) Voldoet het algoritme met deze munten nog aan de drie eisen? Leg uit wat er dan misgaat.

**d.** (schrijven) Schrijf het algoritme van opdracht 3 als Python-functie `aftrekken(a, b)` die de uitvoer teruggeeft. Test met een gewoon geval en met een randgeval: twee getallen die al gelijk zijn.

## Opdracht 6: extra

Een video-app kiest welke video je hierna ziet. Daar zit een algoritme achter.

**a.** Wat zou de invoer kunnen zijn? Noem er drie.

**b.** Wat is de uitvoer?

**c.** Waarom is het voor jou lastig om te controleren of dit algoritme "voor elke invoer" doet wat het belooft?
