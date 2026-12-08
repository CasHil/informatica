# Werkblad G1.1: Hoe hard groeit het werk?

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij alle opdrachten mag je een rekenmachine gebruiken. Een computer doet **10⁹ stappen per seconde** (1 000 000 000). Een dag heeft 86 400 seconden. Een algoritme is **haalbaar** als het binnen een dag klaar is.

Zo onderzoek je de groei van een algoritme met twee proefjes:

- **Proefje 1:** maak n twee keer zo groot (10 naar 20, en 20 naar 40). Deel elk nieuw aantal stappen door het oude. Is de factor steeds gelijk?
- **Proefje 2:** maak n maar één groter (10 naar 11). Deel het nieuwe aantal door het oude. Is de factor bij elke n dezelfde?

## Opdracht 1: de groei onderzoeken

**a. (ik doe)** Het aantal stappen van een algoritme:

| n | 10 | 11 | 20 | 40 |
| --- | --- | --- | --- | --- |
| stappen | 70 | 77 | 140 | 280 |

Factor van n = 10 naar 20: 140 / 70 = 2. Factor van 20 naar 40: 280 / 140 = 2. Factor van 10 naar 11: 77 / 70 = 1,1. Soort groei: polynomiaal (lineair).

**b. (wij doen)** Doe hetzelfde met dit algoritme.

| n | 10 | 11 | 20 | 40 |
| --- | --- | --- | --- | --- |
| stappen | 300 | 363 | 1200 | 4800 |

Factor 10 naar 20: ........  Factor 20 naar 40: ........  Factor 10 naar 11: ........

Soort groei: ............................................

**c. (jij doet)** En dit algoritme?

| n | 10 | 11 | 20 | 40 |
| --- | --- | --- | --- | --- |
| stappen | 5120 | 10 240 | 5 242 880 | 5 497 558 138 880 |

Factor 10 naar 20: ........  Factor 20 naar 40: ........  Factor 10 naar 11: ........

Soort groei, **polynomiaal** of **exponentieel**: ............................................

*Steun nodig?* Deel stap voor stap en schrijf de uitkomsten op. Bij 1b: 1200 : 300, 4800 : 1200 en 363 : 300. Bij 1c: 5 242 880 : 5120, 5 497 558 138 880 : 5 242 880 en 10 240 : 5120.

## Opdracht 2: haalbaar binnen een dag?

Een dag is 86 400 seconden. Dat zijn **86 400 · 10⁹ = 8,64 · 10¹³ stappen**. Reken per onderdeel uit hoeveel stappen het algoritme doet, hoe lang dat duurt, en of het haalbaar is.

| | algoritme | n | stappen | tijd | haalbaar? |
| --- | --- | --- | --- | --- | --- |
| **a** | n² | 1 000 000 | | | |
| **b** | n³ | 100 000 | | | |
| **c** | 2ⁿ | 40 | | | |
| **d** | 2ⁿ | 50 | | | |

**e. (huiswerk)** Algoritme X doet 1000 · n stappen. Algoritme Y doet 2ⁿ stappen. Vul de tabel in.

| n | 5 | 10 | 12 | 14 | 20 |
| --- | --- | --- | --- | --- | --- |
| X: 1000 · n | | | | | |
| Y: 2ⁿ | | | | | |

Bij kleine n lijkt Y beter. Vanaf welke n is Y toch slechter? Wat zegt dit over een tabel met alleen kleine n?

## Opdracht 3: teams en snellere computers (havo)

**a.** Jouw klas heeft 28 leerlingen. Hoeveel verschillende teams kun je maken (het lege team en het team met iedereen meegeteld)? Hoe lang duurt het om ze allemaal langs te lopen met 10⁹ teams per seconde?

**b.** Je koopt een computer die 1000 keer sneller is: 10¹² stappen per seconde. Een algoritme met 2ⁿ stappen deed bij n = 50 dertien dagen over. Hoe lang duurt het nu? En bij n = 60, waar het eerst 36 jaar kostte? Haalbaar binnen een dag?

**c. (huiswerk)** Met de gewone computer kom je met 2ⁿ stappen tot n = 46 in een dag. Tot welke n kom je met de 1000 keer snellere computer? Hoeveel n erbij is dat? Wat zegt dit over de keuze "koop een snellere computer"?

## Opdracht 4: waarom de factor constant is (vwo)

Je hebt het patroon gezien: bij n² en n³ blijft de factor bij verdubbelen gelijk, bij 2ⁿ blijft de factor bij één erbij gelijk. Hier laat je met formules zien waarom.

**a.** Een algoritme doet nᵏ stappen. Schrijf (2n)ᵏ als een getal keer nᵏ. Welke factor krijg je bij k = 2 en k = 3? Hangt de factor af van n?

**b.** Een algoritme doet 2ⁿ stappen.

1. Schrijf 2ⁿ⁺¹ als een getal keer 2ⁿ. Welke factor krijg je, en hangt die af van n?
2. Bij nᵏ geeft één erbij de factor ((n + 1) / n)ᵏ. Reken die factor uit voor k = 2 bij n = 10 en bij n = 100. Is die constant?

**c. (huiswerk)** Schrijf 2²ⁿ als een macht van 2ⁿ. Wat gebeurt er dus met het aantal stappen als je n verdubbelt? Controleer met n = 10 en n = 20.

**d. (huiswerk)** Los 2ⁿ ≤ 8,64 · 10¹³ op met log₂ (op je rekenmachine: log(x) / log(2)). Tot welke n is een algoritme met 2ⁿ stappen haalbaar binnen een dag? Klopt dit met opdracht 3c?

## Opdracht 5: een exponentiële groei die lang onschuldig lijkt (vwo, huiswerk)

Een algoritme doet 1,01ⁿ stappen. Dat is exponentieel, want n staat in de macht, maar het grondtal 1,01 is klein.

**a.** Reken 1,01ⁿ uit voor n = 100, 1000 en 2000. Zet er n² naast.

**b.** Vanaf welke n is 1,01ⁿ groter dan n²? Zoek met je rekenmachine; begin bij n = 1000 en ga in stappen van 100.

**c.** Tot welke n is 1,01ⁿ stappen haalbaar binnen een dag (8,64 · 10¹³ stappen)? Wat leer je hieruit over de keuze tussen een polynomiaal en een exponentieel algoritme?

## Opdracht 6: teams tellen in Python (huiswerk, beide routes)

Open het bestand `teams.py` in je programmeeromgeving (bijvoorbeeld Thonny). Het programma telt voor n = 12 tot en met 21 spelers de teams waarvan de scores samen hoogstens 25 zijn. Het laat zien hoeveel teams het bekijkt (2ⁿ) en hoeveel seconden het kostte.

**Let op:** zet de grens niet hoger dan n = 21. Bij n = 25 loopt het geheugen vol.

**a.** (traceren) Voorspel: hoeveel teams bekijkt het programma bij n = 20? En ongeveer hoeveel keer zo lang duurt n = 20 vergeleken met n = 19?

**b.** (traceren) Draai het programma. Schrijf de tijden voor n = 17 tot en met 21 over. Kijk ook naar de kolom `2 ** n`.

| n | 17 | 18 | 19 | 20 | 21 |
| --- | --- | --- | --- | --- | --- |
| seconden | | | | | |

**c.** (uitleggen) Deel bij elke n de tijd door de tijd van de n ervoor. Wat valt op? Waarom is het niet precies 2?

**d.** (uitleggen) Schat hoe lang n = 30 zou duren. Reken met de tijd van n = 21 en de verdubbeling per n. Is dat haalbaar? (Doe niet echt n = 30.)
