# Antwoorden R2.1: Een epidemie simuleren

## Opdracht 1

**a.** (T1) Persoon 1 ontmoet 3 (gezond): worp 0,35 is kleiner dan 0,4, dus 3 wordt besmet. Persoon 1 gooit voor herstel: 0,80 is niet kleiner dan 0,25, dus 1 blijft besmet. Persoon 4 ontmoet 5 (hersteld): er gebeurt niets en er is geen worp nodig. Persoon 4 gooit voor herstel: 0,10 is kleiner dan 0,25, dus 4 herstelt.

| nummer | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **gisteren** | V | B | V | V | B | H |
| **nieuw** | V | B | V | B | H | H |

**b.** (T2) 0,35: besmetting van 3 door 1. 0,80: herstel van 1. 0,10: herstel van 4. **0,60 blijft over.** Bij de ontmoeting met 5 is geen worp nodig: 5 is hersteld, en in de code staat `toestand[ander] == "V" and random.random() < KANS`; de tweede helft wordt alleen bekeken als de eerste waar is. Een leerling die 0,10 gebruikt voor de ontmoeting met 5, laat een hersteld persoon weer besmet worden (0,10 is kleiner dan 0,4): fout, kijk naar de pijlen in het schema. Dat levert dan ook een andere rij "nieuw" op.

**c.** (I) Nee. De code leest uit `toestand` (gisteren), niet uit `nieuw`: de regel `if toestand[i] == "B":` kijkt naar de toestand van gisteren, waarin 3 nog gezond was. 3 besmet vandaag niemand.

Veelgemaakte fouten: bij a 5 laten besmetten; 1 laten herstellen omdat 0,80 "groot" is; bij c "ja, want hij is besmet".

## Opdracht 2

**a.** (T1) Vrij. Goede voorspellingen liggen tussen 1 en 4.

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

Aantal runs dat niet op gang kwam: **2** (seed 3 en 7). Een leerling met andere getallen heeft waarschijnlijk iets veranderd in het bestand, of de Python-versie is oud: de reeks van `random.random()` is gelijk gebleven, `random.randrange` hoeft dat niet te zijn (zie lesplan, Materiaal). Laat een leerling met andere getallen het bestand opnieuw openen.

**c.** (T1) De runs die wel op gang komen, lijken op elkaar: piek rond 25 tot 35 mensen, bijna iedereen ziek geweest (90 tot 98 van de 100). De runs die niet op gang komen: piek 1, bijna niemand ziek geweest (1 of 2 mensen).

## Opdracht 3 (havo)

**a.** (T1) Uitvoer met `CONTACTEN = 2`:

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

**b.** (T1) **6** van de 10 komen niet op gang (bij 4 contacten waren het er 2). Goede voorspelling: "vaker mislukt".

**c.** (T1) Lager. De piek is ongeveer 13 tot 16 in plaats van 25 tot 35, en minder mensen zijn ziek geweest (39 tot 82 in plaats van 90 tot 98).

**d.** (I) Het is toeval: met weinig contacten besmet iemand soms toch twee of drie anderen vlak na elkaar, voordat hij herstelt. Dat is een kleine kans, maar bij veel runs of veel mensen komt het voor. Een goed antwoord noemt toeval of "geluk" en de eerste dagen.

## Opdracht 4 (vwo)

**a.** (T1) R₀ = CONTACTEN × 0,15 × 5.

| CONTACTEN | R₀ |
| --- | --- |
| 1 | 0,75 |
| 2 | 1,5 |
| 4 | 3 |
| 8 | 6 |

**b.** (T1) 1 contact: uitvoer per seed (piek, ziek geweest) is 1: 1 en 2; 2: 2 en 2; 3: 1 en 1; 4: 1 en 1; 5: 2 en 2; 6: 1 en 2; 7: 10 en 45; 8: 1 en 1; 9: 1 en 1; 10: 2 en 2, dus **9** van de 10 komen niet op gang (alleen seed 7). 8 contacten: **1** van de 10 komt niet op gang (seed 2, met 2 mensen ziek geweest). Dit past bij R₀: onder 1 sterft het meestal uit, ver boven 1 komt het meestal op gang.

**c.** (I) R₀ is een gemiddelde. Onder 1 gemiddeld is een uitbraak nog steeds mogelijk als een besmette per toeval meer mensen besmet dan gemiddeld, en die weer. Boven 1 kan het ook misgaan: als de eerste besmette per toeval nog niemand of maar één iemand besmet voordat hij herstelt, en die ene weer niemand. Het gaat om kans: R₀ vertelt wat gemiddeld gebeurt, niet wat in één run gebeurt.

**d.** (T2) Veel runs draaien en daarvan het gemiddelde nemen (en kijken hoeveel runs niet op gang komen). Dat is het idee uit R1.4.

R₀ (basisreproductiegetal) is het gemiddelde aantal nieuwe besmettingen door één besmette persoon in een bevolking waarin iedereen vatbaar is. De formule hierboven is een benadering voor dit model. Bron: H. Heesterbeek, "Het modelleren van besmettelijke ziekten in gestructureerde populaties", Infectieziekten-Bulletin 4(2), RIVM, 1993.

## Opdracht 5

(T2) Uitvoer bij `HERSTEL = 0.1`: `57 100; 64 100; 1 2; 42 100; 57 100; 51 100; 1 1; 68 100; 45 99; 49 99` (piek en ziek geweest per seed 1 tot en met 10). De piek wordt veel hoger (42 tot 68 in plaats van 24 tot 36) en bijna iedereen is ziek geweest (99 of 100): mensen blijven langer besmet en besmetten dus meer mensen. De seeds 3 en 7 komen nog steeds niet op gang: toeval, vroeg in de run. Met 10 runs kun je niet zien of de kans daarop kleiner is geworden; daarvoor heb je veel meer runs nodig.

## Exit-ticket

1. (R) Vatbaar (gezond), besmet, hersteld (doel 1). Veelgemaakte antwoorden: gezond, ziek, dood (de dood zit niet in het model) en de Engelse letters S, I en R zonder de woorden.
2. (T1) Niets: 0,31 is niet kleiner dan 0,15, dus de gezonde blijft gezond (doel 2). Wie "besmet" zegt, gebruikt de worp omgekeerd. Wie "hij herstelt" zegt, haalt de kans op besmetting en de kans op herstel door elkaar.
3. (I) Toeval: soms komt de epidemie niet op gang en soms wel. Je ziet het patroon pas als je vaak draait (doel 3). Veelgemaakte antwoorden: "één run is te kort" (zegt niet waarom) en "je moet de seed veranderen" (de seed maakt een run herhaalbaar, maar niet representatief).
4. Vrij antwoord, geen label.
