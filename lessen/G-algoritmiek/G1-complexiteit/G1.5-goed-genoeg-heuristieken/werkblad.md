# Werkblad G1.5: Heuristieken: snel een oplossing die goed genoeg is

Naam: ______________________  Klas: __________

**Dit leer je.** Je vindt snel een goede oplossing, ook als alles proberen te lang duurt.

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

**b.** Neem steeds het voorwerp met de meeste punten per kilo dat nog past. Schrijf de voorwerpen op: ........................................

**c.** Tel je rugzak op: ........ kilo en ........ punten.

> **Zo reken je uit hoe goed een uitkomst is.** Bij de rugzak zijn meer punten beter: uitkomst ÷ beste = hoeveel procent **van** het beste. Bij een ronde is korter beter: (uitkomst − beste) ÷ beste = hoeveel procent **langer** dan het beste.

**d.** De beste rugzak heeft 30 punten. Reken uit hoeveel procent van het beste jij hebt: ........

## Opdracht 3: de gulzige regel vanaf E

Een regel die steeds de beste stap van dit moment kiest, heet een **gulzige regel**.

**a.** Begin in E en ga steeds naar de dichtstbijzijnde stad waar je nog niet was. Schrijf de route op: E, ......................................, E

**b.** Tel de lengte op, met de terugweg naar E: ........

**c.** De beste ronde is 21,8. Reken uit hoeveel procent langer jouw ronde is: ........

Een klasgenoot begint in H en komt uit op de route H, D, A, C, B, F, I, E, G, en terug naar H.

**d.** Tel de lengte van die ronde op: ........

**e.** Reken uit hoeveel procent langer die ronde is dan de beste: ........

## Opdracht 4: van het beste of langer dan het beste?

**a.** Vul de laatste kolom in. Schrijf een percentage met “van het beste” of “langer”.

| Probleem | Regel | Uitkomst | Beste | Procent van het beste of procent langer? |
| --- | --- | --- | --- | --- |
| rugzak | meeste punten eerst | 24 punten | 30 punten | |
| negen steden | gulzig vanaf A | 28,3 | 21,8 | |

**b.** Bij 20 steden kan niemand alle rondes proberen. Je weet de beste dus niet. Hoe kun je dan toch zeggen hoe goed je route is? Schrijf een of twee zinnen.

## Opdracht 5: kruisingen weghalen

Teken de route van je klasgenoot uit opdracht 3 (H, D, A, C, B, F, I, E, G) op de kaart.

**a.** De kanten C–B en G–H kruisen. Haal ze weg en keer het stuk ertussen om. Voorbeeld: de route is A, B, C, D, E, F. De kanten B–C en E–F kruisen. Zet het stuk C, D, E andersom: E, D, C. De nieuwe route is A, B, E, D, C, F. Schrijf de nieuwe route op: ........................................

**b.** Tel de lengte van de nieuwe route op: ........

**c.** In de nieuwe route kruisen E–I en F–B. Haal ook die kruising weg. Schrijf de route en de lengte op: ........................................

**d.** Kijk of er nu nog kanten kruisen. Schrijf ja of nee: ........

**e.** Reken uit hoeveel procent langer dan de beste (21,8) deze route is: ........

**f.** Schrijf in één zin wat dit zegt over een route zonder kruisingen.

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

**d.** Leg uit hoe je dit idee gebruikt bij 20 steden, zonder alle rondes te proberen.

**e.** (extra) Kun je één stad zo verplaatsen dat de gulzige regel vanaf élke stad te lang uitkomt? Verander de coördinaten in het programma. Schrijf de stad en haar nieuwe plek op.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek in de tabel de rij van de stad waar je bent. Ga naar de kolom van de volgende stad.
- **Opdracht 1, hint 2.** Begin je som zo: A naar je eerste stad. Tel daarna elke stap erbij.
- **Opdracht 2, hint 1.** Zet eerst een nummer bij elk voorwerp: 1 voor de meeste punten per kilo.
- **Opdracht 2, hint 2.** De camera gaat als eerste. Hoeveel kilo is er dan nog over?
- **Opdracht 3, hint 1.** Kijk in de rij van E. Welke stad heeft het kleinste getal?
- **Opdracht 3, hint 2.** Streep na elke stap de stad weg waar je vandaan komt. Zoek verder in de rij van de stad waar je nu bent.
- **Opdracht 4, hint 1.** Lees het kader bij opdracht 2. Zijn bij dit probleem meer of minder beter?
- **Opdracht 4, hint 2.** Je kent de beste niet. Met welke andere routes kun je wel vergelijken?
- **Opdracht 5, hint 1.** Zoek in je route de twee kanten die kruisen. Welke steden liggen ertussen?
- **Opdracht 5, hint 2.** Kijk naar het voorbeeld bij a: welk stuk blijft daar gelijk, en welk stuk staat andersom?
- **Opdracht 6, hint 1.** Reken eerst voor X, Y en Z de punten per kilo uit.
- **Opdracht 6, hint 2.** Bij d en e deel je het aantal stappen door 10⁹. Dan heb je seconden.
- **Opdracht 7, hint 1.** Kijk hoe regel 66 en 67 de route vanaf A maken en printen.
- **Opdracht 7, hint 2.** Zet in je lus `route = gulzige_route(begin)`. Print daarna `begin` en de lengte.
