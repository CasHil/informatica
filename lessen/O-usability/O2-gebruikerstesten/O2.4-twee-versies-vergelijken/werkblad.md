# Werkblad O2.4: Twee versies vergelijken

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Deze les gaat over wat je mag zeggen als je twee versies van een ontwerp hebt getest. Elke gebruiker in een test slaagt (gelukt) of slaagt niet (mislukt). **B min A** is het aantal geslaagden bij B min het aantal geslaagden bij A, als de groepen even groot zijn.

## Opdracht 1: het dobbelspel (in de les)

Je gooide 10 keer voor versie A en 10 keer voor versie B met dezelfde dobbelsteen. 1 tot en met 4 is gelukt.

| | geslaagd van 10 |
| --- | --- |
| versie A | |
| versie B | |
| B min A | |

Op het bord staat de uitkomst van de klas. Tweetallen met B min A van +2 of meer: ........ van ........

## Opdracht 2: de schudtest draaien (basis en verdieping)

Je gebruikt het bestand `schudtest.py`. Bovenin staan drie getallen die je verandert: `GROEP` (gebruikers per versie), `GELUKT_A` en `GELUKT_B`. Je past verder niets aan. De toevalskans staat daarna op het scherm als een getal tussen 0 en 1. Draai het programma één keer per uitkomst; een uitvoer wijkt een beetje af per keer, dat hoort.

Staat het bestand niet klaar? Typ dan de code hieronder over (dat kost ongeveer 4 minuten).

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

Vul de tabel in. Schrijf in de laatste kolom één zin met "aangetoond" of "niet aangetoond", de toevalskans en wie hoger scoort.

| | per versie | A gelukt | B gelukt | B min A | toevalskans (jouw uitvoer) | conclusie in één zin |
| --- | --- | --- | --- | --- | --- | --- |
| **2a** | 30 | 18 | 26 | | | |
| **2b** | 30 | 18 | 22 | | | |
| **2c** | 60 | 36 | 44 | | | |

**2d.** (uitleggen) In 2b en 2c is het niet aangetoond. Wat kan het team doen om het wel te weten te komen? Schrijf het in één zin.

## Opdracht 3: een vals alarm (verdieping)

Een team test twee versies die in werkelijkheid gelijk zijn: bij allebei slaagt 70% van de gebruikers. Het bestand `valsalarm.py` doet dat 200 keer, met 20 gebruikers per versie, en past elke keer de schudtest toe. Het telt hoe vaak de test zegt dat B beter is (toevalskans 5% of minder). Draaien duurt een paar seconden.

**a.** Draai `valsalarm.py` drie keer. Schrijf de drie uitvoeren op: ........ ........ ........ (van 200)

**b.** (uitleggen) Het team test 20 versies van een knop tegen de oude knop. Geen enkele nieuwe knop is echt beter. Hoe groot is de kans dat toch minstens één knop "aangetoond beter" lijkt? Schat het met je uitvoer bij a. (huiswerk)

**c.** (uitleggen) Het team kiest de beste van die 20 en zegt: "Deze knop is aangetoond beter." Wat is er mis met die zin? (huiswerk)

## Opdracht 4: een advies in drie zinnen (basis, huiswerk)

Het team uit 2b en 2c (30 en 60 gebruikers per versie, niet aangetoond) vraagt: "Zetten we versie B live?" Schrijf een advies van drie zinnen. Zeg in de eerste zin wat de test wel en niet liet zien, in de tweede wat je niet mag zeggen, en in de derde wat het team nu kan doen.

## Opdracht 5: aangetoond, maar de moeite waard? (verdieping, huiswerk)

Een webwinkel test twee versies van de bestelknop met 5000 gebruikers per versie. Bij A slaagden 3000 gebruikers (60%), bij B 3100 (62%).

**a.** Zet in `schudtest.py` `GROEP = 5000`, `GELUKT_A = 3000` en `GELUKT_B = 3100` en draai het. Het duurt een paar seconden. Toevalskans: ........

**b.** (uitleggen) Is het aangetoond?

**c.** (uitleggen) B kost de webwinkel drie dagen werk en een duurder abonnement. Het verschil is 2 procentpunt. Welke vraag moet het team nog beantwoorden voor ze B kiezen? Noem er twee.

## Opdracht 6: sneller klaar

Draai opdracht 2a vijf keer en schrijf de vijf uitvoeren op: ........ ........ ........ ........ ........

**a.** Wat is de kleinste en de grootste?

**b.** (uitleggen) Zet `RONDES = 100` en draai nog vijf keer. Wat gebeurt er met het verschil tussen de uitvoeren? Waarom?

## Zelfcheck

- Ik kan uitleggen waarom A 4 en B 7 van 10 toeval kan zijn bij twee gelijke knoppen.
- Ik kan een toevalskans in een zin omzetten: "toeval geeft zo'n verschil in ... van de rondes".
- Ik weet het verschil tussen "niet aangetoond" en "gelijk".
