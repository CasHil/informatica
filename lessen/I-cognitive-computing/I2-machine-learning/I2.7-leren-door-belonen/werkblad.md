# Werkblad I2.7: Reinforcement learning: leren door belonen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert hoe een computer door te proberen een goede keuze leert maken.

## Opdracht 1: drie automaten

**a.** Schrijf vóór het spel in één zin je plan voor twaalf trekkingen.

.............................................................................................

**b.** Noteer elke trekking van ronde 1. Zet een 1 bij een munt en een 0 bij niets.

| trekking | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| automaat | | | | | | | | | | | | |
| munt (1 of 0) | | | | | | | | | | | | |

Aantal munten: ........

**c.** Ronde 2 heeft nieuwe automaten. Schrijf op wat je nu anders doet dan in ronde 1, en waarom.

.............................................................................................

## Opdracht 2: de schatting bijstellen

> **Zo stel je een schatting bij.** Een munt is beloning 1, niets is beloning 0. Reken met twee decimalen.
> - verrassing = beloning min schatting
> - verandering = 0,2 maal verrassing
> - nieuwe schatting = schatting plus verandering

Automaat D heeft schatting 0,50. Hij geeft drie keer na elkaar: munt, munt, niets. Vul de tabel in. De eerste rij staat er al.

| trekking | beloning | schatting was | verrassing | verandering | schatting wordt |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0,50 | 0,50 | 0,10 | 0,60 |
| 2 | 1 | | | | |
| 3 | 0 | | | | |

## Opdracht 3: twee automaten tegelijk bijhouden

Automaat E en F beginnen allebei op 0,50. Elke automaat heeft zijn eigen schatting. Vul de tabel in.

| trekking | automaat | beloning | schatting was | verrassing | verandering | schatting wordt |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | E | 0 | 0,50 | | | |
| 2 | F | 1 | 0,50 | | | |
| 3 | E | 0 | | | | |
| 4 | F | 1 | | | | |
| 5 | F | 1 | | | | |
| 6 | E | 1 | | | | |

**a.** Schrijf de schattingen van E en F na zes trekkingen op.

E: ........  F: ........

**b.** Schrijf op welke automaat het systeem nu de beste vindt.

Antwoord: ........

**c.** Zou jij E nog eens trekken? Leg uit met een getal uit je tabel.

.............................................................................................

## Opdracht 4: hoe vaak verkennen?

Een programma speelde 1000 keer het spel met automaat A (30% kans op een munt), B (50%) en C (70%). Alle schattingen beginnen op 0; bij een gelijke stand kiest het programma A. Bij elke trekking kiest het met een vaste kans een willekeurige automaat (verkennen), en anders de automaat met de hoogste schatting. De tabel geeft het gemiddelde aantal munten.

| kans op verkennen | gemiddeld bij 100 trekkingen | gemiddeld bij 300 trekkingen |
| --- | --- | --- |
| 0 (nooit) | 30,0 | 90,0 |
| 0,05 | 46,7 | 174,0 |
| 0,1 | 52,8 | 182,5 |
| 0,2 | 57,0 | 183,3 |
| 0,3 | 57,4 | 180,0 |
| 0,5 | 55,9 | 171,5 |
| 1 (altijd) | 50,3 | 150,7 |

**a.** Schrijf op welke kans op verkennen bij 100 trekkingen de meeste munten geeft.

Antwoord: ........

**b.** Schrijf op welke kans het best is bij 300 trekkingen. Leg uit waarom die lager ligt dan bij 100 trekkingen.

.............................................................................................

**c.** Bij "altijd verkennen" is het gemiddelde 50,3 bij 100 trekkingen. Laat met de kansen 30%, 50% en 70% zien waarom dat ongeveer 50 is.

.............................................................................................

**d.** Bij "nooit verkennen" is het gemiddelde precies 30,0. Welke automaat trekt het systeem dan steeds, en waarom?

.............................................................................................

## Opdracht 5: een beloning die pas aan het eind komt (verdieping)

Een robot loopt door een gang van vier vakjes, van vakje 0 naar vakje 3. Eén keer van 0 naar 3 lopen heet een **tocht**. Alleen als hij in vakje 3 aankomt, krijgt hij beloning 1. Anders is de beloning 0.

> **Zo stel je de waarde van een vakje bij.** Bij elke stap van vakje v naar het volgende vakje w:
> - doel = beloning + 0,9 maal waarde van w (de waarde van vakje 3 is altijd 0)
> - verrassing = doel min waarde van v
> - nieuwe waarde van v = waarde van v + 0,5 maal verrassing
>
> Werk in elke tocht eerst vakje 0 af, dan 1, dan 2. Alle waarden beginnen op 0. Reken met drie decimalen.

Tocht 1, vakje 2: doel = 1 + 0,9 · 0 = 1. Verrassing = 1 − 0 = 1. Nieuwe waarde = 0 + 0,5 · 1 = 0,500.

| na tocht | waarde van vakje 0 | waarde van vakje 1 | waarde van vakje 2 |
| --- | --- | --- | --- |
| begin | 0 | 0 | 0 |
| 1 | 0 | 0 | 0,500 |
| 2 | | | |
| 3 | | | |

**a.** Vul de tabel in voor tocht 2 en 3.

**b.** Leg uit waarom vakje 0 na tocht 2 nog op 0 staat.

.............................................................................................

**c.** Schrijf op na hoeveel tochten vakje 0 boven 0 komt. En als de gang tien vakjes lang is?

.............................................................................................

## Opdracht 6: de automaten in Python

Je hebt een computer met Python nodig. Maak een bestand `automaten.py` met deze code, of vraag de docent om het bestand.

```python
import random

kans = [0.3, 0.5, 0.7]          # verborgen voor het systeem
EPSILON = 0.2                   # kans om te verkennen
STAP = 0.2                      # hoe ver de schatting opschuift


def beste(schatting):
    keuze = 0
    for i in range(3):
        if schatting[i] > schatting[keuze]:
            keuze = i
    return keuze


def speel(seed, rondes=100, epsilon=EPSILON, stap=STAP):
    random.seed(seed)
    schatting = [0, 0, 0]
    aantal = [0, 0, 0]
    totaal = 0
    for ronde in range(rondes):
        if random.random() < epsilon:
            keuze = random.randint(0, 2)
        else:
            keuze = beste(schatting)
        beloning = 0
        if random.random() < kans[keuze]:
            beloning = 1
        oud = schatting[keuze]
        schatting[keuze] = oud + stap * (beloning - oud)
        aantal[keuze] = aantal[keuze] + 1
        totaal = totaal + beloning
    return totaal, aantal, schatting


totaal, aantal, schatting = speel(212)
print("munten:", totaal)
print("keer getrokken:", aantal)
print("schattingen:", [round(s, 2) for s in schatting])
```

**a.** De 212 is het startgetal van het toeval: met hetzelfde getal krijg je steeds dezelfde uitkomst. Voorspel eerst welke automaat het vaakst getrokken wordt. Voer het programma daarna uit, vergelijk en leg uit waarom.

**b.** Verander `speel(212)` in `speel(212, epsilon=0)` (epsilon is de kans om te verkennen). Wat zie je nu bij `keer getrokken`?

**c.** Verander het in `speel(212, epsilon=1)`. Het programma ziet nu goed dat C de beste is. Waarom haalt het toch minder munten dan bij a?

**d.** (verdieping) Eén keer spelen is toeval. Zet dit onderaan:

```python
som = 0
for seed in range(1000):
    totaal, aantal, schatting = speel(seed)
    som = som + totaal
print(som / 1000)
```

Wat is het gemiddelde? Verander daarna `speel(seed)` in `speel(seed, epsilon=0)` en in `speel(seed, epsilon=1)`. Wat zijn die gemiddelden?

**e.** (verdieping) Probeer nu `speel(seed, stap=0.05)`, `speel(seed, stap=0.2)` en `speel(seed, stap=0.5)`. Welke stap geeft gemiddeld de meeste munten?

**f.** (verdieping) Leg uit waarom de kleinste stap minder munten geeft.

.............................................................................................

## Opdracht 7: is nooit verkennen ooit beter? (extra)

**a.** Bedenk kansen voor A, B en C waarbij nooit verkennen meer munten geeft dan 20% verkennen. Leg uit waarom.

.............................................................................................

**b.** Controleer je idee: verander `kans` en vergelijk de gemiddelden van opdracht 6d.

.............................................................................................

**c.** Leg uit waarom je in het echt niet op nooit verkennen kunt vertrouwen.

.............................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Wat weet je na één trekking van een automaat? En na drie?
- **Opdracht 2, hint 1.** Begin met de verrassing: beloning min schatting.
- **Opdracht 2, hint 2.** Bij trekking 2 is dat 1 min 0,60. Neem daar 0,2 keer van.
- **Opdracht 3, hint 1.** Zoek de vorige trekking van dezelfde automaat. Daar staat de schatting.
- **Opdracht 3, hint 2.** Bij trekking 3 begint E op de waarde van trekking 1.
- **Opdracht 4, hint 1.** Vergelijk eerst de cijfers in één kolom. Welk getal is het grootst?
- **Opdracht 4, hint 2.** Bij b: je weet al welke automaat de beste is. Wat kost een keer verkennen dan?
- **Opdracht 4, hint 3.** Bij c: elke automaat wordt even vaak getrokken. Wat is de gemiddelde kans?
- **Opdracht 4, hint 4.** Bij d: kijk welke automaat het programma kiest bij een gelijke stand.
- **Opdracht 5, hint 1.** Begin bij tocht 2 met vakje 0: hoe hoog is de waarde van vakje 1 dan?
- **Opdracht 5, hint 2.** Vakje 1 in tocht 2: doel = 0 + 0,9 maal 0,500.
- **Opdracht 6, hint 1.** Kijk naar `aantal`: dat is hoe vaak elke automaat is getrokken.
- **Opdracht 6, hint 2.** Bij c: wat doet het programma met de schattingen als het altijd willekeurig kiest?
- **Opdracht 7, hint 1.** Bij nooit verkennen blijft het programma bij de eerste automaat die het trekt. Welke is dat?
