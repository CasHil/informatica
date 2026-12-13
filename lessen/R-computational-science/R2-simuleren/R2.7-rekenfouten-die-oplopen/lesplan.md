# Lesplan R2.7: Rekenfouten die oplopen

| | |
| --- | --- |
| **Code** | R2.7 |
| **Domein** | R Computational science (keuzethema), subdomein R2 Simuleren |
| **Eindtermen** | R2 (modellen en simulaties bouwen en gebruiken om verschijnselen te onderzoeken), C4 (standaardrepresentaties van getallen gebruiken en aan elkaar relateren), D1 (programmacode schrijven) |
| **Niveau** | alleen vwo; havo slaat deze les over. Eigen route bij het zelfstandig werken: basis en verdieping |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen vaste vorige les (R2.1 tot en met R2.6 sluiten het hv-deel af; deze les is een vwo-uitbreiding) |
| **Volgende les** | geen vaste volgende les |
| **Voorkennis** | `while` (D1.7), `for` met `range` (D1.8), `round()`, `abs()` en het afrondverschil van `0.1 + 0.2` (C4.3, D2.3, R2.3), kommagetallen met een vast aantal kaarten van een half, kwart en achtste (C4.3), de tijdstap `dt = 1 / stappen` en de regel "tel stappen, tel de tijd niet op" (R1.3) |

**Waar deze les op voortbouwt.** R1.3 gaf de regel "tel stappen, tel de tijd niet op", omdat een lus anders soms een ronde te veel draait. Vandaag zien de leerlingen zelf waarom die regel nodig is. Uit C4.3 weten ze dat een computer 0,1 niet precies bewaart; uit R2.3 kennen ze `abs` en het woord *afwijking*. Laat de opbouw van een kommagetal (exponent, mantisse) weg, en ook de fout van de tijdstap zelf (4,41 in plaats van 4,9 in R1.3): dat is een ander soort fout. Zeg dat bij opdracht 4.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de afwijking van een herhaalde optelling **berekenen** met `abs(som - verwacht)` (toepassen). Je ziet het aan die regel in het exit-ticket.
2. **uitleggen** waarom `while t < grens` met een kommastap soms een ronde te veel draait (begrijpen). Je ziet het aan de uitleg waarom `while t < 0.8` negen keer draait.
3. een tijdlus **herschrijven** met een stapteller, `round(duur / dt)` en `for stap in range(...)`, zodat de fout niet oploopt (toepassen). Je ziet het aan de herschreven lus in het exit-ticket.

De doelen komen op slide 6, nadat de klas zelf heeft gezien dat de fout veel sneller groeit dan het aantal stappen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `0.1 + 0.2 == 0.3` | Schrijft een letter op |
| 0:03 | Ontdekken | 3, 4 en 5 | Tien keer 0,1 optellen, daarna de afwijking bij 100 tot 1 miljoen stappen | Voorspelt, schat de afwijking |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg stap 1 | 7 en 8 | De som stap voor stap, controle 1 | Voorspelt, schrijft een letter op |
| 0:16 | Uitleg stap 2 en voordoen | 9, 10 en 11 | Laat het aantal stappen voorspellen, doet de tijdlijn voor, controle 2 | Voorspelt, schrijft een letter op |
| 0:21 | Uitleg stap 3 | 12, 13 en 14 | Vermenigvuldigen, de stapteller, controle 3 | Voorspelt, schrijft een letter op |
| 0:25 | Begeleide inoefening | 15 | Opdracht 1: a voor, b samen, c alleen | Werkblad opdracht 1, controle 4 |
| 0:30 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Opdracht 2 en 3 op de computer |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 9 tot en met 11: 5 minuten, met een voorspelling en een wisbordvraag erin.

> **Loopt de les uit?** Sla slide 12 over (vermenigvuldigen) en ga van slide 11 naar slide 13. Opdracht 3 wordt dan deels huiswerk. Sla controle 2, controle 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Wat geeft `print(0.1 + 0.2 == 0.3)`?" Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`False`).
- A (`True`): rekent zoals op papier.
- C (`0.3`): kijkt naar de som; Python laat 0.30000000000000004 zien.
- D (foutmelding): denkt dat Python stopt bij een vergelijking die niet klopt.

Vraag daarna: "Hoe groot is dat verschil?" Ongeveer 5,6 keer 10 tot de min 17, dus bijna niets. "Maar wat als je het een miljoen keer herhaalt? In R1.3 zeiden we: tel geen 0,1 bij de tijd op. Vandaag zie je waarom."

Tweede vraag, mondeling: "Hoe vaak draait `for stap in range(10)`?" Tien keer, met `stap` van 0 tot en met 9.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 en 5 | De afwijking groeit veel sneller dan het aantal stappen | De oorzaak |
| 1 | 7 | Elke stap rekent verder met de afgeronde som, dus de fout loopt op | Hoe de bits afronden (C4.3) |
| 2 | 9 tot en met 11 | Door die fout kan `while t < grens` een ronde te veel doen | De oplossing |
| 3 | 12 en 13 | Tel hele stappen en reken de tijd uit, dan loopt de fout niet op | `math.fsum` (opdracht 5), de fout van de tijdstap |

**Slide 3, 2 minuten.** Laat iedereen True of False opschrijven voor `som == 1.0` na tien keer 0,1. Klik: False, met een afwijking van 1,1e-16. Herhaal in één zin wat `abs` doet: het verschil zonder min-teken.

**Slide 4, 6 minuten.** Laat eerst schatten: "Na een miljoen keer 0,1 optellen: hoe ver zit je naast 100000?" Laat bij elke rij een leerling de afwijking schatten en klik dan. Wijs op de exponenten: −16, −14, −12, −10, −8, −6. Zeg nog niets over de oorzaak; na de laatste rij beschrijft een leerling het patroon.

**Slide 5, 30 seconden.** De klas zegt de ontdekking: "Tien keer zoveel stappen, honderd keer zoveel fout." Zeg erbij dat het een ruwe regel is: bij deze som ligt de factor tussen 70 en 180.

**Slide 7, 3 minuten.** Laat bij elke klik eerst het getal voorspellen.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Na één stap is de som 0.1. Ook dat is al afgerond, maar het is het dichtst bij 0,1." |
| 2 | "Na drie stappen zie je de afronding: 0.30000000000000004. Dat is nu mijn som, niet 0,3." |
| 3 | "Na acht stappen zit ik eronder. Elke stap telt 0,1 bij de som die er al staat en rondt weer af. De fouten van eerdere stappen zitten in de som." |
| 4 | "Na tien stappen: 0.9999999999999999. Geen enkele stap was grof fout, maar samen maken ze het verschil." |

**Slide 12, 2 minuten.** De rechterkolom laat zien hoe ver *aantal keer 0,1* ernaast zit: bij deze zes aantallen precies 0. "Bij vermenigvuldigen rond je één keer af, bij optellen elke stap opnieuw." Zeg erbij dat vermenigvuldigen niet altijd precies is (`3 * 0.1` is 0.30000000000000004), maar dat de fout niet groeit.

## Voordoen (hardop denken)

**Slide 9 en 10, 4 minuten.** Laat op slide 9 iedereen opschrijven hoeveel stappen de lus doet; de meesten zeggen 10. Loop op slide 10 de tijdlijn door en noem bij elke klik de waarde van `t`. Ga rustig bij klik 1, 2, 10 en 11, sneller daartussen.

| Klik | Wat je zegt |
| --- | --- |
| 1 tot 9 | "Stap k. `t` is nu dit. Is dat kleiner dan 1,0? Ja, dus nog een ronde." |
| 10 | "Stap 10. Het zou 1,0 moeten zijn, maar `t` is 0.9999999999999999. Is dat kleiner dan 1,0? Ja! Dus nog een ronde." |
| 11 | "Stap 11. `t` is 1.0999999999999999. Nu pas stopt de lus: elf stappen in plaats van tien." |

Zeg tot slot: "Een simulatie van één seconde draait nu 1,1 seconde." Haakt iemand af, ga dan terug naar slide 7.

**Slide 13, 1 minuut.** Drie klikken, één per regel. "Het aantal stappen reken ik één keer uit met `round`, want `0.3 / 0.1` is 2.9999999999999996 en `int` maakt daar 2 van. De lus telt hele stappen, en die tellen zonder afrondfout. De tijd reken ik uit het stapnummer." Dit is de regel van R1.3, nu met de reden erbij.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; doe anders eerst de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Afwijking na 1000 stappen is 1,4e-12. Na 10 000? | A (1,4e-10) | 1 | Terug naar slide 4, lees samen de exponenten af |
| 1b | 8 | Een simulatie geeft 4,41 m en de meting is 4,9 m. Is dat de afwijking van vandaag? (ja of nee) | Nee | 1 | Zeg: vandaag meet je het verschil tussen een som en het getal dat het moet zijn |
| 2 | 11 | Hoe vaak draait `while t < 0.8` met tijdstap 0,1? | C (9) | 2 | Terug naar slide 10, klik 8 |
| 2b | 11 | Is één ronde van de lus hetzelfde als één seconde simulatietijd? (ja of nee) | Nee | 2 | Zeg: een ronde is één keer het blok; bij dt = 0,1 is dat een tiende seconde |
| 3 | 14 | Welke lus telt bij elke grens goed? | B (`range(round(grens / dt))`) | 3 | Terug naar slide 13, noem de drie fouten |
| 4 | 15 | Opdracht 1c: hoeveel ronden bij grens 0,5? | 5 | 2 | Opdracht 1c samen doen |

Wat een fout antwoord betekent:

- Moment 1b, ja: de leerling verwart de fout van de tijdstap met de afrondfout.
- Moment 1, B: rekent tien keer zoveel fout. C: denkt dat de fout gelijk blijft. D: rekent duizend keer zoveel. (De echte waarde is 1,6e-10.)
- Moment 2b, ja: de leerling verwart rondes met seconden.
- Moment 2, A (7): telt tot 0,7. B (8): rekent zoals op papier. D (10): neemt het antwoord van 1,0 over.
- Moment 3, A: een ronde te veel bij 0,8. C: `int` kapt af en geeft 2 bij 0,3. D: `t` wordt nooit precies 1,0, dus de lus stopt niet.
- Moment 4, 6: denkt dat het altijd een ronde te veel is. Bij 0,5 komt de som precies goed uit.

**Slide 15, 5 minuten: werkblad opdracht 1.** Doe 1a (grens 0,8: 9 ronden) voor, terwijl de klas meezegt. 1b (grens 0,9: 10 ronden) doen ze in tweetallen, met een vraag als hulp: "Wat weet je nu al van ronde 8 en 9?" 1c (grens 0,5: 5 ronden) alleen. Laat het antwoord op 1c op het wisbordje zien (moment 4).

## Zelfstandig werken

**Slide 16, 16 minuten.** Begin pas als controle 3 en 4 goed gingen; doe anders eerst opdracht 1c samen. Zet de computers vooraf aan; opstarten kost ongeveer 2 minuten.

Iedereen maakt opdracht 2 en 3 (samen ongeveer 14 minuten). Wie klaar is, gaat door met opdracht 5 (extra). De eerste twee minuten werkt iedereen alleen.

| Opdracht | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- |
| 2 | De afwijking meten bij 100 tot 1 000 000 stappen | in de les | in de les |
| 3 | Welke grenzen een ronde te veel doen, en de oplossing | in de les | in de les |
| 4 | De vallende bal: wat kost een ronde te veel? | huiswerk | huiswerk |
| 5 | `sum`, `math.fsum` en grote getallen | niet | als je klaar bent; anders thuis |
| 6 | Andere tijdstappen dan 0,1 | huiswerk | huiswerk |

Huiswerk: opdracht 4 en 6, samen ongeveer 20 minuten. Opdracht 2e (100 miljoen stappen) duurt een paar seconden: zeg dat de computer even bezig is.

Begin bij wie bij controle 3 of 4 fout zat, met opdracht 1c en de tabel van `t` erbij. Vraag bij opdracht 2 en 3 "Hoe controleer je dat?" en bij 3d "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Op een briefje met naam, inleveren bij de deur:

1. Schrijf de regel die de afwijking van `som` ten opzichte van 100000.0 uitrekent. (doel 1; goed: `abs(som - 100000.0)`)
2. Waarom draait `while t < 0.8` met tijdstap 0,1 negen keer? (doel 2; goed: de som wordt elke ronde afgerond, en na 8 ronden is `t` 0.7999999999999999, kleiner dan 0,8)
3. Herschrijf die lus met een stapteller. (doel 3; goed: `for stap in range(round(0.8 / 0.1))` met `t = (stap + 1) * 0.1`)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Wie alleen "kommagetallen zijn onnauwkeurig" schrijft, mist het oplopen. Heeft minder dan 80% vraag 2 goed, begin dan de volgende les met die leerlingen met de vraag hoeveel stappen er waren.

## Differentiatie havo/vwo

Deze les is alleen voor vwo; havo slaat hem over.

- **Basis:** opdracht 2 en 3 in de les, opdracht 4 en 6 thuis.
- **Verdieping:** daarnaast opdracht 5: `sum` en `math.fsum`, een kleine stap die bij 1e16 verdwijnt, en 2⁵³ als grens.
- **Sneller klaar:** opdracht 5.
- **Meer steun nodig:** opdracht 1, waar de tabel met `t` al is ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Afwijking | afwijking | Het verschil tussen de uitkomst en het getal dat het zou moeten zijn | `abs(som - 1.0)` is 1.1e-16 | Het verschil tussen model en meting (R2.3) |
| Stapteller | stapteller | Een lus die hele stappen telt en de tijd uit het stapnummer rekent | `for stap in range(round(1.0 / dt))` | `while t < 1.0: t = t + 0.1` |
| Ronde | ronde | Eén keer dat de lus zijn blok uitvoert | De elfde ronde op slide 10 | Eén seconde simulatietijd |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De fout is te klein om uit te maken | "Dat zie je toch niet" bij slide 4 | Laat de afwijking eerst schatten | Slide 10: de lus doet een ronde te veel | hypothese |
| De fout gaat altijd dezelfde kant op | Antwoord 6 bij controle 4 | Opdracht 1a, 1b en 1c achter elkaar | Bij 0,5 klopt het (opdracht 1c en 3a) | hypothese |
| `round` en `int` doen hetzelfde | C bij controle 3 | Slide 13: zeg eerst dat `int` afkapt | `int(0.3 / 0.1)` geeft 2 | hypothese |
| Vermenigvuldigen is foutloos | "Dan is het precies" bij slide 12 | Laat slide 12 eerst voorspellen | `3 * 0.1` is 0.30000000000000004, maar de fout groeit niet | hypothese |
| `while t != grens` is veilig | D bij controle 3 | Slide 10: `t` slaat 1.0 over | Opdracht 3d met de noodrem | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. Slide 4, 10 en 12 zijn animaties: bedien ze in het venster dat de klas ziet.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer, bijvoorbeeld Thonny. De getallen zijn nagerekend met Python 3.15. Alleen `sum([0.1] * 10)` in opdracht 5a verschilt per versie: 1.0 vanaf 3.12, 0.9999999999999999 daarvoor. De lussen geven op elke versie hetzelfde.
- De getallen op slide 4, 10 en 12 zijn naast Python gelegd en gelijk.
- Opdracht 4 gebruikt de bal van R1.3, zodat de leerlingen hun 4,41 m terugzien.
