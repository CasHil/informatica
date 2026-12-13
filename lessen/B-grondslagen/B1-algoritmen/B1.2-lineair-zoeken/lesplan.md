# Lesplan B1.2: Lineair zoeken

| | |
| --- | --- |
| **Code** | B1.2 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (een standaardalgoritme herkennen en gebruiken: lineair zoeken; efficiëntie onderzoeken door vergelijkingen te tellen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | B1.1 Wat is een algoritme? |
| **Volgende les** | B1.3 Binair zoeken |
| **Voorkennis** | de drie eisen van een algoritme, invoer en uitvoer (B1.1); lijsten, index en `len()` (D1.13); `for i in range(len(lijst))` als je de index nodig hebt (D1.14); functies met parameters en `return` (D1.10, D1.11), en dat `return` de functie beëindigt (vwo in D1.11, opdracht 4; een `return` midden in een lus zag alleen wie D1.17 opdracht 7 maakte, dus voor de meeste havo-leerlingen is dat nieuw in deze les); spoortabel en sporen (D1.7, D2.1); gewoon geval, randgeval en ongeldig (D2.3) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. lineair zoeken **uitvoeren** op een lijst die door elkaar staat (toepassen). Je laat het zien door de plek van het doel te geven, of -1 als het er niet in zit.
2. het aantal vergelijkingen **tellen** dat lineair zoeken doet (toepassen). Je laat het zien door het aantal op te schrijven en het beste en het ergste geval te noemen.
3. **voorspellen** hoe het ergste geval groeit als de lijst langer wordt (toepassen). Je laat het zien voor een lijst van 300 en van 900 namen.

De doelen komen pas op slide 5, na het kaartspel. Woorden in deze les: doel, plek, vergelijking, beste geval en ergste geval. "Plek" betekent hetzelfde als "index" uit domein D; zeg dat op slide 6 één keer hardop.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de eisen, traceervraag over `range` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Kaartspel: drie rondes zoeken | Roept welke kaart om moet |
| 0:12 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:13 | Voordoen | 6 | Lineair zoeken stap voor stap, hardop | Zegt mee vanaf klik 3 |
| 0:18 | Controle van begrip | 7 | Wisbordvraag: hoeveel vergelijkingen? | Kiest een letter |
| 0:20 | Uitleg: de code | 8 en 9 | De functie, daarna sporen zonder vondst | Wijst de regel aan, voorspelt |
| 0:25 | Controle van begrip | 10 | Wisbordvraag: twee keer dezelfde 5 | Kiest een letter |
| 0:27 | Begeleide inoefening | 11 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:32 | Uitleg: beste en ergste geval | 12 en 13 | Laat voorspellen, dan klikken | Zegt voor, voorspelt |
| 0:36 | Controle van begrip | 14 | Wisbordvraag: 300 en 900 namen | Kiest een letter |
| 0:38 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 5 minuten, en de klas zegt vanaf klik 3 mee.

> **Loopt de les uit?** Laat ronde 3 van het kaartspel vallen en klik slide 9 snel door tot klik 9. Kort daarna het zelfstandig werken in tot 6 minuten: havo maakt opdracht 2d en 2e thuis, vwo opdracht 4. Sla controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Draai de kaarten één voor één om tot je de 7 ziet." Is dit een algoritme? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C. Zonder 7 zijn de kaarten op en staat nergens wat je dan doet.
- A: de leerling test alleen het gewone geval. Vraag: "En als er geen 7 ligt?"
- B: omdraaien is precies genoeg.
- D: klopt, maar is geen fout. Een plan voor elk doel maken we straks.

Daarna twee vragen, mondeling:

- `for i in range(3): print(i)`. "Wat staat er op het scherm?" 0, 1, 2. Wie 1, 2, 3 zegt, weet nog niet dat `range` bij 0 begint.
- "Hoe maak je het plan af?" "Zijn de kaarten op, dan zit hij er niet in." Die zin heb je straks nodig bij de -1.

Ging vraag 1 van het exit-ticket van B1.1 slecht, neem dan een minuut extra en laat ronde 3 van het kaartspel vallen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Staat de rij door elkaar, dan kun je alleen één voor één kijken | De naam, code |
| 1 | 6 | Van plek 0 naar achteren; elke keer kijken is één vergelijking | Python |
| 2 | 8 en 9 | `return` in de lus stopt bij de vondst; na de lus volgt -1 | Een teller in de code |
| 3 | 12 | Beste geval 1, ergste geval n | Het gemiddelde geval (vwo) |
| 4 | 13 | Twee keer zo lang is twee keer zoveel vergelijkingen | Andere zoekalgoritmen (B1.3) |

**Slides 3 en 4, 9 minuten.** Bedien de kaarten in het venster dat de klas ziet. Zeg tot slide 4 niets over een aanpak.

1. Ronde 1: "Zoek 58. Jullie zeggen welke kaart om moet." Draai om wat de klas roept en tel hardop. 58 ligt op plek 11.
2. Ronde 2: "Zoek 44." Zeg niet dat 44 er niet in zit. Vraag na een tijdje: "Wanneer mag je zeggen dat 44 er niet in zit?" Pas als alle zestien om zijn. "Hoe zorg je dat je er geen overslaat?" Van links naar rechts.
3. Ronde 3: "Zoek 8, nu van voor naar achter." Klik op **Van voor naar achter**: vier kaarten.
4. Vraag: "Is er een slimmere manier?" Komt iemand met het midden: "Wat weet je als daar 50 ligt?" Niets. "Hoeveel kaarten heb je met pech nodig?" Alle zestien.
5. Slide 4: de zin van de klas. Geef dan de naam: lineair zoeken, omdat je langs een lijn loopt.

**Slides 8 en 9, 5 minuten.** Vraag op slide 8 bij elke regel: "Welke zin van net is dit?"

| Regel | Wat je zegt |
| --- | --- |
| 2 | "Welke plek is aan de beurt? Alle plekken, van 0 tot en met `len - 1`." |
| 3 | "Is het mijn doel? Eén vergelijking." |
| 4 | "Gevonden. `return` stopt de functie meteen, ook midden in de lus." |
| 5 | "Deze regel staat ná de lus. Hier kom je alleen zonder vondst. -1 is nooit een echte plek." |

Op slide 9 voorspelt de klas eerst wat `lineair_zoeken([12, 7, 30], 9)` print. Zie het voordoen hieronder.

**Slide 12, 2 minuten.** De klas zegt voor, jij klikt. Doel op plek 0: één vergelijking, het beste geval. Doel op plek p: p + 1. Doel achteraan of afwezig: n, het ergste geval. "Bij het ergste geval reken je met pech. Dan weet je zeker dat het nooit langer duurt." Stel daarna op het wisbordje moment 3b: "Een rij heeft 20 getallen. Is 10 vergelijkingen, het gemiddelde, het ergste geval? Ja of nee." (nee, dat is 20).

**Slide 13, 2 minuten.** Per regel eerst voorspellen, dan klikken. Vraag daarna: "Wat valt je op?" Twee keer zo lang is twee keer zoveel. "Dat heet lineair, en daar komt de naam vandaan."

**Verbinding:** op slide 8 hoort elke regel bij een vraag van de wijzer op slide 6. Plek is hetzelfde als de index uit D1.

## Voordoen (hardop denken)

**Slide 6, 5 minuten.** Tien getallen door elkaar, je zoekt 36. Zeg eerst: "De nummers onder de vakjes zijn de plekken. Plek en index betekenen hetzelfde." Stel bij elke klik dezelfde drie vragen:

1. "Welke plek is aan de beurt?"
2. "Wat staat daar?"
3. "Is het mijn doel?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Plek 0. Daar staat 27. Is het 36? Nee. Eén vergelijking." |
| 2 | "Plek 1: 8. Nee. Ik ga niet springen: de rij staat door elkaar, dus 8 zegt niets over de rest." |
| 3 tot 6 | "Plek 2: 41, nee. Plek 3: 15, nee. Plek 4: 63, nee. Plek 5: 4, nee." |
| 7 | "Plek 6: 36. Gevonden, ik stop. Zeven vergelijkingen: de plek plus één." |

Vanaf klik 3 zegt de klas mee en roept het antwoord. Vraag na klik 7: "En als ik 45 had gezocht?" Alle tien, en pas dan weet je dat het er niet in zit.

**Slide 9, 3 minuten.** Spoor `lineair_zoeken([12, 7, 30], 9)`. Noem bij elke klik de waarden van `i` en `lijst[i]` hardop.

| Klik | Wat je zegt |
| --- | --- |
| 2 | "`lijst` krijgt de rij, `doel` krijgt 9." |
| 4 | "Is `lijst[0]` gelijk aan 9? 12 is niet 9. Geen `return`." |
| 9 | "Nog een plek? `range(3)` is op. De lus is klaar." |
| 10 | "Nu pas regel 5: `return -1`. Drie vergelijkingen, en 9 zit er niet in." |

Een leerling legt uit waarom regel 5 pas na de lus komt. Vraag: "Stond hij in de lus, wat dan?" Dan gaf de functie al na plek 0 -1 terug.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | 63 staat op plek 4. Hoeveel vergelijkingen? | B (5) | 2 | Terug naar slide 6 en tel hardop mee |
| 1b | 7 | Je begint in het midden van een rij kaarten. Is dat lineair zoeken? (ja of nee) | Nee | 1 | Herhaal: lineair zoeken gaat van plek 0 één voor één naar achteren |
| 1c | 7 | Alleen het getal op plek 0 opvragen, zonder te kijken of het je doel is: is dat een vergelijking? (ja of nee) | Nee | 2 | Zeg: een vergelijking kijkt of het element gelijk is aan het doel |
| 2 | 10 | Wat geeft `lineair_zoeken([5, 8, 5, 2], 5)` terug? | A (0) | 1 | "Wat doet `return` midden in de lus?" |
| 3 | 11 | Opdracht 1c: uitvoer en aantal vergelijkingen | -1 en 10 | 1 en 2 | Doe 1c samen op het bord |
| 3b | 12 | Een rij heeft 20 getallen. Is 10 (het gemiddelde) het ergste geval? (ja of nee) | Nee | 2 | Wijs op het derde punt van slide 12: ergste geval is 20 |
| 4 | 14 | 300 namen kost hoogstens 300. En 900 namen? | C (900) | 3 | "Hoeveel keer zo lang? Dus hoeveel keer zoveel?" |

Wat een fout antwoord betekent:

- Moment 1, A (4): de leerling telt de plek. C (10): de leerling denkt dat je na de vondst doorgaat. D (1): de leerling denkt dat je meteen naar plek 4 kunt.
- Moment 1b, ja: de leerling verwart elk zoekplan met lineair zoeken.
- Moment 1c, ja: de leerling ziet niet dat een vergelijking echt toetst of het element het doel is.
- Moment 2, B (2): de lus loopt door en onthoudt de laatste vondst. C (`[0, 2]`): de functie verzamelt alle plekken; dat doet vwo in opdracht 4. D (-1): twee keer hetzelfde getal is een fout.
- Moment 3, 9 vergelijkingen: de laatste plek niet meegeteld. Geen -1: de uitvoer vergeten.
- Moment 3b, ja: de leerling verwart het ergste geval met het gemiddelde.
- Moment 4, A of B: de leerling rekent niet met drie keer zo lang. D: 300 keer 300. Vraag: "Kijk je elke naam één keer of vaker?"

**Slide 11, 5 minuten: werkblad opdracht 1.**

- 1a (zoek 15) vul jij op het bord in; de klas zegt voor.
- 1b (zoek 37) in tweetallen. Help wie vastloopt met een vraag: "Welke plek bekijk je nu?"
- 1c (zoek 30) alleen. Daarna de uitvoer en het aantal op het wisbordje (moment 3).

## Zelfstandig werken

**Slide 15, 8 minuten.** Begin pas als moment 3 en 4 goed gingen. Alles gaat op papier.

De slide noemt de route: havo maakt opdracht 2 en dan 3a en 3b, vwo opdracht 2d, 2e, 3a, 3b en 4. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Drie keer zoeken met een spoortabel | samen | samen |
| 2 | vastzetting | Vergelijkingen tellen, beste en ergste geval | in de les | alleen 2d en 2e |
| 3 | vastzetting | Uitvoer voorspellen; 3c testen op de computer | 3a en 3b; 3c huiswerk | 3a en 3b; 3c huiswerk |
| 4 | synthese | Alle plekken van het doel teruggeven | extra | in de les |
| 5 | verdieping | Het gemiddelde geval; waarom het niet sneller kan | niet | huiswerk |
| 6 | verdieping | Een leerling zoeken op naam | extra | extra |

Huiswerk: havo opdracht 3c (ongeveer 15 minuten), vwo opdracht 3c en 5 (ongeveer 25 minuten). Wie bij moment 3 of 4 fout had, maakt eerst met jou opdracht 1b. Let op twee fouten: de plek tellen in plaats van de vergelijkingen, en bij opdracht 4 `return` in de lus. Vraag dan: "Wanneer stopt de functie?"

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen bij de lijst `[14, 3, 22, 9, 3, 17]`, op een briefje met naam:

1. Je zoekt 17. Wat is de uitvoer, en hoeveel vergelijkingen kost het? (doel 1 en 2, antwoord: 5, na zes vergelijkingen)
2. Wat is het ergste geval bij 1000 elementen, en wanneer gebeurt dat? (doel 2 en 3, antwoord: 1000, als het doel achteraan staat of er niet in zit)
3. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, vraag 2: 1000 … %, 500 … %, anders … %. B1.3 begint met bijna dezelfde vraag. Heeft minder dan 80% vraag 2 goed, neem daar dan een minuut extra voor.

**Slide 17, 1 minuut.** "Lineair zoeken kijkt nooit naar de volgorde. Maar de namen in je contacten staan op alfabetische volgorde. Kan het dan sneller?" Laat de vraag open.

## Differentiatie havo/vwo

- **Havo:** lineair zoeken in een spoortabel, vergelijkingen tellen, het beste en ergste geval noemen en het ergste geval voorspellen. Zelf typen en testen is huiswerk (opdracht 3c).
- **Vwo:** slaat het tellen in een kleine lijst over en schrijft op papier een functie die alle plekken teruggeeft (opdracht 4). Thuis: het gemiddelde geval, (n + 1) / 2, en waarom geen algoritme in een rij door elkaar minder dan n kan garanderen (opdracht 5).
- **Sneller klaar:** opdracht 6, zoeken in een lijst van dictionaries (D1.17).
- **Meer steun nodig:** leg bij opdracht 2 een vinger onder de plekken en tel hardop mee.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Lineair zoeken | lineair zoeken | Een lijst van voor naar achter langslopen tot je het doel vindt of de plekken op zijn | De functie `lineair_zoeken` | In het midden beginnen |
| Plek | plek | De index van een element in de lijst | Plek 3 is het vierde element | Het aantal vergelijkingen |
| Vergelijking | vergelijking | Eén keer kijken of een element het doel is | Plek 0 bekijken is één vergelijking | Een element ophalen |
| Ergste geval | ergste geval | Het grootste aantal vergelijkingen dat je nodig kunt hebben | n, bij een doel achteraan of afwezig | Het gemiddelde |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het aantal vergelijkingen is de plek | Moment 1, A | Zeg bij klik 1 dat plek 0 al één vergelijking is | Tel op slide 6 hardop mee | hypothese |
| Lineair zoeken bekijkt altijd alles | Moment 1, C | Zeg bij klik 7 dat je stopt | Slide 6, klik 7 | hypothese |
| `return -1` hoort in de lus | Opdracht 3c geeft na één element -1 | Wijs op slide 9 aan dat regel 5 na de lus staat | "Wanneer weet je zeker dat het er niet in zit?" | hypothese |
| De functie vindt het laatste of alle exemplaren | Moment 2, B of C | Zeg bij regel 4 dat `return` meteen stopt | Slide 9 nog een keer | hypothese |
| Met slim springen kan het sneller | "Begin in het midden" bij het kaartspel | Laat het kaartspel eerst zonder uitleg spelen | "Wat weet je na de middelste kaart?" Niets | hypothese |
| Het ergste geval is het gemiddelde | 500 bij exit-vraag 2 | Zeg op slide 12 "met pech" | "Ergste geval betekent: met pech" | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Geen computers in de les. Opdracht 3c is huiswerk op de computer, met Python (bijvoorbeeld Thonny).
- Slide 3 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. Ronde 1 zoekt 58 (plek 11), ronde 2 zoekt 44 (zit er niet in), ronde 3 zoekt 8 (plek 3).
