# Werkblad I2.4: Trainen, testen en waarom het misgaat

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

In de les leerden Noor (een lijn) en Daan (een onthouder) van dezelfde acht leerlingen.

| uren | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cijfer | 3,5 | 4,5 | 4,0 | 6,0 | 6,5 | 6,0 | 8,0 | 8,5 |

Noors lijn: voorspeld cijfer = 0,7 · uren + 2,7. Daan geeft voor een nieuwe leerling het cijfer van de bekende leerling met de dichtstbijzijnde uren.

## Opdracht 1: Daan voorspelt vier nieuwe leerlingen (havo in de les, vwo huiswerk)

Vier nieuwe leerlingen (de testdata, Daan kent ze niet):

| uren nieuw | 1,8 | 3,4 | 4,6 | 6,4 |
| --- | --- | --- | --- | --- |
| echt cijfer | 3,0 | 6,0 | 6,5 | 6,5 |

**a.** Vul de tabel in. Verschil is Daans voorspelling min het echte cijfer.

| nieuwe uren | dichtstbijzijnde bekende uren | Daans voorspelling | echt cijfer | verschil | kwadraat |
| --- | --- | --- | --- | --- | --- |
| 1,8 | 2 | 4,5 | 3,0 | 1,5 | 2,25 |
| 3,4 | | | 6,0 | | |
| 4,6 | | | 6,5 | | |
| 6,4 | | | 6,5 | | |

Totale fout van Daan op de nieuwe leerlingen: ........
Gemiddelde fout per leerling (totaal gedeeld door 4): ........

**b.** Noors lijn heeft op dezelfde vier leerlingen een totale fout van 2,57 (gemiddeld 0,6). Wie is hier beter?

**c.** Wat was Daans fout op de acht bekende leerlingen? Leg uit waarom.

## Opdracht 2: welk model kies je? (samen)

Vier modellen, de gemiddelde fout per voorbeeld.

| model | op training | op test | verschil (test min training) | soort: overfit, te simpel of goed |
| --- | --- | --- | --- | --- |
| A | 2,5 | 2,6 | | |
| B | 0,0 | 2,1 | | |
| C | 0,4 | 1,5 | | |
| D | 0,6 | 0,7 | | |

Ik kies model: ........ Reden: ...............................................

## Opdracht 3: de data verdelen (havo in de les, vwo extra)

**a.** Je hebt 50 voorbeelden en splitst 80 procent om op te trainen en 20 procent om op te testen. Hoeveel voorbeelden zijn dat elk?

**b.** Een leerling test zijn model op de voorbeelden waarop hij het trainde en haalt 99 procent goed. Wat zegt dat over hoe goed het model is op nieuwe voorbeelden?

**c.** Een bedrijf traint een foto-herkenner met 1000 foto's. Elke persoon staat er tien keer op. De testfoto's worden toevallig uit diezelfde 1000 gekozen. Wat is er mis?

## Opdracht 4: de trainingslus met de hand (vwo in de les, havo huiswerk)

**a.** (traceren) Het programma begint met a = 0, b = 0 en beste fout 299,0. In elke ronde staat de proef al voor je klaar. Houd je hem? Dat is zo als de fout van de proef **kleiner** is dan de beste fout.

| ronde | proef a | proef b | fout van de proef | houden? (ja of nee) | a en b daarna | beste fout daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | −0,073 | 0,208 | 314,99 | | | |
| 2 | 0,053 | −0,147 | 287,57 | | | |
| 3 | 0,052 | −0,177 | 290,81 | | | |
| 4 | 0,083 | 0,026 | 258,06 | | | |
| 5 | 0,002 | −0,257 | 322,74 | | | |

**b.** (uitleggen) Hoeveel keer wordt `fout(...)` minstens aangeroepen in de trainingslus van de les (200 rondes en één keer vóór de lus)?

**c.** (uitleggen) Wat gebeurt er met de fout als een proef nooit wordt weggegooid? Leg uit.

## Opdracht 5: eerlijk testen (vwo)

**a.** Je traint 100 verschillende modellen en kiest het model met de laagste fout op de testdata. Is die testfout een eerlijke maat voor hoe goed het gekozen model is op nieuwe voorbeelden? Leg uit.

**b.** Hoe los je dat op? Bedenk een indeling van de data.

## Opdracht 6: Python (huiswerk, computer nodig)

Dit programma traint steeds de lijn uit de les op de eerste *n* voorbeelden en meet de fout op 200 testvoorbeelden. De cijfers zijn nepdata: cijfer = 0,7 · uren + 2,7 plus toeval tussen −1 en 1.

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

**a.** (traceren) Voer het uit. Bij welke *n* is de fout op de testdata het grootst? Wat is dan de fout op de trainingsdata?

**b.** (uitleggen) Bij *n* = 8 is de testfout kleiner dan de trainingsfout, terwijl de les het omgekeerde liet zien. Hoe kan dat? (Tip: er zijn maar acht voorbeelden en de ruis is willekeurig.)

**c.** (Vwo, schrijven) Reken het gemiddelde uit over 30 keer trainen met andere voorbeelden (`seed` van 1 tot en met 30, `alle = maak(64, seed)` binnen de lus). Komen jouw getallen overeen met de grafiek in de les?

**d.** (Vwo, uitleggen) Kun je de testfout lager krijgen dan 0,33? Leg uit waarom wel of niet.
