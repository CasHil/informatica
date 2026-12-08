# Werkblad I2.2: Een lijn die leert

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: teken de beste lijn

Acht leerlingen vertelden hoeveel uur ze per week oefenden en welk cijfer ze haalden. Elke stip is één leerling.

![Raster met acht punten](raster.svg)

| uren | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cijfer | 3,5 | 4,5 | 4,0 | 6,0 | 6,5 | 6,0 | 8,0 | 8,5 |

**a.** Teken met een liniaal de lijn die volgens jou het best past bij de stippen.

**b.** Een leerling oefent 5,5 uur. Welk cijfer voorspelt jouw lijn? ........

**c.** Lees de twee knoppen van jouw lijn af. *a*: hoeveel stijgt je lijn per uur? *b*: welk cijfer geeft je lijn bij 0 uur?

*a* = ........   *b* = ........

## Opdracht 2: de fout van één lijn (samen)

Model: voorspeld cijfer = 1 · uren + 1. Drie leerlingen: (1 uur, cijfer 2), (2 uur, cijfer 5), (3 uur, cijfer 5).

Recept per punt: **lijn min echt**, dan **kwadrateren**. Aan het eind tel je de kwadraten op.

| uur | lijn | echt | verschil (lijn min echt) | kwadraat |
| --- | --- | --- | --- | --- |
| 1 | 2 | 2 | 0 | 0 |
| 2 | | | | |
| 3 | | | | |

Totale fout: ........

## Opdracht 3: welke lijn past beter? (havo en vwo)

Vier leerlingen: (1 uur, cijfer 4), (2 uur, cijfer 5), (3 uur, cijfer 5), (4 uur, cijfer 8).

**a.** Reken de fout van lijn A uit: voorspeld = 1 · uren + 3.

| uur | lijn A | echt | verschil | kwadraat |
| --- | --- | --- | --- | --- |
| 1 | | 4 | | |
| 2 | | 5 | | |
| 3 | | 5 | | |
| 4 | | 8 | | |

Fout van lijn A: ........

**b.** Reken de fout van lijn B uit: voorspeld = 1,5 · uren + 2. Maak zelf de tabel in je schrift.

Fout van lijn B: ........

**c.** Welke lijn past beter bij de vier leerlingen? Hoe zie je dat?

## Opdracht 4: het getrainde model gebruiken (havo in de les, vwo huiswerk)

De computer trainde op alle acht leerlingen en vond: voorspeld cijfer = 0,7 · uren + 2,7.

**a.** Vul de tabel in.

| uren | 2 | 6 | 10 | 14 |
| --- | --- | --- | --- | --- |
| voorspeld cijfer | | | | |

**b.** Bij 14 uur komt er iets raars uit. Wat? Waarom gaat het model hier mis?

**c.** Hoeveel uur moet je volgens het model oefenen voor een 7? Rond af op één decimaal.

## Opdracht 5: waarom een kwadraat? (vwo in de les, havo extra)

Drie leerlingen: (1 uur, cijfer 2), (2 uur, cijfer 2), (3 uur, cijfer 8). Twee lijnen:

- lijn P: voorspeld = 3 · uren − 1
- lijn Q: voorspeld = 3 · uren − 2

**a.** Maak per lijn een rij verschillen (lijn min echt) voor de drie leerlingen.

**b.** Bereken per lijn de *som van de afstanden* (zonder teken, dus 3 en −3 tellen allebei als 3).

**c.** Bereken per lijn de *fout met kwadraten*.

**d.** Welke lijn wint bij b, en welke bij c? Leg in twee zinnen uit waarom ze verschillen.

**e.** (huiswerk voor vwo) Bereken per lijn de som van de verschillen *met* teken. Waarom is dat een slechte maat?

## Opdracht 6: Python (huiswerk, computer nodig)

Voer dit programma uit. Het is de zoektocht uit de les.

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

**a.** (traceren) Wat staat er na afloop op het scherm? Klopt het met de les?

**b.** (schrijven) Verander `uren` en `cijfers` in de gegevens van opdracht 3 (vier leerlingen). Wat zijn nu de beste *a* en *b*?

**c.** (uitleggen) Zet na de lus een regel `print("geprobeerd:", 21 * 61)`. Waarom is dat het goede aantal? Controleer het met een teller die je zelf in de binnenste lus optelt.

**d.** (Vwo, schrijven) Maak de stapjes tien keer zo klein: `range(0, 201)`, `range(0, 601)` en deel door 100. Wat verandert er aan *a*, *b* en de fout? Hoeveel lijnen probeert de computer nu? Vergelijk met `statistics.linear_regression(uren, cijfers)` (eerst `import statistics`).
