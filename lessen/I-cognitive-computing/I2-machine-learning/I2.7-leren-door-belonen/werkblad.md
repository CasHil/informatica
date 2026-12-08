# Werkblad I2.7: Leren door belonen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: de automaten

**a.** Schrijf in één zin je plan voor twaalf trekkingen. Doe dit voordat het spel begint.

.............................................................................................

**b.** Noteer elke trekking van ronde 1. Zet een 1 bij een munt en een 0 bij niets.

| trekking | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| automaat | | | | | | | | | | | | |
| munt (1 of 0) | | | | | | | | | | | | |

Aantal munten: ........

**c.** Ronde 2 heeft nieuwe automaten. Wat doe je nu anders dan in ronde 1, en waarom?

.............................................................................................

## Opdracht 2: de schatting bijstellen (samen)

Automaat D heeft schatting 0,50. Drie trekkingen na elkaar: munt, munt, niets.

Recept per trekking:

- verrassing = beloning min schatting
- verandering = 0,2 maal verrassing
- nieuwe schatting = schatting plus verandering

Reken met twee decimalen.

| trekking | beloning | schatting was | verrassing | verandering | schatting wordt |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0,50 | 0,50 | 0,10 | 0,60 |
| 2 | 1 | | | | |
| 3 | 0 | | | | |

## Opdracht 3: twee automaten tegelijk bijhouden

Automaat E en F beginnen allebei op 0,50. Zes trekkingen, in deze volgorde. Houd per automaat zijn eigen schatting bij.

| trekking | automaat | beloning | schatting was | verrassing | verandering | schatting wordt |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | E | 0 | 0,50 | | | |
| 2 | F | 1 | 0,50 | | | |
| 3 | E | 0 | | | | |
| 4 | F | 1 | | | | |
| 5 | F | 1 | | | | |
| 6 | E | 1 | | | | |

**a.** Wat zijn na zes trekkingen de schattingen van E en F?  E: ........  F: ........

**b.** Welke automaat vindt het systeem nu de beste? ........

**c.** Zou jij E nog eens trekken? Leg uit, met een getal uit je tabel.

.............................................................................................

## Opdracht 4: hoe vaak verkennen?

Een Python-programma speelde 1000 keer het spel met drie automaten (kansen 30%, 50% en 70%). Elke regel is het gemiddelde aantal munten. De kans op verkennen heet hier ε (het getal in `random.random() < 0.2`).

| kans op verkennen | gemiddeld bij 100 trekkingen | gemiddeld bij 300 trekkingen |
| --- | --- | --- |
| 0 (nooit) | 30,0 | 90,0 |
| 0,05 | 46,7 | 174,0 |
| 0,1 | 52,8 | 182,5 |
| 0,2 | 57,0 | 183,3 |
| 0,3 | 57,4 | 180,0 |
| 0,5 | 55,9 | 171,5 |
| 1 (altijd) | 50,3 | 150,7 |

**a.** Welke kans op verkennen geeft bij 100 trekkingen de meeste munten? ........

**b.** En bij 300 trekkingen? Leg uit waarom de beste kans nu lager ligt dan bij 100 trekkingen. (Huiswerk)

.............................................................................................

**c.** Bij "altijd verkennen" is het gemiddelde 50,3 bij 100 trekkingen. Laat met de kansen 30%, 50% en 70% zien waarom dat ongeveer 50 is.

.............................................................................................

**d.** Bij "nooit verkennen" is het gemiddelde precies 30,0. Welke automaat trekt het systeem dan steeds, en waarom?

.............................................................................................

## Opdracht 5 (verdieping): een beloning die pas aan het eind komt

Een robot loopt door een gang van vier vakjes, 0 tot en met 3. Hij loopt steeds van 0 naar 3. Alleen als hij in vakje 3 aankomt, krijgt hij beloning 1. Anders is de beloning 0.

Bij elke stap van vakje v naar het volgende vakje w stel je de waarde van v bij:

- doel = beloning + 0,9 maal waarde van w (de waarde van vakje 3 is altijd 0)
- verrassing = doel min waarde van v
- waarde van v wordt: waarde van v plus 0,5 maal verrassing

Binnen één gang werk je de stappen van links naar rechts af: eerst vakje 0, dan 1, dan 2. Alle waarden beginnen op 0. Reken met drie decimalen.

| na gang | waarde van vakje 0 | waarde van vakje 1 | waarde van vakje 2 |
| --- | --- | --- | --- |
| begin | 0 | 0 | 0 |
| 1 | 0 | 0 | 0,500 |
| 2 | | | |
| 3 | | | |

**a.** Vul de tabel in voor gang 2 en 3.

**b.** Waarom blijft vakje 0 na gang 2 nog op 0?

.............................................................................................

**c.** Hoeveel gangen heeft het systeem nodig voordat vakje 0 een waarde boven 0 heeft? En als de gang tien vakjes lang was?

.............................................................................................

## Opdracht 6: Python (huiswerk)

Maak een bestand `automaten.py` en voer het uit.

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

**a.** Voer het uit. Hoeveel munten, en hoe vaak is elke automaat getrokken? Welke automaat is het vaakst getrokken en waarom?

**b.** Verander de laatste drie regels naar `speel(212, epsilon=0)`. Wat verandert er? Kijk bij `aantal`.

**c.** Probeer `epsilon=1`. Hoeveel munten, en hoe is `aantal` nu verdeeld?

**d.** (Verdieping) Eén keer spelen is toeval. Zet onderaan:

```python
som = 0
for seed in range(1000):
    totaal, aantal, schatting = speel(seed)
    som = som + totaal
print(som / 1000)
```

Wat is het gemiddelde met `epsilon=0.2`, met `epsilon=0` en met `epsilon=1`?

**e.** (Verdieping) Verander nu alleen `stap`, naar 0.05, 0.2 en 0.5 (met `epsilon` weer 0.2). Welke stap geeft het meeste? Verklaar het verschil met de kleinste stap.
