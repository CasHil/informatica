# Werkblad O2.1: Een gebruikerstest opzetten

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

**De case: Fietsklik.** Fietsklik is een app waarmee je een deelfiets huurt bij een station. Het scherm "Fiets huren" is nieuw gemaakt. De app is bedoeld voor mensen die voor het eerst in een stad zijn (bezoekers, toeristen), die de app nog nooit gebruikten.

Een testplan heeft vijf vakken: **1 Vraag, 2 Testers, 3 Taak, 4 Draaiboek, 5 Proefronde**.

## Opdracht 1: schrijf het scenario (samen met slide 16)

Je wilt morgenochtend om acht uur een fiets bij het station. Schrijf een taak: een doel in een situatie, zonder woorden van het scherm.

...............................................................................................

...............................................................................................

Check jezelf: staat er een **doel**? Een **situatie**? Staat er géén woord als "huur", "reserveer", "menu" of "scan"?

## Opdracht 2: het testplan van Fietsklik op één blad

Vul de vijf vakken in. De scenario-zin van opdracht 1 mag je gebruiken bij vak 3.

**1 Vraag.** Dit is je testvraag, met het succescriterium erin (wanneer is het gelukt, bij hoeveel testers). *Havo, vul in:* Kunnen ............................................ binnen ............ zonder hulp ............................................? Gelukt bij ............ van de ............ testers.

*Vwo:* schrijf de vraag zelf. Zet erin: wie, welke taak, wanneer gelukt, hoeveel testers.

...............................................................................................

**2 Testers.** Wie test je, hoeveel, en waar vind je ze? Wat doe je als je ze niet vindt (Plan B uit P.10, en wat zeg je dan in het verslag)?

...............................................................................................

...............................................................................................

**3 Taak.** Het scenario dat je aan de tester geeft.

...............................................................................................

**4 Draaiboek.** Vier zinnen die je elke tester hetzelfde zegt. *Havo, begin zo:* "Ik test de app, niet jou." ... *Vwo:* schrijf ze zelf.

1. ...............................................................................................
2. ...............................................................................................
3. ...............................................................................................
4. ...............................................................................................

**5 Proefronde.** Met wie, en wat wil je zien? Noem twee dingen.

...............................................................................................

...............................................................................................

## Opdracht 3: hoeveel testers? (vwo)

In P.10 rekende je met `1 - (1 - 0,31)^n`: gemiddeld vindt één tester 31% van de problemen. Maar niet elk probleem is even makkelijk te vinden. Ziet een tester een bepaald probleem met kans p, dan vinden n testers het met kans `1 - (1 - p)^n`.

**a.** Reken uit voor n = 5 testers (afgerond op hele procenten). Het middelste getal heb je in P.10 al gezien.

| probleem | p | kans dat 5 testers het vinden |
| --- | --- | --- |
| zit op het beginscherm: bijna iedereen ziet het | 0,50 | |
| een gemiddeld probleem | 0,31 | 84% |
| zit achter een zeldzame handeling: 1 op de 10 testers ziet het | 0,10 | |

Wat betekent dit voor de zin "vijf testers is genoeg"? Schrijf één zin.

...............................................................................................

**b. (schrijven, Python, huiswerk)** Schrijf een programma met een `while`-lus dat voor p = 0,5, 0,31, 0,1 en 0,05 print hoeveel testers je minstens nodig hebt om het probleem met een kans van minstens 0,8 te vinden. Begin bij n = 1 en tel op tot het lukt.

## Opdracht 4: proefronde thuis (huiswerk)

Doe een proefronde met iemand thuis, op papier.

1. Lees je vier draaiboekzinnen voor.
2. Geef je scenario van opdracht 1 en vraag: "Wat zou je gaan doen?"
3. Schrijf op wat je ziet en hoort (een waarneming, geen oordeel).

Schrijf twee dingen op die je in je testplan zou veranderen.

...............................................................................................

...............................................................................................
