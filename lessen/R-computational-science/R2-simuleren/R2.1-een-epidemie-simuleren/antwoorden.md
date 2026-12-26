# Antwoorden R2.1: Een epidemie simuleren

Alle getallen komen uit `epidemie.py`, gedraaid met Python 3.15.

## Opdracht 1

**a.** (T1)

| nummer | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **gisteren** | V | B | V | V | B | H |
| **nieuw** | V | B | V | B | H | H |

Persoon 1 ontmoet 3 (gezond): 0,35 is kleiner dan 0,4, dus 3 wordt besmet. Persoon 1 gooit voor herstel: 0,80 is niet kleiner dan 0,25, dus 1 blijft besmet. Persoon 4 ontmoet 5 (hersteld): er gebeurt niets en er is geen worp nodig. Persoon 4 gooit voor herstel: 0,10 is kleiner dan 0,25, dus 4 herstelt.

**b.** (T2)

| worp | 0.35 | 0.80 | 0.10 | 0.60 |
| --- | --- | --- | --- | --- |
| **gebruikt voor** | 3 besmet door 1 | herstel van 1 | herstel van 4 | niet gebruikt |

**c.** (T2) 0,60 blijft over. Bij de ontmoeting van 4 met 5 is geen worp nodig, want 5 is hersteld. In `toestand[ander] == "V" and random.random() < KANS` bekijkt Python het deel na `and` alleen als het deel ervoor waar is.

**d.** (I) Nee. De regel `if toestand[i] == "B":` kijkt naar `toestand`, de toestand van gisteren. Daarin was 3 nog gezond. De nieuwe besmetting staat alleen in `nieuw`.

Veelgemaakte fouten: bij a persoon 5 laten besmetten (0,10 gebruikt voor de ontmoeting met 5, dan ook een andere rij "nieuw"); 1 laten herstellen omdat 0,80 "groot" is; bij d "ja, want hij is besmet".

## Opdracht 2

**a.** (T1) Eigen voorspelling. Tussen 1 en 4 is een goede voorspelling.

**b.** (T1)

| seed | piek | ziek geweest | niet op gang? |
| --- | --- | --- | --- |
| 1 | 32 | 98 | nee |
| 2 | 36 | 96 | nee |
| 3 | 1 | 2 | ja |
| 4 | 24 | 90 | nee |
| 5 | 33 | 95 | nee |
| 6 | 29 | 97 | nee |
| 7 | 1 | 1 | ja |
| 8 | 31 | 91 | nee |
| 9 | 32 | 92 | nee |
| 10 | 33 | 96 | nee |

**2** runs kwamen niet op gang (seed 3 en 7). Heeft een leerling andere getallen, laat hem dan het bestand opnieuw openen: waarschijnlijk is er iets veranderd. Zie ook het lesplan, Materiaal.

**c.** (T1) De runs die op gang kwamen, lijken op elkaar: een piek van 24 tot 36 mensen, en 90 tot 98 van de 100 mensen ziek geweest. De runs die niet op gang kwamen: piek 1, en maar 1 of 2 mensen ziek geweest.

## Opdracht 3 (havo)

**a.** (T1) Eigen voorspelling. Goed: minder vaak op gang, en een lagere piek.

**b.** (T1)

| seed | piek | ziek geweest | niet op gang? |
| --- | --- | --- | --- |
| 1 | 2 | 4 | ja |
| 2 | 3 | 7 | ja |
| 3 | 14 | 55 | nee |
| 4 | 1 | 1 | ja |
| 5 | 14 | 71 | nee |
| 6 | 1 | 1 | ja |
| 7 | 1 | 1 | ja |
| 8 | 3 | 4 | ja |
| 9 | 13 | 82 | nee |
| 10 | 16 | 39 | nee |

**c.** (T1) **6** van de 10 (bij 4 contacten waren het er 2).

**d.** (T1) Allebei lager. De piek is 13 tot 16 in plaats van 24 tot 36. Er zijn 39 tot 82 mensen ziek geweest in plaats van 90 tot 98.

**e.** (I) Toeval: met weinig contacten besmet iemand soms toch twee of drie anderen voordat hij herstelt. Die kans is klein, maar bij veel runs komt het voor. Een goed antwoord noemt toeval en de eerste dagen.

## Opdracht 4 (vwo)

**a.** (T1) R₀ = CONTACTEN × 0,15 × 5.

| CONTACTEN | 1 | 2 | 4 | 8 |
| --- | --- | --- | --- | --- |
| **R₀** | 0,75 | 1,5 | 3 | 6 |

**b.** (T1)

| CONTACTEN | runs niet op gang (van de 10) |
| --- | --- |
| 1 | 9 (alleen seed 7 komt op gang: piek 10, 45 ziek geweest) |
| 8 | 1 (seed 2: 2 mensen ziek geweest) |

De volledige uitvoer (seed, piek, ziek geweest) bij 1 contact: 1 1 2, 2 2 2, 3 1 1, 4 1 1, 5 2 2, 6 1 2, 7 10 45, 8 1 1, 9 1 1, 10 2 2. Bij 8 contacten: 1 54 100, 2 2 2, 3 56 100, 4 60 100, 5 63 100, 6 53 100, 7 57 100, 8 65 100, 9 61 100, 10 46 100.

**c.** (T1) Ja. Onder 1 sterft de epidemie meestal uit, ver boven 1 komt hij meestal op gang.

**d.** (I) R₀ is een gemiddelde. Onder 1 kan een besmette persoon toch toevallig meer mensen besmetten dan gemiddeld, en die weer. Boven 1 kan de eerste besmette toevallig herstellen voordat hij iemand besmet. R₀ zegt wat er gemiddeld gebeurt, niet wat er in één run gebeurt.

**e.** (T2) Veel runs draaien en het gemiddelde nemen, en tellen hoeveel runs niet op gang komen. Dat is het idee uit R1.4.

R₀ (het basisreproductiegetal) is het gemiddelde aantal nieuwe besmettingen door één besmette persoon in een bevolking waarin iedereen vatbaar is. De formule is een benadering voor dit model. Bron: H. Heesterbeek, "Het modelleren van besmettelijke ziekten in gestructureerde populaties", Infectieziekten-Bulletin 4(2), RIVM, 1993.

## Opdracht 5 (extra)

**a.** (T1) Eigen voorspelling. Goed: de piek wordt hoger.

**b.** (T2) Uitvoer (seed, piek, ziek geweest): 1 57 100, 2 64 100, 3 1 2, 4 42 100, 5 57 100, 6 51 100, 7 1 1, 8 68 100, 9 45 99, 10 49 99. De piek wordt veel hoger (42 tot 68 in plaats van 24 tot 36) en bijna iedereen is ziek geweest (99 of 100). Mensen blijven langer besmet en besmetten dus meer anderen. Seed 3 en 7 komen nog steeds niet op gang: toeval in de eerste dagen.

**c.** (I) Ongeveer `KANS = 0.075`, de helft. Dan zijn de pieken 27 tot 43. Twee keer zo lang besmet en half zo grote kans heffen elkaar ongeveer op: een besmette besmet gemiddeld evenveel mensen. De epidemie duurt wel langer per persoon.

## Exit-ticket

1. (R) Vatbaar (gezond), besmet, hersteld (doel 1). Veelgemaakte antwoorden: gezond, ziek, dood (de dood zit niet in het model), of de Engelse letters S, I en R zonder de woorden.
2. (T1) Niets: 0,31 is niet kleiner dan 0,15, dus de gezonde persoon blijft gezond (doel 2). Wie "besmet" zegt, gebruikt de worp omgekeerd. Wie "hij herstelt" zegt, haalt de kans op besmetting en de kans op herstel door elkaar.
3. (I) Toeval: soms komt de epidemie op gang en soms niet. Pas als je vaak draait, zie je het patroon (doel 3). Veelgemaakte antwoorden: "één run is te kort" (zegt niet waarom) en "je moet de seed veranderen" (een seed maakt een run herhaalbaar, maar niet representatief).
4. Eigen antwoord, zonder label.
