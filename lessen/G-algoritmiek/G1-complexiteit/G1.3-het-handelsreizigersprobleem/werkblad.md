# Werkblad G1.3: Het handelsreizigersprobleem: de kortste rondreis

Naam: ............................................  Klas: ..............

**Dit leer je.** Je telt alle mogelijke rondreizen en rekent uit of een computer ze kan proberen.

Je mag bij alle opdrachten een rekenmachine gebruiken.

## Opdracht 0: de kortste rondreis

Werk samen met je buur. Dit zijn de afstanden in kilometers:

| | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| **A** | | 11 | 9 | 3 | 12 |
| **B** | 11 | | 4 | 6 | 13 |
| **C** | 9 | 4 | | 13 | 12 |
| **D** | 3 | 6 | 13 | | 3 |
| **E** | 12 | 13 | 12 | 3 | |

**a.** Zoek de kortste rondreis. Begin en eindig in A. Schrijf elke rondreis op die je probeert, met de lengte.

| rondreis | lengte | rondreis | lengte |
| --- | --- | --- | --- |
| A, ... , A | | A, ... , A | |
| A, ... , A | | A, ... , A | |
| A, ... , A | | A, ... , A | |
| A, ... , A | | A, ... , A | |
| A, ... , A | | A, ... , A | |
| A, ... , A | | A, ... , A | |

Kortste rondreis: ............................  lengte: ........

**b.** Hoeveel rondreizen zijn er, denk je? ........

> **Wat je nodig hebt.** Een **rondreis** gaat langs alle steden en weer terug naar de stad waar je begon. Bij n steden zijn er **(n − 1)! / 2** rondreizen. Hierin is n! (spreek uit: n faculteit) het product n · (n − 1) · … · 2 · 1. Een computer bekijkt 10⁹ rondreizen per seconde. Een dag is 86 400 seconden, dus 8,64 · 10¹³ rondreizen.

## Opdracht 1: rondreizen tellen

Reken het aantal rondreizen uit met (n − 1)! / 2.

**a.** 6 steden: ........

**b.** 8 steden: ........

**c.** 9 steden: ........

## Opdracht 2: past alles proberen in een dag?

Hulp: 11! = 39 916 800, 13! = 6 227 020 800, 16! = 20 922 789 888 000 en 17! = 355 687 428 096 000.

**a.** Vul de tabel in.

| steden | rondreizen | tijd bij 10⁹ per seconde | binnen een dag? |
| --- | --- | --- | --- |
| 12 | | | |
| 14 | | | |
| 18 | | | |

**b.** Tot hoeveel steden is alles proberen binnen een dag klaar? ........ steden

## Opdracht 3: nakijken en vinden

Gebruik de afstanden van opdracht 0.

**a.** Bereken de lengte van A, D, E, C, B, A: ........ + ........ + ........ + ........ + ........ = ........

**b.** Bereken de lengte van A, C, E, B, D, A: ........

**c.** Bereken de lengte van A, C, B, E, D, A: ........

**d.** Weet je nu zeker welke rondreis de kortste van alle is? Leg uit wat je daarvoor moet doen, en hoeveel optellingen dat kost.

**e.** Hoeveel optellingen kost het om één rondreis langs 20 steden na te kijken? En hoeveel rondreizen zijn er bij 20 steden?

## Opdracht 4: een snellere computer (havo)

Hulp: 18! = 6 402 373 705 728 000, 19! = 121 645 100 408 832 000, 20! = 2 432 902 008 176 640 000 en 21! ≈ 5,11 · 10¹⁹.

**a.** Een computer die 1000 keer sneller is, bekijkt 8,64 · 10¹⁶ rondreizen per dag. Tot hoeveel steden is alles proberen nu binnen een dag klaar? Hoeveel steden is dat meer dan in opdracht 2b? (Maak 2b eerst.)

**b.** Bij 2ⁿ geeft een 1000 keer snellere computer 10 erbij. Bij rondreizen is de winst veel kleiner. Leg uit waarom. Vergelijk daarvoor de stap van 19 naar 20 steden met één n erbij bij 2ⁿ.

**c.** Een computer is een miljoen keer sneller: 8,64 · 10¹⁹ rondreizen per dag. Tot hoeveel steden is alles proberen nu binnen een dag klaar?

## Opdracht 5: een slimmere methode (vwo)

Er bestaat een methode die ongeveer n² · 2ⁿ stappen kost, in plaats van (n − 1)! / 2.

**a.** Vul de tabel in. Rond af op twee cijfers.

| steden | alles proberen: (n − 1)! / 2 | slimmere methode: n² · 2ⁿ |
| --- | --- | --- |
| 10 | 181 440 | |
| 20 | 6,1 · 10¹⁶ | |
| 30 | 4,4 · 10³⁰ | |

**b.** Hoe lang doet de slimmere methode over 30 steden, bij 10⁹ stappen per seconde?

**c.** Hoe lang doet de slimmere methode over 60 steden? Is dat haalbaar?

**d.** Is de slimmere methode een snelle methode, dus polynomiaal? Leg uit.

**e.** Laat met je rekenmachine zien dat 24! kleiner is dan 10²⁴ en 25! groter dan 10²⁵.

**f.** Leg uit waarom n! vroeg of laat groter wordt dan cⁿ, voor elk getal c.

## Opdracht 6: alle rondreizen proberen in Python

Je docent geeft je het bestand `rondreis.py`. Open het in je programmeeromgeving. Het programma probeert alle volgordes van n steden met stad 0 als start, en meet hoe lang dat duurt. `permutations` geeft alle volgordes van een rij. Per n print het n, het aantal geprobeerde volgordes, de kortste lengte en de seconden.

**a.** Hoeveel volgordes probeert het programma bij n = 10? En hoeveel keer zo lang duurt n = 10 als n = 9, denk je?

**b.** Draai het programma en vul de tabel in.

| n | 8 | 9 | 10 |
| --- | --- | --- | --- |
| geprobeerd | | | |
| seconden | | | |

**c.** Deel de tijd van n = 10 door de tijd van n = 9. Klopt dat ongeveer met je voorspelling?

**d.** Het programma probeert (n − 1)! volgordes, maar er zijn (n − 1)! / 2 rondreizen. Wat probeert het programma dubbel?

**e.** Schat hoe lang n = 13 zou duren. Draai n = 13 niet echt.

**f.** (extra) Stel dat heen en terug niet even ver zijn, door eenrichtingsstraten. Hoeveel rondreizen zijn er dan bij 10 steden? Doet het programma dan nog iets dubbel?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 0, hint 1.** Kies eerst de eerste stad na A. Zet daarna de andere drie in elke volgorde.
- **Opdracht 0, hint 2.** Probeer eerst alle rondreizen die met A, B beginnen. Dat zijn er zes.
- **Opdracht 1, hint 1.** Welke stad ligt vast? Hoeveel keuzes heb je daarna?
- **Opdracht 1, hint 2.** Bij a reken je eerst 5 · 4 · 3 · 2 · 1 uit.
- **Opdracht 2, hint 1.** Bij 12 steden gebruik je 11!. Deel dat door 2.
- **Opdracht 2, hint 2.** Deel het aantal rondreizen door 10⁹. Dat is de tijd in seconden.
- **Opdracht 3, hint 1.** Zoek elk stukje van de rondreis op in de tabel van opdracht 0.
- **Opdracht 3, hint 2.** Bij d: je hebt drie rondreizen bekeken. Hoeveel zijn er in totaal?
- **Opdracht 4, hint 1.** Reken per aantal steden (n − 1)! / 2 uit en vergelijk met 8,64 · 10¹⁶.
- **Opdracht 4, hint 2.** Bij b: hoeveel keer zo groot is 19! als 18!?
- **Opdracht 5, hint 1.** Bij a met 10 steden reken je 10 · 10 · 2¹⁰ uit.
- **Opdracht 5, hint 2.** Bij f: met welk getal vermenigvuldig je om van n! naar (n + 1)! te gaan?
- **Opdracht 6, hint 1.** Bij a: het programma houdt stad 0 vast. Hoeveel volgordes hebben de andere negen?
- **Opdracht 6, hint 2.** Bij e: van 10 naar 13 steden doe je 10 · 11 · 12 keer zoveel werk.
