# Antwoorden R2.7: Rekenfouten die oplopen

Alle uitkomsten zijn met `python3` (3.13) gecontroleerd.

## Exit-ticket

1. (T1) Schrijf de regel die de afwijking van `som` ten opzichte van 100000.0 uitrekent. Doel 1. Goed: `abs(som - 100000.0)`. Veelgemaakte fouten: `som - 100000.0` zonder `abs` (kan negatief zijn), of `som == 100000.0` (een vergelijking, geen afwijking).
2. (T2) Waarom draait `while t < 0.8` met tijdstap 0,1 negen keer? Doel 2. Goed: de som rondt elke stap af en na 8 stappen is `t` 0.7999999999999999, kleiner dan 0,8. Veelgemaakte fouten: "kommagetallen zijn onnauwkeurig" (het oplopen ontbreekt), of "acht keer, want 0,8 gedeeld door 0,1" (rekent op papier).
3. (T2) Herschrijf die lus met een stapteller. Doel 3. Goed: `for stap in range(round(0.8 / 0.1))` met `t = (stap + 1) * 0.1`. Veelgemaakte fouten: `int` in plaats van `round` (kapt af), of `while t != 0.8` (de lus stopt dan niet).

## Opdracht 1

**a.** (T1) Stap 9 geeft 0.8999999999999999. Na stap 8 is `t` 0.7999999999999999 en dat is kleiner dan 0.8, dus er komt een negende ronde. Na stap 9 is `t < 0.8` niet meer waar. De lus draait **9** keer (op papier 8).

**b.** (T1) Na stap 9 is `t` 0.8999999999999999: kleiner dan 0.9, dus er komt een tiende ronde. Na stap 10 is `t` 0.9999999999999999: niet kleiner dan 0.9. De lus draait **10** keer (op papier 9).

**c.** (T1) Stap 5 geeft precies 0.5, dus de lus stopt na **5** ronden. Dat is wat je op papier verwacht. Het gaat dus soms goed: je weet het alleen niet van tevoren.

## Opdracht 2

**a.** (T1) De afwijking is niet nul: som is 9.99999999999998 en `abs(som - 10.0)` is ongeveer 1.95e-14. Wie 0 voorspelt, rekent met papiergetallen.

**b.** (T1)

| aantal stappen | som | afwijking |
| --- | --- | --- |
| 100 | 9.99999999999998 | 1.9539925233402755e-14 |
| 10 000 | 1000.0000000001588 | 1.588205122970976e-10 |
| 1 000 000 | 100000.00000133288 | 1.3328826753422618e-06 |

**c.** (T2) Van 100 naar 10 000 stappen (100 keer zoveel): de afwijking gaat van 2e-14 naar 1,6e-10, dat is ongeveer 8000 keer zoveel. Van 10 000 naar 1 000 000: van 1,6e-10 naar 1,3e-6, ongeveer 8400 keer zoveel. Dat klopt met de regel: 100 keer zoveel stappen is twee keer honderd keer, dus ongeveer 10 000 keer zoveel (hier 8000 tot 9000). De regel is een ruwe vuistregel, geen wet: de factor schommelt.

**d.** (T2) Voorspelling ongeveer 1e-2: van 1 miljoen naar 100 miljoen stappen is 100 keer zoveel stappen, dus ongeveer 10 000 keer zoveel fout, en 1,3e-6 keer 10 000 is ongeveer 1e-2. Uitkomst: som 9999999.98112945, afwijking 0.01887... (1,9e-2). Met 100 000 000 stappen duurt het enkele seconden.

## Opdracht 3

**a.** (T2) Uitvoer:

```text
0.8 9 verwacht 8
0.9 10 verwacht 9
1.0 11 verwacht 10
1.1 12 verwacht 11
```

Alleen deze vier grenzen gaan fout. Bij de andere zestien klopt het toevallig. Dat hoort bij het idee: de fout is er alleen bij sommige grenzen, dus je ziet hem bij een paar tests niet.

**b.** (T2) Er wordt niets geprint. `round(grens / 0.1)` geeft altijd het juiste hele getal, ook als `grens / 0.1` net onder of boven het hele getal zit (bijvoorbeeld 2.9999999999999996 voor 0.3). Een geheel getal telt zonder afrondfout.

**c.** (I) Bij `t != 1.0` wordt `t` na stap 10 geen 1.0 (0.9999999999999999) en na stap 11 geen 1.0 (1.0999999999999999): `t` slaat 1.0 over, dus `t != 1.0` blijft waar en de lus stopt nooit. Met de noodrem `ronden < 20` stopt de lus na 20 ronden. Een `while t != grens` is dus gevaarlijk bij kommagetallen.

## Opdracht 4

**a.** (T1) De lus doet **11** ronden. De bal is 5,39 m gevallen (5.3900000000000015 zoals Python het toont), de snelheid is 10,78 m/s.

**b.** (T2) Met `for` en `round(1.0 / dt)` is dat 10 ronden: 4,41 m (4.410000000000001). Dat is het getal uit R1.3 voor 10 stappen.

**c.** (T1) 5,39 − 4,41 = 0,98 m, dus ongeveer 1 meter. Dat is 0,98 / 4,41, ongeveer 22% van de afstand van b, door één ronde te veel. Opmerking: ook 4,41 is niet de echte 4,9 m van een vrije val: de tijdstap van 0,1 seconde geeft zelf een fout (R1.3: ongeveer 4,9 gedeeld door het aantal stappen). Dat is een andere fout dan een afrondfout, en die behandelt deze les bewust niet.

## Opdracht 5 (verdieping)

**a.** (T1) `sum([0.1] * 10)` geeft 1.0 op Python 3.12 en nieuwer, en 0.9999999999999999 op Python 3.11 en ouder. `math.fsum` geeft op alle versies 1.0. Met de lus (`som = som + x`) krijg je op elke versie 0.9999999999999999. Moraal: `fsum` rekent de fouten onderweg weg, de gewone lus niet.

**b.** (T2) Je verwacht 1e16 + 1000, dus 10000000000001000.0. Python geeft `1e+16`: elke stap van 1.0 is verloren. Een kommagetal bewaart ongeveer 16 cijfers; bij 10 000 000 000 000 000 zit het kleinste stapje al op 2, dus 1.0 erbij wordt afgerond terug naar hetzelfde getal. Bij een simulatie die kleine stappen bij een heel groot getal optelt, verdwijnen die stappen, en het resultaat lijkt dan stil te staan.

**c.** (I) `2.0 ** 53 + 1.0 == 2.0 ** 53` is `True` en `2.0 ** 52 + 1.0 == 2.0 ** 52` is `False`. Vanaf 2⁵³ (9007199254740992) gaat een stap van 1.0 verloren. Een kommagetal heeft een vast aantal kaarten (C4.3), in Python 53 binaire cijfers voor het getal zelf; boven 2⁵³ is er geen kaart meer voor een eentje op de laatste plaats.

## Opdracht 6 (huiswerk)

Uitvoer:

```text
0.5 2 2
0.25 4 4
0.2 5 5
0.1 11 10
0.05 20 20
0.02 50 50
0.01 100 100
0.001 1000 1000
```

**a.** (T1) Alleen bij dt = 0,1 (11 in plaats van 10).

**b.** (I) Een half, een kwart en een achtste zijn sommen van machten van 2: de computer bewaart ze precies, dus er is geen afrondfout om op te lopen. 0,2 gaat hier goed door toeval (0.2 + 0.2 + ... geeft precies 1.0 in vijf stappen).

**c.** (I) Nee: na dt = 0,01 is `t` 1.0000000000000007, een afwijking van 7e-16. Na 10 stappen van 0,1 was dat 1.1e-16 en daar kwam de extra ronde door. Dus de afwijking is bij 0,01 groter, maar omdat `t` er net boven 1.0 uitkomt, merk je het niet aan het aantal ronden. Meer stappen maken de fout groter, maar of het fout gaat hangt af van de kant waar hij op valt.
