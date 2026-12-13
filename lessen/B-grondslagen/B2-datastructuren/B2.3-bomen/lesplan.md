# Lesplan B2.3: Bomen

| | |
| --- | --- |
| **Code** | B2.3 |
| **Domein** | B Grondslagen, subdomein B2 Datastructuren |
| **Eindtermen** | B2 (abstracte datastructuren vergelijken op elegantie en efficiëntie: de zoekboom, vergeleken met een gesorteerde lijst en met een keten, met stappen tellen als in B1.7) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B2.2 Tupels en records |
| **Volgende les** | B2.4 De juiste datastructuur kiezen |
| **Voorkennis** | binair zoeken met laag, hoog en midden, en dat het hoogstens ⌊log₂ n⌋ + 1 vergelijkingen kost (havo: door te halveren en te tellen; B1.3); de keten met knopen, wijzers en kop, `None` als einde, en de telregels van B2.1: een knoop bekijken is 1 stap, een nieuwe knoop maken is 1 stap, een element opschuiven is 1 stap; een dictionary met drie sleutels en opzoeken met `["sleutel"]` (D1.16, D1.17); een `while`-lus met een voorwaarde (D1.7); `None` als "niets" (D1.11). Nieuw en in één zin uitgelegd op slide 11: de schrijfwijze `is not None`. Vwo, opdracht 6c: `not` (D1.6) en twee namen voor dezelfde dictionary (D1.13, vwo-opdracht 5). Vwo, opdracht 7: recursie (D1.28) |

B2.1 gaf de woorden knoop, wijzer en kop, en liet zien dat een rij bij invoegen moet opschuiven. Deze les begint bij binair zoeken (B1.3): wat als een knoop twee wijzers had? B2.2 is niet nodig. Niet in deze les: verwijderen, een boom in balans houden, een boom doorlopen, bomen met meer dan twee kinderen, O-notatie en klassen. Een knoop is een dictionary, zodat havo de code kan lezen. Invoegen in code is alleen voor vwo (opdracht 6c), recursie alleen als extra (opdracht 7).

Woorden in deze les: **boom**, **wortel**, **kind**, **blad**, **kant**, **zoekboom**, **in balans**, **scheef** en **niveau** (knopen op dezelfde afstand van de wortel). Zeg niet "diepte", tenzij een leerling erom vraagt. De telregel is die van B2.1 en staat bovenaan het werkblad: een knoop bekijken is 1 stap, een knoop maken is 1 stap.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een zoekboom **tekenen** door getallen in een gegeven volgorde in te voegen, met de woorden wortel, kind en blad (toepassen). Je laat het zien door de boom te tekenen en de wortel en de bladeren te noemen.
2. een getal **zoeken** en **invoegen** in een zoekboom door bij elke knoop links of rechts te gaan, en de stappen tellen (toepassen). Je laat het zien door de route en het aantal stappen op te schrijven.
3. **voorspellen** hoeveel knopen je bekijkt bij een gegeven invoegvolgorde, en zo een zoekboom vergelijken met een gesorteerde lijst (toepassen). Je laat het zien door de stappen voor de lijst, de boom in balans en de scheve boom te noemen.

Waarom het ertoe doet: een gesorteerde lijst zoekt snel maar schuift veel op bij invoegen, een keten voegt snel in maar zoekt traag. Een boom in balans kan allebei. De doelen komen op slide 6, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over binair zoeken, mondelinge vraag over een dictionary | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat alle routes van binair zoeken tekenen, toont de kaart, noemt het een boom | Tekent met de buur, zegt links of rechts |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg en controle 1 | 7, 8 | Wortel, kind en blad; wisbordvraag | Wijst knopen aan, schrijft een letter op |
| 0:14 | Voordoen en controle 2 | 9, 10 | Zoeken in de boom, hardop; wisbordvraag | Zegt links of rechts voor de klik |
| 0:18 | Uitleg | 11 | De zoekregel in Python | Volgt de code |
| 0:21 | Voordoen en controle 3 | 12, 13 | Invoegen, hardop; wisbordvraag | Zegt vanaf klik 4 mee |
| 0:26 | Uitleg en controle 4 | 14, 15 | Dezelfde getallen op volgorde: de scheve boom; wisbordvraag | Tekent eerst zelf, kijkt |
| 0:30 | Uitleg | 16 | Lijst, boom in balans en scheve boom naast elkaar | Schrijft per rij drie getallen op |
| 0:32 | Begeleide inoefening | 17 | Opdracht 1: ik, wij, jij | Tekent de boom, voegt 45 in |
| 0:37 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar zijn slide 11 en 12: 7 minuten, waarin de klas bij elke stap zegt wat er gebeurt.

> **Loopt de les uit?** Sla slide 11 over; de code staat in opdracht 6. Is dat niet genoeg, kort dan het zelfstandig werken in tot 7 minuten en geef havo opdracht 4 mee als huiswerk. Sla controle 4 en het exit-ticket nooit over: daar zit doel 3.

## Voorkennis activeren

**Slide 2, 3 minuten.** Binair zoeken in 15 getallen: hoogstens hoeveel vergelijkingen? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (4). 15, 7, 3, 1: vier keer kijken.
- B (7): geeft de helft. C (8): rondt 15 gedeeld door 2 naar boven af. D (15): denkt aan lineair zoeken.
- Mondeling: `knoop = {"waarde": 14, "links": None}`. "Wat geeft `knoop["waarde"]`? En `knoop["links"]`?" Veertien en `None`. Wacht drie seconden en kies een leerling met een naamstokje. Weet de klas het niet, loop slide 11 dan extra langzaam na.
- Brug: "Vier. Onthoud dat getal; het komt zo terug in een plaatje."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | De routes van binair zoeken vormen een boom | Alleen het woord boom |
| 1 | 7 | Wortel, kind en blad | Geen diepte, geen ouders |
| 2 | 9, 11 | Zoeken: kleiner naar links, groter naar rechts; een knoop is een dictionary | Geen invoegen in code |
| 3 | 12 | Invoegen is zoeken tot een lege plek | Geen verwijderen |
| 4 | 14, 16 | De invoegvolgorde bepaalt de vorm: in balans of scheef | Geen balanceren, geen formules |

**Slides 3 tot 5, 7 minuten: ontdekken.**

1. Slide 3 (3 minuten): `3 7 11 14 19 23 28`. "Binair zoeken kijkt eerst naar 14. Teken elke plek waar je kunt kijken, en trek een lijn van waar je was naar waar je daarna kijkt." Tweetallen, op kladpapier. Zeg geen woorden als boom of wortel. Helpt het niet, vraag dan: "Waar kijk je als 14 te klein is?"
2. Slide 4 (3 minuten): de kaart per niveau, dan de route naar 19. Vergelijk met de tekeningen. De klas zegt bij elke stap links of rechts.
3. Slide 5 (1 minuut): een leerling zegt de ontdekking in eigen woorden: elk getal heeft precies één route. Noem het nu een boom, op zijn kop, met de wortel bovenaan. Een boom heeft geen kringen.

## Voordoen (hardop denken)

**Slide 9, 3 minuten: zoeken.** Laat de klas voor elke stap links of rechts zeggen.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik zoek 19. Wortel 14: 19 is groter, dus rechts. 23: 19 is kleiner, dus links. 19: gevonden. Drie knopen bekeken." |
| 2 | "Nu 20. 14: rechts. 23: links. 19: 20 is groter, dus rechts. Daar is niets: 20 zit er niet in. Ook drie knopen." |

Dan: "Links van elke knoop staat alles wat kleiner is, rechts alles wat groter is. Daarom valt na elke stap de helft af, net als bij binair zoeken."

**Slide 11, 3 minuten: de code.** Noem bij elke klik de knoop, het getal en de kant.

- Klik 1: "Een knoop is een dictionary met een waarde en een kind links en rechts. Geen kind? Dan staat er `None`, net als aan het einde van de keten."
- Klik 2: "Ik begin bij de wortel. `is not None` lees je als: is niet niets."
- Klik 3: "Is dit het getal? Dan `True`."
- Klik 4: "Te klein? Naar links. Anders naar rechts."
- Klik 5: "Stopt de lus, dan was er geen knoop meer: het getal zit er niet in."

Zeg erbij dat een waarde in een dictionary weer een dictionary kan zijn: `boom["links"]["waarde"]`. Haakt iemand af, loop `zoek(boom, 20)` dan nog eens langs de boom van slide 9.

**Slide 12, 4 minuten: invoegen.** Eén klik per getal; vanaf klik 4 zegt de klas mee.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Een lege boom. 14 wordt de wortel. Eén stap." |
| 2 | "7 is kleiner dan 14: links. Daar is niets, dus hier komt 7. Twee stappen: één bekeken, één gemaakt." |
| 3 | "23 is groter dan 14: rechts. Leeg. Twee stappen." |
| 4 | "3: kleiner dan 14, links naar 7; kleiner dan 7, links. Leeg. Drie stappen." |
| 5 tot 7 | "11, 19 en 28: elk drie stappen. Samen 17 stappen." |

Slotzin: "Dit is de boom van het begin. De volgorde 14, 7, 23, 3, 11, 19, 28 maakt hem."

**Slide 14, 3 minuten: op volgorde invoegen.** De klas tekent eerst een minuut zelf de boom van 3, 7, 11, 14, 19, 23, 28. Klik 1 tot en met 3 hardop: "3 is de wortel. 7 is groter: rechts. 11 is groter dan 3 en dan 7: weer rechts. Elke knoop krijgt alleen een rechterkind." Klik 4 tot en met 7 zegt de klas voor. Klik 7: "28 stappen, net waren het er 17." Klik 8, zoek 28: "Zeven knopen bekeken. Dit is een keten."

**Slide 16, 2 minuten: de tabel.** Twee rondes, één per rij. Iedereen schrijft drie getallen op (lijst, boom in balans, scheve boom); daarna klik je de cellen open. Een leerling verklaart het verschil tussen de boom in balans en de scheve boom.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, met een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Een wortel met twee kinderen die elk twee kinderen hebben: hoeveel bladeren? | C (4) | 1 | Slide 7 klik 3; een leerling wijst de bladeren aan |
| 1b | 8 | Een knoop met één kind. Is dat een blad? (ja of nee) | Nee | 1 | Herhaal: een blad is een knoop zonder kinderen |
| 2 | 10 | Zoek 11: hoeveel knopen bekijk je? | B (3) | 2 | Slide 9 opnieuw; de klas zegt bij elke knoop de kant |
| 3 | 13 | Voeg 15 in: waar komt de nieuwe knoop? | C (links van 19) | 2 | Slide 12 klik 5 en 6; de klas zegt de route voor 15 |
| 3b | 13 | 14 staat bovenaan, 7 rechts van 14 en 23 links van 14. Is dat een zoekboom? (ja of nee) | Nee | 2 | Herhaal: in een zoekboom staat links alles wat kleiner is en rechts alles wat groter is |
| 4 | 15 | 1 tot en met 5 op volgorde ingevoegd: hoeveel knopen voor 5? | D (5) | 3 | Slide 14 tot klik 4; een leerling tekent de boom op het bord |
| 4b | 15 | Je voegt 4, 2, 6, 1, 3, 5, 7 in. Is de boom in balans? (ja of nee) | Ja | 3 | Teken de boom samen: elk niveau is vol, dus in balans |
| 5 | 17 | Opdracht 1e: waar komt 45? | links van 50, 4 stappen | 1, 2 | Opdracht 1e samen op het bord, met de route |

Wat een fout antwoord betekent:

- Moment 1: A (2) telt de kinderen van de wortel, B (3) de niveaus, D (7) alle knopen.
- Moment 1b, ja: de leerling ziet een blad als het einde van een tak, ook als er nog een kind is.
- Moment 3b, ja: de leerling kijkt niet of links kleiner en rechts groter is.
- Moment 4b, nee: de leerling denkt dat alleen de volgorde 14, 7, 23, … een boom in balans geeft.
- Moment 2: A (2) telt de kanten, C (4) loopt door na het vinden, D (7) zoekt lineair.
- Moment 3: A of B (bij 11) gaat bij de wortel naar links, vaak met de gedachte dat 15 "dicht bij 14" moet. D (rechts van 19) vergelijkt niet met 19.
- Moment 4: A of B denkt aan een boom in balans. C (4) mist de laatste knoop.
- Moment 5: rechts van 50 vergelijkt niet met 50; links van 60 stopt te vroeg.

**Slide 17, 5 minuten: werkblad opdracht 1.** Voeg in: 40, 20, 60, 10, 30, 50, 70.

- 1a, ik doe: 40, 20 en 60 op het bord; zeg bij elk getal links of rechts.
- 1b, wij doen: 10 en 30 in tweetallen, 2 minuten.
- 1c en 1d, jij doet: 50 en 70 alleen; de klas noemt daarna de wortel en de bladeren.
- 1e: iedereen voegt 45 in. Na een minuut het wisbordje omhoog (moment 5), dan pas klik je.

## Zelfstandig werken

**Slide 18, 9 minuten.** Begin pas als moment 3, 4 en 5 goed gingen. Ging moment 5 slecht, doe dan 1e eerst klassikaal en geef havo opdracht 4 mee als huiswerk.

Op de slide staat:

- Havo: opdracht 2, 3, 4a, 4b en 4d. Vwo: opdracht 3, 4a, 4b, 4d en 6c.
- Alleen, op papier. De eerste twee minuten zonder hulp.
- Vast? Eerst je buur, dan ik.
- Klaar? Opdracht 5c.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Zoeken in een boom, niveaus tellen | in de les, 3 min. | huiswerk |
| 3 | 45, 5 en 65 invoegen | in de les, 3 min. | in de les, 2 min. |
| 4a, 4b, 4d | Op volgorde invoegen: de scheve boom | in de les, 3 min. | in de les, 3 min. |
| 4c, 4e, 4f | Stappen tellen, de volgorde voor een boom in balans | huiswerk | huiswerk |
| 5a, 5b | Lijst, boom in balans of scheef: kiezen | huiswerk | huiswerk |
| 5c | Getallen die altijd groter worden | extra | extra |
| 6a, 6b | `zoek` volgen, een dictionary in een dictionary | huiswerk | huiswerk |
| 6c | `invoegen` afmaken op papier | overslaan | in de les, 4 min. |
| 6d | `invoegen` testen op de computer | overslaan | huiswerk |
| 7 | De diepte met recursie (D1.28) | overslaan | extra |

Huiswerk: havo ongeveer 16 minuten, vwo ongeveer 24 minuten.

Loop eerst langs wie bij moment 2 of 3 twijfelde. Wie bij moment 3, 4 of 5 onder de 80% zat, begint met jou aan opdracht 3: het getal 45 ken je al uit 1e. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2 en 3) of "Wat is je volgende stap?" (opdracht 4 en 6).

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur. Lees de vragen voluit voor.

1. Voeg 5, 3 en 8 in, in die volgorde. Teken de boom en noem de wortel en de bladeren. (doel 1: 5 is de wortel, 3 en 8 zijn bladeren)
2. Voeg daarna 4 in. Waar komt 4, en hoeveel stappen kost het? (doel 2: rechts van 3, 3 stappen)
3. 1 tot en met 6 op volgorde ingevoegd: hoeveel knopen bekijk je voor 6? (doel 3: 6, de boom is scheef)

Noteer na de les per vraag het percentage goed. Antwoord 3 bij vraag 3 betekent: de leerling denkt dat een boom altijd snel is. Is vraag 3 onder de 80%, laat dan aan het begin van de volgende les slide 14 zien en laat het aantal knopen voor 5 opnieuw zeggen.

**Slide 20, 1 minuut.** Vooruitblik: we kennen nu een rij, een keten, een tupel, een record en een boom. Welke kies je voor welke taak? Dat is B2.4.

## Differentiatie havo/vwo

- **Havo:** tekenen en tellen op papier (opdracht 2 tot en met 4) en de code lezen en volgen (6a en 6b). Havo schrijft zelf geen code.
- **Vwo:** schrijft `invoegen` met een `while`-lus (6c). `knoop["links"] = ...` verandert de boom zelf, omdat de variabele naar dezelfde dictionary wijst (D1.13). Extra: de diepte met recursie (opdracht 7).
- **Sneller klaar:** opdracht 5c: waarom een gesorteerde lijst met `append` beter is als de getallen altijd op volgorde binnenkomen.
- **Meer steun nodig:** teken bij opdracht 1 de boom van 40, 20 en 60 al voor, en doe bij opdracht 3 de eerste route samen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Zoekboom | zoekboom | Een boom waarin links alles kleiner is en rechts alles groter | De boom van 14, 7, 23, 3, 11, 19, 28 | Een boom waarin de getallen door elkaar staan |
| Blad | blad | Een knoop zonder kinderen | 3, 11, 19 en 28 op slide 7 | 7, want 7 heeft twee kinderen |
| In balans | in balans | Elk niveau zo vol mogelijk | De volgorde 14, 7, 23, 3, 11, 19, 28 | De volgorde 3, 7, 11, 14, 19, 23, 28 (scheef) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een zoekboom is altijd snel | A of B bij moment 4, 3 bij exit-vraag 3 | Laat op slide 14 eerst zelf tekenen | Slide 14: zeven knopen onder elkaar | hypothese |
| Links van een knoop staat alleen zijn linkerkind | A of B bij moment 3 | Zeg op slide 9 dat links álles staat wat kleiner is | Slide 9: ook de kleinkinderen | hypothese |
| De wortel is het kleinste of grootste getal | Zet 3 bovenaan | Zeg op slide 7 dat de wortel de bovenste knoop is | Slide 12: de wortel is het eerste getal dat je invoegt | hypothese |
| Een knoop heeft altijd twee kinderen | Tekent bij 1c bladeren op twee niveaus | Zeg op slide 7 "hoogstens twee kinderen" | Slide 14: elke knoop heeft één kind | hypothese |
| Invoegen kost één stap | Schrijft 1 stap bij opdracht 3 | Zeg op slide 12 "één bekeken, één gemaakt" | Slide 12: eerst zoeken, dan maken | hypothese |
| Een boom en een keten hebben niets met elkaar te maken | Mist het verband bij opdracht 4d | Zeg op slide 5 dat ook een boom uit knopen bestaat | Slide 14: de scheve boom is een keten | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, kladpapier voor slide 3, briefjes voor het exit-ticket.
- Geen computers in de les; thuis voor 6d en opdracht 7.
- Slide 4, 7, 9, 12 en 14 zijn animaties: vooruit en terug klikken geeft steeds hetzelfde beeld.
- Slide 16: een boom in balans met 1023 knopen heeft 10 niveaus, binair zoeken in 1023 getallen kost hoogstens 10 vergelijkingen, en invoegen in de gesorteerde lijst kost 10 + 1023 + 1 = 1034 stappen. Wie het zoeken vergeet, komt op 1024.
- Opdracht 5b: een zoekboom van 1000 getallen in willekeurige volgorde wordt ongeveer 22 niveaus diep (200 keer geprobeerd: 18 tot 31), ongeveer twee keer zo diep als een boom in balans.
