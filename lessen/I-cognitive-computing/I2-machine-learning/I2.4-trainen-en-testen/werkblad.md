# Werkblad I2.4: Een AI-model trainen en testen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ziet hoe een computer van voorbeelden leert en hoe je controleert of dat goed ging.

Noor en Daan leren van dezelfde acht leerlingen: hoeveel uur ze oefenden en welk cijfer ze haalden.

| uren | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cijfer | 3,5 | 4,5 | 4,0 | 6,0 | 6,5 | 6,0 | 8,0 | 8,5 |

> **Twee modellen.** Noor trekt een lijn: voorspeld cijfer = 0,7 · uren + 2,7. Daan onthoudt alles: een nieuwe leerling krijgt het cijfer van de bekende leerling met de dichtstbijzijnde uren.

## Opdracht 1: Daan voorspelt vier nieuwe leerlingen

Dit zijn vier nieuwe leerlingen. Daan kent ze niet: ze zijn de testdata.

| uren | 1,8 | 3,4 | 4,6 | 6,4 |
| --- | --- | --- | --- | --- |
| echt cijfer | 3,0 | 6,0 | 6,5 | 6,5 |

**a.** Vul de tabel in. Het verschil is Daans voorspelling min het echte cijfer. De eerste rij staat er al.

| uren | dichtstbijzijnde bekende uren | Daans voorspelling | echt cijfer | verschil | kwadraat |
| --- | --- | --- | --- | --- | --- |
| 1,8 | 2 | 4,5 | 3,0 | 1,5 | 2,25 |
| 3,4 | | | 6,0 | | |
| 4,6 | | | 6,5 | | |
| 6,4 | | | 6,5 | | |

Totale fout van Daan (de kwadraten opgeteld): ........

Gemiddeld kwadraat per leerling (het totaal gedeeld door 4): ........

**b.** Noors lijn heeft op dezelfde vier leerlingen een gemiddeld kwadraat van 0,6. Wie voorspelt de nieuwe leerlingen beter? Schrijf Noor of Daan op.

Antwoord: ........................

**c.** Schrijf op hoe groot Daans fout is op de acht bekende leerlingen. Leg in één zin uit waarom.

.....................................................................................................

## Opdracht 2: welk model kies je?

Vier modellen met hun gemiddelde fout per voorbeeld. De trainingsfout is de fout op de voorbeelden waarop het model leerde, de testfout die op nieuwe voorbeelden. Overfit: de trainingsfout is veel kleiner dan de testfout. Te simpel: beide fouten zijn groot.

**a.** Vul de tabel in.

| model | trainingsfout | testfout | verschil (test min training) | overfit, te simpel of goed? |
| --- | --- | --- | --- | --- |
| A | 2,5 | 2,6 | | |
| B | 0,0 | 2,1 | | |
| C | 0,4 | 1,5 | | |
| D | 0,6 | 0,7 | | |

**b.** Kies een model. Schrijf de letter op en leg in één zin uit waarom.

.....................................................................................................

## Opdracht 3: de voorbeelden verdelen

**a.** Je hebt 50 voorbeelden. Je traint op 80 procent en test op 20 procent. Hoeveel voorbeelden zijn dat?

Trainen: ................  Testen: ................

**b.** Een leerling test zijn model op de voorbeelden waarop hij het trainde. Hij haalt 99 procent goed. Schrijf op wat dat zegt over nieuwe voorbeelden.

.....................................................................................................

**c.** Een bedrijf maakt een programma dat zegt of twee foto's dezelfde persoon tonen. Dat moet ook werken bij mensen die het nog nooit zag. Het bedrijf heeft 1000 foto's en van elke persoon zijn er tien. Het kiest willekeurig 200 foto's om te testen en traint met de andere 800. Schrijf op wat er misgaat.

.....................................................................................................

## Opdracht 4: de trainingslus met de hand

Zo traint de computer de lijn van Noor. `fout(a, b)` telt de kwadraten van de verschillen op de acht bekende leerlingen op.

```python
import random
a = 0
b = 0
beste = fout(a, b)
for ronde in range(200):
    nieuw_a = a + random.uniform(-0.1, 0.1)
    nieuw_b = b + random.uniform(-0.3, 0.3)
    if fout(nieuw_a, nieuw_b) < beste:
        a = nieuw_a
        b = nieuw_b
        beste = fout(a, b)
```

**a.** Aan het begin is `a` = 0, `b` = 0 en `beste` = 299,0. In de tabel staan de proeven van de eerste vijf rondes. Vul de rest in.

> **Zo werkt het.** Is de fout van de proef kleiner dan `beste`? Dan houd je de proef (ja): a, b en `beste` worden die van de proef. Anders (nee) blijven ze zoals ze waren.

| ronde | proef a | proef b | fout van de proef | houden? (ja of nee) | a en b daarna | beste daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0,091 | 0,269 | 233,82 | | | |
| 2 | 0,003 | 0,020 | 295,95 | | | |
| 3 | 0,158 | 0,410 | 195,27 | | | |
| 4 | 0,192 | 0,295 | 190,91 | | | |
| 5 | 0,213 | 0,359 | 178,20 | | | |

**b.** Schrijf op hoe vaak dit programma `fout` minstens aanroept.

Antwoord: ........................

**c.** Stel dat de lus elke proef houdt, ook als de fout groter is. Schrijf op wat er dan met de fout gebeurt.

.....................................................................................................

## Opdracht 5: eerlijk testen (vwo)

**a.** Je traint 100 verschillende modellen. Je kiest het model met de laagste fout op de testdata. Zegt die testfout eerlijk hoe goed het model is op nieuwe voorbeelden? Leg uit.

.....................................................................................................

**b.** Bedenk een indeling van de data die dit oplost.

.....................................................................................................

## Opdracht 6: de kloof in Python

Je hebt een computer met Python nodig. Dit programma maakt zelf cijfers: 0,7 · uren + 2,7, plus toeval tussen −1 en 1 (dezelfde `seed` geeft steeds hetzelfde "toeval"). Het traint de lijn op de eerste *n* voorbeelden en meet de fout op 200 testvoorbeelden.

```python
import random

def maak(n, seed):
    random.seed(seed)
    uren = []
    cijfers = []
    for i in range(n):
        x = round(random.uniform(1, 8), 1)
        y = 0.7 * x + 2.7 + random.uniform(-1, 1)
        uren.append(x)
        cijfers.append(round(y, 1))
    return [uren, cijfers]

def fout(a, b, uren, cijfers):
    totaal = 0
    for i in range(len(uren)):
        totaal = totaal + (a * uren[i] + b - cijfers[i]) ** 2
    return totaal

def trainen(uren, cijfers):
    beste_fout = 1000000
    for a10 in range(0, 21):
        for b10 in range(0, 61):
            f = fout(a10 / 10, b10 / 10, uren, cijfers)
            if f < beste_fout:
                beste_fout = f
                beste_a = a10 / 10
                beste_b = b10 / 10
    return [beste_a, beste_b]

test = maak(200, 99)
alle = maak(64, 1)
for n in [2, 4, 8, 16, 32, 64]:
    uren = alle[0][:n]
    cijfers = alle[1][:n]
    ab = trainen(uren, cijfers)
    f_train = fout(ab[0], ab[1], uren, cijfers) / n
    f_test = fout(ab[0], ab[1], test[0], test[1]) / 200
    print(n, round(f_train, 2), round(f_test, 2))
```

**a.** Voorspel eerst bij welke *n* de testfout het grootst is en hoe klein de trainingsfout daar is. Voer het programma daarna uit en controleer.

**b.** Meestal is de testfout groter dan de trainingsfout. Bij *n* = 8 is het andersom. Hoe kan dat?

## Opdracht 7: gemiddeld over 30 keer trainen (vwo, extra)

Gebruik het programma van opdracht 6.

**a.** Pas het aan: train voor elke *n* dertig keer, met `alle = maak(64, seed)` voor `seed` van 1 tot en met 30. Vul de gemiddelde fouten in.

| n | 2 | 4 | 8 | 16 | 32 | 64 |
| --- | --- | --- | --- | --- | --- | --- |
| trainingsfout | | | | | | |
| testfout | | | | | | |

**b.** Kan een model de testfout lager krijgen dan 0,33? Leg uit waarom wel of niet.

.....................................................................................................

**c.** Haal het toeval weg: maak de cijfers met `y = 0.7 * x + 2.7` en rond ze niet af. Voorspel de twee fouten bij *n* = 2 en controleer. Zou Daan nu ook alle nieuwe leerlingen goed voorspellen? Leg uit.

.....................................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welke bekende uren liggen het dichtst bij 3,4?
- **Opdracht 1, hint 2.** Bij 3,4 is dat 3 uur. Zoek in de eerste tabel het cijfer bij 3 uur en trek daar 6,0 van af.
- **Opdracht 2, hint 1.** Reken per model eerst testfout min trainingsfout uit.
- **Opdracht 2, hint 2.** Is het verschil klein? Kijk dan of de fouten zelf groot of klein zijn.
- **Opdracht 3, hint 1.** Bij c: volg de tien foto's van één persoon. Waar kunnen die terechtkomen?
- **Opdracht 4, hint 1.** Vergelijk de fout van de proef met `beste` uit de regel erboven.
- **Opdracht 4, hint 2.** Vergelijk in ronde 2 met `beste` van dat moment, niet met 299,0.
- **Opdracht 4, hint 3.** Bij b: zoek alle regels met `fout(`. Hoe vaak draait elke regel minstens?
- **Opdracht 5, hint 1.** Waarvoor gebruik je de testdata in vraag a? Alleen om te testen?
- **Opdracht 5, hint 2.** Kun je een derde groepje voorbeelden gebruiken om te kiezen?
- **Opdracht 6, hint 1.** Elke regel uitvoer is: *n*, trainingsfout, testfout. Welke testfout is het grootst?
- **Opdracht 6, hint 2.** Bij b: kunnen acht voorbeelden toevallig moeilijk zijn om te volgen?
- **Opdracht 7, hint 1.** Zet binnen de lus over `n` een tweede lus: `for seed in range(1, 31):`.
- **Opdracht 7, hint 2.** Tel de fouten op in `som_train` en `som_test`. Deel na de binnenste lus door 30.
