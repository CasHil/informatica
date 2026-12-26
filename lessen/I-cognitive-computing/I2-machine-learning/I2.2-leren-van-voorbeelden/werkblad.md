# Werkblad I2.2: Machine learning: leren van voorbeelden

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt een lijn waarmee je een cijfer kunt voorspellen.

## Opdracht 1: teken de beste lijn

Acht leerlingen vertelden hoeveel uur ze per week oefenden en welk cijfer ze haalden. Elke stip is één leerling.

![Raster met acht punten](raster.svg)

| uren | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cijfer | 3,5 | 4,5 | 4,0 | 6,0 | 6,5 | 6,0 | 8,0 | 8,5 |

**a.** Teken met een liniaal de lijn die volgens jou het best bij de stippen past.

**b.** Een leerling oefent 5,5 uur. Welk cijfer voorspelt jouw lijn? ........

**c.** Lees de twee knoppen van jouw lijn af. *a* is hoeveel je lijn per uur stijgt. *b* is het cijfer dat je lijn geeft bij 0 uur.

*a* = ........   *b* = ........

> **Zo reken je de fout van een lijn uit.** Reken per punt uit: lijn min echt. Kwadrateer dat verschil. Tel aan het eind alle kwadraten op.

## Opdracht 2: de fout van één lijn

De lijn is: voorspeld cijfer = 1 · uren + 1. Drie leerlingen: (1 uur, cijfer 2), (2 uur, cijfer 5) en (3 uur, cijfer 5).

Vul de tabel in. De eerste rij staat er al.

| uren | lijn | echt | verschil (lijn min echt) | kwadraat |
| --- | --- | --- | --- | --- |
| 1 | 2 | 2 | 0 | 0 |
| 2 | | | | |
| 3 | | | | |

Totale fout: ........

## Opdracht 3: welke lijn past beter?

Vier leerlingen: (1 uur, cijfer 4), (2 uur, cijfer 5), (3 uur, cijfer 5) en (4 uur, cijfer 8).

**a.** Reken de fout uit van lijn A: voorspeld cijfer = 1 · uren + 3.

| uren | lijn A | echt | verschil | kwadraat |
| --- | --- | --- | --- | --- |
| 1 | | 4 | | |
| 2 | | 5 | | |
| 3 | | 5 | | |
| 4 | | 8 | | |

Fout van lijn A: ........

**b.** Reken de fout uit van lijn B: voorspeld cijfer = 1,5 · uren + 2.

| uren | lijn B | echt | verschil | kwadraat |
| --- | --- | --- | --- | --- |
| 1 | | 4 | | |
| 2 | | 5 | | |
| 3 | | 5 | | |
| 4 | | 8 | | |

Fout van lijn B: ........

**c.** Welke lijn past beter bij de vier leerlingen? Hoe zie je dat?

## Opdracht 4: voorspellen met het getrainde model

De computer trainde op alle acht leerlingen van opdracht 1 en vond: voorspeld cijfer = 0,7 · uren + 2,7.

**a.** Vul de tabel in.

| uren | 2 | 6 | 10 | 14 |
| --- | --- | --- | --- | --- |
| voorspeld cijfer | | | | |

**b.** Bij 14 uur komt er een cijfer uit dat niet kan. Waarom gaat het model hier mis? Schrijf het in twee zinnen.

**c.** Hoeveel uur moet je volgens het model oefenen voor een 7? Los 0,7 · uren + 2,7 = 7 op en rond af op één decimaal.

## Opdracht 5: waarom een kwadraat? (vwo)

Drie leerlingen: (1 uur, cijfer 2), (2 uur, cijfer 2) en (3 uur, cijfer 8). Twee lijnen:

- lijn P: voorspeld cijfer = 3 · uren − 1
- lijn Q: voorspeld cijfer = 3 · uren − 2

Vul bij **a** de tabel in. Schrijf **b** tot en met **f** onder de opdracht.

**a.** Vul de verschillen in (lijn min echt).

| uren | 1 | 2 | 3 |
| --- | --- | --- | --- |
| verschil lijn P | | | |
| verschil lijn Q | | | |

**b.** Tel per lijn de afstanden op. Een afstand is het verschil zonder min: 3 en −3 tellen allebei als 3.

**c.** Reken per lijn de fout uit, met kwadraten.

**d.** Welke lijn wint bij **b**? En welke bij **c**?

**e.** Leg uit waarom de twee manieren een andere lijn kiezen.

**f.** Tel per lijn de verschillen op, met min. Waarom is dat een slechte maat voor de fout?

## Opdracht 6: de computer zoekt de beste lijn (extra)

Dit programma probeert 1281 lijnen en onthoudt de lijn met de kleinste fout.

```python
uren = [1, 2, 3, 4, 5, 6, 7, 8]
cijfers = [3.5, 4.5, 4.0, 6.0, 6.5, 6.0, 8.0, 8.5]

def fout(a, b):
    totaal = 0
    for i in range(len(uren)):
        voorspeld = a * uren[i] + b
        totaal = totaal + (voorspeld - cijfers[i]) ** 2
    return totaal

beste_fout = 1000000
for a10 in range(0, 21):
    for b10 in range(0, 61):
        a = a10 / 10
        b = b10 / 10
        f = fout(a, b)
        if f < beste_fout:
            beste_fout = f
            beste_a = a
            beste_b = b

print("beste a:", beste_a)
print("beste b:", beste_b)
print("fout:", round(beste_fout, 2))
```

**a.** Voorspel eerst welke *a*, *b* en fout het programma print. Voer het programma daarna uit en vergelijk.

**b.** Verander `uren` en `cijfers` in de gegevens van opdracht 3. Wat zijn nu de beste *a* en *b*?

**c.** Waarom probeert het programma 21 · 61 = 1281 lijnen?

**d.** Controleer dat aantal: tel met een teller in de binnenste lus hoe vaak `fout` wordt uitgerekend.

**e.** (vwo) Zet eerst de acht uren en cijfers van opdracht 1 terug. Maak dan de stapjes tien keer zo klein: gebruik `range(0, 201)` en `range(0, 601)`, en deel door 100. Wat worden *a*, *b* en de fout? Hoeveel lijnen probeert de computer nu?

**f.** (vwo) Zet `import statistics` bovenaan en print `statistics.linear_regression(uren, cijfers)`. `slope` is *a*, `intercept` is *b*. Vergelijk de uitkomst met je antwoord bij **e**.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Leg je liniaal zo dat er stippen boven en onder liggen.
- **Opdracht 1, hint 2.** Bij c: trek je lijn door tot 0 uur. Lees daar het cijfer af.
- **Opdracht 2, hint 1.** Wat zegt de lijn bij 2 uur? Vul 2 in bij `uren`.
- **Opdracht 2, hint 2.** Bij 2 uur: lijn 3, echt 5. Reken eerst 3 − 5 uit.
- **Opdracht 3, hint 1.** Vul eerst de hele kolom van de lijn in. Kijk dan naar het verschil.
- **Opdracht 3, hint 2.** Lijn A bij 1 uur is 1 · 1 + 3. Tel aan het eind de kwadraten op.
- **Opdracht 4, hint 1.** Hoeveel uur oefenden de acht leerlingen? Vergelijk dat met 14 uur.
- **Opdracht 4, hint 2.** Bij c: haal eerst aan beide kanten 2,7 weg.
- **Opdracht 5, hint 1.** Reken eerst per lijn wat hij voorspelt bij 1, 2 en 3 uur.
- **Opdracht 5, hint 2.** Bij e: welke lijn mist één punt ver? Wat doet kwadrateren daarmee?
- **Opdracht 6, hint 1.** Hoeveel waarden geeft `range(0, 21)`? En `range(0, 61)`?
- **Opdracht 6, hint 2.** Bij d: zet `teller = 0` boven de lussen.
