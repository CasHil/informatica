# Werkblad G1.3: Het handelsreizigersprobleem

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een handelsreiziger moet langs alle steden en weer terug naar de stad waar hij begon, en wil zo weinig mogelijk kilometers rijden. Dat is een **rondreis**. Een computer bekijkt **10⁹ rondreizen per seconde**. Een dag is 86 400 seconden, dus 8,64 · 10¹³ rondreizen. Het aantal rondreizen bij n steden is **(n − 1)! / 2**, waarbij n! = n · (n − 1) · … · 2 · 1.

## Opdracht 0: de kortste rondreis (tweetallen)

Afstanden in kilometers (niet op schaal getekend):

| | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| **A** | | 11 | 9 | 3 | 12 |
| **B** | 11 | | 4 | 6 | 13 |
| **C** | 9 | 4 | | 13 | 12 |
| **D** | 3 | 6 | 13 | | 3 |
| **E** | 12 | 13 | 12 | 3 | |

Begin en eindig in A. Schrijf elke rondreis op die je probeert, met de lengte. Zoek de kortste.

| rondreis | lengte | rondreis | lengte |
| --- | --- | --- | --- |
| A, ... , A | | A, ... , A | |
| A, ... , A | | A, ... , A | |
| A, ... , A | | A, ... , A | |
| A, ... , A | | A, ... , A | |
| A, ... , A | | A, ... , A | |
| A, ... , A | | A, ... , A | |

Kortste rondreis die jullie vonden: ............................  lengte: ........

Hoeveel rondreizen denken jullie dat er zijn? ........

## Opdracht 1: rondreizen tellen (samen)

Reken uit met (n − 1)! / 2.

**a. (ik doe)** 6 steden: 5 · 4 · 3 · 2 · 1 = 120, gedeeld door 2 is ........

**b. (wij doen)** 8 steden: ........

**c. (jij doet)** 9 steden: ........

## Opdracht 2: past alles proberen in een dag?

Hulp bij het rekenen: 11! = 39 916 800, 13! = 6 227 020 800, 16! = 20 922 789 888 000, 17! = 355 687 428 096 000.

| | steden | rondreizen | tijd bij 10⁹ per seconde | binnen een dag? |
| --- | --- | --- | --- | --- |
| **a** | 12 | | | |
| **b** | 14 | | | |
| **c** | 18 | | | |

**d. (huiswerk)** Tot hoeveel steden is alles proberen nog haalbaar binnen een dag? Reken ook de volgende stad door.

## Opdracht 3: nakijken en vinden

Gebruik de afstandentabel van opdracht 0.

**a.** Bereken de lengte van A, D, E, C, B, A: ........ + ........ + ........ + ........ + ........ = ........

**b.** Bereken de lengte van A, C, E, B, D, A: ........

**c.** Bereken de lengte van A, C, B, E, D, A: ........ Welke van de drie rondreizen is de kortste? Kun je nu zeker weten dat dit de kortste van alle is? Wat moet je daarvoor doen, en hoeveel optellingen zijn dat?

**d. (huiswerk)** Hoeveel optellingen kost het om één rondreis langs 20 steden na te kijken? Hoeveel rondreizen zijn er in totaal bij 20 steden? (Zie ook de slide uit de les.)

## Opdracht 4: een snellere computer (havo)

Hulp: 18! = 6 402 373 705 728 000, 19! = 121 645 100 408 832 000, 20! = 2 432 902 008 176 640 000.

**a.** Je koopt een computer die 1000 keer sneller is: 10¹² rondreizen per seconde, dus 8,64 · 10¹⁶ rondreizen in een dag. Tot hoeveel steden is alles proberen nu haalbaar? Hoeveel steden erbij vergeleken met opdracht 2d?

**b. (huiswerk)** In les G1.1 kwam er bij 2ⁿ en een 1000 keer snellere computer 10 bij n. Hier minder. Leg uit waarom: hoeveel keer zo groot wordt het aantal rondreizen als je één stad toevoegt bij 20 steden, en hoeveel bij 2ⁿ?

**c. (huiswerk)** Een computer is een miljoen keer sneller (8,64 · 10¹⁹ rondreizen per dag). Tot hoeveel steden is alles proberen nu haalbaar? Hulp: 20! is 2,43 · 10¹⁸ en 21! is 5,11 · 10¹⁹.

## Opdracht 5: een slimmere methode (vwo)

Er bestaat een methode die ongeveer n² · 2ⁿ stappen kost, in plaats van (n − 1)! / 2.

**a.** Vul de tabel in. Rond af op twee cijfers. Hoe lang duurt n = 30 bij 10⁹ stappen per seconde?

| steden | alles proberen: (n − 1)! / 2 | slimmere methode: n² · 2ⁿ |
| --- | --- | --- |
| 10 | 181 440 | |
| 20 | 6,1 · 10¹⁶ | |
| 30 | 4,4 · 10³⁰ | |

**b. (huiswerk)** Hoe lang duurt de slimmere methode bij 60 steden? Is dat haalbaar? Wat zegt dit over het woord "snelle methode"?

**c. (huiswerk)** Laat zien dat n! vanaf n = 25 groter is dan 10ⁿ (rekenmachine: 24! en 25!). Leg uit waarom n! vroeg of laat groter wordt dan cⁿ, voor elk getal c.

## Opdracht 6: alle rondreizen proberen in Python (huiswerk, beide routes)

Open `rondreis.py`. Het programma probeert alle volgordes van n steden met stad 0 als start, en meet hoe lang dat duurt.

**a.** (traceren) Voorspel: hoeveel volgordes probeert het bij n = 10? Hoeveel keer zoveel tijd verwacht je dan ten opzichte van n = 9?

**b.** (traceren) Draai het programma en vul de tabel in.

| n | 8 | 9 | 10 |
| --- | --- | --- | --- |
| geprobeerd | | | |
| seconden | | | |

**c.** (uitleggen) Deel de tijd van n = 10 door de tijd van n = 9. Klopt dat ongeveer met je voorspelling?

**d.** (uitleggen) Het programma probeert (n − 1)! volgordes, maar er zijn (n − 1)! / 2 rondreizen. Wat probeert het programma dubbel?

**e.** (uitleggen) Schat hoe lang n = 13 zou duren, met de tijd van n = 10 en het aantal keer dat je erbij krijgt per stad. Probeer het niet echt.
