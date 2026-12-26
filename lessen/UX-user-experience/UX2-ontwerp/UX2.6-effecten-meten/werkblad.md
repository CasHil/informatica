# Werkblad UX2.6: Meten wat je ontwerp doet

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit welke versie van een app beter is, en hoe zeker dat is.

> **Zo gebruik je de schudtest.** Je schudt alle uitkomsten van A en B in één pot, deelt ze opnieuw in twee groepen en telt hoe vaak toeval een verschil geeft dat minstens zo groot is als het echte. Dat deel is de **toevalskans**. De docent deelt `schudtest.py` en `schudscores.py` uit. Gebruik `schudtest.py` voor uitkomsten als gelukt of niet (nullen en enen), en `schudscores.py` voor cijfers. Bovenin het bestand verander je alleen de getallen. De uitvoer wijkt bij elke run een beetje af; dat hoort. Ligt de toevalskans onder 5% (0,05), dan is het verschil aangetoond; anders is het niet aangetoond.

## Opdracht 1: kies de beste versie van Fitrun

Versie A: na de proefweek loopt het abonnement stil door. Versie B: een melding op dag 6, en opzeggen met één tik. Elke versie heeft 200 gebruikers.

**a.** Schrijf per maat op welke versie je kiest.

| Maat | A | B | Jouw keuze (A of B) |
| --- | --- | --- | --- |
| Abonnee na dag 8 (van 200) | 124 | 82 | |
| Cijfer na 30 dagen (10 gebruikers per versie) | 2,9 | 3,8 | |
| Abonnee na dag 60 (van 200) | 54 | 62 | |

**b.** Waarom wint niet steeds dezelfde versie? ...........................................................................

## Opdracht 2: vergelijk de cijfers van Dommel

Dommel test twee versies van een herinnering in de app. Na een week gaven gebruikers een cijfer van 1 tot 5 voor "ik voel me uitgerust".

| | Cijfers van 10 gebruikers | Som |
| --- | --- | --- |
| A | 3 3 2 4 3 3 4 2 3 4 | |
| B | 3 4 3 4 3 4 3 4 3 4 | |

**a.** Reken de twee sommen uit. Hoe groot is het verschil (B min A)? ........

**b.** Voorspel: is de toevalskans groter of kleiner dan 5%? ........

**c.** Zet deze cijfers in `schudscores.py` en draai het. Toevalskans: ........

**d.** Schrijf de conclusie in één zin. Gebruik "aangetoond" of "niet aangetoond".

.....................................................................................................................

## Opdracht 3: test de drie maten van Fitrun

**a.** Draai `schudscores.py` met de getallen die er al in staan: de cijfers na 30 dagen. Toevalskans: ........ Conclusie: ........................

**b.** Test de abonnees na dag 60. Draai `schudtest.py` met GROEP = 200, GELUKT_A = 54 en GELUKT_B = 62. Toevalskans: ........ Conclusie: ........................

**c.** Test de abonnees na dag 8: A had er 124, B 82. De test kijkt of B hoger is dan A, maar jij wilt weten of A hoger is. Draai de versies dus om: GELUKT_A = 82 en GELUKT_B = 124. Toevalskans: ........ Conclusie: ........................

**d.** Wat gebeurt er als je de versies niet omdraait? Leg uit waarom. ..............................................................

Maak in de les opdracht 4 of opdracht 5; je docent zegt welke. De andere maak je thuis.

> **Hoofdmaat en tegenmaat.** De **hoofdmaat** meet het echte doel. De **tegenmaat** meet iets wat niet slechter mag worden. Je kiest ze allebei vóór de test.

## Opdracht 4: neem een besluit voor Fitrun

De hoofdmaat is abonnee na dag 60. De tegenmaat is het cijfer na 30 dagen. Schrijf je besluit in drie zinnen.

1. De hoofdmaat laat zien dat ......................................................................
2. De tegenmaat laat zien dat .....................................................................
3. Ik besluit .............................. omdat ....................................................

## Opdracht 5: meet twintig dingen tegelijk

Een team meet 20 verschillende dingen aan twee versies die precies hetzelfde zijn. Ze noemen een uitkomst "aangetoond" als de toevalskans onder 5% ligt.

**a.** Hoeveel "aangetoonde" verschillen verwacht je gemiddeld, ook al zijn de versies gelijk? ........

**b.** Hoe groot is de kans op minstens één "aangetoond" verschil? De kans dat één maat niet onder 5% valt, is 0,95. Bereken 0,95 tot de macht 20 en trek dat van 1 af. ........

**c.** Het team kiest na afloop de maat met de mooiste uitslag. Wat gaat daar mis? ........................................................

**d.** Wat doe je vooraf om dat te voorkomen? ........................................................

## Opdracht 6: kies maten voor een app die jij gebruikt (extra)

Deze opdracht maak je thuis. Kies een app en een ontwerpkeuze in die app.

**a.** Kies per soort effect een maat, en schrijf op wat die maat niet laat zien.

| Effect | Maat | Wat laat de maat niet zien? |
| --- | --- | --- |
| Denken | | |
| Doen | | |
| Voelen | | |

**b.** Welke maat is je hoofdmaat, en welke je tegenmaat? Hoofdmaat: ........................ Tegenmaat: ........................

**c.** Bedenk hoe de maker je hoofdmaat omhoog kan krijgen terwijl de app voor jou slechter wordt. Ziet je tegenmaat dat? ........................

........................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Bij b: wat telt elke maat precies, en op welk moment?
- **Opdracht 2, hint 1.** Reken eerst de som van A uit en daarna die van B.
- **Opdracht 2, hint 2.** Bij d: begin met "Toeval geeft zo'n verschil in ... van de rondes."
- **Opdracht 3, hint 1.** Heb je de getallen bovenin het bestand veranderd en opgeslagen?
- **Opdracht 3, hint 2.** Bij d: kijk in het bestand welk getal van welk getal wordt afgetrokken.
- **Opdracht 4, hint 1.** Neem uit opdracht 3 de woorden "aangetoond" of "niet aangetoond" over.
- **Opdracht 5, hint 1.** Bij a: als er niets verschilt, hoe vaak zit de toevalskans dan onder 5%?
- **Opdracht 5, hint 2.** Bij c: stel dat je twintig keer dobbelt en alleen de beste worp laat zien.
- **Opdracht 6, hint 1.** Kies één knop of melding. Wat wil de maker dat je daar doet?
- **Opdracht 6, hint 2.** Bij c: denk aan meldingen, vinkjes die al aanstaan en opzeggen.
