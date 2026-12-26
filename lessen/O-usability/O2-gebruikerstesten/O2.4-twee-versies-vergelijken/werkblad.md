# Werkblad O2.4: Twee ontwerpen vergelijken: is B echt beter?

Naam: ............................................  Klas: ..............

## Opdracht 1: het dobbelspel

Gooi 10 keer voor versie A en 10 keer voor versie B, met dezelfde dobbelsteen. Elke worp is één gebruiker: 1 tot en met 4 is gelukt, 5 of 6 is mislukt.

**a.** Vul de tabel in. B min A is het aantal gelukt bij B min het aantal gelukt bij A.

| | gelukt van 10 |
| --- | --- |
| versie A | |
| versie B | |
| B min A | |

**b.** Kijk naar het bord. Hoeveel tweetallen hadden een B min A van +2 of meer? ........ van ........

## Opdracht 2: draai de schudtest

> **Zo lees je de toevalskans.** De toevalskans is het deel van de schudrondes waarin toeval een even groot verschil geeft als in je test. Is die 0,05 (5%) of minder, dan is het verschil **aangetoond**. Is die groter, dan is het **niet aangetoond**. Dat is niet hetzelfde als gelijk.

Open `schudtest.py` of typ de code hieronder over. Verander alleen de drie getallen bovenaan: `GROEP` (gebruikers per versie), `GELUKT_A` en `GELUKT_B`. Elke keer dat je het programma draait, komt er een iets ander getal uit. Dat hoort zo.

```python
import random

GROEP = 20
GELUKT_A = 12
GELUKT_B = 16
RONDES = 1000

pot = [1] * (GELUKT_A + GELUKT_B) + [0] * (2 * GROEP - GELUKT_A - GELUKT_B)
vaker = 0
for ronde in range(RONDES):
    random.shuffle(pot)
    a = sum(pot[:GROEP])
    b = sum(pot[GROEP:])
    if b - a >= GELUKT_B - GELUKT_A:
        vaker = vaker + 1
print("toevalskans:", vaker / RONDES)
```

Draai het programma eerst zonder iets te veranderen en controleer of de uitvoer rond 0,15 uitkomt. Verander daarna voor elke rij de drie getallen bovenaan, draai het programma en vul de rij in. Schrijf als conclusie één zin met "aangetoond" of "niet aangetoond", de toevalskans en welke versie hoger scoort.

| | per versie | A gelukt | B gelukt | B min A | toevalskans | conclusie in één zin |
| --- | --- | --- | --- | --- | --- | --- |
| **a.** | 30 | 18 | 26 | | | |
| **b.** | 30 | 18 | 22 | | | |
| **c.** | 60 | 36 | 44 | | | |

**d.** Bij b en c is het niet aangetoond. Wat kan het team doen om het wel te weten te komen? Schrijf het op in één zin.

...............................................................................................

## Opdracht 3: een vals alarm (verdieping)

Dit programma test 200 keer twee versies die precies gelijk zijn: bij allebei lukt de taak bij 70% van de gebruikers. Elke test heeft 20 gebruikers per versie. Het programma telt hoe vaak de schudtest toch zegt dat B aangetoond beter is. Open `valsalarm.py` of typ de code over.

```python
import random

GROEP = 20
KANS = 0.7
TESTS = 200
RONDES = 1000

def toevalskans(gelukt_a, gelukt_b):
    pot = [1] * (gelukt_a + gelukt_b) + [0] * (2 * GROEP - gelukt_a - gelukt_b)
    vaker = 0
    for ronde in range(RONDES):
        random.shuffle(pot)
        a = sum(pot[:GROEP])
        b = sum(pot[GROEP:])
        if b - a >= gelukt_b - gelukt_a:
            vaker = vaker + 1
    return vaker / RONDES

alarm = 0
for test in range(TESTS):
    gelukt_a = 0
    gelukt_b = 0
    for gebruiker in range(GROEP):
        if random.random() < KANS:
            gelukt_a = gelukt_a + 1
        if random.random() < KANS:
            gelukt_b = gelukt_b + 1
    if gelukt_b > gelukt_a and toevalskans(gelukt_a, gelukt_b) <= 0.05:
        alarm = alarm + 1
print("vals alarm:", alarm, "van", TESTS)
```

**a.** Voorspel eerst hoeveel van de 200 tests een vals alarm geven bij een grens van 0,05. Draai het programma daarna drie keer en vergelijk: ........ ........ ........ (van 200)

**b.** Een team test 20 nieuwe knoppen, elk tegen de oude knop. Geen enkele nieuwe knop is echt beter. Hoe groot is de kans dat toch minstens één knop aangetoond beter lijkt? Schat het met je uitkomsten bij a: dat is de kans per knop, en het team probeert het 20 keer.

...............................................................................................

**c.** Het team kiest de beste van die 20 en zegt: "Deze knop is aangetoond beter." Wat is er mis met die zin?

...............................................................................................

## Opdracht 4: schrijf een advies (basis)

Het team uit opdracht 2b en 2c vraagt: "Zetten we versie B live?" Schrijf een advies van drie zinnen:

1. Wat liet de test wel en niet zien?
2. Wat mag je niet zeggen?
3. Wat kan het team nu doen?

...............................................................................................

...............................................................................................

...............................................................................................

## Opdracht 5: aangetoond, maar de moeite waard? (verdieping)

Een webwinkel test twee versies van de bestelknop, met 5000 gebruikers per versie. Bij A slaagden 3000 gebruikers (60%), bij B 3100 (62%).

**a.** Zet in `schudtest.py` `GROEP = 5000`, `GELUKT_A = 3000` en `GELUKT_B = 3100`, en draai het. Wat is de toevalskans? ........

**b.** Is het verschil aangetoond?

...............................................................................................

**c.** Versie B kost de webwinkel drie dagen werk en een duurder abonnement. Welke twee vragen moet het team nog beantwoorden voordat het B kiest?

...............................................................................................

...............................................................................................

## Opdracht 6: hoe precies is de schudtest? (extra)

**a.** Draai de schudtest van opdracht 2a vijf keer. Schrijf de vijf uitkomsten op. Wat is de kleinste en wat de grootste?

........  ........  ........  ........  ........

**b.** Zet `RONDES = 100` en draai nog vijf keer. Liggen de uitkomsten nu verder uit elkaar of dichter bij elkaar? Leg uit waarom.

...............................................................................................
