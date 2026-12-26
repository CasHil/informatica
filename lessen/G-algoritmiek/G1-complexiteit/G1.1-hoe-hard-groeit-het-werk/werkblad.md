# Werkblad G1.1: Hoe hard groeit het werk van een algoritme?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je rekent uit hoeveel werk een computer doet als de invoer groter wordt.

Je mag bij alle opdrachten een rekenmachine gebruiken.

> **Rekenafspraak.** Een computer doet 10⁹ stappen per seconde. Een dag heeft 86 400 seconden, dus in een dag passen 8,64 · 10¹³ stappen. Een algoritme is **haalbaar** als het binnen een dag klaar is.

## Opdracht 1: polynomiaal of exponentieel?

> **Zo onderzoek je de groei.** Proefje 1: maak n twee keer zo groot (10 naar 20, en 20 naar 40) en deel het nieuwe aantal stappen door het oude. Proefje 2: maak n één groter (10 naar 11) en deel weer.
>
> Voorbeeld: 70, 77, 140 en 280 stappen bij n = 10, 11, 20 en 40. Verdubbelen geeft 140 / 70 = 2 en 280 / 140 = 2: steeds (bijna) dezelfde factor. Eén erbij geeft 77 / 70 = 1,1. Dit is **polynomiaal**.

**a.** Bereken de factoren van dit algoritme en schrijf de soort groei op.

| n | 10 | 11 | 20 | 40 |
| --- | --- | --- | --- | --- |
| stappen | 300 | 363 | 1200 | 4800 |

Factor 10 naar 20: ........  Factor 20 naar 40: ........  Factor 10 naar 11: ........

Soort groei: ............................................

**b.** Doe hetzelfde met dit algoritme.

| n | 10 | 11 | 20 | 40 |
| --- | --- | --- | --- | --- |
| stappen | 5120 | 10 240 | 5 242 880 | 5 497 558 138 880 |

Factor 10 naar 20: ........  Factor 20 naar 40: ........  Factor 10 naar 11: ........

Soort groei: ............................................

## Opdracht 2: haalbaar binnen een dag?

**a.** Vul de tabel in. Schrijf de tijd in seconden, minuten, uren, dagen of jaren, wat het handigst is.

| algoritme | n | stappen | tijd | haalbaar? |
| --- | --- | --- | --- | --- |
| n² | 1 000 000 | | | |
| n³ | 100 000 | | | |
| 2ⁿ | 45 | | | |
| 2ⁿ | 48 | | | |

**b.** Algoritme X doet 1000 · n stappen. Algoritme Y doet 2ⁿ stappen. Vul de tabel in.

| n | 5 | 10 | 12 | 14 | 20 |
| --- | --- | --- | --- | --- | --- |
| X: 1000 · n | | | | | |
| Y: 2ⁿ | | | | | |

**c.** Bij kleine n doet Y minder stappen. Vanaf welke n doet Y meer stappen dan X? n = ........

**d.** Schrijf in één zin op waarom een tabel met alleen kleine n je kan misleiden.

## Opdracht 3: teams en een snellere computer (havo)

**a.** Je klas heeft 28 leerlingen. Hoeveel verschillende teams kun je maken, het lege team en het team met iedereen meegeteld? En hoe lang duurt het om ze allemaal te bekijken met 10⁹ teams per seconde?

**b.** Een algoritme doet 2ⁿ stappen. Op de gewone computer duurt het bij n = 50 dertien dagen en bij n = 60 37 jaar. Je koopt een computer die 1000 keer sneller is. Hoe lang duurt het nu bij n = 50 en bij n = 60?

**c.** Met de gewone computer is dit algoritme haalbaar tot n = 46. Tot welke n is het haalbaar met de snellere computer?

**d.** Is "koop een snellere computer" een goede oplossing voor een exponentieel algoritme? Leg uit.

## Opdracht 4: waarom de factor vast is (vwo)

**a.** Een algoritme doet nᵏ stappen. Schrijf (2n)ᵏ als een getal keer nᵏ. Welk getal is dat bij k = 2 en bij k = 3?

**b.** Schrijf 2ⁿ⁺¹ als een getal keer 2ⁿ.

**c.** Bij n² geeft één erbij de factor ((n + 1) / n)². Bereken die factor bij n = 10 en bij n = 100. Is hij vast?

**d.** Schrijf 2²ⁿ als een macht van 2ⁿ. Controleer je antwoord met n = 10.

**e.** Los 2ⁿ ≤ 8,64 · 10¹³ op. Tot welke n is een algoritme met 2ⁿ stappen haalbaar? Op je rekenmachine is log₂ x hetzelfde als log(x) / log(2).

## Opdracht 5: exponentieel met een klein grondtal (vwo)

Een algoritme doet 1,01ⁿ stappen. Dat is exponentieel, want n staat in de macht.

**a.** Vul de tabel in.

| n | 100 | 1000 | 2000 |
| --- | --- | --- | --- |
| 1,01ⁿ | | | |
| n² | | | |

**b.** Vanaf welke n is 1,01ⁿ groter dan n²? Begin bij n = 1000 en ga in stappen van 100.

**c.** Tot welke n is een algoritme met 1,01ⁿ stappen haalbaar?

**d.** Je moet kiezen tussen een algoritme met n² stappen en een met 1,01ⁿ stappen. Je weet niet hoe groot n wordt. Welk kies je? Leg uit.

## Opdracht 6: teams tellen in Python

Je docent geeft je het bestand `teams.py`. Open het in je programmeeromgeving, bijvoorbeeld Thonny. Elke speler heeft een score. Het programma bekijkt voor n = 12 tot en met 21 spelers alle teams. Per n print het n, het aantal teams (`2 ** n`), hoeveel teams een totaalscore van hoogstens 25 hebben, en hoeveel seconden het kostte. Maak n niet veel groter dan 21: elke speler erbij verdubbelt het geheugengebruik en de tijd, en rond n = 30 past de lijst niet meer in het geheugen.

**a.** Hoeveel teams bekijkt het programma bij n = 20? En hoeveel keer zo lang duurt n = 20 als n = 19, denk je?

**b.** Draai het programma en vul de tijden in.

| n | 17 | 18 | 19 | 20 | 21 |
| --- | --- | --- | --- | --- | --- |
| seconden | | | | | |

**c.** Deel bij elke n de tijd door de tijd van de n ervoor. Wat valt op?

**d.** Schat hoe lang n = 30 zou duren. Draai n = 30 niet echt.

## Opdracht 7: kan een tabel je foppen? (extra)

Bestaat er een algoritme dat in opdracht 1 polynomiaal lijkt, maar toch exponentieel is? Bedenk een formule voor het aantal stappen. Leg uit wat dat zegt over de twee proefjes.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk naar het voorbeeld in het kader. Welke twee getallen deel je daar door elkaar?
- **Opdracht 1, hint 2.** Voor `10 naar 20` deel je het aantal stappen bij n = 20 door dat bij n = 10.
- **Opdracht 2, hint 1.** Reken eerst de stappen uit. Deel dat door 10⁹, dan heb je seconden.
- **Opdracht 2, hint 2.** In de eerste rij is n² gelijk aan 1 000 000 × 1 000 000.
- **Opdracht 3, hint 1.** Hoeveel keuzes heb je voor één leerling? En voor twee leerlingen samen?
- **Opdracht 3, hint 2.** Bij b deel je de oude tijd door 1000. Zet 13 dagen eerst om in seconden.
- **Opdracht 3, hint 3.** Bij c: hoeveel stappen passen er nu in een dag? Wat doet één n erbij?
- **Opdracht 4, hint 1.** Bij a: schrijf (2n)² uit als 2n × 2n.
- **Opdracht 4, hint 2.** Bij e: neem aan beide kanten de log₂. Links blijft dan n over.
- **Opdracht 5, hint 1.** Gebruik de machtknop van je rekenmachine. Voer 1,01 in, tot de macht n.
- **Opdracht 5, hint 2.** Bij c: verhoog n in stappen tot 1,01ⁿ boven 8,64 · 10¹³ komt.
- **Opdracht 6, hint 1.** Bij a: hoeveel teams komen erbij als er één speler bij komt?
- **Opdracht 6, hint 2.** Bij d: wat zag je bij c? Hoe vaak gebeurt dat van n = 21 tot 30?
- **Opdracht 7, hint 1.** De proefjes kijken alleen tot n = 40. Wat mag er daarna gebeuren?
- **Opdracht 7, hint 2.** Maak je formule uit twee stukken. Welk stuk mag bij kleine n bijna niets zijn?
