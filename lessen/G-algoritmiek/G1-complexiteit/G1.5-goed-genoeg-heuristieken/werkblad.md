# Werkblad G1.5: Heuristieken: snel een oplossing die goed genoeg is

Naam: ______________________  Klas: __________

Bij opdracht 1, 3 en 5 gebruik je de kaart en de afstandstabel. Een rekenmachine mag.

![De kaart met negen steden](kaart.svg)

**Afstandstabel** (één hokje is één afstandseenheid op de kaart)

| | A | B | C | D | E | F | G | H | I |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **A** |  | 4,1 | 1,0 | 3,2 | 5,7 | 5,1 | 5,0 | 3,6 | 6,4 |
| **B** | 4,1 |  | 4,0 | 5,0 | 3,0 | 2,2 | 3,2 | 4,5 | 5,1 |
| **C** | 1,0 | 4,0 |  | 4,1 | 5,0 | 5,4 | 4,2 | 4,5 | 7,1 |
| **D** | 3,2 | 5,0 | 4,1 |  | 7,6 | 4,5 | 7,3 | 1,0 | 4,1 |
| **E** | 5,7 | 3,0 | 5,0 | 7,6 |  | 5,1 | 1,0 | 7,3 | 8,1 |
| **F** | 5,1 | 2,2 | 5,4 | 4,5 | 5,1 |  | 5,4 | 3,6 | 3,0 |
| **G** | 5,0 | 3,2 | 4,2 | 7,3 | 1,0 | 5,4 |  | 7,1 | 8,2 |
| **H** | 3,6 | 4,5 | 4,5 | 1,0 | 7,3 | 3,6 | 7,1 |  | 3,2 |
| **I** | 6,4 | 5,1 | 7,1 | 4,1 | 8,1 | 3,0 | 8,2 | 3,2 |  |

De lengte van een ronde is de som van de afstanden, met de terugweg naar de eerste stad erbij. Een verschil van 0,1 of 0,2 door afronden is niet erg.

## Opdracht 1: zoek een korte ronde

Begin en eindig in A. Bezoek elke stad één keer. Je hebt twee minuten.

**a.** Schrijf je route op: A, ......................................, A

**b.** Hoe lang is je ronde? ................

## Opdracht 2: de rugzak op punten per kilo

De rugzak uit de vorige les mag hoogstens 10 kilo wegen.

| voorwerp | kilo | punten | punten per kilo |
| --- | --- | --- | --- |
| tent | 4 | 9 | |
| slaapzak | 3 | 7 | |
| kookset | 2 | 5 | |
| eten | 3 | 8 | |
| waterfles | 2 | 6 | |
| regenjas | 1 | 4 | |
| camera | 1 | 5 | |
| boek | 2 | 3 | |

**a.** Vul de laatste kolom in: punten gedeeld door kilo, op twee decimalen.

**b.** Neem steeds het voorwerp met de meeste punten per kilo, zolang het nog past. Welke voorwerpen neem je mee?

**c.** Hoeveel kilo en hoeveel punten heeft je rugzak?

> **Zo reken je uit hoe goed een uitkomst is.** Bij de rugzak zijn meer punten beter: uitkomst ÷ beste = hoeveel procent **van** het beste. Bij een ronde is korter beter: (uitkomst − beste) ÷ beste = hoeveel procent **langer** dan het beste.

**d.** De beste rugzak heeft 30 punten. Hoeveel procent van het beste heb jij?

## Opdracht 3: de gulzige regel vanaf E

Een regel die steeds de beste stap van dit moment kiest, heet een **gulzige regel**.

**a.** Begin in E en ga steeds naar de dichtstbijzijnde stad waar je nog niet was. Schrijf de route op.

**b.** Hoe lang is de ronde, met de terugweg naar E?

**c.** De beste ronde is 21,8. Hoeveel procent langer is jouw ronde?

Een klasgenoot begint in H en komt uit op de route H, D, A, C, B, F, I, E, G, en terug naar H.

**d.** Hoe lang is die ronde?

**e.** Hoeveel procent langer is die ronde dan de beste?

## Opdracht 4: van het beste of langer dan het beste?

**a.** Vul de laatste kolom in.

| Probleem | Regel | Uitkomst | Beste | Procent van het beste of procent langer? |
| --- | --- | --- | --- | --- |
| rugzak | meeste punten eerst | 24 punten | 30 punten | |
| negen steden | gulzig vanaf A | 28,3 | 21,8 | |

**b.** Bij 20 steden kan niemand alle rondes proberen. Je weet de beste dus niet. Hoe kun je dan toch iets zeggen over hoe goed je route is?

## Opdracht 5: kruisingen weghalen

Teken de route van je klasgenoot uit opdracht 3 (H, D, A, C, B, F, I, E, G) op de kaart.

**a.** De kanten C–B en G–H kruisen. Haal ze weg en keer het stuk ertussen om. Voorbeeld: kruisen in A, B, C, D, E, F de kanten B–C en E–F, dan keer je C, D, E om en krijg je A, B, E, D, C, F. Schrijf de nieuwe route op.

**b.** Hoe lang is de nieuwe route?

**c.** In de nieuwe route kruisen E–I en F–B. Haal ook die kruising weg. Schrijf de route en de lengte op.

**d.** Kruisen er nu nog kanten?

**e.** Hoeveel procent langer dan de beste (21,8) is deze route?

**f.** Wat zegt dit over een route zonder kruisingen?

## Opdracht 6: wanneer gaat gulzig mis? (vwo)

De rugzak mag 10 kilo wegen. Voorwerp X weegt 6 kilo en is 10 punten waard. Y en Z wegen elk 5 kilo en zijn elk 8 punten waard.

**a.** Welke rugzak geeft de regel "meeste punten per kilo"?

**b.** Wat is de beste rugzak?

**c.** Hoeveel procent van het beste haalt de regel?

**d.** De gulzige regel bekijkt bij 1000 steden ongeveer 1000 × 1000 afstanden. Een computer doet 10⁹ stappen per seconde. Hoe lang duurt dat?

**e.** Alle rondes proberen bij 25 steden zijn ongeveer 3,1 × 10²³ rondes. Hoeveel jaar kost dat bij 10⁹ rondes per seconde? Reken met 3 × 10⁷ seconden per jaar.

## Opdracht 7: alle beginsteden in Python

Je docent geeft je het bestand `rondes.py`. Open het in je programmeeromgeving. Het programma maakt de gulzige route vanaf A, probeert alle rondes en vergelijkt de twee.

**a.** Lees regels 66 tot en met 70. Welke drie getallen verwacht je op het scherm? Draai daarna het programma en vergelijk met je voorspelling.

**b.** Zet onderaan een lus `for begin in steden:` die vanaf elke stad de gulzige route maakt en de lengte print. Welke beginstad geeft de kortste ronde?

**c.** Bij hoeveel beginsteden is de gulzige ronde even kort als de beste?

**d.** Hoe kun je dit idee gebruiken bij 20 steden, zonder alle rondes te proberen?
