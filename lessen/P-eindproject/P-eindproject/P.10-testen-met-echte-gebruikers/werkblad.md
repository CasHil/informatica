# Werkblad P.10: Testen met echte gebruikers

Naam: ............................................  Klas: ..............  Groep: ..............

Product van de groep: ......................................................

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De vuistregelkaart (F1.2) en de ernstschaal (F1.3) staan op de achterkant. Je mag ze bij elke opdracht gebruiken.

## Bij de rollen (2 minuten, met je groep)

Taak 1 is de hoofdtaak van jullie opdrachtkaart uit P.7. Kies taak 2 uit jullie moet-eisen (P.2). Een taak zegt wat de tester wil bereiken, niet hoe. Fout: "Druk op Toevoegen." Goed: "Zet de klus 'was ophangen' op donderdag."

| | Taak (één zin, zonder de naam van een knop) |
| --- | --- |
| Taak 1 | |
| Taak 2 | |

| | Wie is de tester? (uit je lijst van P.9) | Hoe hoort hij of zij bij de doelgroep? | Kent de tester het product al? |
| --- | --- | --- | --- |
| Tester 1 | | | |
| Tester 2 | | | |

Schrijf geen echte namen op het rapport: gebruik tester 1 en tester 2.

## Opdracht 1: kijk naar Ria

Daan zegt: dit snapt iedereen. Hoeveel problemen komt Ria tegen? Mijn voorspelling: ........

Noteer elk moment waarop Ria vastloopt, aarzelt of iets zegt wat Daan niet verwacht. Schrijf op wat je ziet en hoort.

| Nr | Wat zag of hoorde je? |
| --- | --- |
| 1 | |
| 2 | |
| 3 | |
| 4 | |
| 5 | |
| 6 | |

Aantal momenten dat ik vond: ........ Aantal dat de klas samen vond: ........

Wat Daan na afloop vroeg en wat Ria zei: ......................................................

## Opdracht 2: van notitie naar probleem

Werk elke notitie uit in drie delen, met een vuistregel en een ernst (1 tot 4). Schrijf alleen wat je weet van de notitie.

**Notitie A** (samen): Ria typt 7 bij "Nummer". Er staan twee klussen op de lijst. Het programma stopt met een foutmelding (IndexError).

| Onderdeel | Jouw antwoord |
| --- | --- |
| Wat deed de gebruiker? | |
| Wat verwachtte hij of zij? | |
| Wat gebeurde er? | |
| Vuistregel (nummer en naam) | |
| Ernst (1 tot 4), met de drie vragen | |

**Notitie B** (alleen): Ria vinkt klus 1 af. Het scherm blijft leeg. Ze zegt: "Is het gelukt? Ik zie niets." Ze typt `l` om te kijken en ziet "1. was ophangen (4)".

| Onderdeel | Jouw antwoord |
| --- | --- |
| Wat deed de gebruiker? | |
| Wat verwachtte hij of zij? | |
| Wat gebeurde er? | |
| Vuistregel (nummer en naam) | |
| Ernst (1 tot 4), met de drie vragen (als je tijd hebt) | |

## Opdracht 3: de test (de notulist schrijft)

Doe twee tests. Regels voor de gespreksleider: leg de taak uit, zeg "denk hardop, ik help niet", zwijg en vraag alleen "wat denk je nu?". Regels voor de notulist: schrijf op wat je ziet en hoort, met de tijd erbij. Geen oordeel.

Rollen deze test: gespreksleider ............ notulist ............ maker ............ (vierde persoon: tijd en tweede notulist ............)

**Tester 1**

| Tijd | Taak | Wat deed de tester? Wat zei hij of zij? |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |

Na afloop gevraagd: Wat was het lastigste? ...................... Wat zou je missen? ......................

**Tester 2**

| Tijd | Taak | Wat deed de tester? Wat zei hij of zij? |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |

Na afloop gevraagd: Wat was het lastigste? ...................... Wat zou je missen? ......................

## Opdracht 4: het testrapport (per groep één)

**a.** Zet elke waarneming die over het product gaat in een probleem. Minstens 4 problemen (havo) of 5 (vwo).

| Nr | Wat deed de gebruiker? | Wat verwachtte hij of zij? | Wat gebeurde er? | Regel | Ernst | Testers (x van 2) | Minuten om op te lossen |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |

**b.** Sorteer: eerst op ernst (hoog eerst), daarna op het aantal testers. Zet de volgorde van de nummers hier: ..............................

**c.** Jullie hebben 25 minuten werk voor het oplossen. Tel de minuten van boven af op tot 25.

| Plek | Nr | Minuten | Samen | Besluit (oplossen of bekend gebrek) |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

**d.** Verdeel het oplossen: wie doet welk probleem voor wanneer? .................................................................

**e.** Wie waren de testers en hoe horen ze bij de doelgroep? Wat betekent dat voor wat je mag concluderen? (één zin) ..................................................................

## Opdracht 5: hoeveel testers? (vwo)

Onderzoekers (Nielsen en Landauer, 1993) vonden gemiddeld dat één tester ongeveer 31% van de problemen vindt, en dat testers los van elkaar elk met die kans een probleem zien. Het deel van de problemen dat n testers samen vinden, is dan 1 - (1 - 0,31)ⁿ.

**a.** Vul de tabel in (rond af op hele procenten).

| Aantal testers n | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Deel van de problemen gevonden | | | | | |

**b.** Jullie hadden twee testers. Hoeveel procent van de problemen vinden zij volgens de formule? Schrijf daarna één zin die je aan een gebruiker durft te zeggen over wat jullie niet gevonden hebben.

**c.** Noem twee redenen waarom de formule jullie test niet precies voorspelt (denk aan wie de testers zijn, en aan of elk probleem even makkelijk te vinden is).

## Opdracht 6: een derde test (extra, of huiswerk)

Doe dezelfde test met een derde tester, nadat de gekozen problemen zijn opgelost. Wat is er verbeterd? Wat is er nieuw misgegaan?

Resultaat: ......................................................................

## Achterkant: vuistregelkaart (F1.2)

| Nr | Regel | Wat het betekent |
| --- | --- | --- |
| 1 | Laat zien wat er gebeurt | Vertel steeds waar je aan toe bent |
| 2 | Spreek de taal van de gebruiker | Woorden, beelden en gewoontes die de gebruiker kent |
| 3 | Laat de gebruiker de baas zijn | Terug, ongedaan maken, annuleren |
| 4 | Doe overal hetzelfde | Wat er hetzelfde uitziet, doet hetzelfde |
| 5 | Voorkom fouten | Maak een fout onmogelijk, of vraag eerst om bevestiging |
| 6 | Laat herkennen, niet onthouden | Laat zien wat kan |
| 7 | Wees snel voor experts | Een snelle weg voor wie het vaak doet |
| 8 | Houd het eenvoudig | Laat weg wat niet helpt |
| 9 | Help bij fouten | Zeg in gewone taal wat er mis is en wat je kunt doen |
| 10 | Geef hulp waar het nodig is | Kort, doorzoekbaar, bij de taak |

## Achterkant: de ernstschaal (F1.3)

Drie vragen: hoe vaak, hoe erg, te omzeilen? Daarna een cijfer.

| Cijfer | Naam | Voorbeeld |
| --- | --- | --- |
| 1 | Cosmetisch | Het lettertype wisselt per scherm |
| 2 | Klein | Elke leerling wacht acht seconden |
| 3 | Groot | Een afspraak voor een dag dat de praktijk dicht is |
| 4 | Ramp | Eén tik wist je account, zonder terug |
