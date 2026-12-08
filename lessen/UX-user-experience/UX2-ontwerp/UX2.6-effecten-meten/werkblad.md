# Werkblad UX2.6: Effecten meten

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Alle apps (Fitrun, Dommel), getallen en gebruikers op dit blad zijn verzonnen. Je gebruikt de schudtest uit O2.4: `schudtest.py` voor uitkomsten als geslaagd of niet (nullen en enen) en `schudscores.py` voor cijfers. Bovenin die bestanden verander je alleen de getallen. Een uitvoer wijkt bij elke run een beetje af; dat hoort.

## Opdracht 1: Fitrun, welke versie is beter? (in de les)

Versie A: stil abonnement na de proefweek. Versie B: een melding op dag 6, opzeggen met één tik. 200 gebruikers per versie. Schrijf per maat op welke versie je kiest.

| maat | A | B | jouw keuze (A of B) |
| --- | --- | --- | --- |
| abonnee na dag 8 (van 200) | 124 | 82 | |
| cijfer na 30 dagen (10 gebruikers per versie) | 2,9 | 3,8 | |
| abonnee na dag 60 (van 200) | 54 | 62 | |

**Waarom is de winnaar niet steeds dezelfde?** ...........................................................................

## Opdracht 2: Dommel test twee herinneringen (begeleide inoefening)

Gebruikers gaven na een week een cijfer van 1 tot 5 voor "ik voel me uitgerust". Dezelfde schudtest als in O2.4, nu met cijfers.

| | cijfers van 10 gebruikers | som |
| --- | --- | --- |
| A | 3 3 2 4 3 3 4 2 3 4 | |
| B | 3 4 3 4 3 4 3 4 3 4 | |

**a.** Reken de sommen uit en het verschil (B min A): ........

**b.** Voorspel: is de toevalskans groter of kleiner dan 5% (0,05)? ........

**c.** Draai `schudscores.py` met deze getallen. Toevalskans: ........

**d.** (uitleggen) Schrijf de conclusie in één zin. Gebruik "aangetoond" of "niet aangetoond".

.....................................................................................................................

## Opdracht 3: Fitrun, drie maten (zelfstandig)

**a.** Draai `schudscores.py` met de standaardgetallen bovenin (A en B, de cijfers na 30 dagen). Toevalskans: ........ Conclusie: ........................

**b.** Abonnee na dag 60: draai `schudtest.py` met GROEP = 200, GELUKT_A = 54, GELUKT_B = 62. Toevalskans: ........ Conclusie: ........................

**c.** Abonnee na dag 8. A had 124 abonnees en B 82. De test kijkt of B minstens zo veel hoger is dan A. Je wilt weten of **A** hoger is, dus draai je de versies om: GELUKT_A = 82 en GELUKT_B = 124. Toevalskans: ........ Conclusie: ........................

(uitleggen) Wat gebeurt er als je de versies niet omdraait? ..............................................................

## Opdracht 4: het besluit voor Fitrun (basis, in de les)

Hoofdmaat: abonnee na dag 60. Tegenmaat: het cijfer na 30 dagen. Schrijf het besluit in drie zinnen.

1. De hoofdmaat laat zien dat ......................................................................
2. De tegenmaat laat zien dat .....................................................................
3. Ik besluit .............................. omdat ....................................................

## Opdracht 5: twintig maten (verdieping, in de les; basis thuis)

Een team meet 20 verschillende dingen aan twee versies die precies hetzelfde zijn. Ze noemen een uitkomst "aangetoond" als de toevalskans onder 5% ligt.

**a.** Hoeveel "aangetoonde" verschillen verwacht je gemiddeld, ook al zijn de versies gelijk? ........

**b.** Hoe groot is de kans op minstens één "aangetoond" verschil? (Tip: de kans dat een maat niet onder 5% valt is 0,95. Bereken 0,95 tot de macht 20 en trek van 1 af.) ........

**c.** Het team kiest na afloop de maat met de mooiste uitslag. Wat gaat daar mis, en wat doe je vooraf om dat te voorkomen?

.....................................................................................................................

## Opdracht 6: maten voor een app die jij kent (huiswerk)

Kies een app die je gebruikt en drie effecten die een ontwerpkeuze kan hebben (denken, doen, voelen). Kies per effect een maat en schrijf op wat die maat niet laat zien. Kies daarna een hoofdmaat en een tegenmaat voor een ontwerpverandering. Ongeveer 4 minuten.

| effect | maat | wat laat de maat niet zien? |
| --- | --- | --- |
| denken | | |
| doen | | |
| voelen | | |

Hoofdmaat: ........................ Tegenmaat: ........................
